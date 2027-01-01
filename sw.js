// หน้าเว็บกับข้อมูลเวร: ถามเซิร์ฟเวอร์ก่อนทุกครั้ง ออฟไลน์ค่อยใช้ของในเครื่อง
// รูปกับโค้ด: ดูลายนิ้วมือไฟล์จาก ver.json ไฟล์ไหนไม่เปลี่ยนหยิบจากในเครื่องทันที ไม่ถามเน็ต
// (GitHub Pages ติดเวลาใหม่ให้ทุกไฟล์ทุกครั้งที่เอาขึ้น ถ้าถามด้วยเวลา จะโหลดใหม่หมดทุกครั้ง)
const CACHE = 'duty-ta-v3', HC = 'duty-h1', MK = self.registration.scope + '__map';
let MAP = null, NAV = null, LD = null;
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), sha = async b => hex(await crypto.subtle.digest('SHA-1', b)).slice(0, 8), enc = t => new TextEncoder().encode(t);
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== HC).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const load = () => LD || (LD = (async () => { try { const r = await (await caches.open(HC)).match(MK); if (r && !MAP) MAP = await r.json(); } catch(e){} })());
/* หน้าใหม่มาถึง: ตรวจว่าแผ่นลายนิ้วมือตรงกับหน้านี้จริง ไม่ตรงก็ไม่ใช้ กลับไปถามเน็ตแบบเดิม */
async function check(txt){ await load(); const m = txt.match(/<!--b:([0-9a-f]{8})-->/), b = m && m[1]; if (!b) { MAP = null; return; } const i = await sha(enc(txt.replace(m[0], '<!--b:00000000-->'))); if (MAP && MAP.b === b && MAP.i === i) return; try { const r = await fetch('ver.json?b=' + b, {cache: 'no-store'}), t = r.ok ? await r.text() : ''; if (t && await sha(enc(t)) === b) { const o = JSON.parse(t); if (o.i === i) { o.b = b; MAP = o; const c = await caches.open(HC); await c.put(MK, new Response(JSON.stringify(o), {headers: {'content-type': 'application/json'}})); tidy(c, o).catch(() => {}); return; } } } catch(e){ if (MAP) return; } MAP = null; }
async function tidy(c, o){ for (const q of await c.keys()) { const u = new URL(q.url), h = u.searchParams.get('h'); if (h && o.f[rel(u)] !== h) await c.delete(q); } }
const BASE = new URL(self.registration.scope).pathname, rel = u => decodeURIComponent(u.pathname).slice(BASE.length);
const lim = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
const net = (rq, u) => fetch(u.href, {cache: 'no-cache', credentials: 'same-origin'});
async function asset(e, u){ if (NAV) await lim(NAV, 5000); else if (!MAP) await load(); const h = MAP && MAP.f[rel(u)]; if (!h) return plain(e, u); const c = await caches.open(HC), k = u.origin + u.pathname + '?h=' + h, hit = await c.match(k); if (hit) return hit;
  const old = await caches.open(CACHE), pk = u.origin + u.pathname; try { const o = await old.match(pk); if (o) { if (await sha(await o.clone().arrayBuffer()) === h) { e.waitUntil(c.put(k, o.clone()).then(() => old.delete(pk)).catch(() => {})); return o; } } } catch(x){}
  try { const r = await net(e.request, u); if (r.status === 200) { const a = r.clone(), b = r.clone(); e.waitUntil((async () => { if (await sha(await a.arrayBuffer()) === h) { await c.put(k, b); await old.delete(pk); } })().catch(() => {})); } return r; } catch(x){ const o = await old.match(pk); if (o) return o; throw x; } }
/* สัญญาณอ่อน รอหน้าแรก 4 วินาที ถ้ายังไม่ตอบและมีของในเครื่อง เปิดของในเครื่องก่อน ไม่ให้ค้างจอขาว */
async function nav(e, u){ const key = u.origin + u.pathname, o = await caches.open(CACHE).then(c => c.match(key)).catch(() => null); if (!o) return plain(e, u); const ac = new AbortController(), tm = setTimeout(() => ac.abort(), 4000); try { const r = await fetch(u.href, {cache: 'no-cache', credentials: 'same-origin', signal: ac.signal}); clearTimeout(tm); if (r.status === 200) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(ca => ca.put(key, c)).catch(() => {})); return r; } return r.status >= 500 ? o : r; } catch(x){ clearTimeout(tm); return o; } }
function plain(e, u){ const key = u.origin + u.pathname; return (e.request.headers.has('range') ? fetch(e.request) : net(e.request, u)).then(r => { if (r.status === 200) { const c = r.clone(); e.waitUntil(caches.open(CACHE).then(ca => ca.put(key, c)).catch(() => {})); } return r; }).catch(async x => { const o = await caches.match(key); if (o) return o; throw x; }); }
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; const u = new URL(e.request.url); if (u.origin !== location.origin || /\/(b\.txt|ver\.json)$/.test(u.pathname)) return;
  if (e.request.mode === 'navigate' && /(\/|index\.html)$/.test(u.pathname) && u.pathname.length <= BASE.length + 10) { const p = nav(e, u); const w = p.then(r => r.clone().text()).then(check).catch(() => {}); NAV = w; w.then(() => { if (NAV === w) NAV = null; }); e.waitUntil(w); return e.respondWith(p); }
  if (/\.(js|webp|png|jpg|svg)$/.test(u.pathname) && !e.request.headers.has('range')) return e.respondWith(asset(e, u)); e.respondWith(plain(e, u)); });
