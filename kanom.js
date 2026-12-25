/* คุณเป็นขนมไทยตัวไหน: แบบทดสอบเล่นสนุก ตัวขนมปั้นเองทั้งหมด ภาพอยู่ใน w3/kn/
   ไฟล์นี้เล็ก โหลดพร้อมแอป มีแค่ชื่อขนมกับรูปจิ๋วไว้โชว์ในเมือง ตัวเกมอยู่ใน kanom-play.js โหลดตอนกดเล่น */
(function(){
'use strict';
const D = 'w3/kn/', V = '?v=2', KEY = 'dutyKanom';
/* ลำดับคือเลขที่เก็บไว้กับบ้านในเมือง (1 ถึง 12) ห้ามสลับ เพิ่มตัวใหม่ให้ต่อท้าย */
const L = [['yot', 'ทองหยอด', '#F5A21B', 0], ['yip', 'ทองหยิบ', '#F7B52C', 0], ['foi', 'ฝอยทอง', '#F0862A', 0], ['bualoi', 'บัวลอย', '#F27FA8', 1], ['lot', 'ลอดช่อง', '#5FBF6B', 1], ['muang', 'ข้าวเหนียวมะม่วง', '#F2B21E', 1], ['chan', 'ขนมชั้น', '#3FA357', 2], ['tan', 'ขนมตาล', '#EDBE2A', 2], ['mat', 'ข้าวต้มมัด', '#4F8F43', 2], ['lukchup', 'ลูกชุบ', '#A23A78', 3], ['krok', 'ขนมครก', '#D98A3E', 3], ['tako', 'ตะโก้', '#6FAE55', 3]].map(([id, n, c, g], i) => ({id, n, c, g, i: i + 1}));
const GANG = [['แก๊งทองวาว', 'เดินเข้ามาแล้วรู้เลยว่ามา', '#C97A12'], ['แก๊งกะทิหวาน', 'อยู่ด้วยแล้วไหล่ไม่เกร็ง', '#C65383'], ['แก๊งหม้อนึ่ง', 'ใจเย็น หนักแน่น ฝากอะไรไว้ก็ได้', '#3E8A4C'], ['แก๊งช่างปั้น', 'ช่างคิดช่างแกล้ง มีของเล่นในหัวตลอด', '#8250B8']];
const who = () => { try { return String(st.id || ''); } catch(e){ return ''; } };
/* k ตัวล่าสุดที่ได้, sh ตัวที่วางหน้าบ้าน (0 ไม่วาง), a คำตอบที่ค้างไว้, n เล่นกี่รอบ, s ตัวที่เคยได้, h เคยรับหัวใจแล้ว */
const get = () => { let x = {}; try { x = (JSON.parse(localStorage.getItem(KEY)) || {})[who()] || {}; } catch(e){} return Object.assign({k: 0, sh: 0, a: [], n: 0, s: [], h: 0}, x); };
const put = x => { try { const A = JSON.parse(localStorage.getItem(KEY)) || {}; A[who()] = x; localStorage.setItem(KEY, JSON.stringify(A)); } catch(e){ try { localStorage.setItem(KEY, JSON.stringify({[who()]: x})); } catch(_){} } };
const ok = k => Number.isInteger(k) && k >= 1 && k <= L.length;
/* รูปจิ๋วรวมแผ่นเดียว 6 x 2 */
const mini = (k, cls = '') => ok(k) ? `<i class="knm ${cls}" style="background-position:${(k - 1) % 6 * 20}% ${k > 6 ? 100 : 0}%" aria-hidden="true"></i>` : '';
const code = () => { const k = get().sh; return ok(k) ? {m: k} : {}; };
let lp = null; const load = () => lp || (lp = new Promise((y, n) => { if (window.KNPLAY) return y(); const s = document.createElement('script'); s.src = 'kanom-play.js?v=3'; s.onload = () => y(); s.onerror = () => { lp = null; s.remove(); n(new Error('net')); }; document.head.appendChild(s); }));
let busy = 0; async function open(o){ if (busy || document.querySelector('.kn')) return; busy = 1; try { sfx('hi'); } catch(e){} try { await load(); KNPLAY.open(o || {}); } catch(e){ console.warn('kanom', e); try { toast('เปิดไม่ขึ้น ลองเช็กเน็ตแล้วกดใหม่อีกทีนะ'); } catch(_){} } busy = 0; }
/* การ์ดชวนเล่น ใช้ทั้งหน้าวันนี้และหน้าเมือง */
const card = () => { const S = get(), x = ok(S.k) ? L[S.k - 1] : null, half = !x && S.a.length; return `<button type="button" class="kn-cd" onclick="KANOM.open()"><span class="kn-cs" aria-hidden="true">${x ? mini(x.i) : mini(4) + mini(1) + mini(11)}</span><span class="kn-ct"><b>${x ? `ของเราคือ${x.n}` : 'คุณเป็น<u>ขนมไทยตัวไหน</u>'}</b><small>${x ? 'ดูว่าใครอยู่แก๊งเดียวกัน หรือเล่นอีกรอบ' : half ? `ค้างไว้ข้อ ${S.a.length + 1} กลับไปต่อกัน` : 'ตอบ 8 ข้อ แล้วเปิดฝาชีลุ้น'}</small></span><em>${x ? 'ดู' : half ? 'เล่นต่อ' : 'เล่นเลย'}</em></button>`; };
window.KANOM = {D, V, L, GANG, get, put, ok, mini, code, open, card, one: k => ok(k) ? L[k - 1] : null};
const c = document.createElement('style'); c.textContent = `.knm{display:inline-block;width:56px;height:56px;background:url(${D}mini.webp${V}) 0 0/600% 200% no-repeat;vertical-align:middle}
.kn-cd{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 12px;padding:10px 12px;border:0;border-radius:22px;background:radial-gradient(120% 160% at 0 0,#FFC98A55,transparent 60%),linear-gradient(100deg,#4B2A6B,#8E3A78);color:#fff;text-align:left;font:inherit;cursor:pointer}.kn-cd:focus-visible{outline:3px solid #FFC98A;outline-offset:2px}.kn-cs{flex:none;display:flex;width:86px;justify-content:center}.kn-cs .knm{width:62px;height:62px;margin:0 -17px}.kn-cs .knm:nth-child(2){transform:translateY(4px) scale(1.080);z-index:1}.kn-cs .knm:only-child{width:78px;height:78px;margin:0}.kn-ct{flex:1;min-width:0}.kn-ct b{display:block;font:700 17px/1.35 var(--head)}.kn-ct u{text-decoration:none;white-space:nowrap}.kn-ct small{text-wrap:balance;display:block;font-size:13.5px;line-height:1.45;color:#FFE6F0}.kn-cd em{flex:none;font:700 14.5px var(--head);background:#FFD98F;color:#5A2A3C;border-radius:99px;padding:9px 14px}
.reel-i .kn-cd{height:100%;margin:0}.reel-i .kn-cs .knm{width:56px;height:56px}@media (max-width:370px){.kn-cd{gap:7px;padding:10px}.kn-cs{width:50px}.kn-cs .knm:nth-child(3){display:none}.kn-cs .knm,.reel-i .kn-cs .knm{width:46px;height:46px;margin:0 -14px}.kn-ct b{font-size:15.5px}.kn-cd em{font-size:14px;padding:8px 11px}}`; document.head.appendChild(c);
})();
