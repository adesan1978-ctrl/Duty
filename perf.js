/* ช่วยให้ลื่น: หยุดภาพเคลื่อนไหวที่มองไม่เห็น ทั้งส่วนที่เลื่อนพ้นจอ และหน้าหลักตอนมีหน้าเต็มจอเปิดทับ */
(function(){
'use strict';
if (!('IntersectionObserver' in window) || !('MutationObserver' in window)) return;
/* เครื่องที่รองรับ พักหน้าหลักทั้งก้อนทีเดียว ไม่ต้องไล่สั่งทีละชิ้น จำความสูงไว้ก่อน ปิดหน้าแล้วจะได้กลับมาที่เดิม */
const CVH = !!(window.CSS && CSS.supports && CSS.supports('content-visibility', 'hidden') && CSS.supports('contain-intrinsic-height', '10px')); const css = document.createElement('style'); css.textContent = '.offv,.offv *,.offv *::before,.offv *::after{animation-play-state:paused!important}.pzd,.pzd::before,.pzd::after{animation-play-state:paused!important}' + (CVH ? 'html.covd #app{content-visibility:hidden;contain-intrinsic-height:var(--aph,2000px)}' : 'html.covd #app *,html.covd #app *::before,html.covd #app *::after{animation-play-state:paused!important}') + 'html.covd #app,html.covd #air,html.covd #ffx,html.covd .ffx,html.covd .skyb{visibility:hidden}html.covd #air *,html.covd #ffx *,html.covd .ffx *,html.covd .skyb *{animation-play-state:paused!important}'; document.head.appendChild(css);
const app = document.getElementById('app'), root = document.documentElement; if (!app) return;
const io = new IntersectionObserver(L => L.forEach(e => e.target.classList.toggle('offv', !e.isIntersecting)), {rootMargin:'80px 0px'});
let seen = new Set(), tm = 0; const PADV = () => { const s = getComputedStyle(app); return parseFloat(s.paddingTop) + parseFloat(s.paddingBottom); };
const parts = () => { const w = app.querySelector('.wrap') || app; return [...w.children].flatMap(x => x.children.length > 3 && x.offsetHeight > innerHeight * 1.5 ? [...x.children] : [x]); };
const cover = () => {const c = [...document.querySelectorAll('.fpage,.fx-root,.gm-root,.rg-root,.klg,.kn,.sfr,.bgp,.mt,.vg,.ghx,.bx,.mf,.mkx,.cpb,.pp,.gd-pg,#plRoot,.lesson,.lcov,.rd,.fb,.fboard,.wkc,.wr,.mapwrap')].some(x => { if (app.contains(x)) return false; const r = x.getBoundingClientRect(); return r.width >= innerWidth - 2 && r.height >= innerHeight - 2 && !x.classList.contains('out'); }); if (c === root.classList.contains('covd')) return; if (c && CVH) app.style.setProperty('--aph', app.clientHeight - PADV() + 'px'); root.classList.toggle('covd', c); };
/* เปิดเกมเต็มจออยู่ ไม่ต้องวัดอะไร จนกว่าจะปิดเกม */
const inGame = () => { const g = document.body.querySelector(':scope>.gm-root,:scope>.rg-root,:scope>.klg,:scope>.kn,:scope>.sfr,:scope>.bgp'); if (g && root.classList.contains('covd')) return true; return false; };
const scan = () => { tm = 0; if (inGame()) return; const N = new Set(root.classList.contains('covd') ? [...seen].filter(x => app.contains(x)) : parts()); document.querySelectorAll('.hf,.fpk,.tw-gb,.tw-lane,.tw-row,.tw-shop,.tw-park,.tw-rail,.so,.so-tl,.up-st,.dk-f,.dk-hq,.tw-top,.hmpage .hm,.dz-card,.dz-hero,.tr-row,.pt-card').forEach(x => N.add(x)); seen.forEach(x => { if (!N.has(x)) { io.unobserve(x); x.classList.remove('offv'); } }); N.forEach(x => { if (!seen.has(x)) io.observe(x); }); seen = N;
  cover(); };
/* มีหน้าต่างเด้งซ้อนอยู่ ฉากข้างหลังพักก่อน */
/* สั่งพักเฉพาะชิ้นที่ขยับอยู่จริง ไม่ต้องคิดหน้าตาใหม่ทั้งหน้า หน้าต่างจะเปิดปิดได้ทันที */
let sh = false, PZ = []; new MutationObserver(() => { const o = !!document.querySelector('body>.tr-show'); if (o === sh) return; sh = o; root.classList.toggle('shwd', o); if (!o) { PZ.forEach(e => e.classList.remove('pzd')); PZ = []; document.querySelectorAll('#ffx,.ffx').forEach(e => { e.style.visibility = ''; }); return; } document.querySelectorAll('#ffx,.ffx').forEach(e => { e.style.visibility = 'hidden'; });
  if (document.getAnimations) PZ = [...new Set(document.getAnimations().filter(a => a.animationName && a.playState === 'running').map(a => a.effect && a.effect.target).filter(e => e && !e.closest('body>.tr-show')))]; PZ.forEach(e => e.classList.add('pzd')); }).observe(document.body, {childList:true});
const ask = () => { if (!tm) tm = setTimeout(scan, 120); };
const now = () => { if (inGame()) return; cover(); ask(); }, BIG = '.fpage,.fx-root,.gm-root,.rg-root,.klg,.kn,.sfr,.bgp,.mt,.vg,.ghx,.bx,.mf,.mkx,.cpb,.pp,.gd-pg,#plRoot,.lesson,.lcov,.rd,.fb,.fboard,.wkc,.wr,.mapwrap', big = n => n.nodeType === 1 && n.matches(BIG); new MutationObserver(L => { if (L.some(m => [...m.addedNodes].some(big) || [...m.removedNodes].some(big))) { cover(); ask(); setTimeout(cover, 600); } }).observe(document.body, {childList:true, subtree:false}); new MutationObserver(ask).observe(app, {childList:true, subtree:true}); const ly = document.getElementById('layer'); if (ly) new MutationObserver(L => { if (L.some(m => m.target === ly || [...m.addedNodes].some(big) || [...m.removedNodes].some(big))) now(); else ask(); }).observe(ly, {childList:true, subtree:true});
document.addEventListener('click', () => setTimeout(now, 0), true); ask();
})();
/* กันปัดย้อนกลับโดยไม่ตั้งใจ: แอปหน้าเดียวไม่มีหน้าให้ย้อน ปัดขอบจอหรือกดปุ่มกลับทีเดียวจะหลุดออกทั้งแอป จึงรองไว้หนึ่งชั้น ถ้าตั้งใจออกให้ปัดซ้ำ
   ต้องใส่ตอนมีการแตะจริง เบราว์เซอร์ถึงจะนับ */
(function(){
'use strict';
let on = false; const arm = () => { if (on) return; on = true; try { history.pushState({dutyBack: 1}, ''); } catch(e){ on = false; } };
addEventListener('click', arm, true); addEventListener('pointerup', arm, true);
addEventListener('popstate', () => { if (!on) return; on = false; try { toast('ถ้าจะออกจากแอป ปัดหรือกดย้อนกลับอีกครั้ง'); const e = [...document.querySelectorAll('.toast')].pop(); if (e) e.style.zIndex = 99999; } catch(e){} });
})();

/* ตัวการ์ตูนกับฉากวาดในหน้าหลักเป็นภาพเส้น ขยับทีต้องวาดใหม่ทั้งภาพ ถ้าปล่อยเดินทุกเฟรมเครื่องเหนื่อยเปล่า
   เดินให้ราว 30 จังหวะต่อวินาทีพอ ตาแยกไม่ออก แต่เลื่อนหน้าลื่นขึ้น ใช้เฉพาะท่าที่วนไม่จบ ท่าสั้นๆ ตอนแตะยังเดินเต็ม */
(function(){
'use strict';
if (!document.getAnimations || !window.CSSAnimation || !window.Animation) return;
const app = document.getElementById('app'), root = document.documentElement; if (!app) return;
/* เก็บเวลาไว้เอง ไม่ถามเบราว์เซอร์ระหว่างเดิน เพราะถามทีต้องคิดหน้าตาใหม่ทั้งหน้า ท่าที่ถูกยกเลิกหลุดออกจากรายการเองผ่าน oncancel */
const M = new Map(); let raf = 0, last = 0; /* ในเมืองใช้ด้วย น้องกับสัตว์ตัวเล็กๆ เดินเป็นจังหวะ เครื่องได้พักระหว่างเฟรม ส่วนหน้าเต็มจออื่นเดินเต็มเหมือนเดิม */ const host = () => document.hidden || root.classList.contains('shwd') || root.classList.contains('cov2') ? null : root.classList.contains('covd') ? document.querySelector('#layer>.twpage') : app, off = () => !host(), SPR = /^ps[BW]$/;
const scan = () => { const hs = host(); if (!hs || matchMedia('(prefers-reduced-motion: reduce)').matches) return; let L; try { L = document.getAnimations(); } catch(e){ return; } for (const a of L) { if (!(a instanceof CSSAnimation) || M.has(a) || a.playState !== 'running') continue; const e = a.effect && a.effect.target, v = e && (e.ownerSVGElement || (SPR.test(a.animationName) ? e : null)); if (!v || a.effect.pseudoElement || !hs.contains(e)) continue; try { const t = a.currentTime; if (a.effect.getTiming().iterations !== Infinity || t == null) continue; a.pause(); a.oncancel = () => M.delete(a); M.set(a, {e, v, t: +t}); } catch(x){} } if (M.size && !raf) { last = 0; raf = setTimeout(() => step(performance.now()), 30); } };
const step = now => { raf = 0; if (!M.size) return; if (window.SLOW > 1) return; if (off()) { last = 0; return; } raf = setTimeout(() => step(performance.now()), window.SLOW ? 125 : 62); /* ตั้งเวลาเอา ไม่ขอทุกเฟรม ขอทุกเฟรมเครื่องต้องคิดทั้งหน้า 60 รอบต่อวินาที */ if (!last) { last = now; return; } const d = now - last; last = now; const dt = Math.min(d, 200), H = new Map(); for (const [a, o] of M) { if (!o.e.isConnected) { M.delete(a); continue; } let k = H.get(o.v); if (k === undefined) H.set(o.v, k = !!o.v.closest('.offv,.pzd')); if (k) continue; o.t += dt; try { a.currentTime = o.t; } catch(x){ M.delete(a); } } };
setInterval(scan, 1300); setTimeout(scan, 500); document.addEventListener('visibilitychange', () => { if (!document.hidden) scan(); });
window.SVGSTEP = M;
})();
