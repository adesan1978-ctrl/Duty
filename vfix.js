/* iPhone ที่เพิ่มแอปไว้หน้าโฮม บางครั้งเก็บแป้นพิมพ์แล้วจอไม่ยืดกลับ หน้าจอครึ่งล่างจึงหาย (ข้อผิดพลาดของ iOS เอง)
   ไฟล์นี้จำความสูงเต็มไว้ พอเห็นว่าจอเตี้ยค้างทั้งที่ไม่ได้พิมพ์อยู่ ก็สั่งวัดจอใหม่ ถ้ายังไม่หายก็ยืดหน้าเต็มจอลงไปเอง */
(function(){
'use strict';
const alone = () => navigator.standalone === true, W = () => window.innerWidth, H = () => window.innerHeight, K = 'dutyVH', M = (() => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch(e){ return {}; } })();
const typing = () => { const e = document.activeElement; return !!e && (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) || e.isContentEditable); };
/* ความสูงแถบสถานะ (นาฬิกา แบตเตอรี่) ของ iPhone แต่ละจอ เว็บเริ่มใต้แถบนี้ ความสูงเต็มจึงต้องหักออกก่อน
   ไม่หักแล้ว iPhone 17 Pro ที่แถบสูง 62 จะโดนดันเมนูล่างตกขอบจอ */
const SB = {'375x812': 44, '390x844': 47, '393x852': 59, '402x874': 62, '414x896': 44, '420x912': 68, '428x926': 47, '430x932': 59, '440x956': 62}, lo = () => Math.min(screen.width, screen.height), hi = () => Math.max(screen.width, screen.height);
const pb = document.createElement('i'); pb.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;width:0;height:env(safe-area-inset-top,0px)'; const sat = () => { if (!pb.isConnected) (document.body || document.documentElement).appendChild(pb); return pb.offsetHeight; };
const bar = () => sat() > 0 ? 0 : SB[lo() + 'x' + hi()] || 0, cap = () => W() === lo() ? hi() - bar() : hi();
const full = () => Math.min(M[W()] || 0, cap()), gap = () => { const g = full() - H(); return g > 120 ? g : 0; };
/* อีกแบบ: ระบบบอกความสูงเกินจอจริงไปเท่าแถบสถานะ ต้องยกของติดขอบล่างขึ้น เชื่อเมื่อเห็นซ้ำสองครั้งห่างกัน */
let ot = 0; const over = () => { const b = bar(), g = b && W() === lo() ? H() - cap() : 0; if (g < 20) { ot = 0; return 0; } if (!ot) ot = Date.now(); return Date.now() - ot > 400 ? g : 0; };
const learn = () => { const w = W(), h = Math.min(H(), cap()); if (h > (M[w] || 0) || (M[w] || 0) > cap()) { M[w] = h; try { localStorage.setItem(K, JSON.stringify(M)); } catch(e){} } };
const css = document.createElement('style'); css.textContent = `html.vhx :is(.fpage,.klg,.kn,.sfr,.bgp,.fx-root,.gm-root,.rg-root,.pp,.mkx,.tr-show){bottom:calc(-1px*var(--vgap))!important}html.vhx .tabs{bottom:calc(-1px*var(--vgap))!important}html.vho :is(.fpage,.klg,.kn,.sfr,.bgp,.fx-root,.gm-root,.rg-root,.pp,.mkx,.tr-show,.tabs){bottom:calc(1px*var(--vover))!important}`; document.head.appendChild(css);
const mark = () => { const g = gap(), r = document.documentElement; if (!!g === r.classList.contains('vhx') && (!g || r.style.getPropertyValue('--vgap') === String(g))) return; r.classList.toggle('vhx', !!g); if (g) r.style.setProperty('--vgap', String(g)); else r.style.removeProperty('--vgap'); dispatchEvent(new Event('resize')); };
const lift = () => { const g = over(), r = document.documentElement; if (!!g === r.classList.contains('vho')) return; r.classList.toggle('vho', !!g); if (g) r.style.setProperty('--vover', String(g)); else r.style.removeProperty('--vover'); };
let last = 0, n = 0, kb = 0;
/* ซ่อนแล้วโชว์ทั้งหน้าในจังหวะเดียว ระบบจะวัดความสูงใหม่ ตำแหน่งที่เลื่อนไว้คงเดิม */
function flip(){ const b = document.body, y = scrollY, S = [...document.querySelectorAll('#layer *,.klg *,.kn *,.pp,.fx-root *,.gm-root *,.rg-root *')].filter(e => e.scrollTop > 0 || e.scrollLeft > 0).map(e => [e, e.scrollTop, e.scrollLeft]), d = b.style.display; b.style.display = 'none'; void b.offsetHeight; b.style.display = d; void b.offsetHeight; S.forEach(([e, t, l]) => { e.scrollTop = t; e.scrollLeft = l; }); scrollTo(0, y); }
function check(){ if (!alone()) return; if (typing() || document.hidden) return; learn(); lift(); if (!gap()) { n = 0; kb = 0; mark(); if (ot && !document.documentElement.classList.contains('vho')) setTimeout(lift, 450); return; } const t = Date.now(); if (t - last < 700) return; last = t; if (n < 2) { n++; flip(); setTimeout(() => { learn(); if (!gap()) { n = 0; } mark(); }, 160); } else mark(); }
/* ยังค้างอยู่ตอนแตะจอ: เรียกแป้นพิมพ์ขึ้นแล้วเก็บทันที ให้ระบบคืนพื้นที่ ทำครั้งเดียวต่อรอบ */
function nudge(){ if (!alone() || kb || n < 2 || typing() || !gap()) return; kb = 1; const i = document.createElement('input'); i.readOnly = false; i.setAttribute('aria-hidden', 'true'); i.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;border:0;padding:0'; document.body.appendChild(i); i.focus({preventScroll: true}); setTimeout(() => { i.blur(); i.remove(); [250, 700].forEach(ms => setTimeout(() => { learn(); mark(); }, ms)); }, 60); }
const soon = () => [180, 650].forEach(ms => setTimeout(check, ms));
if (alone()) { learn(); addEventListener('focusout', soon); addEventListener('pageshow', soon); document.addEventListener('visibilitychange', () => { if (!document.hidden) soon(); }); addEventListener('resize', () => setTimeout(check, 260)); addEventListener('orientationchange', () => { n = 0; kb = 0; soon(); }); document.addEventListener('click', e => { if (!(e.target.closest && e.target.closest('input,textarea,select,label'))) nudge(); setTimeout(check, 60); }, true); }
window.VFIX = {check, get gap(){ return gap(); }, _t: {flip, M}};
})();

/* เปิดแอปค้างไว้นานๆ แล้วมีของใหม่ขึ้น: กลับมาที่หน้าหลักให้โหลดใหม่เอง ถ้ากำลังเล่นอยู่ขึ้นปุ่มเล็กๆ ให้แตะเมื่อพร้อม */
(function(){
'use strict';
let boot = '', at = 0, bar = null, neu = false; const tag = async () => { const r = await fetch('b.txt?u=' + Date.now(), {cache: 'no-store'}); return r.ok ? (await r.text()).trim().slice(0, 40) : ''; };
const busy = () => { const l = document.getElementById('layer'), e = document.activeElement; return !!(l && l.firstElementChild) || !!document.querySelector('.klg,.kn,.sfr,.bgp,.gm-root,.rg-root,.fx-root,.pp,.mkx,.tr-show,.pnx') || (e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)); };
const css = document.createElement('style'); css.textContent = '.updb{position:fixed;z-index:9990;left:50%;transform:translateX(-50%);bottom:calc(92px + env(safe-area-inset-bottom));display:flex;align-items:center;gap:4px;background:#4A2F40;color:#fff;border-radius:99px;padding:4px 4px 4px 18px;box-shadow:0 8px 22px #0005;font:600 15px/1.4 var(--head);width:max-content;max-width:92vw}.updb button{border:0;border-radius:99px;min-height:44px;padding:0 18px;background:#F06CA2;color:#fff;font:700 15px var(--head);cursor:pointer}.updb button+button{background:none;padding:0 12px;font-weight:600}'; document.head.appendChild(css);
const go = () => { try { localStorage.setItem('dutyUpd', Date.now()); } catch(e){} location.reload(); };
function show(){ if (bar) return; bar = document.createElement('div'); bar.className = 'updb'; bar.setAttribute('role', 'status'); bar.innerHTML = '<span>แอปมีของใหม่</span><button type="button">อัปเดต</button><button type="button">ไว้ก่อน</button>'; const b = bar.querySelectorAll('button'); b[0].onclick = go; b[1].onclick = () => { bar.remove(); bar = null; at = Date.now() + 18e5; }; document.body.appendChild(bar); }
async function look(back){ if (document.hidden || Date.now() - at < 18e4) return; at = Date.now(); try { const t = await tag(); if (!t) return; if (!boot) { /* หน้าที่เปิดอยู่มาจากของในเครื่อง (ตอนสัญญาณอ่อน) ให้ถือว่ามีของใหม่ */ let m = ''; for (const n of (() => { const L = [], w = document.createNodeIterator(document, NodeFilter.SHOW_COMMENT); let x; while ((x = w.nextNode())) L.push(x.data); return L; })()) { const q = /^b:([0-9a-f]{8})$/.exec(n); if (q) { m = q[1]; break; } } boot = t; if (!m || t.startsWith(m)) return; } else if (t === boot) return; let l = 0; try { l = +localStorage.getItem('dutyUpd') || 0; } catch(e){} if (Date.now() - l < 9e5) return; /* เพิ่งโหลดใหม่ไป รอให้เว็บทุกจุดเปลี่ยนตามกันก่อน */ neu = true; if (back && away > 27e5 && !busy()) go(); else show(); /* สลับแอปไปตอบไลน์แล้วกลับมา ห้ามโหลดหน้าใหม่เอง เว้นแต่วางทิ้งไว้เกิน 45 นาที */ } catch(e){} }
addEventListener('load', () => setTimeout(() => look(false), 1500)); let hidT = 0, away = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) { hidT = Date.now(); return; } away = hidT ? Date.now() - hidT : 0; look(true); }); addEventListener('pageshow', e => { if (e.persisted) look(true); }); setInterval(() => look(false), 6e5);
window.UPDX = {look: b => { at = 0; return look(b); }, get neu(){ return neu; }};
})();

/* เปิดหน้าเต็มจอหรือเกมอยู่ หน้าที่โดนบังมิดไม่ต้องวาดค้างไว้ คืนหน่วยความจำให้เครื่อง iPhone จะได้ไม่ปิดแอปทิ้ง
   ใช้ซ่อนอย่างเดียว ตำแหน่งที่เลื่อนไว้กับข้อมูลในหน้าไม่หาย */
(function(){
'use strict';
const R = document.documentElement, G = '.klg,.sfr,.gm-root,.rg-root,.kn,.bgp', css = document.createElement('style'); css.textContent = '.cov1 :is(#app,.skyb,#air,#tabs),.cov2 :is(#app,.skyb,#air,#tabs,#layer>.fpage){visibility:hidden!important}.cov1 :is(#app,.skyb,#air) *,.cov2 :is(#app,.skyb,#air,#layer>.fpage) *{visibility:hidden!important;animation-play-state:paused!important}'; document.head.appendChild(css);
let t = 0; const has = q => [...document.body.children].some(e => e.matches(q)), look = () => { const l = document.getElementById('layer'), g = has(G), p = !!(l && l.querySelector(':scope>.fpage')); if (!g) R.classList.remove('cov2'); if (!p) R.classList.remove('cov1'); clearTimeout(t); if (g || p) t = setTimeout(() => { const l2 = document.getElementById('layer'); R.classList.toggle('cov2', has(G)); R.classList.toggle('cov1', !!(l2 && l2.querySelector(':scope>.fpage'))); }, 520); };
const go = () => { const o = new MutationObserver(look); o.observe(document.body, {childList: true}); const l = document.getElementById('layer'); if (l) o.observe(l, {childList: true}); look(); }; if (document.body && document.getElementById('layer')) go(); else addEventListener('DOMContentLoaded', go);
})();

/* จับว่าแอปโดนเครื่องปิดกลางคันไหม (ปิดเองหรือสลับแอปจะมีสัญญาณก่อน ถ้าหายไปเฉยๆ คือเครื่องไม่ไหว)
   ถ้าเพิ่งโดน เปิดรอบใหม่จะใช้โหมดเบาไป 24 ชม. ลดของที่กินเครื่องในบ้านเพื่อน ไม่ได้ส่งข้อมูลไปไหน */
(function(){
'use strict';
const K = 'dutyRun', L = 'dutyLite', rd = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch(e){ return null; } }, wr = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
const o = rd(K); if (o && Date.now() - o.t < 9e4) { const l = rd(L) || {n: 0}; wr(L, {n: l.n + 1, at: Date.now(), p: o.p}); } const l = rd(L); window.LITE = !!(l && Date.now() - l.at < 864e5); /* วัดความลื่นเอง: เครื่องวาดไม่ทันติดกันหลายรอบ ลดของตกแต่งที่ขยับลงทีละขั้น จำไว้ 5 วัน แล้วลองใหม่ */
const Q = 'dutySlow', q0 = rd(Q); window.SLOW = q0 && Date.now() - q0.at < 432e6 ? q0.v : window.LITE ? 1 : 0; const mk = () => { const c = document.documentElement.classList; c.toggle('slow1', SLOW > 0); c.toggle('slow2', SLOW > 1); }; mk();
let bad = 0, tch = 0; ['touchstart', 'pointerdown', 'scroll'].forEach(k => addEventListener(k, () => { tch = performance.now(); }, {passive: true, capture: true}));
/* วัดทุกหน้า ทั้งเมือง บ้าน ท่าน้ำ และตอนกำลังเลื่อนจอด้วย เว้นเกมเต็มจอที่คุมจังหวะเอง */ let man = !!(q0 && q0.m); const meas = () => { if (document.hidden || SLOW > 1 || man || /^(gm-root|rg-root|bgp)$/.test(where())) return; const w0 = where(); let n = 0, t0 = 0; const f = t => { if (!t0) t0 = t; n++; if (t - t0 < 2400) return requestAnimationFrame(f); if (document.hidden || where() !== w0) return; const v = (n - 1) / (t - t0) * 1000; /* โหมดประหยัดแบตของไอโฟนล็อกไว้ที่ 30 พอดี ไม่นับว่าช้า */ if (v < 46 && !(v > 28.5 && v < 31)) bad += v < 32 ? 2 : 1; else bad = Math.max(0, bad - 1); if (bad >= 2) { bad = 0; window.SLOW++; wr(Q, {v: SLOW, at: Date.now()}); mk(); window.airDraw && airDraw(); } }; requestAnimationFrame(f); };
addEventListener('load', () => setTimeout(() => { meas(); setInterval(meas, 9000); }, 7000));
/* เจ้าของเครื่องเลือกเองได้ในหน้าตาแอป */ window.smoothSet = on => { man = true; window.SLOW = on ? 2 : 0; wr(Q, on ? {v: 2, at: Date.now() + 31536e7, m: 1} : {v: 0, at: Date.now() + 31536e7, m: 1}); mk(); window.airDraw && airDraw(); };
const ss = document.createElement('style'); ss.textContent = '.tw-nh{filter:none!important}.tw-ff b:nth-child(2n){display:none}.slow1 .tw-ff{display:none!important}.slow1 :is(.tw-tk i,.tw-wml,.tw-nh){animation:none!important}.slow2 :is(.tw-map,.tw-top,.hmpage,.rs-cd,.fpk) :is(*,*::before,*::after):not(.w3p):not(.w3r){animation:none!important}.slow2 .tw-car{display:none!important}.slow2 .skyb *{animation:none!important}.slow2 #app :is(.cl,.ffx,.ffx i),.slow2 .ffx,.slow2 .ffx i{animation:none!important}.slow2 .ffx{display:none!important}.slow1 .ffx i:nth-child(2n){display:none!important}'; document.head.appendChild(ss);
const where = () => { const g = [...document.body.children].find(e => /\b(klg|sfr|gm-root|rg-root|kn|bgp|pp|mkx)\b/.test(e.className)), p = document.querySelector('#layer>.fpage'); return g ? g.className.split(' ')[0] : p ? p.className : 'home'; };
const beat = () => { if (!document.hidden) wr(K, {t: Date.now(), p: where()}); }, off = () => wr(K, null); wr(K, null);
document.addEventListener('visibilitychange', () => document.hidden ? off() : beat()); addEventListener('pagehide', off); addEventListener('load', () => { beat(); setInterval(beat, 15000); });
})();
