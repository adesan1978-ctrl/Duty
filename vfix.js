/* iPhone ที่เพิ่มแอปไว้หน้าโฮม บางครั้งเก็บแป้นพิมพ์แล้วจอไม่ยืดกลับ หน้าจอครึ่งล่างจึงหาย (ข้อผิดพลาดของ iOS เอง)
   ไฟล์นี้จำความสูงเต็มไว้ พอเห็นว่าจอเตี้ยค้างทั้งที่ไม่ได้พิมพ์อยู่ ก็สั่งวัดจอใหม่ ถ้ายังไม่หายก็ยืดหน้าเต็มจอลงไปเอง */
(function(){
'use strict';
const alone = () => navigator.standalone === true, W = () => window.innerWidth, H = () => window.innerHeight, K = 'dutyVH', M = (() => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch(e){ return {}; } })();
const typing = () => { const e = document.activeElement; return !!e && (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) || e.isContentEditable); };
const full = () => Math.min(M[W()] || 0, Math.max(screen.width, screen.height)), gap = () => { const g = full() - H(); return g > 60 ? g : 0; };
const learn = () => { const w = W(), h = H(); if (h > (M[w] || 0)) { M[w] = h; try { localStorage.setItem(K, JSON.stringify(M)); } catch(e){} } };
const css = document.createElement('style'); css.textContent = `html.vhx :is(.fpage,.klg,.fx-root,.gm-root,.rg-root,.pp,.mkx,.tr-show){bottom:calc(-1px*var(--vgap))!important}html.vhx .tabs{bottom:calc(-1px*var(--vgap))!important}`; document.head.appendChild(css);
const mark = () => { const g = gap(), r = document.documentElement; if (!!g === r.classList.contains('vhx') && (!g || r.style.getPropertyValue('--vgap') === String(g))) return; r.classList.toggle('vhx', !!g); if (g) r.style.setProperty('--vgap', String(g)); else r.style.removeProperty('--vgap'); dispatchEvent(new Event('resize')); };
let last = 0, n = 0, kb = 0;
/* ซ่อนแล้วโชว์ทั้งหน้าในจังหวะเดียว ระบบจะวัดความสูงใหม่ ตำแหน่งที่เลื่อนไว้คงเดิม */
function flip(){ const b = document.body, y = scrollY, S = [...document.querySelectorAll('#layer *,.klg *,.pp,.fx-root *,.gm-root *,.rg-root *')].filter(e => e.scrollTop > 0 || e.scrollLeft > 0).map(e => [e, e.scrollTop, e.scrollLeft]), d = b.style.display; b.style.display = 'none'; void b.offsetHeight; b.style.display = d; void b.offsetHeight; S.forEach(([e, t, l]) => { e.scrollTop = t; e.scrollLeft = l; }); scrollTo(0, y); }
function check(){ if (!alone()) return; if (typing() || document.hidden) return; learn(); if (!gap()) { n = 0; kb = 0; mark(); return; } const t = Date.now(); if (t - last < 700) return; last = t; if (n < 2) { n++; flip(); setTimeout(() => { learn(); if (!gap()) { n = 0; } mark(); }, 160); } else mark(); }
/* ยังค้างอยู่ตอนแตะจอ: เรียกแป้นพิมพ์ขึ้นแล้วเก็บทันที ให้ระบบคืนพื้นที่ ทำครั้งเดียวต่อรอบ */
function nudge(){ if (!alone() || kb || n < 2 || typing() || !gap()) return; kb = 1; const i = document.createElement('input'); i.readOnly = false; i.setAttribute('aria-hidden', 'true'); i.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px;border:0;padding:0'; document.body.appendChild(i); i.focus({preventScroll: true}); setTimeout(() => { i.blur(); i.remove(); [250, 700].forEach(ms => setTimeout(() => { learn(); mark(); }, ms)); }, 60); }
const soon = () => [180, 650].forEach(ms => setTimeout(check, ms));
if (alone()) { learn(); addEventListener('focusout', soon); addEventListener('pageshow', soon); document.addEventListener('visibilitychange', () => { if (!document.hidden) soon(); }); addEventListener('resize', () => setTimeout(check, 260)); addEventListener('orientationchange', () => { n = 0; kb = 0; soon(); }); document.addEventListener('click', e => { if (!(e.target.closest && e.target.closest('input,textarea,select,label'))) nudge(); setTimeout(check, 60); }, true); }
window.VFIX = {check, get gap(){ return gap(); }, _t: {flip, M}};
})();
