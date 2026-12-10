"use strict";

const statusEl = document.getElementById("status");

function setStatus(message, isError = false) {
  statusEl.textContent = message || "";
  statusEl.classList.toggle("error", Boolean(isError));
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

(async function checkExistingSession() {
  try {
    const me = await api("api/admin/me");
    if (me.authenticated) location.replace("admin.html");
    else if (!me.configured) setStatus("Admin password is not configured on this server yet. Set ADMIN_PASSWORD on the VPS and restart server.js.", true);
  } catch {
    setStatus("Admin API is unavailable here. Deploy with the included VPS server.js to use admin uploads.", true);
  }
})();

document.getElementById("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  const button = event.target.querySelector("button[type=submit]");
  button.disabled = true;
  setStatus("Checking login…");
  try {
    const form = new FormData(event.target);
    await api("api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: form.get("username"), password: form.get("password") }),
    });
    location.replace("admin.html");
  } catch (error) {
    setStatus(error.message, true);
    button.disabled = false;
  }
});
