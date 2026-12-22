/* ครูชมพู: ผู้ช่วยประจำห้องเรียนอังกฤษ ทักทาย ให้กำลังใจทุกข้อ และจำจุดอ่อนของแต่ละคน (เก็บในเครื่องอย่างเดียว) */
(function(){
function chomp(mood, size){ const acc = 0, bare = 1;
  const K = '#3B2F3A', st = 'stroke="' + K + '" stroke-width="3" fill="none" stroke-linecap="round"';
  const dot = '<circle cx="31" cy="37" r="3.6" fill="' + K + '"/><circle cx="49" cy="37" r="3.6" fill="' + K + '"/><circle cx="32.2" cy="35.8" r="1.2" fill="#fff"/><circle cx="50.2" cy="35.8" r="1.2" fill="#fff"/>';
  const smile = '<path d="M35 44q5 5 10 0" ' + st.replace('3"', '2.8"') + '/>';
  const heart = (x, y, c) => `<path d="M${x} ${y + 2}c-2-4-8-2-6 2l6 6 6-6c2-4-4-6-6-2z" fill="${c}"/>`;
  const E = {
    sleep: '<path d="M27 37q4 3 8 0M45 37q4 3 8 0" ' + st + '/>',
    happy: '<path d="M27 38q4-5 8 0M45 38q4-5 8 0" ' + st + '/>',
    wink: '<path d="M27 38q4-5 8 0" ' + st + '/><circle cx="49" cy="37" r="3.6" fill="' + K + '"/><circle cx="50.2" cy="35.8" r="1.2" fill="#fff"/>',
    love: heart(31, 33, '#F06CA2') + heart(49, 33, '#F06CA2'),
    cry: '<path d="M27 36q4 3 8 0M45 36q4 3 8 0" ' + st + '/><path d="M28 40q-2 5 0 7q2-2 0-7zM52 40q-2 5 0 7q2-2 0-7z" fill="#8CC8F2"/>',
    cool: '<path d="M22 33h36v3q-1 7-8 7h-4q-5 0-6-6h-0q-1 6-6 6h-4q-7 0-8-7z" fill="' + K + '"/><path d="M27 35l4 0" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    wow: '<circle cx="31" cy="36" r="4.6" fill="' + K + '"/><circle cx="49" cy="36" r="4.6" fill="' + K + '"/><circle cx="32.6" cy="34.4" r="1.6" fill="#fff"/><circle cx="50.6" cy="34.4" r="1.6" fill="#fff"/>',
    tired: '<path d="M27 37h8M45 37h8" ' + st + '/>',
    proud: '<path d="M27 38q4-5 8 0M45 38q4-5 8 0" ' + st + '/>'
  };
  const M = {
    alert: '<ellipse cx="40" cy="46" rx="3" ry="3.4" fill="' + K + '"/>',
    sleep: '<path d="M37 46h6" stroke="' + K + '" stroke-width="2.6" stroke-linecap="round"/>',
    cry: '<path d="M35 48q5-5 10 0" ' + st.replace('3"', '2.8"') + '/>',
    wow: '<ellipse cx="40" cy="47" rx="3.6" ry="4.4" fill="' + K + '"/>',
    tired: '<path d="M35 47q2.5-2 5 0t5 0" ' + st.replace('3"', '2.6"') + '/>',
    love: '<path d="M34 43q6 8 12 0z" fill="' + K + '"/><path d="M37 46q3 2 6 0" fill="#F48FB8"/>',
    proud: '<path d="M34 43q6 8 12 0z" fill="' + K + '"/>',
    wink: '<path d="M35 44q5 5 10 0" ' + st.replace('3"', '2.8"') + '/><path d="M41 47q2 4 4 1" fill="#F48FB8"/>'
  };
  const X = {
    hi: '<path d="M70 18q6 2 6 9" stroke="#F06CA2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M73 12q10 4 9 16" stroke="#F06CA2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>',
    happy: '<path d="M68 12l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFD877"/>',
    sleep: '<path class="a-z" d="M63 13h7l-7 8h7M72 5h5l-5 6h5" stroke="#B9A7F0" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    alert: '<path d="M70 10v10M70 25v1" stroke="#F0A23C" stroke-width="3.4" stroke-linecap="round"/>',
    love: heart(70, 10, '#F06CA2') + heart(12, 18, '#FFB6CF'),
    wink: '<path d="M68 12l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFD877"/>',
    wow: '<path d="M64 10l4 6M72 8l-1 7M78 14l-6 4" stroke="#FFB000" stroke-width="2.6" stroke-linecap="round"/>',
    tired: '<path d="M64 22q4 5 0 9q-4-4 0-9z" fill="#8CC8F2"/>',
    cry: '',
    cool: '<path d="M66 12l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#8CC8F2"/>',
    proud: '<path d="M10 20l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#FFD877"/><path d="M68 12l2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#FFD877"/>'
  };
  const eyes = E[mood] || dot, mouth = M[mood] || smile, extra = mood in X ? X[mood] : X.alert;
  const blush = mood === 'cool' ? '' : '<circle cx="24" cy="46" r="3.6" fill="#F77F95"/><circle cx="56" cy="46" r="3.6" fill="#F77F95"/>';
  
  const svgOut = `<svg class="mascot-bob" viewBox="${acc ? '0 -12 84 96' : '0 0 84 84'}" width="${size}" height="${size}" aria-hidden="true">
   <ellipse cx="40" cy="79" rx="31" ry="4.6" fill="#E9D3BC"/><ellipse cx="40" cy="78" rx="31" ry="3.8" fill="#F6E6D3"/>
   <rect x="23" y="64" width="12" height="14" rx="6" fill="#EC8DB0"/><rect x="45" y="64" width="12" height="14" rx="6" fill="#EC8DB0"/>
   <ellipse cx="8.5" cy="50" rx="5" ry="7.5" fill="#F29BBD"/><ellipse cx="71.5" cy="52" rx="5" ry="7.5" fill="#F29BBD"/>
   <rect x="20" y="6.5" width="10" height="7" rx="3.5" fill="#7FCFA6"/><rect x="50" y="6.5" width="10" height="7" rx="3.5" fill="#7FCFA6"/>
   <rect x="10" y="11" width="60" height="59" rx="15" fill="#F49BBD"/>
   <path d="M10 54h60v1q0 15-15 15H25q-15 0-15-15z" fill="#E683A8" opacity=".55"/>
   <ellipse cx="24" cy="16" rx="9" ry="2.6" fill="#fff" opacity=".5"/>
   <rect x="16" y="15" width="48" height="8.5" rx="4.2" fill="#E8508A"/>
   <rect x="20" y="16.2" width="12" height="6.2" rx="3.1" fill="#fff"/><text x="26" y="21.1" font-size="5" font-weight="800" text-anchor="middle" fill="#E8508A" font-family="Arial,sans-serif">PK</text>
   <rect x="17" y="25" width="46" height="31" rx="9" fill="#7CC6F2"/><rect x="17" y="25" width="46" height="6" rx="3" fill="#fff" opacity=".18"/>
   <g class="m-eyes">${eyes}</g>${blush}${mouth}
   <circle cx="21" cy="62" r="3.4" fill="#FFE98A"/><circle cx="21" cy="62" r="1.5" fill="#FFFBE0"/><circle cx="59" cy="62" r="3.4" fill="#FFE98A"/><circle cx="59" cy="62" r="1.5" fill="#FFFBE0"/>${extra}</svg>`;
  return svgOut;
}
const CK = 'dutyEngCoach';
const C = (() => { try { return Object.assign({sk:{}, miss:{}, onb:0, run:0}, JSON.parse(localStorage.getItem(CK) || '{}')); } catch(e){ return {sk:{}, miss:{}, onb:0, run:0}; } })();
if (C.micv !== 2) { delete C.mic; C.micv = 2; }
const csave = () => { try { localStorage.setItem(CK, JSON.stringify(C)); } catch(e){} };
const pick = a => a[Math.floor(Math.random() * a.length)];
const SKN = {v:'คำศัพท์', l:'ฟัง', s:'พูด', r:'อ่าน', w:'เขียน', c:'สนทนา'};
const L_ASK = ['ฟังดีๆ นะ ค่อยๆ คิด', 'ไม่ต้องรีบ ผิดได้ไม่เป็นไร', 'ข้อนี้ทำได้แน่ ลองเลย', 'ฟังซ้ำได้ ไม่มีใครนับ', 'สู้ๆ อีกนิดเดียว'];
const L_OK = ['เก่งมาก!', 'ถูกต้อง เยี่ยมไปเลย', 'ใช่เลย จำได้แม่นมาก', 'สุดยอด ไปต่อกัน', 'แบบนี้แหละ เก่งขึ้นทุกวัน'];
const L_NO = ['ไม่เป็นไรนะ ครั้งหน้าได้แน่', 'ผิดเป็นครู จำคำนี้ไว้นะ', 'เกือบแล้ว ครูชมพูจะเอามาให้ฝึกอีกที', 'ไม่เป็นไร คนเก่งก็ผิดได้'];
function skillNow(){ const t = ((document.querySelector('.bar0 .ttl') || {}).textContent || '');
  if (/ฟัง/.test(t)) return 'l'; if (/พูด|ออกเสียง|เงา|ประกาศ|สำเนียง/.test(t)) return 's'; if (/เขียน|เรียง|สะกด|เติม/.test(t)) return 'w';
  if (/อ่าน/.test(t)) return 'r'; if (/สนทนา|บทบาท|คุย/.test(t)) return 'c'; return 'v'; }
function findTh(x){ for (const u of (window.ENG || [])) { const v = u.v.find(v => v[0] === x); if (v) return {th: v[1], v}; const p = u.p.find(p => p[0] === x); if (p) return {th: p[1], p, u}; } return null; }
function note(ok, ans, k0){
  const k = k0 || skillNow(), s = C.sk[k] = C.sk[k] || [0, 0]; s[1]++; if (ok) s[0]++;
  if (s[1] > 200) { s[0] = Math.round(s[0] / 2); s[1] = Math.round(s[1] / 2); }
  if (ans && ans.length < 90 && /[a-z]/i.test(ans)) { const m = C.miss[ans];
    if (!ok) { const f = findTh(ans); C.miss[ans] = {n: (m ? m.n : 0) + 1, k, t: Date.now(), th: f ? f.th : ''}; }
    else if (m) { m.n--; if (m.n <= 0) delete C.miss[ans]; } }
  const ks = Object.keys(C.miss); if (ks.length > 80) ks.sort((a, b) => C.miss[a].t - C.miss[b].t).slice(0, ks.length - 80).forEach(x => delete C.miss[x]);
  C.run = ok ? C.run + 1 : 0; csave();
}
/* ---------- ครูชมพูมุมจอ ---------- */
let dock = null, dockT = 0;
function talk(mood, msg, tone){
  if (!dock) { dock = document.createElement('div'); dock.className = 'cdock'; document.body.appendChild(dock); }
  dock.innerHTML = `<div class="cbub ${tone || ''}">${msg}</div>${chomp(mood, 66)}`;
  dock.classList.remove('pop'); void dock.offsetWidth; dock.classList.add('pop', 'on');
}
function hideDock(){ if (dock) dock.classList.remove('on'); }
/* ---------- ดูการเปลี่ยนแปลงในหน้า ---------- */
let lastQ = '';
function scan(){
  const app = document.getElementById('app'); if (!app) return;
  const fbs = app.querySelectorAll('.fb');
  fbs.forEach(fb => { if (fb.dataset.cd || !fb.innerHTML.trim()) return;
    const h = fb.innerHTML, ok = h.includes('var(--ok)'), no = h.includes('var(--bad)'); if (!ok && !no) return;
    fb.dataset.cd = 1; fb.classList.add(ok ? 'c-ok' : 'c-no');
    const bs = fb.querySelectorAll('b'), ans = bs[1] ? bs[1].textContent.trim() : '';
    note(ok, ans);
    if (!ok) { const inp = app.querySelector('#in'); if (inp && inp.value && ans) { const ex = explainTyped(inp.value, ans); if (ex.length) fb.insertAdjacentHTML('beforeend', tipsHtml(ex)); } }
    if (ok) talk(C.run >= 3 && C.run % 3 === 0 ? 'proud' : 'happy', C.run >= 3 && C.run % 3 === 0 ? `ถูกติดกัน ${C.run} ข้อแล้ว!` : pick(L_OK), 'ok');
    else talk('love', pick(L_NO), 'no');
  });
  const res = app.querySelector('.res .sc');
  if (res && !res.dataset.cd) { res.dataset.cd = 1; const m = res.textContent.match(/(\d+)\s*\/\s*(\d+)/); const pc = m ? +m[1] / +m[2] : 1;
    talk(pc >= .8 ? 'proud' : pc >= .6 ? 'happy' : 'love', pc >= .8 ? 'ทำได้ดีมาก ภูมิใจในตัวเธอนะ' : pc >= .6 ? 'ดีแล้ว ฝึกอีกรอบจะคล่องเลย' : 'ไม่เป็นไร ข้อที่พลาดครูชมพูจดไว้ให้แล้ว', pc >= .6 ? 'ok' : 'no');
    return; }
  const pg = app.querySelector('.prog');
  if (pg) { const key = ((app.querySelector('.bar0') || {}).textContent || '') + '|' + ((app.querySelector('.box') || {}).textContent || '').slice(0, 40);
    if (key !== lastQ && !app.querySelector('.fb.c-ok,.fb.c-no')) { lastQ = key; talk(pick(['hi', 'wink', 'happy']), pick(L_ASK)); } return; }
  if (!res) { lastQ = ''; hideDock(); }
}
/* ---------- หน้าแรก: ทักทาย และจุดแข็งจุดอ่อน ---------- */
function weakItems(){ return Object.entries(C.miss).sort((a, b) => b[1].n - a[1].n || b[1].t - a[1].t); }
function weakHtml(){
  const rows = Object.keys(SKN).map(k => { const s = C.sk[k] || [0, 0]; return {k, n: SKN[k], tot: s[1], pc: s[1] ? Math.round(s[0] / s[1] * 100) : null}; });
  const has = rows.filter(r => r.tot >= 5), best = has.slice().sort((a, b) => b.pc - a.pc)[0], worst = has.slice().sort((a, b) => a.pc - b.pc)[0];
  const W = weakItems();
  return `<div class="cweak"><div class="cwh"><h3>จุดแข็ง <span class="hl">จุดอ่อน</span> ของฉัน</h3><small>ครูชมพูจดจากทุกข้อที่ตอบ</small></div>
    ${has.length ? `<p class="cwt">${best && worst && best !== worst ? `เก่งสุดคือ<b>${best.n}</b> ${best.pc}% ส่วน<b>${worst.n}</b>ยังพลาดบ่อยกว่าทักษะอื่น ลองฝึกเพิ่มนะ` : 'ตอบมาสม่ำเสมอดีมาก ทำต่อไปเรื่อยๆ'}</p>` : '<p class="cwt">ตอบให้ครบสัก 5 ข้อในแต่ละทักษะ ครูชมพูจะบอกได้ว่าเธอเก่งตรงไหน</p>'}
    <div class="cbars">${rows.map(r => `<div><span>${r.n}</span><i><s style="width:${r.pc == null ? 0 : r.pc}%;background:${r.pc == null ? '#ddd' : r.pc >= 80 ? 'var(--ok)' : r.pc >= 60 ? 'var(--blue)' : '#F0A23C'}"></s></i><b>${r.tot >= 5 ? r.pc + '%' : r.tot ? r.tot + ' ข้อ' : '-'}</b></div>`).join('')}</div>
    ${W.length ? `<small class="cwl">คำและประโยคที่พลาดบ่อย</small><div class="cmiss">${W.slice(0, 8).map(([t, m]) => `<button type="button" data-cs="${esc(t)}"><b>${esc(t)}</b>${m.th ? `<small>${esc(m.th)}</small>` : ''}${m.n > 1 ? `<em>${m.n}</em>` : ''}</button>`).join('')}</div>
      <button type="button" class="big b" id="cwk">ฝึกจุดอ่อน ${Math.min(W.length, 8)} ข้อ</button>` : ''}</div>`;
}
function weakRun(){
  const W = weakItems().slice(0, 8), items = [];
  W.forEach(([t]) => { const f = findTh(t); if (!f) return; if (f.v) items.push({t:'dict', a:f.v}); else if (f.p && f.u && f.u.p.length >= 3) items.push({t:'mean', a:f.p, pool:f.u.p}); });
  if (!items.length) { talk('wow', 'ข้อที่พลาดเป็นแบบฝึกพูด ลองฝึกจากแผนวันนี้แทนนะ'); return; }
  runSet('l', shuf(items), sc => { practiced(); save();
    document.getElementById('app').innerHTML = `<div class="res"><div class="sc">${sc}/${items.length}</div><p>${sc === items.length ? 'เก็บจุดอ่อนได้ครบเลย เก่งมาก' : 'ข้อที่ยังพลาด ครูชมพูจะเก็บไว้ให้ฝึกรอบหน้า'}</p><button type="button" class="big" id="ag">ฝึกอีกรอบ</button><button type="button" class="big g" id="bk">กลับหน้าแรก</button></div>`;
    document.getElementById('ag').onclick = weakRun; document.getElementById('bk').onclick = home; });
}

/* ---------- พูดเองจากสถานการณ์: เห็นแต่ภาษาไทย คิดแล้วพูดออกมาเอง ทวนตามรอบความจำ ---------- */
const SGAP = [0, 1, 3, 7, 16, 35];
function spPool(){ const seen = new Set(), out = [];
  pool().forEach(u => { u.p.forEach(p => { if (p[0] && p[1] && !seen.has(p[0])) { seen.add(p[0]); out.push([p[0], p[1]]); } });
    u.d.filter(d => d[0] === 'T').forEach(d => { if (d[1] && d[2] && !seen.has(d[1])) { seen.add(d[1]); out.push([d[1], d[2]]); } }); });
  return out.filter(x => x[0].split(' ').length >= 2 && x[0].split(' ').length <= 14); }
let SPALL = null; /* ประโยคที่เคยฝึกทุกแหล่ง ทั้งฉาก บทเรียน และบทสนทนา ต้องกลับมาทวนได้ */
const spAll = () => { if (!SPALL) { SPALL = {}; (window.ENG || []).forEach(u => { u.d.forEach(d => { if (d[1] && d[2]) SPALL[d[1]] = d[2]; }); u.p.forEach(p => { if (p[0] && p[1]) SPALL[p[0]] = p[1]; }); }); (window.ENG_SCENES || []).forEach(S => S.s.forEach(s => SPALL[s[0]] = s[1])); } return SPALL; };
function spDue(){ C.sp = C.sp || {}; const d = dayNo(), A = spAll(); return Object.keys(C.sp).filter(k => A[k] && C.sp[k].due <= d).sort((a, b) => C.sp[a].b - C.sp[b].b).map(k => [k, A[k]]); }
function spSet(){ C.sp = C.sp || {}; const due = shuf(spDue()), fresh = shuf(spPool().filter(x => !C.sp[x[0]])); return due.concat(fresh).slice(0, 5); }
const spGot = () => Object.values(C.sp || {}).filter(x => x.b >= 3).length;
function spMark(en, ok){ C.sp = C.sp || {}; const it = C.sp[en] || {b: 0, due: 0}; it.b = ok ? Math.min(SGAP.length - 1, it.b + 1) : 0; it.due = dayNo() + (ok ? SGAP[it.b] : 1); C.sp[en] = it; csave(); }
function hintOf(en, lv){ const w = en.split(' ');
  if (lv === 1) return w.map((x, j) => j < 2 ? x : x.replace(/[A-Za-z]/g, '_')).join(' ');
  if (lv === 2) return shuf(w.map(x => x.replace(/[.,!?]$/, ''))).join(' / ');
  return en; }
function speakIt(){
  const L = spSet(); let k = 0, sc = 0;
  if (!L.length) { talk('wow', 'ยังไม่มีประโยคให้ฝึก ลองเรียนบทแรกก่อนนะ'); return; }
  const intro = () => { stopSay(); document.getElementById('app').innerHTML = `<div class="bar0"><button type="button" class="back" id="bk">ออก</button><span class="ttl">พูดเองจากสถานการณ์</span></div>
    <div class="box" style="text-align:left"><div class="spi">${chomp('hi', 84)}<div><h2 style="margin:0 0 6px;font-size:20px">ฝึก<span class="hl">พูดเอง</span> ไม่ใช่อ่านตาม</h2><p class="sub">ครูชมพูจะบอกเป็นภาษาไทยว่าอยากสื่ออะไร เธอคิดแล้วพูดเป็นภาษาอังกฤษออกมาเลย ไม่ต้องเป๊ะทุกคำ คิดไม่ออกกดขอคำใบ้ได้ 3 ขั้น</p></div></div>
    <p class="sub">ประโยคที่พูดได้แล้วจะกลับมาถามอีกใน 1, 3, 7, 16 วัน จนจำติดปาก ตอนนี้พูดได้เองแล้ว <b>${spGot()}</b> ประโยค</p>
    <button type="button" class="big" id="go">เริ่มวันนี้ ${L.length} ประโยค</button></div>`;
    document.getElementById('bk').onclick = home; document.getElementById('go').onclick = step; };
  const step = () => {
    if (k >= L.length) { const first = sc >= 3 && finish('spk.' + today()); practiced(); save();
      document.getElementById('app').innerHTML = `<div class="res"><div class="sc">${sc}/${L.length}</div><p>${sc === L.length ? 'พูดเองได้ครบทุกประโยค แบบนี้ใช้หน้างานได้จริงแล้ว' : 'ประโยคที่ยังพูดไม่ได้ พรุ่งนี้ครูชมพูจะถามใหม่'}</p>${first ? '<p style="color:var(--ok);font-weight:700">ได้ 10 เหรียญเกมการ์ด</p>' : ''}<p class="sub">พูดได้เองแล้วทั้งหมด ${spGot()} ประโยค</p>
        <button type="button" class="big" id="ag">ฝึกอีกชุด</button><button type="button" class="big g" id="bk">กลับหน้าแรก</button></div>`;
      document.getElementById('ag').onclick = speakIt; document.getElementById('bk').onclick = home; return; }
    const [en, th] = L[k]; let hl = 0, done = false;
    document.getElementById('app').innerHTML = frame(null, 'พูดเองจากสถานการณ์', k + 1, L.length) + `<div class="box">
      <p class="sub">ถ้าจะสื่อว่า</p><div class="spth">${esc(th)}</div><p class="sub">พูดเป็นภาษาอังกฤษยังไง</p>
      <div class="sph" id="hn"></div>
      <button type="button" class="mic" id="mic" aria-label="กดแล้วพูด">${IC.mic}</button><div class="sub" id="st">${SR ? 'กดไมค์แล้วพูดได้เลย' : 'กดไมค์ อัดเสียงตัวเองพูด แล้วฟังเทียบกับเฉลย'}</div>
      <div class="row"><button type="button" class="pill g" id="ht">ขอคำใบ้</button><button type="button" class="pill g" id="gv">ยอมแพ้ ดูเฉลย</button></div>
      <div class="fb" id="fb"></div></div>`;
    document.getElementById('bk').onclick = home;
    const fin = (ok, extra) => { if (done) return; done = true; if (ok) sc++; spMark(en, ok); 
      document.getElementById('fb').innerHTML = `${ok ? '<b style="color:var(--ok)">พูดได้แล้ว</b>' : '<b style="color:var(--bad)">ยังไม่ครบ</b>'}<br><b>${esc(en)}</b>${extra || ''}<div class="row" style="margin-top:8px"><button type="button" class="pill" id="pl">${IC.play}ฟังเฉลย</button><button type="button" class="pill b" id="ps">${IC.play}ช้าๆ</button></div><small style="color:var(--ink2)">ฟังเฉลยแล้วพูดตามอีก 2 รอบ จะจำได้เร็วขึ้นมาก</small>`;
      document.getElementById('pl').onclick = () => say(en); document.getElementById('ps').onclick = () => say(en, {slow:1}); say(en); meet(en); save();
      ['ht', 'gv'].forEach(id => { const b = document.getElementById(id); if (b) b.remove(); });
      const n = document.createElement('button'); n.type = 'button'; n.className = 'big'; n.textContent = k + 1 >= L.length ? 'ดูผล' : 'ประโยคต่อไป'; n.style.marginTop = '12px'; n.onclick = () => { k++; step(); }; document.querySelector('.box').appendChild(n); };
    document.getElementById('ht').onclick = () => { hl++; document.getElementById('hn').innerHTML = `<small>คำใบ้ขั้น ${hl}</small><div>${esc(hintOf(en, hl))}</div>`; if (hl >= 3) { document.getElementById('ht').remove(); } };
    document.getElementById('gv').onclick = () => fin(false);
    let tries = 0; const mh = document.getElementById('mic'); const box = document.createElement('div'); mh.replaceWith(box); const stOld = document.getElementById('st'); if (stOld) stOld.remove();
    const run = () => micCheck(box, [en], .8, r => { if (done) return; tries++;
      const extra = (r.m ? `<div class="spw">${en.split(' ').map((w, j) => `<span class="${r.m[j] ? 'w ok' : 'w no'}">${esc(w)}</span>`).join(' ')}</div><small style="color:var(--ink2)">แอปได้ยินว่า "${esc(r.heard)}" ตรง ${Math.round(r.s * 100)}%${hl >= 3 ? ' ใช้คำใบ้ครบ 3 ขั้น' : ''}</small>` : '') + tipsHtml(r.tips || []);
      if (r.self) return fin(r.ok && hl < 3, extra);
      if (r.ok && hl < 3) return fin(true, extra);
      if (tries >= 2) return fin(false, extra);
      box.insertAdjacentHTML('afterend', `<div class="cex"><b>เกือบแล้ว ลองอีกครั้ง หรือขอคำใบ้</b><div>แอปได้ยินว่า "${esc(r.heard || '')}"</div>${(r.tips || []).map(t => `<div>${esc(t)}</div>`).join('')}</div>`); run(); });
    run();
  };
  intro();
}
function spCard(){ const due = spDue().length;
  return `<button type="button" class="spcard" id="spk">${chomp(due ? 'wink' : 'happy', 62)}<span><small>ฝึกให้พูดได้จริง</small><b>พูดเอง<span class="hl">วันละ 5 ประโยค</span></b><em>${due ? `ถึงรอบทวน ${due} ประโยค` : 'เห็นแต่ภาษาไทย แล้วพูดเป็นอังกฤษเอง'} พูดได้แล้ว ${spGot()} ประโยค</em></span></button>`; }
/* ---------- สำเนียงหลากหลาย: ใช้เสียงอังกฤษทุกสำเนียงที่มีในเครื่อง ---------- */
const SC = window.ENG_SCENES || [];
const ACC = {'en-IN':'อินเดีย','en-GB':'อังกฤษ','en-AU':'ออสเตรเลีย','en-US':'อเมริกัน','en-ZA':'แอฟริกาใต้','en-IE':'ไอร์แลนด์','en-NZ':'นิวซีแลนด์','en-SG':'สิงคโปร์','en-CA':'แคนาดา','en-PH':'ฟิลิปปินส์','en-NG':'ไนจีเรีย','en-HK':'ฮ่องกง','en-KE':'เคนยา','en-TZ':'แทนซาเนีย'};
function accVoices(){ const by = {}; try { vList('en-US').forEach(v => { const l = (v.lang || '').replace('_', '-'); if (!by[l]) by[l] = v; }); } catch(e){} return Object.entries(by).map(([l, v]) => ({l, v, n: ACC[l] || l})); }
function passSay(t, o = {}){ return new Promise(res => { try { if (window.FV) FV.stop(); speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), A = accVoices(), a = o.acc || (A.length ? A[Math.floor(Math.random() * A.length)] : null);
  if (a) { u.voice = a.v; u.lang = a.v.lang; } else u.lang = 'en-US'; u.rate = o.fast ? 1.12 : o.slow ? .72 : .95; u.onend = () => res(a); u.onerror = () => res(a); speechSynthesis.speak(u); setTimeout(() => res(a), 12000); } catch(e){ res(null); } }); }
/* ---------- โค้ชออกเสียง: ดูคำที่แอปได้ยินไม่ตรง แล้วบอกวิธีแก้เป็นภาษาไทย ---------- */
function lev(a, b){ const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[a.length][b.length]; }
function pronTips(target, heard){
  const T = norm(target).split(' '), H = norm(heard || '').split(' ').filter(Boolean), tips = [];
  const add = t => { if (!tips.includes(t)) tips.push(t); };
  T.forEach(w => { if (H.includes(w)) return; let best = null, bd = 9; H.forEach(h => { const d = lev(w, h); if (d < bd) { bd = d; best = h; } });
    if (best && bd <= 2 && w.length > 2) {
      if (w === best + 's' || w === best + 'es') add(`คำ ${w} อย่าลืมเสียง s ท้ายคำ ลากลมเบาๆ เหมือนเสียง ซึ`);
      else if (/ed$/.test(w) && (best === w.slice(0, -2) || best === w.slice(0, -1))) add(`คำ ${w} ต้องมีเสียงท้าย ed ด้วย เพราะเป็นเรื่องที่ผ่านไปแล้ว`);
      else if (w.startsWith('th') && /^[tdf]/.test(best)) add(`คำ ${w} เสียง th ให้แลบปลายลิ้นออกมาระหว่างฟันนิดหนึ่ง แล้วเป่าลมออก`);
      else if (w.includes('v') && best === w.replace(/v/g, 'w')) add(`คำ ${w} เสียง v ให้ฟันบนแตะริมฝีปากล่าง ไม่ห่อปากแบบ w`);
      else if (best === w.replace(/r/g, 'l') || best === w.replace(/l/g, 'r')) add(`คำ ${w} แยกเสียง r กับ l ให้ชัด r ม้วนลิ้นแต่ไม่แตะเพดาน l ปลายลิ้นแตะหลังฟันบน`);
      else if (best.length < w.length && w.startsWith(best)) add(`คำ ${w} ออกเสียงท้ายคำให้ครบ คนไทยมักตัดเสียงท้ายทิ้ง`);
      else add(`คำ ${w} แอปได้ยินเป็น ${best} ลองพูดช้าลง ชัดทีละพยางค์`);
    } else if (['a','an','the','please','to','is','are','your','my','at','of'].includes(w)) add(`อย่าลืมคำเล็กๆ อย่าง ${w} ใส่ไว้แล้วประโยคฟังเป็นธรรมชาติ`);
    else if (!best || bd > 2) add(`คำ ${w} แอปยังไม่ได้ยิน ลองพูดให้ดังและชัดขึ้นอีกนิด`); });
  return tips.slice(0, 3);
}
const tipsHtml = L => L.length ? `<div class="cex"><b>ครูชมพูแนะนำ</b>${L.map(t => `<div>${esc(t)}</div>`).join('')}</div>` : '';
/* ---------- อธิบายตอนพิมพ์ผิด ---------- */
function explainTyped(user, ans){
  const u = norm(user || ''), a = norm(ans || ''); if (!u || !a || u === a) return [];
  if (u.replace(/ /g, '') === a.replace(/ /g, '')) return ['ตัวอักษรถูกหมดแล้ว แต่เว้นวรรคไม่ตรง ภาษาอังกฤษต้องเว้นวรรคระหว่างคำทุกคำ'];
  const U2 = u.split(' '), A2 = a.split(' ');
  if (A2.length === 1) { const d = lev(u, a); if (d <= 2) { let i = 0; while (i < a.length && u[i] === a[i]) i++; return [`สะกดเกือบถูกแล้ว ต่างกันแค่ ${d} ตัว ดูตรงตัวที่ ${i + 1} ของคำ ${ans}`]; } return [`คำนี้สะกดว่า ${ans} ลองแยกเป็นพยางค์แล้วจำทีละส่วน`]; }
  const miss = A2.filter(w => !U2.includes(w)), extra = U2.filter(w => !A2.includes(w)), out = [];
  if (!miss.length && !extra.length) out.push('คำครบแล้ว แต่เรียงลำดับไม่ตรง ภาษาอังกฤษเรียงเป็น ใคร ทำอะไร กับอะไร');
  miss.forEach(w => { const near = extra.find(x => lev(x, w) <= 2); if (near) out.push(`พิมพ์ ${near} แต่ที่ถูกคือ ${w}`); else if (['a','an','the'].includes(w)) out.push(`ขาดคำ ${w} ภาษาอังกฤษต้องมีคำนำหน้าคำนามด้วย`); else out.push(`ขาดคำ ${w}`); });
  return out.slice(0, 3);
}
/* ---------- ตรวจเสียงพูด ใช้ได้ทั้งแบบแอปฟังเอง อัดเสียง และให้คะแนนตัวเอง ---------- */
const IOSD = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const MICHELP = IOSD ? 'วิธีเปิด: ไปที่ ตั้งค่า แล้วเลือก Safari แล้วเลือก ไมโครโฟน ตั้งเป็น "ถาม" หรือ "อนุญาต" จากนั้นปิดแอปแล้วเปิดใหม่' : 'วิธีเปิด: แตะรูปกุญแจหรือจุดสามจุดข้างช่องลิงก์ด้านบน เลือก สิทธิ์ หรือ การตั้งค่าเว็บไซต์ แล้วเปิด ไมโครโฟน เป็นอนุญาต จากนั้นรีเฟรชหน้า';
const micMode = () => C.mic || (SR ? 'sr' : canRec ? 'rec' : 'self');
function micCheck(host, targets, thr, cb){
  const mode = micMode();
  host.innerHTML = `<button type="button" class="mic" aria-label="กดแล้วพูด">${IC.mic}</button><div class="sub mcs">${mode === 'sr' ? 'กดไมค์แล้วพูด' : mode === 'rec' ? 'กดไมค์ อัดเสียง พูดจบแล้วกดอีกครั้ง' : 'พูดออกเสียงจริง แล้วกดไมค์เพื่อดูเฉลย'}</div>${C.mic ? '<button type="button" class="pill g mrt">ลองให้แอปฟังเสียงอีกครั้ง</button>' : ''}`;
  const mic = host.querySelector('.mic'), st = host.querySelector('.mcs'), rt = host.querySelector('.mrt');
  if (rt) rt.onclick = () => { delete C.mic; csave(); micCheck(host, targets, thr, cb); };
  const selfRate = (pre) => { st.innerHTML = `${pre || ''}<div>เฉลย <b>${esc(targets[0])}</b> ฟังเทียบแล้วให้คะแนนตัวเองตามจริง</div><div class="row"><button type="button" class="pill g" data-sf="0">ยังไม่ใช่</button><button type="button" class="pill" data-sf="1">พูดได้ใกล้เคียง</button></div>`; say(targets[0]);
    st.querySelectorAll('[data-sf]').forEach(b => b.onclick = () => { st.innerHTML = ''; cb({ok: b.dataset.sf === '1', self: true, target: targets[0], tips: []}); }); };
  const fallTo = (m, msg) => { C.mic = m; csave(); micCheck(host, targets, thr, cb); const s2 = host.querySelector('.mcs'); if (s2) s2.insertAdjacentHTML('afterbegin', `<div class="mer">${msg}</div>`); };
  if (mode === 'sr') mic.onclick = async () => { if (mic.classList.contains('rec')) return; mic.classList.add('rec'); st.textContent = 'กำลังฟัง พูดได้เลย';
    try { const alts = await listenOnce(); mic.classList.remove('rec'); let best = null; targets.forEach(t => { const b = scoreSpeech(t, alts); if (!best || b.s > best.s) best = Object.assign(b, {target: t}); });
      st.textContent = ''; cb({ok: best.s >= thr, s: best.s, m: best.m, heard: best.heard, target: best.target, tips: best.s < 1 ? pronTips(best.target, best.heard) : []}); }
    catch(e) { mic.classList.remove('rec');
      if (e === 'nospeech' || e === 'timeout' || e === 'no-speech' || e === 'aborted') { st.textContent = 'ยังไม่ได้ยินเสียง กดไมค์แล้วพูดดังขึ้นอีกนิด'; return; }
      if (e === 'not-allowed') { st.innerHTML = `<div class="mer">เครื่องยังไม่อนุญาตให้ใช้ไมค์</div><small>${MICHELP}</small>`; fallTo(canRec ? 'rec' : 'self', 'เครื่องยังไม่อนุญาตไมค์ ' + MICHELP); return; }
      fallTo(canRec ? 'rec' : 'self', canRec ? 'ระบบฟังเสียงของเครื่องนี้ใช้ไม่ได้ เปลี่ยนเป็นอัดเสียงแล้วฟังเทียบเองแทน' : 'ระบบฟังเสียงของเครื่องนี้ใช้ไม่ได้ พูดออกเสียงจริงแล้วให้คะแนนตัวเอง'); } };
  else if (mode === 'rec') mic.onclick = async () => {
    if (!mic.classList.contains('rec')) { try { await recStart(); mic.classList.add('rec'); st.textContent = 'กำลังอัด พูดจบแล้วกดไมค์อีกครั้ง'; }
      catch(e) { const den = e && (e.name === 'NotAllowedError' || e.name === 'SecurityError'); const sa = (() => { try { return !!(window.top.navigator.standalone || window.top.matchMedia('(display-mode: standalone)').matches); } catch(_){ return !!navigator.standalone; } })(); fallTo('self', den ? 'เครื่องยังไม่อนุญาตไมค์ ' + MICHELP + ' ระหว่างนี้พูดออกเสียงแล้วให้คะแนนตัวเองไปก่อน' : (IOSD && sa ? 'เปิดไมค์ไม่ได้ ลองปิดแอปแล้วเปิดใหม่ ถ้ายังไม่ได้ให้เปิดลิงก์แอปผ่าน Safari แทน ระหว่างนี้พูดออกเสียงแล้วให้คะแนนตัวเองไปก่อน' : 'เปิดไมค์ไม่ได้ พูดออกเสียงจริงแล้วให้คะแนนตัวเองไปก่อน') + ' (' + ((e && (e.name || e.message)) || 'ไม่ทราบสาเหตุ') + ')'); } return; }
    mic.classList.remove('rec'); const url = await recStop(); selfRate(`<audio controls src="${url}" style="width:100%"></audio>`); };
  else mic.onclick = () => selfRate();
}
const wordsHtml = r => r.m ? `<div class="spw">${r.target.split(' ').map((w, j) => `<span class="w ${r.m[j] ? 'ok' : 'no'}">${esc(w)}</span>`).join(' ')}</div><small style="color:var(--ink2)">แอปได้ยินว่า "${esc(r.heard)}" ตรง ${Math.round(r.s * 100)}%</small>` : '';
/* ---------- ครูชมพูพาทำ: ครูพูดให้ดู พูดพร้อมครู พูดเอง แล้วลองคุยจริง ---------- */
const scBest = id => ((C.scn || {})[id] || {}).b;
function teachScene(id){
  const S = SC.find(x => x.id === id); if (!S) return home();
  const PH = []; S.s.forEach((_, j) => { PH.push(['show', j], ['along', j], ['self', j]); }); PH.push(['role']);
  let k = 0, sc = 0, tot = 0; const app = () => document.getElementById('app');
  const T = `ครูพาพูด ${S.t}`;
  const nextBtn = (lbl) => { const n = document.createElement('button'); n.type = 'button'; n.className = 'big'; n.textContent = lbl || 'ต่อไป'; n.style.marginTop = '12px'; n.onclick = () => { k++; step(); }; app().querySelector('.box').appendChild(n); return n; };
  const passLine = j => { const tr = S.turns.filter(t => t.a === j); const t = tr.length ? pick(tr) : pick(S.turns); return pick(t.p); };
  const intro = () => { stopSay(); app().innerHTML = `<div class="bar0"><button type="button" class="back" id="bk">ออก</button><span class="ttl">${esc(T)}</span></div>
    <div class="box sci">${S.brief ? `<span class="bfg">อังกฤษจาก Brief ${esc(S.brief)}</span>` : ''}<div class="scpic">${pic(S.pic)}</div><h2>${esc(S.t)}</h2><small>${esc(S.e)}</small><p>${esc(S.sit)}</p>
    <div class="scst">${['ครูพูดให้ดู', 'พูดพร้อมครู', 'พูดเอง', 'ลองคุยจริง'].map((x, j) => `<span><i>${j + 1}</i>${x}</span>`).join('')}</div>
    <p class="sub">เรียน ${S.s.length} ประโยค ใช้เวลาประมาณ 5 นาที ใส่หูฟังจะฟังชัดที่สุด</p><button type="button" class="big" id="go">เริ่มเรียนกับครูชมพู</button></div>`;
    document.getElementById('bk').onclick = home; document.getElementById('go').onclick = step; };
  const step = () => {
    stopSay(); if (k >= PH.length) return end();
    const [ph, j] = PH[k], s = S.s[j] || [];
    if (ph === 'show') {
      app().innerHTML = frame(null, T, k + 1, PH.length) + `<div class="box"><div class="scph">จังหวะ 1 ครูพูดให้ดู</div>
        <div class="en s">${esc(s[0])}</div><div class="th">${esc(s[1])}</div>
        <div class="row"><button type="button" class="pill" id="p1">${IC.play}ฟังอีกครั้ง</button><button type="button" class="pill b" id="p2">${IC.play}ช้าๆ</button></div>
        <div class="cex"><b>ครูชมพูอธิบาย</b><div>${esc(s[2])}</div></div></div>`;
      document.getElementById('bk').onclick = home; document.getElementById('p1').onclick = () => say(s[0]); document.getElementById('p2').onclick = () => say(s[0], {slow:1});
      setTimeout(() => say(s[0]), 300); meet(s[0]); nextBtn('เข้าใจแล้ว ไปพูดพร้อมครู'); return; }
    if (ph === 'along') {
      app().innerHTML = frame(null, T, k + 1, PH.length) + `<div class="box"><div class="scph">จังหวะ 2 พูดพร้อมครู</div>
        <div class="en s">${esc(s[0])}</div><div class="th">${esc(s[1])}</div>
        <button type="button" class="big b" id="pa">${IC.play}เล่นเสียงช้าๆ แล้วพูดไปพร้อมกัน</button><p class="sub">พูดพร้อมเสียงครูสัก 2 รอบ แล้วกดไมค์พูดเองอีกครั้งให้แอปฟัง</p>
        <div id="mc"></div><div class="fb" id="fb"></div></div>`;
      document.getElementById('bk').onclick = home; document.getElementById('pa').onclick = () => say(s[0], {slow:1});
      let fin = false; const sk = document.createElement('button'); sk.type = 'button'; sk.className = 'pill g'; sk.textContent = 'ข้ามไปก่อน'; sk.style.marginTop = '8px'; sk.onclick = () => { if (!fin) { fin = true; k++; step(); } }; app().querySelector('.box').appendChild(sk);
      micCheck(document.getElementById('mc'), [s[0]], .6, r => { if (fin) return; fin = true; tot++; if (r.ok) sc++; sk.remove();
        document.getElementById('fb').innerHTML = `${r.ok ? '<b style="color:var(--ok)">พูดได้ชัด</b>' : '<b style="color:var(--bad)">ยังไม่ชัด</b>'}<br><b>${esc(s[0])}</b>${wordsHtml(r)}${tipsHtml(r.tips || [])}`;
        if (!r.ok) say(s[0], {slow:1}); nextBtn('ไปพูดเอง'); });
      return; }
    if (ph === 'self') { const pl = passLine(j); let tries = 0, fin = false;
      app().innerHTML = frame(null, T, k + 1, PH.length) + `<div class="box"><div class="scph">จังหวะ 3 พูดเอง ไม่ดูบท</div>
        <div class="pbub"><small>${esc(S.who)}พูดว่า</small><div class="pen hid" id="pt">${esc(pl[0])}</div><button type="button" class="pill g" id="pv">ดูข้อความ</button><div class="pth hid" id="pth">${esc(pl[1])}</div><button type="button" class="pill" id="pp">${IC.play}ฟังอีกครั้ง</button></div>
        <p class="sub">ตอบเป็นภาษาอังกฤษว่า</p><div class="spth">${esc(s[1])}</div><div id="mc"></div><div class="fb" id="fb"></div></div>`;
      document.getElementById('bk').onclick = home;
      const playP = () => passSay(pl[0]); document.getElementById('pp').onclick = playP;
      document.getElementById('pv').onclick = e => { document.getElementById('pt').classList.remove('hid'); document.getElementById('pth').classList.remove('hid'); e.target.remove(); };
      setTimeout(playP, 350);
      const run = () => micCheck(document.getElementById('mc'), [s[0], ...(s[3] || [])], .75, r => { if (fin) return; tries++;
        if (r.ok || tries >= 2 || r.self) { fin = true; tot++; if (r.ok) sc++; spMark(s[0], r.ok);
          document.getElementById('fb').innerHTML = `${r.ok ? '<b style="color:var(--ok)">ตอบได้เอง เก่งมาก</b>' : '<b style="color:var(--bad)">ยังไม่ครบ</b>'}<br><b>${esc(s[0])}</b>${wordsHtml(r)}${tipsHtml(r.tips || [])}${(s[3] || []).length ? `<small style="color:var(--ink2);display:block;margin-top:6px">พูดแบบนี้ก็ได้ ${s[3].map(esc).join(' หรือ ')}</small>` : ''}`;
          say(s[0]); nextBtn(); }
        else { document.getElementById('fb').innerHTML = ''; document.getElementById('mc').insertAdjacentHTML('afterend', `<div class="cex" id="rt"><b>เกือบแล้ว ลองอีกครั้ง</b><div>แอปได้ยินว่า "${esc(r.heard || '')}"</div>${(r.tips || []).map(t => `<div>${esc(t)}</div>`).join('')}<div>คำใบ้ ${esc(hintOf(s[0], 1))}</div></div>`); run(); } });
      run(); return; }
    if (ph === 'role') roleplay(); };
  /* บทบาทสมมติ: สุ่มคำพูดผู้โดยสาร สำเนียง ความเร็ว และบางรอบให้ผู้โดยสารขอให้พูดซ้ำ */
  const roleplay = () => { let t = 0, rs = 0; const log = [];
    const turn = () => {
      if (t >= S.turns.length) { sc += rs; tot += S.turns.length; k++; return step(); }
      const tr = S.turns[t], pl = pick(tr.p), fast = Math.random() < .3, s = S.s[tr.a]; let again = false, fin = false;
      app().innerHTML = frame(null, T, k + 1, PH.length) + `<div class="box"><div class="scph">ลองคุยจริง ${t + 1}/${S.turns.length}</div>
        <div class="chat">${log.join('')}<div class="pbub"><small>${esc(S.who)}<span id="ac"></span>${fast ? ' พูดเร็ว' : ''}</small><div class="pen hid" id="pt">${esc(pl[0])}</div><button type="button" class="pill g" id="pv">ดูข้อความ</button><button type="button" class="pill" id="pp">${IC.play}ฟังอีกครั้ง</button></div></div>
        <details class="rhint"><summary>นึกไม่ออก ขอคำใบ้</summary><div>${esc(s[1])}</div><div>${esc(hintOf(s[0], 1))}</div></details>
        <div id="mc"></div><div class="fb" id="fb"></div></div>`;
      document.getElementById('bk').onclick = home;
      let acc = null; const playP = async (txt) => { const a = await passSay(txt || pl[0], {fast, acc}); if (a && !acc) { acc = a; const e = document.getElementById('ac'); if (e) e.textContent = ` สำเนียง${a.n}`; } };
      document.getElementById('pp').onclick = () => playP(); document.getElementById('pv').onclick = e => { document.getElementById('pt').classList.remove('hid'); e.target.remove(); };
      setTimeout(() => playP(), 350);
      const run = () => micCheck(document.getElementById('mc'), [s[0], ...(s[3] || [])], .7, r => { if (fin) return;
        if (r.ok && !again && !r.self && Math.random() < .25) { again = true;
          document.getElementById('mc').insertAdjacentHTML('beforebegin', `<div class="pbub"><small>${esc(S.who)}</small><div class="pen">Sorry? Could you say that again, please?</div><div class="pth">ขอโทษนะ ช่วยพูดอีกครั้งได้ไหม</div></div><div class="cex"><b>ผู้โดยสารฟังไม่ทัน</b><div>เจอบ่อยในงานจริง พูดประโยคเดิมอีกครั้ง ช้าลงและชัดขึ้น</div></div>`);
          passSay('Sorry? Could you say that again, please?', {acc}); return run(); }
        fin = true; if (r.ok) rs++;
        log.push(`<div class="pbub sm"><div class="pen">${esc(pl[0])}</div></div><div class="tbub"><div>${esc(r.ok && r.heard ? r.heard : s[0])}</div></div>`);
        document.getElementById('fb').innerHTML = `${r.ok ? '<b style="color:var(--ok)">ผู้โดยสารเข้าใจ</b>' : '<b style="color:var(--bad)">ผู้โดยสารยังงง</b>'}<br><b>${esc(s[0])}</b>${wordsHtml(r)}${tipsHtml(r.tips || [])}`;
        if (!r.ok) say(s[0]);
        const n = document.createElement('button'); n.type = 'button'; n.className = 'big'; n.textContent = t + 1 >= S.turns.length ? 'ดูผล' : 'คุยต่อ'; n.style.marginTop = '12px'; n.onclick = () => { t++; turn(); }; app().querySelector('.box').appendChild(n); });
      run(); };
    app().innerHTML = frame(null, T, k + 1, PH.length) + `<div class="box" style="text-align:left"><div class="spi">${chomp('wink', 80)}<div><h2 style="margin:0 0 6px;font-size:19px">ลอง<span class="hl">คุยจริง</span></h2><p class="sub">${esc(S.sit)} ผู้โดยสารจะพูดไม่เหมือนเดิมทุกรอบ บางคนพูดเร็ว บางคนสำเนียงต่างชาติ ฟังให้ออกแล้วตอบด้วยประโยคที่เพิ่งเรียน</p></div></div><button type="button" class="big" id="go">เริ่มคุย</button></div>`;
    document.getElementById('bk').onclick = home; document.getElementById('go').onclick = turn; };
  const end = () => { const pc = tot ? Math.round(sc / tot * 100) : 0; C.scn = C.scn || {}; const o = C.scn[id] || {b: 0, n: 0}; o.b = Math.max(o.b, pc); o.n++; C.scn[id] = o; csave();
    const first = pc >= 60 && finish('scn.' + id); practiced(); save();
    app().innerHTML = `<div class="res"><div class="sc">${sc}/${tot}</div><p>${pc >= 80 ? `เจอสถานการณ์ "${esc(S.t)}" ของจริง พูดได้แน่นอน` : pc >= 60 ? 'ใช้ได้แล้ว ฝึกอีกรอบจะพูดได้ลื่นขึ้น' : 'ไม่เป็นไร ฉากนี้ลองใหม่ได้เรื่อยๆ ประโยคที่พลาดจะไปอยู่ในพูดเองวันละ 5 ประโยคด้วย'}</p>${first ? '<p style="color:var(--ok);font-weight:700">ได้ 10 เหรียญเกมการ์ด</p>' : ''}
      <div class="cex" style="text-align:left"><b>ประโยคของฉากนี้</b>${S.s.map(s => `<div><button type="button" class="pill" data-say="${esc(s[0])}">${IC.play}</button> ${esc(s[0])} <small style="color:var(--ink2)">${esc(s[1])}</small></div>`).join('')}</div>
      <button type="button" class="big" id="ag">เรียนฉากนี้อีกรอบ</button><button type="button" class="big g" id="bk">กลับหน้าแรก</button></div>`;
    app().querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
    document.getElementById('ag').onclick = () => teachScene(id); document.getElementById('bk').onclick = home; };
  intro();
}
/* ---------- ฝึกฟังสำเนียงหลากหลาย ---------- */
function accentDrill(){
  const all = SC.flatMap(S => S.turns.flatMap(t => t.p)), L = shuf(all).slice(0, 8); let k = 0, sc = 0; const heardAcc = new Set();
  const step = () => {
    if (k >= L.length) { const first = sc >= 6 && finish('acc.' + today()); practiced(); save();
      document.getElementById('app').innerHTML = `<div class="res"><div class="sc">${sc}/${L.length}</div><p>วันนี้ได้ฟัง${heardAcc.size ? 'สำเนียง ' + [...heardAcc].join(' ') : 'หลายสำเนียง'} ฟังบ่อยๆ หูจะชินกับผู้โดยสารทุกชาติ</p>${first ? '<p style="color:var(--ok);font-weight:700">ได้ 10 เหรียญเกมการ์ด</p>' : ''}<button type="button" class="big" id="ag">ฟังอีกชุด</button><button type="button" class="big g" id="bk">กลับหน้าแรก</button></div>`;
      document.getElementById('ag').onclick = accentDrill; document.getElementById('bk').onclick = home; return; }
    const it = L[k], opts = shuf([it, ...shuf(all.filter(x => x !== it)).slice(0, 2)]), fast = Math.random() < .3; let acc = null;
    document.getElementById('app').innerHTML = frame(null, 'ฟังสำเนียงหลากหลาย', k + 1, L.length) + `<div class="box"><p class="sub">ผู้โดยสารพูดว่าอะไร${fast ? ' (พูดเร็ว)' : ''}</p>
      <div class="row"><button type="button" class="pill" id="p1">${IC.play}ฟังอีกครั้ง</button><button type="button" class="pill b" id="p2">${IC.play}ช้าๆ</button></div>
      <div class="opts">${opts.map((o, j) => `<button type="button" data-o="${j}">${esc(o[1])}</button>`).join('')}</div><div class="fb" id="fb"></div></div>`;
    document.getElementById('bk').onclick = home;
    const play = async slow => { const a = await passSay(it[0], {fast: fast && !slow, slow, acc}); if (a) acc = a; };
    document.getElementById('p1').onclick = () => play(); document.getElementById('p2').onclick = () => play(true); setTimeout(() => play(), 300);
    document.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { if (document.querySelector('.opts .ok')) return; const r = opts[+b.dataset.o] === it; if (r) sc++; if (acc) heardAcc.add(acc.n);
      document.querySelectorAll('[data-o]').forEach((x, j) => { if (opts[j] === it) x.classList.add('ok'); else if (x === b) x.classList.add('no'); });
      document.getElementById('fb').innerHTML = `${r ? '<b style="color:var(--ok)">ฟังออก</b>' : '<b style="color:var(--bad)">ยังไม่ใช่</b>'}<br><b>${esc(it[0])}</b><small style="display:block;color:var(--ink2)">${acc ? 'สำเนียง' + acc.n : ''}</small>`;
      const n = document.createElement('button'); n.type = 'button'; n.className = 'big'; n.textContent = k + 1 >= L.length ? 'ดูคะแนน' : 'ข้อต่อไป'; n.style.marginTop = '12px'; n.onclick = () => { k++; step(); }; document.querySelector('.box').appendChild(n); });
  };
  step();
}
function scenesHtml(){ if (!SC.length) return '';
  const br = SC.filter(S => S.brief), latest = br.length ? br.map(S => S.brief).sort((a, b) => parseInt(b) - parseInt(a))[0] : null;
  return `<div class="cwh" style="margin:16px 0 6px"><h3 style="margin:0;font-size:17px">ครูชมพู<span class="hl">พาพูด</span> ตามสถานการณ์</h3><small>ครูพูดให้ดู พูดพร้อมครู พูดเอง แล้วลองคุยจริง</small></div>
    ${latest ? `<div class="bfb">อังกฤษจาก Brief ${esc(latest)} สัปดาห์นี้ มี ${br.filter(S => S.brief === latest).length} ฉาก ฝึกให้ทันใช้หน้างานจริง</div>` : ''}
    <div class="scg">${SC.map(S => { const b = scBest(S.id); return `<button type="button" class="scc${S.brief === latest ? ' br' : ''}" data-sc="${S.id}">${S.brief === latest ? '<em>Brief</em>' : ''}<div class="scpic">${pic(S.pic)}</div><b>${esc(S.t)}</b><small>${esc(S.e)}</small><span class="stars">${[60, 80, 100].map(x => `<i class="${b >= x ? 'on' : ''}"></i>`).join('')}</span></button>`; }).join('')}</div>
    <button type="button" class="unit" id="accd"><span class="n">ส</span><span class="tx"><b>ฟังสำเนียงหลากหลาย</b><small>ผู้โดยสารอินเดีย อังกฤษ ออสเตรเลีย และสำเนียงอื่นที่มีในเครื่อง สุ่มพูดเร็วบ้างช้าบ้าง</small></span></button>`; }
function greet(){ const h = new Date().getHours(), st = streak();
  if (st >= 3) return `เรียนติดกัน ${st} วันแล้ว เก่งมาก!`;
  return h < 11 ? 'อรุณสวัสดิ์ เรียนสั้นๆ ก่อนเข้ากะกันไหม' : h < 17 ? 'สวัสดีตอนบ่าย พักเบรกมาเรียนสักนิดนะ' : 'เลิกงานแล้วเหนื่อยไหม ทวนคำศัพท์เบาๆ กัน'; }
function decorate(){
  const app = document.getElementById('app'), h1 = app && app.querySelector('h1'); if (!h1 || h1.dataset.cd || !/ห้องเรียนอังกฤษ/.test(h1.textContent)) return;
  h1.dataset.cd = 1; const sub = h1.nextElementSibling;
  const hero = document.createElement('div'); hero.className = 'chero';
  hero.innerHTML = `<div class="chm">${chomp(streak() >= 3 ? 'proud' : 'hi', 96)}<div class="cbub">${greet()}</div></div><h1 data-cd="1">เรียนอังกฤษกับ <span class="hl">ครูชมพู</span></h1><p class="sub">ฟัง พูด อ่าน เขียน จากศูนย์จนใช้หน้างานได้จริง ครูชมพูจะจำว่าเธอพลาดตรงไหน แล้วเอามาให้ฝึกซ้ำ</p>`;
  h1.replaceWith(hero); if (sub && sub.classList.contains('sub')) { const vb = sub.nextElementSibling; sub.remove(); if (vb) hero.appendChild(vb); }
  const stats = app.querySelector('.stats'); const sp = document.createElement('div'); sp.innerHTML = spCard(); (stats || hero).after(sp.firstElementChild); const spb = document.getElementById('spk'); if (spb) spb.onclick = speakIt; const scw = document.createElement('div'); scw.className = 'scwrap'; scw.innerHTML = scenesHtml(); const spEl = document.getElementById('spk'); (spEl || hero).after(scw); scw.querySelectorAll('[data-sc]').forEach(b => b.onclick = () => teachScene(b.dataset.sc)); const ad = document.getElementById('accd'); if (ad) ad.onclick = accentDrill;
  const plan = app.querySelector('.plan'); const wk = document.createElement('div'); wk.innerHTML = weakHtml();
  (plan || hero).after(wk.firstElementChild);
  const b = document.getElementById('cwk'); if (b) b.onclick = weakRun;
  app.querySelectorAll('[data-cs]').forEach(x => x.onclick = () => say(x.dataset.cs, {slow:1}));
}
function welcome(){
  document.getElementById('app').innerHTML = `<div class="cwel">${chomp('hi', 150)}<div class="cbub big2">สวัสดี! ครูชื่อน้องชมพู</div>
    <h1>เรียนอังกฤษให้<span class="hl">ใช้ได้จริง</span><br>บนสายสีชมพู</h1>
    <p class="sub">ครูจะอยู่ข้างๆ ทุกข้อ ตอบผิดไม่เป็นไร ครูจดไว้แล้วเอากลับมาให้ฝึกจนจำได้ เริ่มจากวัดระดับก่อน จะได้ไม่ต้องเรียนเรื่องที่รู้แล้ว</p>
    <button type="button" class="big" id="cw1">วัดระดับก่อน ใช้เวลา 5 นาที</button><button type="button" class="big g" id="cw2">เริ่มจากบทแรกเลย</button></div>`;
  document.getElementById('cw1').onclick = () => { C.onb = 1; csave(); place(); };
  document.getElementById('cw2').onclick = () => { C.onb = 1; csave(); home(); };
}
window.ECO = {C, csave, note, micCheck, chomp, spDue, spMark, spGot, hintOf, tipsHtml, wordsHtml, scBest, teachScene, accVoices, pick, greet, hideDock, speakIt};
const css = document.createElement('style');
css.textContent = `
.mascot-bob{animation:cbob 3.2s ease-in-out infinite;transform-origin:50% 100%}@keyframes cbob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6px) rotate(2deg)}}
@media (prefers-reduced-motion: reduce){.mascot-bob{animation:none}.cdock.pop{animation:none}}
.hl{display:inline-block;background:var(--blue);color:#fff;border-radius:10px;padding:0 9px;margin:0 2px;line-height:1.35}
.chero{position:relative;margin:4px 0 6px;padding:14px 14px 12px;border-radius:24px;background:radial-gradient(circle at 85% 15%,#D9ECFB 0,transparent 55%),radial-gradient(circle at 10% 90%,#FBE3EC 0,transparent 55%),#fff;border:1.5px solid var(--line)}
.chero h1{font-size:23px;margin:8px 0 4px}.chero .sub{margin-bottom:8px}
.chm{display:flex;align-items:flex-end;gap:6px}.chm svg{flex:none}
.cbub{position:relative;background:#fff;border:1.5px solid #CFE3F6;border-radius:16px;padding:8px 12px;font-size:14px;font-weight:700;color:var(--blued);box-shadow:0 3px 10px #4E8FD01f;margin-bottom:46px}
.cbub:before{content:'';position:absolute;left:-8px;bottom:12px;border:8px solid transparent;border-right-color:#CFE3F6;border-left:0}
.cbub.ok{border-color:#9ED7B5;color:#1E7A4B}.cbub.ok:before{border-right-color:#9ED7B5}.cbub.no{border-color:#F6C98A;color:#A3600E}.cbub.no:before{border-right-color:#F6C98A}
.cdock{position:fixed;left:max(8px,env(safe-area-inset-left,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:50;display:flex;flex-direction:row-reverse;align-items:flex-end;gap:2px;pointer-events:none;opacity:0;transform:translateY(20px);transition:.25s}
.cdock.on{opacity:1;transform:none}.cdock .cbub{margin-bottom:34px;max-width:200px;font-size:13px;padding:6px 10px}
.cdock .cbub:before{left:auto;right:-8px;border-right:0;border-left:8px solid #CFE3F6;border-top-color:transparent;border-bottom-color:transparent}
.cdock .cbub.ok:before{border-left-color:#9ED7B5}.cdock .cbub.no:before{border-left-color:#F6C98A}
.cdock{flex-direction:row}.cdock .cbub{order:2}.cdock svg{order:1}
.cdock .cbub:before{left:-8px;right:auto;border-left:0;border-right:8px solid #CFE3F6}.cdock .cbub.ok:before{border-right-color:#9ED7B5}.cdock .cbub.no:before{border-right-color:#F6C98A}
.cdock.pop svg{animation:cjump .45s ease}@keyframes cjump{30%{transform:translateY(-10px) scale(1.05)}60%{transform:translateY(0) scale(.97)}}
#app{padding-bottom:calc(110px + env(safe-area-inset-bottom,0px))}
.fb.c-ok,.fb.c-no{border-radius:14px;padding:10px 12px;margin-top:10px;text-align:left}.fb.c-ok{background:#E6F6EC;border:1.5px solid #B8E2C8}.fb.c-no{background:#FFF3E2;border:1.5px solid #F6D3A0}
.cweak{background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:12px 14px;margin:12px 0 0}
.cwh{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}.cwh h3{margin:0;font-size:16px}.cwh small,.cwl{color:var(--ink2);font-size:12px}
.cwt{font-size:13.5px;margin:6px 0 8px}.cwt b{color:var(--pinkd);margin:0 3px}
.cbars{display:grid;gap:6px}.cbars div{display:grid;grid-template-columns:58px 1fr 46px;align-items:center;gap:8px;font-size:13px}.cbars i{height:10px;border-radius:9px;background:#F1E9E1;overflow:hidden}.cbars s{display:block;height:100%;border-radius:9px;transition:width .6s}.cbars b{text-align:right;font-size:12.5px}
.cwl{display:block;margin:12px 0 6px}
.cmiss{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.cmiss button{position:relative;border:1.5px solid #F6D3A0;background:#FFF8EE;border-radius:12px;padding:6px 10px;text-align:left;max-width:100%}
.cmiss b{display:block;font-size:13.5px}.cmiss small{display:block;font-size:11.5px;color:var(--ink2)}.cmiss em{position:absolute;top:-7px;right:-6px;font-style:normal;font-size:10.5px;background:#F0A23C;color:#fff;border-radius:99px;padding:0 6px}
.cwel{text-align:center;padding:24px 6px;background:radial-gradient(circle at 80% 10%,#D9ECFB 0,transparent 50%),radial-gradient(circle at 15% 70%,#FBE3EC 0,transparent 50%)}
.cwel h1{font-size:25px;line-height:1.5;margin:10px 0 8px}.cwel .sub{max-width:420px;margin:0 auto 18px;font-size:14.5px}
.cbub.big2{display:inline-block;margin:6px 0 0;font-size:15px}.cbub.big2:before{left:50%;top:-8px;bottom:auto;transform:translateX(-50%);border:8px solid transparent;border-bottom-color:#CFE3F6;border-top:0}
.spcard{width:100%;display:flex;align-items:center;gap:10px;text-align:left;border:0;border-radius:20px;padding:10px 14px;margin:4px 0 6px;background:linear-gradient(120deg,#E3F0FB,#FBE3EC);box-shadow:0 3px 0 #CFE3F6}
.spcard svg{flex:none}.spcard small{display:block;font-size:12px;color:var(--blued);font-weight:700}.spcard b{display:block;font-size:17px;margin:2px 0}.spcard em{display:block;font-style:normal;font-size:12.5px;color:var(--ink2)}
.spi{display:flex;gap:10px;align-items:flex-start}.spi svg{flex:none}
.spth{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 4px;color:var(--pinkd)}
.sph{min-height:6px;margin:8px 0}.sph small{display:block;font-size:12px;color:var(--ink2)}.sph div{font-size:18px;font-weight:700;letter-spacing:.3px;color:var(--blued);word-break:break-word}
.spw{margin:6px 0 2px;font-size:17px;line-height:1.6}.spw .w{padding:0 3px;border-radius:6px}.spw .w.ok{background:#DDF1E4;color:#1E7A4B}.spw .w.no{background:#FFE3D0;color:#A3500E}
.cex{background:#F4F8FD;border:1.5px solid #D3E5F6;border-radius:14px;padding:9px 12px;margin-top:10px;text-align:left;font-size:13.5px;line-height:1.55}.cex b{display:block;color:var(--blued);font-size:13px;margin-bottom:2px}.cex div{margin:2px 0}
.scg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.scc{position:relative;border:1.5px solid var(--line);background:var(--card);border-radius:18px;padding:10px;text-align:center}.scc.br{border-color:#F6C98A;background:#FFFBF4}
.scc em{position:absolute;top:6px;right:8px;font-style:normal;font-size:10.5px;font-weight:700;background:#F0A23C;color:#fff;border-radius:99px;padding:1px 7px}
.scc .scpic .pic{width:58px;height:58px;margin:0 auto}.scc .scpic svg{width:100%;height:100%}.scc b{display:block;font-size:14px;margin-top:4px}.scc small{display:block;font-size:11.5px;color:var(--ink2)}
.stars{display:flex;justify-content:center;gap:3px;margin-top:5px}.stars i{width:10px;height:10px;border-radius:3px;transform:rotate(45deg);background:#EADFD6}.stars i.on{background:#F2C14E}
.bfb{background:#FFF3E2;border:1.5px solid #F6D3A0;border-radius:14px;padding:8px 12px;font-size:13px;font-weight:700;color:#A3600E;margin-bottom:8px}
.sci{text-align:center}.sci h2{margin:6px 0 0;font-size:21px}.sci small{color:var(--ink2)}.sci p{font-size:14px;text-align:left}.sci .scpic .pic{width:90px;height:90px;margin:4px auto 0}.sci .scpic svg{width:100%;height:100%}
.bfg{display:inline-block;font-size:12px;font-weight:700;background:#F0A23C;color:#fff;border-radius:99px;padding:2px 10px}
.scst{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:10px 0}.scst span{font-size:11.5px;color:var(--ink2)}.scst i{display:grid;place-items:center;width:26px;height:26px;margin:0 auto 3px;border-radius:50%;background:var(--blue2);color:var(--blued);font-style:normal;font-weight:700}
.scph{display:inline-block;font-size:12.5px;font-weight:700;color:var(--blued);background:var(--blue2);border-radius:99px;padding:3px 12px;margin-bottom:8px}
.pbub{position:relative;text-align:left;background:#F3EEF9;border-radius:16px 16px 16px 4px;padding:9px 12px;margin:6px 40px 10px 0}.pbub small{display:block;font-size:11.5px;color:#6A5A8A;font-weight:700}.pbub .pen{font-size:17px;font-weight:700;margin:2px 0}.pbub .pth{font-size:13px;color:var(--ink2)}.pbub .pill{margin:4px 4px 0 0}
.pen.hid,.pth.hid{display:none}.pbub.sm .pen{font-size:14px}
.tbub{text-align:right;margin:0 0 8px 40px}.tbub div{display:inline-block;background:var(--pink2);color:var(--pinkd);border-radius:16px 16px 4px 16px;padding:7px 12px;font-size:14px;font-weight:700;text-align:left}
.chat{max-height:none}.rhint{text-align:left;font-size:13.5px;margin:4px 0 8px}.rhint summary{color:var(--blue);font-weight:700;cursor:pointer}.rhint div{margin:4px 0}
.mer{color:#A3500E;font-weight:700;margin-bottom:4px}.mrt{margin-top:6px}
`;
document.head.appendChild(css);
const _home = home;
home = function(){ const r = _home.apply(this, arguments); decorate(); return r; };
let t = 0; new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => { scan(); decorate(); }, 30); }).observe(document.getElementById('app'), {childList:true, subtree:true, characterData:true});
const fresh = !C.onb && !Object.keys(P.done || {}).length && !Object.keys(P.pl || {}).length && !(P.days || []).length;
if (fresh) welcome(); else decorate();
})();
