// 항상 서버에서 새 파일을 받아 업데이트가 바로 적용되게 함
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method === "GET" && new URL(e.request.url).origin === location.origin)
    e.respondWith(fetch(e.request, { cache:"no-cache" }));
});
