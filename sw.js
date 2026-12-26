// 울림Calc LITE Service Worker v4 — Minimal network-first Service Worker for PWA installability (no stale data caching)
// v4 (2026-12-26): 품목 검색 정렬 4종(등록순·자주 담은 순·가나다순·종류별) 추가에 맞춰 캐시 버전 갱신
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request));
});
