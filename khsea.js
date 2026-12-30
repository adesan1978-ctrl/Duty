/* ทะเลลึก: ออกเรือแต่ละเที่ยวเจอทะเลคนละแบบ มีโลมา วาฬบรูด้า ฝูงนกบอกหมายปลา ฟ้าแลบไกลๆ
   ต่อเข้ากับ khlong.js ผ่าน KSEA.trip กับ KSEA.attach ไม่อ่านเขียนฐานข้อมูล */
(() => {
const D = 'w3/kl/', one = a => a[Math.floor(Math.random() * a.length)], rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/* k ไฟล์ฉาก n ชื่อเที่ยว s คำทักตอนถึงหมาย b ปลาที่มาบ่อยขึ้น r แรงโคลงเรือ (องศา) c สีน้ำทับตัวปลา m ประกายผิวน้ำ g ฝูงนก d โลมา w วาฬ l ฟ้าแลบ u แสงจากใต้น้ำ */
const T = {
 day: [
  {k: 'd1', n: 'ทะเลเปิดฟ้าใส', s: 'พ้นฝั่งมาไกลแล้ว ไม่มีอะไรบังขอบฟ้าเลย', b: 'itomon krathongroem phraathit thuna', r: .55, c: [.05, .16, .27], m: .5, g: 1, d: 1, w: 1},
  {k: 'd2', n: 'หมู่เกาะหินปูน', s: 'จอดใกล้เกาะ ปลาแนวหินชอบอยู่แถวนี้', b: 'karang kaphongdaeng mong mothale takhong', r: .4, c: [.06, .30, .30], m: .45, g: 1, d: 1},
  {k: 'd3', n: 'ฝนตั้งเค้า', s: 'เมฆดำมาทางโน้น ปลาใหญ่ชอบขึ้นก่อนฝน', b: 'krathongdam chonthale chalamkhon mong', r: 1.15, c: [.08, .15, .19], m: .2, l: 1},
  {k: 'd4', n: 'หมอกเช้ากลางทะเล', s: 'ทะเลนิ่งเหมือนกระจก เสียงน้ำแตะเรือเบาๆ', b: 'thuna insi sak phraathit', r: .28, c: [.20, .26, .30], m: .2, d: 1, w: 1}],
 eve: [
  {k: 'e1', n: 'ตะวันตกน้ำ', s: 'แดดสุดท้ายของวัน ปลาออกล่ากันแล้ว', b: 'sak insi chaliap chonthale', r: .5, c: [.16, .12, .09], m: .5, g: 1, d: 1},
  {k: 'e2', n: 'ฟ้าม่วงหลังตะวันลับ', s: 'ฟ้าสีนี้มีไม่กี่นาที เรือลำอื่นเริ่มกลับฝั่งแล้ว', b: 'kaphongdaeng karang chalamhudam mothale', r: .45, c: [.15, .09, .18], m: .3, d: 1}],
 night: [
  {k: 'n1', n: 'ทางช้างเผือก', s: 'ไม่มีไฟเมืองเลย ดาวเต็มฟ้าไปหมด', b: 'phayanak chalamkhon chalamhudam', r: .4, c: [.03, .06, .13], m: .3},
  {k: 'n2', n: 'คืนเรือไดหมึก', s: 'ไฟเขียวล่อหมึกอยู่ตรงขอบฟ้า คืนนี้หมึกขึ้น', b: 'muekhom sikun thu', r: .5, c: [.03, .13, .10], m: .3},
  {k: 'n3', n: 'ทะเลเรืองแสง', s: 'แพลงก์ตอนเรืองแสง แตะน้ำตรงไหนสว่างตรงนั้น', b: 'thu sikun phayanak chalamhudam', r: .45, c: [.02, .11, .20], m: .5, u: 1}]};
Object.values(T).forEach(L => L.forEach(x => { x.b = new Set(x.b.split(' ')); }));
const ALL = Object.values(T).reduce((a, b) => a.concat(b), []);
/* เที่ยวใหม่ไม่ซ้ำเที่ยวที่แล้ว ฝนตกจริงได้ฉากฝน */
let last = ''; try { last = localStorage.getItem('dutySeaT') || ''; } catch(e){}
function trip(p, rain, want){ const hr = new Date().getHours(), L = (T[p] || T.day).filter(q => q.k !== 'd4' || hr < 10), x = ALL.find(q => q.k === want) || (rain && p === 'day' ? L.find(q => q.l) : one(L.filter(q => q.k !== last))) || L[0]; last = x.k; try { localStorage.setItem('dutySeaT', last); } catch(e){} return x; }

/* c: g ผืนวาด, G กรอบภาพ, M จุดเริ่มผืนวาด, R, p, lvl, quiet, au, talk, drops, rip, busy, sp จุดปลาฮุบ */
function attach(V, c){
  const HZ = .447, img = {}, load = k => { if (img[k]) return; const i = img[k] = new Image(); i.decoding = 'async'; i.onload = () => { const ok = () => { i.ok = 1; }; i.decode ? i.decode().then(ok, ok) : ok(); }; i.src = `${D}${k}.webp?v=1`; };
  const NA = c.p === 'night' ? .5 : c.p === 'eve' ? .8 : 1; let t = 0, dolT = rnd(16, 30), dol = null, whT = rnd(45, 90), wh = null, bl = [], li = null, liT = rnd(4, 9), gx = null, ga = 0;
  /* เรือโคลง ให้ทั้งภาพเอียงกับยกเบาๆ ทำที่ตัวประมวลภาพ ไม่กินแรงเครื่อง */
  const vw = c.R.querySelector('.klg-vw'), rk = !c.quiet && vw.animate && c.lvl() < 2 ? vw.animate([{transform: `scale(1.035) rotate(${-V.r}deg) translateY(${-V.r * 5}px)`}, {transform: `scale(1.035) rotate(${V.r * .7}deg) translateY(${V.r * 6}px)`, offset: .5}, {transform: `scale(1.035) rotate(${-V.r}deg) translateY(${-V.r * 5}px)`}], {duration: V.r > 1 ? 5200 : 7600, iterations: Infinity, easing: 'ease-in-out'}) : null;
  if (V.l && !c.quiet) { li = document.createElement('div'); li.className = 'ks-li'; li.setAttribute('aria-hidden', 'true'); c.R.querySelector('.klg-st').appendChild(li); }
  /* โลมาสามตัวกระโดดผ่านหัวเรือจากขวาไปซ้าย */
  const W = () => c.G().cw, Y = y => y * c.G().h - c.M().y0;
  function dolD(dt){ const g = c.g; if (!dol) { if ((dolT -= dt) > 6 || !V.d) return; load('sea_dol'); if (dolT > 0 || !img.sea_dol.ok || c.busy() || c.lvl() > 1) return; dol = {t: 0, s: [0, .55, 1.25].map((d, i) => ({d, y: [.515, .535, .505][i], z: [.30, .35, .27][i], n: 0}))}; c.talk('โลมามาเล่นข้างเรือ', 2600); return; }
    dol.t += dt; let on = 0; const I = img.sea_dol, iw = I.naturalWidth / 3, ih = I.naturalHeight; dol.s.forEach(o => { const q = dol.t - o.d; if (q < 0) { on = 1; return; } const P = 1.5, hop = Math.floor(q / P), u = q % P / 1.05; if (hop > 3) return; on = 1; if (u > 1) return; const x = 1.12 - (hop + u * .72) * .30 - o.d * .02, w = o.z * W(), h = w * ih / iw, y = Y(o.y), up = Math.sin(u * Math.PI) * h * .95, f = u < .36 ? 0 : u < .66 ? 1 : 2; if (o.n === hop * 2) { o.n++; c.drops(x, o.y, 5, .7); c.rip(.8, x * W(), o.y); } if (u > .9 && o.n === hop * 2 + 1) { o.n++; c.drops(x - .04, o.y, 8, .8, 'b'); c.rip(1, x * W(), o.y); }
      g.save(); g.beginPath(); g.rect(0, 0, W() * 1.2, y); g.clip(); g.globalAlpha = NA; g.drawImage(I, f * iw, 0, iw, ih, x * W() - w / 2, y - up - h * .10 + (1 - Math.sin(u * Math.PI)) * h * .55, w, h); g.restore(); });
    if (!on) { dol = null; dolT = rnd(70, 130); } }
  /* ฟองขาวที่โคนตัววาฬกับโลมา */
  let fI = null; const foam = (x, y, w, a) => { if (!fI) { fI = document.createElement('canvas'); fI.width = 256; fI.height = 64; const q = fI.getContext('2d'); for (let i = 0; i < 150; i++) { const u = rnd(-1, 1), v = rnd(-1, 1), k = 1 - u * u; q.globalAlpha = rnd(.12, .5) * k; q.fillStyle = '#F4FAFC'; q.beginPath(); q.ellipse(128 + u * 118, 32 + v * 18 * k, rnd(3, 12), rnd(2, 5), 0, 0, 7); q.fill(); } } const g = c.g; g.globalAlpha = a * NA; g.drawImage(fI, x - w / 2, y - w * .10, w, w * .20); g.globalAlpha = 1; };
  /* วาฬบรูด้าขึ้นมากินปลา ตัวจริงอยู่ในอ่าวไทย */
  function whD(dt){ const g = c.g; if (!wh) { if ((whT -= dt) > 8 || !V.w) return; load('sea_wha'); if (whT > 0 || !img.sea_wha.ok || c.busy() || dol || c.lvl() > 1) return; wh = {t: 0, n: 0, x: rnd(.56, .72)}; return; }
    wh.t += dt; const q = wh.t, I = img.sea_wha, iw = I.naturalWidth / 2, ih = I.naturalHeight, y = Y(.500), w = W() * .34, h = w * ih / iw, E = v => v * v * (3 - 2 * v); let f = 0, k = 0;
    if (q < 7) k = E(clamp(q / 1.7, 0, 1)) * (1 - E(clamp((q - 4.4) / 2.2, 0, 1))); else { f = 1; k = E(clamp((q - 8) / 1.6, 0, 1)) * (1 - E(clamp((q - 11) / 2, 0, 1))); }
    if (!wh.n) { wh.n = 1; c.au.boom(); c.drops(wh.x, .5, 12, 1); c.rip(2, wh.x * W(), .5); c.talk('วาฬบรูด้าขึ้นมากินปลา ตัวจริงก็อยู่ในอ่าวไทยนะ', 4600); } if (q > 5.6 && wh.n < 2) { wh.n = 2; c.drops(wh.x, .5, 10, .8); c.au.hiss(900, 260, 1.1, .3); } if (q > 11.6 && wh.n < 3) { wh.n = 3; c.rip(1.4, (wh.x - .1) * W(), .5); }
    if (k > .01) { g.save(); g.beginPath(); g.rect(0, 0, W() * 1.2, y); g.clip(); g.globalAlpha = Math.min(1, NA + .1); const x = f ? wh.x - (q - 8) * .035 : wh.x, s = f ? .8 : 1; g.drawImage(I, f * iw, 0, iw, ih, x * W() - w * s / 2, y - h * s * k, w * s, h * s); g.restore(); foam(x * W() - (f ? 0 : w * .06), y, w * s * (f ? 1.05 : 1.02) * (1 + Math.sin(t * 3) * .04), Math.min(1, k * 2) * .95); foam(x * W() - w * .02, y + h * .02, w * s * .8 * (1 + Math.sin(t * 4.1) * .05), Math.min(1, k * 2) * .7); if (Math.random() < dt * 7) c.rip(.5, (x + rnd(-.1, .1)) * W(), .502); }
    if (q > 13.4) { wh = null; whT = rnd(150, 260); } }
  /* นกวนอยู่ตรงไหน ข้างล่างมีฝูงปลา */
  function birdD(dt){ const s = c.sp(); if (!V.g || c.lvl() > 1) return; ga = clamp(ga + (s ? dt : -dt) * .7, 0, 1); if (s) gx = s.x; if (ga < .02 || gx == null) return; const g = c.g; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c.p === 'eve' ? '#3A2A2A' : '#FFFFFF';
    for (let i = 0; i < 6; i++) { const a = t * (.55 + i * .05) + i * 1.05, x = (gx + Math.cos(a) * (.10 + i * .012)) * W(), y = Y(.505 + Math.sin(a) * .022 - i * .006), z = W() * (.014 + (Math.sin(a) + 1) * .005), f = Math.sin(t * 9 + i * 2) * .55; g.globalAlpha = ga * .9; g.lineWidth = z * .26; g.beginPath(); g.moveTo(x - z, y - z * f); g.quadraticCurveTo(x - z * .45, y - z * (.35 + f * .3), x, y); g.quadraticCurveTo(x + z * .45, y - z * (.35 + f * .3), x + z, y - z * f); g.stroke(); } g.restore(); }
  /* จุดเรืองแสง ลอยขึ้นตรงที่น้ำถูกแตะ */
  let bI = null; const blob = () => { if (bI) return bI; const a = bI = document.createElement('canvas'); a.width = 96; a.height = 48; const q = a.getContext('2d'); q.scale(1, .5); const r = q.createRadialGradient(48, 48, 2, 48, 48, 48); r.addColorStop(0, 'rgba(150,240,255,.95)'); r.addColorStop(.35, 'rgba(50,170,255,.5)'); r.addColorStop(1, 'rgba(20,90,255,0)'); q.fillStyle = r; q.fillRect(0, 0, 96, 96); return a; };
  const lum = (x, y, k = 1) => { if (V.u && bl.length < 26) bl.push({x, y, t: 0, k, d: rnd(1.1, 2)}); };
  function lumD(dt){ if (!V.u) return; if (Math.random() < dt * 5) lum(rnd(.1, 1) * W(), Y(rnd(.52, .70)), rnd(.3, .7)); const g = c.g; g.save(); g.globalCompositeOperation = 'lighter'; bl = bl.filter(o => { o.t += dt; const u = o.t / o.d; if (u >= 1) return false; const w = W() * .20 * o.k * (.5 + u); g.globalAlpha = Math.sin(u * Math.PI) * .8; g.drawImage(blob(), o.x - w / 2, o.y - w / 4, w, w / 2); return true; }); g.restore(); }
  function storm(dt){ if (!li || (liT -= dt) > 0) return; liT = rnd(7, 18); li.style.left = rnd(35, 75) + '%'; li.classList.remove('on'); void li.offsetWidth; li.classList.add('on'); setTimeout(() => { try { c.au.hiss(150, 60, 2.6, .34, .4); } catch(e){} }, rnd(900, 2400)); }
  return {V, lum, tick(dt){ t += dt; if (rk && c.lvl() > 1 && rk.playState === 'running') rk.cancel(); lumD(dt); birdD(dt); dolD(dt); whD(dt); storm(dt); }, end(){ if (rk) rk.cancel(); Object.values(img).forEach(i => { i.onload = null; }); }, _t: {dol: () => { dolT = 0; load('sea_dol'); }, wha: () => { whT = 0; load('sea_wha'); }}}; }
window.KSEA = {T, ALL, trip, attach, last: () => last};
const s = document.createElement('style'); s.textContent = `.ks-li{position:absolute;top:18%;width:46%;height:28%;margin-left:-23%;z-index:2;pointer-events:none;opacity:0;background:radial-gradient(50% 50% at 50% 70%,#E9F1FFd9,#C4D6FF66 45%,#fff0)}.ks-li.on{animation:ksL .9s linear}@keyframes ksL{0%,100%{opacity:0}8%{opacity:.9}16%{opacity:.15}26%{opacity:.75}60%{opacity:.12}}.ks-nm{position:absolute;left:0;right:0;top:51%;z-index:18;text-align:center;pointer-events:none;color:#fff;padding:13px 12px 14px;background:linear-gradient(90deg,#0b1f3300,#0b1f33a8 22%,#0b1f33a8 78%,#0b1f3300);animation:ksN 4.6s ease both}.ks-nm small{display:block;font:600 14px/1.5 var(--head);opacity:.92}.ks-nm b{display:block;font:700 26px/1.45 var(--head)}@keyframes ksN{0%{opacity:0;transform:translateY(8px)}12%,82%{opacity:1;transform:none}100%{opacity:0}}@media(prefers-reduced-motion:reduce){.ks-li{display:none}.ks-nm{animation:none}}`; document.head.appendChild(s);
})();
