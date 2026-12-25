/* ภาพ 3 มิติของบ้าน ถนน และสัตว์เลี้ยง (โหลดหลัง pets.js ก่อน petlife.js home.js homelife.js town.js)
   รูปอยู่ในโฟลเดอร์ w3 หนึ่งหน่วยของบ้านคือความกว้างตามแบบจำลอง BOX = [กว้าง สูง จุดกลางจากซ้าย จุดกลางจากล่าง] */
(function(){
'use strict';
const X = window.PETX; if (!X) return;
const DIR = 'w3/', V = '?v=2', PV = '?v=3', MK = window.PETMK, my = id => !!(MK && MK.ok(id)), al = id => MK && MK.disp && MK.disp(id) || id, /* รุ่นเก่าใช้ภาพชุดใหม่ในพันธุ์กับสีเดิม */ calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const BOX = {"0_00":[22.92,13.62,11.08,4.37],"0_01":[23.29,13.58,11.58,4.32],"0_10":[22.92,13.71,11.08,4.45],"0_11":[23.29,12.79,11.58,3.53],"1_00":[23.83,13.38,12.0,4.45],"1_01":[23.71,13.08,12.0,4.16],"1_10":[23.83,13.38,12.0,4.45],"1_11":[23.71,12.75,12.0,3.83],"2_00":[24.83,13.33,12.5,4.62],"2_01":[24.79,13.25,12.5,4.53],"2_10":[24.83,13.33,12.5,4.62],"2_11":[24.79,13.04,12.5,4.32],"3_00":[24.29,14.54,11.96,4.49],"3_01":[24.46,14.58,12.17,4.53],"3_10":[24.46,14.54,11.96,4.49],"3_11":[24.67,14.08,12.17,4.03],"4_00":[25.5,15.79,12.67,4.66],"4_01":[25.46,15.79,12.71,4.66],"4_10":[25.67,15.79,12.67,4.66],"4_11":[25.71,15.5,12.71,4.37],"5_00":[32.0,14.46,16.0,4.58],"5_01":[32.0,14.58,16.0,4.7],"5_10":[32.0,14.5,16.0,4.62],"5_11":[32.0,14.5,16.0,4.62],"6_00":[32.83,23.75,16.33,4.45],"6_01":[32.83,23.96,16.33,4.66],"6_10":[32.83,24.0,16.33,4.7],"6_11":[32.83,23.62,16.33,4.32]};
const CAR = {"c0_0":[11.61,5.54,5.22,1.54],"c0_1":[10.96,5.61,5.74,1.67],"c1_0":[12.59,5.61,6.13,1.61],"c1_1":[11.35,5.67,6.07,1.74],"c2_0":[11.48,5.48,5.02,1.48],"c2_1":[10.83,5.61,5.61,1.67],"c3_0":[11.28,6.26,4.96,1.28],"c3_1":[11.54,6.72,5.61,1.74],"c4_0":[16.5,7.04,7.63,1.61],"c4_1":[16.96,7.11,8.22,1.67],"c5_0":[12.65,5.67,6.2,1.67],"c5_1":[11.48,5.67,6.2,1.74],"lot_0":[18.67,8.16,9.37,3.89],"lot_1":[18.61,8.23,9.43,3.96],"train_0":[42.44,5.87,20.76,0.91],"train_1":[42.57,6.06,21.22,1.11]};
const fest = () => { const d = new Date(), k = (d.getMonth() + 1) * 100 + d.getDate(); return k >= 1215 || k <= 107; };
/* th สีบ้าน กระท่อมมีสีเดียว */
const house = (t, th, night) => { const f = (fest() ? 1 : 0) + '' + (night ? 1 : 0); return {src: `${DIR}h${t}_${t ? th : 'cream'}_${f}.webp?v=3`, b: BOX[t + '_' + f]}; };
const img = (n, c = '', s = '') => `<img src="${DIR}${n}.webp${/^s[0-3]_/.test(n) ? '?v=3' : V}" alt="" decoding="async" draggable="false"${c ? ` class="${c}"` : ''}${s ? ` style="${s}"` : ''}>`;
/* วางบ้านให้จุดกลางอยู่ที่ (x%, y%) ของกรอบที่กว้าง W หน่วย สูง H หน่วย */
const place = (t, th, night, x, y, W, H, c = '') => { const h = house(t, th, night), k = [1.08, 1.16, 1.12, 1.12, 1.1, 1, 1][t], b = h.b.map(v => v * k); y -= (t && t < 6 ? 2.6 : 0) / H * 100; return `<img src="${h.src}" alt="" decoding="async" draggable="false" class="w3h ${c}" style="width:${(b[0] / W * 100).toFixed(2)}%;left:${(x - b[2] / W * 100).toFixed(2)}%;bottom:${(100 - y - b[3] / H * 100).toFixed(2)}%">`; };

/* ---------- สัตว์เลี้ยง ---------- แผ่นภาพ 8 ช่อง 2 แถว แถวบนเดิน แถวล่างท่าอื่น ช่องละ 36 x 28 หน่วย เท้าอยู่เหนือขอบล่าง 11.4% */
const POSE = {sit: 0, blink: 1, sad: 2, sleep: 3, eat: 4, lie: 5, play: 6, paw: 7}, has = id => Object.prototype.hasOwnProperty.call(X.B, id);
const sheet = (id, baby, sm) => `${DIR}p/${sm ? 's' : ''}${id}${baby ? 'b' : ''}.webp${PV}`;
const bgi = (id, b, sm) => my(id) ? MK.need(id, b ? 1 : 0, sm ? 1 : 0) : `url(${sheet(id, b, sm)})`;
const spr = (id, pose, o = {}) => { id = al(has(id) ? id : 'orange'); const w = pose === 'walk', f = o.f || 0; return `<i class="w3p${w ? ' wk' : pose === 'sit' ? ' si' : ''}${o.c ? ' ' + o.c : ''}"${my(id) && !o.sm ? ` data-lf="${id}|${o.b ? 1 : 0}|${pose}"` : ''} style="background-image:${bgi(id, o.b, o.sm)};${w ? '' : `background-position:${(POSE[pose] / 7 * 100).toFixed(3)}% 100%;`}${f || my(id) ? `scale:${((1 + .13 * f) * (my(id) ? MK.sx(id) : 1)).toFixed(3)} ${(1 + .02 * f).toFixed(3)};` : ''}${o.s || ''}"></i>`; };
/* ---------- ท่าขยับเล็กๆ ---------- แผ่นที่สอง (a) แถวบนวิ่ง แถวล่าง หางซ้าย หางขวา เอียงคอ หันมอง เงยเคี้ยว หลับตาหมอบ เล่นซ้าย เล่นขวา */
const LFS = new WeakMap(), rr = (a, b) => a + Math.random() * (b - a), rep = (n, a) => Array.from({length: Math.round(n)}, () => a).flat();
const SEQ = {sit: k => { const r = Math.random(), rest = [['m0', rr(1200, 2600)], ['m1', k === 'cat' ? 420 : 130], ['m0', rr(500, 1500)]]; if (k === 'dog') return r < .46 ? rep(rr(4, 10), [['a0', 105], ['m0', 70], ['a1', 105], ['m0', 70]]) : r < .6 ? [['a2', rr(900, 1700)], ['m0', 500]] : r < .74 ? [['a3', rr(900, 2000)], ['m0', 300]] : rest; if (k === 'cat') return r < .3 ? rep(rr(1, 3), [['a0', 380], ['m0', 220], ['a1', 380], ['m0', 260]]) : r < .5 ? [['a3', rr(1000, 2600)], ['m0', 400]] : r < .58 ? [['a2', rr(700, 1300)]] : rest; return r < .36 ? rep(rr(2, 5), [['a0', 85], ['m0', 75], ['a1', 85], ['m0', 90]]) : r < .56 ? [['a3', rr(800, 1700)], ['m0', 300]] : r < .64 ? [['a2', 800]] : rest; },
 eat: () => [['m4', rr(500, 1000)], ['a4', 230], ['m4', 260], ['a4', 230]], lie: k => Math.random() < .35 ? [['a5', rr(1600, 3600)], ['m5', 900]] : [['m5', rr(1500, 3400)], ['a5', 150]], play: k => k === 'dog' ? rep(3, [['a6', 105], ['m6', 65], ['a7', 105], ['m6', 65]]) : [['m6', rr(300, 700)], ['a6', 170], ['a7', 170]]};
function lifeTick(){ if (document.hidden || calm()) return; const L = document.querySelectorAll('.w3p[data-lf]'); if (!L.length) return; const t = performance.now(); L.forEach(e => { let s = LFS.get(e); if (!s) { const [id, b, ps] = e.dataset.lf.split('|'); s = {id, b: +b, ps, k: (X.B[id] || {}).k, at: t, q: [], n: 0, img: ''}; LFS.set(e, s); }
  if (!MK.ready(s.id, s.b, 0)) return; if (!MK.ready(s.id, s.b, 2)) { if (t - s.at > 500) MK.need(s.id, s.b, 2); return; }
  const put = f => { const a = f[0] === 'a', im = MK.need(s.id, s.b, a ? 2 : 0); if (s.img !== im) { e.style.backgroundImage = im; s.img = im; } e.style.backgroundPosition = `${(+f[1] / 7 * 100).toFixed(3)}% 100%`; };
  if (s.ps === 'walk') { const im = MK.need(s.id, s.b, e.closest('.run,.prun') ? 2 : 0); if (s.img !== im) { e.style.backgroundImage = im; s.img = im; } return; } if (!SEQ[s.ps]) return; if (t < s.n) return; if (!s.q.length) { if (!s.on) { s.on = 1; e.classList.remove('si'); } s.q = SEQ[s.ps](s.k); } const f = s.q.shift(); put(f[0]); s.n = t + f[1] - 16; }); }
setInterval(lifeTick, 45);
const isB = p => X.baby(p) > .45, sz = p => .74 + .26 * Math.min(1, ((p.age || 0) / 24) / 20);
const TH = Object.keys(X.B);
/* รูปเล็กในรายการ */
const thumb = (id, z, baby) => { id = al(id); if (my(id)) return `<span class="pbx" style="width:${z}px;height:${z}px">${spr(id, 'sit', {b: baby, sm: z < 110})}</span>`; const i = Math.max(0, TH.indexOf(id)); return `<i class="pth" style="width:${z}px;height:${z}px;background-image:url(${DIR}pets.webp${PV});background-position:${(i % 10) / 9 * 100}% ${(Math.floor(i / 10) + (baby ? 4 : 0)) / 7 * 100}%"></i>`; };
const pose = p => p.dead || p.stay ? 'sleep' : p.sick || p.food < 12 ? 'sad' : 'sit';
const pic = (p, z, ps) => `<span class="pbx" style="width:${z}px;height:${Math.round(z * .86)}px">${spr(p.id, ps || pose(p), {b: isB(p), f: X.fat(p)})}</span>`;
const hero = (id, b) => my(id = al(id)) ? MK.heroImg(id, b ? 1 : 0) : `<img src="${DIR}p/h${id}${b ? 'b' : ''}.webp${PV}" alt="" draggable="false">`;
const pre = (id, baby, sm) => { id = al(id); if (my(id)) { MK.need(id, baby ? 1 : 0, sm ? 1 : 0); return null; } const i = new Image(); i.src = sheet(id, baby, sm); return i; };

/* ---------- เดินเล่นบนพื้นที่ที่กำหนด ใช้ในเมืองและหน้าบ้าน ---------- */
/* e กล่องที่วางแบบ absolute ใช้ transform เป็นเปอร์เซ็นต์ของกล่องแม่ R = [x0,x1,y0,y1] เป็น % */
function roam(e, R, o = {}){ const box = e.parentNode, sp = o.sp || 5, st = {x: R[0] + Math.random() * (R[1] - R[0]), y: R[2] + Math.random() * (R[3] - R[2]), t: 0, on: true}; const set = (ps, d) => { const s = e.firstChild; e.innerHTML = spr(o.id, ps, {b: o.b, sm: o.sm, f: o.f}); if (s && d == null) d = e._d; e._d = d || 1; e.style.setProperty('--d', e._d); };
  const go = (x, y, ms) => { e.style.transition = ms ? `left ${ms}ms linear,top ${ms}ms linear` : 'none'; e.style.left = x + '%'; e.style.top = y + '%'; e.style.zIndex = o.z != null ? o.z : Math.round(y); st.x = x; st.y = y; };
  go(st.x, st.y, 0); set(calm() ? 'sit' : 'sit', Math.random() < .5 ? 1 : -1); if (calm()) return () => {};
  const step = () => { if (!st.on || !e.isConnected) return; if (document.hidden) { st.t = setTimeout(step, 3000); return; } if (Math.random() < .62) { const x = R[0] + Math.random() * (R[1] - R[0]), y = R[2] + Math.random() * (R[3] - R[2]), W = box.clientWidth, H = box.clientHeight, d = Math.hypot((x - st.x) * W, (y - st.y) * H * 1.8) / 100, ms = Math.max(500, d / (W * sp / 100) * 1000); set('walk', x < st.x ? -1 : 1); go(x, y, ms); st.t = setTimeout(() => { if (e.isConnected) set('sit'); st.t = setTimeout(step, 900 + Math.random() * 3200); }, ms); } else { set(['sit', 'lie', 'paw', 'sit', 'play'][Math.floor(Math.random() * 5)]); st.t = setTimeout(step, 2200 + Math.random() * 4200); } };
  st.t = setTimeout(step, 300 + Math.random() * 2600); return () => { st.on = false; clearTimeout(st.t); }; }
/* กล่องสัตว์เลี้ยงที่เดินเองได้ ใส่ใน HTML แล้วจะเริ่มเดินเอง */
let wq = 0; const wire = () => { wq = 0; document.querySelectorAll('.w3r[data-r]').forEach(e => { const [id, b, f, sm, sp, z, ...R] = e.dataset.r.split(','); e.removeAttribute('data-r'); roam(e, R.map(Number), {id, b: +b, f: +f, sm: +sm, sp: +sp, z: z === '' ? null : +z}); }); };
const auto = (p, w, R, o = {}) => { if (!wq) { wq = 1; setTimeout(wire, 40); } return `<b class="w3r${o.c ? ' ' + o.c : ''}" data-r="${[p.id, isB(p) ? 1 : 0, X.fat(p).toFixed(2), o.sm ? 1 : 0, o.sp || 9, o.z == null ? '' : o.z, ...R].join()}" style="width:${w}%"></b>`; };
window.W3 = {auto, DIR, V, BOX, CAR, fest, house, place, img, spr, sheet, pic, thumb, pose, isB, sz, pre, roam, hero};
const css = document.createElement('style'); css.textContent = `
.w3p{display:block;width:100%;aspect-ratio:36/28;background-size:800% 200%;background-repeat:no-repeat;transform-origin:50% 88.6%}.w3p.wk{background-position:0 0;animation:psW var(--pw,.72s) steps(8) infinite}@keyframes psW{to{background-position:114.2857% 0}}
.w3p.si{animation:psB 4.300s steps(1) infinite}@keyframes psB{0%,95.900%{background-position:0% 100%}96%,99%{background-position:14.286% 100%}}
.pth{display:block;background-size:1000% 800%;background-repeat:no-repeat}.pbx{display:block;position:relative;overflow:hidden;flex:none}.pbx .w3p{position:absolute;width:146%;left:-25%;bottom:-3%}
.w3r{position:absolute;display:block;transform:translate(-50%,-88.6%);pointer-events:none}.w3r .w3p{transform:scaleX(var(--d,1))}.w3r::before{content:"";position:absolute;left:27%;right:27%;bottom:6.500%;height:10%;border-radius:50%;background:radial-gradient(closest-side,#1E2A1866,transparent)}.w3h{position:absolute;height:auto;display:block;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
@media (prefers-reduced-motion:reduce){.w3p{animation:none!important}}`; document.head.appendChild(css);
})();
