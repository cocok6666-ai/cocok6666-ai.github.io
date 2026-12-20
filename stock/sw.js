/* 2026-12-20: 예전 주소의 홈 화면 앱이 서비스 워커 갱신 때 404를 받고 지워지지 않도록 둔 빈 서비스 워커 — 모든 요청은 네트워크로(이사 안내 페이지) */
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(K){return Promise.all(K.map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
