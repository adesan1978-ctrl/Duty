// โหลดจากเน็ตก่อนเสมอ (ถามเซิร์ฟเวอร์ทุกครั้งว่ามีไฟล์ใหม่ไหม ไม่ใช้ของค้างในเบราว์เซอร์) ถ้าออฟไลน์ค่อยใช้ไฟล์ล่าสุดที่เก็บไว้ในเครื่อง
const CACHE = 'duty-ta-v3';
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
    (e.request.headers.has('range') ? fetch(e.request) : fetch(url.href, {cache: 'no-cache', credentials: 'same-origin'})).then(r => {
      if (r.status === 200) { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(key, c)); }
      return r;
    }).catch(() => caches.match(key))
  );
});
