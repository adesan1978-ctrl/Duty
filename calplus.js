/* ปฏิทินพิเศษ: หยุดยาว หยุดตรงกับเพื่อน เช็คก่อนแลกกะ นัดของฉัน ทั้งปี บอกที่บ้าน
   ใช้ฟังก์ชันและข้อมูลจาก index.html (MONTHS, MONTH, info, startAt, endAt, mascot ฯลฯ)
   ข้อมูลส่วนตัวเก็บในเครื่องนี้เท่านั้น: dutyFriends, dutyAppt */
(function(){
'use strict';

/* ---------- เปิดใช้ (ช่วงทดลองเปิดเฉพาะคนที่เข้าลิงก์ ?beta=1) ---------- */
try {
  const q = new URLSearchParams(location.search).get('beta');
  if (q === '1') localStorage.setItem('dutyBeta', '1');
  if (q === '0') localStorage.removeItem('dutyBeta');
} catch(e) {}
const CP_ALL = true;   // เปิดให้ทุกคนแล้ว (28 พ.ย. 69)
function cpOn(){ if (CP_ALL) return true; try { return localStorage.getItem('dutyBeta') === '1'; } catch(e) { return false; } }

/* ---------- เครื่องมือกลาง ---------- */
const DAY = 864e5;
const d0 = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dk = dt => dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
const fromDk = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const DNS = ['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'];
const thD = dt => dt.getDate() + ' ' + TH_S[dt.getMonth()];
const thDW = dt => DNS[dt.getDay()] + ' ' + thD(dt);
const sorted = () => [...MONTHS].sort((a, b) => (a.y * 12 + a.m) - (b.y * 12 + b.m));
function withM(M, fn){ const keep = MONTH; MONTH = M; try { return fn(); } finally { MONTH = keep; } }
function getJ(k, def){ try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? def : v; } catch(e) { return def; } }
function setJ(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e) {} }
const SH_COL = {M:'#F59E3B', A:'#3F7FE8', N:'#5B4BB0', off:'#5CC48B', hol:'#5CC48B', al:'#3BB3C3', trn:'#8C7AE6', ccr:'#8C7AE6', tst:'#8C7AE6', unk:'#D6CFDD'};
const SH_SOFT = {M:'#FFF1D9', A:'#E1ECFE', N:'#E8E3FA', off:'#DDF5E8', hol:'#DDF5E8', al:'#D9F2F5', trn:'#ECE8FC', ccr:'#ECE8FC', tst:'#ECE8FC', unk:'#F1EEF4'};
const SH_TXT = {M:'#8A4F00', A:'#1D4FA8', N:'#43358F', off:'#1D6B45', hol:'#1D6B45', al:'#0F6570', trn:'#4E3DA6', ccr:'#4E3DA6', tst:'#4E3DA6', unk:'#5E5260'};
const SH_WORD = {M:'เช้า', A:'บ่าย', N:'ดึก', off:'หยุด', hol:'หยุด', al:'ลา', trn:'อบรม', ccr:'CCR', tst:'Test', unk:'-'};

/* เส้นเวลาของคนหนึ่งคน ต่อกันทุกเดือนที่มีในแอป */
const TL = {};
function timeline(id){
  if (TL[id]) return TL[id];
  const out = [];
  sorted().forEach(M => {
    const q = M.byId[id];
    for (let d = 1; d <= M.days; d++) {
      const dt = new Date(M.y, M.m, d);
      if (!q) { out.push({dt, M, d, code:'', i:{kind:'unk', name:'ยังไม่มีตาราง'}, none:true}); continue; }
      const code = q[2][d - 1];
      const i = withM(M, () => info(code, d));
      out.push({dt, M, d, code, i});
    }
  });
  TL[id] = out; return out;
}
function cpReset(){ for (const k in TL) delete TL[k]; }
function idxOf(tl, dt){ for (let k = 0; k < tl.length; k++) if (sameDay(tl[k].dt, dt)) return k; return -1; }
const work = i => isWork(i);
const rest = i => isRest(i);
function span(e, i){   // เวลาเริ่ม เลิก ของวันนั้น ถ้าเป็นกะ
  if (!i || !['M','A','N'].includes(i.kind)) return null;
  return withM(e.M, () => { const s = startAt(e.d, i), x = endAt(e.d, i); return s && x ? [s, x] : null; });
}
function nameOf(id){ const p = ALL[id]; return p ? p[1] : id; }
function first2(n){ return String(n || '').trim().split(/\s+/)[0]; }

/* ---------- ไอคอนน่ารักของแต่ละเมนู ---------- */
const ICO = {
  long:'<svg viewBox="0 0 48 48"><rect x="6" y="20" width="36" height="16" rx="8" fill="#9FE0BE"/><circle cx="14" cy="28" r="4" fill="#fff"/><circle cx="24" cy="28" r="4" fill="#fff"/><circle cx="34" cy="28" r="4" fill="#FFB6CF"/><path d="M30 12q4-6 9-2" stroke="#FFB6CF" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="40" cy="11" r="3" fill="#FFD877"/></svg>',
  pal:'<svg viewBox="0 0 48 48"><circle cx="17" cy="22" r="9" fill="#FFD1E1"/><circle cx="31" cy="22" r="9" fill="#CFE6FB"/><path d="M24 40c-6-5-11-8-11-13 0-3 3-5 6-3l5 4 5-4c3-2 6 0 6 3 0 5-5 8-11 13z" fill="#F06CA2"/></svg>',
  swap:'<svg viewBox="0 0 48 48"><rect x="7" y="10" width="15" height="15" rx="5" fill="#FFE2A8"/><rect x="26" y="23" width="15" height="15" rx="5" fill="#CFE6FB"/><path d="M27 13h9l-3-3M21 35h-9l3 3" stroke="#B0296F" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  appt:'<svg viewBox="0 0 48 48"><rect x="8" y="11" width="32" height="29" rx="8" fill="#fff" stroke="#F3B7CE" stroke-width="3"/><rect x="8" y="11" width="32" height="9" rx="4" fill="#FFB6CF"/><circle cx="31" cy="31" r="7" fill="#FFD877"/><path d="M31 27v4l3 2" stroke="#8A6200" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>',
  year:'<svg viewBox="0 0 48 48"><g>' + [0,1,2,3].map(r => [0,1,2,3,4].map(c => `<rect x="${7 + c * 7.4}" y="${10 + r * 7.4}" width="5.6" height="5.6" rx="1.6" fill="${['#FFD1E1','#CFE6FB','#FFE2A8','#9FE0BE','#E2D9FA'][(r * 5 + c) % 5]}"/>`).join('')).join('') + '</g></svg>',
  home:'<svg viewBox="0 0 48 48"><path d="M9 23 24 11l15 12v15a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3z" fill="#FFE2A8"/><path d="M6 24 24 9l18 15" stroke="#E79A4B" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="20" y="29" width="8" height="12" rx="2" fill="#F06CA2"/><path d="M33 16c-1-2-4-1-3 1l3 3 3-3c1-2-2-3-3-1z" fill="#F06CA2"/></svg>'
};

/* ---------- 1. หยุดยาว: ลาเพิ่ม 1-2 วัน ได้หยุดติดกันยาวขึ้น ---------- */
function longPlans(){
  const tl = timeline(st.id), t = d0(), min = new Date(t.getTime() + 3 * DAY), plans = [];
  const ok = e => !e.none && ['M','A','N'].includes(e.i.kind) && e.dt >= min;
  const isR = e => !e.none && rest(e.i);
  for (let a = 0; a < tl.length; a++) {
    for (let k = 1; k <= 2; k++) {
      const pick = tl.slice(a, a + k); if (pick.length < k || !pick.every(ok)) continue;
      let s = a, e = a + k - 1;
      while (s > 0 && isR(tl[s - 1])) s--;
      while (e < tl.length - 1 && isR(tl[e + 1])) e++;
      const len = e - s + 1, gain = len - k; if (gain < 2) continue;
      plans.push({s, e, a, k, len, gain, tl});
    }
  }
  // เรียงตามความคุ้ม: ได้วันหยุดเพิ่มต่อวันลามากสุด แล้วหยุดยาวสุด แล้ววันใกล้สุด
  plans.sort((x, y) => (y.len / y.k) - (x.len / x.k) || y.len - x.len || x.s - y.s);
  const out = [];
  for (const p of plans) { if (out.some(q => !(p.e < q.s || p.s > q.e))) continue; out.push(p); if (out.length >= 5) break; }
  return out;
}
function stripHTML(p){
  const from = Math.max(0, p.s - 1), to = Math.min(p.tl.length - 1, p.e + 1); let h = '';
  for (let k = from; k <= to; k++) {
    const e = p.tl[k], leave = k >= p.a && k < p.a + p.k, inBlock = k >= p.s && k <= p.e;
    const cls = leave ? 'lv' : inBlock ? 'rs' : 'wk';
    h += `<span class="cp-dc ${cls}"><small>${DNS[e.dt.getDay()]}</small><b>${e.dt.getDate()}</b><i>${leave ? 'ลา' : inBlock ? 'หยุด' : SH_WORD[e.i.kind] || ''}</i></span>`;
  }
  return `<div class="cp-strip">${h}</div>`;
}
function openLong(){
  const L = longPlans();
  const card = (p, n) => {
    const s = p.tl[p.s].dt, e = p.tl[p.e].dt, lv = p.tl.slice(p.a, p.a + p.k).map(x => thDW(x.dt)).join(' และ ');
    const due = new Date(p.tl[p.a].dt.getTime() - 3 * DAY);
    return `<section class="card cp-plan${n === 0 ? ' best' : ''}">
      ${n === 0 ? '<span class="cp-ribbon">คุ้มสุด</span>' : ''}
      <div class="cp-big"><b>${p.len}</b><span>วันติด</span><em>ลาแค่ ${p.k} วัน</em></div>
      ${stripHTML(p)}
      <p class="cp-txt">ลา <b>${esc(lv)}</b> ได้หยุดตั้งแต่ ${esc(thDW(s))} ถึง ${esc(thDW(e))}</p>
      <p class="cp-sub">ลงลาพักร้อนใน K2 ภายใน ${esc(thDW(due))}${p.len > 5 ? ' ถ้าหยุดติดกันเกิน 5 วัน ต้องแนบบันทึกชี้แจงผ่านหัวหน้างานด้วยนะ' : ''}</p>
    </section>`;
  };
  page('หยุดยาว', 'ลาเพิ่มนิดเดียว ได้พักยาวขึ้น', `
    <div class="cp-hero">${mascot('happy', 74, 'water')}<div><b>${L.length ? 'เจอช่วงหยุดยาวให้แล้ว' : 'ยังไม่เจอช่วงที่ลาแล้วคุ้ม'}</b><span>${L.length ? 'น้องชมพูหาวันที่ลาแล้วต่อกับวันหยุดได้ยาวที่สุดมาให้' : 'ลองดูอีกทีตอนตารางเดือนหน้าออกนะ'}</span></div></div>
    ${L.map(card).join('')}
    <p class="cp-note">ใช้วางแผนเท่านั้น ลาพักร้อนต้องลงใน K2 ล่วงหน้าอย่างน้อย 3 วัน และแต่ละวันมีโควตาคนลา อนุมัติจริงตามระบบ</p>`);
}

/* ---------- 2. หยุดตรงกับเพื่อน ---------- */
function friends(){ return getJ('dutyFriends', []).filter(id => ALL[id] && id !== st.id).slice(0, 3); }
function commonDays(M){
  const fr = friends(); if (!fr.length) return {all:new Set(), some:{}};
  const me = M.byId[st.id]; const all = new Set(), some = {};
  if (!me) return {all, some};
  for (let d = 1; d <= M.days; d++) {
    const mi = withM(M, () => info(me[2][d - 1], d)); if (!rest(mi)) continue;
    const who = fr.filter(id => { const q = M.byId[id]; return q && rest(withM(M, () => info(q[2][d - 1], d))); });
    if (who.length === fr.length) all.add(d); else if (who.length) some[d] = who;
  }
  return {all, some};
}
function openPals(){
  const draw = () => {
    const fr = friends(), C = commonDays(MONTH), t = d0();
    const cells = [];
    for (let k = 0; k < wd(1); k++) cells.push('<span></span>');
    for (let d = 1; d <= MONTH.days; d++) {
      const on = C.all.has(d), half = C.some[d], past = new Date(MONTH.y, MONTH.m, d) < t;
      cells.push(`<span class="cp-mc${on ? ' on' : half ? ' half' : ''}${past ? ' past' : ''}">${d}${on ? '<i>' + heart(13) + '</i>' : ''}</span>`);
    }
    const list = [...C.all].map(d => new Date(MONTH.y, MONTH.m, d)).filter(x => x >= t);
    const next = list[0];
    body.innerHTML = `
      <div class="cp-hero">${mascot('love', 74, 'heart')}<div><b>${fr.length ? (C.all.size ? 'เดือนนี้หยุดตรงกัน ' + C.all.size + ' วัน' : 'เดือนนี้ยังไม่มีวันหยุดตรงกันครบทุกคน') : 'เลือกเพื่อนได้สูงสุด 3 คน'}</b><span>${fr.length ? (next ? 'วันที่ใกล้สุดคือ ' + esc(thDW(next)) + ' นัดกันได้เลย' : 'ลองดูเดือนอื่นที่ด้านบนของหน้าปฏิทิน') : 'แอปจะหาวันที่ทุกคนหยุดพร้อมกันให้'}</span></div></div>
      <section class="card sec">
        <div class="cp-pals">${fr.map(id => `<span class="cp-pal"><b>${esc(initial(nameOf(id)))}</b>${esc(first2(nameOf(id)))}<button type="button" data-rm="${esc(id)}" aria-label="เอาออก">${I('x')}</button></span>`).join('')}</div>
        ${fr.length < 3 ? `<div class="cp-search">${I('search')}<input id="cpq" type="search" placeholder="พิมพ์ชื่อหรือรหัสเพื่อน" autocomplete="off"></div><div class="cp-hits" id="cphits"></div>` : ''}
      </section>
      ${fr.length ? `<section class="card sec"><h2>${esc(MONTH.thFull)} 25${esc(MONTH.be)}</h2>
        <div class="cp-mh">${DN.map(x => `<span>${x}</span>`).join('')}</div><div class="cp-mini">${cells.join('')}</div>
        <div class="cp-leg"><span><i class="on"></i>หยุดพร้อมกันทุกคน</span><span><i class="half"></i>หยุดตรงกันบางคน</span></div>
      </section>` : ''}
      <p class="cp-note">เพื่อนที่เลือกเก็บไว้ในมือถือเครื่องนี้ วันที่หยุดตรงกันจะมีหัวใจเล็กๆ ขึ้นในปฏิทินด้วย</p>`;
    body.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { setJ('dutyFriends', friends().filter(x => x !== b.dataset.rm)); draw(); });
    const qi = body.querySelector('#cpq');
    if (qi) qi.oninput = () => {
      const v = qi.value.trim(), box = body.querySelector('#cphits');
      const hits = v.length < 2 ? [] : ALLP.filter(p => p[0] !== st.id && !fr.includes(p[0]) && (p[0].startsWith(v) || p[1].includes(v))).slice(0, 6);
      box.innerHTML = hits.map(p => `<button type="button" data-add="${esc(p[0])}"><span class="av sm">${esc(initial(p[1]))}</span>${esc(p[1])}</button>`).join('') || (v.length >= 2 ? '<div class="empty">ไม่เจอชื่อนี้</div>' : '');
      box.querySelectorAll('[data-add]').forEach(b => b.onclick = () => { setJ('dutyFriends', [...friends(), b.dataset.add].slice(0, 3)); try { sfx && sfx('pop'); } catch(e){} draw(); });
    };
  };
  const body = page('หยุดตรงกับเพื่อน', 'หาวันว่างนัดกันง่ายๆ', '');
  draw();
}
function heart(sz){ return `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><path d="M12 21c-5-4-9-7-9-11a4.5 4.5 0 0 1 9-1.5A4.5 4.5 0 0 1 21 10c0 4-4 7-9 11z" fill="#F06CA2"/></svg>`; }

/* ---------- 3. เช็คก่อนแลกกะ ---------- */
function runAround(tl, k, pred){ let a = k, b = k; while (a > 0 && pred(tl[a - 1])) a--; while (b < tl.length - 1 && pred(tl[b + 1])) b++; return b - a + 1; }
/* เช็คกติกาของคนหนึ่งคน เมื่อเปลี่ยน Duty หลายวันพร้อมกัน changes = [{dt, code}] */
function checkMulti(id, changes){
  const tl = timeline(id).map(e => Object.assign({}, e)), ks = [];
  for (const c of changes) { const k = idxOf(tl, c.dt); if (k < 0) return ['ไม่มีตารางวันนั้น']; const e = tl[k]; e.code = c.code; e.i = withM(e.M, () => info(c.code, e.d)); ks.push(k); }
  const bad = [], add = t => { if (!bad.includes(t)) bad.push(t); };
  const SEQ = {N:{M:1, A:1}, A:{M:1}}, TH = {M:'เช้า', A:'บ่าย', N:'ดึก'};
  const seqBad = (a, b) => a && b && SEQ[a.kind] && SEQ[a.kind][b.kind];
  const multi = changes.length > 1;
  ks.forEach(k => {
    const e = tl[k], on = multi ? ' (' + thD(e.dt) + ')' : '';
    const cur = span(e, e.i), pv = k > 0 ? span(tl[k - 1], tl[k - 1].i) : null, nx = k < tl.length - 1 ? span(tl[k + 1], tl[k + 1].i) : null;
    // ต่อกะไม่ได้ (ตามที่มดแจ้ง 30 พ.ย. 69): ดึกแล้ววันถัดไปเข้าเช้าหรือบ่ายไม่ได้ บ่ายแล้ววันถัดไปเข้าเช้าไม่ได้
    const pi = k > 0 && !tl[k - 1].none ? tl[k - 1].i : null, ni = k < tl.length - 1 && !tl[k + 1].none ? tl[k + 1].i : null;
    if (seqBad(pi, e.i)) add('ต่อกะไม่ได้ วันก่อนเข้ากะ' + TH[pi.kind] + ' จะเข้า' + TH[e.i.kind] + 'ไม่ได้' + on);
    else if (cur && pv && (cur[0] - pv[1]) / 36e5 < 10) add('พักจากกะวันก่อนไม่ถึง 10 ชม.' + on);
    if (seqBad(e.i, ni)) add('ต่อกะไม่ได้ เข้ากะ' + TH[e.i.kind] + ' แล้ววันถัดไปมีกะ' + TH[ni.kind] + on);
    else if (cur && nx && (nx[0] - cur[1]) / 36e5 < 10) add('พักก่อนกะวันถัดไปไม่ถึง 10 ชม.' + on);
    if (work(e.i) && runAround(tl, k, x => !x.none && work(x.i)) > 8) add('ทำงานติดกันเกิน 8 วัน' + on);
    if (rest(e.i) && runAround(tl, k, x => !x.none && rest(x.i)) > 5) add('หยุดติดกันเกิน 5 วัน' + on);
  });
  return bad;
}
function checkPerson(id, dt, newCode){ return checkMulti(id, [{dt, code:newCode}]); }
/* แลกวันหยุด: วันนี้เพื่อนทำแทนเรา แล้วเราเอาวันหยุดของเราไปทำแทนเพื่อนคืน (หรือกลับกัน) ต้องคืนในเดือนเดียวกัน
   หาวันคืนที่ทั้งสองคนไม่ติดกติกาเมื่อเปลี่ยนทั้งสองวันพร้อมกัน */
function paybackDays(M, me, q, d0d, mine, theirs){
  const t = d0(), out = [], mi = withM(M, () => info(mine, d0d));
  for (let d = 1; d <= M.days; d++) {
    if (d === d0d) continue;
    const dt = new Date(M.y, M.m, d); if ((dt - t) / DAY < 3) continue;
    const a = me[2][d - 1], b = q[2][d - 1]; if (!a || !b) continue;
    const ai = withM(M, () => info(a, d)), bi = withM(M, () => info(b, d));
    // วันคืนต้องสลับบทกัน: วันนั้นคนที่หยุดวันนี้ต้องทำงาน คนที่ทำงานวันนี้ต้องหยุด
    if (rest(mi)) { if (!(['M','A','N'].includes(ai.kind) && ['off','hol'].includes(bi.kind))) continue; }
    else { if (!(['off','hol'].includes(ai.kind) && ['M','A','N'].includes(bi.kind))) continue; }
    const D0 = new Date(M.y, M.m, d0d);
    const bm = checkMulti(st.id, [{dt:D0, code:theirs}, {dt, code:b}]);
    if (bm.length) continue;
    const bq = checkMulti(q[0], [{dt:D0, code:mine}, {dt, code:a}]);
    if (bq.length) continue;
    out.push({dt, a, b, ai, bi});
  }
  return out;
}
function swapList(dt){
  const M = MONTHS.find(m => m.y === dt.getFullYear() && m.m === dt.getMonth()); if (!M) return [];
  const d = dt.getDate(), me = M.byId[st.id]; if (!me) return [];
  const mine = me[2][d - 1], mi = withM(M, () => info(mine, d));
  const out = [];
  M.people.forEach(q => {
    if (q[0] === st.id) return;
    if (!!q.tas !== !!me.tas) return;   // TAS แลกกับ TAS, TA แลกกับ TA
    if (!!q.lc !== !!me.lc) return;     // LC แลกกับ LC เท่านั้น
    const theirs = q[2][d - 1], ti = withM(M, () => info(theirs, d));
    if (!theirs || theirs === mine) return;
    if (!['M','A','N','off','hol'].includes(ti.kind) || !['M','A','N','off','hol'].includes(mi.kind)) return;
    if (rest(mi) && rest(ti)) return;
    if (ti.kind === mi.kind && ti.loc === mi.loc && ti.time === mi.time) return;
    const bad = checkPerson(st.id, dt, theirs).map(x => 'เรา: ' + x).concat(checkPerson(q[0], dt, mine).map(x => first2(q[1]) + ': ' + x));
    const two = rest(mi) !== rest(ti);
    let pay = null;
    if (two && !bad.length) { pay = paybackDays(M, me, q, d, mine, theirs); if (!pay.length) bad.push('ไม่มีวันแลกคืนในเดือนนี้ที่ไม่ติดกติกา'); }
    out.push({q, theirs, ti, bad, two, pay});
  });
  out.sort((a, b) => a.bad.length - b.bad.length || shiftOrder(a.ti.kind) - shiftOrder(b.ti.kind) || a.q[1].localeCompare(b.q[1], 'th'));
  return out;
}
/* แต้มแลกกะ (ตามที่มดแจ้ง 30 พ.ย. 69): แลกในวันเดียวกัน เปลี่ยนจุดหรือเปลี่ยนกะ เช่น เช้าไปบ่าย นับ 1 แต้ม
   แลกที่มีวันหยุดเกี่ยวข้อง นับ 2 แต้ม ถึง 3 แต้มยังไม่หักเงิน ครบ 4 แต้มเมื่อไหร่ถูกหักเบี้ยภาระงาน
   น้องบันทึกเองหลังแลกจริง เก็บไว้ในเครื่อง dutySwapLog */
const PT_FREE = 3;
/* เดือนที่ยำกะแล้ว (มดส่งไฟล์หลังยำ) แลกกะนับแต้ม เดือนที่ยังไม่ยำ แลกกันได้ไม่นับแต้ม ดูจาก yam.json */
let YAM = null;
try { fetch('yam.json?v=' + Date.now()).then(r => r.ok ? r.json() : null).then(j => { if (j && Array.isArray(j.final)) YAM = new Set(j.final); }).catch(() => {}); } catch(e){}
function isFinal(M){ if (!M || M.prelim) return false; return YAM ? YAM.has(M.key) : true; }
function swapLog(){ return getJ('dutySwapLog', []).filter(x => x && x.date); }
function ptsMonth(y, m){ return swapLog().filter(x => { const d = fromDk(x.date); return d.getFullYear() === y && d.getMonth() === m; }).reduce((a, x) => a + (+x.pts || 0), 0); }
function ptMeter(y, m, add){
  const used = ptsMonth(y, m), after = used + (add || 0);
  const dots = Array.from({length:Math.max(4, after)}, (_, k) => `<i class="${k < used ? 'u' : k < after ? 'n' : ''}${k >= PT_FREE ? ' over' : ''}"></i>`).join('');
  const msg = used > PT_FREE ? `เกิน ${PT_FREE} แต้มแล้ว เดือนนี้ถูกหักเบี้ยภาระงาน` : used === PT_FREE ? 'ครบ 3 แต้มแล้ว แลกอีกครั้งเดียวก็ถูกหักเงิน' : `เหลืออีก ${PT_FREE - used} แต้ม ยังไม่ถูกหักเงิน`;
  return `<div class="cp-pt${used > PT_FREE ? ' bad' : used === PT_FREE ? ' warn' : ''}"><div><small>แต้มแลกกะ ${TH_F[m]}</small><b>${used} แต้ม</b><span>${msg}</span></div><div class="cp-ptd">${dots}</div></div>`;
}
function openSwap(pre){
  const t = d0();
  let sel = pre || null, flt = 'ok', qv = '';
  // วันให้เลือก: ตั้งแต่วันนี้ถึงสิ้นเดือนสุดท้ายที่มีไฟล์ ข้ามเดือนได้ ใช้เดือนที่มีไฟล์ตาราง (รวมตารางล่วงหน้าที่ยังไม่ยำ) ไม่ใช้เดือนที่แอปเดาจากวงหมุนกะ
  const days = timeline(st.id).filter(e => !e.none && !e.M.auto && e.dt >= t);
  const at = dt => days.find(e => sameDay(e.dt, dt));
  if (!sel || !at(sel)) { const w = days.find(e => (e.dt - t) / DAY >= 3 && work(e.i)); sel = (w || days.find(e => (e.dt - t) / DAY >= 3) || days[0] || {}).dt || null; }
  const body = page('เช็คก่อนแลกกะ', 'ดูว่าแลกกับใครได้ ไม่ติดกติกา', '');
  const draw = () => {
    if (!sel) { body.innerHTML = '<div class="empty">ยังไม่มีตารางวันที่แลกได้</div>'; return; }
    const E0 = at(sel), mine = E0.code, mi = E0.i;
    const late = (sel - t) / DAY < 3;
    const L = swapList(sel), okN = L.filter(x => !x.bad.length).length;
    const show = L.filter(x => (flt === 'ok' ? !x.bad.length : true) && (!qv || x.q[1].includes(qv) || x.q[0].startsWith(qv)));
    body.innerHTML = `
      <div class="cp-days" id="cpdays">${days.map((e, n) => { const x = e.dt, i = e.i, nm = x.getDate() === 1 || n === 0; return `<button type="button" data-k="${dk(x)}" class="${sameDay(x, sel) ? 'on' : ''}" style="--c:${SH_COL[i.kind] || '#ccc'};--s:${SH_SOFT[i.kind] || '#eee'};--t:${SH_TXT[i.kind] || '#5E5260'}"><small>${nm ? TH_S[x.getMonth()] : DNS[x.getDay()]}</small><b>${x.getDate()}</b><i>${SH_WORD[i.kind] || ''}</i></button>`; }).join('')}</div>
      <section class="card cp-mine" style="--c:${SH_COL[mi.kind]};--s:${SH_SOFT[mi.kind]};--t:${SH_TXT[mi.kind]}">
        <div><small>${esc(thDW(sel))} เราอยู่</small><b>${esc(short(mine))}</b><span>${esc(mi.name)}${mi.time ? ' ' + esc(mi.time) + ' น.' : ''}${mi.loc ? ' ' + esc(mi.loc) : ''}</span></div>
        ${mascot(late ? 'tired' : 'wink', 58)}
      </section>
      ${late ? '<div class="cp-late">วันนี้เหลือไม่ถึง 3 วันแล้ว แลกกะ Online ไม่ทัน ถ้าจำเป็นจริงให้คุยกับ TAS</div>' : ''}
      ${isFinal(E0.M) ? `<div class="cp-rule"><div class="cp-rdots"><i></i><i></i><i></i><i class="over"></i></div><div><b>อย่าลืมแต้มแลกกะนะ</b><span>แลกวันเดียวกัน เปลี่ยนจุดหรือเช้าไปบ่าย <em>1 แต้ม</em> แลกที่มีวันหยุด <em>2 แต้ม</em></span><span>ถึง 3 แต้มยังไม่หักเงิน ครบ 4 แต้มเมื่อไหร่ถูกหักเบี้ยภาระงาน</span></div></div>` : `<div class="cp-rule pre"><div class="cp-rdots"><i></i><i></i><i></i><i></i></div><div><b>${esc(TH_F[E0.M.m])} ยังไม่ยำกะ แลกกันได้ไม่นับแต้ม</b><span>ตกลงแลกกันไว้แล้วแจ้ง TAS ก่อนยำกะ พอ TAS ยำกะเสร็จ Duty จะนิ่ง แลกหลังจากนั้นถึงจะเริ่มนับแต้ม</span><span>ยังต้องเช็คกติกาต่อกะ พักให้ครบ และไม่ทำงานติดกันเกิน 8 วันเหมือนเดิม</span></div></div>`}
      <div class="cp-tabs"><button type="button" data-f="ok" class="${flt === 'ok' ? 'on' : ''}">แลกได้ ${okN} คน</button><button type="button" data-f="all" class="${flt === 'all' ? 'on' : ''}">ดูทั้งหมด ${L.length} คน</button></div>
      <div class="cp-search">${I('search')}<input id="cpsq" type="search" placeholder="หาชื่อเพื่อน" value="${esc(qv)}" autocomplete="off"></div>
      <div class="cp-swl">${show.slice(0, 60).map(x => `<div class="cp-sw${x.bad.length ? ' no' : ''}">
          <span class="av sm">${esc(initial(x.q[1]))}</span>
          <div class="cp-swn"><b>${esc(x.q[1])}</b><small>${x.bad.length ? esc(x.bad.join(' / ')) : esc(x.two ? (rest(mi) ? 'เราทำแทน แล้วเพื่อนทำคืนให้วัน' : 'เพื่อนทำแทน แล้วเราทำคืนในวันหยุดของเรา') + ' ' + x.pay.slice(0, 3).map(p => thDW(p.dt) + ' (' + short(rest(mi) ? p.a : p.b) + ')').join(', ') + (x.pay.length > 3 ? ' และอีก ' + (x.pay.length - 3) + ' วัน' : '') : (isFinal(E0.M) ? 'ไม่ติดกติกา แลกวันเดียวกัน นับ 1 แต้ม' : 'ไม่ติดกติกา แลกวันเดียวกัน'))}</small></div>
          <span class="cp-cd" style="--c:${SH_COL[x.ti.kind]};--s:${SH_SOFT[x.ti.kind]};--t:${SH_TXT[x.ti.kind]}">${esc(short(x.theirs))}${short(x.theirs) === SH_WORD[x.ti.kind] ? '' : '<i>' + SH_WORD[x.ti.kind] + '</i>'}</span>
          ${x.bad.length ? `<span class="cp-ok">${I('x')}</span>` : (isFinal(E0.M) ? `<span class="cp-save" title="แลกคู่นี้นับ ${x.two ? 2 : 1} แต้ม"><b>${x.two ? 2 : 1}</b><small>แต้ม</small></span>` : `<span class="cp-ok">${I('check')}</span>`)}</div>`).join('') || '<div class="empty">ไม่เจอคนที่แลกได้ในวันนี้ ลองกดดูทั้งหมด</div>'}</div>
      <p class="cp-note">เช็คการต่อกะ (ดึกแล้วต่อเช้าหรือบ่ายไม่ได้ บ่ายแล้วต่อเช้าไม่ได้) ระยะพักระหว่างกะ 10 ชม. ทำงานติดกันไม่เกิน 8 วัน และหยุดติดกันไม่เกิน 5 วัน จากตารางในแอป ยังไม่รวม OT และการแลกที่ทำไปแล้ว ยื่นขออนุมัติในระบบแลกกะ Online ตามเดิม แต้มแลกกะ แลกวันเดียวกันนับ 1 แต้ม แลกที่มีวันหยุดนับ 2 แต้ม ถึง 3 แต้มยังไม่หักเงิน ครบ 4 แต้มถูกหักเบี้ยภาระงาน</p>`;
    body.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { sel = fromDk(b.dataset.k); draw(); });
    body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { flt = b.dataset.f; draw(); });
    const sq = body.querySelector('#cpsq'); sq.oninput = () => { qv = sq.value.trim(); const pos = sq.selectionStart; draw(); const n = body.querySelector('#cpsq'); n.focus(); try { n.setSelectionRange(pos, pos); } catch(e){} };
    const on = body.querySelector('#cpdays .on'); if (on) on.scrollIntoView({inline:'center', block:'nearest'});
  };
  draw();
}

/* ---------- 4. นัดของฉัน ---------- */
function appts(){ return getJ('dutyAppt', []).filter(a => a && a.date && a.text); }
function apptState(a){
  const dt = fromDk(a.date), tl = timeline(st.id), k = idxOf(tl, dt);
  if (k < 0 || tl[k].none) return {st:'wait', t:'ยังไม่มีตารางวันนั้น'};
  const e = tl[k], i = e.i;
  if (rest(i)) return {st:'free', t:'วันนั้น' + (i.kind === 'al' ? 'ลาอยู่' : 'หยุด') + ' ไปได้สบาย', e};
  if (!work(i)) return {st:'free', t:'วันนั้นไม่มีกะ', e};
  const sp = span(e, i);
  let clash = true;
  if (a.time && sp) { const [h, m] = a.time.split(':').map(Number); const at = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), h, m); clash = at >= new Date(sp[0].getTime() - 3600e3) && at <= sp[1]; }
  else if (a.time && !sp) clash = true;
  // กะดึกเมื่อวานที่ลากมาถึงเช้าวันนี้
  if (!clash && a.time && k > 0) { const ps = span(tl[k - 1], tl[k - 1].i); if (ps) { const [h, m] = a.time.split(':').map(Number); const at = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate(), h, m); if (at <= ps[1]) clash = true; } }
  const tt = i.time ? ' ' + i.time + (i.end ? ' ถึง ' + i.end : '') + ' น.' : '';
  if (!a.time) return {st:'clash', t:'ตรงวันทำงาน ' + i.name + tt + ' ใส่เวลานัดด้วย จะเช็คได้ละเอียดขึ้น', e};
  return clash ? {st:'clash', t:'ชนกับ ' + i.name + (i.time ? ' ' + i.time + (i.end ? ' ถึง ' + i.end : '') + ' น.' : ''), e} : {st:'after', t:'วันทำงาน แต่ไม่ชนเวลากะ ' + (i.time ? i.time + (i.end ? ' ถึง ' + i.end : '') + ' น.' : ''), e};
}
function apptOnDay(d){ const k = dk(new Date(MONTH.y, MONTH.m, d)); return appts().filter(a => a.date === k); }
function openAppt(){
  const body = page('นัดของฉัน', 'ใส่นัดไว้ แอปบอกว่าชนกะไหม', '');
  const draw = () => {
    const t = d0(), L = appts().filter(a => fromDk(a.date) >= t).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
    const clash = L.filter(a => apptState(a).st === 'clash').length;
    body.innerHTML = `
      <div class="cp-hero">${mascot(clash ? 'wow' : 'happy', 74, clash ? '' : 'orange')}<div><b>${L.length ? (clash ? 'มีนัดชนกะ ' + clash + ' นัด' : 'นัดทุกนัดไม่ชนกะ') : 'ยังไม่มีนัด'}</b><span>${clash ? 'ลองเช็คแลกกะหรือวางแผนลาไว้แต่เนิ่นๆ นะ' : 'นัดหมอ ธุระ งานบ้าน ใส่ไว้ได้เลย'}</span></div></div>
      <section class="card sec cp-form">
        <label><span>วันที่</span><input type="date" id="apd" min="${dk(t)}" value="${dk(t)}"></label>
        <label><span>เวลา <small>ไม่ใส่ก็ได้</small></span><input type="time" id="apt"></label>
        <label class="full"><span>นัดอะไร</span><input type="text" id="apx" maxlength="40" placeholder="เช่น นัดหมอฟัน, ไปธนาคาร"></label>
        <button type="button" class="primary full" id="apgo">${I('calplus')}เพิ่มนัด</button>
      </section>
      <div class="cp-apl">${L.map(a => { const s = apptState(a), dt = fromDk(a.date); return `<div class="cp-ap ${s.st}">
          <div class="cp-apd"><small>${DNS[dt.getDay()]}</small><b>${dt.getDate()}</b><small>${TH_S[dt.getMonth()]}</small></div>
          <div class="cp-apn"><b>${esc(a.text)}${a.time ? ' <em>' + esc(a.time.replace(':', '.')) + ' น.</em>' : ''}</b><small>${esc(s.t)}</small>
            ${s.st === 'clash' && s.e && !s.e.M.prelim ? `<button type="button" class="link" data-swap="${esc(a.date)}">ดูว่าแลกกะกับใครได้ ${I('right')}</button>` : ''}</div>
          <button type="button" class="cp-del" data-del="${esc(a.id)}" aria-label="ลบนัดนี้">${I('x')}</button></div>`; }).join('')}</div>
      <p class="cp-note">นัดเก็บในมือถือเครื่องนี้เท่านั้น ไม่มีใครเห็น ถ้าใส่เวลา แอปจะเทียบกับเวลากะ เผื่อเวลาเดินทางก่อนเข้างาน 1 ชั่วโมง</p>`;
    body.querySelector('#apgo').onclick = () => {
      const date = body.querySelector('#apd').value, time = body.querySelector('#apt').value, text = body.querySelector('#apx').value.trim();
      if (!date || !text) { toast('ใส่วันที่และนัดอะไรก่อนนะ'); return; }
      const all = appts(); all.push({id:Date.now().toString(36), date, time, text}); setJ('dutyAppt', all.slice(-60));
      const s = apptState(all[all.length - 1]); toast(s.st === 'clash' ? 'เพิ่มนัดแล้ว นัดนี้ชนกะนะ' : 'เพิ่มนัดแล้ว');
      draw();
    };
    body.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { setJ('dutyAppt', appts().filter(a => a.id !== b.dataset.del)); draw(); });
    body.querySelectorAll('[data-swap]').forEach(b => b.onclick = () => openSwap(fromDk(b.dataset.swap)));
  };
  draw();
}

/* ---------- 5. ทั้งปี ---------- */
function openYear(){
  const Ms = sorted().filter(M => M.byId[st.id]), t = d0();
  const rows = Ms.map(M => {
    const q = M.byId[st.id]; let sq = '', w = 0, n = 0, r = 0;
    for (let d = 1; d <= M.days; d++) {
      const i = withM(M, () => info(q[2][d - 1], d)), dt = new Date(M.y, M.m, d);
      if (work(i)) w++; if (i.kind === 'N') n++; if (rest(i)) r++;
      sq += `<i class="${sameDay(dt, t) ? 'now' : ''}" style="background:${SH_COL[i.kind] || '#ddd'}" title="${d} ${esc(SH_WORD[i.kind] || '')}"></i>`;
    }
    return `<button type="button" class="cp-yr${M === MONTH ? ' cur' : ''}" data-key="${esc(M.key)}"><span class="cp-ym"><b>${esc(M.th)}</b><small>${esc(String(M.be))}</small>${M.prelim ? '<small>ล่วงหน้า</small>' : ''}</span><span class="cp-yg">${sq}</span><span class="cp-ys">ทำ ${w}<small>หยุด ${r}</small>${n ? '<small>ดึก ' + n + '</small>' : ''}</span></button>`;
  }).join('');
  const body = page('ปฏิทินทั้งปี', 'ทุกเดือนที่มีตารางในแอป', `
    <div class="cp-hero">${mascot('wink', 74, 'party')}<div><b>เห็นทุกเดือนในหน้าเดียว</b><span>แตะเดือนไหน เปิดปฏิทินเดือนนั้นเลย</span></div></div>
    <section class="card sec"><div class="cp-yrs">${rows}</div>
      <div class="cp-leg">${[['M','เช้า'],['A','บ่าย'],['N','ดึก'],['off','หยุด'],['al','ลา'],['trn','อบรม']].map(([k, l]) => `<span><i style="background:${SH_COL[k]}"></i>${l}</span>`).join('')}</div></section>
    <p class="cp-note">เดือนที่เขียนว่าล่วงหน้า เป็นตารางจากวงหมุนกะ อาจเปลี่ยนได้เมื่อตารางจริงออก</p>`);
  body.querySelectorAll('[data-key]').forEach(b => b.onclick = () => { const M = MONTHS.find(m => m.key === b.dataset.key); if (!M) return; closePage(); useMonth(M); st.focus = 1; st.dir = ''; render(); window.scrollTo({top:0}); });
}

/* ---------- 6. บอกที่บ้าน: รูปตารางเดือนนี้ ไว้ส่งให้ครอบครัว ---------- */
function famCells(p){
  const inf = cache(p), out = [];
  for (let d = 1; d <= MONTH.days; d++) { const i = inf[d - 1]; out.push({d, i, busy:work(i)}); }
  return out;
}
function openHome(p){
  const C = famCells(p), busy = C.filter(c => c.busy).length;
  let cells = ''; for (let k = 0; k < wd(1); k++) cells += '<span></span>';
  C.forEach(c => { cells += `<span class="cp-fc ${c.busy ? 'b' : 'f'}" style="--c:${SH_COL[c.i.kind]};--s:${SH_SOFT[c.i.kind]};--t:${SH_TXT[c.i.kind]}"><b>${c.d}</b><i>${c.busy ? esc(timeTxt(c.i)) : 'ว่าง'}</i></span>`; });
  const body = page('บอกที่บ้าน', 'ส่งตารางให้ครอบครัวดูง่ายๆ', `
    <section class="card cp-fam" id="cpfam">
      <div class="cp-fh"><div><small>${esc(MONTH.thFull)} 25${esc(MONTH.be)}</small><b>${esc(first2(p[1]))} ทำงานวันไหนบ้าง</b><span>ทำงาน ${busy} วัน ว่าง ${C.length - busy} วัน</span></div>${mascot('happy', 70, 'heart')}</div>
      <div class="cp-mh">${DN.map(x => `<span>${x}</span>`).join('')}</div><div class="cp-fg">${cells}</div>
      <div class="cp-leg"><span><i style="background:${SH_COL.M}"></i>เช้า</span><span><i style="background:${SH_COL.A}"></i>บ่าย</span><span><i style="background:${SH_COL.N}"></i>ดึก</span><span><i style="background:${SH_COL.off}"></i>ว่าง</span></div>
    </section>
    <button type="button" class="primary" id="cpfs">${I('share')}บันทึกเป็นรูป ส่งให้ที่บ้าน</button>
    <p class="cp-note">เวลาเป็นเวลาตามกะ ไม่รวม OT ถ้าตารางเปลี่ยน ทำรูปใหม่ได้ตลอด</p>`);
  body.querySelector('#cpfs').onclick = () => saveHome(p);
}
function timeTxt(i){
  if (['M','A','N'].includes(i.kind) && i.time) return i.end ? i.time.replace(/\.00$/, '') + '-' + i.end.replace(/\.00$/, '') : i.time;
  return SH_WORD[i.kind] || '';
}
async function saveHome(p){
  const C = famCells(p), busy = C.filter(c => c.busy).length, rows = Math.ceil((wd(1) + C.length) / 7);
  const W = 1080, cw = 128, ch = 118, gx = (W - 7 * cw - 6 * 10) / 2, top = 430, H = top + 60 + rows * (ch + 10) + 190;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  try { await document.fonts.load('700 40px Mali'); await document.fonts.ready; } catch(e){}
  const F = (w, z) => `${w} ${z}px Mali, 'IBM Plex Sans Thai', sans-serif`;
  const rr = (X, Y, w, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); x.fill(); };
  rr(0, 0, W, H, 0, '#FFF9F3');
  const g = x.createLinearGradient(0, 0, W, 380); g.addColorStop(0, '#FFD9E7'); g.addColorStop(1, '#DCEBFB');
  rr(40, 40, W - 80, H - 80, 56, '#FFFFFF'); x.save(); x.beginPath(); x.roundRect ? x.roundRect(40, 40, W - 80, 330, [56, 56, 0, 0]) : x.rect(40, 40, W - 80, 330); x.clip(); x.fillStyle = g; x.fillRect(40, 40, W - 80, 330); x.restore();
  x.fillStyle = '#9C2F5E'; x.font = F(700, 38); x.fillText(MONTH.thFull + ' 25' + MONTH.be, 100, 130);
  x.fillStyle = '#3B2F3A'; { const tt = first2(p[1]) + ' ทำงานวันไหนบ้าง'; let z = 60; x.font = F(700, z); while (z > 36 && x.measureText(tt).width > W - 440) { z -= 2; x.font = F(700, z); } x.fillText(tt, 100, 210); }
  x.fillStyle = '#6C5F6A'; x.font = F(600, 36); x.fillText('ทำงาน ' + busy + ' วัน   ว่าง ' + (C.length - busy) + ' วัน', 100, 280);
  try { const sv = mascot('happy', 220, 'heart').replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/class="[^"]*"/, ''); const im = await loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(sv)); x.drawImage(im, W - 300, 110, 210, 210 * im.height / im.width || 210); } catch(e){}
  x.textAlign = 'center';
  DN.forEach((n, k) => { x.fillStyle = k === 0 || k === 6 ? '#D94C86' : '#8B7E89'; x.font = F(700, 30); x.fillText(n, gx + k * (cw + 10) + cw / 2, top + 30); });
  C.forEach((c, n) => {
    const pos = wd(1) + n, X = gx + (pos % 7) * (cw + 10), Y = top + 55 + Math.floor(pos / 7) * (ch + 10);
    rr(X, Y, cw, ch, 26, c.busy ? SH_SOFT[c.i.kind] : '#E4F6EC');
    x.fillStyle = c.busy ? SH_TXT[c.i.kind] : '#1D6B45'; x.font = F(700, 42); x.fillText(String(c.d), X + cw / 2, Y + 55);
    x.font = F(600, 24); x.fillStyle = c.busy ? '#3B2F3A' : '#1D6B45'; x.fillText(c.busy ? timeTxt(c.i) : 'ว่าง', X + cw / 2, Y + 95);
  });
  x.textAlign = 'left';
  let lx = 100; const ly = H - 150;
  [['เช้า', SH_COL.M], ['บ่าย', SH_COL.A], ['ดึก', SH_COL.N], ['ว่าง', SH_COL.off]].forEach(([t, c]) => { x.fillStyle = c; x.beginPath(); x.arc(lx + 14, ly - 10, 14, 0, 7); x.fill(); x.fillStyle = '#4A3D48'; x.font = F(600, 30); x.fillText(t, lx + 38, ly); lx += 38 + x.measureText(t).width + 50; });
  x.fillStyle = '#8B7E89'; x.font = F(500, 28); x.fillText('เวลาตามกะ ไม่รวม OT', 100, H - 95);
  x.fillStyle = '#D94C86'; x.font = F(700, 32); x.textAlign = 'right'; x.fillText('Duty ของฉัน', W - 100, H - 95); x.textAlign = 'left';
  cv.toBlob(async blob => {
    const name = 'ตารางให้ที่บ้าน-' + MONTH.thFull + '.png', file = new File([blob], name, {type:'image/png'});
    try { if (navigator.canShare && navigator.canShare({files:[file]})) { await navigator.share({files:[file], title:'ตารางงาน ' + MONTH.thFull}); return; } } catch(e){ if (e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast('บันทึกรูปแล้ว');
  }, 'image/png');
}

/* ---------- หน้าเต็มจอ ---------- */
let pageEl = null;
function page(title, sub, html){
  layer.innerHTML = `<div class="fpage cp-page" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <div class="fphead"><button class="iconbtn" id="cpx" type="button" aria-label="ปิด">${I('left')}</button><div><b>${esc(title)}</b><small>${esc(sub)}</small></div></div>
    <div class="fpbody" id="cpbody">${html}</div></div>`;
  pageEl = layer.firstElementChild;
  document.getElementById('cpx').onclick = () => { closePage(); render(); };
  return document.getElementById('cpbody');
}
function closePage(){ layer.innerHTML = ''; pageEl = null; }

/* ---------- ชิ้นที่ใส่ในหน้าปฏิทิน ---------- */
window.cpCell = function(d){
  if (!cpOn() || !MONTH) return '';
  let h = '';
  try {
    if (friends().length) { const C = cpCell.cache && cpCell.cache.key === MONTH.key + friends().join() ? cpCell.cache : (cpCell.cache = {key:MONTH.key + friends().join(), C:commonDays(MONTH)}); if (C.C.all.has(d)) h += '<span class="cp-hrt">' + heart(14) + '</span>'; }
    if (isBday(new Date(MONTH.y, MONTH.m, d))) h += '<span class="cp-cake">' + CAKE + '</span>';
    else { const me = MONTH.byId[st.id]; if (me && me.alInfo && me.alInfo[d]) h += '<span class="cp-cake cp-palm">' + PALM + '</span>'; }
    { const me = MONTH.byId[st.id]; if (me && me.otInfo && me.otInfo[d]) h += '<span class="cp-otb">OT</span>'; else if (me && me.mvInfo && me.mvInfo[d]) h += '<span class="cp-otb mv">ปรับ</span>'; }
    const A = apptOnDay(d); if (A.length) { const clash = A.some(a => apptState(a).st === 'clash'); h += `<span class="cp-pin${clash ? ' x' : ''}"></span>`; }
  } catch(e) {}
  return h;
};
window.cpTiles = function(p){
  if (!cpOn() || !p) return '';
  let sub = {};
  try {
    const L = longPlans(); sub.long = L.length ? 'ลา ' + L[0].k + ' ได้หยุด ' + L[0].len + ' วัน' : 'หาช่วงหยุดยาว';
    const fr = friends(); sub.pal = fr.length ? 'ตรงกัน ' + commonDays(MONTH).all.size + ' วัน' : 'เลือกเพื่อนสูงสุด 3 คน';
    const A = appts().filter(a => fromDk(a.date) >= d0()), cl = A.filter(a => apptState(a).st === 'clash').length;
    sub.appt = A.length ? (cl ? 'ชนกะ ' + cl + ' นัด' : A.length + ' นัด ไม่ชนกะ') : 'ใส่นัด เช็คว่าชนกะ';
    sub.clash = cl;
    if (otxOn()) { const mo = otxMine(), op = otxOpen().length; sub.otx = mo.ot.length ? 'ฉันมี OT ' + mo.ot.length + ' วัน' : op ? 'OT ว่าง ' + op + ' Duty' : 'ดู OT ที่ยังว่าง'; }
  } catch(e) { sub = {}; }
  const T = [
    ['long', 'หยุดยาว', sub.long || '', '#E3F6EC'],
    ['pal', 'หยุดตรงกับเพื่อน', sub.pal || '', '#FFE8F1'],
    ...(d0().getDay() === 5 ? [['time', 'เช็คเวลาเข้างาน', 'วันศุกร์ เช็คขาดลามาสาย', '#E6F6EE']] : []),
    ['swap', 'เช็คก่อนแลกกะ', 'ใครแลกได้บ้าง', '#FFF4DA'],
    ...(otxOn() && !(ALL[st.id] || {}).lc ? [['otx', 'OT ว่าง', sub.otx || '', '#FFEFF6']] : []),
    ['appt', 'นัดของฉัน', sub.appt || '', '#FFEFE4'],
    ['year', 'ทั้งปี', 'ทุกเดือนในหน้าเดียว', '#EEE9FD']
  ];
  return `${alCard()}<div class="sec-h fade cp-hd"><h2>วางแผนวันหยุดและกะ</h2></div><section class="cp-tiles fade" aria-label="ตัวช่วยปฏิทิน">${T.map(([k, t, s, bg], n) => `<button type="button" class="cp-tile" data-cp="${k}" style="--bg:${bg};--i:${n}"><span class="cp-ic">${k === 'otx' ? OTI : k === 'time' ? CLK : k === 'fx' ? FXI : k === 'gm' ? GMI : ICO[k]}</span><b>${t}</b><small>${esc(s)}</small>${k === 'appt' && sub.clash ? '<em class="cp-dot"></em>' : ''}${k === 'fx' && fxPending() ? '<em class="cp-dot"></em>' : ''}</button>`).join('')}</section>`;
};
window.cpBind = function(p){
  if (!cpOn()) return;
  cpCell.cache = null;
  document.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => {
    try { sfx && sfx('pop'); } catch(e){}
    const k = b.dataset.cp;
    if (k === 'long') openLong(); else if (k === 'pal') openPals(); else if (k === 'swap') openSwap(); else if (k === 'appt') openAppt(); else if (k === 'year') openYear(); else if (k === 'home') openHome(p); else if (k === 'otx') openOTX(); else if (k === 'time') openTimeChk(); else if (k === 'fx') openFx(); else if (k === 'gm') openGm();
  });
  document.querySelectorAll('[data-cpx]').forEach(b => b.onclick = async () => {
    if (b.dataset.cpx === 'bday') { openBday(); return; }
    if (b.dataset.cpx === 'al') { openAL(); return; }
    const ok = await startShake(); showLuck();
    if (ok && !b.dataset.told) { b.dataset.told = '1'; setTimeout(() => toast('ต่อไปเขย่ามือถือในหน้าปฏิทินได้เลย'), 600); }
  });
  bdayParty(); alParty(); timeFriday();
};

/* ---------- 7. ท้องฟ้าตามกะ บนหัวปฏิทิน ---------- */
function todayKind(){
  if (!MONTH || !todayInMonth()) return '';
  const q = MONTH.byId[st.id]; if (!q) return '';
  const i = cache(q)[todayInMonth() - 1]; if (!i) return '';
  return ['M','A','N'].includes(i.kind) ? i.kind : rest(i) ? 'R' : '';
}
const SKY = {
  M:'<i class="sun"></i><i class="ray"></i><b class="cl a"></b><b class="cl b"></b>',
  A:'<i class="sun"></i><b class="cl a"></b><b class="bird a"></b><b class="bird b"></b>',
  N:'<i class="moon"></i>' + [12,26,38,52,63,74,86,47,33].map((x, k) => `<i class="st" style="left:${x}%;top:${[18,40,14,30,10,44,22,58,62][k]}%;--d:${k * .37}s"></i>`).join(''),
  R:'<b class="cl a"></b><b class="cl b"></b><b class="cl c"></b><b class="bird a"></b><b class="bird b"></b><b class="bird c"></b>'
};
window.CP_SKY = () => SKY;
const SKY_TXT = {M:'เช้านี้ฟ้าใส สู้ๆ นะ', A:'บ่ายนี้ฟ้าสีส้มสวยเลย', N:'คืนนี้ดาวเต็มฟ้า ดูแลตัวเองด้วย', R:'วันหยุด เมฆลอยสบายๆ'};
if (typeof window.monthHead === 'function') {
  const mh0 = window.monthHead;
  window.monthHead = function(p){
    const h = mh0(p); if (!cpOn()) return h;
    const k = todayKind(); if (!k) return h;
    return h.replace(/^(<div class="mhd[^"]*)"/, `$1 cp-skyon cp-k${k}"`).replace('<span class="mst">', `<span class="cp-sky" aria-hidden="true">${SKY[k]}</span><span class="cp-skyt">${SKY_TXT[k]}</span><span class="mst">`);
  };
}

/* ---------- 8. นับวันถึงวันหยุด เป็นรถไฟฟ้าวิ่งเข้าสถานี ---------- */
const TRAIN = '<svg viewBox="0 0 64 30" width="56" height="27" aria-hidden="true"><rect x="2" y="4" width="58" height="19" rx="9" fill="#F06CA2"/><rect x="2" y="4" width="58" height="6" rx="3" fill="#FF9CC2"/><rect x="40" y="9" width="16" height="8" rx="3" fill="#BFE3FA"/><rect x="10" y="10" width="7" height="7" rx="2" fill="#fff"/><rect x="21" y="10" width="7" height="7" rx="2" fill="#fff"/><rect x="31" y="10" width="6" height="7" rx="2" fill="#fff"/><circle cx="56" cy="19" r="2" fill="#FFD877"/><rect x="12" y="23" width="12" height="5" rx="2.5" fill="#7A6C78"/><rect x="38" y="23" width="12" height="5" rx="2.5" fill="#7A6C78"/><path d="M48 13q2 2 4 0" stroke="#3B2F3A" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';
const STATION = '<span class="flag cp-stn"><svg width="40" height="34" viewBox="0 0 40 34" aria-hidden="true"><path d="M6 33V14M34 33V14" stroke="#9A8FA0" stroke-width="2.4" stroke-linecap="round"/><rect x="2" y="2" width="36" height="14" rx="6" fill="#2E9E64"/><text x="20" y="12.5" font-size="8.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Mali,sans-serif">วันหยุด</text></svg></span>';
if (typeof window.countdownHTML === 'function') {
  const cd0 = window.countdownHTML;
  window.countdownHTML = function(){
    const h = cd0(); if (!cpOn() || !h) return h;
    const out = h.replace(/<span class="run" style="left:(\d+)%">[\s\S]*?<\/svg><\/span>/, (m, x) => `<span class="run cp-train" style="left:${x}%">${TRAIN}</span>`)
               .replace(/<span class="flag">[\s\S]*?<\/svg><\/span>/, STATION)
               .replace('<section class="cd fade">', '<section class="cd fade cp-cd">');
    const left = /อีก <em>(\d+) วัน<\/em>/.exec(h);
    if (left && +left[1] <= 1) setTimeout(beepOnce, 900);
    return out;
  };
}
function beepOnce(){
  const k = 'dutyBeep-' + dk(d0()); try { if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, '1'); } catch(e){}
  const tr = document.querySelector('.cp-train'); if (tr) { tr.classList.remove('honk'); void tr.offsetWidth; tr.classList.add('honk'); }
  try { if (!sndOn()) return; const ac = sndCtx(); if (!ac) return; const t = ac.currentTime + .05; tone(ac, t, 880, 0, .16, 'square', .07); tone(ac, t + .22, 880, 0, .22, 'square', .07); } catch(e){}
}

/* ---------- 9. วันเกิดของฉัน ---------- */
function bday(){ try { return localStorage.getItem('dutyBday') || ''; } catch(e) { return ''; } }
function isBday(dt){ const b = bday(); return !!b && b === String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
const CAKE = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="4" y="11" width="16" height="9" rx="3" fill="#FFD1E1"/><path d="M4 14q2 2 4 0t4 0 4 0 4 0" stroke="#F06CA2" stroke-width="1.8" fill="none"/><rect x="11" y="6" width="2" height="5" rx="1" fill="#8CC8F2"/><path d="M12 2.5q2 2 0 3.5q-2-1.5 0-3.5z" fill="#FFB13B"/></svg>';
function openBday(){
  const b = bday(), [bm, bd] = b ? b.split('-').map(Number) : [0, 0];
  const body = page('วันเกิดของฉัน', 'ถึงวันแล้วปฏิทินจะฉลองให้', `
    <div class="cp-hero">${mascot('love', 74, 'party')}<div><b>${b ? 'วันเกิดของเราคือ ' + bd + ' ' + TH_F[bm - 1] : 'บอกน้องชมพูหน่อย เกิดวันไหน'}</b><span>ถึงวันนั้นช่องในปฏิทินจะมีเค้ก แล้วมีพลุเล็กๆ ตอนเปิดแอป</span></div></div>
    <section class="card sec cp-form">
      <label><span>วันที่</span><select id="bdd">${Array.from({length:31}, (_, k) => `<option value="${k + 1}"${k + 1 === bd ? ' selected' : ''}>${k + 1}</option>`).join('')}</select></label>
      <label><span>เดือน</span><select id="bdm">${TH_F.map((m, k) => `<option value="${k + 1}"${k + 1 === bm ? ' selected' : ''}>${m}</option>`).join('')}</select></label>
      <button type="button" class="primary full" id="bdgo">${I('gift')}บันทึกวันเกิด</button>
      ${b ? '<button type="button" class="link full" id="bdrm">ลบวันเกิดออก</button>' : ''}
    </section>
    <p class="cp-note">เก็บแค่วันกับเดือนไว้ในมือถือเครื่องนี้ ไม่ถามปีเกิด ไม่มีใครเห็นจนกว่าเราจะกดให้เมืองช่วยฉลองเอง</p>${b && window.TOWN && TOWN.bdAsk && TOWN.can() && TOWN.kit.wallet().in ? '<button type="button" class="primary full" id="bdtw">ให้เมืองฉลองวันเกิดให้</button>' : ''}`);
  body.querySelector('#bdgo').onclick = () => {
    const d = +body.querySelector('#bdd').value, m = +body.querySelector('#bdm').value;
    if (d > new Date(2024, m, 0).getDate()) { toast('เดือนนี้ไม่มีวันที่ ' + d + ' นะ'); return; }
    try { localStorage.setItem('dutyBday', String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0')); } catch(e){}
    toast('จำวันเกิดไว้แล้ว'); try { confettiBurst(); } catch(e){} openBday();
  };
  const tw = body.querySelector('#bdtw'); if (tw) tw.onclick = () => TOWN.bdAsk();
  const rm = body.querySelector('#bdrm'); if (rm) rm.onclick = () => { try { localStorage.removeItem('dutyBday'); } catch(e){} openBday(); };
}
function bdayParty(){
  if (!cpOn() || !isBday(d0())) return;
  const k = 'dutyBdayShown-' + dk(d0()); try { if (localStorage.getItem(k)) return; localStorage.setItem(k, '1'); } catch(e){}
  setTimeout(() => {
    try { confettiBurst(); } catch(e){}
    pop(`<div class="cp-bdc">${mascot('love', 120, 'party')}<b>สุขสันต์วันเกิดนะ</b><span>ขอให้ปีนี้สุขภาพแข็งแรง ทำงานสนุก ได้หยุดยาวบ่อยๆ</span><button type="button" class="primary">ขอบคุณน้องชมพู</button></div>`, 'สุขสันต์วันเกิด');
  }, 1400);
}
function pop(html, label){
  const old = document.querySelector('.cp-bd'); if (old) old.remove();
  const box = document.createElement('div'); box.className = 'cp-bd'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', label);
  box.innerHTML = html;
  box.onclick = e => { if (e.target === box || e.target.tagName === 'BUTTON') box.remove(); };
  document.body.appendChild(box);
}

/* ---------- 10. เขย่ามือถือ ดูดวงประจำกะ ---------- */
const LUCK = {
  M:['เช้านี้ผู้โดยสารยิ้มให้เยอะ รับพลังบวกไปเต็มๆ','กาแฟแก้วแรกของวันจะอร่อยเป็นพิเศษ','วันนี้จะได้ยินคำว่าขอบคุณบ่อยกว่าปกติ','เช้านี้รถตรงเวลา ใจก็สบาย','มีคนแอบชมว่าเราแต่งกายเรียบร้อย'],
  A:['บ่ายนี้มีขนมรออยู่ที่ไหนสักแห่ง','แสงตอนเย็นวันนี้สวย อย่าลืมเงยหน้ามองฟ้า','บ่ายนี้จะได้ช่วยใครสักคน แล้วเขาจะจำเราไปอีกนาน','เพื่อนร่วมกะจะชวนคุยเรื่องตลก หัวเราะทั้งกะ','วันนี้เดินครบหมื่นก้าวแน่นอน'],
  N:['คืนนี้ดาวเยอะ ใจเย็นสบาย','กะดึกนี้มีของอร่อยรออยู่หลังเลิกงาน','เลิกงานแล้วจะได้นอนหลับลึก ฝันดีแน่นอน','เพื่อนกะดึกจะคอยดูแลกันดีมาก','เลิกงานเช้านี้ฟ้าจะสวยเป็นพิเศษ'],
  R:['วันหยุดนี้นอนตื่นสายได้เต็มที่','วันนี้เหมาะกับการกินของอร่อยแบบไม่ต้องคิด','จะได้คุยกับคนที่คิดถึงนานๆ','ออกไปเดินเล่นจะเจอของน่ารัก','วันนี้พักให้เต็มที่ พรุ่งนี้กลับมาสดใส'],
  '':['วันนี้ดวงดี ยิ้มเยอะๆ นะ','มีเรื่องดีๆ รออยู่ใกล้ๆ','วันนี้เหมาะกับการเริ่มอะไรใหม่ๆ']
};
const LUCKY = ['สีชมพู','สีฟ้า','สีเหลือง','สีเขียวมิ้นต์','สีม่วงลาเวนเดอร์','สีส้มพีช'];
function showLuck(){
  const k = todayKind(), L = LUCK[k] || LUCK[''], h = gHash(st.id + '|luck|' + dk(d0()));
  pop(`<div class="cp-bdc cp-luck"><span class="cp-lk">ดวงประจำ${k === 'R' ? 'วันหยุด' : k ? SHIFT[k] : 'วัน'}</span>${mascot('wink', 110, 'party')}<b>${esc(L[h % L.length])}</b><span>สีนำโชควันนี้ ${LUCKY[(h >>> 3) % LUCKY.length]} เลขนำโชค ${(h >>> 6) % 90 + 10}</span><small>ดูเล่นๆ ให้ยิ้มได้นะ วันนี้เขย่ากี่ทีก็ได้คำเดิม พรุ่งนี้มาดูใหม่</small><button type="button" class="primary">รับดวงดีไปเลย</button></div>`, 'ดวงประจำกะ');
  try { sfx('win'); } catch(e){}
  try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch(e){}
}
let shakeOn = false, lastShake = 0;
function onMotion(e){
  if (!cpOn() || st.tab !== 'cal' || document.querySelector('.cp-bd') || document.querySelector('.fpage')) return;
  const a = e.accelerationIncludingGravity || e.acceleration; if (!a) return;
  const f = Math.abs(a.x || 0) + Math.abs(a.y || 0) + Math.abs(a.z || 0), now = Date.now();
  if (f > 38 && now - lastShake > 2500) { lastShake = now; showLuck(); }
}
async function startShake(){
  if (shakeOn) return true;
  if (!window.DeviceMotionEvent) return false;
  try { if (typeof DeviceMotionEvent.requestPermission === 'function') { const r = await DeviceMotionEvent.requestPermission(); if (r !== 'granted') return false; } } catch(e) { return false; }
  window.addEventListener('devicemotion', onMotion); shakeOn = true;
  return true;
}
// Android ไม่ต้องขออนุญาต ฟังการเขย่าได้เลย ส่วน iPhone ต้องกดปุ่มครั้งแรกก่อน
try { if (window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission !== 'function') { window.addEventListener('devicemotion', onMotion); shakeOn = true; } } catch(e){}

window.cpBdayBtn = function(){
  if (!cpOn()) return '';
  const b = bday(); let bt = 'ใส่วันเกิด';
  if (b) { const [m, d] = b.split('-').map(Number); bt = isBday(d0()) ? 'วันนี้วันเกิดเรา' : 'เกิด ' + d + ' ' + TH_S[m - 1]; }
  return `<button type="button" class="calbtn" data-cpx="bday">${CAKE}${esc(bt)}</button>`;
};
/* เสี่ยงดวงประจำกะ ย้ายไปอยู่มุมน้องชมพูในหน้าวันนี้ */
window.cpLuck = async function(){ await startShake(); showLuck(); };
/* ---------- 11. ลาพักร้อนที่อนุมัติแล้ว ---------- */
const PALM = '<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M12 22V11" stroke="#B9803F" stroke-width="2.4" stroke-linecap="round"/><path d="M12 11C9 6 5 7 3 9c3-1 6 0 9 2zM12 11c3-5 7-4 9-2-3-1-6 0-9 2zM12 11c-1-5 1-8 4-9-2 2-3 5-4 9z" fill="#4FBF85"/><circle cx="13.5" cy="12" r="1.6" fill="#B9803F"/><path d="M5 22h14" stroke="#F3C77A" stroke-width="2.4" stroke-linecap="round"/></svg>';
const BAG = '<svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true"><rect x="10" y="14" width="28" height="26" rx="7" fill="#FF9CC2"/><rect x="10" y="14" width="28" height="9" rx="4" fill="#FFB6CF"/><path d="M19 14v-4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v4" stroke="#B0296F" stroke-width="3" fill="none"/><rect x="16" y="26" width="16" height="3" rx="1.5" fill="#fff" opacity=".7"/><circle cx="16" cy="42" r="3" fill="#7A6C78"/><circle cx="32" cy="42" r="3" fill="#7A6C78"/><circle cx="31" cy="19" r="3" fill="#FFD877"/></svg>';
function myAL(){
  const t = d0(), out = [];
  sorted().forEach(M => { const p = M.byId[st.id]; if (!p || !p.alInfo) return; Object.keys(p.alInfo).forEach(d => { const dt = new Date(M.y, M.m, +d); out.push({dt, M, d:+d, a:p.alInfo[d], from:(p.alFrom || {})[d] || p.alInfo[d].duty}); }); });
  return out.sort((x, y) => x.dt - y.dt).filter(x => x.dt >= t);
}
function apprTxt(s){ const m = /^(\d{1,2})-(\d{1,2})-(\d{4})$/.exec(String(s || '')); return m ? +m[1] + ' ' + TH_S[+m[2] - 1] + ' ' + ((+m[3] + 543) % 100) : String(s || ''); }
function alCard(){
  const L = myAL(); if (!L.length) return '';
  const t = d0(), n = Math.round((L[0].dt - t) / DAY);
  if (n > 60) return '';
  const days = L.filter(x => (x.dt - L[0].dt) / DAY < 14).slice(0, 4).map(x => thDW(x.dt)).join(', ');
  return `<button type="button" class="cp-al fade" data-cpx="al"><span class="cp-albag">${BAG}</span><span class="cp-alt"><small>ลาพักร้อนอนุมัติแล้ว</small><b>${n === 0 ? 'วันนี้พักร้อน เที่ยวให้สนุกนะ' : n === 1 ? 'พรุ่งนี้ได้พักร้อนแล้ว' : 'อีก ' + n + ' วัน ได้พักร้อนแล้ว'}</b><span>${esc(days)}</span></span><span class="cp-alsun"></span></button>`;
}
function openAL(){
  const L = myAL();
  const body = page('ลาพักร้อนของฉัน', 'ที่ TAS อนุมัติผ่าน K2 แล้ว', `
    <div class="cp-hero">${mascot('love', 74, 'heart')}<div><b>${L.length ? 'มีวันพักร้อน ' + L.length + ' วัน' : 'ยังไม่มีวันพักร้อนที่จะถึง'}</b><span>${L.length ? 'วางแผนเที่ยวได้เลย พักให้เต็มที่แล้วกลับมาสดใสนะ' : 'ลาพักร้อนต้องลงใน K2 ล่วงหน้าอย่างน้อย 3 วัน'}</span></div></div>
    <div class="cp-apl">${L.map(x => `<div class="cp-ap free"><div class="cp-apd"><small>${DNS[x.dt.getDay()]}</small><b>${x.dt.getDate()}</b><small>${TH_S[x.dt.getMonth()]}</small></div>
      <div class="cp-apn"><b>ลาพักร้อน AL ${PALM}</b><small>แทน Duty ${esc(x.from)}${x.a.tas ? ' อนุมัติโดย TAS ' + esc(x.a.tas) : ''}${x.a.appr ? ' เมื่อ ' + esc(apprTxt(x.a.appr)) : ''}</small></div></div>`).join('')}</div>
    <p class="cp-note">ข้อมูลจากรายการลาที่ TAS อนุมัติผ่าน K2 แล้ว ถ้าวันลาไม่ตรงกับในระบบ ให้ยึดตามระบบและแจ้ง TAS</p>`);
  return body;
}
function alParty(){
  if (!st.id) return;
  const L = myAL(); if (!L.length) return;
  const seen = new Set(getJ('dutyAlSeen', [])), fresh = L.filter(x => !seen.has(dk(x.dt)));
  if (!fresh.length) return;
  setJ('dutyAlSeen', [...seen, ...fresh.map(x => dk(x.dt))].slice(-80));
  setTimeout(() => {
    if (document.querySelector('.cp-bd') || document.querySelector('.fpage')) return;
    try { confettiBurst(); } catch(e){}
    const a = fresh[0].a;
    pop(`<div class="cp-bdc cp-alpop"><span class="cp-lk">ข่าวดีจ้า</span><div class="cp-alm">${mascot('love', 112, 'party')}<span class="cp-alb2">${BAG}</span></div><b>ลาพักร้อนอนุมัติแล้ว</b><span>${fresh.slice(0, 4).map(x => esc(thDW(x.dt))).join(', ')}${fresh.length > 4 ? ' และอีก ' + (fresh.length - 4) + ' วัน' : ''}</span><small>${a.tas ? 'อนุมัติโดย TAS ' + esc(a.tas) : ''}${a.appr ? ' เมื่อ ' + esc(apprTxt(a.appr)) : ''}</small><button type="button" class="primary">เย้ ไปเที่ยวกัน</button></div>`, 'ลาพักร้อนอนุมัติแล้ว');
    try { sfx('win'); } catch(e){}
  }, 1600);
}
if (typeof window.openSheet === 'function') {
  const os0 = window.openSheet;
  window.openSheet = function(p, d){
    os0(p, d);
    try {
      const a = p && p.alInfo && p.alInfo[d]; if (!a) return;
      const hero = layer.querySelector('.sheet .sec-h'); if (!hero) return;
      hero.insertAdjacentHTML('afterend', `<div class="cp-alsh">${PALM}<div><b>ลาพักร้อน อนุมัติแล้ว</b><small>แทน Duty ${esc((p.alFrom || {})[d] || a.duty)}${a.tas ? ' โดย TAS ' + esc(a.tas) : ''}${a.appr ? ' เมื่อ ' + esc(apprTxt(a.appr)) : ''}</small></div></div>`);
    } catch(e){}
  };
}
if (typeof window.start === 'function') {
  const st0 = window.start;
  window.start = function(){ st0.apply(this, arguments); alParty(); };
}


/* ---------- 12. OT ที่เปิด (OTX) กับโยกกำลังพล ---------- */
const OTI = '<svg viewBox="0 0 48 48"><circle cx="22" cy="25" r="14" fill="#fff" stroke="#F3B7CE" stroke-width="3"/><path d="M22 17v8l6 4" stroke="#B0296F" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="27" y="7" width="17" height="12" rx="5" fill="#FFD877"/><text x="35.5" y="16" font-size="8" font-weight="800" text-anchor="middle" fill="#6B4500">OT</text></svg>';
const otxOn = () => !!(window.OTX || (typeof OTX !== 'undefined' && OTX));
const otxData = () => (typeof OTX !== 'undefined' && OTX) || window.OTX || null;
function otxMonthTxt(){ const X = otxData(); if (!X || !X.month) return ''; const [y, m] = X.month.split('-').map(Number); return TH_S[m - 1] + ' ' + ((y + 543) % 100); }
function otxKind(code, dt){
  const M = MONTHS.find(x => x.y === dt.getFullYear() && x.m === dt.getMonth()); if (!M) return 'unk';
  try { return withM(M, () => info(code, dt.getDate())).kind || 'unk'; } catch(e) { return 'unk'; }
}
function otxMine(){
  const X = otxData(); if (!X || !st.id) return {ot:[], mv:[]};
  const t = d0(), f = x => fromDk(x.date) >= t;
  return {ot:(X.ot || []).filter(x => x.pid === st.id && f(x)), mv:(X.mv || []).filter(x => x.pid === st.id && f(x))};
}
function otxOpen(){
  const X = otxData(); if (!X) return [];
  const t = d0(); return (X.ot || []).filter(x => !x.name && x.duty && fromDk(x.date) >= t);
}
function otxCanTake(x){
  const dt = fromDk(x.date), M = MONTHS.find(m => m.y === dt.getFullYear() && m.m === dt.getMonth()), p = M && M.byId[st.id];
  if (!p || p.tas) return null;
  const cur = String(p[2][dt.getDate() - 1] || ''), i = withM(M, () => info(cur, dt.getDate()));
  if (/^AL/i.test(cur)) return {ok:false, t:'วันนี้ลาพักร้อน'};
  if (work(i)) return {ok:false, t:'วันนี้มีกะ ' + cur + ' อยู่แล้ว'};
  const bad = checkPerson(st.id, dt, x.duty);
  return bad.length ? {ok:false, t:bad[0]} : {ok:true, t:'วันนี้หยุด รับได้ไม่ติดกติกา'};
}
function otxRow(x, extra){
  const dt = fromDk(x.date), k = otxKind(x.duty || x.to, dt);
  return `<div class="cp-ap cp-otr" style="border-left-color:${SH_COL[k] || SH_COL.unk}"><div class="cp-apd"><small>${DNS[dt.getDay()]}</small><b>${dt.getDate()}</b><small>${TH_S[dt.getMonth()]}</small></div><div class="cp-apn">${extra}</div></div>`;
}
function openOTX(){
  const X = otxData(), mine = otxMine(), open = otxOpen(), t = d0();
  const upTxt = X && X.upto ? 'ข้อมูลถึงวันที่ ' + X.upto + ' ' + otxMonthTxt() : '';
  const chip = k => `<span class="cp-otk" style="background:${SH_SOFT[k] || SH_SOFT.unk};color:${SH_TXT[k] || SH_TXT.unk}">${SH_WORD[k] || '-'}</span>`;
  const myRows = [
    ...mine.ot.map(x => ({dt:fromDk(x.date), h:otxRow(x, `<b>ทำ OT Duty ${esc(x.duty)} ${chip(otxKind(x.duty, fromDk(x.date)))}</b><small>${esc(x.why || '')}${x.tas ? ' เปิด OT โดย TAS ' + esc(x.tas) : ''}</small>`)})),
  ].sort((a, b) => a.dt - b.dt).map(r => r.h).join('');
  const byDay = []; open.forEach(x => { const g = byDay.find(y => y.date === x.date); if (g) g.list.push(x); else byDay.push({date:x.date, list:[x]}); });
  const openRows = byDay.map(g => { const dt = fromDk(g.date), cs = g.list.map(x => ({x, c:otxCanTake(x), k:otxKind(x.duty, dt)})), okN = cs.filter(z => z.c && z.c.ok).length;
    const busy = cs.find(z => z.c && !z.c.ok && /มีกะ|ลาพักร้อน/.test(z.c.t));
    const head = g.list.length > 1 ? `ว่าง ${g.list.length} Duty เลือกรับได้ 1 Duty` : 'ว่าง 1 Duty';
    const st_ = busy ? `<span class="cp-otc no">${esc(busy.c.t)}</span>` : okN ? `<span class="cp-otc ok">${g.list.length === 1 ? 'วันนี้เราหยุด รับได้ไม่ติดกติกา' : okN === g.list.length ? 'วันนี้เราหยุด รับได้ทุก Duty' : 'วันนี้เราหยุด รับได้ ' + okN + ' Duty ที่มีเครื่องหมายถูก'}</span>` : cs[0].c ? `<span class="cp-otc no">${esc(cs[0].c.t)}</span>` : '';
    const chips = cs.map(z => `<span class="cp-otd${!busy && z.c && !z.c.ok ? ' no' : ''}" style="background:${SH_SOFT[z.k] || SH_SOFT.unk};color:${SH_TXT[z.k] || SH_TXT.unk}" title="${esc(z.x.why || '')}${!busy && z.c && !z.c.ok ? ' ' + esc(z.c.t) : ''}"><b>${esc(z.x.duty)}</b>${SH_WORD[z.k] || ''}${!busy && z.c ? (z.c.ok ? ' ✓' : '') : ''}</span>`).join('');
    const why = !busy && cs.some(z => z.c && !z.c.ok) ? `<small>${cs.filter(z => z.c && !z.c.ok).map(z => esc(z.x.duty) + ' ' + esc(z.c.t)).join(' ')}</small>` : '';
    return otxRow(g.list[0], `<b>${head}</b><div class="cp-otds">${chips}</div>${why}${st_}`); }).join('');
  page('OT ว่าง', upTxt || 'จากตารางของ TAS', `
    <div class="cp-hero">${mascot(open.length ? 'wink' : 'happy', 74, open.length ? undefined : 'heart')}<div><b>${open.length ? 'มี OT ว่างอยู่ ' + open.length + ' Duty ใน ' + new Set(open.map(x => x.date)).size + ' วัน' : 'ตอนนี้ OT มีคนรับครบแล้ว'}</b><span>${open.length ? 'สนใจรับ OT แจ้ง TAS ได้เลย แอปเช็คให้แล้วว่าวันไหนเรารับได้ไม่ติดกติกา' : 'ถ้ามี OT เปิดเพิ่ม จะขึ้นในหน้านี้'}</span></div></div>
    ${myRows ? `<h3 class="cp-oth">ของฉัน</h3><div class="cp-apl">${myRows}</div>` : ''}
    <h3 class="cp-oth">OT ที่ยังไม่มีคนรับ</h3>${openRows ? `<div class="cp-apl">${openRows}</div>` : '<p class="cp-note">ยังไม่มี OT ว่างในช่วงนี้</p>'}
    <p class="cp-note">${upTxt ? upTxt + ' ส่วนวันที่เหลือรอ TAS อัปเดต ' : ''}วันที่ทำ OT แอปเปลี่ยนในปฏิทินให้แล้ว ถ้าไม่ตรงกับในระบบให้ยึดตามระบบและแจ้ง TAS</p>`);
}
function otxNote(p, d){
  const o = p && p.otInfo && p.otInfo[d], m = p && p.mvInfo && p.mvInfo[d];
  if (o) return `<div class="cp-otsh">${OTI}<div><b>ทำ OT Duty ${esc(o.duty)}</b><small>เดิมเป็น ${esc((p.otFrom || {})[d] || 'วันหยุด')} ${esc(o.why || '')}${o.tas ? ' เปิด OT โดย TAS ' + esc(o.tas) : ''}</small></div></div>`;
  if (m) return `<div class="cp-otsh mv">${ICO.swap}<div><b>ปรับ Duty ${esc(m.from || '-')} เป็น ${esc(m.to || '-')}</b><small>${esc(m.why || '')}${m.tas ? ' แจ้งโดย TAS ' + esc(m.tas) : ''}</small></div></div>`;
  return '';
}
if (typeof window.openSheet === 'function') {
  const os1 = window.openSheet;
  window.openSheet = function(p, d){
    os1(p, d);
    try { const h = otxNote(p, d); if (!h) return; const hero = layer.querySelector('.sheet .sec-h'); if (hero) hero.insertAdjacentHTML('afterend', h); } catch(e){}
  };
}


/* ---------- 13. วันศุกร์ เช็คเวลาเข้างาน (ขาด ลา มาสาย) ---------- */
const TIME_LINK = '';   // ลิงก์ระบบลงเวลา ถ้ามีให้ใส่ตรงนี้
const CLK = '<svg viewBox="0 0 48 48"><rect x="9" y="7" width="30" height="36" rx="7" fill="#fff" stroke="#F3B7CE" stroke-width="3"/><rect x="15" y="13" width="18" height="6" rx="3" fill="#CFE6FB"/><path d="M16 26l4 4 7-8" stroke="#1D8A5B" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 35h16" stroke="#F3B7CE" stroke-width="3" stroke-linecap="round"/></svg>';
function tcDays(){   // วันทำงานและวันลา 7 วันล่าสุด ถึงวันนี้
  if (!st.id) return [];
  const tl = timeline(st.id), t = d0(), from = new Date(t); from.setDate(from.getDate() - 6);
  return tl.filter(e => e.dt >= from && e.dt <= t && !e.none && (work(e.i) || e.i.kind === 'al'));
}
const tcHM = x => String(x.getHours()).padStart(2, '0') + '.' + String(x.getMinutes()).padStart(2, '0');
function openTimeChk(){
  const D = tcDays(), ok = new Set(getJ('dutyTimeOK', []));
  const row = e => { const sp = span(e, e.i), k = dk(e.dt), on = ok.has(k), al = e.i.kind === 'al';
    return `<button type="button" class="cp-tcr${on ? ' on' : ''}" data-tc="${k}" aria-pressed="${on}"><div class="cp-apd"><small>${DNS[e.dt.getDay()]}</small><b>${e.dt.getDate()}</b><small>${TH_S[e.dt.getMonth()]}</small></div>
      <div class="cp-apn"><b>${al ? 'ลาพักร้อน AL' : esc(e.code)}</b><small>${al ? 'เช็คว่าในระบบขึ้นเป็นลา ไม่ใช่ขาดงาน' : sp ? 'เข้า ' + tcHM(sp[0]) + ' ออก ' + tcHM(sp[1]) + ' น. ' + esc(e.i.loc || '') : esc(e.i.name || '')}</small></div><span class="cp-tck">${on ? '✓' : ''}</span></button>`; };
  const left = D.filter(e => !ok.has(dk(e.dt))).length;
  const body = page('เช็คเวลาเข้างาน', '7 วันล่าสุด ถึงวันนี้', `
    <div class="cp-hero">${mascot('wink', 74)}<div><b>${D.length ? (left ? 'เหลือเช็คอีก ' + left + ' วัน' : 'เช็คครบทุกวันแล้ว เก่งมาก') : 'ช่วงนี้ไม่มีวันทำงาน'}</b><span>เปิดระบบลงเวลา ดูทีละวันว่าขึ้นเข้างานครบ ไม่ขึ้นขาดหรือมาสาย ตรงแล้วแตะวันนั้นให้ขึ้นเครื่องหมายถูก</span></div></div>
    <div class="cp-apl">${D.map(row).join('') || '<p class="cp-note">ไม่มีวันทำงานใน 7 วันที่ผ่านมา</p>'}</div>
    <div class="cp-tcw"><b>ถ้าเจอวันที่ไม่ตรง</b><span>แตะบัตรไม่ติด ระบบขึ้นขาดงาน หรือขึ้นมาสายทั้งที่มาทัน ให้แจ้ง TAS และขอแก้เวลาภายในสัปดาห์นี้เลย อย่ารอสิ้นเดือน ยิ่งช้ายิ่งแก้ยาก</span></div>
    ${TIME_LINK ? `<a class="cp-tcl" href="${esc(TIME_LINK)}" target="_blank" rel="noopener">เปิดระบบลงเวลา</a>` : ''}
    <p class="cp-note">เครื่องหมายถูกเก็บไว้ในมือถือเครื่องนี้ ไว้เตือนตัวเองเท่านั้น ไม่ได้ส่งไปที่ระบบหรือ TAS</p>`);
  body.querySelectorAll('[data-tc]').forEach(b => b.onclick = () => {
    const S = new Set(getJ('dutyTimeOK', [])), k = b.dataset.tc;
    if (S.has(k)) S.delete(k); else S.add(k);
    setJ('dutyTimeOK', [...S].slice(-60)); try { sfx('tap'); } catch(e){}
    const sc = body.scrollTop; openTimeChk(); const nb = document.getElementById('cpbody'); if (nb) nb.scrollTop = sc;
    if (!S.has(k)) return; const all = tcDays().every(e => S.has(dk(e.dt)));
    if (all) { try { confettiBurst(); sfx('win'); } catch(e){}
      const n = new Date(), fri = [5, 6, 0].includes(n.getDay()) && D.length;
      if (fri) { try { localStorage.setItem('dutyTimeDone', n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0')); } catch(e){} }
      toast(fri ? 'เช็คครบแล้ว รับตั๋วกาชา 2 ใบในเกมศึกรถไฟน้อยได้เลย' : 'เช็คครบแล้ว สัปดาห์นี้เวลาเป๊ะ'); }
  });
}
function timeFriday(){
  if (!st.id || d0().getDay() !== 5) return;
  const k = dk(d0()); if (getJ('dutyTimeFri', '') === k) return;
  const D = tcDays(); if (!D.length) return;
  setJ('dutyTimeFri', k);
  setTimeout(() => {
    if (document.querySelector('.cp-bd') || document.querySelector('.fpage')) { setJ('dutyTimeFri', ''); return; }
    pop(`<div class="cp-bdc cp-tcpop"><span class="cp-lk">วันศุกร์แล้ว</span><div class="cp-tcm">${CLK}</div><b>เช็คเวลาเข้างานกันหน่อย</b><span>สัปดาห์นี้ทำงาน ${D.length} วัน ลองเปิดระบบลงเวลาดูว่าไม่มีขาด ลา มาสาย ที่ผิด แตะบัตรไม่ติดวันไหน จะได้แก้ทันก่อนสิ้นเดือน</span><button type="button" class="primary" data-tcgo>เช็คเลย</button><button type="button" class="ghost">ไว้ทีหลัง</button></div>`, 'เช็คเวลาเข้างาน');
    const g = document.querySelector('[data-tcgo]'); if (g) g.addEventListener('click', () => setTimeout(openTimeChk, 50));
  }, 2600);
}
if (typeof window.start === 'function') {
  const st1 = window.start;
  window.start = function(){ st1.apply(this, arguments); timeFriday(); };
}


function fxPending(){ try { const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return localStorage.getItem("dutyTarotSeed_day") !== JSON.stringify(k) && localStorage.getItem("dutyTarotDay") !== JSON.stringify(k); } catch(e) { return false; } }
/* ---------- 14. หอดูดวง ไพ่ยิปซี (โหลด fortune.js ตอนเปิด) ---------- */
const FXI = '<svg viewBox="0 0 48 48"><rect x="9" y="8" width="20" height="32" rx="4" fill="#3B1E55" stroke="#E9C77B" stroke-width="2" transform="rotate(-10 19 24)"/><rect x="19" y="8" width="20" height="32" rx="4" fill="#2A1F4E" stroke="#E9C77B" stroke-width="2" transform="rotate(8 29 24)"/><path d="M30 16l1.6 4.4 4.4 1.6-4.4 1.6L30 28l-1.6-4.4-4.4-1.6 4.4-1.6z" fill="#F7E3AE" transform="rotate(8 29 24)"/></svg>';
let fxLoading = null;
function openFx(tab){
  if (window.openFortune) { window.openFortune(tab); return; }
  if (!fxLoading) fxLoading = new Promise((ok, no) => { ['tarot-art.js', 'tarot-mean.js'].forEach(f => { const a = document.createElement('script'); a.async = false; a.src = f + '?v=' + (window.APPV || Date.now() % 1e6); document.head.appendChild(a); }); const s = document.createElement('script'); s.async = false; s.src = 'fortune.js?v=' + (window.APPV || Date.now() % 1e6); s.onload = () => { const z = document.createElement('script'); z.src = 'seer.js?v=' + (window.APPV || Date.now() % 1e6); z.onload = z.onerror = () => { const y = document.createElement('script'); y.src = 'tarot2.js?v=' + (window.APPV || Date.now() % 1e6); y.onload = y.onerror = () => { const q = ['dream-pics.js', 'dream-data.js', 'dream.js', 'guru.js', 'siamsi2.js'].map(f => { const e = document.createElement('script'); e.async = false; e.src = f + '?v=' + (window.APPV || Date.now() % 1e6); return e; }); q[4].onload = q[4].onerror = ok; q.forEach(e => document.head.appendChild(e)); }; document.head.appendChild(y); }; document.head.appendChild(z); }; s.onerror = no; document.head.appendChild(s); });
  try { toast('กำลังเปิดหอดูดวง...'); } catch(e){}
  fxLoading.then(() => window.openFortune && window.openFortune(tab)).catch(() => { fxLoading = null; try { toast('เปิดไม่ได้ ลองเช็คอินเทอร์เน็ตแล้วลองใหม่'); } catch(e){} });
}
window.openFx = openFx; window.fxPending = fxPending;


/* ---------- 15. เกมกระดาน (โหลด games.js ตอนเปิด) ---------- */
const GMI = '<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="30" rx="6" fill="#F6E1C3" stroke="#C98A5A" stroke-width="2.4"/><path d="M15 10v30M24 10v30M33 10v30M6 20h36M6 30h36" stroke="#D9A877" stroke-width="1.4"/><circle cx="19" cy="25" r="6.5" fill="#F9A8C9" stroke="#E0699B" stroke-width="1.8"/><circle cx="17" cy="24" r="1" fill="#3B2340"/><circle cx="21" cy="24" r="1" fill="#3B2340"/><circle cx="31" cy="16" r="6" fill="#9CCBF5" stroke="#4E93D9" stroke-width="1.8"/><circle cx="29" cy="15" r="1" fill="#3B2340"/><circle cx="33" cy="15" r="1" fill="#3B2340"/></svg>';
let gmLoading = null;
function openGm(join){
  if (window.openGames) { window.openGames(join); return; }
  if (!gmLoading) gmLoading = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'games.js?v=' + (Date.now() % 1e6); s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  try { toast('กำลังเปิดเกม...'); } catch(e){}
  gmLoading.then(() => window.openGames && window.openGames(join)).catch(() => { gmLoading = null; try { toast('เปิดไม่ได้ ลองเช็คอินเทอร์เน็ตแล้วลองใหม่'); } catch(e){} });
}
window.openGm = openGm;
// ลิงก์ชวนเล่นจาก LINE เช่น ?room=K7PQ2
(function(){
  let code = ''; try { code = (new URLSearchParams(location.search).get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); } catch(e){}
  if (code.length !== 5) return;
  try { history.replaceState(null, '', location.pathname); } catch(e){}
  let n = 0; const wait = () => { n++; if (typeof st !== 'undefined' && st && st.id) { setTimeout(() => openGm(code), 600); return; } if (n < 600) setTimeout(wait, 500); };
  wait();
})();


/* ---------- 16. Planner 2570 ของฉัน (โหลด planner.js ตอนเปิด) ---------- */
let plLoading = null;
function openPl(){
  if (window.openPlanner) { window.openPlanner(); return; }
  if (!plLoading) { const ld = f => new Promise((ok, no) => { const s = document.createElement('script'); s.src = f + '?v=' + (Date.now() % 1e6); s.onload = ok; s.onerror = no; document.head.appendChild(s); }); plLoading = ld('planner-pro.js').catch(() => {}).then(() => ld('planner.js')); plLoading.catch(() => { plLoading = null; }); }
  try { toast('กำลังเปิด Planner...'); } catch(e){}
  plLoading.then(() => window.openPlanner && window.openPlanner()).catch(() => { plLoading = null; try { toast('เปิดไม่ได้ ลองเช็คอินเทอร์เน็ตแล้วลองใหม่'); } catch(e){} });
}
window.openPl = function(){ setJ('dutyPlSeen', 1); openPl(); };
const plUsed = has => has || !!getJ('dutyPlSeen', 0);
/* ---------- 17. แจ้งของใหม่ในแอป: เพิ่มรายการใน appnews.json บรรทัดเดียว แอปเด้งแนะนำให้เอง
   on วันที่ลง, pop วันแรกที่ให้เด้ง, until วันเลิกแจ้ง, go ปลายทาง (planner, lesson:id, fx:แท็บ, tab:ชื่อหน้า, game), used คีย์ที่บอกว่าน้องเคยใช้แล้ว ---------- */
let NW = [], nwTm = 0;
const nwDay = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const nwSeen = () => getJ('dutyNwSeen', []);
const nwMark = id => { const L = nwSeen(); if (!L.includes(id)) setJ('dutyNwSeen', [...L, id].slice(-60)); };
const nwUsed = x => nwSeen().includes(x.id + ':open') || !!(x.used && localStorage.getItem(x.used)) || (x.id === 'planner70' && plUsed(!!(getJ('dutyPlan70', {}) || {}).done));
function nwGo(x){
  nwMark(x.id); nwMark(x.id + ':open');
  const [k, v] = String(x.go || '').split(':');
  if (k === 'planner') return window.openPl();
  if (k === 'ward') return openWard();
  if (k === 'home') { if (window.openPet) openPet(v || undefined); if (v) setTimeout(() => { const e = layer.querySelector('.pt-card'); if (e) e.scrollIntoView({block: 'start', behavior: 'smooth'}); }, 500); return; }
  if (k === 'look') { openLook(); const e = document.getElementById('smT'); if (e) setTimeout(() => e.scrollIntoView({block: 'center'}), 120); return; }
  if (k === 'town') return window.TOWN && TOWN.open();
  if (k === 'zw') { if (window.TOWN) { TOWN.open(); if (window.KLONG && KLONG.war) KLONG.war.page(() => TOWN.kit.home()); } return; }
  if (k === 'klong') return window.KLONG && KLONG.open(null, v);
  if (k === 'veg') return window.VEG && VEG.open();
  if (k === 'market') return window.MARKET && MARKET.open(v === 's' ? 's' : 'f');
  if (k === 'mfa') return window.MFA && MFA.open();
  if (k === 'ghost') return window.GHOST && GHOST.open();
  if (k === 'safari') return window.SAFARI && SAFARI.open();
  if (k === 'kanom') return window.KANOM && KANOM.open();
  if (k === 'hearts') { if (window.TOWN) { TOWN.open(); if (window.HEARTX && layer.querySelector('.twpage')) HEARTX.page(null); } return; }
  if (k === 'keep') return window.KEEP && KEEP.sheet();
  if (k === 'air') return window.openAir && openAir();
  if (k === 'fx') return openFx(v);
  if (k === 'game') return window.openGm && window.openGm();
  if (k === 'lesson') { st.tab = 'learn'; render(); let c = 0; const go = () => { const n = (LESSONS || []).findIndex(l => l.id === v); if (n >= 0) openLesson(n); else if (++c < 25) setTimeout(go, 200); }; go(); return; }
  if (k === 'tab') { st.tab = v; render(); window.scrollTo(0, 0); }
}
window.nwOpen = id => { const x = NW.find(y => y.id === id); if (x) nwGo(x); };
/* รายการของใหม่ในหน้าข่าวสาร ย้อนดูได้แม้ปิดหน้าต่างไปแล้ว */
(function(){ const c = document.createElement('style'); c.textContent = `.plc-new{font-style:normal;background:#FF5C93;color:#fff;border-radius:99px;padding:1px 9px;margin-right:6px;font-size:11.5px}
.nwl{display:grid;gap:8px}.nwl button{display:flex;align-items:center;gap:10px;text-align:left;width:100%;border:0;border-radius:20px;background:var(--card);color:var(--ink);padding:10px 12px;font:inherit;cursor:pointer;box-shadow:0 3px 10px rgba(60,20,60,.06)}.nwm{flex:none;width:46px}.nwt{flex:1;min-width:0}.nwt b{display:block;font-family:var(--head);font-size:16px}.nwt b .plc-new{margin:0 0 0 6px}.nwt small{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-size:14px;color:var(--sub);line-height:1.5}.nwg{flex:none;background:#FFE8F1;color:#B8336A;font-weight:700;font-size:13px;border-radius:99px;padding:6px 14px}`; document.head.appendChild(c); })();
window.nwList = function(){
  try { if (adminNow()) return ''; } catch(e){}
  const t = nwDay(), L = NW.filter(x => x.on <= t && (!x.until || x.until >= t)); if (!L.length) return '';
  return `<section class="sec fade nwsec"><div class="sec-h"><h2>ของใหม่ในแอป</h2><span class="muted small">${L.length} อย่าง</span></div><div class="nwl">${L.map(x => `<button type="button" data-nw="${esc(x.id)}" onclick="nwOpen(this.dataset.nw)"><span class="nwm">${mascot(x.mood || 'happy', 46, '')}</span><span class="nwt"><b>${esc(x.t)}${nwUsed(x) ? '' : '<i class="plc-new">ใหม่</i>'}</b><small>${esc(x.d)}</small></span><span class="nwg">เปิด</span></button>`).join('')}</div></section>`;
};
/* หน้าต่างแนะนำ วันละไม่เกิน 1 เรื่อง เรื่องละครั้งต่อเครื่อง รอให้หน้าต่างอื่นปิดก่อน */
function nwPop(){
  clearInterval(nwTm); const t = nwDay();
  if (getJ('dutyPlIntro', 0)) nwMark('planner70');
  if (getJ('dutyNwLast', '') === t) return;
  const x = NW.filter(y => (y.pop || y.on) <= t && (!y.until || y.until >= t) && !nwSeen().includes(y.id) && !nwUsed(y)).sort((a, b) => (b.pop || b.on) < (a.pop || a.on) ? -1 : 1)[0];
  if (!x) return;
  let n = 0, idle = 0;
  nwTm = setInterval(() => {
    if (++n > 80 || nwUsed(x)) { clearInterval(nwTm); return; }
    try { if (adminNow()) return; } catch(e){}
    const lay = document.getElementById('layer');
    if (!st.id || st.tab !== 'today' || (lay && lay.innerHTML.trim()) || document.querySelector('.cp-bd,.unl,.wn,.fpage,.fx-root,.gm-root,.kn,.sfr,.bgp,.mf,#plRoot') || (typeof unlockQ !== 'undefined' && unlockQ.length)) { idle = 0; return; }
    if (++idle < 4) return;
    clearInterval(nwTm); nwMark(x.id); setJ('dutyNwLast', nwDay());
    pop(`<div class="cp-bdc"><span class="cp-lk">ของใหม่ในแอป</span>${mascot(x.mood || 'happy', 108, 'party')}<b>${esc(x.t)}</b><span>${esc(x.d)}</span>${x.note ? `<small>${esc(x.note)}</small>` : ''}<button type="button" class="primary" data-nwgo>${esc(x.btn || 'ลองเลย')}</button><button type="button" class="link">ไว้ก่อน ดูทีหลังได้ในหน้าข่าวสาร</button></div>`, 'ของใหม่ในแอป ' + x.t);
    const g = document.querySelector('[data-nwgo]'); if (g) g.addEventListener('click', () => setTimeout(() => nwGo(x), 50));
  }, 1500);
}
if (typeof window.start === 'function') { const st2 = window.start; window.start = function(){ st2.apply(this, arguments);
  fetch('appnews.json?v=' + Date.now()).then(r => r.ok ? r.json() : []).then(L => { NW = Array.isArray(L) ? L : []; if (st.tab === 'news') render(); nwPop(); }).catch(() => {}); }; }
/* หมอฮวา: ตัวละครหมอดูประจำตัว ใช้ทั้งการ์ดหน้าวันนี้และในหอดูดวง (mood: joy, care, ว่าง / head = เฉพาะหน้า) */
window.hwaSvg = function(mood, head){
  const eye = mood === 'joy' ? '<path d="M59 76q6-7 12 0M89 76q6-7 12 0" stroke="#3A2333" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<g class="hwa-e"><ellipse cx="65" cy="76" rx="4.6" ry="6" fill="#3A2333"/><ellipse cx="95" cy="76" rx="4.6" ry="6" fill="#3A2333"/><circle cx="66.6" cy="73.6" r="1.7" fill="#fff"/><circle cx="96.6" cy="73.6" r="1.7" fill="#fff"/></g><path d="M58 69q6-4 12-1M90 68q6-3 12 1" stroke="#3A2333" stroke-width="2" fill="none" stroke-linecap="round"/>';
  const br = mood === 'care' ? 'M58 62q6-4 11-5M102 62q-6-4-11-5' : 'M57 61q7-5 13-2M103 61q-7-5-13-2', mo = mood === 'joy' ? '<path d="M72 91q8 10 16 0q-8 3-16 0z" fill="#C8375F"/>' : mood === 'care' ? '<path d="M75 94q5-3 10 0" stroke="#B8375B" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : '<path d="M73 91q7 6 14 0" stroke="#B8375B" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  const face = `<path d="M38 82C30 30 58 14 80 14s50 16 42 68c-2 16-10 26-16 30H54c-6-4-14-14-16-30z" fill="#2A1B2E"/><ellipse cx="80" cy="13" rx="19" ry="13" fill="#2A1B2E"/><path d="M50 10l60 7" stroke="#E9C16A" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="10" r="6" fill="#E0699B"/><circle cx="50" cy="10" r="2.4" fill="#FFE08A"/><path d="M50 17v9M46 26h8" stroke="#E9C16A" stroke-width="1.6"/><rect x="71" y="100" width="18" height="20" rx="8" fill="#F3CDB8"/><path d="M48 70C48 44 62 36 80 36s32 8 32 34c0 24-16 40-32 40S48 94 48 70z" fill="#FCE4D6"/><path d="M80 32C60 32 45 46 46 74C54 66 70 56 80 38C90 56 106 66 114 74C115 46 100 32 80 32z" fill="#2A1B2E"/><path d="M80 32v8" stroke="#5B4262" stroke-width="1.4"/><ellipse cx="58" cy="87" rx="7" ry="4.4" fill="#F7A9B5" opacity=".7"/><ellipse cx="102" cy="87" rx="7" ry="4.4" fill="#F7A9B5" opacity=".7"/>${eye}<path d="${br}" stroke="#4A3048" stroke-width="2.4" fill="none" stroke-linecap="round"/>${mo}<g transform="translate(108 44)">${[0,72,144,216,288].map(a => `<ellipse cy="-6" rx="4.4" ry="6.4" fill="#F9BBD2" transform="rotate(${a})"/>`).join('')}<circle r="3" fill="#FFD66B"/></g>`;
  if (head) return `<svg viewBox="26 -4 108 116" aria-hidden="true">${face}</svg>`;
  return `<svg viewBox="0 -4 170 224" aria-hidden="true"><g class="hwa-b"><path d="M34 176C22 200 14 212 8 222H152C146 212 138 200 126 176z" fill="#5C2F63"/><path d="M58 178l-14 44M80 180v42M102 178l14 44" stroke="#7D4A85" stroke-width="2.4"/><path d="M12 214h136" stroke="#E9C16A" stroke-width="4"/><path d="M36 180C30 146 42 124 66 116H94C118 124 130 146 124 180z" fill="#F7B3CC"/><path d="M66 116L82 146L78 154L58 120zM94 116L74 150L82 154L102 120z" fill="#fff"/><path d="M80 148C70 160 66 178 68 200L77 196C76 178 80 164 84 152zM80 148C92 156 98 168 100 184L92 184C90 170 86 160 78 154z" fill="#A6245F"/><path d="M42 134C24 146 18 168 30 180C44 188 62 182 72 172L64 158C54 162 48 158 48 150z" fill="#F29BBB"/><path d="M118 134C138 142 148 158 142 172C134 182 118 180 108 172L114 160C122 162 126 156 122 148z" fill="#F29BBB"/><path d="M60 158l12 14M112 160l-4 12" stroke="#fff" stroke-width="6"/><circle cx="76" cy="166" r="7.5" fill="#FCE4D6"/><g class="hwa-f"><path d="M112 168L92 112A62 62 0 0 1 158 124z" fill="#FFF6E6" stroke="#B9804A" stroke-width="2.4"/><path d="M112 168L108 109M112 168L126 109M112 168L144 115" stroke="#D9B07A" stroke-width="1.6"/><g transform="translate(125 128)">${[0,72,144,216,288].map(a => `<ellipse cy="-6" rx="4" ry="6" fill="#E0699B" transform="rotate(${a})"/>`).join('')}<circle r="2.6" fill="#FFD66B"/></g></g><circle cx="110" cy="167" r="7.5" fill="#FCE4D6"/>${face}</g></svg>`;
};
/* การ์ดหมอฮวาหน้าวันนี้ อ่านจากดวงที่คำนวณล่วงหน้าไว้ 14 วัน จึงไม่ต้องโหลด fortune.js */
window.hwaCard = function(){
  try { if (typeof adminNow === 'function' && adminNow()) return ''; if (JSON.parse(localStorage.getItem('dutySeerOff') || '0')) return ''; const C = JSON.parse(localStorage.getItem('dutySeer') || 'null'); if (!C || !localStorage.getItem('dutySaju') || localStorage.getItem('dutySaju') === 'null' || String(C.id) !== String(st.id)) return '';
    const n = new Date(), h = n.getHours(), a = Math.floor(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / 864e5) + 2440588 + (h >= 23 ? 1 : 0), D = C.days[a], hb = Math.floor((h + 1) / 2) % 12;
    const y = D && D.h[hb], s = (hb * 2 + 23) % 24, tx = D ? `<small>หมอฮวา ช่วง ${String(s).padStart(2, '0')}.00 ถึง ${String((s + 2) % 24).padStart(2, '0')}.00 น.</small><b>${y[0]}</b><em>${y[1]}</em>` : '<small>หมอฮวา</small><b>หายไปหลายวันเลย คิดถึงนะ</b><em>แตะให้หมอเปิดผังดูดวงรอบใหม่</em>';
    return `<button type="button" class="hwc fade" data-hb="${hb}" onclick="openFx('saju')"><span class="hwc-a">${hwaSvg(D && D.sc >= 72 ? 'joy' : D && D.sc < 52 ? 'care' : '', 1)}</span><span class="hwc-t">${tx}</span>${D ? `<span class="hwc-s" style="--c:${D.c}"><b>${D.sc}</b><small>วันนี้</small></span>` : ''}</button>`; } catch(e) { return ''; }
};
setInterval(() => { const e = document.querySelector('.hwc'); if (!e || document.hidden) return; if (+e.dataset.hb !== Math.floor((new Date().getHours() + 1) / 2) % 12) { const h = window.hwaCard(); if (h) e.outerHTML = h; else e.remove(); } }, 60000);
(function(){ const c = document.createElement('style'); c.textContent = `.hwc{width:100%;display:flex;align-items:center;gap:12px;text-align:left;border:0;border-radius:22px;padding:11px 14px;margin:10px 0;cursor:pointer;color:#3B2340;font:inherit;background:linear-gradient(110deg,#FFE4EE,#FFF4E2 70%);box-shadow:0 6px 18px rgba(120,40,80,.13)}.hwc-a{flex:none;width:58px;height:58px;border-radius:50%;background:#F7C3D7;overflow:hidden}.hwc-a svg{width:58px;height:58px;display:block}.hwc-t{flex:1;min-width:0}.hwc-t small{display:block;font-size:12.5px;color:#9A3A68;font-weight:700}.hwc-t b{display:block;font-family:var(--head);font-size:16.5px;line-height:1.35}.hwc-t em{display:block;font-style:normal;font-size:13.5px;color:#5F4663;line-height:1.5}.hwc-s{flex:none;text-align:center;background:#2A1E44;border-radius:16px;padding:6px 12px}.hwc-s b{display:block;font:800 20px/1.2 var(--head);color:var(--c)}.hwc-s small{font-size:11.5px;color:#EADFF8}
.hwa-e{animation:hwae 4.6s infinite;transform-origin:80px 76px}@keyframes hwae{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}.hwa-b{animation:hwab 4s ease-in-out infinite;transform-origin:80px 220px}@keyframes hwab{50%{transform:scale(1.01,.988)}}.hwa-f{animation:hwaf 3.4s ease-in-out infinite;transform-origin:112px 168px}@keyframes hwaf{50%{transform:rotate(7deg)}}@media (prefers-reduced-motion:reduce){.hwa-e,.hwa-b,.hwa-f{animation:none}}`; document.head.appendChild(c); })();
/* ---------- ให้ถามน้องชมพูรู้จักตัวช่วยใหม่ ---------- */
function cpOpen(k, arg){
  if (k === 'air') { layer.innerHTML = ''; openAir(); return; }
  layer.innerHTML = ''; st.tab = 'cal'; render(); window.scrollTo({top:0});
  const p = MONTH && MONTH.byId[st.id];
  if (k === 'long') openLong(); else if (k === 'pal') openPals(); else if (k === 'swap') openSwap(arg ? fromDk(arg) : null); else if (k === 'appt') openAppt(); else if (k === 'year') openYear(); else if (k === 'home' && p) openHome(p); else if (k === 'bday') openBday(); else if (k === 'luck') showLuck(); else if (k === 'al') openAL(); else if (k === 'otx') openOTX(); else if (k === 'time') openTimeChk(); else if (k === 'fx') openFx(); else if (k === 'gm') openGm();
}
function askDate(s){
  try { const r = askDay(s); if (r && r.dt) return r.dt; if (r instanceof Date) return r; } catch(e){}
  return null;
}
function cpAsk(q){
  if (!cpOn() || !st.id) return null;
  const s = q.trim();
  if (/หัวใจ/.test(s) && !/เต้น|ดูดวง|ไพ่|โรค/.test(s) && window.HEARTX) { const n = HEARTX.ready(); return {t:'หัวใจได้จากเพื่อนกดให้บ้านเราเป็นหลัก และหาเองได้อีกหลายทาง เช่น หาดวงที่ซ่อนในเมือง ดูแลสัตว์เลี้ยง เรียนจบบท ตกปลา ส่องสัตว์ ชนะเกมแรกของวัน เข้ากะดึก รับทราบ Brief และเข้าแอปครบ 7 วันติด', sub:n ? 'ตอนนี้มีหัวใจรอรับ ' + n + ' รายการ เปิดเมืองแล้วกด หาหัวใจเพิ่ม' : 'เปิดเมืองสายสีชมพู แล้วกด หาหัวใจเพิ่ม มีวิธีครบทุกทาง'}; }
  if (/ของลอย|หิมะ|ลูกโป่ง|หิ่งห้อย|ฟองสบู่|โคมลอย|โดดร่ม/.test(s)) return {t:'ของลอยในจอมี 10 แบบ หิมะ ลูกโป่ง ฟองสบู่ กลีบดอกไม้ หัวใจ ดาว หิ่งห้อย โคมลอย เครื่องบินกระดาษ แล้วก็เราโดดร่ม', sub:'เลือกเอง ให้เราเลือกให้ หรือปิดก็ได้', mood:'happy', go:{t:'cp', k:'air', label:'เลือกของลอย'}};
  if (/หยุดยาว|ลาวันไหน|ลา.*คุ้ม|ลา.*หยุด.*ติด|อยากหยุดยาว|ลาเพิ่ม/.test(s)) {
    const L = longPlans();
    if (!L.length) return {t:'ตอนนี้ยังไม่เจอช่วงที่ลาแล้วได้หยุดยาวคุ้มๆ เลย ลองถามใหม่ตอนตารางเดือนหน้าออกนะ', mood:'wow', go:{t:'cp', k:'long', label:'เปิดหยุดยาว'}};
    const p = L[0], lv = p.tl.slice(p.a, p.a + p.k).map(x => askThDay(x.dt)).join(' และ ');
    return {t:`ลา ${lv} แค่ ${p.k} วัน ได้หยุดติดกัน ${p.len} วันเลย ตั้งแต่ ${askThDay(p.tl[p.s].dt)} ถึง ${askThDay(p.tl[p.e].dt)}`, sub:'ลาพักร้อนต้องลงใน K2 ล่วงหน้าอย่างน้อย 3 วัน' + (L.length > 1 ? ' มีอีก ' + (L.length - 1) + ' ช่วงให้เลือก' : ''), mood:'love', go:{t:'cp', k:'long', label:'ดูทุกช่วงหยุดยาว'}};
  }
  if (/พักร้อน|\bal\b|ได้ลา|ลาอนุมัติ|อนุมัติลา|ลาผ่าน/i.test(s) && !/ยังไง|อย่างไร|ต้อง|กี่วัน.*ล่วงหน้า|ลงลา/.test(s)) {
    const L = myAL();
    return {t: L.length ? `มีลาพักร้อนที่อนุมัติแล้ว ${L.length} วัน วันแรกคือ ${askThDay(L[0].dt)}` : 'ตอนนี้ยังไม่มีลาพักร้อนที่อนุมัติแล้วในแอปนะ', sub: L.length ? L.slice(1, 4).map(x => askThDay(x.dt)).join(' ') + (L[0].a.tas ? ' อนุมัติโดย TAS ' + L[0].a.tas : '') : 'ลาพักร้อนลงใน K2 ล่วงหน้าอย่างน้อย 3 วัน', mood: L.length ? 'love' : 'wink', go:{t:'cp', k:'al', label:'ดูลาพักร้อนของฉัน'}};
  }
  if (/เกม|หมากฮอส|หมากฮอล|หมากรุก|ไพ่ชมพู|อูโน่|uno|เล่นกับเพื่อน/i.test(s)) return {t:'มีหมากฮอส หมากรุกไทย และไพ่ชมพู เล่นกับบอทหรือชวนเพื่อนเล่นออนไลน์ก็ได้', sub:'เล่นตอนพักหรือวันหยุดนะ', mood:'wink', go:{t:'cp', k:'gm', label:'เปิดเกมกระดาน'}};
  if (/ไพ่|ทาโรต์|ทาโร่|ยิปซี|ดูดวง|ดวงวันนี้|สีเสื้อ|สีมงคล|ทักษา|ราศี|เลขมงคล/i.test(s)) {
    const tab = /สีเสื้อ|สีมงคล|ดวงวันนี้|เลขมงคล/.test(s) ? 'today' : /ทักษา|ราศี|พื้นดวง/.test(s) ? 'base' : 'tarot';
    return {t: tab === 'tarot' ? 'อยากรู้อะไร ไปเปิดไพ่ยิปซีกันเลย มีไพ่ประจำวัน กับเปิด 3 ใบ' : tab === 'today' ? 'สีเสื้อมงคล เลขมงคล และดวงวันนี้ อยู่ในหอดูดวงนะ' : 'ทักษา ราศี และเลขชีวิตของเรา อยู่ในหน้าพื้นดวง', sub:'ทายเพื่อความสนุกและเป็นกำลังใจ', mood:'wink', go:{t:'cp', k:'fx', label:'เปิดหอดูดวง'}};
  }
  if (/แตะบัตร|ลงเวลา|ขาดลามาสาย|ขาด ลา มาสาย|มาสาย|เช็คเวลา|ตรวจเวลา|time\s*attend/i.test(s)) {
    const D = tcDays(), ok = new Set(getJ('dutyTimeOK', [])), left = D.filter(e => !ok.has(dk(e.dt))).length;
    return {t: D.length ? `7 วันที่ผ่านมาเราทำงาน ${D.length} วัน ${left ? 'ยังไม่ได้เช็คเวลา ' + left + ' วัน' : 'เช็คครบแล้ว'}` : '7 วันที่ผ่านมาไม่มีวันทำงาน', sub:'แตะบัตรไม่ติดหรือขึ้นขาดงาน แจ้ง TAS แก้ภายในสัปดาห์ อย่ารอสิ้นเดือน', mood:'wink', go:{t:'cp', k:'time', label:'เปิดหน้าเช็คเวลา'}};
  }
  if (/โยก|ปรับ\s*duty|ปรับดิวตี้|ย้ายกะ|เปลี่ยน\s*duty/i.test(s) && otxOn()) {
    const X = otxData(), all = ((X && X.mv) || []).filter(x => x.pid === st.id).sort((a, b) => a.date < b.date ? -1 : 1), up = otxMine().mv;
    const x = up[0] || all[all.length - 1];
    return {t: up.length ? `เราถูกปรับ Duty ${askThDay(fromDk(x.date))} จาก ${x.from} เป็น ${x.to}` : all.length ? `ช่วงนี้ไม่มีการปรับ Duty ของเราแล้ว ครั้งล่าสุดคือ ${askThDay(fromDk(x.date))} จาก ${x.from} เป็น ${x.to}` : 'ช่วงนี้ไม่มีการปรับ Duty ของเรา', sub:(x && x.why ? x.why + ' ' : '') + (X && X.upto ? 'ข้อมูลถึงวันที่ ' + X.upto + ' ' + otxMonthTxt() : ''), mood:'wink', go: x ? {t:'day', label:'ดูวันนั้นในปฏิทิน', M:MONTHS.find(m => m.key === (+x.date.slice(0, 4) + 543) + '-' + x.date.slice(5, 7)), d:+x.date.slice(8)} : null};
  }
  { const m = s.match(/pk\s*0?(\d{1,2})\D+pk\s*0?(\d{1,2})/i);
    if (m && +m[1] >= 1 && +m[1] <= 30 && +m[2] >= 1 && +m[2] <= 30) {
      try { const pr = JSON.parse(localStorage.getItem('dutyTrip') || '{}'); pr.from = +m[1]; pr.to = +m[2]; localStorage.setItem('dutyTrip', JSON.stringify(pr)); } catch(e){}
      return {t:`จาก PK${m[1].padStart(2, '0')} ไป PK${m[2].padStart(2, '0')} เปิดดูเวลาขึ้นลงจากตารางเดินรถได้เลย`, sub:'เลือกเวลาที่จะขึ้น แอปบอกขบวนถัดไปกับเวลาถึง', mood:'wink', go:{t:'trip', label:'เปิดขึ้นเวลานี้ ลงกี่โมง'}};
    }
    if (/รับรถ\s*1\s*รอบ|วน\s*1\s*รอบ|ครบรอบ/.test(s)) return {t:'รับรถ 1 รอบ บอกเวลาที่ขบวนจะวนกลับมาถึงจุดเดิม', sub:'เลือกสถานีกับฝั่งชานชาลาได้', mood:'wink', go:{t:'round', label:'เปิดรับรถ 1 รอบ'}};
  }
  if ((/\bot\b|โอที|otx/i.test(s)) && otxOn()) {
    const mo = otxMine(), op = otxOpen(), X = otxData();
    const t = mo.ot.length ? `เรามี OT ${mo.ot.length} วัน วันแรกคือ ${askThDay(fromDk(mo.ot[0].date))} Duty ${mo.ot[0].duty}` : mo.mv.length ? `เราถูกปรับ Duty ${askThDay(fromDk(mo.mv[0].date))} จาก ${mo.mv[0].from} เป็น ${mo.mv[0].to}` : op.length ? `ตอนนี้มี OT ที่ยังไม่มีคนรับ ${op.length} Duty` : 'ตอนนี้ไม่มี OT ว่าง และเราไม่มี OT ในช่วงนี้';
    return {t, sub:(op.length && (mo.ot.length || mo.mv.length) ? 'OT ที่ยังว่างมี ' + op.length + ' Duty ' : '') + (X && X.upto ? 'ข้อมูลถึงวันที่ ' + X.upto + ' ' + otxMonthTxt() : ''), mood: op.length ? 'wink' : 'happy', go:{t:'cp', k:'otx', label:'เปิดหน้า OT ว่าง'}};
  }
  if (/แต้ม/.test(s) && /แลก|กะ|หัก|เหลือ|กี่|คิด/.test(s)) return {t:'แลกในวันเดียวกัน เปลี่ยนจุดหรือเช้าไปบ่าย นับ 1 แต้ม แลกที่มีวันหยุดเกี่ยวข้อง นับ 2 แต้ม', sub:'นับเฉพาะเดือนที่ยำกะแล้ว เดือนที่ยังไม่ยำแลกกันได้ไม่นับแต้ม รวมถึง 3 แต้มยังไม่หักเงิน ครบ 4 แต้มเมื่อไหร่ถูกหักเบี้ยภาระงาน', mood:'wink', go:{t:'cp', k:'swap', label:'เปิดเช็คก่อนแลกกะ'}};
  if (/หยุดตรง|หยุดพร้อม|ว่างตรง|ว่างพร้อม|นัดเพื่อน|หยุดเหมือน/.test(s)) {
    const fr = friends();
    if (!fr.length) return {t:'เลือกเพื่อนได้สูงสุด 3 คน แล้วน้องชมพูจะหาวันที่หยุดพร้อมกันให้', go:{t:'cp', k:'pal', label:'เลือกเพื่อน'}};
    const t = d0(), nx = [];
    sorted().filter(M => M.y * 12 + M.m >= t.getFullYear() * 12 + t.getMonth()).forEach(M => commonDays(M).all.forEach(d => { const x = new Date(M.y, M.m, d); if (x >= t) nx.push(x); }));
    nx.sort((x, y) => x - y);
    const who = fr.map(id => first2(nameOf(id))).join(' ');
    return {t: nx.length ? `หยุดพร้อมกับ ${who} ได้อีก ${nx.length} วัน ใกล้สุดคือ ${askThDay(nx[0])}` : `ตารางที่มีตอนนี้ ยังไม่มีวันที่หยุดพร้อมกับ ${who} ครบทุกคน`, sub: nx.length > 1 ? 'ถัดไปคือ ' + nx.slice(1, 3).map(askThDay).join(' และ ') : '', mood:nx.length ? 'love' : 'wow', go:{t:'cp', k:'pal', label:'ดูวันหยุดตรงกัน'}};
  }
  if (/แลกกะ.*(ใคร|ได้ไหม|ได้มั้ย|กับ)|ใคร.*แลก|เช็ค.*แลก|แลก.*วันที่|แลก.*พรุ่งนี้|แลก.*มะรืน/.test(s)) {
    const dt = askDate(s), k = dt ? dk(dt) : '';
    if (dt) { const L = swapList(dt), ok = L.filter(x => !x.bad.length).length, late = (dt - d0()) / DAY < 3;
      return {t:`${askThDay(dt)} มีคนที่แลกได้ไม่ติดกติกา ${ok} คน`, sub: late ? 'แต่วันนี้เหลือไม่ถึง 3 วันแล้ว แลกกะ Online ไม่ทัน ถ้าจำเป็นจริงให้คุยกับ TAS' : 'เช็คระยะพัก 10 ชม. ทำงานติดกันไม่เกิน 8 วัน และหยุดติดกันไม่เกิน 5 วันให้แล้ว', mood: late ? 'wow' : 'wink', go:{t:'cp', k:'swap', a:k, label:'ดูรายชื่อ'}}; }
    return {t:'อยากแลกวันไหน เลือกวันแล้วน้องชมพูบอกเลยว่าแลกกับใครได้บ้าง', go:{t:'cp', k:'swap', label:'เปิดเช็คก่อนแลกกะ'}};
  }
  if (/นัด(ของฉัน|หมอ|ชน)|ชนกะ|มีนัด|ใส่นัด|เพิ่มนัด/.test(s)) {
    const A = appts().filter(a => fromDk(a.date) >= d0()), cl = A.filter(a => apptState(a).st === 'clash');
    return {t: A.length ? (cl.length ? `มีนัดชนกะ ${cl.length} นัด คือ ${cl.slice(0, 2).map(a => a.text + ' ' + askThDay(fromDk(a.date))).join(' กับ ')}` : `มีนัด ${A.length} นัด ไม่ชนกะเลย`) : 'ยังไม่มีนัด ใส่นัดไว้ แล้วน้องชมพูบอกให้ว่าชนกะไหม', mood: cl.length ? 'wow' : 'happy', go:{t:'cp', k:'appt', label:'เปิดนัดของฉัน'}};
  }
  if (/ทั้งปี|ทุกเดือน|รายปี/.test(s)) return {t:'ดูทุกเดือนที่มีตารางในหน้าเดียวได้เลย แตะเดือนไหนก็เปิดเดือนนั้น', go:{t:'cp', k:'year', label:'เปิดปฏิทินทั้งปี'}};
  if (/ที่บ้าน|ครอบครัว|แม่|พ่อ|แฟน/.test(s) && /ตาราง|ส่ง|บอก|ทำงาน|ว่าง/.test(s)) return {t:'ทำรูปตารางเดือนนี้ บอกว่าทำงานวันไหน วันไหนว่าง ส่งให้ที่บ้านได้เลย', mood:'love', go:{t:'cp', k:'home', label:'เปิดบอกที่บ้าน'}};
  if (/วันเกิด/.test(s)) return {t: bday() ? 'จำวันเกิดของเราไว้แล้ว ถึงวันนั้นปฏิทินจะฉลองให้' : 'บอกวันเกิดไว้ ถึงวันนั้นปฏิทินจะมีเค้กกับพลุให้', mood:'love', go:{t:'cp', k:'bday', label:'ตั้งวันเกิด'}};
  if (/cab\s*time|\bcab\b|\bct\b|แค็?บ\s*ไท|แคป\s*ไท|แคบ\s*ไท|ชั่วโมง(การ)?ปฏิบัติงาน|ชั่วโมงบนรถ|ชม\.?\s*บนรถ|เบี้ยภาระ/i.test(s)) {
    try { if (typeof loadTT === 'function') loadTT(); } catch(e){}
    const go = {t:'cab', label:'เปิดความรู้ Cab time'};
    const m = /(\d{2,3})\s*(%|เปอร์|เปอ)/.exec(s);
    if (m) { const below = /ไม่ถึง|ต่ำกว่า|น้อยกว่า|ไม่ครบ/.test(s), h = +m[1] - (below ? 1 : 0), p = cabPct(h);
      if (below) return {t: p ? `ชั่วโมงปฏิบัติงานต่ำกว่า ${m[1]}% แต่ยังไม่ต่ำกว่า 80% ได้เบี้ยภาระงานลดลงตามเกณฑ์` : `ชั่วโมงปฏิบัติงานต่ำกว่า ${+m[1] <= 80 ? 80 : m[1]}% ของเป้าหมาย ${+m[1] <= 80 ? 'จะงดพิจารณาปัจจัยอื่น และไม่ได้รับเบี้ยภาระงานในเดือนนั้น' : 'เบี้ยจะลดลงตามเกณฑ์'}`, sub:'เกณฑ์คือ 100% ขึ้นไปได้เต็ม 90 ถึง 99% ได้ 90% 85 ถึง 89% ได้ 75% 80 ถึง 84% ได้ 50% ต่ำกว่า 80% ไม่ได้ คิดจาก Duty Roster ณ วันที่ 1 ของเดือน', mood:'wow', go};
      return {t: p ? `ชั่วโมงปฏิบัติงาน ${h}% ของเป้าหมาย ได้เบี้ยภาระงาน ${p}% ของเบี้ยหลังหักเงื่อนไขที่ 1` : `ชั่วโมงปฏิบัติงาน ${h}% ต่ำกว่า 80% ของเป้าหมาย เดือนนั้นจะไม่ได้รับเบี้ยภาระงาน`, sub:'เกณฑ์คือ 100% ขึ้นไปได้เต็ม 90 ถึง 99% ได้ 90% 85 ถึง 89% ได้ 75% 80 ถึง 84% ได้ 50% ต่ำกว่า 80% ไม่ได้ คิดจาก Duty Roster ณ วันที่ 1 ของเดือน', mood: p >= 90 ? 'happy' : p ? 'wink' : 'wow', go}; }
    if (/รอบ|กี่นาที|กี่ชั่วโมง|นานแค่ไหน/.test(s)) {
      let rd = null; try { rd = cabRoundMin(); } catch(e){}
      if (rd) return {t:`รับรถที่ PK16 WB วิ่ง 1 รอบวนกลับมาถึง PK16 WB ใช้เวลาประมาณ ${Math.floor(rd.mode / 60)} ชม. ${rd.mode % 60} นาที`, sub:`จาก Time table เจอตั้งแต่ ${rd.min} ถึง ${rd.max} นาที แล้วแต่ช่วงเวลา`, go};
      return {t:'เวลา 1 รอบดูจาก Time table ได้ในหน้าความรู้ Cab time กดเปิดดูได้เลย', go};
    }
    if (/80|ไม่ถึง|ต่ำกว่า|ไม่ได้เบี้ย/.test(s)) return {t:'ถ้าชั่วโมงปฏิบัติงานต่ำกว่า 80% ของเป้าหมาย จะงดพิจารณาปัจจัยอื่น และไม่ได้รับเบี้ยภาระงานในเดือนนั้น', mood:'wow', go};
    return {t:'Cab time คือชั่วโมงปฏิบัติงานในการควบคุมรถไฟฟ้า หรือเวลาที่เราอยู่บนรถตามตารางรับรถ อยู่ครบตามแผน เบี้ยภาระงานก็ได้เต็ม', sub:'ได้ 100% ขึ้นไปได้เบี้ยเต็ม 90 ถึง 99% ได้ 90% 85 ถึง 89% ได้ 75% 80 ถึง 84% ได้ 50% ต่ำกว่า 80% ไม่ได้รับเบี้ย ลองพิมพ์ถาม เช่น "cab time 92% ได้เบี้ยเท่าไหร่"', go};
  }
  if (/ดวง|โชค|เขย่า/.test(s)) return {t:'เขย่ามือถือในหน้าปฏิทิน หรือกดปุ่มนี้ ดูดวงประจำกะของวันนี้ได้เลย', mood:'wink', go:{t:'cp', k:'luck', label:'ดูดวงประจำกะ'}};
  return null;
}
if (typeof window.askAnswer === 'function') {
  const aa0 = window.askAnswer;
  window.askAnswer = function(q){ let r = null; try { r = typeof askFirst === 'function' ? askFirst(String(q || '').trim()) : null; } catch(e) { r = null; } if (r) return r; try { r = cpAsk(q); } catch(e) { r = null; } return r || aa0(q); };
}
if (typeof window.askGo === 'function') {
  const ag0 = window.askGo;
  window.askGo = function(g){ if (g && g.t === 'cp') { cpOpen(g.k, g.a); return; } if (g && g.t === 'trip') { layer.innerHTML = ''; try { openTrip(); } catch(e){} return; } if (g && g.t === 'round') { layer.innerHTML = ''; try { openRound(); } catch(e){} return; } if (g && g.t === 'cab') { layer.innerHTML = ''; try { openCab(); } catch(e){} return; } return ag0(g); };
}
try { if (Array.isArray(window.ASK_CHIPS) || typeof ASK_CHIPS !== 'undefined') ['ลาวันไหนได้หยุดยาว', 'พรุ่งนี้แลกกะกับใครได้', 'มีนัดชนกะไหม', 'Cab time 92% ได้เบี้ยเท่าไหร่'].forEach((c, k) => { if (!ASK_CHIPS.includes(c)) ASK_CHIPS.splice(2 + k * 2, 0, c); }); } catch(e){}

window.cpReset = cpReset;
window.openBday = openBday;
window.CP = {longPlans, commonDays, swapList, checkPerson, apptState, timeline, friends, appts};

/* ---------- หน้าตา ---------- */
const css = `
.cp-hd{margin-bottom:-8px}.cp-hd h2{margin:0}
.cp-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.cp-tile{position:relative;border:0;border-radius:22px;background:var(--bg);padding:12px 8px 11px;display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center;font:inherit;color:var(--ink);cursor:pointer;box-shadow:0 3px 0 rgba(60,20,60,.07);transition:transform .15s;animation:cpIn .45s both;animation-delay:calc(var(--i)*.05s)}
.cp-tile:active{transform:scale(.95)}
.cp-tile b{font:700 13.5px var(--head);line-height:1.25}
.cp-tile small{font-size:11px;color:var(--sub);line-height:1.3}
.cp-ic{width:46px;height:46px;display:block;transition:transform .3s}
.cp-ic svg{width:100%;height:100%}
.cp-tile:hover .cp-ic{transform:rotate(-6deg) scale(1.06)}
.cp-dot{position:absolute;top:9px;right:12px;width:10px;height:10px;border-radius:50%;background:#E5484D;box-shadow:0 0 0 3px #fff;animation:cpPulse 1.6s infinite}
@keyframes cpIn{from{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:none}}
@keyframes cpPulse{50%{transform:scale(1.25)}}
[data-theme=dark] .cp-tile{filter:brightness(.82) saturate(1.1)}
.cell .cp-hrt{position:absolute;right:-6px;top:38%;width:14px;height:14px;pointer-events:none;animation:cpBeat 2.4s ease-in-out infinite;filter:drop-shadow(0 1px 1px rgba(0,0,0,.2))}
.cell .cp-pin{position:absolute;left:-3px;top:42%;width:9px;height:9px;border-radius:50%;background:#FFB13B;box-shadow:0 0 0 2px #fff;pointer-events:none}
.cell .cp-pin.x{background:#E5484D;animation:cpPulse 1.6s infinite}
@keyframes cpBeat{0%,100%{transform:scale(1)}10%{transform:scale(1.25)}20%{transform:scale(1)}}
.cp-page .fphead b{font:700 18px var(--head)}
.cp-page .fphead small{display:block;color:var(--sub);font-size:12.5px}
.cp-hero{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:22px;padding:10px 14px;box-shadow:var(--shadow)}
.cp-hero svg{flex:0 0 auto}
.cp-hero b{display:block;font:700 16px var(--head)}
.cp-hero span{font-size:13px;color:var(--sub);line-height:1.5}
.cp-note{font-size:12px;color:var(--sub);line-height:1.6;margin:0;padding:0 4px}
.cp-plan{position:relative;display:flex;flex-direction:column;gap:8px}
.cp-plan.best{box-shadow:0 0 0 2.5px #8DDBB4,var(--shadow)}
.cp-ribbon{position:absolute;top:-9px;right:14px;background:#2E9E64;color:#fff;font:700 11.5px var(--head);padding:3px 10px;border-radius:999px}
.cp-big{display:flex;align-items:baseline;gap:6px}
.cp-big b{font:700 40px var(--head);color:#2E9E64;line-height:1}
.cp-big span{font:700 15px var(--head)}
.cp-big em{margin-left:auto;font-style:normal;font:700 12.5px var(--head);background:#FFE3EE;color:#B8336A;border-radius:999px;padding:4px 10px}
.cp-txt{margin:0;font-size:14px;line-height:1.55}
.cp-sub{margin:0;font-size:12.5px;color:var(--sub);line-height:1.5}
.cp-strip{display:flex;gap:5px;overflow-x:auto;padding:2px 0 4px;scrollbar-width:none}
.cp-dc{flex:0 0 46px;border-radius:14px;padding:5px 0;display:flex;flex-direction:column;align-items:center;background:#F1EEF4;color:#8B7E89}
.cp-dc small{font-size:10px}.cp-dc b{font:700 16px var(--head);line-height:1.2}.cp-dc i{font-style:normal;font-size:10.5px;font-weight:600}
.cp-dc.rs{background:#DDF5E8;color:#2E9E64}
.cp-dc.lv{background:#FFD9E7;color:#B8336A;animation:cpBob 1.8s ease-in-out infinite}
@keyframes cpBob{50%{transform:translateY(-3px)}}
.cp-pals{display:flex;flex-wrap:wrap;gap:8px}
.cp-pal{display:inline-flex;align-items:center;gap:6px;background:#FFE8F1;border-radius:999px;padding:4px 4px 4px 4px;font:700 13.5px var(--head)}
.cp-pal>b{width:26px;height:26px;border-radius:50%;background:#F06CA2;color:#fff;display:grid;place-items:center;font-size:12px}
.cp-pal button{width:24px;height:24px;border:0;border-radius:50%;background:#fff;color:#B8336A;display:grid;place-items:center;padding:0}
.cp-pal button svg{width:14px;height:14px}
.cp-search{display:flex;align-items:center;gap:8px;background:var(--bg);border-radius:14px;padding:0 12px;border:1px solid var(--line)}
.cp-search svg{width:18px;height:18px;color:var(--sub)}
.cp-search input{flex:1;border:0;background:none;height:42px;font:inherit;font-size:16px;color:var(--ink);outline:none;min-width:0}
.cp-hits{display:flex;flex-direction:column;gap:4px}
.cp-hits button{display:flex;align-items:center;gap:8px;border:0;background:none;padding:6px 4px;font:inherit;font-size:14px;text-align:left;color:var(--ink);border-radius:12px}
.cp-hits button:active{background:var(--accent-soft)}
.cp-mh,.cp-mini,.cp-fg{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center}
.cp-mh span{font-size:11px;color:var(--sub);font-weight:600}
.cp-mc{position:relative;aspect-ratio:1;border-radius:12px;display:grid;place-items:center;font:700 13px var(--head);background:#F4F1F6;color:#9A8FA0}
.cp-mc.on{background:#FFD9E7;color:#B8336A;box-shadow:0 0 0 2px #F7A8C7}
.cp-mc.half{background:#FFF0F5;color:#C9799A}
.cp-mc.past{opacity:.45}
.cp-mc i{position:absolute;top:-4px;right:-3px;line-height:0;animation:cpBeat 2.4s infinite}
.cp-leg{display:flex;flex-wrap:wrap;gap:6px 12px;font-size:12px;color:var(--sub)}
.cp-leg span{display:inline-flex;align-items:center;gap:5px}
.cp-leg i{width:12px;height:12px;border-radius:4px;display:inline-block}
.cp-leg i.on{background:#FFD9E7;box-shadow:0 0 0 1.5px #F7A8C7}.cp-leg i.half{background:#FFF0F5;box-shadow:0 0 0 1.5px #F3D3E0}
.cp-days{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 6px;scrollbar-width:none;margin:0 -4px}
.cp-days button{flex:0 0 52px;border:0;border-radius:16px;padding:6px 0;background:var(--s);color:var(--c);display:flex;flex-direction:column;align-items:center;font:inherit;transition:transform .15s}
.cp-days button small{font-size:10.5px;color:var(--sub)}.cp-days button b{font:700 17px var(--head);line-height:1.15}.cp-days button i{font-style:normal;font-size:10.5px;font-weight:700}
.cp-days button.on{transform:translateY(-3px);box-shadow:0 0 0 2.5px var(--c),0 6px 12px rgba(60,20,60,.12);background:var(--card)}
.cp-mine{display:flex;align-items:center;justify-content:space-between;background:var(--s);gap:8px}
.cp-mine small{display:block;color:var(--sub);font-size:12px}
.cp-mine b{display:block;font:700 26px var(--head);color:var(--c);line-height:1.2}
.cp-mine span{font-size:13px}
.cp-late{background:#FFF1E0;color:#7A4A12;border-radius:16px;padding:10px 12px;font-size:13px;line-height:1.5}
.cp-tabs{display:flex;gap:6px;background:var(--card);border-radius:999px;padding:4px;box-shadow:var(--shadow)}
.cp-tabs button{flex:1;border:0;border-radius:999px;padding:9px 4px;background:none;font:700 13.5px var(--head);color:var(--sub)}
.cp-tabs button.on{background:var(--accent);color:#fff}
.cp-swl{display:flex;flex-direction:column;gap:7px}
.cp-sw{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:18px;padding:9px 11px;box-shadow:var(--shadow);animation:cpIn .35s both}
.cp-sw.no{opacity:.72}
.cp-swn{flex:1;min-width:0}
.cp-swn b{display:block;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cp-swn small{display:block;font-size:11.5px;color:var(--sub);line-height:1.4}
.cp-sw.no .cp-swn small{color:#C24B4B}
.cp-cd{flex:0 0 auto;background:var(--s);color:var(--c);border-radius:12px;padding:4px 8px;font:700 13px var(--head);text-align:center;line-height:1.2}
.cp-cd i{display:block;font-style:normal;font-size:10px}
.cp-ok{flex:0 0 26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#DDF5E8;color:#2E9E64}
.cp-sw.no .cp-ok{background:#FBE3E3;color:#C24B4B}
.cp-ok svg{width:15px;height:15px}
.cp-form{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.cp-form label{display:flex;flex-direction:column;gap:4px;font:700 13px var(--head)}
.cp-form label small{font-weight:500;color:var(--sub)}
.cp-form .full{grid-column:1/-1}
.cp-form input{height:44px;border-radius:14px;border:1px solid var(--line);background:var(--bg);padding:0 12px;font:inherit;font-size:16px;color:var(--ink);min-width:0;width:100%}
.cp-form .primary{height:48px;font-size:15.5px}
.cp-apl{display:flex;flex-direction:column;gap:8px}
.cp-ap{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:18px;padding:10px 12px;box-shadow:var(--shadow);border-left:5px solid #8DDBB4}
.cp-ap.clash{border-left-color:#E5484D;background:linear-gradient(90deg,#FFF0F0,var(--card) 60%)}
.cp-ap.after{border-left-color:#FFB13B}.cp-ap.wait{border-left-color:#D6CFDD}
.cp-apd{flex:0 0 46px;text-align:center;line-height:1.15}
.cp-apd small{display:block;font-size:10.5px;color:var(--sub)}.cp-apd b{font:700 20px var(--head)}
.cp-apn{flex:1;min-width:0}
.cp-apn b{display:block;font-size:14.5px}.cp-apn b em{font-style:normal;font-size:12px;color:var(--sub);font-weight:600}
.cp-apn small{display:block;font-size:12px;color:var(--sub);line-height:1.45}
.cp-ap.clash .cp-apn small{color:#C24B4B;font-weight:600}
.cp-apn .link{margin-top:2px;padding:0;font-size:12.5px}
.cp-del{flex:0 0 30px;height:30px;border:0;border-radius:50%;background:var(--bg);color:var(--sub);display:grid;place-items:center;padding:0}
.cp-del svg{width:15px;height:15px}
.cp-yrs{display:flex;flex-direction:column;gap:6px}
.cp-yr{display:flex;align-items:center;gap:8px;border:0;background:none;padding:6px 4px;border-radius:14px;font:inherit;color:var(--ink);text-align:left}
.cp-yr.cur{background:var(--accent-soft)}
.cp-ym{flex:0 0 40px;line-height:1.15}.cp-ym b{display:block;font:700 14px var(--head)}.cp-ym small{display:block;font-size:10px;color:var(--sub);white-space:nowrap}
.cp-yg{flex:1;display:grid;grid-template-columns:repeat(16,1fr);gap:2.5px}
.cp-yg i{aspect-ratio:1;border-radius:3px;display:block}
.cp-yg i.now{box-shadow:0 0 0 2px var(--ink);animation:cpPulse 1.6s infinite}
.cp-ys{flex:0 0 62px;text-align:right;font:700 12.5px var(--head);line-height:1.2}.cp-ys small{display:block;font-size:10px;color:var(--sub);font-weight:500}
.cp-fam{display:flex;flex-direction:column;gap:10px;background:linear-gradient(180deg,#FFF0F6,var(--card) 140px)}
.cp-fh{display:flex;align-items:center;justify-content:space-between}
.cp-fh small{color:#9C2F5E;font:700 12.5px var(--head)}.cp-fh b{display:block;font:700 18px var(--head)}.cp-fh span{font-size:12.5px;color:var(--sub)}
.cp-fc{border-radius:12px;padding:5px 0;display:flex;flex-direction:column;align-items:center;line-height:1.15}
.cp-fc b{font:700 14px var(--head)}.cp-fc i{font-style:normal;font-size:9px;font-weight:700}
.cp-fc.b{background:var(--s);color:var(--c)}.cp-fc.b i{color:#4A3D48}
.cp-fc.f{background:#E4F6EC;color:#2E9E64}
.mhd .cp-sky{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}
.mhd.cp-skyon>div{position:relative;z-index:1}
.mhd.cp-skyon .mdood{z-index:1}
.mhd.cp-skyon{padding-bottom:30px;text-shadow:0 1px 3px rgba(40,20,60,.55),0 0 10px rgba(40,20,60,.25)}
.mhd .cp-skyt{position:absolute;left:16px;bottom:8px;z-index:1;font:700 11px var(--head);background:rgba(40,20,60,.38);border-radius:999px;padding:2px 10px;color:#fff}
.mhd.cp-kM{background:linear-gradient(160deg,#FFC98F,#FF8FB2 75%)}
.mhd.cp-kA{background:linear-gradient(170deg,#FF9A62,#E96BA0 60%,#9F6BD8)}
.mhd.cp-kN{background:linear-gradient(170deg,#2A2D6B,#4B3C8F 60%,#7A4FA8)}
.mhd.cp-kR{background:linear-gradient(170deg,#7FC8EC,#8FD8C0 75%)}
.cp-sky .sun{position:absolute;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle,#FFF6B8,#FFD255 60%,rgba(255,210,85,0) 72%);left:64%;top:10%;animation:cpRise 5s ease-out both}
.cp-kA .cp-sky .sun{left:64%;background:radial-gradient(circle,#FFE29A,#FF8A4C 60%,rgba(255,138,76,0) 72%);animation:cpSet 9s ease-in-out infinite alternate}
.cp-sky .ray{position:absolute;left:calc(64% - 30px);top:calc(10% - 30px);width:106px;height:106px;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,.32) 0 8deg,transparent 8deg 24deg);animation:cpSpin 18s linear infinite;opacity:.8}
@keyframes cpRise{from{transform:translateY(60px);opacity:.3}}
@keyframes cpSet{from{top:12%}to{top:46%}}
@keyframes cpSpin{to{transform:rotate(360deg)}}
@keyframes cpFadeIn{from{opacity:0}}
.cp-sky .moon{position:absolute;left:66%;top:10%;width:34px;height:34px;border-radius:50%;box-shadow:-9px 4px 0 0 #FFF3B5;transform:rotate(-15deg);animation:cpFloat 5s ease-in-out infinite}
.cp-sky .st{position:absolute;width:6px;height:6px;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:cpTw 2.6s ease-in-out infinite;animation-delay:var(--d)}
@keyframes cpTw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.3)}}
@keyframes cpFloat{50%{transform:translateY(-4px) rotate(-15deg)}}
.cp-sky .cl{position:absolute;height:14px;border-radius:999px;background:rgba(255,255,255,.8);animation:cpDrift linear infinite}
.cp-sky .cl::before{content:"";position:absolute;width:55%;height:20px;left:18%;top:-9px;border-radius:999px;background:inherit}
.cp-sky .cl.a{width:58px;top:26%;animation-duration:26s;animation-delay:-6s}.cp-sky .cl.b{width:42px;top:56%;animation-duration:34s;animation-delay:-20s}.cp-sky .cl.c{width:50px;top:74%;animation-duration:30s;animation-delay:-12s}
@keyframes cpDrift{from{left:-80px}to{left:110%}}
.cp-sky .bird{position:absolute;width:12px;height:6px;border-top:2px solid rgba(70,50,90,.55);border-radius:50% 50% 0 0;animation:cpFly 16s linear infinite}
.cp-sky .bird::after{content:"";position:absolute;left:9px;top:-2px;width:12px;height:6px;border-top:2px solid rgba(70,50,90,.55);border-radius:50% 50% 0 0}
.cp-sky .bird.a{top:30%;animation-delay:-3s}.cp-sky .bird.b{top:44%;animation-delay:-9s}.cp-sky .bird.c{top:20%;animation-delay:-13s}
@keyframes cpFly{from{left:-30px}to{left:105%}}
.cp-cd .trk .run.cp-train{top:-4px}
.cp-cd .trk .run.cp-train svg{display:block;animation:cpRun .9s ease-in-out infinite}
.cp-cd .trk .run.cp-train.honk svg{animation:cpHonk .45s ease-in-out 4}
@keyframes cpRun{50%{transform:translateY(-1.5px)}}
@keyframes cpHonk{25%{transform:translateX(-2px) rotate(-3deg)}75%{transform:translateX(2px) rotate(3deg)}}
.cp-cd .trk .cp-stn{top:-4px;right:-6px}
.cell .cp-cake{position:absolute;left:50%;top:-12px;transform:translateX(-50%);pointer-events:none;animation:cpBob 2s ease-in-out infinite;filter:drop-shadow(0 1px 1px rgba(0,0,0,.2));z-index:3}
.cp-extra{display:flex;gap:8px;flex-wrap:wrap}
.cp-pill{flex:1 1 140px;display:flex;align-items:center;justify-content:center;gap:7px;border:0;border-radius:999px;padding:9px 12px;background:var(--card);box-shadow:var(--shadow);font:700 13px var(--head);color:var(--ink)}
.cp-pill svg{flex:0 0 auto}
.cp-shk{display:inline-flex;animation:cpShk 2.8s ease-in-out infinite}
@keyframes cpShk{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-14deg)}80%{transform:rotate(12deg)}85%{transform:rotate(-10deg)}90%{transform:rotate(6deg)}}
.cp-form select{height:44px;border-radius:14px;border:1px solid var(--line);background:var(--bg);padding:0 10px;font:inherit;font-size:16px;color:var(--ink);width:100%}
.cp-form .link{background:none;border:0;color:var(--sub);font:600 13px var(--head);padding:4px}
body:has(.fx-root) .cp-bd{z-index:9600}
.cp-bd{position:fixed;inset:0;z-index:70;background:rgba(40,20,40,.38);display:grid;place-items:center;padding:24px;animation:cpFadeIn .25s}
.cp-bdc{width:100%;max-width:340px;background:var(--card);border-radius:30px;padding:22px 20px 18px;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;box-shadow:0 20px 50px rgba(60,20,60,.3);animation:cpPop .45s cubic-bezier(.3,1.5,.5,1)}
.cp-bdc b{font:700 20px var(--head);line-height:1.4}
.cp-bdc span{font-size:14px;color:var(--sub);line-height:1.55}
.cp-bdc small{font-size:11.5px;color:var(--sub)}
.cp-bdc .primary{width:100%;height:50px;margin-top:8px;font-size:16px}
.cp-bdc .cp-lk{background:#FFE8F1;color:#B8336A;font:700 12.5px var(--head);border-radius:999px;padding:3px 12px}
@keyframes cpPop{from{transform:scale(.6) rotate(-6deg);opacity:0}}
.cell .cp-palm{top:-11px}
.cp-al{position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:22px;padding:12px 14px;background:linear-gradient(120deg,#DFF5FF,#FFE8F1 70%,#FFF3D6);box-shadow:var(--shadow);font:inherit;color:#3B2F3A;text-align:left}
.cp-albag{flex:0 0 auto;animation:cpRoll 2.4s ease-in-out infinite}
@keyframes cpRoll{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(3px) rotate(4deg)}75%{transform:translateX(-3px) rotate(-4deg)}}
.cp-alt{flex:1;min-width:0}.cp-alt small{display:block;font:700 11.5px var(--head);color:#2E9E64}.cp-alt b{display:block;font:700 17px var(--head);line-height:1.3}.cp-alt span{display:block;font-size:12px;color:#6C5F6A}
.cp-alsun{position:absolute;right:-14px;top:-14px;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle,#FFE98F,#FFD255 55%,rgba(255,210,85,0) 70%);animation:cpFloat 4s ease-in-out infinite}
.cell .cp-otb{position:absolute;right:-5px;top:-7px;font:800 9px/1 var(--head);padding:3px 4px;border-radius:7px;background:#FFD877;color:#5A3A00;box-shadow:0 0 0 1.5px #fff;pointer-events:none;z-index:3}
.cell .cp-otb.mv{background:#CFE6FB;color:#1D4FA8}
.cp-otsh{display:flex;align-items:center;gap:10px;background:#FFF4DA;border-radius:18px;padding:10px 12px;margin:2px 0 10px}
.cp-otsh.mv{background:#E1ECFE}
.cp-otsh svg{width:32px;height:32px;flex:0 0 auto}.cp-otsh b{display:block;font:700 14.5px var(--head);color:#5A3A00}.cp-otsh small{font-size:12px;color:#5E4A2A}
.cp-otsh.mv b{color:#1D4FA8}.cp-otsh.mv small{color:#2F4A72}
.cp-oth{font:700 15px var(--head);color:var(--ink);margin:6px 4px 0}
.cp-otk{display:inline-block;font:700 11px var(--head);padding:2px 8px;border-radius:999px;vertical-align:1px}
.cp-otds{display:flex;flex-wrap:wrap;gap:6px;margin:5px 0 2px}.cp-otd{display:inline-flex;align-items:center;gap:5px;font:600 12px var(--head);padding:4px 10px;border-radius:12px}.cp-otd b{font-size:13.5px}.cp-otd.no{opacity:.55}
.cp-otc{display:inline-block;margin-top:4px;font:700 11.5px var(--head);padding:3px 9px;border-radius:999px}
.cp-otc.ok{background:#DDF5E8;color:#1D6B45}.cp-otc.no{background:#F1EEF4;color:#5E5260}
.cp-tcr{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:10px 12px;font:inherit;color:var(--ink);cursor:pointer}
.cp-tcr.on{border-color:#7FD3A8;background:#E6F6EE}.cp-tcr.on .cp-apn b,.cp-tcr.on .cp-apd b{color:#14532F}.cp-tcr.on .cp-apn small,.cp-tcr.on .cp-apd small{color:#2F5E45}
.cp-tcr .cp-apn{flex:1}
.cp-tck{width:30px;height:30px;border-radius:50%;border:2px solid var(--line);display:grid;place-items:center;font:800 16px var(--head);color:#fff;flex:0 0 auto}
.cp-tcr.on .cp-tck{background:#1D8A5B;border-color:#1D8A5B}
.cp-tcw{background:#FFF4DA;border-radius:18px;padding:12px 14px;margin-top:12px;display:grid;gap:4px}.cp-tcw b{font:700 14.5px var(--head);color:#5A3A00}.cp-tcw span{font-size:13px;color:#5E4A2A;line-height:1.55}
.cp-tcl{display:block;text-align:center;margin-top:12px;padding:13px;border-radius:16px;background:var(--pink,#F06CA2);color:#fff;font:700 15px var(--head);text-decoration:none}
.cp-tcm svg{width:96px;height:96px}
.cp-tcpop .ghost{background:none;border:0;color:inherit;opacity:.75;font:600 14px var(--head);margin-top:2px}
.cp-alsh{display:flex;align-items:center;gap:10px;background:#E4F6EC;border-radius:18px;padding:10px 12px;margin:2px 0 10px}
.cp-alsh svg{width:30px;height:30px;flex:0 0 auto}.cp-alsh b{display:block;font:700 14.5px var(--head);color:#1F7350}.cp-alsh small{font-size:12px;color:#4A6A58}
.cp-alm{position:relative}.cp-alb2{position:absolute;right:-26px;bottom:2px;animation:cpRoll 2s ease-in-out infinite}
.cp-apn b svg{vertical-align:-4px}
.cp-pt{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#EEF7F1;color:#1F4A33;border-radius:18px;padding:10px 14px}
.cp-pt small{display:block;font:700 11.5px var(--head);color:#3C6B50}.cp-pt b{display:block;font:700 20px var(--head)}.cp-pt span{font-size:12px;color:#3C5A48}
.cp-pt.warn{background:#FFF3DC;color:#6B4500}.cp-pt.warn small,.cp-pt.warn span{color:#7A5310}
.cp-pt.bad{background:#FDE7E7;color:#8A1F24}.cp-pt.bad small,.cp-pt.bad span{color:#8A2E33}
.cp-rule{display:flex;align-items:center;gap:12px;background:#FFF4DA;color:#4A3200;border-radius:18px;padding:11px 14px;box-shadow:inset 0 0 0 1.5px #F4D28A}
.cp-rule b{display:block;font:700 14.5px var(--head)}.cp-rule span{display:block;font-size:12.5px;line-height:1.5;color:#5A4210}.cp-rule em{font-style:normal;font-weight:700;color:#8A3B00}
.cp-rule.pre{background:#E6F1FF;color:#1F3A66;box-shadow:inset 0 0 0 1.5px #A9C8F0}.cp-rule.pre span{color:#2C4A78}.cp-rule.pre .cp-rdots i{background:#7FA8E0;animation:cpBob 2s ease-in-out infinite}.cp-rule.pre .cp-rdots i:nth-child(2){animation-delay:.2s}.cp-rule.pre .cp-rdots i:nth-child(3){animation-delay:.4s}.cp-rule.pre .cp-rdots i:nth-child(4){animation-delay:.6s}
.cp-rdots{display:grid;grid-template-columns:repeat(2,14px);gap:4px;flex:0 0 auto}
.cp-rdots i{width:14px;height:14px;border-radius:50%;background:#3FA56B;animation:cpPop .5s both}.cp-rdots i:nth-child(2){animation-delay:.1s}.cp-rdots i:nth-child(3){animation-delay:.2s}
.cp-rdots i.over{background:#D9454B;animation:cpPop .5s .3s both,cpPulse 1.6s 1s infinite}
.cp-ptd{display:flex;gap:5px;flex:0 0 auto}
.cp-ptd i{width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px #9CCDB0}
.cp-ptd i.over{box-shadow:inset 0 0 0 2px #E8A0A3}
.cp-ptd i.u{background:#3FA56B;box-shadow:none;animation:cpPop .4s}.cp-ptd i.u.over{background:#D9454B}
.cp-ptd i.n{background:#FFD36B;box-shadow:none}
.cp-logbox{background:var(--card);border-radius:18px;box-shadow:var(--shadow);padding:2px 12px}
.cp-logbox summary{display:flex;align-items:center;gap:6px;padding:10px 0;font:700 13.5px var(--head);cursor:pointer;list-style:none;color:var(--ink)}
.cp-logbox summary svg{width:16px;height:16px}
.cp-logf{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cp-logf button{border:0;border-radius:14px;padding:9px 8px;background:#FFF4DA;color:#5A3D00;font:inherit;text-align:left}
.cp-logf button+button{background:#FFE8F1;color:#7A1F4A}
.cp-logf b{display:block;font:700 15px var(--head)}.cp-logf small{font-size:11px;line-height:1.35;display:block}
.cp-logl{display:flex;flex-direction:column;gap:4px;margin:8px 0 4px}
.cp-logl div{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--ink)}
.cp-logl div span:first-child{flex:0 0 auto;font-weight:700}.cp-logl div span:nth-child(2){flex:1;color:var(--sub);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cp-logl b{font:700 13px var(--head);color:#9C2F5E}
.cp-logl button{width:26px;height:26px;border:0;border-radius:50%;background:var(--bg);color:var(--sub);display:grid;place-items:center;padding:0}.cp-logl button svg{width:13px;height:13px}
.cp-save{flex:0 0 auto;border:0;border-radius:14px;background:#DDF5E8;color:#1D6B45;padding:3px 8px;font:inherit;line-height:1.1;text-align:center}
.cp-save b{display:block;font:700 15px var(--head)}.cp-save small{font-size:10px}
.cp-save:active{transform:scale(.92)}
.cp-bdc .link{background:none;border:0;color:var(--sub);font:600 13.5px var(--head);padding:6px}
/* ตัวหนังสือบนพื้นสีอ่อน ให้เข้มพอทั้งโหมดสว่างและโหมดมืด */
.cp-tile{color:#3B2F3A}.cp-tile small{color:#5E5260}
.cp-dc{color:#5E5260}.cp-dc.rs{color:#1D6B45}.cp-dc.lv{color:#9C2F5E}
.cp-pal{color:#3B2F3A}
.cp-mc{color:#6C5F6A}.cp-mc.on{color:#9C2F5E}.cp-mc.half{color:#8E3F62}
.cp-days button{color:var(--t)}.cp-days button small{color:#5E5260}.cp-days button.on{background:#fff}
.cp-mine{color:#3B2F3A}.cp-mine small{color:#5E5260}.cp-mine b{color:var(--t)}
.cp-cd{color:var(--t)}
.cp-ap.clash{background:linear-gradient(90deg,rgba(229,72,77,.14),transparent 60%),var(--card)}
.cp-fam{color:#3B2F3A;background:linear-gradient(180deg,#FFEAF3,#FFFDFE 140px)}.cp-fam .cp-fh span,.cp-fam .cp-leg,.cp-fam .cp-mh span{color:#5E5260}
.cp-fc.b{color:var(--t)}.cp-fc.f{color:#1D6B45}
.cp-yr .cp-ym small,.cp-ys small{color:var(--sub)}
@media (prefers-reduced-motion: reduce){.cp-albag,.cp-alsun,.cp-alb2{animation:none}}
@media (prefers-reduced-motion: reduce){.cp-sky *,.cp-cd .trk .run.cp-train svg,.cell .cp-cake,.cp-shk,.cp-bdc{animation:none!important}}
@media (prefers-reduced-motion: reduce){.cp-tile,.cp-sw,.cell .cp-hrt,.cp-dc.lv,.cp-dot,.cell .cp-pin.x,.cp-mc i,.cp-yg i.now{animation:none}}
`;
const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
