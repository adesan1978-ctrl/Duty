/* ---------- Planner 2570 ของฉัน: วางแผนชีวิตจริงของคนทำงานกะ เก็บในเครื่องอย่างเดียว ---------- */
(function(){
const KEY = 'dutyPlan70';
const PL = (() => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){ return null; } })() || {};
const psave = () => { try { localStorage.setItem(KEY, JSON.stringify(PL)); } catch(e){} };
const E = s => (typeof esc === 'function' ? esc(s) : String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const tap = () => { try { sfx('tap'); } catch(e){} };
let tT = 0; const msg = t => { let el = document.getElementById('plToast'); if (!el) { el = document.createElement('div'); el.id = 'plToast'; document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => el.classList.remove('on'), 2200); };
const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const TODAY = () => ymd(new Date());
const MS = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const WD = ['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];
const dTh = d => `${d.getDate()} ${MS[d.getMonth()]} ${String(d.getFullYear() + 543).slice(2)}`;
const money = n => Math.round(n || 0).toLocaleString('th-TH');
const YEAR = 2027;

const THEMES = [
  {id:'night', n:'ราตรีปีใหม่', sw:['#2B1A4A','#F5B8D2','#F3D38A'], dark:1},
  {id:'gold', n:'แชมเปญทอง', sw:['#211B12','#E9C77B','#F6E7C1'], dark:1},
  {id:'rose', n:'ชมพูพาสเทล', sw:['#FFF1F6','#E0558F','#8CC8F2']},
  {id:'sky', n:'ฟ้ายามเช้า', sw:['#EEF6FF','#4E8FD0','#F49BBD']},
  {id:'mint', n:'มินต์สดชื่น', sw:['#EDF9F3','#2E9D79','#F6C177']}
];
const GOALS = [
  {id:'save', t:'เก็บเงินให้ได้', k:'money', tg:50000, ic:'coin', d:'เงินเก็บก้อนแรกของปี'},
  {id:'trip', t:'ไปเที่ยวที่อยากไป', k:'trip', tg:15000, ic:'plane', d:'มีวันออกเดินทางและเงินที่ต้องใช้'},
  {id:'big', t:'ซื้อของชิ้นใหญ่', k:'money', tg:30000, ic:'gift', d:'มือถือ รถ หรือของที่อยากได้มานาน'},
  {id:'home', t:'กลับบ้านหาครอบครัว', k:'count', tg:12, u:'ครั้ง', ic:'house', d:'เดือนละครั้งก็ดีแล้ว'},
  {id:'fit', t:'ออกกำลังกาย', k:'count', tg:100, u:'ครั้ง', ic:'run', d:'วิ่ง เดิน ฟิตเนส ว่ายน้ำ นับหมด'},
  {id:'book', t:'อ่านหนังสือ', k:'count', tg:12, u:'เล่ม', ic:'book', d:'เดือนละเล่ม'},
  {id:'eng', t:'พูดอังกฤษได้คล่องขึ้น', k:'pct', ic:'chat', d:'ฝึกในห้องเรียนอังกฤษของแอป'},
  {id:'skill', t:'เรียนสิ่งใหม่', k:'pct', ic:'spark', d:'ทำอาหาร ดนตรี วาดรูป หรืออะไรก็ได้'},
  {id:'health', t:'ตรวจสุขภาพประจำปี', k:'once', ic:'heart', d:'ทำครั้งเดียว ติ๊กแล้วจบ'},
  {id:'spend', t:'ใช้เงินอย่างมีสติ', k:'pct', ic:'wallet', d:'จดรายจ่าย ลดของที่ไม่จำเป็น'}
];
const HABITS = [
  {id:'water', t:'ดื่มน้ำ 8 แก้ว', ic:'cup'},
  {id:'sleep', t:'นอนครบ 7 ชั่วโมง', ic:'moon'},
  {id:'move', t:'ยืดเส้นหรือเดิน 10 นาที', ic:'run'},
  {id:'coin', t:'หยอดกระปุก', ic:'coin'},
  {id:'call', t:'ทักหาที่บ้าน', ic:'house'},
  {id:'meal', t:'กินข้าวตรงเวลา', ic:'bowl'},
  {id:'read', t:'อ่าน 10 หน้า', ic:'book'},
  {id:'phone', t:'วางมือถือก่อนนอน', ic:'phone'},
  {id:'thank', t:'ขอบคุณตัวเอง 1 เรื่อง', ic:'heart'}
];
const BAL = ['สุขภาพ','การนอน','การเงิน','ครอบครัว','ความสัมพันธ์','ความสุข'];
const JQ = ['วันนี้มีเรื่องอะไรที่ทำให้ยิ้มได้','วันนี้ขอบคุณร่างกายตัวเองเรื่องอะไร','ถ้าพรุ่งนี้ทำได้แค่อย่างเดียว อยากทำอะไร','วันนี้มีใครช่วยเราบ้าง','เรื่องที่อยากปล่อยวางก่อนนอนคืออะไร','วันนี้เราทำอะไรเพื่อตัวเองบ้าง','ช่วงไหนของวันที่รู้สึกสบายใจที่สุด'];
const QUOTES = ['ไม่ต้องเก่งทุกวัน แค่ไม่ทิ้งตัวเองก็พอ','เงินเก็บโตทีละนิด เหมือนต้นไม้ อย่าขุดดูรากบ่อย','นอนพอ คือการลงทุนที่คุ้มที่สุดของคนทำงานกะ','วันหยุดไม่ได้มีไว้ชดใช้ความเหนื่อยอย่างเดียว มีไว้ใช้ชีวิตด้วย','ทำได้ครึ่งเดียวก็ยังดีกว่าไม่ได้เริ่ม','เปรียบเทียบกับตัวเองเมื่อวาน ไม่ใช่กับคนอื่นในโซเชียล','ดูแลคนที่บ้าน แล้วอย่าลืมดูแลคนที่ส่องกระจกอยู่ด้วย','เหนื่อยก็พัก ไม่ต้องรู้สึกผิด','ของที่อยากได้ รอได้อีกสัปดาห์ ถ้ายังอยากอยู่ค่อยซื้อ','ปีใหม่ไม่ต้องเปลี่ยนทั้งชีวิต เปลี่ยนนิสัยเดียวก็พอ'];
const ICON = {
  coin:'<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10q2.5-2 5 0M9.5 14q2.5 2 5 0"/>',
  plane:'<path d="M3 13l18-7-5 14-4-6z"/><path d="M12 14l4-4"/>',
  gift:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3 9h18M12 9v11M12 9q-4-6-6-2t6 2q4-6 6-2t-6 2"/>',
  house:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  run:'<circle cx="14" cy="5" r="2"/><path d="M8 21l3-7 3 3v5M6 12l4-4 4 2 3 3"/>',
  book:'<path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',
  cup:'<path d="M6 4h12l-1.5 16h-9z"/><path d="M6.6 10h10.8"/>',
  moon:'<path d="M19 15A8 8 0 0 1 9 5a8 8 0 1 0 10 10z"/>',
  bowl:'<path d="M3 11h18a9 9 0 0 1-18 0zM8 6q1 2 0 3M12 5q1 2 0 4M16 6q1 2 0 3"/>',
  phone:'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>', gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12l5 5 9-10"/>', sh:'<path d="M4 7l8-4 8 4-8 4zM4 12l8 4 8-4M4 17l8 4 8-4"/>'
};
const ic = (k, s) => `<svg viewBox="0 0 24 24" width="${s || 22}" height="${s || 22}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ''}</svg>`;

/* ---------- ข้อมูลกะจากแอป ---------- */
function shiftOn(dt){
  try { const k = dt.getFullYear() * 12 + dt.getMonth(), M = (MONTHS || []).find(m => m.y * 12 + m.m === k); if (!M || !st || !st.id) return null;
    const p = M.byId[st.id]; if (!p || !p[2]) return null; const c = p[2][dt.getDate() - 1]; if (!c) return null; const i = info(c, dt.getDate());
    return {code: c, kind: i.kind, name: i.name, time: i.time || '', off: ['off','hol','al'].includes(i.kind)}; } catch(e){ return null; } }
function offDays(n){ const out = [], d = new Date(); d.setHours(12, 0, 0, 0); for (let i = 0; i < n; i++) { const x = new Date(d); x.setDate(d.getDate() + i); const s = shiftOn(x); if (s && s.off) out.push({d: x, s}); } return out; }
function nick(){ try { const p = ALL[st.id]; if (p && p.nick) return p.nick; const n = String(p ? (p.base || p[1]) : '').replace(/\s*\(.*\)$/, '').trim().split(/\s+/)[0]; return n || ''; } catch(e){ return ''; } }

/* ---------- บันทึกรายวัน ---------- */
const day = k => { PL.log = PL.log || {}; return PL.log[k] = PL.log[k] || {h: [], w: 0}; };
const habitPct = k => { const L = (PL.log || {})[k]; const hs = PL.habits || []; if (!L || !hs.length) return null; let n = hs.filter(h => h === 'water' ? L.w >= 8 : L.h.includes(h)).length; return n / hs.length; };
function streakOf(h){ let n = 0; const d = new Date(); for (let i = 0; i < 400; i++) { const k = ymd(d), L = (PL.log || {})[k]; const ok = L && (h === 'water' ? L.w >= 8 : L.h.includes(h)); if (ok) n++; else if (i > 0) break; d.setDate(d.getDate() - 1); } return n; }
function goalPct(g){ if (g.k === 'pct') return (g.v || 0) / 100; if (g.k === 'once') return g.v ? 1 : 0; return Math.min(1, (g.v || 0) / (g.tg || 1)); }

/* ---------- เปิดหน้า ---------- */
let root = null;
function open(){
  try { const f = JSON.parse(localStorage.getItem(KEY) || 'null'); if (f) { Object.keys(PL).forEach(k => delete PL[k]); Object.assign(PL, f); } } catch(e){} /* อ่านล่าสุดเสมอ เพราะติ๊กนิสัยจากหน้าวันนี้ได้ */
  if (!root) { root = document.createElement('div'); root.id = 'plRoot'; document.body.appendChild(root); }
  document.documentElement.classList.add('pl-lock'); root.className = 'pl th-' + (PL.theme || 'night');
  if (!PL.done) onboard(0); else home();
}
function close(){ if (root) { root.remove(); root = null; } document.documentElement.classList.remove('pl-lock'); try { render(); } catch(e){} }
const lights = () => `<div class="pl-lights" aria-hidden="true"><svg viewBox="0 0 400 34" preserveAspectRatio="none"><path d="M0 6 Q25 26 50 8 T100 8 T150 8 T200 8 T250 8 T300 8 T350 8 T400 8" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/>${Array.from({length: 16}, (_, i) => { const x = 12 + i * 25, y = 14 + (i % 2 ? -3 : 4); return `<circle class="bl b${i % 4}" cx="${x}" cy="${y}" r="4.2"/>`; }).join('')}</svg></div>`;
const top = (title, back) => `${lights()}<div class="pl-top"><button type="button" class="pl-ib" id="plX" aria-label="${back ? 'กลับ' : 'ปิด'}">${back ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 5l-7 7 7 7"/></svg>' : ic('x')}</button><b>${title}</b>${back ? '<span></span>' : `<button type="button" class="pl-ib" id="plG" aria-label="ตั้งค่า">${ic('gear')}</button>`}</div>`;

/* ---------- เริ่มต้น 3 ขั้น ---------- */
function onboard(stp, keep){
  const y0 = keep && root ? root.scrollTop : 0;
  PL.goals = PL.goals || []; PL.habits = PL.habits || [];
  const dots = `<div class="ob-dots">${[0,1,2].map(i => `<i class="${i === stp ? 'on' : i < stp ? 'ok' : ''}"></i>`).join('')}</div>`;
  let body = '';
  if (stp === 0) body = `<div class="ob-hero"><div class="ob-m">${typeof mascot === 'function' ? mascot('happy', 110, 'party', true) : ''}</div><small>Planner ${YEAR + 543}</small><h1>ปีใหม่นี้<br>ขอให้<span class="pl-hl">ใจดีกับตัวเอง</span></h1><p>ตั้งเป้าเรื่องชีวิตจริง เงิน สุขภาพ ครอบครัว และวันหยุด ไม่มีเรื่องงานมาเพิ่ม ทุกอย่างเก็บไว้ในเครื่องเธอคนเดียว</p></div>
    <div class="pl-card"><div class="pl-k">1 เลือกบรรยากาศ</div><h3>ชอบหน้าตาแบบไหน</h3><div class="ob-th">${THEMES.map(t => `<button type="button" data-th="${t.id}" class="${(PL.theme || 'night') === t.id ? 'on' : ''}"><span style="background:linear-gradient(135deg,${t.sw[0]} 45%,${t.sw[1]} 46%,${t.sw[1]} 72%,${t.sw[2]} 73%)"></span><b>${t.n}</b></button>`).join('')}</div><small class="pl-mut">เปลี่ยนทีหลังได้ทุกเมื่อ</small></div>`;
  if (stp === 1) body = `<div class="pl-card"><div class="pl-k">2 เป้าหมายปี ${YEAR + 543}</div><h3>ปีนี้อยากทำอะไรให้ตัวเอง</h3><p class="pl-mut">เลือกได้ไม่เกิน 5 อย่าง เลือกน้อยแต่ทำได้จริง ดีกว่าเลือกเยอะแล้วท้อ</p>
    <div class="ob-ch">${GOALS.map(g => `<button type="button" data-g="${g.id}" class="${PL.goals.some(x => x.id === g.id) ? 'on' : ''}">${ic(g.ic, 18)}<span><b>${g.t}</b><small>${g.d}</small></span></button>`).join('')}</div>
    <div class="ob-own"><input id="gOwn" maxlength="40" placeholder="หรือพิมพ์เป้าหมายของตัวเอง"><button type="button" id="gAdd">เพิ่ม</button></div>
    ${PL.goals.filter(g => g.id.startsWith('own')).map(g => `<span class="ob-tag">${E(g.t)}<button type="button" data-gd="${g.id}" aria-label="ลบ">${ic('x', 14)}</button></span>`).join('')}
    <small class="pl-mut" id="gCnt">เลือกแล้ว ${PL.goals.length}/5</small></div>`;
  if (stp === 2) body = `<div class="pl-card"><div class="pl-k">3 นิสัยเล็กๆ</div><h3>อยากทำอะไรทุกวัน</h3><p class="pl-mut">เลือก 2 ถึง 4 อย่าง คนทำงานกะเวลานอนไม่เหมือนกันทุกวัน เลือกที่ทำได้แม้วันเข้าดึก</p>
    <div class="ob-ch sm">${HABITS.map(h => `<button type="button" data-hb="${h.id}" class="${PL.habits.includes(h.id) ? 'on' : ''}">${ic(h.ic, 18)}<span><b>${h.t}</b></span></button>`).join('')}</div><small class="pl-mut" id="hCnt">เลือกแล้ว ${PL.habits.length}/4</small></div>`;
  root.innerHTML = `<div class="pl-in">${top('Planner ' + (YEAR + 543), stp > 0)}${dots}${body}
    <div class="ob-nav"><button type="button" class="pl-btn" id="obN">${stp < 2 ? 'ต่อไป' : 'เริ่มต้นปี ' + (YEAR + 543)}</button></div></div>`;
  root.querySelector('#plX').onclick = () => { tap(); if (stp > 0) onboard(stp - 1); else close(); };
  root.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { tap(); PL.theme = b.dataset.th; psave(); root.className = 'pl th-' + PL.theme; onboard(0, 1); });
  root.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { tap(); const g = GOALS.find(x => x.id === b.dataset.g), i = PL.goals.findIndex(x => x.id === g.id);
    if (i >= 0) PL.goals.splice(i, 1); else if (PL.goals.length < 5) PL.goals.push({id: g.id, t: g.t, k: g.k, tg: g.tg, u: g.u, ic: g.ic, v: 0}); else { try { msg('เลือกได้ไม่เกิน 5 อย่างนะ'); } catch(e){} } psave(); onboard(1, 1); });
  const ga = root.querySelector('#gAdd'); if (ga) ga.onclick = () => { const v = root.querySelector('#gOwn').value.trim(); if (!v) return; if (PL.goals.length >= 5) { try { msg('เลือกได้ไม่เกิน 5 อย่างนะ'); } catch(e){} return; } PL.goals.push({id: 'own' + Date.now(), t: v, k: 'pct', ic: 'spark', v: 0}); psave(); onboard(1, 1); };
  root.querySelectorAll('[data-gd]').forEach(b => b.onclick = () => { PL.goals = PL.goals.filter(g => g.id !== b.dataset.gd); psave(); onboard(1, 1); });
  root.querySelectorAll('[data-hb]').forEach(b => b.onclick = () => { tap(); const id = b.dataset.hb, i = PL.habits.indexOf(id); if (i >= 0) PL.habits.splice(i, 1); else if (PL.habits.length < 4) PL.habits.push(id); else { try { msg('เลือกได้ไม่เกิน 4 อย่างนะ'); } catch(e){} } psave(); onboard(2, 1); });
  root.querySelector('#obN').onclick = () => { tap();
    if (stp === 1 && !PL.goals.length) { try { msg('เลือกอย่างน้อย 1 เป้าหมายนะ'); } catch(e){} return; }
    if (stp === 2 && PL.habits.length < 1) { try { msg('เลือกอย่างน้อย 1 นิสัยนะ'); } catch(e){} return; }
    if (stp < 2) return onboard(stp + 1); PL.done = 1; PL.since = TODAY(); psave(); home(true); };
  root.scrollTop = y0;
}

/* ---------- หน้าหลัก ---------- */
function gauge(v){ const a = Math.PI * (1 - (v == null ? 0 : v) / 100), r = 78, cx = 100, cy = 96, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a);
  return `<svg viewBox="0 0 200 112" class="pl-gg" id="gg"><path d="M22 96A78 78 0 0 1 178 96" class="gt"/>${v ? `<path d="M22 96A78 78 0 0 1 178 96" class="gv" pathLength="100" style="stroke-dasharray:${v} 100"/>` : ''}
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="10" class="gk"/><text x="100" y="86" class="gn">${v == null ? '?' : v + '%'}</text><text x="100" y="106" class="gs">${v == null ? 'ลากเพื่อเลือก' : v >= 70 ? 'พร้อมลุย' : v >= 40 ? 'พอไหว' : 'ขอพักหน่อย'}</text></svg>`; }
function radar(cur, prev){ const cx = 110, cy = 100, R = 72, pt = (i, v) => { const a = -Math.PI / 2 + i * Math.PI * 2 / 6; return [cx + Math.cos(a) * R * v / 10, cy + Math.sin(a) * R * v / 10]; };
  const poly = vs => vs.map((v, i) => pt(i, v).map(n => n.toFixed(1)).join(',')).join(' ');
  return `<svg viewBox="0 0 220 200" class="pl-rd">${[2, 4, 6, 8, 10].map(l => `<polygon points="${poly(Array(6).fill(l))}" class="rg"/>`).join('')}
    ${BAL.map((n, i) => { const [x, y] = pt(i, 12.2); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" class="rl">${n}</text>`; }).join('')}
    ${prev ? `<polygon points="${poly(prev)}" class="rp"/>` : ''}<polygon points="${poly(cur)}" class="rc"/>${cur.map((v, i) => { const [x, y] = pt(i, v); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" class="rdot"/>`; }).join('')}</svg>`; }
function goalCard(g){ const G = GOALS.find(x => x.id === g.id) || {}, p = goalPct(g), pc = Math.round(p * 100);
  let ctl = '', sub = '';
  if (g.k === 'money' || g.k === 'trip') { sub = `${money(g.v)} / ${money(g.tg)} บาท`; ctl = `<div class="plq">${[100, 500, 1000].map(n => `<button type="button" data-ga="${g.id}" data-n="${n}">+${money(n)}</button>`).join('')}<button type="button" data-ge="${g.id}">แก้</button></div>`;
    if (g.k === 'trip') { const dd = g.date ? (() => { const [yy, mm, dx] = g.date.split('-').map(Number), t0 = new Date(); t0.setHours(0, 0, 0, 0); return Math.round((new Date(yy, mm - 1, dx) - t0) / 864e5); })() : null; sub += g.place ? ` · ${E(g.place)}` : ''; if (dd != null) sub += dd > 0 ? ` · อีก ${dd} วันได้ไป` : dd === 0 ? ' · วันนี้ได้ไปแล้ว' : ' · ไปมาแล้ว'; } }
  else if (g.k === 'count') { sub = `${g.v || 0} / ${g.tg} ${g.u || ''}`; ctl = `<div class="plq"><button type="button" data-ga="${g.id}" data-n="1">+1 ${g.u || ''}</button><button type="button" data-ga="${g.id}" data-n="-1">ลบ 1</button><button type="button" data-ge="${g.id}">แก้เป้า</button></div>`; }
  else if (g.k === 'once') { sub = g.v ? 'ทำแล้ว เยี่ยมมาก' : 'ยังไม่ได้ทำ'; ctl = `<div class="plq"><button type="button" data-go="${g.id}" class="${g.v ? 'on' : ''}">${g.v ? 'ทำแล้ว' : 'ติ๊กเมื่อทำแล้ว'}</button></div>`; }
  else { sub = `ให้คะแนนตัวเอง ${pc}%`; ctl = `<input type="range" min="0" max="100" step="5" value="${g.v || 0}" data-gs="${g.id}" class="pl-sl" aria-label="ความคืบหน้า ${E(g.t)}">`; }
  return `<div class="pl-goal${pc >= 100 ? ' done' : ''}"><div class="plgh"><span class="plgi">${ic(g.ic || G.ic || 'spark', 20)}</span><span class="plgt"><b>${E(g.t)}</b><small>${sub}</small></span><em>${pc}%</em></div><div class="plgb"><i style="width:${pc}%"></i></div>${ctl}</div>`; }
function weekGrid(){ const y0 = new Date(YEAR, 0, 1), now = new Date(), cells = [];
  for (let w = 0; w < 52; w++) { let s = 0, n = 0; for (let k = 0; k < 7; k++) { const d = new Date(y0); d.setDate(1 + w * 7 + k); if (d > now) continue; const p = habitPct(ymd(d)); if (p != null) { s += p; n++; } }
    const st0 = new Date(y0); st0.setDate(1 + w * 7); const fut = st0 > now, cur = !fut && (now - st0) < 7 * 864e5;
    cells.push(`<i class="${fut ? 'f' : ''}${cur ? ' c' : ''}" style="--v:${n ? (s / n).toFixed(2) : 0}" title="สัปดาห์ที่ ${w + 1}"></i>`); }
  const wk = Math.max(0, Math.min(52, Math.ceil((now - y0) / (7 * 864e5))));
  return `<div class="pl-wk">${cells.join('')}</div><small class="pl-mut">${now < y0 ? `อีก ${Math.ceil((y0 - now) / 864e5)} วันจะเริ่มปี ${YEAR + 543} ช่องแรกจะเริ่มนับวันที่ 1 ม.ค.` : `สัปดาห์ที่ ${wk} จาก 52 ยิ่งทำนิสัยครบ ช่องยิ่งสีเข้ม`}</small>`; }

function home(first){
  const now = new Date(), k = TODAY(), L = day(k), sh = shiftOn(now), offs = offDays(35), nextOff = offs.find(o => ymd(o.d) > k || (ymd(o.d) === k));
  const hs = PL.habits || [], hp = habitPct(k) || 0, en = L.m;
  const nk = nick(), mo = now.getMonth(), greet = (mo === 11 && now.getDate() >= 20) || (mo === 0 && now.getDate() <= 10) ? 'สวัสดีปีใหม่' : now.getHours() < 11 ? 'อรุณสวัสดิ์' : now.getHours() < 17 ? 'สวัสดีตอนบ่าย' : 'สวัสดีตอนค่ำ';
  const hist = Array.from({length: 14}, (_, i) => { const d = new Date(now); d.setDate(now.getDate() - 13 + i); const m = ((PL.log || {})[ymd(d)] || {}).m; return `<i style="--v:${m == null ? 0 : m / 100}" class="${m == null ? 'e' : ''}" title="${dTh(d)}"></i>`; }).join('');
  const bk = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'), pk = (() => { const d = new Date(now.getFullYear(), now.getMonth() - 1, 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); })();
  PL.bal = PL.bal || {}; const bal = PL.bal[bk] || PL.bal[pk] || [5,5,5,5,5,5], balPrev = PL.bal[pk] && PL.bal[bk] ? PL.bal[pk] : null;
  const q = QUOTES[(now.getDate() + now.getMonth() * 3 + (PL.qs || 0)) % QUOTES.length], jq = JQ[(Math.floor(now / 864e5)) % JQ.length];
  const jl = Object.entries(PL.log || {}).filter(([kk, v]) => v.j && kk !== k).sort((a, b) => b[0] < a[0] ? -1 : 1).slice(0, 3);
  const nOff = nextOff ? Math.round((new Date(ymd(nextOff.d)) - new Date(k)) / 864e5) : null;
  const tip = en == null ? '' : en < 40 ? 'พลังน้อย วันนี้ทำแค่ที่จำเป็นก็พอ ไม่ต้องครบทุกนิสัย' : en < 70 ? 'กำลังพอดีๆ เลือกทำนิสัยที่ง่ายที่สุดก่อน' : 'วันนี้ไฟแรง ลองเติมเป้าหมายใหญ่สักนิด';
  root.innerHTML = `<div class="pl-in">${top('Planner ' + (YEAR + 543))}
    <header class="pl-hd"><small>${WD[now.getDay()]}ที่ ${dTh(now)}</small><h1>${greet}${nk ? `, <span class="pl-hl2">${E(nk)}</span>` : ''}</h1></header>
    <section class="pl-card pl-today"><div class="pltl"><small>วันนี้</small><b>${WD[now.getDay()]}</b>${sh ? `<span class="pl-pill ${sh.off ? 'off' : ''}">${sh.off ? sh.name : `${E(sh.code)} ${E(sh.time)}`}</span>` : ''}
      ${nOff != null ? `<span class="pl-pill g">${nOff === 0 ? 'วันนี้ได้พัก ใช้ให้คุ้มนะ' : nOff === 1 ? 'พรุ่งนี้ได้หยุดแล้ว' : `อีก ${nOff} วันได้หยุด`}</span>` : ''}</div>
      <div class="pltr"><svg viewBox="0 0 80 80" class="pl-ring"><circle cx="40" cy="40" r="32" class="rt"/>${hp > 0 ? `<circle cx="40" cy="40" r="32" class="rv" pathLength="100" style="stroke-dasharray:${Math.round(hp * 100)} 100"/>` : ''}</svg><b>${Math.round(hp * 100)}%</b><small>นิสัยวันนี้</small></div></section>

    <section class="pl-card"><div class="pl-k">พลังวันนี้</div><h3>ใจกับกายไหวแค่ไหน</h3><div class="pl-ggw">${gauge(en)}</div>${tip ? `<p class="pl-tip">${tip}</p>` : ''}<div class="pl-hist">${hist}</div><small class="pl-mut">14 วันล่าสุด ช่วยให้เห็นว่ากะแบบไหนทำให้เหนื่อยสะสม</small></section>

    <section class="pl-card"><div class="pl-k">นิสัยเล็กๆ วันนี้</div>
      ${hs.includes('water') ? `<div class="pl-water"><span>${ic('cup', 20)} ดื่มน้ำ</span><div>${Array.from({length: 8}, (_, i) => `<button type="button" data-w="${i + 1}" class="${L.w > i ? 'on' : ''}" aria-label="แก้วที่ ${i + 1}"></button>`).join('')}</div><b>${L.w}/8</b></div>` : ''}
      <div class="pl-hb">${hs.filter(h => h !== 'water').map(h => { const H = HABITS.find(x => x.id === h) || {t: h, ic: 'spark'}, on = L.h.includes(h), sk = streakOf(h); return `<button type="button" data-h="${h}" class="${on ? 'on' : ''}"><span class="plhc">${on ? ic('check', 18) : ic(H.ic, 18)}</span><b>${H.t}</b>${sk >= 2 ? `<small>ต่อเนื่อง ${sk} วัน</small>` : ''}</button>`; }).join('')}</div></section>

    <section class="pl-card"><div class="pl-k">วันหยุดของฉัน</div><h3>วันหยุดข้างหน้า อยากทำอะไร</h3><p class="pl-mut">ดึงจากตารางกะของเธอ จดไว้ล่วงหน้า วันหยุดจะไม่หมดไปกับการนอนเล่นมือถือ</p>
      ${offs.length ? `<div class="pl-off">${offs.slice(0, 6).map(o => { const kk = ymd(o.d); return `<div><span class="plod"><b>${o.d.getDate()}</b><small>${MS[o.d.getMonth()]}</small></span><span class="plot"><small>${WD[o.d.getDay()]} · ${E(o.s.name)}</small><input data-of="${kk}" maxlength="60" value="${E((PL.off || {})[kk] || '')}" placeholder="${['พาแม่ไปกินข้าว','นอนให้เต็มอิ่ม','ไปตลาดนัด','ซักผ้า จัดห้อง','นัดเพื่อนเก่า','ดูหนังที่ค้างไว้'][o.d.getDate() % 6]}"></span></div>`; }).join('')}</div>` : '<p class="pl-mut">ยังไม่เห็นวันหยุดใน 5 สัปดาห์ข้างหน้า รอตารางเดือนถัดไปนะ</p>'}</section>

    <section class="pl-card"><div class="pl-k">เป้าหมายปี ${YEAR + 543}</div>${(PL.goals || []).map(goalCard).join('')}</section>

    <section class="pl-card"><div class="pl-k">ปีของฉัน</div><h3>52 สัปดาห์</h3>${weekGrid()}</section>

    <section class="pl-card"><div class="pl-k">สมดุลชีวิตเดือนนี้</div><h3>ให้คะแนนตัวเอง 0 ถึง 10</h3>${radar(bal, balPrev)}
      <div class="pl-bal">${BAL.map((n, i) => `<label><span>${n}</span><input type="range" min="0" max="10" value="${bal[i]}" data-b="${i}" class="pl-sl"><b>${bal[i]}</b></label>`).join('')}</div>
      <small class="pl-mut">${balPrev ? 'เส้นประคือเดือนก่อน ดูว่าด้านไหนดีขึ้น ด้านไหนต้องดูแลเพิ่ม' : 'มาให้คะแนนใหม่ทุกเดือน จะเห็นว่าชีวิตด้านไหนดีขึ้น'}</small></section>

    <section class="pl-card"><div class="pl-k">ก่อนนอน</div><h3>${jq}</h3><textarea id="jn" maxlength="300" rows="3" placeholder="เขียนสั้นๆ ก็พอ">${E(L.j || '')}</textarea><button type="button" class="pl-btn sm" id="jSv">บันทึก</button>
      ${jl.length ? `<div class="pl-jl">${jl.map(([kk, v]) => `<div><small>${dTh(new Date(kk))}</small><p>${E(v.j)}</p></div>`).join('')}</div>` : ''}</section>

    <section class="pl-card pl-q"><p>${q}</p><button type="button" class="pl-ib2" id="qS">${ic('sh', 16)} ประโยคใหม่</button></section>
    <p class="pl-foot">ทุกอย่างในหน้านี้เก็บไว้ในเครื่องของเธอเท่านั้น ไม่มีใครเห็น รวมถึงหัวหน้าด้วย<br>จัดทำโดย ทีมสายสีชมพู</p></div>`;
  bind(); if (first) confetti();
}
function bind(){
  const k = TODAY(), L = day(k);
  root.querySelector('#plX').onclick = () => { tap(); close(); };
  root.querySelector('#plG').onclick = () => { tap(); settings(); };
  root.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { tap(); const n = +b.dataset.w; L.w = L.w === n ? n - 1 : n; psave(); const y = root.scrollTop; home(); root.scrollTop = y; });
  root.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { tap(); const h = b.dataset.h, i = L.h.indexOf(h); if (i >= 0) L.h.splice(i, 1); else L.h.push(h); psave(); const all = habitPct(k) === 1, y = root.scrollTop; home(); root.scrollTop = y; if (all && i < 0) confetti(); });
  root.querySelectorAll('[data-of]').forEach(inp => { const sv = () => { PL.off = PL.off || {}; const v = inp.value.trim(); if (v) PL.off[inp.dataset.of] = v; else delete PL.off[inp.dataset.of]; psave(); }; inp.oninput = sv; inp.onchange = () => { sv(); if (inp.value.trim()) msg('จดไว้แล้ว'); }; });
  root.querySelectorAll('[data-ga]').forEach(b => b.onclick = () => { tap(); const g = PL.goals.find(x => x.id === b.dataset.ga), before = goalPct(g); g.v = Math.max(0, (g.v || 0) + +b.dataset.n); psave(); const y = root.scrollTop; home(); root.scrollTop = y; if (before < 1 && goalPct(g) >= 1) confetti(); });
  root.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { tap(); const g = PL.goals.find(x => x.id === b.dataset.go); g.v = g.v ? 0 : 1; psave(); const y = root.scrollTop; home(); root.scrollTop = y; if (g.v) confetti(); });
  root.querySelectorAll('[data-gs]').forEach(r => r.onchange = () => { const g = PL.goals.find(x => x.id === r.dataset.gs); g.v = +r.value; psave(); const y = root.scrollTop; home(); root.scrollTop = y; });
  root.querySelectorAll('[data-ge]').forEach(b => b.onclick = () => { tap(); editGoal(b.dataset.ge); });
  root.querySelectorAll('[data-b]').forEach(r => { r.oninput = () => { r.nextElementSibling.textContent = r.value; }; r.onchange = () => { const now = new Date(), bk = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'); PL.bal = PL.bal || {}; const cur = (PL.bal[bk] || [...root.querySelectorAll('[data-b]')].map(x => +x.value)).slice(); cur[+r.dataset.b] = +r.value; PL.bal[bk] = cur; psave(); const y = root.scrollTop; home(); root.scrollTop = y; }; });
  root.querySelector('#jn').oninput = e => { L.j = e.target.value.trim(); psave(); };
  root.querySelector('#jSv').onclick = () => { tap(); L.j = root.querySelector('#jn').value.trim(); psave(); try { msg('บันทึกแล้ว นอนหลับฝันดีนะ'); } catch(e){} };
  root.querySelector('#qS').onclick = () => { tap(); PL.qs = (PL.qs || 0) + 1; psave(); const y = root.scrollTop; home(); root.scrollTop = y; };
  const gg = root.querySelector('#gg');
  if (gg) { const setV = e => { const r = (root.querySelector('#gg') || gg).getBoundingClientRect(), x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left, y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
      const cx = r.width / 2, cy = r.height * 96 / 112; let a = Math.atan2(cy - y, x - cx); if (a < 0) a = x < cx ? Math.PI : 0; const v = Math.round((1 - a / Math.PI) * 20) * 5; return Math.max(0, Math.min(100, v)); };
    let drag = false; const upd = v => { L.m = v; const w = root.querySelector('.pl-ggw'); w.innerHTML = gauge(v); };
    const fin = () => { if (!drag) return; drag = false; psave(); const y = root.scrollTop; home(); root.scrollTop = y; };
    const wr = root.querySelector('.pl-ggw'); wr.addEventListener('pointerdown', e => { drag = true; try { wr.setPointerCapture(e.pointerId); } catch(_){} upd(setV(e)); });
    root.querySelector('.pl-ggw').addEventListener('pointermove', e => { if (drag) { e.preventDefault(); upd(setV(e)); } });
    root.querySelector('.pl-ggw').addEventListener('pointerup', fin); root.querySelector('.pl-ggw').addEventListener('pointercancel', fin); }
}
function editGoal(id){
  const g = PL.goals.find(x => x.id === id); if (!g) return;
  const sh = document.createElement('div'); sh.className = 'pl-sheet';
  sh.innerHTML = `<div class="pl-sin"><h3>${E(g.t)}</h3>
    ${g.k === 'count' ? `<label>เป้าทั้งปี (${g.u || 'ครั้ง'})<input type="number" id="eT" min="1" value="${g.tg}"></label><label>ทำไปแล้ว<input type="number" id="eV" min="0" value="${g.v || 0}"></label>` :
      `<label>เป้า (บาท)<input type="number" id="eT" min="0" step="500" value="${g.tg}"></label><label>เก็บได้แล้ว (บาท)<input type="number" id="eV" min="0" value="${g.v || 0}"></label>${g.k === 'trip' ? `<label>ไปที่ไหน<input id="eP" maxlength="30" value="${E(g.place || '')}" placeholder="เช่น ญี่ปุ่น เชียงใหม่"></label><label>วันออกเดินทาง<input type="date" id="eD" value="${g.date || ''}"></label>` : ''}`}
    <div class="pl-srow"><button type="button" class="pl-btn g" id="eC">ยกเลิก</button><button type="button" class="pl-btn" id="eS">บันทึก</button></div></div>`;
  root.appendChild(sh);
  sh.querySelector('#eC').onclick = () => sh.remove(); sh.onclick = e => { if (e.target === sh) sh.remove(); };
  sh.querySelector('#eS').onclick = () => { g.tg = Math.max(1, +sh.querySelector('#eT').value || g.tg); g.v = Math.max(0, +sh.querySelector('#eV').value || 0); const p = sh.querySelector('#eP'), d = sh.querySelector('#eD'); if (p) g.place = p.value.trim(); if (d) g.date = d.value; psave(); sh.remove(); const y = root.scrollTop; home(); root.scrollTop = y; };
}
function settings(){
  const sh = document.createElement('div'); sh.className = 'pl-sheet';
  sh.innerHTML = `<div class="pl-sin"><h3>ตั้งค่า Planner</h3><div class="ob-th sm">${THEMES.map(t => `<button type="button" data-th="${t.id}" class="${(PL.theme || 'night') === t.id ? 'on' : ''}"><span style="background:linear-gradient(135deg,${t.sw[0]} 45%,${t.sw[1]} 46%,${t.sw[1]} 72%,${t.sw[2]} 73%)"></span><b>${t.n}</b></button>`).join('')}</div>
    <button type="button" class="pl-btn g" id="sG">แก้เป้าหมาย</button><button type="button" class="pl-btn g" id="sH">แก้นิสัยประจำวัน</button><button type="button" class="pl-btn" id="sX">เสร็จแล้ว</button></div>`;
  root.appendChild(sh);
  sh.querySelectorAll('[data-th]').forEach(b => b.onclick = () => { PL.theme = b.dataset.th; psave(); root.className = 'pl th-' + PL.theme; sh.querySelectorAll('[data-th]').forEach(x => x.classList.toggle('on', x === b)); });
  sh.querySelector('#sG').onclick = () => { sh.remove(); onboard(1); }; sh.querySelector('#sH').onclick = () => { sh.remove(); onboard(2); };
  sh.querySelector('#sX').onclick = () => { sh.remove(); home(); }; sh.onclick = e => { if (e.target === sh) { sh.remove(); home(); } };
}
function confetti(){ if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c = document.createElement('div'); c.className = 'pl-cf'; c.innerHTML = Array.from({length: 36}, (_, i) => `<i style="left:${Math.random() * 100}%;--d:${(1.4 + Math.random() * 1.4).toFixed(2)}s;--r:${Math.round(Math.random() * 720)}deg;background:${['#F5B8D2','#F3D38A','#8CC8F2','#9ED7B5','#C9B6F2'][i % 5]}"></i>`).join(''); document.body.appendChild(c); setTimeout(() => c.remove(), 3200); try { sfx('win'); } catch(e){} }

const css = document.createElement('style'); css.id = 'plCss';
css.textContent = `
html.pl-lock,html.pl-lock body{overflow:hidden}
.pl{position:fixed;inset:0;z-index:9000;overflow-y:auto;-webkit-overflow-scrolling:touch;font-family:var(--font,inherit);color:var(--pi);background:var(--pbg);transition:background .4s}
.pl.th-night{--pbg:radial-gradient(120% 60% at 80% 0%,#5A2E6E 0,transparent 60%),radial-gradient(90% 50% at 0% 40%,#3A2366 0,transparent 60%),#160F28;--pc:rgba(255,255,255,.07);--pb:rgba(255,255,255,.12);--pi:#F7EEFF;--pm:#C9B8DE;--pa:#F5B8D2;--pa2:#F3D38A;--pt:#2A1B45;--glow:0 8px 30px rgba(245,184,210,.15)}
.pl.th-gold{--pbg:radial-gradient(120% 60% at 80% 0%,#4A3A1E 0,transparent 60%),#17130D;--pc:rgba(255,240,210,.07);--pb:rgba(233,199,123,.22);--pi:#FFF6E2;--pm:#D9C8A4;--pa:#E9C77B;--pa2:#F6E7C1;--pt:#2A2214;--glow:0 8px 30px rgba(233,199,123,.14)}
.pl.th-rose{--pbg:linear-gradient(180deg,#FFE9F2,#FFF7FA 40%);--pc:#fff;--pb:#F6DCE7;--pi:#3A2A38;--pm:#8A7184;--pa:#E0558F;--pa2:#8CC8F2;--pt:#FFF0F6;--glow:0 6px 20px rgba(224,85,143,.10)}
.pl.th-sky{--pbg:linear-gradient(180deg,#E1EFFE,#F6FAFF 40%);--pc:#fff;--pb:#D6E6F7;--pi:#263445;--pm:#6B7C92;--pa:#4E8FD0;--pa2:#F49BBD;--pt:#EEF6FF;--glow:0 6px 20px rgba(78,143,208,.12)}
.pl.th-mint{--pbg:linear-gradient(180deg,#DDF5EA,#F6FCF9 40%);--pc:#fff;--pb:#D3ECE0;--pi:#22392F;--pm:#66807A;--pa:#2E9D79;--pa2:#F6C177;--pt:#EDF9F3;--glow:0 6px 20px rgba(46,157,121,.12)}
.pl-in{max-width:620px;margin:0 auto;padding:0 14px calc(40px + env(safe-area-inset-bottom,0px))}
.pl-lights{position:sticky;top:0;z-index:2;height:30px;margin:0 -14px;color:var(--pm);pointer-events:none}.pl-lights svg{width:100%;height:30px;display:block}
.pl-lights .bl{animation:plb 2.4s ease-in-out infinite}.pl-lights .b0{fill:#F5B8D2}.pl-lights .b1{fill:#F3D38A;animation-delay:.6s}.pl-lights .b2{fill:#8CC8F2;animation-delay:1.2s}.pl-lights .b3{fill:#9ED7B5;animation-delay:1.8s}
@keyframes plb{0%,100%{opacity:.45}50%{opacity:1;filter:drop-shadow(0 0 4px currentColor)}}
.pl-top{display:flex;align-items:center;gap:10px;padding:2px 0 6px}.pl-top b{flex:1;text-align:center;font-family:var(--head,inherit);font-size:15px;letter-spacing:.3px;color:var(--pm)}.pl-top span{width:40px}
.pl-ib{width:40px;height:40px;border-radius:14px;border:1px solid var(--pb);background:var(--pc);color:var(--pi);display:grid;place-items:center;cursor:pointer}
.pl-hd{padding:4px 2px 12px}.pl-hd small{color:var(--pm);font-size:13px}.pl-hd h1{margin:2px 0 0;font-family:var(--head,inherit);font-size:27px;line-height:1.25}
.pl-hl2{color:var(--pa2)}.pl-hl{display:inline-block;background:var(--pa);color:#fff;border-radius:12px;padding:0 10px;margin-top:4px}
.pl-card{background:var(--pc);border:1px solid var(--pb);border-radius:24px;padding:16px;margin:0 0 12px;box-shadow:var(--glow);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.pl-card h3{margin:2px 0 6px;font-family:var(--head,inherit);font-size:18px}
.pl-k{font-size:12px;font-weight:700;letter-spacing:.4px;color:var(--pa)}.pl-mut{color:var(--pm);font-size:12.5px;line-height:1.55;margin:4px 0 8px;display:block}
.pl-btn{width:100%;border:0;border-radius:16px;padding:14px;font:inherit;font-weight:700;font-size:16px;background:var(--pa);color:#fff;cursor:pointer;margin-top:8px}.pl-btn.g{background:var(--pt);color:var(--pi);border:1px solid var(--pb)}.pl-btn.sm{padding:10px;font-size:14px;width:auto;padding-inline:22px}
.pl.th-night .pl-btn:not(.g),.pl.th-gold .pl-btn:not(.g){color:#1E1430}
.pl-today{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,var(--pc),color-mix(in srgb,var(--pa) 22%,var(--pc)))}
.pltl{flex:1}.pltl small{color:var(--pm);font-size:12.5px}.pltl b{display:block;font-family:var(--head,inherit);font-size:30px;line-height:1.2;margin-bottom:6px}
.pl-pill{display:inline-block;font-size:12.5px;font-weight:700;border-radius:99px;padding:4px 11px;margin:0 6px 6px 0;background:var(--pt);border:1px solid var(--pb)}.pl-pill.off{color:var(--pa)}.pl-pill.g{background:color-mix(in srgb,var(--pa2) 30%,transparent);border-color:transparent}
.pltr{position:relative;width:96px;text-align:center}.pl-ring{width:96px;height:96px;transform:rotate(-90deg)}.pl-ring circle{fill:none;stroke-width:8;stroke-linecap:round}.pl-ring .rt{stroke:var(--pb)}.pl-ring .rv{stroke:var(--pa);transition:stroke-dasharray .6s}
.pltr b{position:absolute;left:0;right:0;top:30px;font-size:20px;font-family:var(--head,inherit)}.pltr small{position:absolute;left:0;right:0;top:54px;font-size:10.5px;color:var(--pm)}
.pl-ggw{touch-action:none;user-select:none;-webkit-user-select:none}.pl-gg{width:100%;max-width:300px;display:block;margin:4px auto 0;cursor:pointer}
.pl-gg path{fill:none;stroke-width:14;stroke-linecap:round}.pl-gg .gt{stroke:var(--pb)}.pl-gg .gv{stroke:var(--pa)}.pl-gg .gk{fill:var(--pa2);stroke:var(--pc);stroke-width:3}
.pl-gg .gn{font:700 26px var(--head,inherit);fill:var(--pi);text-anchor:middle}.pl-gg .gs{font-size:11px;fill:var(--pm);text-anchor:middle}
.pl-tip{margin:6px 0;font-size:13.5px;text-align:center;color:var(--pa)}
.pl-hist{display:grid;grid-template-columns:repeat(14,1fr);gap:4px;margin-top:8px}.pl-hist i{height:22px;border-radius:6px;background:color-mix(in srgb,var(--pa) calc(var(--v) * 100%),var(--pt));border:1px solid var(--pb)}.pl-hist i.e{opacity:.45}
.pl-water{display:flex;align-items:center;gap:8px;padding:8px 0 12px;border-bottom:1px dashed var(--pb);margin-bottom:10px}.pl-water>span{display:flex;align-items:center;gap:6px;font-weight:700;font-size:14px;white-space:nowrap}
.pl-water div{flex:1;display:grid;grid-template-columns:repeat(8,1fr);gap:4px}.pl-water button{height:30px;border-radius:7px 7px 10px 10px;border:1.5px solid var(--pb);background:var(--pt);cursor:pointer;padding:0}.pl-water button.on{background:linear-gradient(180deg,#BFE3FA,#6FB6EC);border-color:#6FB6EC}.pl-water b{font-size:13px}
.pl-hb{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pl-hb button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;border:1.5px solid var(--pb);background:var(--pt);color:var(--pi);border-radius:18px;padding:11px;font:inherit;cursor:pointer;transition:transform .15s}
.pl-hb button:active{transform:scale(.97)}.pl-hb .plhc{width:32px;height:32px;border-radius:11px;display:grid;place-items:center;background:var(--pc);color:var(--pa)}.pl-hb b{font-size:14px;line-height:1.35}.pl-hb small{font-size:11.5px;color:var(--pa)}
.pl-hb button.on{background:color-mix(in srgb,var(--pa) 18%,var(--pt));border-color:var(--pa)}.pl-hb button.on .plhc{background:var(--pa);color:#fff}
.pl-off{display:grid;gap:8px}.pl-off>div{display:flex;gap:10px;align-items:center}.plod{width:50px;height:52px;flex:none;border-radius:14px;background:var(--pt);border:1px solid var(--pb);display:grid;place-content:center;text-align:center}.plod b{font-size:19px;line-height:1;font-family:var(--head,inherit)}.plod small{font-size:11px;color:var(--pm)}
.plot{flex:1;min-width:0}.plot small{display:block;font-size:11.5px;color:var(--pm)}.plot input,.pl textarea,.pl-sin input,.ob-own input{width:100%;box-sizing:border-box;border:1px solid var(--pb);background:var(--pt);color:var(--pi);border-radius:12px;padding:9px 11px;font:inherit;font-size:15px;outline:none}
.plot input:focus,.pl textarea:focus{border-color:var(--pa)}.pl textarea{resize:vertical;line-height:1.55}
.pl-goal{padding:12px 0;border-bottom:1px solid var(--pb)}.pl-goal:last-child{border-bottom:0}.plgh{display:flex;align-items:center;gap:10px}.plgi{width:38px;height:38px;flex:none;border-radius:13px;display:grid;place-items:center;background:var(--pt);color:var(--pa);border:1px solid var(--pb)}
.plgt{flex:1;min-width:0}.plgt b{display:block;font-size:15px}.plgt small{color:var(--pm);font-size:12.5px}.plgh em{font-style:normal;font-weight:700;font-family:var(--head,inherit);color:var(--pa)}
.plgb{height:9px;border-radius:9px;background:var(--pt);margin:9px 0 8px;overflow:hidden;border:1px solid var(--pb)}.plgb i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,var(--pa),var(--pa2));transition:width .6s}
.pl-goal.done .plgi{background:var(--pa);color:#fff}
.plq{display:flex;gap:6px;flex-wrap:wrap}.plq button{border:1px solid var(--pb);background:var(--pt);color:var(--pi);border-radius:99px;padding:6px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.plq button.on{background:var(--pa);color:#fff;border-color:var(--pa)}
.pl-sl{width:100%;accent-color:var(--pa)}
.pl-wk{display:grid;grid-template-columns:repeat(13,1fr);gap:4px;margin:6px 0}.pl-wk i{aspect-ratio:1;border-radius:5px;background:color-mix(in srgb,var(--pa) calc(var(--v) * 100%),var(--pt));border:1px solid var(--pb)}.pl-wk i.f{opacity:.35}.pl-wk i.c{outline:2px solid var(--pa2);outline-offset:1px}
.pl-rd{width:100%;max-width:330px;display:block;margin:0 auto}.pl-rd .rg{fill:none;stroke:var(--pb)}.pl-rd .rl{font-size:10.5px;fill:var(--pm);text-anchor:middle}.pl-rd .rc{fill:color-mix(in srgb,var(--pa) 35%,transparent);stroke:var(--pa);stroke-width:2}.pl-rd .rp{fill:none;stroke:var(--pa2);stroke-width:1.6;stroke-dasharray:4 3}.pl-rd .rdot{fill:var(--pa)}
.pl-bal{display:grid;gap:4px;margin-top:6px}.pl-bal label{display:grid;grid-template-columns:86px 1fr 22px;align-items:center;gap:8px;font-size:13px}.pl-bal b{text-align:right}
.pl-jl{margin-top:12px;display:grid;gap:8px}.pl-jl div{border-left:3px solid var(--pa);padding:2px 0 2px 10px}.pl-jl small{color:var(--pm);font-size:11.5px}.pl-jl p{margin:2px 0 0;font-size:14px}
.pl-q{text-align:center;background:linear-gradient(135deg,color-mix(in srgb,var(--pa) 25%,var(--pc)),color-mix(in srgb,var(--pa2) 22%,var(--pc)))}.pl-q p{font-family:var(--head,inherit);font-size:18px;line-height:1.5;margin:4px 0 10px}
.pl-ib2{border:1px solid var(--pb);background:var(--pc);color:var(--pi);border-radius:99px;padding:6px 14px;font:inherit;font-size:13px;display:inline-flex;align-items:center;gap:6px;cursor:pointer}
.pl-foot{text-align:center;color:var(--pm);font-size:12px;line-height:1.6;margin:16px 0}
.ob-dots{display:flex;justify-content:center;gap:6px;margin:0 0 12px}.ob-dots i{width:8px;height:8px;border-radius:9px;background:var(--pb);transition:width .3s}.ob-dots i.on{width:26px;background:var(--pa)}.ob-dots i.ok{background:var(--pa2)}
.ob-hero{text-align:center;padding:4px 6px 16px}.ob-hero small{color:var(--pa2);font-weight:700;letter-spacing:1px}.ob-hero h1{font-family:var(--head,inherit);font-size:28px;line-height:1.45;margin:6px 0}.ob-hero p{color:var(--pm);font-size:14.5px;line-height:1.6;max-width:420px;margin:0 auto}
.ob-m svg{filter:drop-shadow(0 8px 20px rgba(245,184,210,.35))}
.ob-th{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:6px 0}.ob-th button{border:2px solid transparent;background:none;color:var(--pi);padding:0;font:inherit;cursor:pointer;text-align:center}
.ob-th span{display:block;aspect-ratio:1;border-radius:16px;border:1px solid var(--pb);box-shadow:inset 0 0 0 3px rgba(255,255,255,.15)}.ob-th b{display:block;font-size:11px;margin-top:5px;line-height:1.3}.ob-th button.on span{outline:3px solid var(--pa);outline-offset:2px}
.ob-ch{display:grid;gap:8px;margin:8px 0}.ob-ch.sm{grid-template-columns:1fr 1fr}.ob-ch button{display:flex;align-items:center;gap:10px;text-align:left;border:1.5px solid var(--pb);background:var(--pt);color:var(--pi);border-radius:16px;padding:10px 12px;font:inherit;cursor:pointer}
.ob-ch button svg{flex:none;color:var(--pa)}.ob-ch b{display:block;font-size:14.5px}.ob-ch small{display:block;font-size:12px;color:var(--pm)}.ob-ch button.on{border-color:var(--pa);background:color-mix(in srgb,var(--pa) 20%,var(--pt))}
.ob-own{display:flex;gap:6px;margin-top:4px}.ob-own button{border:0;border-radius:12px;padding:0 16px;background:var(--pa);color:#fff;font:inherit;font-weight:700;cursor:pointer}
.ob-tag{display:inline-flex;align-items:center;gap:4px;background:var(--pt);border:1px solid var(--pa);border-radius:99px;padding:4px 6px 4px 12px;font-size:13px;margin:8px 6px 0 0}.ob-tag button{border:0;background:none;color:var(--pi);display:grid;place-items:center;cursor:pointer}
.ob-nav{position:sticky;bottom:0;padding:10px 0 calc(10px + env(safe-area-inset-bottom,0px));background:linear-gradient(180deg,transparent,var(--pt) 40%)}
.pl-sheet{position:fixed;inset:0;z-index:9100;background:rgba(10,6,20,.5);display:flex;align-items:flex-end;justify-content:center}
.pl-sin{width:min(560px,100%);background:var(--pt);color:var(--pi);border-radius:24px 24px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));display:grid;gap:10px;border:1px solid var(--pb)}.pl-sin h3{margin:0;font-family:var(--head,inherit)}.pl-sin label{display:grid;gap:4px;font-size:13px;color:var(--pm)}
.pl-srow{display:flex;gap:8px}.pl-srow .pl-btn{margin:0}.ob-th.sm{grid-template-columns:repeat(5,1fr)}
#plToast{position:fixed;left:50%;bottom:calc(30px + env(safe-area-inset-bottom,0px));transform:translate(-50%,20px);z-index:9300;background:#2B1A4A;color:#fff;border-radius:14px;padding:10px 16px;font-size:14px;opacity:0;pointer-events:none;transition:.25s;max-width:86vw;text-align:center}#plToast.on{opacity:1;transform:translate(-50%,0)}
.pl-cf{position:fixed;inset:0;pointer-events:none;z-index:9200;overflow:hidden}.pl-cf i{position:absolute;top:-12px;width:8px;height:12px;border-radius:2px;animation:plcf var(--d) ease-in forwards}
@keyframes plcf{to{transform:translateY(105vh) rotate(var(--r))}}
@media (prefers-reduced-motion: reduce){.pl-lights .bl{animation:none;opacity:.8}}
`;
document.head.appendChild(css);
window.openPlanner = open;
window.plannerHas = () => !!PL.done;
})();
