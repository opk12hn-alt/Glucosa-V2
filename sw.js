// Service worker de Glucosa: guarda la app para abrir rápido.
// Los datos (Supabase) siempre van por internet.
const CACHE = "glucosa-v5";
const APP = ["./", "./index.html", "./manifest.json", "./icon-192.png?v=3", "./logo-gota.png", "./icon-512.png?v=3"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return; // Supabase, Google, CDN: directo
  // Primero internet (para tener siempre la última versión), si no hay, la copia guardada
  e.respondWith(
    fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match("./index.html")))
  );
});

// ---- Notificaciones (recordatorios) ----
self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (_) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || "OPK-GLUCOSA", {
    body: d.body || "Es hora de tu recordatorio.",
    icon: "icon-192.png",
    badge: "icon-192.png",
    tag: "glucosa-" + (d.body || ""),
    data: { url: d.url || "./#registrar" },
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL(e.notification.data?.url || "./", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(ws => {
    for (const w of ws) { if (w.url.startsWith(self.registration.scope)) { w.navigate(url); return w.focus(); } }
    return clients.openWindow(url);
  }));
});
