"use strict";
/*
  XTN website VPS server (Node.js built-ins only — no npm install needed).
  Serves the static website and provides the secured Admin CMS API used by
  admin.html to add client logos and UGC videos.

  Required environment variables on the VPS:
    ADMIN_USERNAME   Admin login email/username
    ADMIN_PASSWORD   Admin password (set this only on the server, never in Git)
  Optional:
    PORT               Default: 3000
    HOST               Default: 0.0.0.0
    ADMIN_ALLOWED_IPS  Comma-separated admin IP allowlist (recommended)
    TRUST_PROXY        Set to 1 only behind your own trusted reverse proxy
*/
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { URL } = require("url");

const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const UPLOAD_DIR = path.join(ROOT, "uploads");
const CMS_FILE = path.join(DATA_DIR, "cms.json");
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "ceo@xplorevo.tech";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "";
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const MAX_JSON_BYTES = 4 * 1024 * 1024;
const MAX_VIDEO_BYTES = 200 * 1024 * 1024;

const ADMIN_ALLOWED_IPS = new Set(String(process.env.ADMIN_ALLOWED_IPS || "").split(",").map(ip => ip.trim()).filter(Boolean));
const sessions = new Map(); // token -> expiresAt
const loginAttempts = new Map(); // ip -> {count, resetAt}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".pdf": "application/pdf",
};

function ensureStorage() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.mkdirSync(path.join(UPLOAD_DIR, "clients"), { recursive: true });
  fs.mkdirSync(path.join(UPLOAD_DIR, "ugc"), { recursive: true });
  if (!fs.existsSync(CMS_FILE)) {
    fs.writeFileSync(CMS_FILE, JSON.stringify({ clients: [], ugc: [] }, null, 2));
  }
}

function readCms() {
  ensureStorage();
  try {
    const data = JSON.parse(fs.readFileSync(CMS_FILE, "utf8"));
    return {
      clients: Array.isArray(data.clients) ? data.clients : [],
      ugc: Array.isArray(data.ugc) ? data.ugc : [],
    };
  } catch {
    return { clients: [], ugc: [] };
  }
}

function writeCms(data) {
  ensureStorage();
  const tmp = `${CMS_FILE}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2));
  fs.renameSync(tmp, CMS_FILE);
}

function sendJson(res, status, value) {
  const body = JSON.stringify(value);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(body);
}

function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || "").split(";")) {
    const index = part.indexOf("=");
    if (index > -1) out[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return out;
}

function isAuthenticated(req) {
  const token = parseCookies(req).xtn_admin_session;
  if (!token) return false;
  const expiresAt = sessions.get(token);
  if (!expiresAt || expiresAt < Date.now()) {
    sessions.delete(token);
    return false;
  }
  return true;
}

function clientIp(req) {
  if (process.env.TRUST_PROXY === "1" && req.headers["x-forwarded-for"]) {
    return String(req.headers["x-forwarded-for"]).split(",")[0].trim().replace(/^::ffff:/, "");
  }
  return String(req.socket.remoteAddress || "").replace(/^::ffff:/, "");
}

function adminIpAllowed(req) {
  return ADMIN_ALLOWED_IPS.size === 0 || ADMIN_ALLOWED_IPS.has(clientIp(req));
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

function requireAdmin(req, res) {
  if (isAuthenticated(req)) return true;
  sendJson(res, 401, { ok: false, error: "Admin login required." });
  return false;
}

function safeEqual(a, b) {
  const left = crypto.createHash("sha256").update(String(a)).digest();
  const right = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(left, right);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_JSON_BYTES) {
        reject(Object.assign(new Error("Request is too large."), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      try {
        resolve(chunks.length ? JSON.parse(Buffer.concat(chunks).toString("utf8")) : {});
      } catch {
        reject(Object.assign(new Error("Invalid JSON."), { status: 400 }));
      }
    });
    req.on("error", reject);
  });
}

function cleanText(value, max = 160) {
  return String(value || "").trim().replace(/\s+/g, " ").slice(0, max);
}

function validHttpUrl(value) {
  try {
    const url = new URL(String(value || "").trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function saveLogoDataUrl(dataUrl) {
  const match = String(dataUrl || "").match(/^data:image\/(png|jpeg|webp|gif);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) throw Object.assign(new Error("Logo must be a PNG, JPG, WEBP or GIF image."), { status: 400 });
  const buffer = Buffer.from(match[2], "base64");
  if (!buffer.length || buffer.length > 2 * 1024 * 1024) {
    throw Object.assign(new Error("Logo image must be 2 MB or smaller."), { status: 400 });
  }
  const ext = match[1] === "jpeg" ? "jpg" : match[1];
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
  ensureStorage();
  fs.writeFileSync(path.join(UPLOAD_DIR, "clients", filename), buffer);
  return `uploads/clients/${filename}`;
}

function removeUploadedFile(publicPath) {
  if (!String(publicPath || "").startsWith("uploads/")) return;
  const file = path.resolve(ROOT, publicPath);
  if (file.startsWith(UPLOAD_DIR + path.sep)) fs.rmSync(file, { force: true });
}

async function handleApi(req, res, url) {
  if (url.pathname.startsWith("/api/admin/") && !adminIpAllowed(req)) {
    return sendJson(res, 404, { ok: false, error: "Not found." });
  }
  if (url.pathname.startsWith("/api/admin/") && req.method !== "GET" && !sameOrigin(req)) {
    return sendJson(res, 403, { ok: false, error: "Cross-origin admin request blocked." });
  }
  if (url.pathname === "/api/cms" && req.method === "GET") {
    return sendJson(res, 200, readCms());
  }

  if (url.pathname === "/api/admin/me" && req.method === "GET") {
    return sendJson(res, 200, { ok: true, authenticated: isAuthenticated(req), configured: Boolean(ADMIN_PASSWORD) });
  }

  if (url.pathname === "/api/admin/login" && req.method === "POST") {
    if (!ADMIN_PASSWORD) {
      return sendJson(res, 503, { ok: false, error: "Admin password is not configured on the server. Set ADMIN_PASSWORD and restart." });
    }
    const ip = req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const attempt = loginAttempts.get(ip);
    if (attempt && attempt.resetAt > now && attempt.count >= 10) {
      return sendJson(res, 429, { ok: false, error: "Too many login attempts. Try again in 15 minutes." });
    }
    const body = await readJsonBody(req);
    const usernameOk = safeEqual(cleanText(body.username, 200).toLowerCase(), ADMIN_USERNAME.toLowerCase());
    const passwordOk = safeEqual(String(body.password || ""), ADMIN_PASSWORD);
    if (!usernameOk || !passwordOk) {
      const next = attempt && attempt.resetAt > now ? attempt : { count: 0, resetAt: now + 15 * 60 * 1000 };
      next.count += 1;
      loginAttempts.set(ip, next);
      return sendJson(res, 401, { ok: false, error: "Invalid username or password." });
    }
    loginAttempts.delete(ip);
    const token = crypto.randomBytes(32).toString("hex");
    sessions.set(token, now + SESSION_TTL_MS);
    const secure = req.headers["x-forwarded-proto"] === "https" || process.env.COOKIE_SECURE === "1";
    res.setHeader("Set-Cookie", `xtn_admin_session=${encodeURIComponent(token)}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_MS / 1000}${secure ? "; Secure" : ""}`);
    return sendJson(res, 200, { ok: true });
  }

  if (url.pathname === "/api/admin/logout" && req.method === "POST") {
    const token = parseCookies(req).xtn_admin_session;
    if (token) sessions.delete(token);
    res.setHeader("Set-Cookie", "xtn_admin_session=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0");
    return sendJson(res, 200, { ok: true });
  }

  if (!url.pathname.startsWith("/api/admin/")) {
    return sendJson(res, 404, { ok: false, error: "Not found." });
  }
  if (!requireAdmin(req, res)) return;

  if (url.pathname === "/api/admin/clients" && req.method === "POST") {
    const body = await readJsonBody(req);
    const name = cleanText(body.name, 100);
    const website = validHttpUrl(body.url);
    if (!name || !website) return sendJson(res, 400, { ok: false, error: "Client name and a valid website URL are required." });
    let img = validHttpUrl(body.logoUrl);
    if (body.logoDataUrl) img = saveLogoDataUrl(body.logoDataUrl);
    if (!img) return sendJson(res, 400, { ok: false, error: "Upload a logo image or provide a logo URL." });
    const cms = readCms();
    const item = { id: crypto.randomUUID(), name, url: website, img, createdAt: new Date().toISOString() };
    cms.clients.push(item);
    writeCms(cms);
    return sendJson(res, 201, { ok: true, item, cms });
  }

  if (url.pathname === "/api/admin/ugc" && req.method === "POST") {
    const body = await readJsonBody(req);
    const title = cleanText(body.title, 140);
    const category = cleanText(body.category || "UGC Reel", 80);
    const videoUrl = validHttpUrl(body.videoUrl);
    const poster = body.posterUrl ? validHttpUrl(body.posterUrl) : "";
    if (!title || !videoUrl) return sendJson(res, 400, { ok: false, error: "UGC title and a valid video URL are required." });
    if (body.posterUrl && !poster) return sendJson(res, 400, { ok: false, error: "Poster URL is invalid." });
    const cms = readCms();
    const item = { id: crypto.randomUUID(), title, category, videoUrl, poster, createdAt: new Date().toISOString() };
    cms.ugc.push(item);
    writeCms(cms);
    return sendJson(res, 201, { ok: true, item, cms });
  }

  if (url.pathname === "/api/admin/ugc-upload" && req.method === "POST") {
    const title = cleanText(url.searchParams.get("title"), 140);
    const category = cleanText(url.searchParams.get("category") || "UGC Reel", 80);
    const posterParam = url.searchParams.get("posterUrl") || "";
    const poster = posterParam ? validHttpUrl(posterParam) : "";
    if (!title) return sendJson(res, 400, { ok: false, error: "UGC title is required." });
    if (posterParam && !poster) return sendJson(res, 400, { ok: false, error: "Poster URL is invalid." });
    const types = { "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov" };
    const ext = types[String(req.headers["content-type"] || "").split(";")[0].trim().toLowerCase()];
    if (!ext) return sendJson(res, 400, { ok: false, error: "Video must be MP4, WEBM or MOV." });
    ensureStorage();
    const filename = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
    const destination = path.join(UPLOAD_DIR, "ugc", filename);
    let size = 0;
    let failed = false;
    const stream = fs.createWriteStream(destination);
    req.on("data", chunk => {
      size += chunk.length;
      if (size > MAX_VIDEO_BYTES && !failed) {
        failed = true;
        stream.destroy();
        fs.rmSync(destination, { force: true });
        sendJson(res, 413, { ok: false, error: "Video must be 200 MB or smaller." });
        req.destroy();
      }
    });
    req.pipe(stream);
    stream.on("finish", () => {
      if (failed) return;
      if (!size) {
        fs.rmSync(destination, { force: true });
        return sendJson(res, 400, { ok: false, error: "Uploaded video is empty." });
      }
      const cms = readCms();
      const item = {
        id: crypto.randomUUID(), title, category,
        videoUrl: `uploads/ugc/${filename}`, poster,
        createdAt: new Date().toISOString(),
      };
      cms.ugc.push(item);
      writeCms(cms);
      sendJson(res, 201, { ok: true, item, cms });
    });
    stream.on("error", () => {
      if (!failed) sendJson(res, 500, { ok: false, error: "Video upload failed." });
    });
    return;
  }

  const deleteMatch = url.pathname.match(/^\/api\/admin\/(clients|ugc)\/([^/]+)$/);
  if (deleteMatch && req.method === "DELETE") {
    const cms = readCms();
    const key = deleteMatch[1];
    const id = decodeURIComponent(deleteMatch[2]);
    const item = cms[key].find(entry => entry.id === id);
    if (!item) return sendJson(res, 404, { ok: false, error: "Item not found." });
    cms[key] = cms[key].filter(entry => entry.id !== id);
    writeCms(cms);
    removeUploadedFile(item.img || item.videoUrl);
    return sendJson(res, 200, { ok: true, cms });
  }

  return sendJson(res, 404, { ok: false, error: "Not found." });
}

function serveStatic(req, res, url) {
  let pathname = decodeURIComponent(url.pathname);
  if (pathname === "/") pathname = "/index.html";
  if (pathname === "/admin") pathname = "/admin.html";
  if (pathname === "/admin-login") pathname = "/admin-login.html";

  const adminLoginPaths = new Set(["/admin-login.html", "/js/admin-login.js"]);
  const protectedAdminPaths = new Set(["/admin.html", "/js/admin.js"]);
  if ((adminLoginPaths.has(pathname) && !adminIpAllowed(req)) ||
      (protectedAdminPaths.has(pathname) && (!adminIpAllowed(req) || !isAuthenticated(req)))) {
    res.writeHead(404, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow, noarchive",
    });
    return res.end("Not found");
  }

  const blocked = ["/server.js", "/package.json", "/.env"];
  if (blocked.includes(pathname) || pathname.startsWith("/data/") || pathname.startsWith("/tools/") || pathname.split("/").some(part => part.startsWith("."))) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Not found");
  }

  const file = path.resolve(ROOT, `.${pathname}`);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    return res.end("Forbidden");
  }

  fs.stat(file, (error, stat) => {
    if (error || !stat.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Not found");
    }
    const ext = path.extname(file).toLowerCase();
    const headers = {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Content-Length": stat.size,
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "X-Frame-Options": "SAMEORIGIN",
      "Cache-Control": ext === ".html" ? "no-cache" : "public, max-age=604800",
    };
    if (pathname.startsWith("/admin") || pathname === "/js/admin.js" || pathname === "/js/admin-login.js" || pathname === "/css/admin.css") {
      headers["Cache-Control"] = "no-store";
      headers["X-Robots-Tag"] = "noindex, nofollow, noarchive";
      headers["Content-Security-Policy"] = "default-src 'self'; img-src 'self' data: https:; style-src 'self'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'";
      headers["X-Frame-Options"] = "DENY";
    }
    if (req.method === "HEAD") {
      res.writeHead(200, headers);
      return res.end();
    }
    res.writeHead(200, headers);
    fs.createReadStream(file).pipe(res);
  });
}

ensureStorage();
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) return await handleApi(req, res, url);
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8" });
      return res.end("Method not allowed");
    }
    return serveStatic(req, res, url);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) sendJson(res, error.status || 500, { ok: false, error: error.message || "Server error." });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`XTN website running at http://${HOST}:${PORT}`);
  if (!ADMIN_PASSWORD) console.warn("WARNING: ADMIN_PASSWORD is not set; admin login is disabled until it is configured.");
});
