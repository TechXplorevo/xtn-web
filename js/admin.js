"use strict";

const statusEl = document.getElementById("status");
const logoutBtn = document.getElementById("logoutBtn");
let cms = { clients: [], ugc: [] };

function setStatus(message, isError = false) {
  statusEl.textContent = message || "";
  statusEl.classList.toggle("error", Boolean(isError));
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: "same-origin",
    headers: { "Accept": "application/json", ...(options.headers || {}) },
    ...options,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status}).`);
  return data;
}

function renderLists() {
  const clientList = document.getElementById("clientList");
  const ugcList = document.getElementById("ugcList");

  clientList.innerHTML = cms.clients.length ? cms.clients.map(item => `
    <article class="item">
      <img src="${esc(item.img)}" alt="">
      <div><strong>${esc(item.name)}</strong><span>${esc(item.url)}</span></div>
      <button class="delete" type="button" data-delete="clients" data-id="${esc(item.id)}">Delete</button>
    </article>`).join("") : '<p class="empty">No admin-added clients yet.</p>';

  ugcList.innerHTML = cms.ugc.length ? cms.ugc.map(item => `
    <article class="item">
      <div class="thumb">▶</div>
      <div><strong>${esc(item.title)}</strong><span>${esc(item.category || "UGC Reel")} • ${esc(item.videoUrl)}</span></div>
      <button class="delete" type="button" data-delete="ugc" data-id="${esc(item.id)}">Delete</button>
    </article>`).join("") : '<p class="empty">No admin-added UGC yet.</p>';
}

async function loadCms() {
  cms = await api("api/cms");
  renderLists();
}

async function checkSession() {
  try {
    const me = await api("api/admin/me");
    if (!me.authenticated) {
      location.replace("admin-login.html");
      return;
    }
    await loadCms();
    setStatus("Logged in securely. Changes appear on the homepage immediately.");
  } catch (error) {
    location.replace("admin-login.html");
  }
}


logoutBtn.addEventListener("click", async () => {
  await api("api/admin/logout", { method: "POST" }).catch(() => {});
  location.replace("admin-login.html");
});

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read the selected logo file."));
    reader.readAsDataURL(file);
  });
}

document.getElementById("clientForm").addEventListener("submit", async event => {
  event.preventDefault();
  const button = event.target.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("Adding client logo…");
  try {
    const form = new FormData(event.target);
    const logoFile = form.get("logoFile");
    const payload = {
      name: form.get("name"),
      url: form.get("url"),
      logoUrl: form.get("logoUrl"),
      logoDataUrl: logoFile && logoFile.size ? await fileToDataUrl(logoFile) : "",
    };
    const result = await api("api/admin/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    cms = result.cms;
    renderLists();
    event.target.reset();
    setStatus("Client logo added successfully. Refresh the homepage to see it.");
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    button.disabled = false;
  }
});

document.getElementById("ugcForm").addEventListener("submit", async event => {
  event.preventDefault();
  const button = event.target.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("Adding UGC content…");
  try {
    const form = new FormData(event.target);
    const videoFile = form.get("videoFile");
    let result;
    if (videoFile && videoFile.size) {
      const params = new URLSearchParams({
        title: form.get("title"),
        category: form.get("category") || "UGC Reel",
        posterUrl: form.get("posterUrl") || "",
      });
      result = await api(`api/admin/ugc-upload?${params}`, {
        method: "POST",
        headers: { "Content-Type": videoFile.type },
        body: videoFile,
      });
    } else {
      result = await api("api/admin/ugc", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.get("title"),
          category: form.get("category"),
          videoUrl: form.get("videoUrl"),
          posterUrl: form.get("posterUrl"),
        }),
      });
    }
    cms = result.cms;
    renderLists();
    event.target.reset();
    event.target.category.value = "UGC Reel";
    setStatus("UGC content added successfully. Refresh the homepage to see it.");
  } catch (error) {
    setStatus(error.message, true);
  } finally {
    button.disabled = false;
  }
});

document.addEventListener("click", async event => {
  const button = event.target.closest("[data-delete]");
  if (!button) return;
  if (!confirm("Delete this item from the website?")) return;
  button.disabled = true;
  try {
    const result = await api(`api/admin/${button.dataset.delete}/${encodeURIComponent(button.dataset.id)}`, { method: "DELETE" });
    cms = result.cms;
    renderLists();
    setStatus("Item deleted successfully.");
  } catch (error) {
    setStatus(error.message, true);
    button.disabled = false;
  }
});

checkSession();
