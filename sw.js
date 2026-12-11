"use strict";
/* Clinic File Search service worker: cache the app shell for offline use.
   The Tesseract OCR library comes from a CDN; it is cached opportunistically
   after first successful load, but OCR language data may still need a
   connection the first time. Records themselves live in localStorage and
   are never cached or uploaded by this worker. */
const CACHE = "clinic-file-search-v4";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icon.svg", "sample-patients.json", "sample-form.html"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      const network = fetch(event.request).then(response => {
        if (response && (response.ok || response.type === "opaque")) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => cached);
      // App shell: cache-first for instant offline open, refresh in background.
      return cached || network;
    })
  );
});
