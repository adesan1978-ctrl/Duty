/* เล่นไฟล์เสียงอ่านที่ฝังมากับแอป ทุกเครื่องได้ยินเสียงเดียวกัน ถ้าโหลดไม่ได้ให้ผู้เรียกใช้เสียงของเครื่องแทน */
(function(){
'use strict';
const L = window.AUD || [], IX = new Map(L.map((t, i) => [t, i])), lang = (document.currentScript && document.currentScript.dataset.lang) || 'ja', KEY = 'dutyVoiceSrc_' + lang;
const norm = t => String(t).trim(), find = t => { t = norm(t); if (IX.has(t)) return IX.get(t); const p = t.replace(/[。.？?！!]+$/, ''); for (const e of ['', '。', '.', '？', '?', '！', '!']) if (IX.has(p + e)) return IX.get(p + e); return -1; };
const got = new Set(), near = i => { for (let k = i + 1; k < i + 5 && k < L.length; k++) if (!got.has(k)) { got.add(k); fetch('audio/' + lang + '/' + k + '.mp3').catch(() => got.delete(k)); } };
let el = null, no = 0, fin = null; const get = () => { if (!el) { el = new Audio(); el.preload = 'auto'; el.setAttribute('playsinline', ''); } return el; };
window.FV = {has:t => find(t) >= 0 && FV.on(), on:() => { try { return localStorage.getItem(KEY) !== 'dev'; } catch(e){ return true; } }, use:v => { try { localStorage.setItem(KEY, v ? 'app' : 'dev'); } catch(e){} }, any:() => L.length > 0 && FV.on(),
  stop(){ no++; if (el) try { el.pause(); } catch(e){} if (fin) { const f = fin; fin = null; f(true); } },
  /* o.rate ความเร็ว, o.start(วินาที) เรียกตอนเริ่มมีเสียง คืน true เมื่อจบ false เมื่อเล่นไม่ได้ */
  play(t, o = {}){ FV.stop(); const i = find(t), me = no; return new Promise(res => { if (i < 0) return res(false); const a = get(); let dn = false, tm = 0; const end = ok => { if (dn) return; dn = true; clearTimeout(tm); if (fin === end) fin = null; a.onended = a.onerror = a.onplaying = null; res(ok); }; fin = end;
    a.onended = () => end(true); a.onerror = () => end(me !== no); a.onplaying = () => { clearTimeout(tm); const d = (a.duration && isFinite(a.duration) ? a.duration : 2) / (a.playbackRate || 1); tm = setTimeout(() => end(true), d * 1000 + 1500); if (o.start) { o.start(d); o.start = null; } };
    a.src = 'audio/' + lang + '/' + i + '.mp3'; setTimeout(() => near(i), 350); const r = o.rate || 1; a.defaultPlaybackRate = r; a.playbackRate = r; try { a.preservesPitch = true; a.webkitPreservesPitch = true; } catch(e){} tm = setTimeout(() => end(me !== no), 6000); const p = a.play(); if (p && p.catch) p.catch(() => end(me !== no)); }); }};
})();
