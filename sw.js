// โหลดจากเน็ตก่อนเสมอ ถ้าออฟไลน์ค่อยใช้ไฟล์ล่าสุดที่เก็บไว้ในเครื่อง
const CACHE = 'duty-ta-v2';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  const key = url.origin + url.pathname;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(key, c)); }
      return r;
    }).catch(() => caches.match(key))
  );
});
