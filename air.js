/* ---------- ของลอยในหน้าวันนี้: 10 แบบ เลือกเองหรือให้น้องชมพูเลือกให้ ---------- */
(function(){
const g = (k, d) => { try { return localStorage.getItem(k) || d; } catch(e) { return d; } }, put = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch(e){} };
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const pk = (L, i) => L[i % L.length], S = (vb, s) => `<svg viewBox="${vb}" aria-hidden="true">${s}</svg>`;
const BC = [['#F48FB8','#D9628F'],['#8CC8F2','#5E9CCB'],['#FFD877','#E8B53C'],['#B9A7F0','#8E78E0'],['#9FDDC2','#5DB58C']];
const heart = 'M12 21C2 13 3 4 9 4q3 0 3 3 0-3 3-3c6 0 7 9-3 17z';
/* m: ทิศทาง dn ตก up ลอยขึ้น fl ลอยอยู่กับที่ ac บินผ่าน / n: จำนวนตอนกำลังดี / z: ขนาดเล็กสุดถึงใหญ่สุด / t: วินาที / pop: แตะแล้วแตก */
const A = {
 snow:{n:'หิมะตก', bg:['#7FB2E5','#D6E9FA'], m:'dn', c:20, z:[10,20], t:[10,17], d:i => i % 3 ? S('0 0 20 20', '<circle cx="10" cy="10" r="7" fill="#fff" stroke="#BBD6EF" stroke-width="1.2"/>') : S('0 0 20 20', '<g stroke="#A9CDEE" stroke-width="3.400" stroke-linecap="round"><path d="M10 2v16M3 6l14 8M17 6L3 14"/></g><g stroke="#fff" stroke-width="1.900" stroke-linecap="round"><path d="M10 2v16M3 6l14 8M17 6L3 14"/></g>')},
 balloon:{n:'ลูกโป่งลอย', bg:['#8CD0F5','#FFE9F2'], m:'up', c:7, z:[30,46], t:[15,23], pop:1, d:i => { const c = pk(BC, i); return S('0 0 40 70', `<path d="M20 43q-7 9 0 14t0 13" stroke="#B79AAC" stroke-width="1.400" fill="none"/><path d="M17 45l3-5 3 5z" fill="${c[1]}"/><path d="M20 2c12 0 17 9 17 18S28 41 20 41 3 29 3 20 8 2 20 2z" fill="${c[0]}"/><path d="M37 20C37 29 28 41 20 41q-4 0-8-4 18 0 22-26 3 4 3 9z" fill="${c[1]}" opacity=".35"/><ellipse cx="12" cy="13" rx="4" ry="6" fill="#fff" opacity=".65" transform="rotate(24 12 13)"/>${i % 2 ? '<path d="M14 23q1.500-2 3 0M23 23q1.500-2 3 0M17 27q3 3 6 0" stroke="#5A3340" stroke-width="1.700" fill="none" stroke-linecap="round"/>' : ''}`); }},
 bubble:{n:'ฟองสบู่', bg:['#6FC7E8','#DFF7F4'], m:'up', c:12, z:[16,42], t:[12,20], pop:1, d:i => S('0 0 40 40', `<circle cx="20" cy="20" r="17.500" fill="${pk(['#BFE8FF','#FFD6E8','#DCD2FF','#CFF5E4'], i)}" fill-opacity=".34" stroke="${pk(['#7DC4EE','#F0A0C4','#AE9BEA','#7FCFAB'], i)}" stroke-width="1.800"/><path d="M8 17Q10 9 18 7" stroke="#fff" stroke-width="3.400" fill="none" stroke-linecap="round"/><circle cx="29" cy="29" r="2.400" fill="#fff"/>`)},
 petal:{n:'กลีบดอกไม้', bg:['#F7A8C6','#FFEFF5'], m:'dn', c:15, z:[13,24], t:[10,17], d:i => i % 5 ? S('0 0 20 20', `<path d="M10 1Q19 8 12 18L10 16 8 18Q1 8 10 1z" fill="${pk(['#FFB6CF','#FF9CC2','#FFD1E1'], i)}"/><path d="M10 5v7" stroke="#F07FAA" stroke-width="1" opacity=".6"/>`) : S('0 0 24 24', `<g fill="#FF9CC2">${[0,72,144,216,288].map(a => `<ellipse cx="12" cy="6" rx="4" ry="5.500" transform="rotate(${a} 12 12)"/>`).join('')}</g><circle cx="12" cy="12" r="3" fill="#FFD877"/>`)},
 heart:{n:'หัวใจลอย', bg:['#F06CA2','#FFD6E4'], m:'up', c:11, z:[15,30], t:[11,18], pop:1, d:i => S('0 0 24 24', `<path d="${heart}" fill="${pk(['#F06CA2','#FF8FB1','#B9A7F0','#FF7A8A'], i)}"/><path d="M6.500 9q.5-2.500 2.500-2.500" stroke="#fff" stroke-width="1.700" fill="none" stroke-linecap="round" opacity=".85"/>`)},
 star:{n:'ดาวตกระยิบ', bg:['#2B2A66','#7A5AA2'], m:'dn', c:12, z:[13,26], t:[9,15], d:i => S('0 0 24 24', `<path d="M12 2l2.800 6.400 6.900.7-5.200 4.600 1.500 6.800-6-3.500-6 3.500 1.500-6.800L2.300 9.100l6.900-.7z" fill="${pk(['#FFD23F','#FFE27A','#FFB6CF','#9ED8FF'], i)}" stroke="#E8A92C" stroke-opacity=".55" stroke-width="1.200" stroke-linejoin="round"/>${i % 3 ? '' : '<path d="M9.500 11.500v.1M14.500 11.500v.1M10.500 14q1.500 1.300 3 0" stroke="#7A4A20" stroke-width="1.700" stroke-linecap="round" fill="none"/>'}`)},
 firefly:{n:'หิ่งห้อย', bg:['#173A3A','#3F7A5A'], m:'fl', c:14, z:[20,32], t:[9,15], d:() => S('0 0 24 24', '<circle cx="12" cy="12" r="11" fill="#FFC93A" opacity=".3"/><circle cx="12" cy="12" r="6.500" fill="#FFC21F" opacity=".6"/><circle cx="12" cy="12" r="3.400" fill="#FFF3A8" stroke="#F0A010" stroke-width="1"/>')},
 lantern:{n:'โคมลอย', bg:['#1F1B4C','#B0567A'], m:'up', c:7, z:[26,40], t:[17,26], d:i => S('0 0 34 44', `<path d="M5 10Q17-4 29 10L26 36H8z" fill="${pk(['#FFB45C','#FF9A6A','#FFCB6B'], i)}"/><path d="M11 9Q17 2 23 9L21 36h-8z" fill="#FFE9A6" opacity=".8"/><path d="M8 36h18" stroke="#C8713A" stroke-width="2.600" stroke-linecap="round"/><path class="ar-fl" d="M17 27q5 5 0 10-5-5 0-10z" fill="#FF7A3A"/>`)},
 paper:{n:'เครื่องบินกระดาษ', bg:['#62BDF2','#EAF8FF'], m:'ac', c:5, z:[28,40], t:[13,21], d:i => S('0 0 40 32', `<path d="M39 3L2 15l12 5z" fill="#fff" stroke="#9FC3E2" stroke-width="1.200" stroke-linejoin="round"/><path d="M39 3L14 20l3 10 5-7z" fill="${pk(['#FFB6CF','#A8D8F8','#FFE08A'], i)}" stroke="#9FC3E2" stroke-width="1.200" stroke-linejoin="round"/><path d="M39 3L22 23l9 4z" fill="#F4F9FF" stroke="#9FC3E2" stroke-width="1.200" stroke-linejoin="round"/>`)},
 chute:{n:'น้องชมพูโดดร่ม', bg:['#8FC8F5','#FFF1D8'], m:'dn', c:3, z:[62,78], t:[17,25], d:i => { const c = pk(BC, i); return S('0 0 70 104', `<path d="M4 34L27 66M66 34L43 66M35 36v28" stroke="#B79AAC" stroke-width="1.400"/><path d="M2 36Q4 3 35 3T68 36Q60 28 52 36 44 28 35 36 26 28 18 36 10 28 2 36z" fill="${c[0]}"/><path d="M18 36Q18 10 35 3 52 10 52 36 44 28 35 36 26 28 18 36z" fill="#fff" opacity=".6"/><circle cx="35" cy="4" r="3" fill="${c[1]}"/><g class="ar-kick"><rect x="26" y="90" width="7" height="10" rx="3.500" fill="#C93F78"/><rect x="37" y="90" width="7" height="10" rx="3.500" fill="#C93F78"/></g><path d="M20 76L11 64M50 76L59 64" stroke="#F9B3CE" stroke-width="6" stroke-linecap="round"/><rect x="18" y="60" width="34" height="34" rx="11" fill="#F9B3CE"/><path d="M18 71q0-11 11-11h12q11 0 11 11z" fill="#E8508A"/><rect x="22" y="70" width="26" height="17" rx="7" fill="#86CCF6"/><path d="M27 78q2-3 4 0M39 78q2-3 4 0M32 81q3 3 6 0" stroke="#4A2A22" stroke-width="1.900" fill="none" stroke-linecap="round"/><g fill="#FF8FB1"><circle cx="26" cy="82" r="1.800"/><circle cx="44" cy="82" r="1.800"/></g>`); }}
};
const K = Object.keys(A);

/* ---------- น้องชมพูเลือกให้ ตามเทศกาล ฝน วันหยุด และช่วงเวลา ---------- */
const FST = {xmas:'snow', ny:'balloon', kids:'balloon', cny:'lantern', love:'heart', songkran:'bubble', mother:'petal', father:'heart', pink:'balloon', loy:'lantern'};
function auto(){
 const n = new Date(), h = n.getHours(), dn = Math.floor((n - n.getTimezoneOffset() * 6e4) / 864e5);
 let f = null; try { f = festNow(); } catch(e){}
 if (f && FST[f.id]) return [FST[f.id], 'เป็นช่วง ' + f.title];
 try { if (nyOn()) return ['snow', 'ใกล้ปีใหม่แล้ว']; } catch(e){}
 try { const k = ymd(n) + 'T' + String(h).padStart(2, '0') + ':00', x = WX && WX.time ? WX.time.indexOf(k) : -1; if (x >= 0 && WX.weather_code[x] >= 51) return ['bubble', 'ข้างนอกฝนตก เป่าฟองสบู่เล่นกัน']; } catch(e){}
 try { const t = todayInMonth(), i = t && cache(byId[st.id])[t - 1]; if (i && isRest(i)) return [pk(['chute','balloon','petal'], dn), 'วันนี้วันหยุด']; } catch(e){}
 if (h < 5 || h >= 19) return [pk(['firefly','star','lantern'], dn), 'กลางคืนแล้ว'];
 if (h < 9) return [pk(['petal','bubble'], dn), 'รับเช้าวันใหม่'];
 if (h >= 16) return [pk(['paper','heart','petal'], dn), 'เย็นแล้ว ใกล้ได้พัก'];
 return [pk(['paper','bubble','chute','balloon'], dn), 'กลางวันสดใส'];
}
const mode = () => { const m = g('dutyAir', g('nySnow') === 'off' ? 'off' : 'auto'); return m === 'off' || A[m] ? m : 'auto'; };
const cur = () => { const m = mode(); return m === 'auto' ? auto()[0] : m; }, amt = () => +g('dutyAirN', 2) || 2;

/* ---------- วาดของลอย ---------- */
const item = (a, i, n, z0) => { const r = k => ((i * 37 + k * 53) % 97) / 97, z = Math.round((a.z[0] + (a.z[1] - a.z[0]) * r(1)) * (z0 || 1)), T = a.t[0] + (a.t[1] - a.t[0]) * r(2), L = a.m === 'ac' ? 0 : ((i + .5) / n * 100 + (r(3) - .5) * 60 / n + (i % 2 ? 47 : 0)) % 100;
 return `<i class="ar-${a.m}" style="left:calc(${L.toFixed(1)}% - ${z >> 1}px);width:${z}px;--y:${Math.round(8 + r(4) * 74)}%;--t:${T.toFixed(1)}s;--e:${(-T * ((i * .618) % 1)).toFixed(1)}s;--s:${(3 + r(5) * 3).toFixed(1)}s"><b>${a.d(i)}</b></i>`; };
let key = '';
function draw(){
 let el = document.getElementById('air'); const pv = !!document.querySelector('.airp'), k = cur(), ok = k !== 'off' && (pv || !(window.SLOW > 1)) && !calm() && (pv || (st.tab === 'today' && st.id && !adminNow()));
 if (!ok) { if (el) el.remove(); key = ''; return; }
 const kk = k + amt() + (window.SLOW ? 's' : ''); if (!el) { el = document.createElement('div'); el.id = 'air'; el.setAttribute('aria-hidden', 'true'); document.body.appendChild(el); key = ''; }
 el.classList.toggle('pv', pv); if (kk === key) return; key = kk;
 const a = A[k], n = Math.max(2, Math.round(a.c * [0, .55, 1, 1.7][amt()] * (window.SLOW ? .45 : 1))); el.innerHTML = Array.from({length: n}, (_, i) => item(a, i, n)).join('');
}
window.airDraw = draw;
setInterval(() => { if (!document.hidden) { draw(); btn(); } }, 6e4);

/* ---------- แตะลูกโป่ง ฟองสบู่ หัวใจ แล้วแตก โดยไม่แย่งปุ่มของแอป ---------- */
document.addEventListener('click', e => { const el = document.getElementById('air'); if (!el || !A[cur()] || !A[cur()].pop || (e.target.closest && e.target.closest('button,a,input,textarea,select,label,[role="button"],[data-day],.tabs,.sheet'))) return;
 for (const i of el.children) { const r = i.firstChild.getBoundingClientRect(); if (e.clientX < r.left - 6 || e.clientX > r.right + 6 || e.clientY < r.top - 6 || e.clientY > r.bottom + 6 || i.classList.contains('ar-x')) continue;
  i.classList.add('ar-x'); try { sfx('pop'); } catch(er){} setTimeout(() => { i.classList.remove('ar-x'); i.getAnimations().forEach(a => { a.currentTime = a.effect.getTiming().delay || 0; }); }, 420); break; } });

/* ---------- ปุ่มบนหัวหน้าวันนี้ ---------- */
const mini = k => A[k] ? A[k].d(k === 'snow' ? 0 : 1) : S('0 0 24 24', '<path d="M4 4l16 16M12 4l2 5 5 .600-3 3M6.500 9.300L5 9.600l4 3.600-1.200 5.400L12 16l4 2.600" stroke="currentColor" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
window.airBtn = () => `<button type="button" class="airb" data-air aria-label="เลือกของลอยในจอ">${mini(cur())}${g('dutyAirSeen') ? '' : '<u></u>'}</button>`;
const btn = () => { const b = document.querySelector('.airb'); if (b) b.outerHTML = airBtn(); };
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-air]')) openAir(); });

/* ---------- หน้าเลือก ---------- */
function openAir(){
 put('dutyAirSeen', '1'); sheetShell('ของลอยในจอ', '<div class="airp"></div>'); body(); draw(); btn();
 const L = document.getElementById('layer'), o = new MutationObserver(() => { if (!document.querySelector('.airp')) { o.disconnect(); draw(); } }); o.observe(L, {childList: true, subtree: true});
}
window.openAir = openAir;
function body(){
 const P = document.querySelector('.airp'); if (!P) return; const m = mode(), au = auto(), n = amt();
 P.innerHTML = `${calm() ? '<p class="airp-w">มือถือเครื่องนี้เปิดลดการเคลื่อนไหวอยู่ ของลอยเลยไม่ขยับให้เห็น ปิดได้ในการตั้งค่าของเครื่อง</p>' : ''}
 <button type="button" class="airp-a" data-am="auto" aria-pressed="${m === 'auto'}"><span class="airp-d">${window.DOLL ? DOLL.svg('ta', 62, 'happy') : mascot('happy', 56)}</span><span><b>ให้น้องชมพูเลือกให้</b><small>เปลี่ยนเองตามเทศกาล ฝน วันหยุด และเวลา</small><em>ตอนนี้เป็น${A[au[0]].n} เพราะ${au[1]}</em></span></button>
 <h3>หรือเลือกเอง</h3><div class="airp-g">${K.map(k => `<button type="button" data-am="${k}" aria-pressed="${m === k}" style="--a:${A[k].bg[0]};--b:${A[k].bg[1]}"><span class="airp-s">${Array.from({length: k === 'chute' ? 3 : k === 'paper' ? 4 : 7}, (_, i) => item(A[k], i, k === 'chute' ? 3 : 7, k === 'chute' ? .55 : .85)).join('')}</span><b>${A[k].n}</b></button>`).join('')}</div>
 <h3>ความเยอะ</h3><div class="airp-n">${['น้อยๆ','กำลังดี','เต็มจอ'].map((t, i) => `<button type="button" data-an="${i + 1}" aria-pressed="${n === i + 1}"${m === 'off' ? ' disabled' : ''}>${t}</button>`).join('')}</div>
 <button type="button" class="airp-o" data-am="off" aria-pressed="${m === 'off'}">${m === 'off' ? 'ปิดอยู่ แตะแบบที่ชอบเพื่อเปิด' : 'ปิดของลอย'}</button>`;
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.airp [data-am],.airp [data-an]'); if (!b) return;
 if (b.dataset.am) put('dutyAir', b.dataset.am); else put('dutyAirN', b.dataset.an); try { sfx('pop'); } catch(er){}
 const s = document.querySelector('.airp').closest('.sheet'), y = s ? s.scrollTop : 0; body(); if (s) s.scrollTop = y; draw(); btn(); });

const c = document.createElement('style'); c.textContent = `#air{position:fixed;inset:0;z-index:39;overflow:hidden;pointer-events:none;contain:strict}#air.pv{z-index:95;opacity:.8}
[class^="ar-"]:is(i){position:absolute;display:block;animation:var(--t) linear var(--e) infinite;will-change:transform}i[class^="ar-"] b,i[class^="ar-"] svg{display:block;width:100%}
#air i{height:100%}.airp-s i{height:100%}i.ar-dn{top:0;animation-name:airKDn}i.ar-up{top:0;animation-name:airKUp}@keyframes airKDn{0.0%{transform:translate3d(-13px,var(--o,-130px),0) rotate(-8deg)}16.7%{transform:translate3d(11px,calc(var(--o,-130px)*0.833 + 100%*0.167),0) rotate(7deg)}33.3%{transform:translate3d(-12px,calc(var(--o,-130px)*0.667 + 100%*0.333),0) rotate(-7deg)}50.0%{transform:translate3d(13px,calc(var(--o,-130px)*0.500 + 100%*0.500),0) rotate(8deg)}66.7%{transform:translate3d(-10px,calc(var(--o,-130px)*0.333 + 100%*0.667),0) rotate(-6deg)}83.3%{transform:translate3d(12px,calc(var(--o,-130px)*0.167 + 100%*0.833),0) rotate(7deg)}100.0%{transform:translate3d(-13px,100%,0) rotate(-8deg)}}@keyframes airKUp{0.0%{transform:translate3d(-13px,100%,0) rotate(-8deg)}16.7%{transform:translate3d(11px,calc(100%*0.833 + var(--o,-130px)*0.167),0) rotate(7deg)}33.3%{transform:translate3d(-12px,calc(100%*0.667 + var(--o,-130px)*0.333),0) rotate(-7deg)}50.0%{transform:translate3d(13px,calc(100%*0.500 + var(--o,-130px)*0.500),0) rotate(8deg)}66.7%{transform:translate3d(-10px,calc(100%*0.333 + var(--o,-130px)*0.667),0) rotate(-6deg)}83.3%{transform:translate3d(12px,calc(100%*0.167 + var(--o,-130px)*0.833),0) rotate(7deg)}100.0%{transform:translate3d(-13px,var(--o,-130px),0) rotate(-8deg)}}

#air i.ar-fl,.airp-s i.ar-fl{height:auto;top:var(--y);animation-name:airKFl;animation-timing-function:ease-in-out}@keyframes airKFl{0%,100%{transform:translate3d(0,0,0)}25%{transform:translate3d(26px,-30px,0)}50%{transform:translate3d(-12px,-52px,0)}75%{transform:translate3d(-30px,-14px,0)}}i.ar-fl b{animation:airKGl var(--s) ease-in-out infinite alternate}@keyframes airKGl{from{opacity:.25}to{opacity:1}}
#air i.ar-ac,.airp-s i.ar-ac{height:auto;top:var(--y);left:0!important;animation-name:airKAc}@keyframes airKAc{0%{transform:translate3d(-60px,30px,0)}30%{transform:translate3d(calc(var(--w,100vw)*.3),-14px,0)}60%{transform:translate3d(calc(var(--w,100vw)*.64),16px,0)}100%{transform:translate3d(calc(var(--w,100vw) + 60px),-50px,0)}}i.ar-ac b{animation:airKTl var(--s) ease-in-out infinite alternate}@keyframes airKTl{from{transform:rotate(-10deg)}to{transform:rotate(9deg)}}
.ar-kick{animation:airKKk .5s ease-in-out infinite alternate}@keyframes airKKk{from{transform:translateX(-2px)}to{transform:translateX(2px)}}.ar-fl:is(path){animation:airKGl .7s infinite alternate}
i.ar-x svg{animation:airKX .4s ease-out both}@keyframes airKX{40%{transform:scale(1.35);opacity:.9}100%{transform:scale(1.8);opacity:0}}
.mthb .airb{width:44px;height:44px;margin-left:auto;margin-right:8px;border:0;border-radius:50%;background:var(--card);color:var(--sub);min-height:44px;box-shadow:0 2px 0 var(--line);display:grid;place-items:center;position:relative;padding:0;cursor:pointer;flex:none}.mthb .airb svg{width:28px;height:28px;display:block}.mthb .airb u{position:absolute;top:1px;right:1px;width:10px;height:10px;border-radius:50%;background:#E5484D;box-shadow:0 0 0 2px var(--card)}
.airp h3{font:700 16px var(--head);margin:16px 0 9px}.airp-w{margin:0 0 10px;font-size:14px;color:var(--sub)}
.airp-a{width:100%;display:flex;align-items:center;gap:12px;border:0;border-radius:22px;padding:10px 14px;background:var(--card);color:var(--ink);font:inherit;text-align:left;box-shadow:0 2px 0 var(--line);cursor:pointer}.airp-a b,.airp-a small,.airp-a em{display:block}.airp-a b{font:700 17px var(--head)}.airp-a small{font-size:14px;color:var(--sub)}.airp-a em{font-style:normal;font-size:14px;color:var(--pdd);margin-top:3px}[data-theme="dark"] .airp-a em{color:#FFB6CF}.airp-d{flex:none;width:62px}
.airp-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.airp-g button{position:relative;border:0;border-radius:20px;padding:0;height:112px;overflow:hidden;background:linear-gradient(180deg,var(--a),var(--b));cursor:pointer}.airp-s{position:absolute;inset:0 0 30px;--w:170px;--o:-62px;display:block}.airp-g b:not(.airp-s b){position:absolute;left:0;right:0;bottom:0;background:var(--card);color:var(--ink);font:700 14.500px/30px var(--head)}
.airp [aria-pressed="true"]{outline:3px solid var(--p);outline-offset:-1px}.airp-n{display:flex;gap:8px}.airp-n button{flex:1;border:0;border-radius:99px;padding:11px 0;background:var(--card);color:var(--ink);font:700 15px var(--head);box-shadow:0 2px 0 var(--line);cursor:pointer}.airp-n [aria-pressed="true"]{background:var(--p);color:#fff;outline:0}.airp-n :disabled{opacity:.45}
.airp-o{display:block;width:100%;margin-top:14px;border:0;border-radius:99px;background:none;color:var(--sub);font:600 15px var(--head);padding:11px;cursor:pointer}.airp-o[aria-pressed="true"]{outline:0}
@media (prefers-reduced-motion:reduce){i[class^="ar-"],i[class^="ar-"] *{animation:none!important}.airp-s i{top:calc(var(--y)*.6)!important}}`; document.head.appendChild(c);
try { render(); } catch(e){ draw(); }
})();
