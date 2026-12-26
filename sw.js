// 울림Calc LITE Service Worker v3 — Minimal network-first Service Worker for PWA installability (no stale data caching)
// v3 (2026-12-26): 담기 리스트 정렬(누적순·가나다순·종류별) 추가에 맞춰 캐시 버전 갱신
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});
