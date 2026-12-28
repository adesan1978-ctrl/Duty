/* สิงโตเฝ้าบ้าน: เดินหน้าบ้าน หยุดมอง แล้วหมอบเฝ้า แตะแล้วเปิดตัว 3 มิติ
   ขึ้นที่บ้านของคนที่เลี้ยงสิงโต (ตัวที่ใส่ชุดอยู่ใช้ภาพเดิม ชุดจะได้ไม่หาย) บ้านไหนไม่มีสิงโตไม่โหลดภาพเลย */
(function(){
'use strict';
const V = '?v=1', COL = 9, ROW = 6, FPS = 19, SP = .197;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, rr = (a, b) => a + Math.random() * (b - a), night = () => !!(window.HOUSE && HOUSE.per && HOUSE.per() === 'night'), src = () => `w3/guard_${night() ? 1 : 0}.webp${V}`;
/* ที่ยืน: กว้าง (% ของฉาก) ระดับเท้า ช่วงเดินซ้ายขวา */
const LANE = {w: 46, y: 81.5, a: 26, b: 58}, BIG = {w: 40, y: 84.5, a: 27, b: 73, big: 1};
/* ฉากบ้านใส่ป้ายนี้แทนตัวสัตว์เลี้ยง แล้วสิงโตจะมาเดินเอง z 1 คือเจ้าของพักอยู่ ให้หมอบเฝ้าอย่างเดียว */
const tag = (id, z) => id === 'lion' ? `<b class="gd0" data-z="${z ? 1 : 0}" hidden></b>` : '';
let IMG = {}; const load = u => { if (!IMG[u]) { const i = IMG[u] = new Image(); i.decoding = 'async'; i.src = u; } return IMG[u]; };
function put(box, o, zz){ const u = src(), im = load(u); if (!im.complete || !im.naturalWidth) return;
  const e = document.createElement('span'); e.className = 'gd' + (o.big ? ' big' : ''); e.setAttribute('role', 'button'); e.setAttribute('aria-label', 'สิงโตเฝ้าบ้าน แตะเพื่อเปิดดูแบบ 3 มิติ'); e.style.width = o.w + '%'; e.style.top = o.y + '%'; e.innerHTML = `<u></u><i style="background-image:url(${u})"></i>`; box.appendChild(e);
  /* มีกล่องของขวัญวางอยู่ ไม่เดินไปบัง */ if (box.querySelector('.hf-gift')) o = Object.assign({}, o, {a: 46});
  const p = e.lastChild, S = {x: rr(Math.max(o.a, Math.min(62, o.b - 4)), o.b), d: Math.random() < .5 ? -1 : 1, m: 'look', f: 24, t: 0, n: 0, to: 0, vis: 1, last: 0}, cell = k => { p.style.backgroundPosition = `${k % COL / (COL - 1) * 100}% ${Math.floor(k / COL) / (ROW - 1) * 100}%`; }, pos = () => { e.style.left = S.x.toFixed(2) + '%'; e.style.setProperty('--d', S.d); };
  /* ภาพหันซ้ายอยู่แล้ว เดินขวาให้กลับด้าน */
  const go = m => { S.m = m; S.n = 0; if (m === 'walk') { S.to = S.x > (o.a + o.b) / 2 ? rr(o.a, o.a + 6) : rr(o.b - 6, o.b); S.d = S.to < S.x ? 1 : -1; } else S.end = m === 'look' ? S.x < 48 ? rr(26, 40) : rr(50, 105) : m === 'lie' ? zz ? 1e9 : (night() ? rr(260, 420) : rr(120, 230)) : 0; };
  const pp = (n, a, len, k) => { const q = Math.floor(n / k) % (len * 2 - 2); return a + (q < len ? q : len * 2 - 2 - q); };
  const step = () => { S.n++; if (S.m === 'walk') { cell(S.n % 24); const v = o.w * SP / FPS; S.x += S.to < S.x ? -v : v; pos(); if (Math.abs(S.to - S.x) <= v) go('look'); }
    else if (S.m === 'look') { cell(S.n < 14 ? 24 + Math.floor(S.n / 2) : pp(S.n - 14, 31, 7, 3)); if (S.n > S.end) go(/* ริมซ้ายเป็นที่จอดรถ แค่ตรวจแล้วเดินต่อ ไม่นอนบังรถ */ S.x > 48 && Math.random() < (night() ? .7 : .42) ? 'down' : 'walk'); }
    else if (S.m === 'down') { cell(38 + Math.min(7, S.n >> 1)); if (S.n > 15) go('lie'); }
    else if (S.m === 'lie') { cell(pp(S.n, 46, 8, 4)); if (S.n > S.end) go('up'); }
    else { cell(38 + Math.max(0, 7 - (S.n >> 1))); if (S.n > 15) go('walk'); } };
  pos(); cell(zz ? 46 : 30); go(zz ? 'lie' : 'look'); if (window.IntersectionObserver) { S.vis = 0; const io = new IntersectionObserver(E => { S.vis = E[E.length - 1].isIntersecting; }); io.observe(e); }
  if (!calm()) { const loop = t => { if (!e.isConnected) return; requestAnimationFrame(loop); if (!S.vis || document.hidden) { S.last = t; return; } if (t - S.last < 1000 / FPS - 3) return; S.last = t; step(); }; requestAnimationFrame(loop); }
  e.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); show(); }); }
/* หน้า 3 มิติ โหลดเฉพาะตอนแตะ */
function show(){ if (document.querySelector('.gd-pg')) return; try { sfx('hi'); } catch(e){} const d = document.createElement('div'); d.className = 'gd-pg'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', 'สิงโต 3 มิติ'); d.innerHTML = `<p>กำลังเรียกสิงโต</p><iframe src="w3/lion3d.html?v=2" title="สิงโต 3 มิติ" allow="autoplay"></iframe><button type="button" aria-label="ปิด">${typeof I === 'function' ? I('left') : 'ปิด'}</button>`; document.body.appendChild(d); const off = () => { d.querySelector('iframe').src = 'about:blank'; d.remove(); removeEventListener('keydown', k); }, k = e => { if (e.key === 'Escape') off(); }; d.querySelector('button').onclick = () => { try { sfx('tap'); } catch(e){} off(); }; addEventListener('keydown', k); }
setInterval(() => { if (document.hidden) return; document.querySelectorAll('.gd0').forEach(g => { const b = g.parentNode; if (b.querySelector(':scope>.gd')) return; put(b, b.classList.contains('tw-p') ? LANE : BIG, +g.dataset.z); }); }, 500);
window.GUARD = {tag, show};
const css = document.createElement('style'); css.textContent = `
.tw-vp .vpp.im{display:grid;place-items:end center}.tw-vp .vpp.im img{width:100%;height:100%;object-fit:contain;transform:scale(.9);transform-origin:50% 88%}.gd{position:absolute;display:block;aspect-ratio:320/256;transform:translate(-50%,-83%);z-index:80;cursor:pointer;-webkit-tap-highlight-color:transparent;pointer-events:none}.gd i{position:absolute;inset:0;background-size:900% 600%;background-repeat:no-repeat;transform:scaleX(var(--d,1))}.gd::after{content:"";position:absolute;left:12%;right:12%;top:8%;bottom:8%;pointer-events:auto}.gd u{position:absolute;left:14%;right:22%;bottom:11.5%;height:11%;border-radius:50%;background:radial-gradient(closest-side,#120c0499,#120c0400)}
.gd-pg{position:fixed;inset:0;z-index:100000;background:#F3DFC0}.gd-pg iframe{position:absolute;inset:0;width:100%;height:100%;border:0}.gd-pg p{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:#3B2114;font-size:18px}.gd-pg button{position:absolute;left:14px;top:calc(14px + env(safe-area-inset-top));width:46px;height:46px;border:0;border-radius:16px;background:#FFF6E6;color:#3B2114;display:grid;place-items:center;box-shadow:0 3px 0 #C98F54;cursor:pointer}`; document.head.appendChild(css);
})();
