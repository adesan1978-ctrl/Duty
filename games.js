/* เกมกระดาน หมากฮอส หมากรุกไทย ไพ่ชมพู ขบวนป่วน เล่นกับบอทหรือออนไลน์ โหลดเมื่อเปิดใช้ */
(function(){
/* ---------- ภาพตัวหมากและไพ่ ---------- */
const TEAM = [
  {n:'ชมพู', body:'#F9A8C9', deep:'#E0699B', soft:'#FFE1EC', ink:'#7A1F48'},
  {n:'ฟ้า', body:'#9CCBF5', deep:'#4E93D9', soft:'#E1F0FF', ink:'#1B4A7A'}
];
const face = (cx, cy, s, mood) => {
  const e = 3.2 * s, dx = 7 * s;
  const eyes = mood === 'wink' ? `<path d="M${cx - dx - e} ${cy} q${e} ${-e} ${e * 2} 0" stroke="#3B2340" stroke-width="${1.8 * s}" fill="none" stroke-linecap="round"/><circle cx="${cx + dx}" cy="${cy}" r="${e * .8}" fill="#3B2340"/>`
    : mood === 'sleep' ? `<path d="M${cx - dx - e} ${cy} q${e} ${e} ${e * 2} 0 M${cx + dx - e} ${cy} q${e} ${e} ${e * 2} 0" stroke="#3B2340" stroke-width="${1.8 * s}" fill="none" stroke-linecap="round"/>`
    : `<circle cx="${cx - dx}" cy="${cy}" r="${e * .8}" fill="#3B2340"/><circle cx="${cx + dx}" cy="${cy}" r="${e * .8}" fill="#3B2340"/><circle cx="${cx - dx + 1 * s}" cy="${cy - 1 * s}" r="${e * .28}" fill="#fff"/><circle cx="${cx + dx + 1 * s}" cy="${cy - 1 * s}" r="${e * .28}" fill="#fff"/>`;
  return `${eyes}<ellipse cx="${cx - dx - 3 * s}" cy="${cy + 5 * s}" rx="${3 * s}" ry="${1.8 * s}" fill="#FF7FA8" opacity=".55"/><ellipse cx="${cx + dx + 3 * s}" cy="${cy + 5 * s}" rx="${3 * s}" ry="${1.8 * s}" fill="#FF7FA8" opacity=".55"/><path d="M${cx - 3 * s} ${cy + 4 * s} q${3 * s} ${3 * s} ${6 * s} 0" stroke="#3B2340" stroke-width="${1.6 * s}" fill="none" stroke-linecap="round"/>`;
};
const crown = (cx, y, w, col) => `<path d="M${cx - w} ${y + w * .9} l${w * .25} ${-w * 1.1} l${w * .45} ${w * .6} l${w * .3} ${-w * .9} l${w * .3} ${w * .9} l${w * .45} ${-w * .6} l${w * .25} ${w * 1.1}z" fill="${col || '#FFD25E'}" stroke="#C8901C" stroke-width="1.2" stroke-linejoin="round"/><circle cx="${cx}" cy="${y - w * .05}" r="${w * .16}" fill="#FF7FA8"/>`;
/* หมากฮอส รถไฟฟ้าตัวกลม */
function svgChecker(team, king){
  const T = TEAM[team];
  return `<svg viewBox="0 0 64 64" class="gp-svg"><ellipse cx="32" cy="57" rx="20" ry="4" fill="#00000022"/>
    <rect x="9" y="${king ? 20 : 14}" width="46" height="${king ? 36 : 40}" rx="16" fill="${T.body}" stroke="${T.deep}" stroke-width="2.5"/>
    <rect x="15" y="${king ? 25 : 20}" width="34" height="13" rx="6" fill="#fff" opacity=".92"/>
    <rect x="15" y="${king ? 25 : 20}" width="34" height="13" rx="6" fill="${T.soft}" opacity=".5"/>
    ${face(32, king ? 31 : 26, 1, king ? 'wink' : '')}
    <circle cx="20" cy="${king ? 49 : 47}" r="3" fill="#FFE7A8" stroke="${T.deep}"/><circle cx="44" cy="${king ? 49 : 47}" r="3" fill="#FFE7A8" stroke="${T.deep}"/>
    ${king ? crown(32, 8, 12) + '<path class="gp-twk" d="M50 10l1.5 3.5 3.5 1.5-3.5 1.5L50 20l-1.5-3.5L45 15l3.5-1.5z" fill="#FFF3B0"/>' : ''}
  </svg>`;
}
/* หมากรุกไทย ตัวละคร */
function svgMakruk(t, team){
  const T = TEAM[team], b = T.body, d = T.deep, s = T.soft;
  const base = `<ellipse cx="32" cy="58" rx="19" ry="4" fill="#00000022"/><ellipse cx="32" cy="55" rx="17" ry="5" fill="${d}"/><ellipse cx="32" cy="53.5" rx="17" ry="5" fill="${b}"/>`;
  let body = '';
  if (t === 'P') body = `<ellipse cx="32" cy="38" rx="13" ry="15" fill="#FFF6EA" stroke="${d}" stroke-width="2.2"/><path d="M32 26 q-3 12 0 24 q3 -12 0 -24" fill="${s}" stroke="${d}" stroke-width="1.4"/>${[30,34,38,42].map(y => `<path d="M29 ${y} h-3 M35 ${y} h3" stroke="${d}" stroke-width="1.2" stroke-linecap="round"/>`).join('')}${face(32, 34, .8)}`;
  else if (t === 'Q' || t === 'M') body = `<circle cx="32" cy="36" r="15" fill="${b}" stroke="${d}" stroke-width="2.2"/><circle cx="27" cy="30" r="4" fill="#fff" opacity=".55"/>${face(32, 37, .95)}${t === 'M' ? `<ellipse cx="44" cy="46" rx="5" ry="6" fill="#FFF6EA" stroke="${d}" stroke-width="1.2"/><path d="M44 41 v10" stroke="${d}" stroke-width="1"/>` : ''}<path d="M22 22 q10 -8 20 0 l-3 3 q-7 -5 -14 0z" fill="#FFD25E" stroke="#C8901C" stroke-width="1.2"/><circle cx="32" cy="18" r="2.6" fill="#7FD3FF"/>`;
  else if (t === 'B') body = `<ellipse cx="17" cy="34" rx="8" ry="11" fill="${b}" stroke="${d}" stroke-width="2"/><ellipse cx="47" cy="34" rx="8" ry="11" fill="${b}" stroke="${d}" stroke-width="2"/><ellipse cx="17" cy="34" rx="4.5" ry="7" fill="#FFC6DA"/><ellipse cx="47" cy="34" rx="4.5" ry="7" fill="#FFC6DA"/><circle cx="32" cy="34" r="13" fill="${b}" stroke="${d}" stroke-width="2.2"/><path d="M32 40 q0 9 5 10 q3 0 2 -3" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M32 40 q0 9 5 10 q3 0 2 -3" stroke="${b}" stroke-width="2.6" fill="none" stroke-linecap="round"/>${face(32, 31, .8)}<path d="M26 21 h12 l-2 4 h-8z" fill="#FFD25E" stroke="#C8901C"/>`;
  else if (t === 'N') body = `<path d="M20 50 q-2 -18 6 -28 q4 -6 12 -6 q10 2 12 12 l-2 6 q-6 -2 -9 2 q-1 8 3 14z" fill="${b}" stroke="${d}" stroke-width="2.2" stroke-linejoin="round"/><path d="M26 18 q-6 6 -6 16 q4 -4 6 -2 q-2 -6 4 -10z" fill="${d}"/><path d="M34 14 l3 -6 l3 7" fill="${b}" stroke="${d}" stroke-width="1.6"/><circle cx="40" cy="26" r="2.6" fill="#3B2340"/><circle cx="40.8" cy="25.2" r=".9" fill="#fff"/><ellipse cx="47" cy="33" rx="2" ry="1.4" fill="#3B2340"/><ellipse cx="38" cy="32" rx="2.8" ry="1.7" fill="#FF7FA8" opacity=".55"/>`;
  else if (t === 'R') body = `<path d="M31 16 v24" stroke="#A97A4A" stroke-width="2.4"/><path d="M32 17 q12 6 10 20 h-10z" fill="#fff" stroke="${d}" stroke-width="1.8"/><path d="M14 40 h36 q-3 11 -14 11 h-8 q-11 0 -14 -11z" fill="${b}" stroke="${d}" stroke-width="2.2" stroke-linejoin="round"/>${face(32, 44, .7)}<path d="M10 52 q6 -3 12 0 q6 3 12 0 q6 -3 12 0 q6 3 8 0" stroke="#7FD3FF" stroke-width="2" fill="none"/>`;
  else if (t === 'K') body = `<path d="M18 52 q-2 -16 14 -18 q16 2 14 18z" fill="${d}"/><circle cx="32" cy="34" r="14" fill="${b}" stroke="${d}" stroke-width="2.2"/><circle cx="27" cy="29" r="4" fill="#fff" opacity=".5"/>${face(32, 35, .95)}${crown(32, 12, 11)}`;
  return `<svg viewBox="0 0 64 64" class="gp-svg">${base}${body}</svg>`;
}
/* ไพ่ชมพู */
const CARD_COL = [
  {n:'ชมพู', bg:'#F7A1C4', dk:'#C94C84', lt:'#FFE3EE'},
  {n:'ฟ้า', bg:'#8EC5F2', dk:'#3E82C9', lt:'#E3F1FF'},
  {n:'เหลือง', bg:'#FFD66E', dk:'#C79310', lt:'#FFF5D6'},
  {n:'เขียว', bg:'#8FD9AE', dk:'#2E9663', lt:'#E1F7EA'},
];
const miniTrain = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-14" y="-10" width="28" height="20" rx="8" fill="#fff" stroke="${col}" stroke-width="2"/><rect x="-9" y="-6" width="18" height="7" rx="3" fill="#BFE6FF"/><circle cx="-5" cy="-2.5" r="1.4" fill="#3B2340"/><circle cx="5" cy="-2.5" r="1.4" fill="#3B2340"/><path d="M-2 1.5 q2 2 4 0" stroke="#3B2340" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M-16 13 h32" stroke="${col}" stroke-width="2.4" stroke-linecap="round"/></g>`;
function cardLabel(v){ return v === 'S' ? 'ข้าม' : v === 'T' ? 'กลับทิศ' : v === 'D2' ? '+2' : v === 'W' ? 'เปลี่ยนสี' : v === 'W4' ? '+4' : v === 'P' ? 'ส่อง' : v === 'X' ? 'สลับมือ' : v === 'R' ? '+สุ่ม' : String(v); }
function svgCard(card){
  if (!card) return svgCardBack();
  const wild = card.v === 'W' || card.v === 'W4', C = wild ? {bg:'#3B2E5A', dk:'#2A1F44', lt:'#FFFFFF'} : CARD_COL[card.c];
  const corner = card.v === 'S' ? '⊘' : card.v === 'T' ? '⇄' : card.v === 'D2' ? '+2' : card.v === 'W' ? '★' : card.v === 'W4' ? '+4' : card.v;
  let mid;
  if (wild) mid = `<g transform="translate(50 74)">${[0,1,2,3].map(i => `<path d="M0 0 L${Math.cos(i * Math.PI / 2 - Math.PI / 2) * 30} ${Math.sin(i * Math.PI / 2 - Math.PI / 2) * 30} A30 30 0 0 1 ${Math.cos((i + 1) * Math.PI / 2 - Math.PI / 2) * 30} ${Math.sin((i + 1) * Math.PI / 2 - Math.PI / 2) * 30}z" fill="${CARD_COL[i].bg}"/>`).join('')}<circle r="14" fill="#fff"/>${card.v === 'W4' ? '<text y="6" text-anchor="middle" font-size="17" font-weight="800" fill="#3B2E5A">+4</text>' : '<path class="gp-twk" d="M0 -9 l2.6 6 6.4 .6 -4.8 4.2 1.4 6.4 -5.6 -3.4 -5.6 3.4 1.4 -6.4 -4.8 -4.2 6.4 -.6z" fill="#FFD25E"/>'}</g>`;
  else if (card.v === 'S') mid = `<circle cx="50" cy="72" r="24" fill="#fff"/><circle cx="50" cy="72" r="17" fill="none" stroke="${C.dk}" stroke-width="5"/><path d="M38 84 L62 60" stroke="${C.dk}" stroke-width="5" stroke-linecap="round"/>`;
  else if (card.v === 'T') mid = `<circle cx="50" cy="72" r="26" fill="#fff"/><path d="M36 82 v-14 a14 14 0 0 1 28 0 v8" stroke="${C.dk}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 72 l8 9 l8 -9" fill="none" stroke="${C.dk}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M30 90 h40" stroke="${C.dk}" stroke-width="2" stroke-dasharray="3 3"/>`;
  else if (card.v === 'D2') mid = `<g transform="rotate(-10 50 72)"><rect x="32" y="52" width="26" height="36" rx="6" fill="#fff" stroke="${C.dk}" stroke-width="2.5"/></g><g transform="rotate(8 50 72)"><rect x="42" y="56" width="26" height="36" rx="6" fill="#fff" stroke="${C.dk}" stroke-width="2.5"/><text x="55" y="80" text-anchor="middle" font-size="15" font-weight="800" fill="${C.dk}">+2</text></g>`;
  else mid = `<ellipse cx="50" cy="72" rx="28" ry="36" fill="#fff" transform="rotate(-18 50 72)"/><text x="50" y="88" text-anchor="middle" font-size="46" font-weight="900" fill="${C.dk}" font-family="system-ui,sans-serif" stroke="#fff" stroke-width="1">${card.v}</text>${card.v === 6 || card.v === 9 ? `<path d="M38 94 h24" stroke="${C.dk}" stroke-width="3" stroke-linecap="round"/>` : ''}`;
  return `<svg viewBox="0 0 100 146" class="gc-svg"><rect x="1" y="1" width="98" height="144" rx="11" fill="#fff"/><rect x="5" y="5" width="90" height="136" rx="8" fill="${C.bg}"/>
    ${wild ? '' : `<g opacity=".18">${[0,1,2,3,4].map(i => `<circle cx="${12 + i * 19}" cy="${i % 2 ? 128 : 18}" r="6" fill="#fff"/>`).join('')}</g>`}
    ${mid}
    ${wild ? '' : miniTrain(50, 122, .7, C.dk)}
    <text x="14" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="3.2" paint-order="stroke" font-family="system-ui,sans-serif">${corner}</text>
    <text x="86" y="132" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="3.2" paint-order="stroke" font-family="system-ui,sans-serif" transform="rotate(180 86 127)">${corner}</text></svg>`;
}
function svgCardBack(){
  return `<svg viewBox="0 0 100 146" class="gc-svg"><rect x="1" y="1" width="98" height="144" rx="11" fill="#fff"/><rect x="5" y="5" width="90" height="136" rx="8" fill="#E0699B"/>
    <g opacity=".22">${Array.from({length:6}, (_, i) => `<path d="M5 ${20 + i * 24} q22 -10 45 0 t45 0" stroke="#fff" stroke-width="3" fill="none"/>`).join('')}</g>
    <ellipse cx="50" cy="73" rx="34" ry="44" fill="#fff" transform="rotate(-18 50 73)"/>
    ${miniTrain(50, 62, 1.3, '#E0699B')}
    <text x="50" y="100" text-anchor="middle" font-size="15" font-weight="900" fill="#C94C84" font-family="system-ui,sans-serif">ไพ่ชมพู</text></svg>`;
}
/* ---------- กติกาหมากฮอสไทย ---------- */
const CK = {
  init(){
    const b = Array(64).fill(null); let id = 0;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if ((r + c) % 2 === 1) {
      if (r <= 1) b[r * 8 + c] = {id:id++, s:1, k:false};
      else if (r >= 6) b[r * 8 + c] = {id:id++, s:0, k:false};
    }
    return {b, turn:0, quiet:0, last:null, winner:null};
  },
  in:(r, c) => r >= 0 && r < 8 && c >= 0 && c < 8,
  // หาทางกินต่อเนื่องจากช่อง sq ของหมาก p คืนรายการเส้นทาง
  caps(b, sq, p, taken){
    const r0 = sq >> 3, c0 = sq & 7, out = [];
    const dirs = p.k ? [[-1,-1],[-1,1],[1,-1],[1,1]] : (p.s === 0 ? [[-1,-1],[-1,1]] : [[1,-1],[1,1]]);
    for (const [dr, dc] of dirs) {
      let r = r0 + dr, c = c0 + dc;
      if (p.k) while (CK.in(r, c) && !b[r * 8 + c]) { r += dr; c += dc; }
      if (!CK.in(r, c)) continue;
      const mid = r * 8 + c, q = b[mid];
      if (!q || q.s === p.s || taken.includes(mid)) continue;
      const lr = r + dr, lc = c + dc;
      if (!CK.in(lr, lc) || b[lr * 8 + lc]) continue;
      const land = lr * 8 + lc, nt = taken.concat(mid);
      const nb = b.slice(); nb[land] = p; nb[sq] = null;
      const promo = !p.k && ((p.s === 0 && lr === 0) || (p.s === 1 && lr === 7));
      const more = promo ? [] : CK.caps(nb, land, p, nt);
      if (more.length) more.forEach(m => out.push({path:[sq].concat(m.path), caps:[mid].concat(m.caps)}));
      else out.push({path:[sq, land], caps:[mid]});
    }
    return out;
  },
  moves(st){
    const b = st.b, s = st.turn, caps = [], steps = [];
    for (let i = 0; i < 64; i++) { const p = b[i]; if (!p || p.s !== s) continue;
      CK.caps(b, i, p, []).forEach(m => caps.push(m));
      const r0 = i >> 3, c0 = i & 7, dirs = p.k ? [[-1,-1],[-1,1],[1,-1],[1,1]] : (s === 0 ? [[-1,-1],[-1,1]] : [[1,-1],[1,1]]);
      for (const [dr, dc] of dirs) { let r = r0 + dr, c = c0 + dc;
        while (CK.in(r, c) && !b[r * 8 + c]) { steps.push({path:[i, r * 8 + c], caps:[]}); if (!p.k) break; r += dr; c += dc; } }
    }
    return caps.length ? caps : steps;      // ต้องกินถ้ากินได้
  },
  apply(st, m){
    const b = st.b.slice(), from = m.path[0], to = m.path[m.path.length - 1], p = Object.assign({}, b[from]);
    b[from] = null; m.caps.forEach(x => b[x] = null);
    if (!p.k && ((p.s === 0 && (to >> 3) === 0) || (p.s === 1 && (to >> 3) === 7))) p.k = true;
    b[to] = p;
    const n = {b, turn:1 - st.turn, quiet:m.caps.length ? 0 : st.quiet + 1, last:{from, to, caps:m.caps, path:m.path}, winner:null};
    const left = [0, 1].map(s => b.filter(x => x && x.s === s).length);
    if (!left[n.turn]) n.winner = st.turn;
    else if (!CK.moves(n).length) n.winner = st.turn;
    else if (n.quiet >= 60) n.winner = 'draw';
    return n;
  },
  score(st, s){
    let v = 0; st.b.forEach((p, i) => { if (!p) return; const w = p.k ? 3.2 : 1 + (p.s === 0 ? (7 - (i >> 3)) : (i >> 3)) * .05; v += p.s === s ? w : -w; });
    return v;
  },
};
/* ---------- กติกาหมากรุกไทย ---------- */
const MK = {
  init(){
    const b = Array(64).fill(null); let id = 0;
    const back0 = ['R','N','B','Q','K','B','N','R'], back1 = ['R','N','B','K','Q','B','N','R'];
    for (let c = 0; c < 8; c++) {
      b[7 * 8 + c] = {id:id++, s:0, t:back0[c]}; b[5 * 8 + c] = {id:id++, s:0, t:'P'};
      b[0 * 8 + c] = {id:id++, s:1, t:back1[c]}; b[2 * 8 + c] = {id:id++, s:1, t:'P'};
    }
    return {b, turn:0, quiet:0, last:null, winner:null, check:false};
  },
  in:(r, c) => r >= 0 && r < 8 && c >= 0 && c < 8,
  pseudo(b, s){
    const out = [], fw = s === 0 ? -1 : 1;
    const add = (f, r, c, capOnly, moveOnly) => { if (!MK.in(r, c)) return false; const q = b[r * 8 + c];
      if (q && q.s === s) return false; if (q && moveOnly) return false; if (!q && capOnly) return true; out.push([f, r * 8 + c]); return !q; };
    for (let i = 0; i < 64; i++) { const p = b[i]; if (!p || p.s !== s) continue; const r = i >> 3, c = i & 7;
      switch (p.t) {
        case 'K': for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) if (dr || dc) add(i, r + dr, c + dc); break;
        case 'Q': case 'M': [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([dr, dc]) => add(i, r + dr, c + dc)); break;
        case 'B': [[-1,-1],[-1,1],[1,-1],[1,1],[fw,0]].forEach(([dr, dc]) => add(i, r + dr, c + dc)); break;
        case 'N': [[-2,-1],[-2,1],[2,-1],[2,1],[-1,-2],[-1,2],[1,-2],[1,2]].forEach(([dr, dc]) => add(i, r + dr, c + dc)); break;
        case 'R': [[-1,0],[1,0],[0,-1],[0,1]].forEach(([dr, dc]) => { let rr = r + dr, cc = c + dc; while (add(i, rr, cc)) { rr += dr; cc += dc; } }); break;
        case 'P': add(i, r + fw, c, false, true); add(i, r + fw, c - 1, true); add(i, r + fw, c + 1, true); break;
      }
    }
    return out;
  },
  attacked(b, sq, by){ return MK.pseudo(b, by).some(m => m[1] === sq); },
  kingAt(b, s){ return b.findIndex(p => p && p.s === s && p.t === 'K'); },
  doMove(b, f, t){
    const nb = b.slice(), p = Object.assign({}, nb[f]); nb[f] = null;
    if (p.t === 'P' && ((p.s === 0 && (t >> 3) === 2) || (p.s === 1 && (t >> 3) === 5))) p.t = 'M';
    nb[t] = p; return nb;
  },
  moves(st){
    const s = st.turn;
    return MK.pseudo(st.b, s).filter(([f, t]) => { const nb = MK.doMove(st.b, f, t); return !MK.attacked(nb, MK.kingAt(nb, s), 1 - s); });
  },
  apply(st, [f, t]){
    const cap = !!st.b[t], pawn = st.b[f].t === 'P', b = MK.doMove(st.b, f, t);
    const n = {b, turn:1 - st.turn, quiet:cap || pawn ? 0 : st.quiet + 1, last:{from:f, to:t, caps:cap ? [t] : []}, winner:null, check:false};
    n.check = MK.attacked(b, MK.kingAt(b, n.turn), st.turn);
    if (!MK.moves(n).length) n.winner = n.check ? st.turn : 'draw';
    else if (b.filter(Boolean).length === 2 || n.quiet >= 128) n.winner = 'draw';
    return n;
  },
  VAL:{K:0, Q:1.8, M:1.8, B:2.6, N:3.2, R:5, P:1},
  score(st, s){
    let v = 0; st.b.forEach((p, i) => { if (!p) return; let w = MK.VAL[p.t]; const r = i >> 3, c = i & 7;
      if (p.t === 'P') w += (p.s === 0 ? 5 - r : r - 2) * .08; if (p.t === 'N' || p.t === 'B') w += (3.5 - Math.abs(3.5 - c)) * .04;
      v += p.s === s ? w : -w; });
    if (st.winner === s) v += 1000; else if (st.winner === 1 - s) v -= 1000;
    return v;
  },
};
/* บอทเดินหมาก มินิแมกซ์ตัดกิ่ง */
function botPick(G, st, depth){
  const me = st.turn;
  const search = (s, d, a, bb) => {
    if (s.winner != null) return s.winner === me ? 900 + d : s.winner === 'draw' ? 0 : -900 - d;
    if (d === 0) return G.score(s, me);
    const ms = G.moves(s); if (!ms.length) return G.score(s, me);
    if (s.turn === me) { let v = -1e9; for (const m of ms) { v = Math.max(v, search(G.apply(s, m), d - 1, a, bb)); a = Math.max(a, v); if (a >= bb) break; } return v; }
    let v = 1e9; for (const m of ms) { v = Math.min(v, search(G.apply(s, m), d - 1, a, bb)); bb = Math.min(bb, v); if (a >= bb) break; } return v;
  };
  const ms = G.moves(st); let best = [], bv = -1e9;
  ms.forEach(m => { const v = search(G.apply(st, m), depth - 1, -1e9, 1e9) + Math.random() * .05; if (v > bv + 1e-9) { bv = v; best = [m]; } });
  return best[0] || ms[0];
}
/* ---------- ไพ่ชมพู (กติกาแบบ UNO จริง) ---------- */
const PC_PTS = c => typeof c.v === 'number' ? c.v : (c.v === 'W' || c.v === 'W4') ? 50 : 20;
const PC = {
  deck(neo){
    const d = []; let id = 0;
    for (let c = 0; c < 4; c++) { d.push({id:id++, c, v:0}); for (let v = 1; v <= 9; v++) for (let k = 0; k < 2; k++) d.push({id:id++, c, v});
      for (const v of ['S','T','D2']) for (let k = 0; k < 2; k++) d.push({id:id++, c, v});
      if (neo) for (const v of ['P','X','R']) d.push({id:id++, c, v}); }
    for (let k = 0; k < 4; k++) { d.push({id:id++, c:-1, v:'W'}); d.push({id:id++, c:-1, v:'W4'}); }
    for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
    return d;
  },
  /* rules: stack ซ้อน+2/+4, chal ท้า+4, sz กติกา 7 สลับ 0 ส่งต่อ, jump แทรกตา ; goal: 0 = รอบเดียว หรือแต้มเป้าหมาย */
  init(n, opt){
    opt = opt || {}; const rules = Object.assign({stack:true, chal:true, sz:false, jump:false, neo:true}, opt.rules || {});
    const st = {n, rules, goal:opt.goal == null ? 0 : opt.goal, scores:Array(n).fill(0), round:0, dealer:n - 1, winner:null, seq:0};
    PC.deal(st); return st;
  },
  deal(st){
    const deck = PC.deck(st.rules && st.rules.neo), hn = st.rules && st.rules.party ? 4 : 7; st.hands = Array.from({length:st.n}, () => deck.splice(0, hn));
    let top; do { top = deck.shift(); if (typeof top.v !== 'number') deck.push(top); else break; } while (true);
    Object.assign(st, {deck, pile:[top], color:top.c, dir:1, drew:null, msg:'เริ่มเกม', shout:null, pend:null, w4:null, risk:null, called:{}, rw:null, phase:'play', ev:{k:'deal', seq:st.seq + 1}});
    st.round++; st.dealer = (st.dealer + 1) % st.n; st.turn = (st.dealer + 1) % st.n; st.seq++;
  },
  cp: st0 => JSON.parse(JSON.stringify(st0)),
  top: st => st.pile[st.pile.length - 1],
  canPlay(st, card, who){
    if (st.phase !== 'play') return false;
    if (st.drew != null && who != null && card.id !== st.drew) return false;
    if (st.pend) return st.rules.stack && (card.v === st.pend.v || (st.pend.v === 'D2' && card.v === 'W4'));
    const top = PC.top(st); return card.c === -1 || card.c === st.color || card.v === top.v;
  },
  /* แทรกตา: ไพ่สีและเลขตรงกับใบกลางเป๊ะ ลงได้แม้ไม่ใช่ตาเรา */
  canJump(st, card, who){ if (!st.rules.jump || st.phase !== 'play' || st.pend || who === st.turn || st.winner != null) return false; const t = PC.top(st); return card.c !== -1 && card.c === t.c && card.v === t.v; },
  nextOf(st, k, from){ return (((from == null ? st.turn : from) + st.dir * (k || 1)) % st.n + st.n) % st.n; },
  draw(st, who, k){ for (let i = 0; i < k; i++) { if (!st.deck.length) { const top = st.pile.pop(); st.deck = st.pile.map(c => ({id:c.id, c:c.v === 'W' || c.v === 'W4' ? -1 : c.c, v:c.v})); st.pile = [top]; for (let x = st.deck.length - 1; x > 0; x--) { const j = Math.floor(Math.random() * (x + 1)); [st.deck[x], st.deck[j]] = [st.deck[j], st.deck[x]]; } } if (st.deck.length) st.hands[who].push(st.deck.shift()); } },
  /* ใครถือไพ่ 1 ใบโดยยังไม่ได้กดชมพู หมดสิทธิ์โดนจับเมื่อมีคนเล่นตาถัดไป */
  clearRisk(st, who){ if (st.risk != null && st.risk !== who) st.risk = null; },
  endRound(st, who){
    const pts = st.hands.reduce((a, h, i) => i === who ? a : a + h.reduce((b, c) => b + PC_PTS(c), 0), 0);
    st.scores[who] += pts; st.rw = {who, pts, seq:st.seq};
    if (!st.goal || st.scores[who] >= st.goal) { st.winner = who; st.phase = 'over'; st.msg = 'win'; }
    else st.phase = 'round';
  },
  nextRound(st0){ const st = PC.cp(st0); if (st.phase !== 'round') return null; PC.deal(st); return st; },
  play(st0, who, cardId, color, target){
    const st = PC.cp(st0); if (st.winner != null || st.phase !== 'play') return null;
    const h = st.hands[who], i = h.findIndex(c => c.id === cardId); if (i < 0) return null;
    const card = h[i], jump = st.turn !== who;
    if (jump ? !PC.canJump(st, card, who) : !PC.canPlay(st, card, who)) return null;
    if (jump) st.turn = who;
    const before = st.color, hadColor = h.some(c => c.id !== card.id && c.c === before);
    h.splice(i, 1); const placed = Object.assign({}, card); if (card.c === -1) placed.c = color == null ? 0 : color;
    st.pile.push(placed); st.color = placed.c; st.drew = null; st.seq++; st.w4 = null;
    PC.clearRisk(st, who);
    if (h.length === 1) { if (st.called[who]) { st.shout = who; } else { st.risk = who; st.shout = null; } } else st.shout = null;
    if (h.length !== 1) delete st.called[who];
    st.last = {who, card:placed};
    const evb = {k:'play', who, card:placed, jump, seq:st.seq};
    if (!h.length) { st.ev = evb; PC.endRound(st, who); if (card.v === 'D2' || card.v === 'W4') PC.draw(st, PC.nextOf(st, 1), card.v === 'D2' ? 2 : 4); if (card.v === 'R') { const rn = 1 + Math.floor(Math.random() * 6); PC.draw(st, PC.nextOf(st, 1), rn); } return st; }
    let skip = 1, vic = null;
    if (card.v === 'T') { if (st.n === 2) skip = 2; else st.dir = -st.dir; }
    if (card.v === 'S') { skip = 2; vic = PC.nextOf(st, 1); }
    if (card.v === 'D2' || card.v === 'W4') {
      const add = card.v === 'D2' ? 2 : 4; vic = PC.nextOf(st, 1);
      if (st.rules.stack || (card.v === 'W4' && st.rules.chal)) {
        st.pend = {v:card.v, n:(st.pend ? st.pend.n : 0) + add, by:who};
        if (card.v === 'W4' && st.rules.chal && st.pend.n === 4) st.w4 = {by:who, bad:hadColor, prev:before};
        st.turn = vic; st.ev = Object.assign(evb, {vic, pend:st.pend.n}); return st;
      }
      PC.draw(st, vic, add); skip = 2;
    }
    if (card.v === 'R') { const rn = 1 + Math.floor(Math.random() * 6); vic = PC.nextOf(st, 1); PC.draw(st, vic, rn); delete st.called[vic]; if (st.risk === vic) st.risk = null; evb.rn = rn; skip = 2; }
    if (card.v === 'X' && st.n > 1) { const H = st.hands.slice(); for (let k = 0; k < st.n; k++) st.hands[(k + st.dir + st.n) % st.n] = H[k]; evb.rot = 1; st.called = {}; st.risk = null; }
    if (card.v === 'P') evb.peek = 1;
    if (st.rules.sz && card.v === 7 && st.n > 1) { const t = target != null && target !== who ? target : PC.fewest(st, who); [st.hands[who], st.hands[t]] = [st.hands[t], st.hands[who]]; evb.swap = t; st.called = {}; st.risk = null; }
    if (st.rules.sz && card.v === 0 && st.n > 1) { const H = st.hands.slice(); for (let k = 0; k < st.n; k++) st.hands[(k + st.dir + st.n) % st.n] = H[k]; evb.rot = 1; st.called = {}; st.risk = null; }
    st.turn = PC.nextOf(st, skip); st.ev = Object.assign(evb, {vic}); return st;
  },
  fewest(st, who){ let b = -1; st.hands.forEach((h, i) => { if (i !== who && (b < 0 || h.length < st.hands[b].length)) b = i; }); return b; },
  /* รับจั่วสะสมจาก +2/+4 */
  take(st0, who){
    const st = PC.cp(st0); if (st.turn !== who || !st.pend || st.phase !== 'play') return null;
    const n = st.pend.n; PC.draw(st, who, n); st.pend = null; st.w4 = null; st.seq++; PC.clearRisk(st, who); delete st.called[who];
    st.turn = PC.nextOf(st, 1); st.ev = {k:'take', who, n, seq:st.seq}; return st;
  },
  /* ท้าไพ่ +4: ถ้าคนลงยังมีสีเดิมอยู่ = โกง โดนจั่ว 4 เอง / ถ้าไม่ได้โกง คนท้าจั่ว 6 */
  challenge(st0, who){
    const st = PC.cp(st0); if (st.turn !== who || !st.w4 || !st.pend || st.phase !== 'play') return null;
    const {by, bad} = st.w4; st.seq++; PC.clearRisk(st, who);
    if (bad) { PC.draw(st, by, 4); st.pend = null; st.w4 = null; st.ev = {k:'chal', who, by, ok:true, seq:st.seq}; delete st.called[by]; }
    else { PC.draw(st, who, 6); st.pend = null; st.w4 = null; st.turn = PC.nextOf(st, 1); st.ev = {k:'chal', who, by, ok:false, seq:st.seq}; delete st.called[who]; }
    return st;
  },
  drawOne(st0, who){
    const st = PC.cp(st0); if (st.winner != null || st.turn !== who || st.drew != null || st.pend || st.phase !== 'play') return null;
    PC.draw(st, who, 1); st.seq++; st.shout = null; PC.clearRisk(st, who); delete st.called[who];
    const got = st.hands[who][st.hands[who].length - 1];
    if (!got || !PC.canPlay(Object.assign({}, st, {drew:null}), got)) { st.turn = PC.nextOf(st, 1); st.ev = {k:'draw', who, seq:st.seq}; }
    else { st.drew = got.id; st.ev = {k:'drawok', who, seq:st.seq}; }
    return st;
  },
  pass(st0, who){ const st = PC.cp(st0); if (st.turn !== who || st.drew == null) return null; st.drew = null; st.turn = PC.nextOf(st, 1); st.seq++; st.ev = {k:'pass', who, seq:st.seq}; return st; },
  /* กดชมพู: ได้ตอนเหลือ 2 ใบในตาเรา หรือเหลือ 1 ใบแล้วยังไม่โดนจับ */
  call(st0, who){
    const st = PC.cp(st0), n = st.hands[who].length; if (st.phase !== 'play' || st.winner != null) return null;
    if (n === 2 && st.turn === who && !st.called[who]) { st.called[who] = 1; st.seq++; st.ev = {k:'call', who, seq:st.seq}; return st; }
    if (n === 1 && st.risk === who) { st.risk = null; st.called[who] = 1; st.shout = who; st.seq++; st.ev = {k:'call', who, late:1, seq:st.seq}; return st; }
    return null;
  },
  /* จับได้! คนลืมกดชมพูโดนจั่ว 2 */
  catch(st0, by){
    const st = PC.cp(st0); if (st.risk == null || st.risk === by || st.phase !== 'play') return null;
    const v = st.risk; PC.draw(st, v, 2); st.risk = null; st.seq++; st.ev = {k:'catch', who:v, by, seq:st.seq}; return st;
  },
  bot(st, who){
    if (st.phase !== 'play') return {a:'wait'};
    const h = st.hands[who], per = (st.pers && st.pers[who]) || 'mid', ATK = ['D2', 'W4', 'S', 'R'];
    /* นิสัยบอท: kind ใจดี เล่นมั่ว ๆ ไม่ค่อยแกล้งเรา / tease ขี้แกล้ง เก็บไพ่โจมตีไว้ใส่เรา / pro เซียน จำไพ่ เลือกสีที่คนถัดไปไม่มี */
    if (per === 'kind' || per === 'tease' || per === 'pro') {
      const okk = h.filter(c => PC.canPlay(st, c, who)), nxt = PC.nextOf(st, 1), cnt = [0,0,0,0]; h.forEach(c => { if (c.c >= 0) cnt[c.c]++; });
      let col = Math.max(0, cnt.indexOf(Math.max(...cnt)));
      if (per === 'pro') { const nc = [0,0,0,0]; st.hands[nxt].forEach(c => { if (c.c >= 0) nc[c.c]++; }); let b = -1, bs = -99; for (let k = 0; k < 4; k++) { const sc = cnt[k] * 3 - nc[k]; if (sc > bs) { bs = sc; b = k; } } col = b; }
      if (per === 'kind' && Math.random() < .5) col = Math.floor(Math.random() * 4);
      if (st.pend && st.turn === who) {
        if (okk.length) return {a:'play', id:okk[0].id, color:col};
        if (st.w4) { const pr = per === 'pro' ? (st.w4.bad ? .8 : .15) : per === 'tease' ? .45 : .1; if (Math.random() < pr) return {a:'chal'}; }
        return {a:'take'};
      }
      if (h.length === 2 && !st.called[who] && okk.length && Math.random() < (per === 'kind' ? .6 : per === 'tease' ? .85 : 1)) return {a:'call'};
      if (!okk.length) return st.drew != null ? {a:'pass'} : {a:'draw'};
      const nx = st.hands[nxt].length, pv = st.hands[PC.nextOf(st, -1)].length, meNext = nxt === 0;
      const rank = c => {
        if (c.v === 'X') return pv < h.length - 1 ? -6 : 30;
        const atk = ATK.includes(c.v), num = typeof c.v === 'number';
        if (per === 'kind') return Math.random() * 6 + (atk && meNext ? 8 : 0) + (c.c === -1 ? 3 : 0);
        if (per === 'tease') return (atk ? (meNext ? -9 : 7) : 0) + (c.c === -1 ? (h.length <= 2 ? 1 : 9) : 0) + (num ? 2 : 1);
        const mn = Math.min(...st.hands.map((x, j) => j === who ? 99 : x.length));
        return (c.c === -1 ? (h.length <= 2 ? 1 : 9) : 0) + (nx <= 2 && !num ? -5 : 0) + (num ? 2 : 1) + (atk && nx === mn ? -1.5 : 0) + (c.c === col ? -.4 : 0);
      };
      okk.sort((a, b) => rank(a) - rank(b));
      return {a:'play', id:okk[0].id, color:col};
    }
    if (st.pend && st.turn === who) {
      const ok = h.filter(c => PC.canPlay(st, c, who));
      if (ok.length) { const cnt = [0,0,0,0]; h.forEach(c => { if (c.c >= 0) cnt[c.c]++; }); return {a:'play', id:ok[0].id, color:Math.max(0, cnt.indexOf(Math.max(...cnt)))}; }
      if (st.w4 && Math.random() < (h.length <= 3 ? .55 : .3)) return {a:'chal'};
      return {a:'take'};
    }
    if (h.length === 2 && !st.called[who] && h.some(c => PC.canPlay(st, c, who)) && Math.random() < .85) return {a:'call'};
    const ok = h.filter(c => PC.canPlay(st, c, who));
    if (!ok.length) return st.drew != null ? {a:'pass'} : {a:'draw'};
    const nx = st.hands[PC.nextOf(st, 1)].length, cnt = [0,0,0,0]; h.forEach(c => { if (c.c >= 0) cnt[c.c]++; });
    const best = cnt.indexOf(Math.max(...cnt));
    const pv = st.hands[PC.nextOf(st, -1)].length;
    const rank = c => c.v === 'X' ? (pv < h.length - 1 ? -6 : 30) : (c.c === -1 ? (h.length <= 2 ? 1 : 9) : 0) + (nx <= 2 && typeof c.v !== 'number' ? -5 : 0) + (typeof c.v === 'number' ? 2 : 1);
    ok.sort((a, b) => rank(a) - rank(b));
    return {a:'play', id:ok[0].id, color:best < 0 ? 0 : best};
  },
};
/* ---------- ขบวนป่วน: เกมไพ่หลบเหตุขัดข้อง ---------- */
const BM_KIND = {
  boom:{t:'ขบวนป่วน!', s:'จั่วได้ต้องแก้เหตุ ไม่งั้นตกรอบ', bg:'#3B2340', dk:'#1E1222', fg:'#FFE36E'},
  fix:{t:'แก้เหตุ', s:'กู้ขบวนป่วนได้ 1 ครั้ง', bg:'#7FD3A8', dk:'#2E9663', fg:'#fff'},
  atk:{t:'ส่งต่อ', s:'จบตาไม่ต้องจั่ว คนถัดไปเล่น 2 ตา', bg:'#FF8FA8', dk:'#C93F62', fg:'#fff'},
  skip:{t:'พักเบรก', s:'จบตานี้ไม่ต้องจั่ว', bg:'#8EC5F2', dk:'#3E82C9', fg:'#fff'},
  see:{t:'ดู CCTV', s:'แอบดูไพ่ 3 ใบบนกอง', bg:'#C9B5F5', dk:'#7556C9', fg:'#fff'},
  shuf:{t:'สับราง', s:'สับกองไพ่ใหม่', bg:'#FFD66E', dk:'#C79310', fg:'#5A3A00'},
  fav:{t:'ยืมไพ่', s:'สุ่มเอาไพ่เพื่อน 1 ใบ', bg:'#F7A1C4', dk:'#C94C84', fg:'#fff'},
};
const BM_CHAR = [{n:'น้องชมพู', c:'#F9A8C9', d:'#E0699B'}, {n:'น้องฟ้า', c:'#9CCBF5', d:'#4E93D9'}, {n:'น้องเหลือง', c:'#FFE08A', d:'#D9A21C'}, {n:'น้องเขียว', c:'#A9E5C2', d:'#3BA36B'}, {n:'น้องม่วง', c:'#D2C2F7', d:'#8466D6'}];
function bmIcon(k){
  if (k === 'boom') return `<g transform="translate(50 70)"><path d="M-22 -14 h44 a10 10 0 0 1 10 10 v18 a10 10 0 0 1 -10 10 h-44 a10 10 0 0 1 -10 -10 v-18 a10 10 0 0 1 10 -10z" fill="#F9A8C9" stroke="#fff" stroke-width="2"/><rect x="-18" y="-8" width="36" height="10" rx="4" fill="#BFE6FF"/><path d="M-10 -3 l4 3 m0 -3 l-4 3 M6 -3 l4 3 m0 -3 l-4 3" stroke="#3B2340" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="0" cy="9" rx="4" ry="3" fill="#3B2340"/><g class="bm-smk"><circle cx="-14" cy="-26" r="7" fill="#9B90A8"/><circle cx="-4" cy="-34" r="9" fill="#B8AFC4"/><circle cx="10" cy="-28" r="7" fill="#9B90A8"/></g><path d="M22 -20 l6 -10 l-1 8 l7 -3 l-6 10" fill="#FFE36E" stroke="#FF8A4C"/></g>`;
  if (k === 'fix') return `<g transform="translate(50 70)"><circle r="26" fill="#fff"/><path d="M-12 12 l18 -18 a9 9 0 1 1 6 6 l-18 18 a4 4 0 0 1 -6 -6z" fill="#2E9663"/><circle cx="9" cy="-9" r="4" fill="#fff"/><path d="M-20 -14 l5 5 m0 -5 l-5 5" stroke="#FFD25E" stroke-width="2.4" stroke-linecap="round"/></g>`;
  if (k === 'atk') return `<g transform="translate(50 70)"><circle r="26" fill="#fff"/><path d="M-14 0 h22 m-8 -9 l9 9 l-9 9" stroke="#C93F62" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="0" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#C93F62">x2</text></g>`;
  if (k === 'skip') return `<g transform="translate(50 70)"><circle r="26" fill="#fff"/><path d="M-12 -8 h18 v10 a9 9 0 0 1 -18 0z" fill="#3E82C9"/><path d="M6 -4 h4 a4 4 0 0 1 0 8 h-4" stroke="#3E82C9" stroke-width="3" fill="none"/><path d="M-7 -14 q2 -4 0 -8 M0 -14 q2 -4 0 -8" stroke="#8EC5F2" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-16 12 h26" stroke="#3E82C9" stroke-width="3" stroke-linecap="round"/></g>`;
  if (k === 'see') return `<g transform="translate(50 70)"><circle r="26" fill="#fff"/><rect x="-16" y="-10" width="26" height="18" rx="5" fill="#7556C9"/><circle cx="-3" cy="-1" r="5" fill="#fff"/><circle cx="-3" cy="-1" r="2.4" fill="#3B2340" class="bm-eye"/><path d="M10 -6 l8 -5 v18 l-8 -5z" fill="#7556C9"/><path d="M-3 8 v8 M-10 16 h14" stroke="#7556C9" stroke-width="3" stroke-linecap="round"/></g>`;
  if (k === 'shuf') return `<g transform="translate(50 70)"><circle r="26" fill="#fff"/><path d="M-16 -8 h8 q8 0 12 8 q4 8 12 8 h4 M-16 8 h8 q8 0 12 -8 q4 -8 12 -8 h4" stroke="#C79310" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M16 -12 l5 4 l-5 4 M16 4 l5 4 l-5 4" stroke="#C79310" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
  if (k === 'fav') return `<g transform="translate(50 70)"><circle r="26" fill="#fff"/><rect x="-16" y="-12" width="16" height="22" rx="3" fill="#F7A1C4" stroke="#C94C84" stroke-width="2" transform="rotate(-12)"/><path d="M2 6 q8 -14 16 -4 l-4 1 M18 2 l-1 -5" stroke="#C94C84" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M4 14 q6 4 12 0" stroke="#C94C84" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
  return '';
}
function svgBm(card){
  if (!card) return `<svg viewBox="0 0 100 146" class="gc-svg"><rect x="1" y="1" width="98" height="144" rx="11" fill="#fff"/><rect x="5" y="5" width="90" height="136" rx="8" fill="#3B2340"/><g opacity=".25">${Array.from({length:7}, (_, i) => `<path d="M5 ${16 + i * 20} h90" stroke="#FFE36E" stroke-width="2" stroke-dasharray="6 6"/>`).join('')}</g><circle cx="50" cy="66" r="30" fill="#FFE36E"/><text x="50" y="62" text-anchor="middle" font-size="13" font-weight="900" fill="#3B2340">ขบวน</text><text x="50" y="80" text-anchor="middle" font-size="13" font-weight="900" fill="#3B2340">ป่วน</text><text x="50" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#FFE36E">PINK LINE</text></svg>`;
  if (card.k === 'chr') { const C = BM_CHAR[card.c];
    return `<svg viewBox="0 0 100 146" class="gc-svg"><rect x="1" y="1" width="98" height="144" rx="11" fill="#fff"/><rect x="5" y="5" width="90" height="136" rx="8" fill="${C.c}"/><g opacity=".25">${[0,1,2].map(i => `<circle cx="${20 + i * 30}" cy="${20 + (i % 2) * 106}" r="9" fill="#fff"/>`).join('')}</g>
      <g transform="translate(18 34) scale(1)"><rect x="0" y="0" width="64" height="58" rx="22" fill="#fff" stroke="${C.d}" stroke-width="3"/><rect x="9" y="9" width="46" height="18" rx="8" fill="${C.c}"/>${face(32, 18, 1, card.c === 2 ? 'wink' : card.c === 4 ? 'sleep' : '')}<circle cx="16" cy="48" r="4" fill="#FFE7A8" stroke="${C.d}"/><circle cx="48" cy="48" r="4" fill="#FFE7A8" stroke="${C.d}"/></g>
      <text x="50" y="114" text-anchor="middle" font-size="13" font-weight="800" fill="${C.d}" stroke="#fff" stroke-width="3" paint-order="stroke">${C.n}</text><text x="50" y="130" text-anchor="middle" font-size="8.5" fill="#3B2340">จับคู่ 2 ใบ ขโมยไพ่</text></svg>`; }
  const K = BM_KIND[card.k];
  return `<svg viewBox="0 0 100 146" class="gc-svg"><rect x="1" y="1" width="98" height="144" rx="11" fill="#fff"/><rect x="5" y="5" width="90" height="136" rx="8" fill="${K.bg}"/>
    ${card.k === 'boom' ? `<g class="bm-flash" opacity=".35">${Array.from({length:12}, (_, i) => `<path d="M50 70 L${50 + Math.cos(i * Math.PI / 6) * 80} ${70 + Math.sin(i * Math.PI / 6) * 80}" stroke="#FFE36E" stroke-width="5"/>`).join('')}</g>` : ''}
    ${bmIcon(card.k)}
    <text x="50" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="${K.fg}" stroke="${K.dk}" stroke-width="3" paint-order="stroke">${K.t}</text>
    <foreignObject x="9" y="104" width="82" height="34"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 8.5px/1.25 system-ui,sans-serif;color:${card.k === 'boom' ? '#FFE36E' : '#3B2340'};text-align:center;background:${card.k === 'boom' ? 'transparent' : '#ffffffcc'};border-radius:6px;padding:2px 3px">${K.s}</div></foreignObject></svg>`;
}
const BM = {
  init(n){
    let id = 0; const mk = (k, c) => ({id:id++, k, c});
    const base = []; const add = (k, m) => { for (let i = 0; i < m; i++) base.push(mk(k)); };
    const x = n >= 4 ? 2 : 0;
    add('atk', 4 + x); add('skip', 4 + x); add('see', 5 + x); add('shuf', 4 + x / 2); add('fav', 4 + x / 2);
    for (let c = 0; c < 5; c++) for (let i = 0; i < 4 + x; i++) base.push(mk('chr', c));
    BM.mix(base);
    const hands = Array.from({length:n}, () => base.splice(0, 6).concat(mk('fix')));
    for (let i = 0; i < Math.min(2, 6 - n); i++) base.push(mk('fix'));
    for (let i = 0; i < n - 1; i++) base.push(mk('boom'));
    BM.mix(base);
    return {n, deck:base, pile:[], hands, alive:Array(n).fill(true), turn:0, left:1, winner:null, seq:0, place:null, last:{t:'start'}};
  },
  mix(a){ for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  clone: s => JSON.parse(JSON.stringify(s)),
  nextAlive(s, from){ let i = from; for (let k = 0; k < s.n; k++) { i = (i + 1) % s.n; if (s.alive[i]) return i; } return from; },
  endTurn(s){ s.left--; if (s.left <= 0) { s.turn = BM.nextAlive(s, s.turn); s.left = 1; } },
  bombs: s => s.deck.filter(c => c.k === 'boom').length,
  play(s0, who, ids, target){
    if (s0.winner != null || s0.turn !== who || s0.place) return null;
    const s = BM.clone(s0), h = s.hands[who], cards = ids.map(id => h.find(c => c.id === id));
    if (cards.some(c => !c)) return null;
    const take = () => cards.forEach(c => { h.splice(h.findIndex(x => x.id === c.id), 1); s.pile.push(c); });
    s.seq++;
    if (cards.length === 2) {
      if (cards[0].k !== 'chr' || cards[1].k !== 'chr' || cards[0].c !== cards[1].c) return null;
      if (target == null || target === who || !s.alive[target] || !s.hands[target].length) return null;
      take(); const th = s.hands[target], got = th.splice(Math.floor(Math.random() * th.length), 1)[0]; h.push(got);
      s.last = {t:'steal', who, to:target}; return s;
    }
    const c = cards[0]; if (!c || c.k === 'chr' || c.k === 'fix' || c.k === 'boom') return null;
    if (c.k === 'fav') { if (target == null || target === who || !s.alive[target] || !s.hands[target].length) return null; take(); const th = s.hands[target], got = th.splice(Math.floor(Math.random() * th.length), 1)[0]; h.push(got); s.last = {t:'fav', who, to:target}; return s; }
    take();
    if (c.k === 'see') s.last = {t:'see', who, top:s.deck.slice(0, 3).map(x => x.id)};
    else if (c.k === 'shuf') { BM.mix(s.deck); s.last = {t:'shuf', who}; }
    else if (c.k === 'skip') { s.last = {t:'skip', who}; BM.endTurn(s); }
    else if (c.k === 'atk') { const extra = s.left > 1 ? s.left : 0; s.turn = BM.nextAlive(s, who); s.left = extra + 2; s.last = {t:'atk', who, to:s.turn}; }
    return s;
  },
  draw(s0, who){
    if (s0.winner != null || s0.turn !== who || s0.place) return null;
    const s = BM.clone(s0), c = s.deck.shift(); s.seq++;
    if (!c) { BM.endTurn(s); return s; }
    if (c.k !== 'boom') { s.hands[who].push(c); s.last = {t:'draw', who}; BM.endTurn(s); return s; }
    const h = s.hands[who], fi = h.findIndex(x => x.k === 'fix');
    if (fi >= 0) { s.pile.push(h.splice(fi, 1)[0]); s.place = {who, card:c}; s.last = {t:'fixed', who}; return s; }
    s.alive[who] = false; s.pile.push(c); s.pile.push(...h.splice(0)); s.last = {t:'out', who};
    const al = s.alive.map((a, i) => a ? i : -1).filter(i => i >= 0);
    if (al.length === 1) { s.winner = al[0]; return s; }
    s.turn = BM.nextAlive(s, who); s.left = 1; return s;
  },
  putBack(s0, who, pos){
    if (!s0.place || s0.place.who !== who) return null;
    const s = BM.clone(s0), c = s.place.card; s.place = null; s.seq++;
    const at = pos === 'rand' ? Math.floor(Math.random() * (s.deck.length + 1)) : pos === 'bottom' ? s.deck.length : Math.min(+pos, s.deck.length);
    s.deck.splice(at, 0, c); s.last = {t:'put', who}; BM.endTurn(s); return s;
  },
  bot(s, who){
    if (s.place && s.place.who === who) return {a:'put', pos:Math.random() < .6 ? '0' : Math.random() < .5 ? '1' : 'rand'};
    const h = s.hands[who], risk = BM.bombs(s) / Math.max(1, s.deck.length), has = k => h.find(c => c.k === k);
    const knowTop = s.last && s.last.t === 'see' && s.last.who === who ? s.deck[0] : null;
    const others = s.alive.map((a, i) => a && i !== who && s.hands[i].length ? i : -1).filter(i => i >= 0);
    const rich = others.sort((a, b) => s.hands[b].length - s.hands[a].length)[0];
    if (knowTop && knowTop.k === 'boom') { const c = has('atk') || has('skip') || has('shuf'); if (c) return {a:'play', ids:[c.id]}; }
    if (!knowTop && risk > .18 && has('see') && Math.random() < .7) return {a:'play', ids:[has('see').id]};
    if (risk > .28 && !has('fix')) { const c = has('atk') || has('skip'); if (c) return {a:'play', ids:[c.id]}; }
    if (rich != null && Math.random() < .35) {
      const pairs = {}; h.filter(c => c.k === 'chr').forEach(c => (pairs[c.c] = pairs[c.c] || []).push(c));
      const p = Object.values(pairs).find(v => v.length >= 2); if (p) return {a:'play', ids:[p[0].id, p[1].id], target:rich};
      if (has('fav')) return {a:'play', ids:[has('fav').id], target:rich};
    }
    return {a:'draw'};
  },
};
/* ประโยคชม แซว */
const SAYS = {
  'ชม':['เก่งมาก!','เทพจริง','ขอคารวะ','สวยงาม','ฉลาดเกิน','เล่นดีมากเพื่อน'],
  'แซว':['จั่วเบาๆ นะ','ใจสั่นยัง','หน้าซีดเลย 555','ขอบคุณที่ส่งมา','แค้นนี้ต้องชำระ','อย่าไว้ใจใคร','ไปพักก่อนไหม','โชคช่วยแท้ๆ'],
  'ทั่วไป':['สวัสดีจ้า','ตาใครเนี่ย','รอแป๊บนะ','อีกตาเดียว','ขอบคุณที่เล่นด้วย','บายจ้า'],
};
const BOT_SAY = {out:['บาย...','ไม่น้าาา','จำไว้นะ'], fixed:['รอดหวุดหวิด','ใจหายหมด','ฮึ่ย เกือบไป'], atk:['ขอบคุณที่ส่งมา','แค้นนี้ต้องชำระ'], steal:['เฮ้ย คืนมา!','ไม่นะ ไพ่ฉัน'], win:['เก่งมาก!','ขอคารวะ'], lose:['จั่วเบาๆ นะ','หน้าซีดเลย 555']};
/* ---------- ไพ่แบบใหม่ น่ารัก มีตัวละครขยับได้ ---------- */
let CUID = 0;
/* รถไฟน้อย จุดกลางที่ x,y กว้างราว 56*s  o = {eyes, mouth, acc, cls} */
function chibi(x, y, s, body, deep, o){
  o = o || {};
  const E = o.eyes || 'open', M = o.mouth || 'smile';
  const eye = (cx) => E === 'closed' ? `<path d="M${cx - 3.5} 0 q3.5 3 7 0" stroke="#3B2340" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : E === 'dizzy' ? `<g class="cm-spin2" style="transform-origin:${cx}px 0px"><path d="M${cx} 0 m-3 0 a3 3 0 1 1 3 3 a1.6 1.6 0 1 1 -1.6 -1.6" stroke="#3B2340" stroke-width="1.6" fill="none"/></g>`
    : E === 'happy' ? `<path d="M${cx - 3.5} 1.5 q3.5 -4 7 0" stroke="#3B2340" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    : E === 'big' ? `<g class="cm-blink"><ellipse cx="${cx}" cy="0" rx="4.2" ry="5" fill="#3B2340"/><circle cx="${cx + 1.4}" cy="-1.8" r="1.6" fill="#fff"/><circle cx="${cx - 1.2}" cy="1.8" r=".8" fill="#fff"/></g>`
    : `<g class="cm-blink"><ellipse cx="${cx}" cy="0" rx="3" ry="3.6" fill="#3B2340"/><circle cx="${cx + 1}" cy="-1.3" r="1.1" fill="#fff"/></g>`;
  const wink = E === 'wink';
  const mouth = M === 'open' ? `<ellipse cx="0" cy="9" rx="4" ry="3.4" fill="#7A2340"/><ellipse cx="0" cy="10.4" rx="2.4" ry="1.4" fill="#FF8FA8"/>`
    : M === 'o' ? `<ellipse cx="0" cy="9" rx="2.4" ry="2.8" fill="#7A2340"/>`
    : M === 'wave' ? `<path d="M-5 9 q2.5 -2.5 5 0 q2.5 2.5 5 0" stroke="#3B2340" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
    : M === 'grin' ? `<path d="M-6 7 q6 7 12 0z" fill="#7A2340"/><path d="M-4 7.6 h8" stroke="#fff" stroke-width="1.4"/>`
    : `<path d="M-4.5 7.5 q4.5 5 9 0" stroke="#3B2340" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="${o.cls || 'cm-bob'}">
    <ellipse cx="0" cy="31" rx="24" ry="4" fill="#00000020"/>
    <rect x="-27" y="-22" width="54" height="50" rx="19" fill="${body}" stroke="${deep}" stroke-width="2.6"/>
    <path d="M-20 -16 q8 -5 18 -4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
    <rect x="-20" y="-13" width="40" height="30" rx="11" fill="#fff"/>
    <rect x="-20" y="-13" width="40" height="30" rx="11" fill="#CDEBFF" opacity=".55"/>
    <g transform="translate(0 0)">${wink ? `<path d="M-11.5 0 q3.5 -3.5 7 0" stroke="#3B2340" stroke-width="2.2" fill="none" stroke-linecap="round"/>` : eye(-8)}${eye(8)}
      <ellipse cx="-13" cy="6" rx="3.4" ry="2.2" fill="#FF8FB1" opacity=".75"/><ellipse cx="13" cy="6" rx="3.4" ry="2.2" fill="#FF8FB1" opacity=".75"/>${mouth}</g>
    <circle cx="-15" cy="22" r="3.6" fill="#FFF3B8" stroke="${deep}" stroke-width="1.4"/><circle cx="15" cy="22" r="3.6" fill="#FFF3B8" stroke="${deep}" stroke-width="1.4"/>
    ${o.acc || ''}
  </g></g>`;
}
function cardFrame(id, top, bot, inner, extra){
  return `<defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs>
    <rect x="1" y="1" width="98" height="144" rx="12" fill="#fff"/>
    <rect x="5" y="5" width="90" height="136" rx="9" fill="url(#${id}g)"/>
    <g opacity=".22">${[[16,18,5],[84,24,3.5],[20,120,4],[82,112,6],[50,10,2.5],[90,70,2.5],[10,72,3]].map(([x, y, r], i) => `<circle class="cm-spark" style="animation-delay:-${i * .5}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}</g>
    ${inner}
    <path d="M9 12 q0 -4 4 -4 h30" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>
    ${extra || ''}`;
}
const spark = (x, y, r, c, d) => `<path class="cm-spark" style="animation-delay:-${d || 0}s" d="M${x} ${y - r} l${r * .3} ${r * .7} ${r * .7} ${r * .3} -${r * .7} ${r * .3} -${r * .3} ${r * .7} -${r * .3} -${r * .7} -${r * .7} -${r * .3} ${r * .7} -${r * .3}z" fill="${c || '#FFF3B0'}"/>`;
/* ---------- ไพ่ชมพู ---------- */
function svgCard(card){
  if (!card) return svgCardBack();
  const id = 'pc' + (++CUID), wild = card.v === 'W' || card.v === 'W4';
  const C = wild ? {bg:'#4A3B78', dk:'#2E2350', lt:'#7A68B8'} : CARD_COL[card.c];
  const top = wild ? '#6C5AA8' : C.lt, bot = wild ? '#3B2E5A' : C.bg;
  const corner = card.v === 'S' ? '⊘' : card.v === 'T' ? '⇄' : card.v === 'D2' ? '+2' : card.v === 'W' ? '★' : card.v === 'W4' ? '+4' : card.v;
  let mid;
  if (wild) mid = `<g class="cm-spin" style="transform-origin:50px 64px">${[0,1,2,3].map(i => `<path d="M50 64 L${50 + Math.cos(i * Math.PI / 2 - Math.PI / 2) * 34} ${64 + Math.sin(i * Math.PI / 2 - Math.PI / 2) * 34} A34 34 0 0 1 ${50 + Math.cos((i + 1) * Math.PI / 2 - Math.PI / 2) * 34} ${64 + Math.sin((i + 1) * Math.PI / 2 - Math.PI / 2) * 34}z" fill="${CARD_COL[i].bg}"/>`).join('')}</g>
      ${chibi(50, 66, .62, '#fff', '#7A68B8', {eyes:card.v === 'W4' ? 'big' : 'happy', mouth:card.v === 'W4' ? 'grin' : 'open'})}
      ${spark(20, 30, 7, '#FFE36E', 0)}${spark(80, 34, 5, '#FFB8D4', .6)}${spark(78, 100, 6, '#9FE0FF', 1.2)}
      ${card.v === 'W4' ? `` : ``}`;
  else if (card.v === 'S') mid = `${chibi(50, 70, .72, '#fff', C.dk, {eyes:'closed', mouth:'wave', acc:`<g transform="translate(18 -30)"><circle r="11" fill="#fff" stroke="${C.dk}" stroke-width="2.4"/><path d="M-6 -6 L6 6" stroke="${C.dk}" stroke-width="3" stroke-linecap="round"/><circle r="7.5" fill="none" stroke="${C.dk}" stroke-width="2.6"/></g>`})}
      `;
  else if (card.v === 'T') mid = `<g class="cm-spin" style="transform-origin:50px 64px"><path d="M26 64 a24 24 0 0 1 46 -8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M74 64 a24 24 0 0 1 -46 8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M66 50 l7 6 l2 -9 M34 78 l-7 -6 l-2 9" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      ${chibi(50, 66, .55, '#fff', C.dk, {eyes:'wink', mouth:'open'})}
      `;
  else if (card.v === 'D2') mid = `<g class="cm-wig" style="transform-origin:34px 62px"><rect x="22" y="40" width="26" height="36" rx="6" fill="#fff" stroke="${C.dk}" stroke-width="2.4" transform="rotate(-14 35 58)"/></g><g class="cm-wig2" style="transform-origin:66px 62px"><rect x="52" y="40" width="26" height="36" rx="6" fill="#fff" stroke="${C.dk}" stroke-width="2.4" transform="rotate(14 65 58)"/></g>
      ${chibi(50, 76, .58, '#fff', C.dk, {eyes:'big', mouth:'o'})}
      `;
  else mid = `<text x="50" y="74" text-anchor="middle" font-size="52" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="5" paint-order="stroke" font-family="system-ui,sans-serif" class="cm-pulse" style="transform-origin:50px 56px">${card.v}</text>${card.v === 6 || card.v === 9 ? `<path d="M38 80 h24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : ''}
      ${chibi(50, 104, .44, '#fff', C.dk, {eyes:['open','happy','wink','big'][card.v % 4], mouth:['smile','open','grin','smile'][card.v % 4]})}`;
  const FXT = {S:'ข้ามตาคนถัดไป', T:'กลับทิศการเล่น', D2:'คนถัดไปจั่ว 2 ใบ + ข้ามตา', W:'ลงได้ทุกเมื่อ เลือกสีใหม่', W4:'เลือกสีใหม่ คนถัดไปจั่ว 4 ใบ + ข้ามตา'}[card.v];
  if (FXT) mid += `<foreignObject x="8" y="104" width="84" height="34"><div xmlns="http://www.w3.org/1999/xhtml" style="font:800 9px/1.22 system-ui,sans-serif;color:#3B2340;text-align:center;background:#ffffffe6;border-radius:8px;padding:3px 4px;height:28px;display:flex;align-items:center;justify-content:center">${FXT}</div></foreignObject>`;
  return `<svg viewBox="0 0 100 146" class="gc-svg">${cardFrame(id, top, bot, mid, `
    <text x="14" y="23" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="3.4" paint-order="stroke" font-family="system-ui,sans-serif">${corner}</text>
    <text x="86" y="131" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="3.4" paint-order="stroke" font-family="system-ui,sans-serif" transform="rotate(180 86 126)">${corner}</text>`)}</svg>`;
}
function svgCardBack(){
  const id = 'pb' + (++CUID);
  return `<svg viewBox="0 0 100 146" class="gc-svg">${cardFrame(id, '#F9A8C9', '#D9558E', `
    <g opacity=".2">${Array.from({length:6}, (_, i) => `<path d="M5 ${22 + i * 22} q22 -9 45 0 t45 0" stroke="#fff" stroke-width="3" fill="none"/>`).join('')}</g>
    <ellipse cx="50" cy="70" rx="34" ry="42" fill="#fff" opacity=".95"/>
    ${chibi(50, 62, .62, '#F9A8C9', '#C94C84', {eyes:'happy', mouth:'open'})}
    <text x="50" y="106" text-anchor="middle" font-size="14" font-weight="900" fill="#C94C84">ไพ่ชมพู</text>
    ${spark(22, 24, 6, '#fff', 0)}${spark(80, 122, 5, '#fff', .8)}`)}</svg>`;
}
/* ---------- ขบวนป่วน ---------- */
const BM_STYLE = {
  boom:{top:'#5A3A6E', bot:'#2A1832', body:'#F9A8C9', deep:'#9A3B66', txt:'#FFE36E'},
  fix:{top:'#C8F2DA', bot:'#6CCB98', body:'#fff', deep:'#2E9663', txt:'#14532F'},
  atk:{top:'#FFD3DE', bot:'#FF8FA8', body:'#fff', deep:'#C93F62', txt:'#7A1F38'},
  skip:{top:'#D8ECFF', bot:'#8EC5F2', body:'#fff', deep:'#3E82C9', txt:'#1B4A7A'},
  see:{top:'#EAE0FF', bot:'#B9A2F0', body:'#fff', deep:'#7556C9', txt:'#3D2880'},
  shuf:{top:'#FFF1C2', bot:'#FFD15C', body:'#fff', deep:'#C79310', txt:'#5A3A00'},
  fav:{top:'#FFE0EC', bot:'#F7A1C4', body:'#fff', deep:'#C94C84', txt:'#7A1F48'},
};
function bmArt(k, S){
  const d = S.deep;
  if (k === 'boom') return `<g class="cm-shk">${chibi(50, 72, .72, S.body, d, {eyes:'dizzy', mouth:'o', cls:'', acc:`<path d="M-30 -30 l8 6 M30 -30 l-8 6" stroke="#FFE36E" stroke-width="3" stroke-linecap="round"/>`})}</g>
    <g>${[[34,34,8,0],[48,26,10,.4],[64,32,8,.8]].map(([x, y, r, dl]) => `<circle class="cm-smoke" style="animation-delay:-${dl}s" cx="${x}" cy="${y}" r="${r}" fill="#B8AFC4"/>`).join('')}</g>
    ${spark(18, 62, 8, '#FFE36E', 0)}${spark(84, 58, 7, '#FF9F5A', .3)}${spark(80, 96, 5, '#FFE36E', .7)}`;
  if (k === 'fix') return `${chibi(50, 70, .7, S.body, d, {eyes:'happy', mouth:'grin', acc:`<path d="M-20 -22 q20 -16 40 0 z" fill="#FFD25E" stroke="#C8901C" stroke-width="1.6"/><rect x="-22" y="-24" width="44" height="5" rx="2.5" fill="#FFB938"/><g class="cm-wig" style="transform-origin:28px 10px"><path d="M24 14 l12 -12 a6 6 0 1 1 4 4 l-12 12 a2.6 2.6 0 0 1 -4 -4z" fill="#2E9663" stroke="#fff" stroke-width="1"/></g>`})}${spark(20, 30, 7, '#fff', 0)}${spark(82, 36, 5, '#fff', .6)}`;
  if (k === 'see') return `${chibi(50, 72, .7, S.body, d, {eyes:'big', mouth:'o', cls:'cm-look', acc:`<g transform="translate(-30 -26)"><rect x="0" y="0" width="22" height="14" rx="4" fill="${d}"/><circle cx="9" cy="7" r="4.6" fill="#fff"/><circle cx="9" cy="7" r="2.4" fill="#3B2340"/><path d="M22 3 l6 -3 v14 l-6 -3z" fill="${d}"/><circle cx="18" cy="3" r="1.4" fill="#FF4F6D" class="cm-spark"/></g>`})}`;
  if (k === 'skip') return `${chibi(50, 74, .7, S.body, d, {eyes:'closed', mouth:'wave', cls:'cm-breath', acc:`<g transform="translate(22 6)"><path d="M0 0 h12 v8 a6 6 0 0 1 -12 0z" fill="#fff" stroke="${d}" stroke-width="1.6"/><path d="M12 2 h3 a2.6 2.6 0 0 1 0 5.2 h-3" stroke="${d}" stroke-width="1.6" fill="none"/></g>`})}
    ${[0,1,2].map(i => `<text class="cm-zz" style="animation-delay:-${i * .8}s" x="${66 + i * 6}" y="${40 - i * 8}" font-size="${10 + i * 3}" font-weight="900" fill="${d}">z</text>`).join('')}`;
  if (k === 'atk') return `${chibi(44, 72, .66, S.body, d, {eyes:'wink', mouth:'grin', acc:`<g class="cm-push"><path d="M30 0 h18 m-7 -8 l8 8 l-8 8" stroke="${d}" stroke-width="4.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`})}
    <text x="78" y="102" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" stroke="${d}" stroke-width="3.4" paint-order="stroke" class="cm-pulse" style="transform-origin:78px 96px">x2</text>`;
  if (k === 'shuf') return `<g class="cm-spin" style="transform-origin:50px 70px"><path d="M22 70 a28 28 0 0 1 50 -16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 6"/><path d="M78 70 a28 28 0 0 1 -50 16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="3 6"/></g>
    ${chibi(50, 72, .6, S.body, d, {eyes:'dizzy', mouth:'open', cls:'cm-wig'})}`;
  if (k === 'fav') return `${chibi(50, 72, .7, S.body, d, {eyes:'big', mouth:'smile', acc:`<path d="M-34 14 q-6 -6 0 -10 q4 -2 6 2 M34 14 q6 -6 0 -10 q-4 -2 -6 2" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/>`})}
    <path class="cm-beat" style="transform-origin:76px 36px" d="M76 44 c-9 -6 -10 -14 -4 -16 c2 -1 4 0 4 2 c0 -2 2 -3 4 -2 c6 2 5 10 -4 16z" fill="#FF6FA0"/>`;
  return '';
}
function svgBm(card){
  if (!card) { const id = 'bb' + (++CUID);
    return `<svg viewBox="0 0 100 146" class="gc-svg">${cardFrame(id, '#4A2E5E', '#24152E', `
      <g opacity=".5">${Array.from({length:8}, (_, i) => `<path d="M${-10 + i * 16} 146 l30 -146" stroke="#FFE36E" stroke-width="5" opacity=".18"/>`).join('')}</g>
      <circle cx="50" cy="66" r="32" fill="#FFE36E"/>
      ${chibi(50, 64, .55, '#F9A8C9', '#9A3B66', {eyes:'big', mouth:'o'})}
      <text x="78" y="44" font-size="20" font-weight="900" fill="#fff" class="cm-pulse" style="transform-origin:82px 38px">?</text>
      <text x="50" y="116" text-anchor="middle" font-size="14" font-weight="900" fill="#FFE36E">ขบวนป่วน</text>`)}</svg>`; }
  const id = 'bm' + (++CUID);
  if (card.k === 'chr') { const C = BM_CHAR[card.c];
    const acc = [`<path d="M-8 -26 q-8 -8 -2 -10 q5 0 10 8 q5 -8 10 -8 q6 2 -2 10 q-8 2 -16 0z" fill="#FF6FA0" stroke="#fff" stroke-width="1.2"/>`,
      `<path d="M-22 -18 q22 -18 44 0 z" fill="#3E82C9"/><path d="M18 -18 h14 a3 3 0 0 1 0 5 h-14z" fill="#3E82C9"/>`,
      `<g class="cm-spark">${'<path d="M14 -30 l3 6 6 1 -4.6 4 1.2 6.4 -5.6 -3.2 -5.6 3.2 1.2 -6.4 -4.6 -4 6 -1z" fill="#FFB938" stroke="#fff" stroke-width="1"/>'}</g>`,
      `<g class="cm-wig" style="transform-origin:0 -22px"><path d="M0 -22 v-8" stroke="#3BA36B" stroke-width="2.4"/><path d="M0 -28 q-10 -6 -12 -2 q4 6 12 2 M0 -30 q8 -8 12 -4 q-4 6 -12 4" fill="#5CC98A"/></g>`,
      `<path d="M-14 -20 l14 -24 l14 24z" fill="#8466D6" stroke="#fff" stroke-width="1.2"/><circle cx="0" cy="-44" r="3" fill="#FFE36E"/>${spark(8, -32, 3, '#FFE36E', 0)}`][card.c];
    return `<svg viewBox="0 0 100 146" class="gc-svg">${cardFrame(id, '#ffffff', C.c, `
      ${chibi(50, 70, .78, C.c, C.d, {eyes:['open','happy','wink','big','closed'][card.c], mouth:['smile','open','grin','o','wave'][card.c], acc})}
      <rect x="18" y="108" width="64" height="16" rx="8" fill="#fff"/><text x="50" y="120" text-anchor="middle" font-size="11.5" font-weight="900" fill="${C.d}">${C.n}</text>
      <text x="50" y="135" text-anchor="middle" font-size="7.6" font-weight="700" fill="#3B2340">จับคู่ 2 ใบ ขโมยไพ่</text>`)}</svg>`; }
  const K = BM_KIND[card.k], S = BM_STYLE[card.k];
  return `<svg viewBox="0 0 100 146" class="gc-svg">${cardFrame(id, S.top, S.bot, `
    ${card.k === 'boom' ? `<g class="cm-flash">${Array.from({length:12}, (_, i) => `<path d="M50 72 L${(50 + Math.cos(i * Math.PI / 6) * 90).toFixed(1)} ${(72 + Math.sin(i * Math.PI / 6) * 90).toFixed(1)}" stroke="#FFE36E" stroke-width="6" opacity=".16"/>`).join('')}</g>` : ''}
    <rect x="14" y="10" width="72" height="20" rx="10" fill="${card.k === 'boom' ? '#FFE36E' : '#fff'}"/>
    <text x="50" y="24.5" text-anchor="middle" font-size="12.5" font-weight="900" fill="${card.k === 'boom' ? '#3B2340' : S.deep}">${K.t}</text>
    ${bmArt(card.k, S)}
    <foreignObject x="9" y="110" width="82" height="30"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 8.2px/1.25 system-ui,sans-serif;color:${card.k === 'boom' ? '#3B2340' : S.txt};text-align:center;background:${card.k === 'boom' ? '#FFE36E' : '#ffffffd9'};border-radius:8px;padding:3px 4px">${K.s}</div></foreignObject>`)}</svg>`;
}

/* ---------- หมากฮอส: ธีมกระดาน + ชุดตัวหมาก ---------- */
const CK_THEMES = [['wood','ไม้สัก'],['marble','หินอ่อน'],['pink','ชานชาลาชมพู'],['night','คืนดาวพราว'],['candy','ขนมหวาน']];
const CK_SETS = [['bean','น้องถั่วกลม'],['train','น้องรถไฟ'],['donut','โดนัท']];
const ckPref = () => { try { return Object.assign({th:'wood', set:'bean'}, JSON.parse(localStorage.getItem('dutyCkLook') || '{}')); } catch(e) { return {th:'wood', set:'bean'}; } };
const ckSave = p => { try { localStorage.setItem('dutyCkLook', JSON.stringify(p)); } catch(e){} };
function svgCheckerSet(team, king, set){
  const T = TEAM[team];
  if (set === 'train') return `<svg viewBox="0 0 64 64" class="gp-svg"><ellipse cx="32" cy="58" rx="18" ry="3.6" fill="#00000026"/>${chibi(32, king ? 38 : 33, .84, T.body, T.deep, {eyes:king ? 'wink' : team ? 'happy' : 'open', mouth:king ? 'grin' : 'smile', cls:''})}${king ? crown(32, 9, 12) + '<path class="gp-twk" d="M51 12l1.5 3.5 3.5 1.5-3.5 1.5L51 22l-1.5-3.5L46 17l3.5-1.5z" fill="#FFF3B0"/>' : ''}</svg>`;
  if (set === 'donut') return `<svg viewBox="0 0 64 64" class="gp-svg"><ellipse cx="32" cy="57" rx="21" ry="4" fill="#00000022"/>
    <ellipse cx="32" cy="${king ? 38 : 34}" rx="25" ry="20" fill="#E8B26A" stroke="#B57A3A" stroke-width="2"/>
    <path d="M9 ${king ? 34 : 30} q4 -16 23 -16 q19 0 23 16 q-2 6 -6 4 q-3 6 -7 1 q-5 5 -10 0 q-5 5 -10 0 q-4 5 -7 -1 q-4 2 -6 -4z" fill="${T.body}" stroke="${T.deep}" stroke-width="1.6" transform="translate(0 ${king ? 4 : 0})"/>
    ${[[18, 24, 20], [44, 22, -30], [26, 19, 60], [40, 30, 10], [50, 30, 80], [14, 31, -50]].map(([x, y, r], i) => `<rect x="${x}" y="${y + (king ? 4 : 0)}" width="5" height="2" rx="1" fill="${['#FFE36E', '#7FE0A8', '#fff', '#8EC5FF', '#FFE36E', '#C9A8FF'][i]}" transform="rotate(${r} ${x} ${y + (king ? 4 : 0)})"/>`).join('')}
    ${face(32, king ? 42 : 38, .9, king ? 'wink' : '')}${king ? `<circle cx="32" cy="14" r="6" fill="#E5323F"/><path d="M32 8 q4 -6 8 -6" stroke="#2E9663" stroke-width="2" fill="none"/>` + crown(32, 4, 9) : ''}</svg>`;
  return svgChecker(team, king);
}
/* ---------- ไพ่ชมพู: ลายไพ่พิเศษธีมรถไฟ หลังไพ่ ผ้าปูโต๊ะ และสติกเกอร์ ---------- */
const pcPref = (k, d) => { try { return localStorage.getItem(k) || d; } catch(e) { return d; } };
const pcSetPref = (k, v) => { try { localStorage.setItem(k, v); } catch(e){} };
/* รถไฟน้อยหน้าแบ๊ว ใช้วาดในไพ่พิเศษ */
const pcTrain = (x, y, s, body, deep, o) => { o = o || {};
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-22" y="-18" width="44" height="34" rx="12" fill="${body}" stroke="${deep}" stroke-width="2.4"/><rect x="-16" y="-12" width="32" height="15" rx="6" fill="#DFF3FF"/>
    <circle cx="-6" cy="-5" r="2.2" fill="#3B2340"/><circle cx="6" cy="-5" r="2.2" fill="#3B2340"/><circle cx="-5.3" cy="-5.8" r=".7" fill="#fff"/><circle cx="6.7" cy="-5.8" r=".7" fill="#fff"/>
    ${o.sad ? '<path d="M-3 1.5q3-2.5 6 0" stroke="#3B2340" stroke-width="1.6" fill="none" stroke-linecap="round"/>' : '<path d="M-3 0q3 3 6 0" stroke="#3B2340" stroke-width="1.6" fill="none" stroke-linecap="round"/>'}
    <ellipse cx="-11" cy="-1" rx="2.6" ry="1.6" fill="#FF8FB1" opacity=".8"/><ellipse cx="11" cy="-1" rx="2.6" ry="1.6" fill="#FF8FB1" opacity=".8"/>
    <circle cx="-13" cy="9" r="2.6" fill="#FFF3B8"/><circle cx="13" cy="9" r="2.6" fill="#FFF3B8"/><rect x="-18" y="16" width="36" height="4" rx="2" fill="${deep}"/></g>`; };
const pcCar = (x, y, s, body, deep) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-16" y="-14" width="32" height="28" rx="7" fill="${body}" stroke="${deep}" stroke-width="2.2"/><rect x="-11" y="-9" width="9" height="9" rx="2" fill="#DFF3FF"/><rect x="2" y="-9" width="9" height="9" rx="2" fill="#DFF3FF"/><rect x="-13" y="14" width="26" height="3.5" rx="1.7" fill="${deep}"/></g>`;
function svgCard(card){
  if (!card) return svgCardBack();
  const id = 'pc' + (++CUID), wild = card.v === 'W' || card.v === 'W4';
  const C = wild ? {bg:'#4A3B78', dk:'#2E2350', lt:'#7A68B8'} : CARD_COL[card.c];
  const top = wild ? '#6C5AA8' : C.lt, bot = wild ? '#3B2E5A' : C.bg;
  const corner = card.v === 'S' ? '⊘' : card.v === 'T' ? '⇄' : card.v === 'D2' ? '+2' : card.v === 'W' ? '★' : card.v === 'W4' ? '+4' : card.v === 'P' ? '◉' : card.v === 'X' ? '↻' : card.v === 'R' ? '+?' : card.v;
  let mid;
  if (card.v === 'W') mid = `<g transform="translate(50 74)">${['#F7A1C4', '#FFD66E', '#8FE0B0', '#8EC5F2'].map((c, k) => `<path d="M${-36 + k * 6} 0a${36 - k * 6} ${36 - k * 6} 0 0 1 ${2 * (36 - k * 6)} 0" stroke="${c}" stroke-width="6" fill="none"/>`).join('')}</g>
      <g transform="translate(26 74)"><circle r="7" fill="#fff"/><circle cx="7" cy="2" r="5" fill="#fff"/></g><g transform="translate(70 74)"><circle r="7" fill="#fff"/><circle cx="-7" cy="2" r="5" fill="#fff"/></g>
      ${pcTrain(50, 58, .62, '#fff', '#7A68B8')}${spark(20, 30, 7, '#FFE36E', 0)}${spark(82, 30, 5, '#FFB8D4', .6)}`;
  else if (card.v === 'W4') mid = `<g class="cm-wig" style="transform-origin:50px 64px">${pcTrain(24, 64, .46, '#fff', '#7A68B8')}${[0, 1, 2, 3].map(k => pcCar(43 + k * 13.5, 64 + (k % 2 ? 2 : -2), .36, CARD_COL[k].bg, CARD_COL[k].dk)).join('')}</g>
      <path d="M12 84h76" stroke="#ffffff70" stroke-width="2.4" stroke-dasharray="4 4"/>${spark(22, 30, 7, '#FFE36E', 0)}${spark(80, 32, 6, '#9FE0FF', .5)}${spark(50, 26, 5, '#FFB8D4', 1)}`;
  else if (card.v === 'S') mid = `<g transform="translate(50 46)"><path d="M-14 -34h28l20 20v28l-20 20h-28l-20-20v-28z" transform="scale(.62)" fill="#E5484D" stroke="#fff" stroke-width="4"/><text y="5" text-anchor="middle" font-size="11" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">STOP</text></g>
      <path d="M50 62v14" stroke="#fff" stroke-width="3"/>${pcTrain(50, 90, .62, '#fff', C.dk, {sad:1})}`;
  else if (card.v === 'T') mid = `<g class="cm-spin" style="transform-origin:50px 66px"><path d="M24 66 a26 26 0 0 1 50 -8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M76 66 a26 26 0 0 1 -50 8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M68 51 l7 7 l2 -10 M32 81 l-7 -7 l-2 10" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g transform="translate(50 66) scale(-1 1) translate(-50 -66)">${pcTrain(50, 66, .5, '#fff', C.dk)}</g>`;
  else if (card.v === 'D2') mid = `<g class="cm-wig" style="transform-origin:50px 64px">${pcTrain(26, 64, .5, '#fff', C.dk)}${pcCar(52, 66, .44, '#fff', C.dk)}${pcCar(72, 66, .44, '#fff', C.dk)}</g>
      <g transform="translate(62 38)"><circle r="11" fill="#fff" stroke="${C.dk}" stroke-width="2.4"/><text y="4.5" text-anchor="middle" font-size="13" font-weight="900" fill="${C.dk}" font-family="system-ui,sans-serif">+2</text></g>`;
  else if (card.v === 'P') mid = `<g transform="translate(36 52) rotate(-10)">${[0, 1, 2].map(k => `<rect x="${-14 + k * 11}" y="-16" width="20" height="30" rx="4" fill="${['#F7A1C4', '#8EC5F2', '#FFD66E'][k]}" stroke="#fff" stroke-width="2" transform="rotate(${(k - 1) * 12})"/>`).join('')}</g>
      <g class="cm-wig" style="transform-origin:56px 64px"><circle cx="54" cy="62" r="20" fill="#ffffff55" stroke="#fff" stroke-width="5"/><path d="M68 76l16 16" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M68 76l16 16" stroke="${C.dk}" stroke-width="3" stroke-linecap="round"/>
      <g transform="translate(54 62)"><ellipse cx="-6" cy="0" rx="3.4" ry="4.4" fill="#3B2340"/><ellipse cx="6" cy="0" rx="3.4" ry="4.4" fill="#3B2340"/><circle cx="-5" cy="-1.6" r="1.3" fill="#fff"/><circle cx="7" cy="-1.6" r="1.3" fill="#fff"/><path d="M-3 8q3 2.4 6 0" stroke="#3B2340" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g>
      ${spark(80, 30, 6, '#FFE36E', 0)}${spark(18, 86, 5, '#fff', .5)}`;
  else if (card.v === 'X') mid = `<g class="cm-spin" style="transform-origin:50px 64px">${[0, 1, 2, 3].map(k => { const a = k * Math.PI / 2 - Math.PI / 4, x = 50 + Math.cos(a) * 22, y = 64 + Math.sin(a) * 22; return `<rect x="${x - 8}" y="${y - 11}" width="16" height="22" rx="3.4" fill="${CARD_COL[k].bg}" stroke="#fff" stroke-width="2.2" transform="rotate(${k * 90 + 45} ${x} ${y})"/>`; }).join('')}
      <path d="M50 34a30 30 0 0 1 30 30" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M76 56l4 8 6-7" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M50 94a30 30 0 0 1 -30 -30" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M24 72l-4 -8 -6 7" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
      ${chibi(50, 64, .34, '#fff', C.dk, {eyes:'dizzy', mouth:'o'})}`;
  else if (card.v === 'R') mid = `<g transform="translate(50 62)"><g class="cm-spin" style="transform-origin:0 0">${[0, 1, 2, 3, 4, 5].map(k => { const a0 = (k * 60 - 90) * Math.PI / 180, a1 = ((k + 1) * 60 - 90) * Math.PI / 180, r = 28; return `<path d="M0 0L${(Math.cos(a0) * r).toFixed(1)} ${(Math.sin(a0) * r).toFixed(1)}A${r} ${r} 0 0 1 ${(Math.cos(a1) * r).toFixed(1)} ${(Math.sin(a1) * r).toFixed(1)}z" fill="${['#F7A1C4', '#8EC5F2', '#FFD66E', '#8FE0B0', '#C9B2F5', '#FFB58A'][k]}" stroke="#fff" stroke-width="1.6"/><text x="${(Math.cos((a0 + a1) / 2) * 19).toFixed(1)}" y="${(Math.sin((a0 + a1) / 2) * 19 + 3.6).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="900" fill="#3B2340" font-family="system-ui,sans-serif">${k + 1}</text>`; }).join('')}</g>
      <circle r="28" fill="none" stroke="#fff" stroke-width="3.4"/><circle r="9" fill="#fff" stroke="${C.dk}" stroke-width="2"/><text y="4.4" text-anchor="middle" font-size="12" font-weight="900" fill="${C.dk}" font-family="system-ui,sans-serif">?</text><path d="M-6 -36h12l-6 9z" fill="#E5484D" stroke="#fff" stroke-width="1.6"/></g>
      ${spark(18, 30, 5, '#FFE36E', .3)}${spark(84, 92, 5, '#fff', .8)}`;
  else mid = `<text x="50" y="74" text-anchor="middle" font-size="52" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="5" paint-order="stroke" font-family="system-ui,sans-serif" class="cm-pulse" style="transform-origin:50px 56px">${card.v}</text>${card.v === 6 || card.v === 9 ? `<path d="M38 80 h24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` : ''}
      ${chibi(50, 104, .44, '#fff', C.dk, {eyes:['open','happy','wink','big'][card.v % 4], mouth:['smile','open','grin','smile'][card.v % 4]})}`;
  const FXT = {S:'ป้ายหยุด ข้ามตาคนถัดไป', T:'รถวิ่งกลับ กลับทิศการเล่น', D2:'พ่วง 2 ตู้ คนถัดไปจั่ว 2', W:'สายรุ้ง เลือกสีใหม่', W4:'พ่วง 4 ตู้ เลือกสี คนถัดไปจั่ว 4', P:'แว่นส่อง ดูไพ่ทุกคน 3 วิ', X:'สลับมือ ทุกคนส่งไพ่ทั้งมือต่อ', R:'วงล้อ คนถัดไปจั่ว 1 ถึง 6'}[card.v];
  if (FXT) mid += `<foreignObject x="8" y="106" width="84" height="32"><div xmlns="http://www.w3.org/1999/xhtml" style="font:800 8.6px/1.2 system-ui,sans-serif;color:#3B2340;text-align:center;background:#ffffffe6;border-radius:8px;padding:3px 4px;height:26px;display:flex;align-items:center;justify-content:center">${FXT}</div></foreignObject>`;
  return `<svg viewBox="0 0 100 146" class="gc-svg">${cardFrame(id, top, bot, mid, `
    <text x="14" y="23" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="3.4" paint-order="stroke" font-family="system-ui,sans-serif">${corner}</text>
    <text x="86" y="131" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" stroke="${C.dk}" stroke-width="3.4" paint-order="stroke" font-family="system-ui,sans-serif" transform="rotate(180 86 126)">${corner}</text>`)}</svg>`;
}
/* หลังไพ่และผ้าปูโต๊ะ ปลดล็อกจากจำนวนครั้งที่ชนะ */
const PC_BACKS = [
  {k:'dot', n:'ชมพูลายจุด', need:0, a:'#F9A8C9', b:'#D9558E', cl:'#FFE9F2'},
  {k:'line', n:'สายสีชมพู', need:0, a:'#E86FB0', b:'#8E2C64', cl:'#F7E7F1'},
  {k:'sea', n:'ทะเล', need:1, a:'#8ED6F5', b:'#3E82C9', cl:'#E2F4FF'},
  {k:'night', n:'กลางคืน', need:3, a:'#6C5AA8', b:'#2B1E5C', cl:'#231A44'},
  {k:'gold', n:'ทองคำ', need:10, a:'#FFE08A', b:'#C78A10', cl:'#FFF6DC'},
];
const pcWins = () => +pcPref('dutyPcWins', '0') || 0;
const pcBack = () => { const k = pcPref('dutyPcBack', 'dot'), B = PC_BACKS.find(b => b.k === k); return B && pcWins() >= B.need ? B : PC_BACKS[0]; };
function svgCardBack(bk){
  const B = bk || pcBack(), id = 'pb' + (++CUID);
  const pat = B.k === 'dot' ? `<g opacity=".25">${Array.from({length:30}, (_, i) => `<circle cx="${12 + (i % 5) * 19}" cy="${14 + Math.floor(i / 5) * 22}" r="3.4" fill="#fff"/>`).join('')}</g>`
    : B.k === 'line' ? `<path d="M5 96h90" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M5 102h90" stroke="#fff" stroke-width="1.4" opacity=".5"/>${pcTrain(50, 86, .6, '#F9A8C9', '#8E2C64')}`
    : B.k === 'sea' ? `<g opacity=".3">${Array.from({length:6}, (_, i) => `<path d="M5 ${22 + i * 22} q11 -7 22 0 t22 0 t22 0 t22 0" stroke="#fff" stroke-width="3" fill="none"/>`).join('')}</g>`
    : B.k === 'night' ? `<g fill="#FFF3B0">${Array.from({length:14}, (_, i) => `<circle cx="${(i * 37) % 86 + 8}" cy="${(i * 53) % 128 + 10}" r="${i % 3 ? 1.2 : 2}" opacity=".9"/>`).join('')}</g><path d="M74 26a10 10 0 1 0 8 15a8 8 0 0 1-8-15z" fill="#FFE07A"/>`
    : `<g opacity=".35">${Array.from({length:5}, (_, i) => `<path d="M${10 + i * 20} 6l8 134" stroke="#fff" stroke-width="5"/>`).join('')}</g>`;
  const showLogo = B.k !== 'line';
  return `<svg viewBox="0 0 100 146" class="gc-svg">${cardFrame(id, B.a, B.b, `${pat}
    ${showLogo ? `<ellipse cx="50" cy="70" rx="32" ry="40" fill="#fff" opacity=".95"/>${chibi(50, 62, .6, B.a, B.b, {eyes:'happy', mouth:'open'})}` : ''}
    <text x="50" y="${showLogo ? 106 : 124}" text-anchor="middle" font-size="14" font-weight="900" fill="${showLogo ? B.b : '#fff'}">ไพ่ชมพู</text>
    ${spark(22, 24, 6, '#fff', 0)}${spark(80, 122, 5, '#fff', .8)}`)}</svg>`;
}
/* สติกเกอร์น้องรถไฟ */
const PC_STK = {
  laugh:{n:'ฮ่าๆ', e:'happy', m:'grin', acc:'<path d="M-30 -10q-6-2-8 4M30 -10q6-2 8 4" stroke="#7EC8F0" stroke-width="2.6" fill="none" stroke-linecap="round"/>'},
  cry:{n:'ฮือออ', e:'closed', m:'wave', acc:'<path d="M-10 4q-2 10 0 16M10 4q2 10 0 16" stroke="#7EC8F0" stroke-width="3.4" fill="none" stroke-linecap="round"/>'},
  angry:{n:'ฮึ่ย!', e:'big', m:'o', acc:'<path d="M-18 -18l10 5M18 -18l-10 5" stroke="#3B2340" stroke-width="3" stroke-linecap="round"/><g transform="translate(22 -26)" fill="#E5484D"><path d="M-5 0h10M0 -5v10" stroke="#E5484D" stroke-width="3"/></g>'},
  sorry:{n:'ขอโทษน้า', e:'closed', m:'smile', acc:'<g transform="translate(0 40)"><path d="M-6 -8l6-10 6 10z" fill="#FFE3D0" stroke="#C98A5A" stroke-width="1.6"/></g>'},
  cool:{n:'เท่ป่ะ', e:'open', m:'smile', acc:'<rect x="-22" y="-6" width="18" height="9" rx="3" fill="#3B2340"/><rect x="4" y="-6" width="18" height="9" rx="3" fill="#3B2340"/><path d="M-4 -2h8" stroke="#3B2340" stroke-width="2"/>'},
  wow:{n:'ว้าว!', e:'big', m:'open', acc:'<g fill="#FFD25E">' + [[-30, -26], [30, -24], [-34, 10]].map(([x, y]) => `<path d="M${x} ${y - 6}l2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>`).join('') + '</g>'},
};
const pcStkSvg = (k, col) => { const S0 = PC_STK[k] || PC_STK.laugh, c = col || CARD_COL[0];
  return `<svg viewBox="-45 -45 90 96" class="pcx-stk">${chibi(0, 0, 1, c.bg, c.dk, {eyes:S0.e, mouth:S0.m, cls:'cm-bob'})}<g>${S0.acc}</g></svg>`; };
/* ---------- เศรษฐีรอบโลก: กติกาและข้อมูลกระดาน ---------- */
const MS_GRP = [
  {c:'#B9825A', n:'น้ำตาล'}, {c:'#7EC8F0', n:'ฟ้า'}, {c:'#E86FB0', n:'ชมพู'}, {c:'#F49A3C', n:'ส้ม'},
  {c:'#E5484D', n:'แดง'}, {c:'#F2CC2E', n:'เหลือง'}, {c:'#3DB46D', n:'เขียว'}, {c:'#3E5FD6', n:'น้ำเงิน'},
];
/* t: start jail free gojail city air util chance chest tax */
const MS_T = [
  {t:'start', n:'เริ่มต้น', s:'เริ่ม'}, {t:'city', n:'ฮานอย', g:0, p:600, fl:'VN'}, {t:'chance', n:'การ์ดโชค', s:'โชค'}, {t:'city', n:'มะนิลา', g:0, p:700, fl:'PH'},
  {t:'air', n:'สนามบินสุวรรณภูมิ', s:'BKK', p:2000}, {t:'city', n:'กรุงเทพ', g:1, p:1000, fl:'TH'}, {t:'tax', n:'ภาษีเดินทาง', s:'ภาษี', p:1500}, {t:'city', n:'สิงคโปร์', g:1, p:1100, fl:'SG'},
  {t:'jail', n:'ติดด่าน ตม.', s:'ด่าน ตม.'}, {t:'city', n:'ไทเป', g:2, p:1400, fl:'TW'}, {t:'util', n:'โรงไฟฟ้า', s:'ไฟฟ้า', p:1500}, {t:'city', n:'โซล', g:2, p:1500, fl:'KR'},
  {t:'air', n:'สนามบินนาริตะ', s:'NRT', p:2000}, {t:'city', n:'ฮ่องกง', g:3, p:1800, fl:'HK'}, {t:'chest', n:'กล่องสมบัติ', s:'สมบัติ'}, {t:'city', n:'โตเกียว', g:3, p:1900, fl:'JP'},
  {t:'wheel', n:'วงล้อนำโชค', s:'วงล้อ'}, {t:'city', n:'ดูไบ', g:4, p:2200, fl:'AE'}, {t:'chance', n:'การ์ดโชค', s:'โชค'}, {t:'city', n:'อิสตันบูล', g:4, p:2300, fl:'TR'},
  {t:'air', n:'สนามบินฮีทโธรว์', s:'LHR', p:2000}, {t:'city', n:'โรม', g:5, p:2600, fl:'IT'}, {t:'chest', n:'กล่องสมบัติ', s:'สมบัติ'}, {t:'city', n:'ปราก', g:5, p:2700, fl:'CZ'},
  {t:'tour', n:'ทัวร์รอบโลก', s:'ทัวร์โลก'}, {t:'city', n:'ปารีส', g:6, p:3000, fl:'FR'}, {t:'util', n:'การประปา', s:'ประปา', p:1500}, {t:'city', n:'ลอนดอน', g:6, p:3100, fl:'GB'},
  {t:'air', n:'สนามบิน JFK', s:'JFK', p:2000}, {t:'city', n:'นิวยอร์ก', g:7, p:3500, fl:'US'}, {t:'chance', n:'การ์ดโชค', s:'โชค'}, {t:'city', n:'ซิดนีย์', g:7, p:3800, fl:'AU'},
];
const MS_N = MS_T.length, MS_GO = 1500, MS_CASH = 12000, MS_JAIL = 8, MS_FINE = 500, MS_ROUNDS = 25;
const MS_LV = ['ที่ดินเปล่า', 'บ้าน 1 หลัง', 'บ้าน 2 หลัง', 'โรงแรม', 'แลนด์มาร์ก'], MS_MUL = [1, 5, 13, 24, 38];
const MS_CHANCE = [
  {d:'บินตรงกลับจุดเริ่มต้น รับเงินเดินทาง', a:'goto', v:0},
  {d:'ไปสนามบินที่ใกล้ที่สุด', a:'air'},
  {d:'หลงทาง ถอยหลัง 3 ช่อง', a:'back', v:3},
  {d:'ถูกลอตเตอรี่ รับ ฿1,500', a:'cash', v:1500},
  {d:'ทำพาสปอร์ตหาย ไปติดด่าน ตม.', a:'jail'},
  {d:'ได้บัตรผ่านด่านฟรี เก็บไว้ใช้ได้ 1 ครั้ง', a:'free'},
  {d:'วันเกิด! เพื่อนทุกคนให้คนละ ฿300', a:'bday', v:300},
  {d:'ซ่อมบ้านทุกหลัง จ่ายหลังละ ฿200', a:'repair', v:200},
  {d:'บินไปเที่ยวปารีส', a:'goto', v:25},
  {d:'จ่ายค่าปรับกระเป๋าเกินน้ำหนัก ฿500', a:'cash', v:-500},
  {d:'ได้การ์ดแผ่นดินไหว เก็บไว้ใช้ถล่มตึกเพื่อน', a:'hand', v:'quake'},
  {d:'ได้การ์ดแผ่นดินไหว เก็บไว้ใช้ถล่มตึกเพื่อน', a:'hand', v:'quake'},
  {d:'ได้การ์ดประกันภัย กันแผ่นดินไหวได้ 1 ครั้ง', a:'hand', v:'shield'},
  {d:'ได้คูปองลดค่าเช่าครึ่งราคา 1 ใบ', a:'hand', v:'half'},
];
const MS_CHEST = [
  {d:'ได้โบนัสจากบริษัท ฿2,000', a:'cash', v:2000},
  {d:'ไปหาหมอ จ่าย ฿1,000', a:'cash', v:-1000},
  {d:'ได้เงินคืนภาษี ฿800', a:'cash', v:800},
  {d:'ขายของออนไลน์ได้ ฿1,200', a:'cash', v:1200},
  {d:'จ่ายค่าเทอมคอร์สภาษา ฿700', a:'cash', v:-700},
  {d:'เดินหน้าไปจุดเริ่มต้น รับเงินเดินทาง', a:'goto', v:0},
  {d:'ได้บัตรผ่านด่านฟรี เก็บไว้ใช้ได้ 1 ครั้ง', a:'free'},
  {d:'เลี้ยงข้าวเพื่อนร่วมงาน จ่ายคนละ ฿200', a:'treat', v:200},
  {d:'ได้คูปองลดค่าเช่าครึ่งราคา 1 ใบ', a:'hand', v:'half'},
  {d:'ได้การ์ดประกันภัย กันแผ่นดินไหวได้ 1 ครั้ง', a:'hand', v:'shield'},
];
const msFmt = n => (n < 0 ? '-฿' : '฿') + Math.abs(Math.round(n)).toLocaleString('en-US');
const MS_HAND = {
  quake:{n:'แผ่นดินไหว', d:'ลดตึกในเมืองของเพื่อน 1 ขั้น กดใช้ตอนเป็นตาเรา'},
  shield:{n:'ประกันภัย', d:'กันแผ่นดินไหวได้ 1 ครั้ง ใช้เองอัตโนมัติ'},
  half:{n:'คูปองลดค่าเช่า', d:'จ่ายค่าเช่าครึ่งเดียว ใช้เองอัตโนมัติเมื่อค่าเช่าเกิน ฿1,000'},
};
const MS_WHEEL = [
  {d:'รับ ฿1,000', a:'cash', v:1000, c:'#FFD25E'}, {d:'ได้การ์ดพิเศษ', a:'hand', c:'#B48BF0'}, {d:'เพื่อนให้คนละ ฿300', a:'bday', v:300, c:'#8FE0B0'}, {d:'เพื่อนยืม ฿800 ไม่คืน', a:'cash', v:-800, c:'#F49A9A'},
  {d:'รับ ฿2,000', a:'cash', v:2000, c:'#F48BB4'}, {d:'บัตรผ่านด่าน ตม.', a:'free', c:'#9CCBF5'}, {d:'ตั๋วทัวร์รอบโลก', a:'tour', c:'#7EC8F0'}, {d:'รับ ฿500', a:'cash', v:500, c:'#FFE9A8'},
];
const MS_ASIA = [1, 3, 5, 7, 9, 11, 13, 15], MS_EURO = [19, 21, 23, 25, 27], MS_SIDES = [[1, 3, 5, 7], [9, 11, 13, 15], [17, 19, 21, 23], [25, 27, 29, 31]];
const msOwnBy = (st, w) => Object.keys(st.own).filter(i => st.own[i].o === w).map(Number);
const MS_MISS = [
  {k:'asia', d:'มีเมืองในเอเชีย 4 เมือง', f:(st, w) => MS_ASIA.filter(i => st.own[i] && st.own[i].o === w).length >= 4},
  {k:'euro', d:'มีเมืองในยุโรป 3 เมือง', f:(st, w) => MS_EURO.filter(i => st.own[i] && st.own[i].o === w).length >= 3},
  {k:'air', d:'มีสนามบิน 2 แห่ง', f:(st, w) => msOwnBy(st, w).filter(i => MS_T[i].t === 'air').length >= 2},
  {k:'build', d:'สร้างบ้านหรือตึกรวมกัน 4 ขั้น', f:(st, w) => msOwnBy(st, w).reduce((a, i) => a + st.own[i].lv, 0) >= 4},
  {k:'set', d:'ซื้อเมืองครบ 1 กลุ่มสี', f:(st, w) => MS_GRP.some((g, k) => MS_T.every((x, j) => x.g !== k || (st.own[j] && st.own[j].o === w)))},
  {k:'rich', d:'มีเงินสดถึง ฿18,000', f:(st, w) => st.p[w].cash >= 18000},
  {k:'six', d:'มีที่ดินรวมกัน 6 แห่ง', f:(st, w) => msOwnBy(st, w).length >= 6},
];
const MS_BONUS = 3000;
const MS_EVENTS = [
  {k:'oil', t:'ราคาน้ำมันพุ่ง!', d:'ค่าเช่าสนามบินคูณ 2 ไปอีก 2 รอบ', dur:1},
  {k:'asia', t:'ปีท่องเที่ยวเอเชีย!', d:'เมืองในเอเชียค่าเช่าเพิ่มครึ่งหนึ่ง ไปอีก 2 รอบ', dur:1},
  {k:'euro', t:'เทศกาลท่องเที่ยวยุโรป!', d:'เมืองในยุโรปค่าเช่าเพิ่มครึ่งหนึ่ง ไปอีก 2 รอบ', dur:1},
  {k:'sale', t:'ลดราคาที่ดิน!', d:'ซื้อเมืองที่ยังว่างลด 30% ไปอีก 2 รอบ', dur:1},
  {k:'build', t:'ค่าก่อสร้างลดครึ่ง!', d:'สร้างบ้านและตึกจ่ายครึ่งราคา ไปอีก 2 รอบ', dur:1},
  {k:'crisis', t:'วิกฤตเศรษฐกิจ!', d:'ทุกคนเสียภาษี 10% ของเงินสด', dur:0},
  {k:'boom', t:'เศรษฐกิจบูม!', d:'ทุกคนรับเงินพิเศษ ฿1,000', dur:0},
];
const msEv = (st, k) => st.ev && st.ev.k === k && st.round <= st.ev.end;
const MS = {
  init(n, max){
    const bag = MS_MISS.map((m, k) => k).sort(() => Math.random() - .5);
    return {n, p:Array.from({length:n}, (_, w) => ({pos:0, cash:MS_CASH, out:false, jail:0, free:0, hand:[], tour:0, mis:bag[w % bag.length], md:0})), own:{}, turn:0, phase:'roll', dice:[0, 0], dbl:0, round:1, max:max === 0 ? 9999 : (max || MS_ROUNDS), seq:0, mv:null, card:null, msg:'', log:[], pend:null, winner:null, fest:null, warned:{}};
  },
  cp(st0, names){ const st = JSON.parse(JSON.stringify(st0)); if (names) st.nm = names.slice(0, st.n); if (!st.warned) st.warned = {}; st.p.forEach(P => { if (!P.hand) P.hand = []; }); return st; },
  rent(st, i, dice){
    const T = MS_T[i], o = st.own[i]; if (!o) return 0;
    const fe = st.fest && st.fest.i === i ? 2 : 1;
    if (T.t === 'city') { const em = (msEv(st, 'asia') && MS_ASIA.includes(i)) || (msEv(st, 'euro') && MS_EURO.includes(i)) ? 1.5 : 1; return Math.round(fe * em * MS.rentCity(st, i)); }
    return MS.rentOther(st, i, dice) * (T.t === 'air' && msEv(st, 'oil') ? 2 : 1);
  },
  rentCity(st, i){ const T = MS_T[i], o = st.own[i];
    { const base = T.p * .14, full = MS_T.every((x, j) => x.g !== T.g || (st.own[j] && st.own[j].o === o.o)); return Math.round(base * MS_MUL[o.lv] * (o.lv === 0 && full ? 2 : 1)); }
  },
  rentOther(st, i, dice){ const T = MS_T[i], o = st.own[i];
    if (T.t === 'city') { const base = T.p * .14, full = MS_T.every((x, j) => x.g !== T.g || (st.own[j] && st.own[j].o === o.o)); return Math.round(base * MS_MUL[o.lv] * (o.lv === 0 && full ? 2 : 1)); }
    if (T.t === 'air') { const k = MS_T.filter((x, j) => x.t === 'air' && st.own[j] && st.own[j].o === o.o).length; return 400 * Math.pow(2, k - 1); }
    if (T.t === 'util') { const k = MS_T.filter((x, j) => x.t === 'util' && st.own[j] && st.own[j].o === o.o).length; return ((dice[0] + dice[1]) || 7) * (k === 2 ? 100 : 40); }
    return 0;
  },
  upCost: i => Math.round(MS_T[i].p * .5),
  worth(st, w){ let v = st.p[w].cash; Object.entries(st.own).forEach(([i, o]) => { if (o.o === w) v += MS_T[i].p + o.lv * MS.upCost(+i); }); return v; },
  log(st, t){ st.log = [t].concat(st.log).slice(0, 6); st.msg = t; },
  name(st, w, names){ return (names && names[w]) || 'ผู้เล่น ' + (w + 1); },
  /* มูลค่าที่ขายคืนธนาคารได้ (ครึ่งราคา) */
  sellVal(st, i){ const o = st.own[i]; return o.lv ? Math.round(MS.upCost(i) / 2) : Math.round(MS_T[i].p / 2); },
  assets(st, w){ return msOwnBy(st, w).reduce((a, i) => a + Math.round(MS_T[i].p / 2) + st.own[i].lv * Math.round(MS.upCost(i) / 2), 0); },
  botSell(st, w){ const L = msOwnBy(st, w); if (!L.length) return -1;
    const b = L.filter(i => st.own[i].lv > 0).sort((a, c) => MS_T[a].p - MS_T[c].p); if (b.length) return b[0];
    const full = i => MS_T[i].t === 'city' && MS_T.every((x, j) => x.g !== MS_T[i].g || (st.own[j] && st.own[j].o === w));
    return L.sort((a, c) => (full(a) - full(c)) || (MS_T[a].p - MS_T[c].p))[0]; },
  sellOne(st, w, i){ const o = st.own[i], v = MS.sellVal(st, i); if (o.lv) o.lv--; else delete st.own[i]; st.p[w].cash += v; return v; },
  pay(st, w, amt, to){
    const P = st.p[w]; P.cash -= amt; if (to != null) st.p[to].cash += amt;
    if (P.cash < 0 && MS.assets(st, w) + P.cash >= 0) {
      /* ยังมีที่ดินพอขายใช้หนี้: ผู้เล่นตานี้เลือกขายเอง ส่วนคนอื่นขายอัตโนมัติ */
      if (w === st.turn && !P.out) { st.debt = {w}; return; }
      while (P.cash < 0) { const i = MS.botSell(st, w); if (i < 0) break; MS.sellOne(st, w, i); }
      MS.log(st, `${MS.name(st, w, st.nm)} เงินไม่พอ ขายที่ดินคืนธนาคารอัตโนมัติ`); return;
    }
    if (P.cash < 0) { /* ล้มละลาย: ทรัพย์สินคืนธนาคาร เงินที่ติดลบถือว่าจ่ายไม่ครบ */ if (to != null) st.p[to].cash += P.cash; P.out = true; P.cash = 0;
      Object.keys(st.own).forEach(i => { if (st.own[i].o === w) delete st.own[i]; }); st.bk = w; }
  },
  moveTo(st, w, to, passGo){
    const P = st.p[w], path = []; let q = P.pos;
    if (passGo === 'back') { for (let k = 0; k < to; k++) { q = (q - 1 + MS_N) % MS_N; path.push(q); } }
    else { while (q !== to) { q = (q + 1) % MS_N; path.push(q); if (q === 0) { P.cash += MS_GO; st.go = (st.go || 0) + 1; } } }
    P.pos = q; st.mv = {w, path, seq:st.seq}; return q;
  },
  land(st, w, names){
    const P = st.p[w], i = P.pos, T = MS_T[i], nm = MS.name(st, w, names);
    st.pend = null;
    if (T.t === 'city' || T.t === 'air' || T.t === 'util') {
      const o = st.own[i];
      if (!o) { const c = msEv(st, 'sale') ? Math.round(T.p * .7) : T.p; st.phase = 'buy'; st.pend = {i, cost:c, sale:c !== T.p}; MS.log(st, `${nm} มาถึง ${T.n} ราคา ${msFmt(c)}`); return; }
      if (o.o === w) { if (T.t === 'city' && o.lv < 4) { st.phase = 'build'; st.pend = {i, cost:msEv(st, 'build') ? Math.round(MS.upCost(i) / 2) : MS.upCost(i), sale:msEv(st, 'build')}; MS.log(st, `${nm} กลับมาที่ ${T.n} ของตัวเอง`); return; } MS.log(st, `${nm} พักที่ ${T.n} ของตัวเอง`); return MS.after(st, w); }
      let r = MS.rent(st, i, st.dice), note = st.fest && st.fest.i === i ? ' (ช่วงเทศกาล x2)' : '';
      const hk = (P.hand || []).indexOf('half'); if (hk >= 0 && r >= 1000) { P.hand.splice(hk, 1); r = Math.round(r / 2); note += ' ใช้คูปองลดครึ่ง'; }
      MS.pay(st, w, r, o.o); MS.log(st, `${nm} จ่ายค่าเช่า ${T.n} ${msFmt(r)} ให้ ${MS.name(st, o.o, names)}${note}`); st.fx = {k:'rent', w, to:o.o, v:r, seq:st.seq};
      if (!P.out && !st.debt && T.t === 'city' && o.lv < 4) { const cost = MS.takeCost(i, o.lv); if (P.cash >= cost) { st.phase = 'takeover'; st.pend = {i, cost, from:o.o}; return; } }
      return MS.after(st, w);
    }
    if (T.t === 'tax') { MS.pay(st, w, T.p); MS.log(st, `${nm} จ่ายภาษีเดินทาง ${msFmt(T.p)}`); return MS.after(st, w); }
    if (T.t === 'tour') { P.tour = 1; MS.log(st, `${nm} ได้ตั๋วทัวร์รอบโลก! ตาหน้าเลือกบินไปช่องไหนก็ได้`); st.fx = {k:'tour', w, seq:st.seq}; return MS.after(st, w, true); }
    if (T.t === 'wheel') {
      const k = Math.floor(Math.random() * MS_WHEEL.length), c = MS_WHEEL[k]; st.wheel = {k, w, seq:st.seq}; MS.log(st, `${nm} หมุนวงล้อนำโชค ได้ "${c.d}"`);
      if (c.a === 'cash') { if (c.v > 0) P.cash += c.v; else MS.pay(st, w, -c.v); }
      else if (c.a === 'free') P.free++;
      else if (c.a === 'tour') P.tour = 1;
      else if (c.a === 'bday') st.p.forEach((q, j) => { if (j !== w && !q.out) MS.pay(st, j, c.v, w); });
      else if (c.a === 'hand') MS.give(st, w, ['quake', 'shield', 'half'][Math.floor(Math.random() * 3)]);
      return MS.after(st, w, c.a === 'tour');
    }
    if (T.t === 'chance' || T.t === 'chest') {
      const D = T.t === 'chance' ? MS_CHANCE : MS_CHEST, c = D[Math.floor(Math.random() * D.length)]; st.card = {k:T.t, d:c.d, seq:st.seq}; MS.log(st, `${nm} เปิด${T.n}: ${c.d}`);
      if (c.a === 'cash') { if (c.v > 0) P.cash += c.v; else MS.pay(st, w, -c.v); }
      else if (c.a === 'free') P.free++;
      else if (c.a === 'hand') MS.give(st, w, c.v);
      else if (c.a === 'jail') { MS.toJail(st, w); return MS.after(st, w, true); }
      else if (c.a === 'bday') st.p.forEach((q, j) => { if (j !== w && !q.out) MS.pay(st, j, c.v, w); });
      else if (c.a === 'treat') st.p.forEach((q, j) => { if (j !== w && !q.out) MS.pay(st, w, c.v, j); });
      else if (c.a === 'repair') { const h = Object.values(st.own).filter(o => o.o === w).reduce((s, o) => s + o.lv, 0); if (h) MS.pay(st, w, h * c.v); }
      else if (c.a === 'goto') { MS.moveTo(st, w, c.v); return MS.land(st, w, names); }
      else if (c.a === 'back') { MS.moveTo(st, w, c.v, 'back'); return MS.land(st, w, names); }
      else if (c.a === 'air') { let q = P.pos; do { q = (q + 1) % MS_N; } while (MS_T[q].t !== 'air'); MS.moveTo(st, w, q); return MS.land(st, w, names); }
      return MS.after(st, w);
    }
    MS.log(st, T.t === 'jail' ? `${nm} แวะผ่านด่าน ตม.` : `${nm} อยู่ที่${T.n}`);
    return MS.after(st, w);
  },
  toJail(st, w){ const P = st.p[w]; P.pos = MS_JAIL; P.jail = 3; st.dbl = 0; st.mv = {w, path:[MS_JAIL], seq:st.seq, jump:1}; },
  after(st, w, noAgain){
    st.phase = 'roll'; st.pend = null;
    if (st.debt && st.debt.w === w && st.p[w].cash < 0) { st.phase = 'debt'; st.debt.na = !!noAgain; MS.log(st, `${MS.name(st, w, st.nm)} เงินไม่พอจ่าย ต้องขายที่ดินหรือรื้อตึกคืนธนาคาร`); return; }
    st.debt = null;
    MS.checks(st, w); if (st.winner != null) return;
    if (MS.alive(st).length <= 1 || st.p[w].out) { if (MS.alive(st).length <= 1) return MS.finish(st); }
    if (!noAgain && st.dice[0] === st.dice[1] && st.dbl > 0 && st.dbl < 3 && !st.p[w].out && !st.p[w].jail) { st.again = true; return; }
    MS.next(st);
  },
  alive: st => st.p.map((p, i) => i).filter(i => !st.p[i].out),
  next(st){
    st.again = false; st.dbl = 0; let t = st.turn;
    do { t = (t + 1) % st.n; if (t === 0) st.round++; } while (st.p[t].out);
    st.turn = t; if (st.round > st.max) return MS.finish(st);
    if (t === 0 || st.p.slice(0, t).every(q => q.out)) MS.festTick(st);
  },
  festTick(st){
    if (st.fest && st.round > st.fest.end) { st.fest = null; }
    if (st.ev && st.round > st.ev.end) st.ev = null;
    if (st.round >= 5 && st.round % 5 === 0 && st.round < st.max) {
      const E = MS_EVENTS[Math.floor(Math.random() * MS_EVENTS.length)];
      st.ev = {k:E.k, end:st.round + E.dur, seq:st.seq}; MS.log(st, `ข่าวโลก: ${E.t} ${E.d}`);
      if (E.k === 'crisis') MS.alive(st).forEach(j => { const P = st.p[j], t = Math.round(P.cash * .1 / 10) * 10; if (t > 0) P.cash -= t; });
      if (E.k === 'boom') MS.alive(st).forEach(j => { st.p[j].cash += 1000; });
    }
    if (!st.fest && st.round >= 3 && st.round % 3 === 0 && st.round < st.max) {
      const C = MS_T.map((x, j) => x.t === 'city' ? j : -1).filter(j => j >= 0), own = C.filter(j => st.own[j]), pool = own.length && Math.random() < .7 ? own : C, i = pool[Math.floor(Math.random() * pool.length)];
      st.fest = {i, end:st.round + 1, seq:st.seq}; MS.log(st, `เทศกาลที่ ${MS_T[i].n}! ค่าเช่าเมืองนี้คูณ 2 ไปอีก 2 รอบ`);
    }
  },
  give(st, w, k){ const P = st.p[w]; P.hand = P.hand || []; if (P.hand.length < 3) P.hand.push(k); },
  takeCost: (i, lv) => 2 * (MS_T[i].p + lv * MS.upCost(i)),
  /* ชนะทันที: ครบ 3 กลุ่มสี หรือเมืองครบทั้งแถว หรือสนามบินครบ 4 แห่ง */
  winNeed(st, w){
    const mine = j => st.own[j] && st.own[j].o === w;
    const g = MS_GRP.map((x, k) => MS_T.filter((y, j) => y.g === k && !mine(j)).length).sort((a, b) => a - b), grp = g[0] + g[1] + g[2];
    const side = Math.min(...MS_SIDES.map(L => L.filter(j => !mine(j)).length));
    const air = MS_T.filter((y, j) => y.t === 'air' && !mine(j)).length;
    return [[grp, 'ได้เมืองครบ 3 กลุ่มสี'], [side, 'ได้เมืองครบทั้งแถว'], [air, 'ได้สนามบินครบ 4 แห่ง']];
  },
  checks(st, w, names){
    st.p.forEach((P, j) => { if (P.out || P.md || P.mis == null) return; const m = MS_MISS[P.mis]; if (m && m.f(st, j)) { P.md = 1; P.cash += MS_BONUS; st.mdone = {w:j, k:P.mis, seq:st.seq}; MS.log(st, `${MS.name(st, j, st.nm)} ทำภารกิจลับสำเร็จ "${m.d}" รับโบนัส ${msFmt(MS_BONUS)}`); } });
    for (const j of MS.alive(st)) { const N = MS.winNeed(st, j), hit = N.find(x => x[0] === 0);
      if (hit) { st.winner = j; st.winBy = hit[1]; st.phase = 'over'; MS.log(st, `${MS.name(st, j, st.nm)} ชนะทันที! ${hit[1]}`); return; }
      const near = N.find(x => x[0] === 1); if (near && !st.warned[j + near[1]]) { st.warned[j + near[1]] = 1; st.warn = {w:j, t:`ระวัง! ${MS.name(st, j, st.nm)} อีกเมืองเดียวจะชนะทันที (${near[1]})`, seq:st.seq}; } }
  },
  /* ทัวร์รอบโลก: เลือกบินไปช่องไหนก็ได้ */
  fly(st0, w, to, names){
    const st = MS.cp(st0, names), P = st.p[w]; if (st.turn !== w || st.phase !== 'roll' || !P.tour || P.jail || st.winner != null || to === P.pos || MS_T[to].t === 'tour') return null;
    st.seq++; st.card = null; st.fx = null; st.bk = null; st.wheel = null; st.warn = null; st.mdone = null; P.tour = 0; st.dice = [0, 0]; st.dbl = 0;
    MS.log(st, `${MS.name(st, w, names)} บินไป ${MS_T[to].n}`); MS.moveTo(st, w, to); st.mv.fly = 1; MS.land(st, w, names); return st;
  },
  /* ขายที่ดินหรือรื้อตึกคืนธนาคาร ตอนติดหนี้ */
  sell(st0, w, i, names){
    const st = MS.cp(st0, names), P = st.p[w], o = st.own[i]; if (st.turn !== w || st.phase !== 'debt' || !o || o.o !== w) return null;
    st.seq++; st.card = null; st.fx = null; st.mv = null; st.wheel = null; st.warn = null; st.mdone = null;
    const lv = o.lv, v = MS.sellOne(st, w, i); st.fx = {k:'sell', w, i, v, lv, seq:st.seq};
    MS.log(st, `${MS.name(st, w, names)} ${lv ? 'รื้อ' + MS_LV[lv] + 'ที่' : 'ขาย'} ${MS_T[i].n} คืนธนาคาร ได้ ${msFmt(v)}`);
    if (P.cash >= 0) { const na = st.debt && st.debt.na; st.debt = null; MS.after(st, w, na); }
    return st;
  },
  /* การ์ดแผ่นดินไหว */
  quake(st0, w, i, names){
    const st = MS.cp(st0, names), P = st.p[w], o = st.own[i], k = (P.hand || []).indexOf('quake');
    if (st.turn !== w || st.phase !== 'roll' || k < 0 || !o || o.o === w || !o.lv) return null;
    st.seq++; st.card = null; st.fx = null; st.mv = null; st.wheel = null; st.warn = null; st.mdone = null; P.hand.splice(k, 1);
    const Q = st.p[o.o], sk = (Q.hand || []).indexOf('shield'), nm = MS.name(st, w, names), on = MS.name(st, o.o, names);
    if (sk >= 0) { Q.hand.splice(sk, 1); st.fx = {k:'quake', w, i, blocked:1, seq:st.seq}; MS.log(st, `${nm} ใช้แผ่นดินไหวที่ ${MS_T[i].n} แต่ ${on} มีประกันภัย กันไว้ได้!`); }
    else { o.lv--; st.fx = {k:'quake', w, i, seq:st.seq}; MS.log(st, `${nm} ใช้แผ่นดินไหว! ${MS_T[i].n} ของ ${on} เหลือ${MS_LV[o.lv]}`); }
    return st;
  },
  finish(st){ st.winBy = null; const A = MS.alive(st); st.winner = A.reduce((b, i) => MS.worth(st, i) > MS.worth(st, b) ? i : b, A[0]); st.phase = 'over'; },
  roll(st0, w, names){
    const st = MS.cp(st0, names); if (st.turn !== w || st.phase !== 'roll' || st.winner != null) return null;
    st.seq++; st.card = null; st.fx = null; st.bk = null; st.go = 0; st.wheel = null; st.warn = null; st.mdone = null;
    if (st.p[w].tour) st.p[w].tour = 0;
    const d = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)]; st.dice = d; const P = st.p[w], nm = MS.name(st, w, names);
    if (P.jail) {
      if (d[0] === d[1]) { P.jail = 0; MS.log(st, `${nm} ทอยได้เลขคู่ ผ่านด่านแล้ว!`); }
      else if (P.free) { P.free--; P.jail = 0; MS.log(st, `${nm} ใช้บัตรผ่านด่านฟรี`); }
      else if (P.jail === 1) { MS.pay(st, w, MS_FINE); P.jail = 0; MS.log(st, `${nm} จ่ายค่าปรับ ${msFmt(MS_FINE)} แล้วออกเดินทางต่อ`); if (P.out) { MS.after(st, w, true); return st; } }
      else { P.jail--; st.mv = null; MS.log(st, `${nm} ยังติดด่าน ตม. (เหลือ ${P.jail} ตา)`); MS.after(st, w, true); return st; }
      st.dbl = 0;
    } else st.dbl = d[0] === d[1] ? st.dbl + 1 : 0;
    if (st.dbl >= 3) { MS.toJail(st, w); MS.log(st, `${nm} ทอยเลขคู่ 3 ครั้งติด โดนจับไปติดด่าน!`); MS.after(st, w, true); return st; }
    MS.moveTo(st, w, (P.pos + d[0] + d[1]) % MS_N); MS.land(st, w, names); return st;
  },
  payJail(st0, w, names){ const st = JSON.parse(JSON.stringify(st0)), P = st.p[w]; if (st.turn !== w || !P.jail || st.phase !== 'roll' || P.cash < MS_FINE) return null; st.seq++; P.cash -= MS_FINE; P.jail = 0; MS.log(st, `${MS.name(st, w, names)} จ่ายค่าปรับ ${msFmt(MS_FINE)} ออกจากด่าน`); return st; },
  decide(st0, w, yes, names){
    const st = MS.cp(st0, names); if (st.turn !== w || !st.pend || (st.phase !== 'buy' && st.phase !== 'build' && st.phase !== 'takeover')) return null;
    st.seq++; st.card = null; st.mv = null; st.fx = null; st.wheel = null; st.warn = null; st.mdone = null;
    if (st.phase === 'takeover') { const {i, cost, from} = st.pend, P = st.p[w], nm = MS.name(st, w, names);
      if (yes && P.cash >= cost && st.own[i] && st.own[i].o === from) { MS.pay(st, w, cost, from); st.own[i].o = w; st.fx = {k:'take', w, from, i, v:cost, seq:st.seq}; MS.log(st, `${nm} ซื้อ ${MS_T[i].n} ต่อจาก ${MS.name(st, from, names)} ราคา ${msFmt(cost)}!`); }
      else MS.log(st, `${nm} ไม่ซื้อ ${MS_T[i].n} ต่อ`);
      MS.after(st, w); return st; } const {i, cost} = st.pend, P = st.p[w], T = MS_T[i], nm = MS.name(st, w, names);
    if (yes && P.cash >= cost) {
      P.cash -= cost;
      if (st.phase === 'buy') { st.own[i] = {o:w, lv:0}; MS.log(st, `${nm} ซื้อ ${T.n} แล้ว!`); st.fx = {k:'buy', w, i, seq:st.seq}; }
      else { st.own[i].lv++; MS.log(st, `${nm} สร้าง${MS_LV[st.own[i].lv]}ที่ ${T.n}`); st.fx = {k:'build', w, i, lv:st.own[i].lv, seq:st.seq}; }
    } else MS.log(st, `${nm} ${st.phase === 'buy' ? 'ไม่ซื้อ' : 'ยังไม่สร้าง'} ${T.n}`);
    MS.after(st, w); return st;
  },
  bot(st, w){
    const P = st.p[w];
    if (st.phase === 'roll') {
      if ((P.hand || []).includes('quake')) { let best = -1, bv = 0; Object.keys(st.own).forEach(j => { const o = st.own[j]; if (o.o !== w && o.lv >= 2 && o.lv * MS_T[j].p > bv) { bv = o.lv * MS_T[j].p; best = +j; } }); if (best >= 0) return {a:'quake', i:best}; }
      if (P.tour && !P.jail) { let best = -1, bp = 0;
        MS_T.forEach((T, j) => { if (j === P.pos || T.t === 'tour') return; const o = st.own[j];
          if (!o && (T.t === 'city' || T.t === 'air') && P.cash - T.p >= 1500 && T.p > bp) { bp = T.p; best = j; }
          else if (o && o.o === w && T.t === 'city' && o.lv < 4 && P.cash - MS.upCost(j) >= 2500 && T.p * .5 > bp) { bp = T.p * .5; best = j; } });
        return {a:'fly', i:best >= 0 ? best : 0}; }
      if (P.jail && !P.free && P.cash > 6000 && Math.random() < .6) return {a:'pay'}; return {a:'roll'}; }
    if (st.phase === 'debt') return {a:'sell', i:MS.botSell(st, w)};
    if (st.phase === 'takeover') { const {i, cost} = st.pend, T = MS_T[i]; const groupHelp = MS_T.some((x, j) => j !== i && x.g === T.g && st.own[j] && st.own[j].o === w); return {a:'decide', yes:P.cash - cost >= 2500 && (groupHelp || Math.random() < .3)}; }
    if (st.phase === 'buy' || st.phase === 'build') {
      const {i, cost} = st.pend, T = MS_T[i], left = P.cash - cost;
      const groupHelp = T.t === 'city' && MS_T.some((x, j) => j !== i && x.g === T.g && st.own[j] && st.own[j].o === w);
      return {a:'decide', yes:st.phase === 'buy' ? left >= (groupHelp ? 800 : 2000) : left >= 2500};
    }
    return {a:'roll'};
  },
};
/* ---------- เศรษฐีรอบโลก: หน้าจอ ---------- */
const MS_PC = [{b:'#8FE0B0', d:'#2E9663', n:'เขียว'}, {b:'#F9A8C9', d:'#C94C84', n:'ชมพู'}, {b:'#9CCBF5', d:'#3E7CC9', n:'ฟ้า'}, {b:'#FFD25E', d:'#C78A10', n:'เหลือง'}];
const msRC = i => i === 0 ? [8, 8] : i < 8 ? [8, 8 - i] : i === 8 ? [8, 0] : i < 16 ? [16 - i, 0] : i === 16 ? [0, 0] : i < 24 ? [0, i - 16] : i === 24 ? [0, 8] : [i - 24, 8];
const msSide = i => i % 8 === 0 ? 'cn' : i < 8 ? 'b' : i < 16 ? 'l' : i < 24 ? 't' : 'r';
const MS_IC = {
  start:`<svg viewBox="0 0 40 40"><path d="M6 20h22M20 10l10 10-10 10" stroke="#E5484D" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  jail:`<svg viewBox="0 0 40 40"><rect x="6" y="8" width="28" height="26" rx="4" fill="#8E88A0"/><path d="M12 8v26M20 8v26M28 8v26" stroke="#3B3346" stroke-width="3"/></svg>`,
  free:`<svg viewBox="0 0 40 40"><path d="M10 14h18v8a9 9 0 0 1-18 0z" fill="#fff" stroke="#C78A10" stroke-width="2.4"/><path d="M28 16h3a4 4 0 0 1 0 8h-3" stroke="#C78A10" stroke-width="2.4" fill="none"/><path d="M15 6q2 3 0 6M21 6q2 3 0 6" stroke="#C9C3D4" stroke-width="2" fill="none"/></svg>`,
  gojail:`<svg viewBox="0 0 40 40"><rect x="8" y="10" width="24" height="20" rx="3" fill="#3E5FD6"/><circle cx="20" cy="20" r="5" fill="#FFD25E"/><path d="M12 30h16" stroke="#3B3346" stroke-width="3"/></svg>`,
  air:`<svg viewBox="0 0 40 40"><path d="M20 4c2 0 3 2 3 5v8l12 7v4l-12-3v7l4 3v3l-7-2-7 2v-3l4-3v-7L5 28v-4l12-7V9c0-3 1-5 3-5z" fill="#5C6B9E"/></svg>`,
  util:`<svg viewBox="0 0 40 40"><path d="M22 4L10 22h9l-2 14 13-19h-9z" fill="#F2CC2E" stroke="#C78A10" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  util2:`<svg viewBox="0 0 40 40"><path d="M20 5c6 9 11 15 11 21a11 11 0 0 1-22 0c0-6 5-12 11-21z" fill="#7EC8F0" stroke="#3E7CC9" stroke-width="2"/></svg>`,
  chance:`<svg viewBox="0 0 40 40"><rect x="8" y="5" width="24" height="30" rx="5" fill="#B48BF0"/><text x="20" y="28" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">?</text></svg>`,
  chest:`<svg viewBox="0 0 40 40"><rect x="6" y="16" width="28" height="18" rx="3" fill="#C98A5A"/><path d="M6 18a14 10 0 0 1 28 0z" fill="#E0A870"/><rect x="17" y="18" width="6" height="8" rx="1.6" fill="#FFD25E"/></svg>`,
  tax:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="13" fill="#FFD25E" stroke="#C78A10" stroke-width="2.4"/><text x="20" y="26" text-anchor="middle" font-size="16" font-weight="900" fill="#9A6A10">฿</text></svg>`,
};
const msHouse = (lv, col) => lv >= 4 ? `<svg viewBox="0 0 20 22" class="ms-bd lm"><path d="M10 1l3 6h-2v6h3v8H6v-8h3V7H7z" fill="${col}" stroke="#fff" stroke-width="1.2"/><circle cx="10" cy="3" r="1.6" fill="#FFE36E"/></svg>`
  : lv === 3 ? `<svg viewBox="0 0 22 20" class="ms-bd"><rect x="3" y="4" width="16" height="15" rx="1.5" fill="${col}" stroke="#fff" stroke-width="1.2"/><path d="M6 8h3M13 8h3M6 12h3M13 12h3" stroke="#fff" stroke-width="1.6"/></svg>`
  : Array.from({length:lv}, () => `<svg viewBox="0 0 16 16" class="ms-bd sm"><path d="M2 8l6-6 6 6v7H2z" fill="${col}" stroke="#fff" stroke-width="1.2"/></svg>`).join('');
function msToken(w){ return msTokenOf(w); }
function msTile(i, st){
  const T = MS_T[i], o = st.own[i], [r, c] = msRC(i), sd = msSide(i), prop = T.t === 'city' || T.t === 'air' || T.t === 'util';
  const ic = prop ? '' : MS_IC[T.t];
  const own = o ? MS_PC[o.o] : null;
  const full = o && T.t === 'city' && MS_T.every((x, j) => x.g !== T.g || (st.own[j] && st.own[j].o === o.o));
  const here = st.winner == null && st.p[st.turn] && !st.p[st.turn].out && st.p[st.turn].pos === i;
  return `<div class="ms-tile s-${sd} t-${T.t}${o ? ' owned' : ''}${full ? ' set' : ''}${here ? ' here' : ''}" data-ti="${i}" style="grid-row:${r + 1};grid-column:${c + 1};${own ? `--oc:${own.b};--od:${own.d};` : ''}${T.g != null ? `--gc:${MS_GRP[T.g].c};` : ''}${here ? `--hc:${MS_PC[st.turn].d};` : ''}">
    ${T.t === 'city' ? '<i class="ms-band"></i>' : ''}${T.fl ? msFlag(T.fl).replace('class="ms-fl"', 'class="ms-fl cn"') : ''}${ic ? `<span class="ms-ic">${ic}</span>` : ''}<span class="ms-tx"><b>${T.s || T.n}</b>${T.p && T.t !== 'tax' ? `<small>${o ? (full ? 'ครบชุด x2' : o.lv ? MS_LV[o.lv] : 'เจ้าของ') : msFmt(T.p)}</small>` : ''}</span>
    ${o && T.t === 'city' && o.lv ? `<span class="ms-bds">${msHouse(o.lv, own.d)}</span>` : ''}${o ? '<em class="ms-flag"></em>' : ''}</div>`;
}
const DICE_P = {1:[[50, 50]], 2:[[28, 28], [72, 72]], 3:[[25, 25], [50, 50], [75, 75]], 4:[[28, 28], [72, 28], [28, 72], [72, 72]], 5:[[26, 26], [74, 26], [50, 50], [26, 74], [74, 74]], 6:[[28, 24], [72, 24], [28, 50], [72, 50], [28, 76], [72, 76]]};
const msDie = v => `<svg viewBox="0 0 100 100" class="ms-die"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#E6D3DC" stroke-width="4"/>${(DICE_P[v] || []).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${v === 1 ? '#E5484D' : '#3B2340'}"/>`).join('')}</svg>`;
function msCanAct(){ if (!S || S.st.winner != null) return false; return S.mode === 'online' ? S.st.turn === S.me : S.st.turn === 0; }
let msView3d = (() => { try { return localStorage.getItem('dutyMs2d') !== '1'; } catch(e) { return true; } })();
function msView(){
  const st_ = S.st; if (S.msShown && st_.seq < S.msShown.seq && gRoot) { const W0 = gRoot.querySelector('.ms-wrap'); if (W0) W0.remove(); const E0 = gRoot.querySelector('.gm-end'); if (E0) E0.remove(); S.msShown = null; }
  let body = gRoot && gRoot.querySelector('.ms-wrap') ? gRoot.querySelector('.gm-body') : null;
  if (!body) {
    body = gShell(GAMES.ms.t, S.mode === 'online' ? 'ห้อง ' + S.room : 'เล่นกับบอท', () => { if (S && S.mode === 'online' && S.st && S.st.winner == null && !confirm('ออกจากเกมตอนนี้เลยไหม')) return; if (S && S.mode === 'online') leaveRoom(); else menu('ms'); });
    gRoot.classList.add('ms-fs');
    body.innerHTML = `<div class="ms-wrap">
      <div class="ms-bar"><button type="button" class="ms-ib ms-back" data-back aria-label="กลับ"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        <div class="ms-rd"><b id="msRd"></b>${S.mode === 'online' ? `<small>ห้อง ${gEsc(S.room || '')}</small>` : ''}</div>
        <div class="ms-bbtn"><button type="button" class="ms-ib ms-vw" id="msVw">${msView3d ? '2D' : '3D'}</button>${S.mode !== 'local' ? '<button type="button" class="ms-ib" data-say aria-label="แซว"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="currentColor"/></svg></button>' : ''}<button type="button" class="ms-ib" data-sty aria-label="แต่งเกม"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2 0-1.3-1-1.6-1-2.6 0-1 .8-1.4 2-1.4h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" fill="currentColor"/><circle cx="7.5" cy="11" r="1.5" fill="#fff"/><circle cx="10.5" cy="7" r="1.5" fill="#fff"/><circle cx="15" cy="7.5" r="1.5" fill="#fff"/></svg></button><button type="button" class="ms-ib" data-more aria-label="เมนู"><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2.2" fill="currentColor"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="19" cy="12" r="2.2" fill="currentColor"/></svg></button></div></div>
      <div class="ms-prow" id="msPT"></div>
      <div class="ms-stage${msView3d ? ' d3' : ''}" id="msStage"><div class="ms-cam" id="msCam"><div class="ms-board" id="msB"><div class="ms-mid">${MS_MAP}${MS_SKY}<div class="ms-logo"><b>เศรษฐี</b><span>รอบโลก</span></div></div></div><div class="ms-tks" id="msTk"></div></div>
        <div class="ms-ovl"><div class="ms-dice" id="msDice"></div><div class="ms-bub" id="msBub"></div></div><div class="ms-fx" id="msFx"></div></div>
      <div class="ms-prow" id="msPB"></div>
      <div class="ms-act" id="msAct"></div></div>`;
    body.querySelector('[data-back]').onclick = () => gRoot.querySelector('.gm-x').click();
    body.querySelector('#msVw').onclick = e => { msView3d = !msView3d; try { localStorage.setItem('dutyMs2d', msView3d ? '0' : '1'); } catch(x){} msCam(null); body.querySelector('#msStage').classList.toggle('d3', msView3d); msRelayout(900); e.currentTarget.textContent = msView3d ? '2D' : '3D'; gSfx('tap'); };
    const sb = body.querySelector('[data-say]'); if (sb) sb.onclick = sayMenu;
    body.querySelector('[data-more]').onclick = msMore;
    body.querySelector('[data-sty]').onclick = msStyleSheet;
    msApplyTheme(); S.msCash = st_.p.map(p => p.cash);
    S.msShown = {pos:st_.p.map(p => p.pos), seq:-1};
    try { const ro = new ResizeObserver(() => msRelayout(0)); ro.observe(body.querySelector('#msStage')); ro.observe(body.querySelector('#msB')); } catch(e){}
    setTimeout(() => msRelayout(700), 30);
  }
  const B = body.querySelector('#msB');
  /* ช่องกระดาน วาดใหม่ทุกครั้ง (เบา) */
  B.querySelectorAll('.ms-tile').forEach(e => e.remove());
  B.insertAdjacentHTML('afterbegin', MS_T.map((_, i) => msTile(i, st_)).join(''));
  B.querySelectorAll('.ms-tile[data-ti]').forEach(e => e.onclick = () => msTileTap(+e.dataset.ti));
  msLms(B, st_); msMarkPick();
  /* ตัวเดิน */
  const TK = body.querySelector('#msTk');
  st_.p.forEach((p, w) => { let el = TK.querySelector(`[data-w="${w}"]`);
    if (!el) { el = document.createElement('div'); el.className = 'ms-tk'; el.dataset.w = w; el.dataset.k = msTokKind(w); el.innerHTML = `<div class="ms-tki">${msToken(w)}</div>`; TK.appendChild(el); msPlace(el, S.msShown.pos[w], w); }
    if (el.dataset.k !== msTokKind(w)) { el.dataset.k = msTokKind(w); el.querySelector('.ms-tki').innerHTML = msToken(w); }
    el.classList.toggle('out', p.out); el.classList.toggle('turn', st_.turn === w && st_.winner == null); });
  /* ผู้เล่น */
  const chip = w => { if (w >= st_.n) return '<span class="ms-pl ghost"></span>'; const p = st_.p[w], n = Object.values(st_.own).filter(o => o.o === w).length;
    return `<button type="button" class="ms-pl${st_.turn === w && st_.winner == null ? ' on' : ''}${p.out ? ' out' : ''}" data-pw="${w}" data-seat="${w}" style="--pc:${MS_PC[w].b};--pd:${MS_PC[w].d}"><span class="ms-av">${msToken(w)}</span><span class="ms-pn"><b>${gEsc(S.names[w] || 'ผู้เล่น ' + (w + 1))}</b><em data-cash="${w}">${p.out ? 'ล้มละลาย' : msFmt(msShowCash(st_, w))}</em><small>${n} ที่${p.jail ? ' ติดด่าน' : ''}${p.free ? ' บัตรผ่าน ' + p.free : ''}</small></span></button>`; };
  const tall = msTall(body); if (tall) { body.querySelector('#msPT').innerHTML = [0, 1, 2, 3].filter(w => w < st_.n).map(chip).join(''); body.querySelector('#msPB').innerHTML = ''; }
  else { body.querySelector('#msPT').innerHTML = chip(1) + chip(2); body.querySelector('#msPB').innerHTML = chip(0) + chip(3); }
  body.querySelectorAll('.ms-prow [data-pw]').forEach(b => b.onclick = () => msAssets(+b.dataset.pw)); try { msRankTags(body, st_); } catch(e){}
  { const [tk, tn] = msTod(Math.min(st_.round, st_.max)), Stg = body.querySelector('#msStage');
    body.querySelector('#msRd').innerHTML = `<i class="ms-todic" title="${tn}">${MS_TODIC[tk]}</i>รอบ ${Math.min(st_.round, st_.max)}${st_.max >= 9999 ? '' : '/' + st_.max}`;
    { const E = msEvOf(st_), rd = body.querySelector('.ms-rd'); let ep = rd.querySelector('.ms-evp'); if (E && MS_EVSHORT[E.k]) { if (!ep) { ep = document.createElement('small'); ep.className = 'ms-evp'; rd.appendChild(ep); } ep.textContent = 'ข่าว: ' + MS_EVSHORT[E.k]; } else if (ep) ep.remove(); }
    ['day', 'eve', 'night'].forEach(x => Stg.classList.toggle('tod-' + x, x === tk)); }
  gRoot.querySelectorAll('.ms-buy').forEach(x => x.remove());
  if (S.mode === 'online') msOnlineWatch();
  /* แอนิเมชัน: ลูกเต๋า เดิน แล้วค่อยโชว์ผล */
  const newSeq = S.msShown.seq !== st_.seq; S.msShown.seq = st_.seq;
  let delay = 0;
  if (newSeq && st_.mv && st_.mv.path && st_.mv.path.length) {
    const w = st_.mv.w, el = TK.querySelector(`[data-w="${w}"]`), path = st_.mv.path;
    if (!st_.mv.jump && st_.dice[0]) { msRollAnim(body, st_.dice); delay = 980; }
    if (st_.mv.fly) { setTimeout(() => { el.classList.add('flying'); gSfx('pop'); msPlace(el, path[path.length - 1], w); if (path.includes(0)) msFloat(body, w, '+' + msFmt(MS_GO), 'g'); setTimeout(() => el.classList.remove('flying'), 1100); }, delay); delay += 1200; }
    else if (st_.mv.jump) { setTimeout(() => { el.classList.add('jump'); msPlace(el, path[path.length - 1], w); setTimeout(() => el.classList.remove('jump'), 600); }, delay); delay += 650; }
    else { const cam = msCamOn() && path.length > 1, from = S.msShown.pos[w], step = cam ? 210 : 170;
      if (cam) { setTimeout(() => msCam(from, MS_ZOOM), Math.max(0, delay - 250)); delay += 250; }
      path.forEach((q, k) => setTimeout(() => { msPlace(el, q, w); if (cam) msCam(q, MS_ZOOM); el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); gSfx('tap'); if (q === 0 && k < path.length) msFloat(body, w, '+' + msFmt(MS_GO), 'g'); }, delay + k * step));
      delay += path.length * step + 120;
      if (cam) { setTimeout(() => msCam(null), delay + 380); delay += 380; } }
    S.msShown.pos[w] = path[path.length - 1];
  } else if (newSeq && st_.dice[0] && !st_.mv) { msRollAnim(body, st_.dice); delay = 950; }
  st_.p.forEach((p, w) => { if (!(newSeq && st_.mv && st_.mv.w === w)) { const el = TK.querySelector(`[data-w="${w}"]`); if (el && S.msShown.pos[w] !== p.pos) { S.msShown.pos[w] = p.pos; msPlace(el, p.pos, w); } } });
  TK.querySelectorAll('.ms-tk').forEach(el => { const w = +el.dataset.w; const same = st_.p.map((p, j) => j).filter(j => S.msShown.pos[j] === S.msShown.pos[w] && !st_.p[j].out); el.style.setProperty('--k', same.indexOf(w)); el.style.setProperty('--nk', same.length); });
  if (newSeq && st_.wheel) { const wh = st_.wheel; setTimeout(() => { if (S && S.st === st_) msWheelPop(wh); }, delay); delay += 3500; }
  S.msDelay = delay;
  const bub = body.querySelector('#msBub');
  setTimeout(() => { if (!S || S.st !== st_) return;
    bub.innerHTML = st_.msg ? `<span>${gEsc(st_.msg)}</span>` : ''; bub.classList.remove('ms-bpop'); void bub.offsetWidth; bub.classList.add('ms-bpop');
    if (newSeq) {
      msMoneyFx(body, st_, st_.fx); msFunFx(body, st_); msEvFx(st_); try { msBanner(st_); } catch(e){} if (st_.fx && st_.fx.k === 'nuke') { msFlash(st_.fx.i, '#E5484D'); gSfx('no'); }
      if (st_.fx && st_.fx.k === 'sell') { msFlash(st_.fx.i, '#8E88A0'); gSfx('pop'); }
      if (st_.card) msCardPop(st_.card);
      if (st_.fx && st_.fx.k === 'rent') { msFloat(body, st_.fx.w, '-' + msFmt(st_.fx.v), 'r'); msFloat(body, st_.fx.to, '+' + msFmt(st_.fx.v), 'g'); gSfx('no'); msFlash(st_.p[st_.fx.w].pos, '#E5484D'); msBotSay(st_.fx); }
      if (st_.fx && st_.fx.k === 'buy') { gSfx('ok'); msFlash(st_.fx.i, MS_PC[st_.fx.w].b, true); msLmFx(st_.fx.i, 'rise'); }
      if (st_.fx && st_.fx.k === 'build') { gSfx('win'); msFlash(st_.fx.i, '#FFD25E', true); msLmFx(st_.fx.i, 'grow'); if (st_.fx.lv === 4) gToast(`${S.names[st_.fx.w] || ''} สร้างแลนด์มาร์ก ${MS_T[st_.fx.i].n} สำเร็จ!`); }
      if (st_.bk != null) { gSfx('no'); gToast(`${S.names[st_.bk] || 'ผู้เล่น'} ล้มละลายแล้ว!`); }
    }
    msActions(body); }, delay);
  if (st_.winner != null) setTimeout(endPop, delay + 900); else scheduleBot();
}
/* หาตำแหน่งช่องบนจอจริง (หลังเอียงกระดานแล้ว) เพื่อวางตัวเดินและแลนด์มาร์กแบบตั้งตรง ใช้ได้ทุกเบราว์เซอร์ */
function msPt(i, fy){ const C = gRoot && gRoot.querySelector('#msCam'), t = C && C.querySelector(`.ms-tile[data-ti="${i}"]`); if (!t) return null; const r = t.getBoundingClientRect(), q = C.getBoundingClientRect();
  let z = 1; try { const tf = getComputedStyle(C).transform; if (tf && tf !== 'none') z = new DOMMatrix(tf).a || 1; } catch(e){}
  return {x:(r.left - q.left + r.width / 2) / z, y:(r.top - q.top + r.height * fy) / z, w:r.width / z, row:msRC(i)[0]}; }
/* กล้องซูมตามตัวเดิน */
const MS_ZOOM = 1.75;
const msCamOn = () => { try { return localStorage.getItem('dutyMsCam') !== '0'; } catch(e) { return true; } };
function msCam(i, z){
  const C = gRoot && gRoot.querySelector('#msCam'); if (!C) return;
  if (i == null || !z || z <= 1) { C.style.transform = ''; C.classList.remove('zoom'); return; }
  const P = msPt(i, .45); if (!P) return; const W = C.offsetWidth, H = C.offsetHeight;
  /* ขอบกระดานจริงบนจอ (หลังเอียง) แปลงกลับเป็นพิกัดในกล้อง เพื่อไม่ให้เลื่อนเลยขอบกระดาน */
  const Bd = C.querySelector('.ms-board'), br = Bd.getBoundingClientRect(), cr = C.getBoundingClientRect(); let z0 = 1; try { const tf = getComputedStyle(C).transform; if (tf && tf !== 'none') z0 = new DOMMatrix(tf).a || 1; } catch(e){}
  const bx = (br.left - cr.left) / z0, by = (br.top - cr.top) / z0 - 30, bw = br.width / z0, bh = br.height / z0 + 30;
  const fit = (v, lo, hi) => lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v));
  const tx = fit(W / 2 - P.x * z, W - (bx + bw) * z, -bx * z), ty = fit(H * .55 - P.y * z, H - (by + bh) * z, -by * z);
  C.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; C.classList.add('zoom');
}
function msMore(){
  const st = S.st, b = document.createElement('div'); b.className = 'gm-end ms-pop';
  b.innerHTML = `<div class="gm-endc ms-more"><b>เมนูเกม</b><div class="ms-hist"><small>เกิดอะไรขึ้นล่าสุด</small>${st.log.map((t, k) => `<span class="${k ? '' : 'new'}">${gEsc(t)}</span>`).join('') || '<span>ยังไม่มี</span>'}</div>
    <label class="ms-sw"><input type="checkbox" data-cam ${msCamOn() ? 'checked' : ''}><span>กล้องซูมตามตัวเดิน</span></label>
    <button type="button" class="gm-btn" data-stat>สถิติและเหรียญรางวัล</button><button type="button" class="gm-btn" data-rank>อันดับประจำสัปดาห์</button><button type="button" class="gm-btn" data-help>วิธีเล่น</button>${S.mode !== 'online' && st.winner == null ? '<button type="button" class="gm-btn" data-new>เริ่มเกมใหม่</button>' : ''}<button type="button" class="gm-btn main" data-x>กลับไปเล่นต่อ</button></div>`;
  gRoot.appendChild(b); gSfx('tap');
  b.querySelector('[data-cam]').onchange = e => { try { localStorage.setItem('dutyMsCam', e.target.checked ? '1' : '0'); } catch(x){} };
  b.querySelector('[data-help]').onclick = () => { b.remove(); openHelp('ms'); };
  b.querySelector('[data-stat]').onclick = () => { b.remove(); msStatsSheet(); };
  b.querySelector('[data-rank]').onclick = () => { b.remove(); msRankSheet(); };
  const nb = b.querySelector('[data-new]'); if (nb) nb.onclick = () => { if (confirm('เริ่มเกมใหม่ไหม')) { b.remove(); S.st = newState('ms', S.names.length); S.msShown = null; gRoot.querySelector('.ms-wrap').remove(); play(); } };
  b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
}
function msPlace(el, i, w){ el.dataset.at = i; const P = msPt(i, .56); if (!P) return; el.style.left = P.x + 'px'; el.style.top = P.y + 'px'; el.style.width = P.w + 'px'; el.style.zIndex = P.row * 10 + 6; }
function msRelayout(ms){ const end = Date.now() + (ms || 0); const go = () => { if (!gRoot || !gRoot.querySelector('#msStage')) return;
    gRoot.querySelectorAll('.ms-tk').forEach(e => { if (e.dataset.at != null) msPlace(e, +e.dataset.at); }); msLmLayout();
    if (Date.now() < end) requestAnimationFrame(go); }; go(); }
let msRsz = null; window.addEventListener('resize', () => { clearTimeout(msRsz); msRsz = setTimeout(() => msRelayout(0), 120); });
function msFloat(body, w, t, c){ const e = body.querySelector(`[data-pw="${w}"]`); if (!e) return; const f = document.createElement('span'); f.className = 'ms-float ' + c; f.textContent = t; e.appendChild(f); setTimeout(() => f.remove(), 1400); }
function msFlash(i, col, big){ const t = gRoot && gRoot.querySelector(`[data-ti="${i}"]`); if (!t) return; t.style.setProperty('--fl', col); t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
  if (big) { const fx = gRoot.querySelector('#msFx'); for (let k = 0; k < 10; k++) { const p = document.createElement('i'); p.className = 'ms-coin'; const r = t.getBoundingClientRect(), f = fx.getBoundingClientRect(); p.style.left = (r.left - f.left + r.width / 2) + 'px'; p.style.top = (r.top - f.top + r.height / 2) + 'px'; p.style.setProperty('--a', (k * 36) + 'deg'); fx.appendChild(p); setTimeout(() => p.remove(), 900); } } }
function msCardPop(c){
  const b = document.createElement('div'); b.className = 'ms-cardpop ' + c.k, who = S.names[S.st.mv ? S.st.mv.w : S.st.turn] || '';
  b.innerHTML = `<div class="ms-cpc"><span>${MS_IC[c.k]}</span><small>${gEsc(who)} เปิด${c.k === 'chance' ? 'การ์ดโชค' : 'กล่องสมบัติ'}</small><b>${gEsc(c.d)}</b><em>แตะเพื่อปิด</em></div>`;
  gRoot.appendChild(b); gSfx('pop'); setTimeout(() => b.classList.add('bye'), 2200); setTimeout(() => b.remove(), 2600); b.onclick = () => b.remove();
}
function msDeed(i, st){
  const T = MS_T[i], o = st.own[i];
  const rows = T.t === 'city' ? MS_LV.map((l, k) => `<tr class="${o && o.lv === k ? 'cur' : ''}"><td>${l}</td><td>${msFmt(T.p * .14 * MS_MUL[k])}</td></tr>`).join('') + `<tr><td colspan="2" class="nt">มีครบทั้งกลุ่มสี${MS_GRP[T.g].n} ค่าเช่าที่ดินเปล่าคูณ 2 สร้างตึกขั้นละ ${msFmt(MS.upCost(i))}</td></tr>`
    : T.t === 'air' ? [1, 2, 3, 4].map(k => `<tr><td>มีสนามบิน ${k} แห่ง</td><td>${msFmt(400 * Math.pow(2, k - 1))}</td></tr>`).join('')
    : T.t === 'util' ? '<tr><td>มี 1 แห่ง</td><td>แต้มเต๋า × 40</td></tr><tr><td>มีครบ 2 แห่ง</td><td>แต้มเต๋า × 100</td></tr>' : '';
  return `<div class="ms-deed"><header style="--gc:${T.g != null ? MS_GRP[T.g].c : T.t === 'air' ? '#5C6B9E' : '#C78A10'}"><small>${T.t === 'city' ? 'เมืองกลุ่มสี' + MS_GRP[T.g].n : T.t === 'air' ? 'สนามบิน' : T.t === 'util' ? 'สาธารณูปโภค' : ''}</small><b>${T.fl ? msFlag(T.fl) : ''}${T.n}</b>${msLmSvg(i) ? `<span class="ms-dlm">${msLmSvg(i)}</span>` : ''}</header>
    ${rows ? `<table>${rows}</table>` : `<p>${T.t === 'chance' ? 'เปิดการ์ดโชค มีทั้งดีและร้าย' : T.t === 'chest' ? 'เปิดกล่องสมบัติ ส่วนใหญ่ได้เงิน' : T.t === 'tax' ? 'จ่ายภาษี ' + msFmt(T.p) : T.t === 'start' ? 'ผ่านช่องนี้รับเงิน ' + msFmt(MS_GO) : T.t === 'jail' ? 'ติดด่านต้องทอยได้เลขคู่ จ่ายค่าปรับ หรือใช้บัตรผ่าน' : T.t === 'gojail' ? 'ตกช่องนี้ต้องไปติดด่าน ตม.' : 'พักผ่อน ไม่มีอะไรเกิดขึ้น'}</p>`}
    ${o ? `<p class="ow">เจ้าของ: <b style="color:${MS_PC[o.o].d}">${gEsc(S.names[o.o] || '')}</b>${T.t === 'city' ? ' (' + MS_LV[o.lv] + ')' : ''}</p>` : T.p && T.t !== 'tax' ? `<p class="ow">ราคา ${msFmt(T.p)}</p>` : ''}</div>`;
}
function msTileInfo(i){ const b = document.createElement('div'); b.className = 'gm-end ms-pop'; b.innerHTML = `<div class="gm-endc">${msDeed(i, S.st)}<button type="button" class="gm-btn" data-x>ปิด</button></div>`; gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); }; }
function msAssets(w){
  const st = S.st, L = Object.entries(st.own).filter(([, o]) => o.o === w).map(([i, o]) => ({i:+i, o}));
  const b = document.createElement('div'); b.className = 'gm-end ms-pop';
  b.innerHTML = `<div class="gm-endc"><b>${gEsc(S.names[w] || '')}</b><p>เงินสด ${msFmt(st.p[w].cash)} ทรัพย์สินรวม ${msFmt(MS.worth(st, w))}</p><div class="ms-al">${L.length ? L.map(x => `<span style="--gc:${MS_T[x.i].g != null ? MS_GRP[MS_T[x.i].g].c : '#8E88A0'}"><b>${MS_T[x.i].n}</b><small>${MS_T[x.i].t === 'city' ? MS_LV[x.o.lv] : MS_T[x.i].t === 'air' ? 'สนามบิน' : 'สาธารณูปโภค'}</small></span>`).join('') : '<p>ยังไม่มีที่ดิน</p>'}</div><button type="button" class="gm-btn" data-x>ปิด</button></div>`;
  gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
}
function msActions(body){
  const st_ = S.st, A = body.querySelector('#msAct'), me = msCanAct(), w = st_.turn, P = st_.p[w];
  if (st_.winner != null) { A.innerHTML = ''; return; }
  if (S.mode === 'online' && st_.auto && st_.auto[S.me]) { A.innerHTML = ''; msAutoBar(A, st_); return; }
  if (!me) { A.innerHTML = `<p class="ms-wait">${st_.phase === 'debt' ? `${gEsc(S.names[w] || 'เพื่อน')} เงินไม่พอ กำลังขายที่ดินใช้หนี้` : st_.auto && st_.auto[w] ? `บอทกำลังเล่นแทน ${gEsc(S.names[w] || 'เพื่อน')}` : S.mode === 'online' ? `รอ ${gEsc(S.names[w] || 'เพื่อน')} เล่น` : `${gEsc(S.names[w] || 'บอท')} กำลังคิด...`}</p>`; msSubRow(A, st_, false); if (S.msPick) { msPickMode(null); msPickBanner(); } return; }
  if (st_.phase === 'roll') {
    const tour = P.tour && !P.jail;
    A.innerHTML = `<button type="button" class="ms-roll${tour ? ' alt' : ''}" data-roll>${msDie(5)}<b>${tour ? 'ไม่บิน ทอยลูกเต๋าแทน' : st_.again ? 'ทอยอีกครั้ง (เลขคู่)' : P.jail ? 'ทอยหาเลขคู่' : 'ทอยลูกเต๋า'}</b></button>${P.jail && P.cash >= MS_FINE ? `<button type="button" class="gm-btn" data-pay>จ่ายค่าปรับ ${msFmt(MS_FINE)}</button>` : ''}`;
    msSubRow(A, st_, true);
    if (st_.max >= 9999 && (S.mode !== 'online' || S.me === 0)) { const eb = document.createElement('button'); eb.type = 'button'; eb.className = 'gm-btn sm ms-endnow'; eb.textContent = 'จบเกม นับทรัพย์สิน'; eb.onclick = () => { if (confirm('จบเกมตอนนี้แล้วนับทรัพย์สินรวมใช่ไหม')) commit(MS.endNow(S.st)); }; A.appendChild(eb); }
    A.querySelector('[data-roll]').onclick = () => { msPickMode(null); msPickBanner(); const ns = MS.roll(S.st, w, S.names); if (ns) { const k = msPref('dutyMsTok', 'chibi'); if ((ns.tk || {})[w] !== k) ns.tk = Object.assign({}, ns.tk || {}, {[w]:k}); A.innerHTML = ''; commit(ns); } };
    const pb = A.querySelector('[data-pay]'); if (pb) pb.onclick = () => { const ns = MS.payJail(S.st, w, S.names); if (ns) commit(ns); };
    if (tour && S.msPick !== 'quake') msPickMode('tour'); else if (!tour && S.msPick === 'tour') msPickMode(null);
    msPickBanner();
  } else if (st_.phase === 'debt') {
    A.innerHTML = '<p class="ms-wait me">เงินไม่พอจ่าย เลือกขายที่ดินหรือรื้อตึกก่อนนะ</p>'; msPickMode(null); msPickBanner(); msDebtSheet(st_, w);
  } else if (st_.phase === 'buy' || st_.phase === 'build' || st_.phase === 'takeover') {
    A.innerHTML = `<p class="ms-wait me">เลือกเลยว่าจะ${st_.phase === 'build' ? 'สร้าง' : 'ซื้อ'}ไหม</p>`; msPickMode(null); msPickBanner();
    msBuyCard(st_, w);
  }
}
function msRentRows(i, hiLv){
  const T = MS_T[i];
  if (T.t === 'city') { const ic = ['ที่ดิน', 'บ้าน 1', 'บ้าน 2', 'โรงแรม', 'แลนด์มาร์ก'];
    return `<div class="ms-ladder">${MS_LV.map((l, k) => `<span class="${k === hiLv ? 'hi' : ''}"><i>${k ? msHouse(Math.min(k, 4), '#C94C84') : '<svg viewBox="0 0 16 16" class="ms-bd sm"><rect x="2" y="9" width="12" height="5" rx="1" fill="#B9825A"/></svg>'}</i><small>${ic[k]}</small><b>${msFmt(T.p * .14 * MS_MUL[k])}</b></span>`).join('')}</div>`; }
  if (T.t === 'air') return `<div class="ms-ladder">${[1, 2, 3, 4].map(k => `<span class="${k === 1 ? 'hi' : ''}"><small>มี ${k} แห่ง</small><b>${msFmt(400 * Math.pow(2, k - 1))}</b></span>`).join('')}</div>`;
  return '<div class="ms-ladder"><span class="hi"><small>มี 1 แห่ง</small><b>แต้มเต๋า x40</b></span><span><small>มีครบ 2 แห่ง</small><b>แต้มเต๋า x100</b></span></div>';
}
function msBuyCard(st, w){
  const {i, cost} = st.pend, T = MS_T[i], P = st.p[w], o = st.own[i], can = P.cash >= cost, build = st.phase === 'build', take = st.phase === 'takeover';
  const gc = T.g != null ? MS_GRP[T.g].c : T.t === 'air' ? '#7C8BC0' : '#E0A93A';
  const grp = T.t === 'city' ? MS_T.map((x, j) => x.g === T.g ? j : -1).filter(j => j >= 0) : [];
  const b = document.createElement('div'); b.className = 'ms-buy';
  b.innerHTML = `<div class="ms-bc" style="--gc:${gc}">
    <header><small>${take ? `ซื้อต่อจาก ${gEsc(S.names[st.pend.from] || '')} ได้ในราคา 2 เท่า` : build ? 'กลับมาที่เมืองของเรา' : T.t === 'city' ? 'เมืองกลุ่มสี' + MS_GRP[T.g].n : T.t === 'air' ? 'สนามบินนานาชาติ' : 'สาธารณูปโภค'}</small><b>${T.fl ? msFlag(T.fl) : ''}${T.n}</b></header>
    <div class="ms-bstage"><i class="ms-ray"></i><span class="ms-blm${build ? ' lv' + (o.lv + 1) : ''}">${msLmSvg(i)}</span><i class="ms-bpl"></i></div>
    ${build ? `<p class="ms-bup">${MS_LV[o.lv]} <svg viewBox="0 0 24 24"><path d="M5 12h12M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg> <b>${MS_LV[o.lv + 1]}</b></p>` : ''}
    <div class="ms-bprice"><small>${build ? 'ค่าสร้าง' : take ? 'ราคาซื้อต่อ' : 'ราคา'}</small><b>${msFmt(cost)}</b>${st.pend.sale ? `<i class="ms-sale">${build ? 'ลดครึ่งราคา' : 'ลด 30%'} จากข่าวโลก</i>` : ''}</div>
    <p class="ms-bsub">${take ? `เพิ่งจ่ายค่าเช่าไปแล้ว ซื้อต่อแล้วเมืองนี้${o.lv ? ' พร้อม' + MS_LV[o.lv] : ''}จะเป็นของเรา` : build ? `ค่าเช่าจาก ${msFmt(T.p * .14 * MS_MUL[o.lv])} ขึ้นเป็น <b>${msFmt(T.p * .14 * MS_MUL[o.lv + 1])}</b>` : 'ค่าเช่าที่เพื่อนต้องจ่ายเมื่อมาตก'}</p>
    ${msRentRows(i, build ? o.lv + 1 : take ? o.lv : T.t === 'city' ? 0 : -1)}
    ${grp.length ? `<div class="ms-grp"><small>กลุ่มเดียวกัน ซื้อครบได้ค่าเช่าคูณ 2</small>${grp.map(j => { const oo = st.own[j]; return `<span class="${j === i ? 'me' : ''}" style="${oo ? `--oc:${MS_PC[oo.o].b};--od:${MS_PC[oo.o].d}` : ''}">${MS_T[j].fl ? msFlag(MS_T[j].fl) : ''}${MS_T[j].n}<em>${j === i ? 'เมืองนี้' : oo ? gEsc(S.names[oo.o] || '') : 'ว่าง'}</em></span>`; }).join('')}</div>` : ''}
    <p class="ms-bleft">${can ? `เหลือเงินหลัง${build ? 'สร้าง' : 'ซื้อ'} <b>${msFmt(P.cash - cost)}</b>` : `<b class="no">เงินไม่พอ</b> มีอยู่ ${msFmt(P.cash)}`}</p>
    <div class="ms-bbt"><button type="button" class="gm-btn" data-n>${build ? 'ข้ามไปก่อน' : take ? 'ไม่ซื้อต่อ' : 'ไม่ซื้อ'}</button><button type="button" class="gm-btn main" data-y ${can ? '' : 'disabled'}>${build ? 'สร้างเลย' : take ? 'ซื้อต่อเลย' : 'ซื้อเลย'}</button></div></div>`;
  gRoot.appendChild(b); gSfx('pop');
  const go = y => { const ns = MS.decide(S.st, w, y, S.names); if (ns) { b.classList.add('bye'); commit(ns); } };
  b.querySelector('[data-y]').onclick = () => go(true);
  b.querySelector('[data-n]').onclick = () => go(false);
}
const MS_FL = {
  VN:'<rect width="30" height="20" fill="#DA251D"/><path d="M15 4l1.8 5.3h5.5l-4.5 3.3 1.7 5.3-4.5-3.3-4.5 3.3 1.7-5.3-4.5-3.3h5.5z" fill="#FF0"/>',
  PH:'<rect width="30" height="10" fill="#0038A8"/><rect y="10" width="30" height="10" fill="#CE1126"/><path d="M0 0l14 10L0 20z" fill="#fff"/><circle cx="5" cy="10" r="2.2" fill="#FCD116"/>',
  TH:'<rect width="30" height="20" fill="#A51931"/><rect y="3.3" width="30" height="13.4" fill="#F4F5F8"/><rect y="6.7" width="30" height="6.6" fill="#2D2A4A"/>',
  SG:'<rect width="30" height="10" fill="#EF3340"/><rect y="10" width="30" height="10" fill="#fff"/><circle cx="7" cy="5" r="3.2" fill="#fff"/><circle cx="8.3" cy="5" r="3" fill="#EF3340"/>',
  TW:'<rect width="30" height="20" fill="#FE0000"/><rect width="15" height="10" fill="#000095"/><circle cx="7.5" cy="5" r="2.6" fill="#fff"/>',
  KR:'<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#003478"/><path d="M10 10a5 5 0 0 1 10 0a2.5 2.5 0 0 1-5 0a2.5 2.5 0 0 0-5 0z" fill="#C60C30"/><path d="M4 4l3 2M23 14l3 2M4 16l3-2M23 6l3-2" stroke="#000" stroke-width="1.4"/>',
  HK:'<rect width="30" height="20" fill="#DE2910"/><g fill="#fff">' + [0, 72, 144, 216, 288].map(a => `<ellipse cx="15" cy="6.8" rx="1.6" ry="3.2" transform="rotate(${a} 15 10)"/>`).join('') + '</g>',
  JP:'<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>',
  AE:'<rect width="30" height="20" fill="#000"/><rect width="30" height="13.3" fill="#fff"/><rect width="30" height="6.7" fill="#00732F"/><rect width="8" height="20" fill="#FF0000"/>',
  TR:'<rect width="30" height="20" fill="#E30A17"/><circle cx="12" cy="10" r="5" fill="#fff"/><circle cx="13.3" cy="10" r="4" fill="#E30A17"/><circle cx="18.5" cy="10" r="1.6" fill="#fff"/>',
  IT:'<rect width="10" height="20" fill="#009246"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#CE2B37"/>',
  CZ:'<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#D7141A"/><path d="M0 0l15 10L0 20z" fill="#11457E"/>',
  FR:'<rect width="10" height="20" fill="#002395"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ED2939"/>',
  GB:'<rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="3.4"/>',
  US:'<rect width="30" height="20" fill="#fff"/>' + [0, 2, 4, 6, 8, 10, 12].map(k => `<rect y="${k * 1.54}" width="30" height="1.54" fill="#B22234"/>`).join('') + '<rect width="13" height="10.8" fill="#3C3B6E"/>',
  AU:'<rect width="30" height="20" fill="#012169"/><path d="M0 0l12 8M12 0L0 8" stroke="#fff" stroke-width="2"/><path d="M6 0v8M0 4h12" stroke="#fff" stroke-width="2.6"/><path d="M6 0v8M0 4h12" stroke="#C8102E" stroke-width="1.4"/><g fill="#fff"><circle cx="6" cy="15" r="2"/><circle cx="23" cy="5" r="1"/><circle cx="20" cy="10" r="1"/><circle cx="26" cy="9" r="1"/><circle cx="23" cy="16" r="1.2"/></g>',
};
const msFlag = c => `<svg viewBox="0 0 30 20" class="ms-fl"><defs><clipPath id="msfc"><rect width="30" height="20" rx="3"/></clipPath></defs><g clip-path="url(#msfc)">${MS_FL[c] || ''}</g><rect width="30" height="20" rx="3" fill="none" stroke="#0002"/></svg>`;
function msIcon(){
  return `<svg viewBox="0 0 120 90" class="ms-icon"><defs><linearGradient id="msig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ED8FF"/><stop offset="1" stop-color="#5FB0F0"/></linearGradient></defs>
    <path d="M60 12l50 26-50 26-50-26z" fill="#FFF3D6" stroke="#E7B95A" stroke-width="2.4"/><path d="M10 38v8l50 26 50-26v-8L60 64z" fill="#E7B95A"/>
    <path d="M60 22l31 16-31 16-31-16z" fill="url(#msig)"/><circle cx="60" cy="38" r="9" fill="#8FE0B0" opacity=".8"/>
    <g transform="translate(34 22)"><rect x="-5" y="-14" width="10" height="16" rx="2" fill="#E86FB0"/><path d="M-6-14l6-6 6 6z" fill="#C94C84"/></g>
    <g transform="translate(86 24)"><rect x="-4" y="-22" width="8" height="24" rx="2" fill="#3E5FD6"/><circle cy="-24" r="2.4" fill="#FFD25E"/></g>
    <g transform="translate(74 54) rotate(-12)"><rect x="-9" y="-9" width="18" height="18" rx="4" fill="#fff" stroke="#E6D3DC" stroke-width="1.6"/><circle r="2.2" fill="#E5484D"/></g>
    <g transform="translate(44 56) rotate(10)"><rect x="-8" y="-8" width="16" height="16" rx="4" fill="#fff" stroke="#E6D3DC" stroke-width="1.6"/><circle cx="-3.5" cy="-3.5" r="1.8" fill="#3B2340"/><circle cx="3.5" cy="3.5" r="1.8" fill="#3B2340"/></g></svg>`;
}
function msRank(){
  const st = S.st, L = st.p.map((p, w) => ({w, v:p.out ? -1 : MS.worth(st, w)})).sort((a, b) => b.v - a.v);
  return `<ol class="ms-rank">${L.map((x, k) => `<li class="${k ? '' : 'ms-top'}" style="--pc:${MS_PC[x.w].b}"><span>${k + 1}</span><b>${gEsc(S.names[x.w] || '')}</b><em>${x.v < 0 ? 'ล้มละลาย' : msFmt(x.v)}</em></li>`).join('')}</ol>`;
}

function msBotSay(fx){
  if (!S || S.mode !== 'bot' || Math.random() > .5) return; const pick = a => a[Math.floor(Math.random() * a.length)];
  if (fx.w !== 0) setTimeout(() => showSay(fx.w, pick(['แพงจัง!', 'ฮือ เงินหมดแล้ว', 'ขอลดหน่อยได้ไหม', 'จำไว้นะ!'])), 700);
  else if (fx.to !== 0) setTimeout(() => showSay(fx.to, pick(['ขอบคุณที่มาพักนะ', 'มาบ่อยๆ นะ', 'รวยแล้วเรา', 'ค่าห้องรวมอาหารเช้าจ้า'])), 700);
}
/* ---------- เศรษฐีรอบโลก: แลนด์มาร์กตั้งนูนบนกระดาน ---------- */
/* วาดในกรอบ 60x80 ฐานอยู่ที่ y=78 ด้านขวาของตึกเข้มกว่าเพื่อให้ดูมีมิติ */
const MS_LM = {
  1:/* ฮานอย เจดีย์เสาเดียว */`<ellipse cx="30" cy="76" rx="24" ry="4" fill="#7EC8F0"/><rect x="27" y="48" width="6" height="28" fill="#B8A890"/><rect x="31" y="48" width="2" height="28" fill="#9A8A72"/>
    <rect x="16" y="44" width="28" height="5" rx="1" fill="#C9B08A"/><rect x="19" y="30" width="22" height="14" fill="#F5E6C8"/><rect x="35" y="30" width="6" height="14" fill="#E0CCA6"/><rect x="26" y="34" width="8" height="10" rx="1" fill="#A0522D"/>
    <path d="M10 31q20-4 40 0l-6-9H16z" fill="#B5442E"/><path d="M14 22q16-6 32 0l-5-7H19z" fill="#C9553A"/><circle cx="30" cy="13" r="2.4" fill="#F2C14E"/>`,
  3:/* มะนิลา โบสถ์ */`<rect x="10" y="40" width="40" height="38" fill="#EFD9B0"/><rect x="40" y="40" width="10" height="38" fill="#D9BF92"/><path d="M8 41l22-12 22 12z" fill="#C98A5A"/>
    <path d="M18 30a12 12 0 0 1 24 0z" fill="#4FA383"/><path d="M30 18v-8M27 13h6" stroke="#E7B95A" stroke-width="2"/><path d="M24 78V60a6 6 0 0 1 12 0v18z" fill="#7A4A2A"/><circle cx="30" cy="50" r="4" fill="#9ED8FF" stroke="#C98A5A" stroke-width="1.4"/>
    <rect x="14" y="56" width="5" height="9" rx="2.5" fill="#7A4A2A"/><rect x="41" y="56" width="5" height="9" rx="2.5" fill="#5E3820"/>`,
  5:/* กรุงเทพ วัดอรุณ */`<path d="M12 78h36l-3-8H15z" fill="#E8E0D0"/><path d="M15 70h30l-3-10H18z" fill="#F4EEE2"/><path d="M18 60h24l-3-12H21z" fill="#fff"/><path d="M21 48h18l-2.5-14h-13z" fill="#F4EEE2"/>
    <path d="M23.5 34h13L33 14h-6z" fill="#fff"/><path d="M27 14h6l-3-11z" fill="#E7B95A"/><path d="M36 34h.5L33 14h-1.4z M39 48h-2.5L36.5 34h-1z M42 60h-3l-1-12h-1z M45 70h-3l-1-10h-1z" fill="#D8CFC0"/>
    <g fill="#F48BB4"><circle cx="24" cy="66" r="1.4"/><circle cx="30" cy="66" r="1.4"/><circle cx="36" cy="66" r="1.4"/></g><g fill="#7EC8F0"><circle cx="26" cy="55" r="1.3"/><circle cx="34" cy="55" r="1.3"/></g><g fill="#F2C14E"><circle cx="30" cy="42" r="1.4"/><circle cx="30" cy="26" r="1.2"/></g>`,
  7:/* สิงคโปร์ มารีนาเบย์แซนด์ */`<rect x="10" y="28" width="9" height="50" fill="#D7E4EE"/><rect x="25.5" y="28" width="9" height="50" fill="#D7E4EE"/><rect x="41" y="28" width="9" height="50" fill="#D7E4EE"/>
    <rect x="16" y="28" width="3" height="50" fill="#AFC3D3"/><rect x="31.5" y="28" width="3" height="50" fill="#AFC3D3"/><rect x="47" y="28" width="3" height="50" fill="#AFC3D3"/>
    <path d="M4 26h52q-2 5-8 5H10q-5 0-6-5z" fill="#5C6B9E"/><path d="M8 26q22-6 44 0" stroke="#3E7CC9" stroke-width="2" fill="none"/>
    <g stroke="#9ED8FF" stroke-width="1"><path d="M12 36v38M28 36v38M43 36v38"/></g>`,
  9:/* ไทเป 101 */`<rect x="27" y="4" width="2" height="10" fill="#9BB3A8"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<path d="M${20 + k * .3} ${14 + k * 8}h${20 - k * .6}l3 8H${17 + k * .3}z" fill="#6FB39A"/><path d="M${37} ${14 + k * 8}l3 8h3l-3-8z" fill="#4D917A"/>`).join('')}
    <rect x="18" y="70" width="24" height="8" fill="#4D917A"/><rect x="36" y="70" width="6" height="8" fill="#3A7360"/>`,
  11:/* โซล ทาวเวอร์ */`<path d="M2 78q28-26 56 0z" fill="#6BBF7A"/><path d="M30 78q20-14 28 0z" fill="#58A867"/><rect x="27.5" y="22" width="5" height="40" fill="#F4F1EA"/><rect x="30.5" y="22" width="2" height="40" fill="#D9D4C8"/>
    <rect x="22" y="18" width="16" height="7" rx="3.5" fill="#E5484D"/><rect x="24" y="25" width="12" height="4" rx="2" fill="#9ED8FF"/><path d="M29.2 4h1.6v14h-1.6z" fill="#BDB6A8"/><circle cx="30" cy="4" r="1.6" fill="#E5484D"/>`,
  13:/* ฮ่องกง ตึกแบงก์ออฟไชน่าและวิว */`<rect x="4" y="44" width="11" height="34" fill="#A7C6E3"/><rect x="45" y="38" width="11" height="40" fill="#A7C6E3"/><rect x="12" y="52" width="3" height="26" fill="#86A8C8"/><rect x="53" y="38" width="3" height="40" fill="#86A8C8"/>
    <path d="M20 78V22L30 6l10 16v56z" fill="#7FA4D9"/><path d="M30 6l10 16v56h-10z" fill="#5C82BB"/><path d="M20 30l20 12M20 42l20-12M20 52l20 12M20 64l20-12" stroke="#E9F2FF" stroke-width="1.2"/><path d="M30 6v-4" stroke="#C9D3E0" stroke-width="1.2"/>`,
  15:/* โตเกียวทาวเวอร์ */`<path d="M12 78L27 20h6l15 58h-7L32 40h-4l-9 38z" fill="#E8483C"/><path d="M33 20l15 58h-7L32 40z" fill="#C33228"/><rect x="21" y="50" width="18" height="5" fill="#fff"/><rect x="24" y="34" width="12" height="4" fill="#fff"/>
    <rect x="25.5" y="28" width="9" height="4" fill="#E8483C"/><path d="M29 20l1-16 1 16z" fill="#E8483C"/><rect x="28.6" y="10" width="2.8" height="3" fill="#fff"/><path d="M16 66h28" stroke="#fff" stroke-width="2.4"/>`,
  17:/* ดูไบ บุรจญ์เคาะลีฟะฮ์ */`<path d="M29.4 2h1.2l.8 14h-2.8z" fill="#C9D3E0"/><path d="M27 16h6l1 14h-8z" fill="#DCE5EF"/><path d="M25 30h10l1.5 16h-13z" fill="#DCE5EF"/><path d="M22 46h16l2 16H20z" fill="#DCE5EF"/><path d="M18 62h24l2 16H16z" fill="#DCE5EF"/>
    <path d="M30 16h3l1 14h-4zM30 30h5l1.5 16H30zM30 46h8l2 16H30zM30 62h12l2 16H30z" fill="#AFC0D3"/><path d="M30 18v58" stroke="#9ED8FF" stroke-width="1"/>`,
  19:/* อิสตันบูล สุเหร่าสีน้ำเงิน */`<rect x="6" y="14" width="3" height="64" fill="#EDE6DA"/><path d="M5 14l2.5-10 2.5 10z" fill="#5C82BB"/><rect x="51" y="14" width="3" height="64" fill="#D8CFC0"/><path d="M50 14l2.5-10 2.5 10z" fill="#5C82BB"/>
    <rect x="12" y="52" width="36" height="26" fill="#EDE6DA"/><rect x="38" y="52" width="10" height="26" fill="#D8CFC0"/><path d="M14 53a8 6 0 0 1 12 0zM34 53a8 6 0 0 1 12 0z" fill="#7FA4D9"/>
    <path d="M17 52a13 13 0 0 1 26 0z" fill="#6E93CC"/><path d="M30 39a13 13 0 0 1 13 13h-13z" fill="#5478B4"/><path d="M30 39v-6" stroke="#E7B95A" stroke-width="1.6"/><path d="M26 78V66a4 4 0 0 1 8 0v12z" fill="#7A6A55"/>`,
  21:/* โรม โคลอสเซียม */`<path d="M4 78V36q26-10 52 0v42z" fill="#E3B783"/><path d="M42 33q8 1 14 3v42H42z" fill="#C9975E"/><path d="M4 36q26-10 52 0v4q-26-10-52 0z" fill="#F0CB9A"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => `<rect x="${7.5 + c * 8}" y="${44 + r * 11}" width="4.5" height="7" rx="2.2" fill="#8A5E36"/>`).join('')).join('')}<path d="M4 52h52M4 63h52" stroke="#C9975E" stroke-width="1.2"/>`,
  23:/* ปราก โบสถ์ทีน */`<rect x="10" y="50" width="40" height="28" fill="#EADFC9"/><rect x="40" y="50" width="10" height="28" fill="#D6C7A8"/><path d="M8 51l22-12 22 12z" fill="#B5674A"/>
    <rect x="14" y="26" width="9" height="26" fill="#EADFC9"/><rect x="37" y="26" width="9" height="26" fill="#D6C7A8"/><path d="M12 27l6.5-21 6.5 21z" fill="#3B3346"/><path d="M35 27l6.5-21 6.5 21z" fill="#2A2433"/>
    <g fill="#F2C14E"><circle cx="18.5" cy="5" r="1.6"/><circle cx="41.5" cy="5" r="1.6"/><circle cx="14" cy="27" r="1"/><circle cx="23" cy="27" r="1"/><circle cx="37" cy="27" r="1"/><circle cx="46" cy="27" r="1"/></g><path d="M26 78V66a4 4 0 0 1 8 0v12z" fill="#6A4A3A"/>`,
  25:/* ปารีส หอไอเฟล */`<path d="M10 78q8-16 14-38h12q6 22 14 38h-8q-5-12-12-12t-12 12z" fill="#8E6E52"/><path d="M36 40q6 22 14 38h-8q-4-10-12-12V40z" fill="#735640"/><rect x="20" y="38" width="20" height="4" fill="#A88566"/>
    <path d="M24 38l4-24h4l4 24z" fill="#8E6E52"/><path d="M30 14h2l4 24h-6z" fill="#735640"/><rect x="25" y="24" width="10" height="3" fill="#A88566"/><path d="M29 14l1-12 1 12z" fill="#8E6E52"/>
    <path d="M22 54l16 12M38 54L22 66" stroke="#A88566" stroke-width=".8" opacity=".7"/>`,
  27:/* ลอนดอน บิ๊กเบน */`<rect x="21" y="26" width="18" height="52" fill="#D9B77C"/><rect x="33" y="26" width="6" height="52" fill="#BE9A5E"/><rect x="19" y="22" width="22" height="20" fill="#E3C38A"/><rect x="35" y="22" width="6" height="20" fill="#C9A56A"/>
    <circle cx="28" cy="32" r="7" fill="#FFF8E6" stroke="#5E4A2A" stroke-width="1.4"/><path d="M28 32v-4.5M28 32h3.5" stroke="#3B2340" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M19 22l11-16 11 16z" fill="#5C6B9E"/><path d="M30 6l11 16h-6z" fill="#46527C"/><path d="M30 6V1" stroke="#E7B95A" stroke-width="1.4"/>${[0, 1, 2, 3].map(k => `<rect x="${23.5 + k * 3.6}" y="48" width="1.6" height="24" fill="#A8854C"/>`).join('')}`,
  29:/* นิวยอร์ก เทพีเสรีภาพ */`<path d="M16 78l4-16h20l4 16z" fill="#B8AC96"/><path d="M34 62h6l4 16h-10z" fill="#9C907A"/><rect x="20" y="56" width="20" height="7" fill="#C9BDA6"/>
    <path d="M23 56l2-22q5-4 10 0l2 22z" fill="#6FC2A8"/><path d="M30 34q3 0 5 2l2 20h-7z" fill="#56A68D"/><circle cx="30" cy="28" r="5" fill="#7FD0B5"/><path d="M24 25l-3-5M27 23l-1-6M30 22.5V16M33 23l1-6M36 25l3-5" stroke="#7FD0B5" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M34 38l6-26" stroke="#6FC2A8" stroke-width="3.2" stroke-linecap="round"/><path d="M38 12q2-6 4 0z" fill="#F2B705"/><path d="M39.6 8q1-3 .2-5q2 2 1.2 5z" fill="#FF8A3D"/><rect x="24" y="40" width="5" height="7" rx="1" fill="#56A68D"/>`,
  31:/* ซิดนีย์ โอเปราเฮาส์ */`<path d="M0 78h60v-6H0z" fill="#7EC8F0"/><rect x="4" y="64" width="52" height="8" fill="#E8DCC6"/><rect x="44" y="64" width="12" height="8" fill="#D2C4AA"/>
    <path d="M8 64q2-22 18-30q-6 14-6 30z" fill="#FBFAF6"/><path d="M20 64q4-26 22-36q-7 18-7 36z" fill="#F4F1EA"/><path d="M34 64q4-20 20-28q-6 14-5 28z" fill="#E9E5DB"/>
    <path d="M12 64q2-14 10-22M25 64q3-18 12-28M38 64q3-14 12-22" stroke="#D9D3C5" stroke-width=".9" fill="none"/>`,
  air:`<rect x="34" y="20" width="9" height="58" fill="#DCE3EE"/><rect x="40" y="20" width="3" height="58" fill="#B7C2D2"/><path d="M30 12h17l-2 9H32z" fill="#5C6B9E"/><rect x="32" y="13" width="13" height="4" fill="#9ED8FF"/><path d="M38.5 12V5" stroke="#8E88A0" stroke-width="1.4"/><circle cx="38.5" cy="4" r="1.6" fill="#E5484D"/>
    <g transform="translate(16 46) rotate(-18)"><path d="M-14 0h26q4 0 4 2.5T12 5h-26q-2 0-2-2.5T-14 0z" fill="#fff" stroke="#9FB0C8" stroke-width=".9"/><path d="M-2 2.5l-6 11h4l9-11zM-2 2.5l-4-8h3l7 8z" fill="#E86FB0"/><path d="M-14 0l-3-6h3l4 6z" fill="#E86FB0"/></g>`,
  util1:`<rect x="8" y="44" width="30" height="34" fill="#E0D7C6"/><rect x="30" y="44" width="8" height="34" fill="#C7BCA6"/><path d="M38 78V54l8-6 8 6v24z" fill="#C7BCA6"/><rect x="12" y="20" width="7" height="26" fill="#B9AC96"/><rect x="24" y="26" width="6" height="20" fill="#B9AC96"/>
    <rect x="12" y="24" width="7" height="3" fill="#E5484D"/><rect x="24" y="30" width="6" height="3" fill="#E5484D"/><path d="M15.5 18q-4-6 2-10q5-3 3-8" stroke="#D9D4DF" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>
    <path d="M44 58l-4 8h4l-2 7 6-9h-4l2-6z" fill="#F2CC2E"/>`,
  util2:`<path d="M20 78l4-34h12l4 34" stroke="#8E9AAE" stroke-width="2.4" fill="none"/><path d="M22 62h16M23 52h14" stroke="#8E9AAE" stroke-width="1.6"/><rect x="12" y="20" width="36" height="24" rx="3" fill="#7EC8F0"/><rect x="38" y="20" width="10" height="24" rx="2" fill="#5FA9DC"/>
    <path d="M10 21q20-14 40 0z" fill="#3E7CC9"/><path d="M30 26c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z" fill="#fff"/>`,
};
const msLmSvg = i => { const k = MS_T[i].t === 'air' ? 'air' : MS_T[i].t === 'util' ? (i === 26 ? 'util2' : 'util1') : i; return MS_LM[k] ? `<svg viewBox="0 0 60 80" class="ms-lmsvg"><ellipse cx="30" cy="78" rx="22" ry="3" fill="#0002"/>${MS_LM[k]}</svg>` : ''; };
function msLms(B, st){
  const St = B.parentElement; let L = St.querySelector('.ms-lms');
  if (!L) {
    L = document.createElement('div'); L.className = 'ms-lms';
    L.innerHTML = MS_T.map((T, i) => (T.t === 'city' || T.t === 'air' || T.t === 'util') ? `<div class="ms-lm t-${T.t}" data-ti="${i}" style="--gc:${T.g != null ? MS_GRP[T.g].c : T.t === 'air' ? '#7C8BC0' : '#E0A93A'}"><div class="ms-lmi"><i class="ms-plinth"></i>${msLmSvg(i)}<i class="ms-spk"></i></div><span class="ms-lbl"><b>${T.s || T.n}</b><small></small></span></div>` : '').join('');
    St.insertBefore(L, St.querySelector('.ms-tks'));
    L.querySelectorAll('[data-ti]').forEach(e => e.onclick = () => msTileTap(+e.dataset.ti));
  }
  const want = (st.phase === 'buy' || st.phase === 'build') && st.pend ? st.pend.i : -1;
  L.querySelectorAll('.ms-lm').forEach(e => { const i = +e.dataset.ti, o = st.own[i];
    e.classList.toggle('owned', !!o); e.dataset.lv = o ? o.lv : '';
    if (o) { e.style.setProperty('--oc', MS_PC[o.o].b); e.style.setProperty('--od', MS_PC[o.o].d); }
    e.classList.toggle('want', i === want);
    const T = MS_T[i], full = o && T.t === 'city' && MS_T.every((x, j) => x.g !== T.g || (st.own[j] && st.own[j].o === o.o));
    e.querySelector('.ms-lbl small').textContent = o ? (full && !o.lv ? 'ครบชุด x2' : T.t === 'city' && o.lv ? MS_LV[o.lv] : (S.names[o.o] || 'มีเจ้าของ')) : msFmt(T.p);
    e.classList.toggle('set', !!full);
    const fe = st.fest && st.fest.i === i; e.classList.toggle('ms-fest', fe); if (fe) e.querySelector('.ms-lbl small').textContent = 'เทศกาล ค่าเช่า x2'; });
  msLmLayout();
}
function msLmLayout(){
  const St = gRoot && gRoot.querySelector('#msStage'); if (!St) return; const d3 = St.classList.contains('d3');
  St.querySelectorAll('.ms-lm').forEach(e => { const P = msPt(+e.dataset.ti, d3 ? .58 : .62); if (!P) return; const w = P.w * (d3 ? .86 : .62);
    e.style.left = P.x + 'px'; e.style.top = P.y + 'px'; e.style.width = w + 'px'; e.style.height = w * 1.3 + 'px'; e.style.zIndex = P.row * 10 + 3; });
}
function msLmFx(i, k){ const e = gRoot && gRoot.querySelector(`.ms-lm[data-ti="${i}"]`); if (!e) return; e.classList.remove('rise', 'grow'); void e.offsetWidth; e.classList.add(k); setTimeout(() => e.classList.remove(k), 1200); }
/* ฉากกลางกระดาน: ทะเล ทวีป เมฆ และเครื่องบินบินวน */
const MS_MAP = `<svg viewBox="0 0 200 200" class="ms-map" preserveAspectRatio="xMidYMid slice">
  <g class="ms-land" stroke-width="1.4" stroke-linejoin="round" opacity=".95">
    <path d="M20 46q10-14 30-12 14 2 18 12-2 12-14 16-6 10-4 22-8 6-14-2-2-12-12-16-10-8-4-20z"/>
    <path d="M52 92q10-4 16 4 4 12-2 24-4 12-10 18-6-2-6-14-4-14 2-32z"/>
    <path d="M92 40q14-8 26-2 4 8-4 12-8 2-10 10 12 2 16 14-2 22-14 30-8-4-10-16-8-10-6-20-6-12 2-28z"/>
    <path d="M124 36q22-10 44-2 12 8 6 20-10 2-14 12-10 4-16-2-8 6-16 2-8-12-4-30z"/>
    <path d="M150 116q14-4 22 4 4 10-8 14-14 0-16-8z"/>
  </g>
  <g fill="#fff" opacity=".85" class="ms-cloud"><ellipse cx="40" cy="150" rx="16" ry="6"/><ellipse cx="50" cy="146" rx="10" ry="7"/><ellipse cx="160" cy="70" rx="14" ry="5"/><ellipse cx="168" cy="66" rx="8" ry="6"/></g>
  <path id="msRoute" d="M30 100a70 56 0 1 0 140 0a70 56 0 1 0-140 0" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="3 5" opacity=".8"/>
  <g class="ms-plane"><path d="M-7 0h11q3 0 3 1.4T4 2.8H-7q-1.4 0-1.4-1.4T-7 0z" fill="#fff" stroke="#5C6B9E" stroke-width=".7"/><path d="M-1 1.4l-3 6h2.4l5-6zM-1 1.4l-2-4.4h2l4 4.4z" fill="#E86FB0"/>
    <animateMotion dur="16s" repeatCount="indefinite" rotate="auto"><mpath href="#msRoute"/></animateMotion></g>
</svg>`;
/* ---------- เศรษฐีรอบโลก: ลูกเต๋า 3D เหรียญบิน กลางวันกลางคืน ธีม และตัวเดิน ---------- */
const msPref = (k, d) => { try { return localStorage.getItem(k) || d; } catch(e) { return d; } };
const msSetPref = (k, v) => { try { localStorage.setItem(k, v); } catch(e){} };

/* 1) ลูกเต๋า 3D กลิ้งจริง */
const MS_FACE = {1:[0, 0], 6:[0, 180], 2:[0, -90], 5:[0, 90], 3:[-90, 0], 4:[90, 0]};
const msPips = v => (DICE_P[v] || []).map(([x, y]) => `<i style="left:${x}%;top:${y}%"${v === 1 ? ' class="r"' : ''}></i>`).join('');
const msCube = () => `<div class="ms-cw"><div class="ms-cube">${[[1, ''], [6, 'rotateY(180deg)'], [2, 'rotateY(90deg)'], [5, 'rotateY(-90deg)'], [3, 'rotateX(90deg)'], [4, 'rotateX(-90deg)']].map(([v, t]) => `<span class="ms-face" style="transform:${t} translateZ(var(--hz))">${msPips(v)}</span>`).join('')}</div><i class="ms-csh"></i></div>`;
function msRollAnim(body, d){
  const D = body.querySelector('#msDice'); D.classList.remove('roll'); D.innerHTML = msCube() + msCube(); void D.offsetWidth;
  D.querySelectorAll('.ms-cube').forEach((c, k) => { const [x, y] = MS_FACE[d[k]], sx = (k ? 3 : 2) * 360, sy = (k ? 2 : 3) * 360;
    c.style.transition = 'none'; c.style.transform = `rotateX(${(Math.random() * 180) | 0}deg) rotateY(${(Math.random() * 180) | 0}deg)`; void c.offsetWidth;
    c.style.transition = ''; c.style.transform = `rotateX(${x + sx}deg) rotateY(${y + sy}deg)`; });
  D.classList.add('roll'); gVib(20);
  [0, 140, 300, 520].forEach(t => setTimeout(() => gSfx('tap'), t));
  if (d[0] === d[1]) setTimeout(() => { D.insertAdjacentHTML('beforeend', '<b class="ms-dbl">เลขคู่!</b>'); msBurst(D); gSfx('ok'); }, 820);
}
function msBurst(D){ const f = document.createElement('span'); f.className = 'ms-burst';
  f.innerHTML = Array.from({length:14}, (_, k) => `<i style="--a:${k * 360 / 14}deg;--c:${['#F48BB4', '#FFD25E', '#7EC8F0', '#8FE0B0'][k % 4]}"></i>`).join(''); D.appendChild(f); setTimeout(() => f.remove(), 1100); }

/* 2) เหรียญบินจากคนจ่ายไปหาคนรับ และตัวเลขเงินวิ่ง */
function msCoinsFly(from, to, n){
  if (!gRoot || !from || !to) return; const R = gRoot.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const ax = a.left - R.left + a.width / 2, ay = a.top - R.top + a.height / 2, bx = b.left - R.left + b.width / 2, by = b.top - R.top + b.height / 2;
  for (let k = 0; k < n; k++) { const c = document.createElement('i'); c.className = 'ms-flycoin';
    c.style.left = ax + 'px'; c.style.top = ay + 'px'; c.style.setProperty('--dx', (bx - ax) + 'px'); c.style.setProperty('--dy', (by - ay) + 'px');
    c.style.setProperty('--arc', (-50 - Math.random() * 40) + 'px'); c.style.animationDelay = k * 70 + 'ms'; gRoot.appendChild(c);
    setTimeout(() => c.remove(), 1000 + k * 70); }
  setTimeout(() => gSfx('pop'), 700);
}
function msMoneyFx(body, st, fx){
  if (!S.msCash) S.msCash = st.p.map(p => p.cash);
  const old = S.msCash.slice(), chipOf = w => body.querySelector(`.ms-prow [data-pw="${w}"]`), mid = body.querySelector('.ms-logo');
  const d = st.p.map((p, w) => p.cash - (old[w] == null ? p.cash : old[w]));
  if (fx && fx.k === 'rent') msCoinsFly(chipOf(fx.w), chipOf(fx.to), Math.min(10, 4 + (fx.v / 500 | 0)));
  else if (fx && fx.k === 'take') msCoinsFly(chipOf(fx.w), chipOf(fx.from), 10);
  else d.forEach((v, w) => { if (Math.abs(v) < 100) return; v > 0 ? msCoinsFly(mid, chipOf(w), 5) : msCoinsFly(chipOf(w), mid, 5); });
  st.p.forEach((p, w) => { const e = body.querySelector(`[data-cash="${w}"]`); if (!e || p.out) return; const a = old[w] == null ? p.cash : old[w], z = p.cash; if (a === z) { e.textContent = msFmt(z); return; }
    const t0 = performance.now(), dur = 900; e.classList.add(z > a ? 'up' : 'dn');
    const tick = t => { const k = Math.min(1, (t - t0) / dur), v = a + (z - a) * (1 - Math.pow(1 - k, 3)); e.textContent = msFmt(v); if (k < 1) requestAnimationFrame(tick); else e.classList.remove('up', 'dn'); };
    setTimeout(() => requestAnimationFrame(tick), fx && fx.k === 'rent' ? 450 : 200); });
  S.msCash = st.p.map(p => p.cash);
}
const msShowCash = (st, w) => S.msCash && S.msCash[w] != null ? S.msCash[w] : st.p[w].cash;

/* 3) กลางวันกลางคืน ตามรอบ */
const MS_TOD = [['night', 'กลางคืน'], ['day', 'กลางวัน'], ['day', 'กลางวัน'], ['eve', 'ตอนเย็น']];
const msTod = r => MS_TOD[r % 4];
const MS_TODIC = {day:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5" fill="#FFC93C"/><g stroke="#FFC93C" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>',
  eve:'<svg viewBox="0 0 24 24"><path d="M3 17h18" stroke="#F49A3C" stroke-width="2" stroke-linecap="round"/><path d="M6 17a6 6 0 0 1 12 0z" fill="#F49A3C"/></svg>',
  night:'<svg viewBox="0 0 24 24"><path d="M15 3a8 8 0 1 0 6 13A9 9 0 0 1 15 3z" fill="#FFE07A"/></svg>'};
const MS_SKY = `<div class="ms-sky"><i class="ms-moon"></i>${Array.from({length:18}, (_, k) => `<b style="left:${(k * 37 + 7) % 96}%;top:${(k * 53 + 11) % 90}%;animation-delay:${(k % 6) * .4}s"></b>`).join('')}</div>`;

/* 4) ธีมกระดาน */
const MS_THEMES = [
  {k:'sea', n:'ทะเลฟ้า', a:'#9ED8FF', b:'#B9E8C9'},
  {k:'pink', n:'ทุ่งดอกไม้ชมพู', a:'#FFC2DC', b:'#FFF0A8'},
  {k:'snow', n:'เมืองหิมะ', a:'#D6EAFB', b:'#FFFFFF'},
  {k:'neon', n:'นีออนกลางคืน', a:'#2B1E5C', b:'#FF6FD8'},
];
const msTheme = () => { const t = msPref('dutyMsTheme', 'sea'); return MS_THEMES.some(x => x.k === t) ? t : 'sea'; };

/* 5) ตัวเดินให้เลือก */
const MS_TOKS = [{k:'chibi', n:'น้องแบ๊ว'}, {k:'mono', n:'โมโนเรลชมพู'}, {k:'tuk', n:'ตุ๊กตุ๊ก'}, {k:'plane', n:'เครื่องบิน'}, {k:'boat', n:'เรือ'}];
const msFace = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle cx="-4" cy="0" r="1.9" fill="#3B2340"/><circle cx="4" cy="0" r="1.9" fill="#3B2340"/><circle cx="-3.4" cy="-.7" r=".6" fill="#fff"/><circle cx="4.6" cy="-.7" r=".6" fill="#fff"/><path d="M-1.6 3q1.6 1.6 3.2 0" stroke="#3B2340" stroke-width="1.1" fill="none" stroke-linecap="round"/><ellipse cx="-7" cy="2.6" rx="2" ry="1.2" fill="#FF8FB8" opacity=".7"/><ellipse cx="7" cy="2.6" rx="2" ry="1.2" fill="#FF8FB8" opacity=".7"/></g>`;
const MS_TKART = {
  mono:`<rect x="12" y="50" width="40" height="7" rx="2" fill="#B8B3C4"/><rect x="16" y="56" width="32" height="3" fill="#9A94A8"/>
    <path d="M14 22q0-12 18-12t18 12v26q0 4-4 4H18q-4 0-4-4z" fill="#F48BB4"/><path d="M14 30h36v5H14z" fill="#E0699B"/><path d="M19 17q0-3 13-3t13 3v8q0 2-2 2H21q-2 0-2-2z" fill="#DFF3FF"/>
    ${'<FACE>'}<circle cx="20" cy="43" r="2.6" fill="#FFF6B0"/><circle cx="44" cy="43" r="2.6" fill="#FFF6B0"/><rect x="27" y="7" width="10" height="4" rx="2" fill="#E0699B"/>`,
  tuk:`<circle cx="18" cy="52" r="6" fill="#3B3346"/><circle cx="46" cy="52" r="6" fill="#3B3346"/><circle cx="18" cy="52" r="2.4" fill="#C9C3D4"/><circle cx="46" cy="52" r="2.4" fill="#C9C3D4"/>
    <path d="M10 14q22-8 44 0v6H10z" fill="#3E5FD6"/><path d="M10 20h44" stroke="#2C46A8" stroke-width="2"/><path d="M13 20v12M51 20v12" stroke="#8E88A0" stroke-width="2"/>
    <path d="M10 32h44v14q0 4-4 4H14q-4 0-4-4z" fill="#FFD25E"/><path d="M10 38h44" stroke="#E5484D" stroke-width="3"/><rect x="22" y="22" width="20" height="10" rx="2" fill="#DFF3FF"/>${'<FACE>'}<circle cx="32" cy="46" r="2.6" fill="#FFF6B0"/>`,
  plane:`<path d="M6 34q0-8 26-8t26 8q0 8-26 8T6 34z" fill="#fff" stroke="#D3D8E6" stroke-width="1.4"/><path d="M28 34L12 50h8l18-14zM28 32L16 18h7l15 12z" fill="#F48BB4"/><path d="M52 32l6-12h4l-3 12z" fill="#E0699B"/>
    <circle cx="44" cy="31" r="1.5" fill="#9ED8FF"/><circle cx="49" cy="31" r="1.5" fill="#9ED8FF"/>${'<FACE>'}`,
  boat:`<path d="M4 50q7-4 14 0t14 0t14 0t14 0v6H4z" fill="#7EC8F0"/><path d="M8 40h48l-6 12H14z" fill="#E5484D"/><path d="M8 40h48v3H8z" fill="#fff"/><rect x="20" y="26" width="22" height="14" rx="3" fill="#fff"/><rect x="24" y="29" width="6" height="5" rx="1" fill="#9ED8FF"/><rect x="33" y="29" width="6" height="5" rx="1" fill="#9ED8FF"/>
    <path d="M31 26V10" stroke="#8E88A0" stroke-width="2"/><path d="M31 10l12 4-12 4z" fill="#F48BB4"/>${'<FACE>'}`,
};
const MS_TKFACE = {mono:[32, 41, .9], tuk:[32, 41, .9], plane:[22, 35, .75], boat:[32, 47, .75]};
function msTokKind(w){
  const st = S && S.st; if (st && st.tk && st.tk[w]) return st.tk[w];
  const mine = S && (S.mode === 'online' ? w === S.me : w === 0); return mine ? msPref('dutyMsTok', 'chibi') : 'chibi';
}
function msTokenOf(w, k){
  const C = MS_PC[w]; k = k || msTokKind(w);
  if (k === 'chibi' || !MS_TKART[k]) return `<svg viewBox="0 0 64 64" class="ms-tk-svg"><ellipse cx="32" cy="60" rx="16" ry="3.4" fill="#0003"/>${chibi(32, 34, .72, C.b, C.d, {eyes:['open', 'happy', 'big', 'wink'][w], mouth:['open', 'grin', 'o', 'wave'][w], cls:''})}</svg>`;
  const [fx, fy, fs] = MS_TKFACE[k];
  return `<svg viewBox="0 0 64 64" class="ms-tk-svg"><ellipse cx="32" cy="60" rx="20" ry="4" fill="${C.b}" stroke="${C.d}" stroke-width="1.6"/>${MS_TKART[k].replace('<FACE>', msFace(fx, fy, fs))}</svg>`;
}

/* หน้าต่างแต่งเกม: ธีม + ตัวเดิน */
function msStyleSheet(){
  const b = document.createElement('div'); b.className = 'gm-end ms-pop';
  const me = S.mode === 'online' ? S.me : 0;
  const draw = () => { const th = msTheme(), tk = msPref('dutyMsTok', 'chibi');
    b.innerHTML = `<div class="gm-endc ms-sty"><b>แต่งเกม</b>
      <small class="ms-sh">ธีมกระดาน</small><div class="ms-ths">${MS_THEMES.map(t => `<button type="button" class="${t.k === th ? 'on' : ''}" data-th="${t.k}"><i style="background:linear-gradient(135deg,${t.a} 0 55%,${t.b} 55%)"></i><span>${t.n}</span></button>`).join('')}</div>
      <small class="ms-sh">ตัวเดินของฉัน</small><div class="ms-tks2">${MS_TOKS.map(t => `<button type="button" class="${t.k === tk ? 'on' : ''}" data-tk="${t.k}">${msTokenOf(me, t.k)}<span>${t.n}</span></button>`).join('')}</div>
      ${S.mode === 'online' ? '<p class="ms-note">เพื่อนจะเห็นตัวเดินใหม่ตอนเราทอยลูกเต๋าครั้งถัดไป</p>' : ''}
      <button type="button" class="gm-btn main" data-x>เสร็จแล้ว</button></div>`;
    b.querySelectorAll('[data-th]').forEach(x => x.onclick = () => { msSetPref('dutyMsTheme', x.dataset.th); msApplyTheme(); gSfx('tap'); draw(); });
    b.querySelectorAll('[data-tk]').forEach(x => x.onclick = () => { msSetPref('dutyMsTok', x.dataset.tk); gSfx('pop');
      if (S.mode !== 'online' && S.st) S.st.tk = Object.assign({}, S.st.tk || {}, {[me]:x.dataset.tk});
      msView(); draw(); });
  };
  draw(); gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
}
function msApplyTheme(){ const W = gRoot && gRoot.querySelector('.ms-wrap'); if (!W) return; MS_THEMES.forEach(t => W.classList.toggle('th-' + t.k, t.k === msTheme())); gRoot.classList.toggle('ms-dark', msTheme() === 'neon'); }
/* ---------- เศรษฐีรอบโลก: เทศกาล ซื้อต่อ ภารกิจ วงล้อ ทัวร์ การ์ด ชนะทันที สถิติ อันดับ ---------- */
const msRoundsPref = () => { const v = +msPref('dutyMsRounds', '0'); return [15, 25, 50, 0].includes(v) ? v : 0; };
const msMe = () => S && S.mode === 'online' ? S.me : 0;
MS_IC.wheel = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#fff" stroke="#C78A10" stroke-width="2"/>${['#F48BB4', '#FFD25E', '#7EC8F0', '#8FE0B0', '#B48BF0', '#F49A3C'].map((c, k) => `<path d="M20 20L${20 + 14 * Math.cos(k * Math.PI / 3)} ${20 + 14 * Math.sin(k * Math.PI / 3)}A14 14 0 0 1 ${20 + 14 * Math.cos((k + 1) * Math.PI / 3)} ${20 + 14 * Math.sin((k + 1) * Math.PI / 3)}z" fill="${c}"/>`).join('')}<circle cx="20" cy="20" r="3.4" fill="#fff" stroke="#C78A10" stroke-width="1.6"/><path d="M20 1l3 5h-6z" fill="#E5484D"/></svg>`;
MS_IC.tour = `<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="13" fill="#7EC8F0"/><path d="M12 16q5 2 6 7t-3 9M26 12q-3 5 1 9t2 11" stroke="#8FE0B0" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M6 10h18q4 0 4 2t-4 2H6q-2 0-2-2t2-2z" fill="#fff" stroke="#5C6B9E" stroke-width="1.2"/><path d="M14 12l-5 8h3l7-8zM14 12l-3-6h3l5 6z" fill="#E86FB0"/></svg>`;
const MS_HIC = {
  quake:'<svg viewBox="0 0 32 32"><rect x="4" y="10" width="10" height="14" fill="#C9B08A"/><rect x="18" y="6" width="10" height="18" fill="#B9AC96"/><path d="M2 25h28" stroke="#8A5E36" stroke-width="3"/><path d="M15 3l-3 8 4 2-3 8 5-9-4-2 3-7z" fill="#FFD25E" stroke="#C78A10" stroke-width="1"/><path d="M8 26l3 3 2-3 3 3" stroke="#3B2340" stroke-width="1.6" fill="none"/></svg>',
  shield:'<svg viewBox="0 0 32 32"><path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z" fill="#7EC8F0" stroke="#3E7CC9" stroke-width="2"/><path d="M11 16l4 4 7-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  half:'<svg viewBox="0 0 32 32"><path d="M3 9h26v5a3 3 0 0 0 0 6v5H3v-5a3 3 0 0 0 0-6z" fill="#FFD25E" stroke="#C78A10" stroke-width="1.6"/><text x="16" y="21" text-anchor="middle" font-size="9" font-weight="900" fill="#9A4A10">50%</text></svg>',
};
const MS_WSHORT = ['฿1,000', 'การ์ด', 'เพื่อนให้', 'เสีย ฿800', '฿2,000', 'บัตรผ่าน', 'ทัวร์โลก', '฿500'];

/* ---------- โหมดแตะเลือกช่อง (ทัวร์ / แผ่นดินไหว) ---------- */
function msPickMode(k){ if (!gRoot) return; S.msPick = k || null; const St = gRoot.querySelector('#msStage'); if (St) { St.classList.toggle('pick', !!k); St.dataset.pick = k || ''; } msMarkPick(); }
function msMarkPick(){
  if (!gRoot || !S || !S.st) return; const st = S.st, me = msMe(), P = st.p[me];
  gRoot.querySelectorAll('#msStage .ms-tile, #msStage .ms-lm').forEach(e => { const i = +e.dataset.ti; let ok = false;
    if (S.msPick === 'tour') ok = i !== P.pos && MS_T[i].t !== 'tour';
    else if (S.msPick === 'quake') { const o = st.own[i]; ok = !!o && o.o !== me && o.lv > 0; }
    e.classList.toggle('pk', ok); });
}
function msTileTap(i){ if (S && S.msPick) msPickTile(i); else msTileInfo(i); }
function msPickTile(i){
  const st = S.st, me = msMe(), k = S.msPick, T = MS_T[i];
  if (k === 'tour' && (i === st.p[me].pos || T.t === 'tour')) return gToast('เลือกช่องอื่นนะ');
  if (k === 'quake') { const o = st.own[i]; if (!o || o.o === me || !o.lv) return gToast('เลือกเมืองของเพื่อนที่มีบ้านหรือตึกอยู่'); }
  const o = st.own[i], b = document.createElement('div'); b.className = 'gm-end ms-pop';
  b.innerHTML = `<div class="gm-endc">${msDeed(i, st)}<p class="ms-cq">${k === 'tour' ? `บินไป <b>${T.n}</b> เลยไหม${o && o.o !== me ? ' (เมืองนี้มีเจ้าของ ต้องจ่ายค่าเช่านะ)' : ''}` : `ใช้แผ่นดินไหวถล่ม <b>${T.n}</b> ของ ${gEsc(S.names[o.o] || '')} ไหม`}</p>
    <div class="ms-bbt"><button type="button" class="gm-btn" data-x>เลือกใหม่</button><button type="button" class="gm-btn main" data-ok>${k === 'tour' ? 'บินเลย' : 'ถล่มเลย'}</button></div></div>`;
  gRoot.appendChild(b); gSfx('tap');
  b.querySelector('[data-ok]').onclick = () => { b.remove(); const ns = k === 'tour' ? MS.fly(S.st, me, i, S.names) : MS.quake(S.st, me, i, S.names); msPickMode(null); msPickBanner(); if (ns) commit(ns); };
  b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
}

/* ---------- แถบล่าง: ภารกิจลับ การ์ดในมือ ตั๋วทัวร์ ---------- */
function msMisHtml(st){ const me = msMe(), P = st.p[me]; if (!P || P.mis == null || !MS_MISS[P.mis]) return '';
  return `<button type="button" class="ms-mis${P.md ? ' ms-done' : ''}" data-mis><i>${P.md ? '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="currentColor"/></svg>'}</i><span><small>ภารกิจลับ</small>${MS_MISS[P.mis].d}</span></button>`; }
function msHandHtml(st){ const me = msMe(), P = st.p[me]; if (!P || !(P.hand || []).length) return '';
  return `<div class="ms-hand">${P.hand.map((k, x) => `<button type="button" class="ms-hc k-${k}" data-card="${k}">${MS_HIC[k]}<b>${MS_HAND[k].n}</b></button>`).join('')}</div>`; }
function msSubRow(A, st, myTurn){
  const html = msMisHtml(st) + msHandHtml(st); if (!html) return;
  A.insertAdjacentHTML('afterbegin', `<div class="ms-sub">${html}</div>`);
  const mb = A.querySelector('[data-mis]'); if (mb) mb.onclick = () => { const P = st.p[msMe()]; gToast(P.md ? 'ทำภารกิจสำเร็จแล้ว ได้โบนัสไปเรียบร้อย' : `ทำให้สำเร็จเมื่อไหร่ ได้โบนัส ${msFmt(MS_BONUS)} ทันที`); };
  A.querySelectorAll('[data-card]').forEach(b => b.onclick = () => { const k = b.dataset.card;
    if (k !== 'quake') return gToast(MS_HAND[k].n + ': ' + MS_HAND[k].d);
    if (!myTurn || st.phase !== 'roll') return gToast('ใช้แผ่นดินไหวได้ตอนเป็นตาเรา ก่อนทอยลูกเต๋า');
    const me = msMe(); if (!Object.keys(st.own).some(i => st.own[i].o !== me && st.own[i].lv > 0)) return gToast('ยังไม่มีเมืองไหนของเพื่อนที่มีตึกให้ถล่ม');
    msPickMode(S.msPick === 'quake' ? null : 'quake'); b.classList.toggle('on', S.msPick === 'quake'); msPickBanner(); });
}
function msPickBanner(){
  const St = gRoot && gRoot.querySelector('#msStage'); if (!St) return; let bn = St.querySelector('.ms-pickbn');
  if (!S.msPick) { if (bn) bn.remove(); return; }
  if (!bn) { bn = document.createElement('div'); bn.className = 'ms-pickbn'; St.appendChild(bn); }
  bn.innerHTML = S.msPick === 'tour' ? '<b>ตั๋วทัวร์รอบโลก</b><span>แตะช่องบนกระดานที่อยากบินไป</span>' : '<b>แผ่นดินไหว</b><span>แตะเมืองของเพื่อนที่มีตึก</span><button type="button" data-cx>ยกเลิก</button>';
  const cx = bn.querySelector('[data-cx]'); if (cx) cx.onclick = () => { msPickMode(null); msPickBanner(); gRoot.querySelectorAll('.ms-hc.on').forEach(x => x.classList.remove('on')); };
}

/* ---------- วงล้อนำโชค ---------- */
function msWheelPop(wh){
  const b = document.createElement('div'); b.className = 'ms-whl'; const n = MS_WHEEL.length, seg = 360 / n;
  const sl = (k, r) => { const a = (k * seg - 90) * Math.PI / 180, a2 = ((k + 1) * seg - 90) * Math.PI / 180; return `M100 100L${100 + r * Math.cos(a)} ${100 + r * Math.sin(a)}A${r} ${r} 0 0 1 ${100 + r * Math.cos(a2)} ${100 + r * Math.sin(a2)}z`; };
  b.innerHTML = `<div class="ms-whc"><small>${gEsc(S.names[wh.w] || '')} หมุนวงล้อนำโชค</small><div class="ms-wwrap"><svg viewBox="0 0 200 200" class="ms-wsvg"><g class="ms-wrot">${MS_WHEEL.map((c, k) => `<path d="${sl(k, 92)}" fill="${c.c}" stroke="#fff" stroke-width="3"/><text transform="rotate(${k * seg + seg / 2} 100 100)" x="100" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#3B2340">${MS_WSHORT[k]}</text>`).join('')}</g><circle cx="100" cy="100" r="96" fill="none" stroke="#C78A10" stroke-width="6"/>${Array.from({length:16}, (_, k) => `<circle cx="${100 + 96 * Math.cos(k * Math.PI / 8)}" cy="${100 + 96 * Math.sin(k * Math.PI / 8)}" r="3" fill="#FFF3A0"/>`).join('')}<circle cx="100" cy="100" r="14" fill="#fff" stroke="#C78A10" stroke-width="4"/></svg><i class="ms-wpin"></i></div><b class="ms-wres"></b></div>`;
  gRoot.appendChild(b); const R = b.querySelector('.ms-wrot');
  requestAnimationFrame(() => requestAnimationFrame(() => { R.style.transform = `rotate(${360 * 5 - (wh.k * seg + seg / 2)}deg)`; }));
  const tk = setInterval(() => gSfx('tap'), 140); setTimeout(() => clearInterval(tk), 1700);
  setTimeout(() => { const r = b.querySelector('.ms-wres'); r.textContent = MS_WHEEL[wh.k].d; r.classList.add('on'); gSfx(MS_WHEEL[wh.k].v < 0 ? 'no' : 'win'); }, 2200);
  setTimeout(() => b.classList.add('bye'), 3300); setTimeout(() => b.remove(), 3700); b.onclick = () => b.remove();
}

/* ---------- ประกาศกลางจอ (ภารกิจ เทศกาล ชนะทันที) ---------- */
function msBanner(cls, title, sub, extra){
  const b = document.createElement('div'); b.className = 'ms-ban ' + cls;
  b.innerHTML = `<div class="ms-banc"><i class="ms-banrib"></i><b>${title}</b><span>${sub}</span>${extra || ''}</div>`;
  gRoot.appendChild(b); setTimeout(() => b.classList.add('bye'), 2600); setTimeout(() => b.remove(), 3000); b.onclick = () => b.remove();
}

/* ---------- เอฟเฟกต์ของลูกเล่นใหม่ เรียกตอนแสดงผลแต่ละจังหวะ ---------- */
function msFunFx(body, st){
  const fx = st.fx, me = msMe();
  if (fx && fx.k === 'take') { gSfx('win'); msFlash(fx.i, MS_PC[fx.w].b, true); msLmFx(fx.i, 'rise'); msFloat(body, fx.w, '-' + msFmt(fx.v), 'r'); msFloat(body, fx.from, '+' + msFmt(fx.v), 'g');
    if (fx.w === me) msStatInc('take'); else if (fx.from === me) gToast(`${S.names[fx.w] || ''} ซื้อ ${MS_T[fx.i].n} ต่อไปจากเราแล้ว!`); }
  if (fx && fx.k === 'quake') { const St = body.querySelector('#msStage'); St.classList.remove('shake'); void St.offsetWidth; St.classList.add('shake'); gVib(fx.blocked ? 60 : [80, 40, 120]);
    const L = body.querySelector(`.ms-lm[data-ti="${fx.i}"]`); if (L) { L.classList.remove('crack', 'shielded'); void L.offsetWidth; L.classList.add(fx.blocked ? 'shielded' : 'crack'); setTimeout(() => L.classList.remove('crack', 'shielded'), 1500); }
    gSfx(fx.blocked ? 'ok' : 'no'); if (fx.w === me && !fx.blocked) msStatInc('quake'); }
  if (fx && fx.k === 'tour') { gSfx('win'); if (fx.w === me) gToast('ได้ตั๋วทัวร์รอบโลก! ตาหน้าแตะเลือกช่องที่อยากบินไปได้เลย'); }
  if (fx && fx.k === 'build' && fx.lv === 4 && fx.w === me) msStatInc('lm');
  if (st.mdone) { const m = MS_MISS[st.mdone.k]; if (st.mdone.w === me) { msStatInc('mis'); msBanner('ms-misb', 'ภารกิจลับสำเร็จ!', m ? m.d : '', `<em>+${msFmt(MS_BONUS)}</em>`); try { confettiBurst(); } catch(e){} gSfx('win'); }
    else gToast(`${S.names[st.mdone.w] || ''} ทำภารกิจลับสำเร็จ "${m ? m.d : ''}"`); }
  if (st.warn) { gToast(st.warn.t); gSfx('no'); }
  if (st.fest && st.fest.seq === st.seq) { msBanner('ms-fest', `เทศกาลที่ ${MS_T[st.fest.i].n}!`, 'ค่าเช่าเมืองนี้คูณ 2 ไปอีก 2 รอบ'); gSfx('win'); }
  if (MS_ASIA.every(i => st.own[i] && st.own[i].o === me)) msStatSet('asia', 1);
  if (st.winner === me && st.winBy) msStatSet('instw', 1);
}

/* ---------- สถิติและเหรียญรางวัล (เก็บในเครื่อง) ---------- */
const MS_BADGES = [
  {k:'first', n:'ชนะครั้งแรก', d:'ชนะเกมเศรษฐี 1 ครั้ง', f:s => (s.wins || 0) >= 1, c:'#FFD25E'},
  {k:'travel', n:'นักเดินทางตัวจริง', d:'เล่นจนจบ 10 เกม', f:s => (s.games || 0) >= 10, c:'#7EC8F0'},
  {k:'champ', n:'เซียนเศรษฐี', d:'ชนะ 10 ครั้ง', f:s => (s.wins || 0) >= 10, c:'#F48BB4'},
  {k:'asia', n:'เจ้าแห่งเอเชีย', d:'มีเมืองเอเชียครบ 8 เมืองในเกมเดียว', f:s => !!s.asia, c:'#E86FB0'},
  {k:'air', n:'นักสะสมสนามบิน', d:'ชนะทันทีด้วยสนามบินครบ 4 แห่ง', f:s => !!s.air4, c:'#5C6B9E'},
  {k:'arch', n:'สถาปนิกโลก', d:'สร้างแลนด์มาร์กครบ 3 แห่ง', f:s => (s.lm || 0) >= 3, c:'#C9975E'},
  {k:'take', n:'นักเทคโอเวอร์', d:'ซื้อเมืองต่อจากเพื่อน 5 ครั้ง', f:s => (s.take || 0) >= 5, c:'#3DB46D'},
  {k:'spy', n:'สายลับมือทอง', d:'ทำภารกิจลับสำเร็จ 5 ครั้ง', f:s => (s.mis || 0) >= 5, c:'#B48BF0'},
  {k:'flash', n:'ชนะสายฟ้าแลบ', d:'ชนะทันทีโดยไม่ต้องรอครบรอบ', f:s => !!s.instw, c:'#F49A3C'},
  {k:'quake', n:'เจ้าแผ่นดินไหว', d:'ใช้แผ่นดินไหวสำเร็จ 3 ครั้ง', f:s => (s.quake || 0) >= 3, c:'#8A5E36'},
];
const msStats = () => { try { return JSON.parse(localStorage.getItem('dutyMsStats')) || {}; } catch(e) { return {}; } };
function msStatSave(s){ const before = MS_BADGES.filter(b => (s._got || []).includes(b.k)).map(b => b.k); const now = MS_BADGES.filter(b => b.f(s)).map(b => b.k);
  const fresh = now.filter(k => !before.includes(k)); s._got = now; try { localStorage.setItem('dutyMsStats', JSON.stringify(s)); } catch(e){}
  fresh.forEach((k, x) => { const B = MS_BADGES.find(b => b.k === k); setTimeout(() => gToast(`ได้เหรียญใหม่! ${B.n}`), 800 + x * 1200); }); return fresh; }
function msStatInc(k, v){ const s = msStats(); s[k] = (s[k] || 0) + (v || 1); return msStatSave(s); }
function msStatSet(k, v){ const s = msStats(); if (s[k] === v) return []; s[k] = v; return msStatSave(s); }
const msBadgeSvg = (B, on) => `<svg viewBox="0 0 48 56" class="ms-bdg${on ? ' on' : ''}"><path d="M14 34l-6 18 9-4 5 7 4-15z" fill="${on ? '#E86FB0' : '#D9D2DE'}"/><path d="M34 34l6 18-9-4-5 7-4-15z" fill="${on ? '#3E7CC9' : '#CFC8D6'}"/><circle cx="24" cy="22" r="18" fill="${on ? B.c : '#E8E3EC'}" stroke="${on ? '#fff' : '#D9D2DE'}" stroke-width="3"/><circle cx="24" cy="22" r="12" fill="none" stroke="#ffffffaa" stroke-width="2" stroke-dasharray="3 3"/><path d="M24 13l2.8 5.8 6.2.8-4.5 4.3 1.1 6.1L24 27l-5.6 3 1.1-6.1-4.5-4.3 6.2-.8z" fill="${on ? '#fff' : '#fff'}" opacity="${on ? 1 : .7}"/></svg>`;
/* บันทึกตอนจบเกม คืน html ไว้แสดงในหน้าจบ */
function msEndRecord(){
  const st = S.st, me = msMe(); if (!st || st.winner == null) return '';
  const key = st.seq + ':' + (S.room || '') + ':' + st.p.map(p => p.cash).join(',');
  if (S.msRec && S.msRec.key === key) return S.msRec.html;
  const s = msStats(), win = st.winner === me; s.games = (s.games || 0) + 1; if (win) s.wins = (s.wins || 0) + 1;
  if (win && st.winBy) { s.instw = 1; if (/สนามบิน/.test(st.winBy)) s.air4 = 1; }
  const worth = MS.worth(st, me); s.best = Math.max(s.best || 0, worth);
  const fresh = msStatSave(s);
  const pts = win ? (S.mode === 'online' ? 6 : 3) + (st.winBy ? 2 : 0) : 1; msRankAdd(pts);
  const html = `${st.winBy ? `<p class="ms-winby">ชนะทันที! ${gEsc(st.winBy)}</p>` : ''}<p class="ms-pts">ได้แต้มอันดับประจำสัปดาห์ +${pts}</p>${fresh.length ? `<div class="ms-newb"><small>เหรียญใหม่!</small>${fresh.map(k => { const B = MS_BADGES.find(b => b.k === k); return `<span>${msBadgeSvg(B, true)}<b>${B.n}</b></span>`; }).join('')}</div>` : ''}`;
  S.msRec = {key, html}; return html;
}
function msStatsSheet(){
  const s = msStats(), b = document.createElement('div'); b.className = 'gm-end ms-pop';
  const row = (t, v) => `<span><b>${v}</b><small>${t}</small></span>`;
  b.innerHTML = `<div class="gm-endc ms-stat"><b>สถิติและเหรียญรางวัล</b><div class="ms-sgrid">${row('เล่นจบ', s.games || 0)}${row('ชนะ', s.wins || 0)}${row('แลนด์มาร์ก', s.lm || 0)}${row('ภารกิจสำเร็จ', s.mis || 0)}${row('ซื้อต่อ', s.take || 0)}${row('ทรัพย์สินสูงสุด', s.best ? msFmt(s.best) : '-')}</div>
    <small class="ms-sh">เหรียญรางวัล ${MS_BADGES.filter(B => B.f(s)).length}/${MS_BADGES.length}</small><div class="ms-bgrid">${MS_BADGES.map(B => `<span class="${B.f(s) ? 'on' : ''}">${msBadgeSvg(B, B.f(s))}<b>${B.n}</b><small>${B.d}</small></span>`).join('')}</div>
    <button type="button" class="gm-btn main" data-x>ปิด</button></div>`;
  gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
}

/* ---------- อันดับประจำสัปดาห์ (Firestore: msrank/{สัปดาห์}/p/{uid}) ---------- */
function msWeek(){ const d = new Date(Date.now() + 7 * 3600e3), t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())), day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear(), wk = Math.ceil(((t - Date.UTC(y, 0, 1)) / 864e5 + 1) / 7); return y + 'W' + String(wk).padStart(2, '0'); }
function msRankAdd(pts){
  const wk = msWeek(); let R = {}; try { R = JSON.parse(localStorage.getItem('dutyMsWeek')) || {}; } catch(e){}
  if (R.wk !== wk) R = {wk, pts:0}; R.pts = Math.min(5000, R.pts + pts); try { localStorage.setItem('dutyMsWeek', JSON.stringify(R)); } catch(e){}
  msRankPush(R);
}
async function msRankPush(R){ try { const {X, db, uid} = await fbReady(); await X.setDoc(X.doc(db, 'msrank', R.wk, 'p', uid), {n:myName().slice(0, 40), pts:R.pts, ts:Date.now()}); } catch(e) { console.warn('msrank', e); } }
function msRankSheet(){
  const b = document.createElement('div'); b.className = 'gm-end ms-pop'; const wk = msWeek(); let R = {}; try { R = JSON.parse(localStorage.getItem('dutyMsWeek')) || {}; } catch(e){}
  const mine = R.wk === wk ? R.pts : 0;
  b.innerHTML = `<div class="gm-endc ms-rkw"><b>อันดับประจำสัปดาห์</b><p class="ms-rkme">แต้มของเราสัปดาห์นี้ <b>${mine}</b></p><div class="ms-rkl" id="msRkl"><p class="ms-note">กำลังโหลด...</p></div>
    <p class="ms-note">ชนะบอท +3 ชนะเพื่อนออนไลน์ +6 ชนะทันทีได้เพิ่มอีก +2 เล่นจนจบเกม +1<br>เริ่มนับใหม่ทุกวันจันทร์</p><button type="button" class="gm-btn main" data-x>ปิด</button></div>`;
  gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
  (async () => { const box = b.querySelector('#msRkl');
    try { if (mine) await msRankPush(R); const {X, db, uid} = await fbReady(), q = X.query(X.collection(db, 'msrank', wk, 'p'), X.orderBy('pts', 'desc'), X.limit(30)), sn = await X.getDocs(q); const L = [];
      sn.forEach(d => L.push(Object.assign({id:d.id}, d.data())));
      box.innerHTML = L.length ? L.map((v, i) => `<div class="ms-rkr${v.id === uid ? ' me' : ''}"><span class="p${i < 3 ? i + 1 : ''}">${i + 1}</span><b>${gEsc(v.n || '')}</b><em>${v.pts} แต้ม</em></div>`).join('') : '<p class="ms-note">สัปดาห์นี้ยังไม่มีใครเล่น เป็นคนแรกเลย!</p>';
    } catch(e) { console.warn(e); box.innerHTML = '<p class="ms-note">ต่ออินเทอร์เน็ตไม่ได้ ลองใหม่อีกครั้ง</p>'; } })();
}

/* ---------- ข่าวโลก ---------- */
const msEvOf = st => st.ev && st.round <= st.ev.end ? MS_EVENTS.find(e => e.k === st.ev.k) : null;
const MS_EVSHORT = {oil:'สนามบิน x2', asia:'เอเชีย +50%', euro:'ยุโรป +50%', sale:'ที่ดินลด 30%', build:'สร้างลดครึ่ง'};
function msEvFx(st){
  if (st.ev && st.ev.seq === st.seq) { const E = MS_EVENTS.find(e => e.k === st.ev.k); if (E) { msBanner('ms-news', 'ข่าวโลก: ' + E.t, E.d); gSfx(E.k === 'crisis' ? 'no' : 'win'); } }
}
/* ---------- ติดหนี้: เลือกขายที่ดินหรือรื้อตึกคืนธนาคาร ---------- */
function msDebtSheet(st, w){
  const old = gRoot.querySelector('.ms-debt'); if (old) old.remove();
  const P = st.p[w], L = msOwnBy(st, w).sort((a, b) => (st.own[b].lv - st.own[a].lv) || (MS_T[a].p - MS_T[b].p));
  const b = document.createElement('div'); b.className = 'ms-buy ms-debt';
  b.innerHTML = `<div class="ms-bc ms-dbc" style="--gc:#E5484D"><header><small>เงินไม่พอจ่าย</small><b>ติดลบ ${msFmt(-P.cash)}</b></header>
    <p class="ms-dsub">ขายที่ดินหรือรื้อตึกคืนธนาคาร ได้เงินคืนครึ่งราคา<br>ขายจนเงินไม่ติดลบ แล้วเกมจะเล่นต่อเอง</p>
    <div class="ms-dlist">${L.map(i => { const o = st.own[i], T = MS_T[i], v = MS.sellVal(st, i);
      return `<button type="button" data-sell="${i}" style="--gc:${T.g != null ? MS_GRP[T.g].c : '#8E88A0'}"><span class="ms-dlm2">${msLmSvg(i)}</span><span class="ms-dtx"><b>${T.n}</b><small>${o.lv ? 'รื้อ' + MS_LV[o.lv] : T.t === 'city' ? 'ขายที่ดิน' : 'ขายกิจการ'}</small></span><em>+${msFmt(v)}</em></button>`; }).join('')}</div></div>`;
  gRoot.appendChild(b); gSfx('no');
  b.querySelectorAll('[data-sell]').forEach(x => x.onclick = () => { const ns = MS.sell(S.st, w, +x.dataset.sell, S.names); if (ns) { b.remove(); commit(ns); } });
}

/* ---------- ออนไลน์: เพื่อนหลุดหรือไม่เล่นนาน ให้บอทเล่นแทน ---------- */
const MS_AFK = 60000;
function msProxyOf(st, w){ for (let k = 1; k < st.n; k++) { const j = (w + k) % st.n; if (!st.p[j].out && !(st.auto && st.auto[j])) return j; } return -1; }
function msOnlineWatch(){
  if (!S || S.k !== 'ms' || S.mode !== 'online') return;
  const st = S.st; if (!S.msAfk || S.msAfk.seq !== st.seq || S.msAfk.turn !== st.turn) S.msAfk = {seq:st.seq, turn:st.turn, t:Date.now()};
  if (S.msAfkT) return;
  S.msAfkT = setInterval(() => {
    if (!S || S.k !== 'ms' || S.mode !== 'online' || !gRoot || !gRoot.querySelector('.ms-wrap')) { clearInterval(S && S.msAfkT); if (S) S.msAfkT = null; return; }
    const st = S.st, w = st.turn; if (st.winner != null || w === S.me) return;
    const auto = st.auto && st.auto[w], lim = auto ? 2500 : MS_AFK, left = lim - (Date.now() - S.msAfk.t);
    const A = gRoot.querySelector('#msAct .ms-wait'); if (A && !auto && left < 25000 && left > 0) A.textContent = `รอ ${S.names[w] || 'เพื่อน'} อยู่ ถ้าไม่เล่นใน ${Math.ceil(left / 1000)} วินาที บอทจะเล่นแทน`;
    if (left > 0 || msProxyOf(st, w) !== S.me) return;
    const b = MS.bot(st, w); let ns = b.a === 'pay' ? MS.payJail(st, w, S.names) : b.a === 'decide' ? MS.decide(st, w, b.yes, S.names) : b.a === 'fly' ? MS.fly(st, w, b.i, S.names) : b.a === 'quake' ? MS.quake(st, w, b.i, S.names) : b.a === 'sell' ? MS.sell(st, w, b.i, S.names) : MS.roll(st, w, S.names);
    if (!ns) ns = MS.roll(st, w, S.names) || MS.decide(st, w, false, S.names); if (!ns) return;
    if (!auto) { ns.auto = Object.assign({}, ns.auto || {}, {[w]:1}); MS.log(ns, `${S.names[w] || 'เพื่อน'} ไม่ได้เล่นนาน บอทช่วยเล่นแทนก่อนนะ`); }
    S.msAfk = {seq:ns.seq, turn:ns.turn, t:Date.now()}; commit(ns);
  }, 1000);
}
function msAutoBar(A, st){
  const me = S.me; if (S.mode !== 'online' || !(st.auto && st.auto[me])) return;
  A.insertAdjacentHTML('afterbegin', '<div class="ms-autob"><span>บอทกำลังเล่นแทนเราอยู่</span><button type="button" data-back2>กลับมาเล่นเอง</button></div>');
  A.querySelector('[data-back2]').onclick = () => { const ns = JSON.parse(JSON.stringify(S.st)); ns.auto = Object.assign({}, ns.auto || {}, {[me]:0}); ns.seq++; ns.mv = null; ns.fx = null; ns.card = null; ns.wheel = null; ns.warn = null; ns.mdone = null; MS.log(ns, `${S.names[me] || ''} กลับมาเล่นเองแล้ว`); commit(ns); };
}
/* ---------- วิธีเล่น ไพ่ชมพู กับ ขบวนป่วน ---------- */
const HELP = {
  dc:{t:'วิธีเล่นดวลการ์ด', goal:'ทำให้แต้มชีวิตคู่ต่อสู้ลดจาก 4000 เหลือ 0 หรือให้เขาการ์ดหมดกอง', steps:[
      'เริ่มถือการ์ด 4 ใบ ทุกเทิร์นจั่วเพิ่ม 1 ใบ คนเริ่มก่อนไม่จั่วและยังโจมตีไม่ได้ในเทิร์นแรก',
      'อัญเชิญมอนสเตอร์ได้เทิร์นละ 1 ตัว มีช่องวาง 3 ช่อง มอนสเตอร์ 5 ถึง 6 ดาวต้องสังเวยตัวบนสนาม 1 ตัว ส่วน 7 ถึง 8 ดาวต้องสังเวย 2 ตัว',
      'ท่าโจมตีใช้ ATK สู้ ท่าตั้งรับใช้ DEF กันไว้ แพ้ตอนตั้งรับไม่เสียแต้มชีวิต แตะมอนสเตอร์ของเราเพื่อโจมตีหรือเปลี่ยนท่า',
      'ตีตัวท่าโจมตีชนะ ตัวนั้นพังและคู่ต่อสู้เสียแต้มเท่าส่วนต่าง ถ้าอีกฝ่ายไม่มีมอนสเตอร์เลย โจมตีตรงใส่แต้มชีวิตได้เต็ม ๆ',
      'ธาตุแพ้ทางกัน ไฟชนะลม ลมชนะน้ำ น้ำชนะไฟ แสงกับมืดชนะทางกัน ฝั่งที่ชนะทางได้พลังเพิ่ม 300',
      'การ์ดเวทใช้แล้วได้ผลทันที การ์ดกับดักต้องคว่ำไว้ก่อน แล้วจะทำงานเองตอนโดนโจมตีหรือตอนคู่ต่อสู้อัญเชิญ',
      'ชนะได้เหรียญการ์ดไว้เปิดซองสะสมการ์ดใหม่ แล้วจัดเด็ค 20 ใบของตัวเอง โหมดเนื้อเรื่องมีบอส 8 ด่านตามสถานีสายสีชมพู'],
    cards:[[{id:'t09'}, 'มอนสเตอร์', 'อัญเชิญลงสนามไว้สู้'], [{id:'s02'}, 'การ์ดเวท', 'ใช้แล้วได้ผลทันที'], [{id:'r01'}, 'การ์ดกับดัก', 'คว่ำไว้ ทำงานเองเมื่อถึงเงื่อนไข'], [{id:'m09'}, 'บอสตำนาน', '7 ดาวขึ้นไป ต้องสังเวย 2 ตัว']],
    tip:'อย่ารีบโจมตีถ้าคู่ต่อสู้มีกับดักคว่ำอยู่ ลองใช้ตัวที่ไม่เสียดายตีนำไปก่อน'},
  pc:{t:'วิธีเล่นไพ่ชมพู', goal:'ลงไพ่ในมือให้หมดก่อนเพื่อน ถ้าเลือกแบบนับแต้ม ใครถึงเป้าก่อนชนะ', steps:[
      'ลงไพ่ที่สีเดียวกันหรือเลขเดียวกับใบกลางโต๊ะ ใบที่ลงได้จะยกขึ้นมาให้เห็น',
      'แตะไพ่ครั้งเดียวดูว่าทำอะไรได้ แตะซ้ำหรือลากไพ่ขึ้นไปเพื่อลง',
      'ไม่มีใบไหนลงได้ แตะกองไพ่เพื่อจั่ว ถ้าจั่วได้ใบที่ลงได้ จะลงเลยหรือเก็บไว้ก็ได้',
      'เหลือ 2 ใบ ต้องกดปุ่ม "ชมพู!" ก่อนลงใบรองสุดท้าย ถ้าลืมแล้วเพื่อนกด "จับได้!" ทัน โดนจั่ว 2 ใบ',
      'โดน +2 หรือ +4 ลงซ้อนกลับได้ (+4 ซ้อนบน +2 ได้) คนที่ไม่มีลงต้องรับจั่วทั้งหมดรวดเดียว',
      'โดน +4 กดท้าได้ ถ้าคนลงยังมีสีที่ลงได้แต่ไม่ลง ถือว่าโกง เขาจั่ว 4 แทน ถ้าเขาไม่ได้โกง เราจั่ว 6',
      'แบบนับแต้ม คนลงหมดก่อนได้แต้มจากไพ่ที่เหลือในมือเพื่อน เลข = ตามหน้าไพ่ ไพ่พิเศษ 20 ไพ่เปลี่ยนสี 50',
      'กติกาเสริมเปิดปิดได้ที่หน้าเมนู: ลง 7 สลับไพ่กับเพื่อน ลง 0 ทุกคนส่งไพ่ต่อ และแทรกตาเมื่อมีไพ่สีและเลขตรงกันเป๊ะ',
      'ปุ่มแต่งโต๊ะเปลี่ยนลายหลังไพ่ ชนะบ่อยๆ ปลดลายใหม่ได้ ปุ่มสติกเกอร์ส่งหน้าน้องรถไฟให้เพื่อน',
      'บอทมีนิสัยต่างกัน ใจดี ขี้แกล้ง เซียน เลือกความเก่งได้ที่หน้าเมนู โหมดสายฟ้าต้องลงใน 10 วินาที โหมดปาร์ตี้เริ่มด้วยไพ่ 4 ใบ',
      'ลงไพ่ได้หลายตาติดกันจะขึ้นคอมโบไฟลุก ทำภารกิจรายวันได้เหรียญไปแลกชุดน้องที่ปุ่มตัวละคร และลุ้นอันดับประจำสัปดาห์'],
    cards:[[{c:0, v:'S'}, 'ป้ายหยุด', 'คนถัดไปโดนข้ามตา'], [{c:1, v:'T'}, 'รถวิ่งกลับ', 'กลับทิศการเล่น'], [{c:2, v:'D2'}, 'พ่วง 2 ตู้', 'คนถัดไปจั่ว 2 ซ้อนต่อได้'], [{c:-1, v:'W'}, 'สายรุ้ง', 'ลงได้ทุกเมื่อ เลือกสีใหม่'], [{c:-1, v:'W4'}, 'พ่วง 4 ตู้', 'เลือกสี คนถัดไปจั่ว 4'], [{c:3, v:'P'}, 'แว่นส่อง', 'แอบดูไพ่ทุกคน 3 วินาที'], [{c:0, v:'X'}, 'สลับมือ', 'ทุกคนส่งไพ่ทั้งมือต่อ'], [{c:1, v:'R'}, 'วงล้อ +สุ่ม', 'คนถัดไปจั่ว 1 ถึง 6 ใบ']],
    tip:'เก็บไพ่เปลี่ยนสีไว้ใช้ตอนท้ายๆ และอย่าลืมกดชมพูทุกครั้งที่เหลือ 2 ใบ เพื่อนบอทจับเก่งนะ'},
  bm:{t:'วิธีเล่นขบวนป่วน', goal:'เป็นคนสุดท้ายที่ไม่ตกรอบ', steps:[
      'ในกองไพ่ซ่อนการ์ด "ขบวนป่วน" ไว้ น้อยกว่าคนเล่น 1 ใบ ทุกคนได้ไพ่ 7 ใบ มีการ์ดแก้เหตุคนละ 1 ใบ',
      'ตาของเรา จะใช้การ์ดช่วยกี่ใบก็ได้ แตะการ์ดแล้วกดปุ่ม "ใช้การ์ด"',
      'จบตาด้วยการกด "จั่วไพ่ จบตา" 1 ใบ',
      'จั่วได้ขบวนป่วน ถ้ามีการ์ดแก้เหตุ แอปใช้ให้เอง แล้วเราได้ซ่อนขบวนป่วนกลับเข้ากองตรงไหนก็ได้ ถ้าไม่มี ตกรอบ',
      'ดูตัวเลข "โอกาสเจอขบวนป่วน" ใต้กองไพ่ ขึ้นสีแดงเมื่อไหร่ ระวังให้ดี'],
    cards:[[{k:'boom'}, 'ขบวนป่วน', 'จั่วโดนต้องแก้เหตุ ไม่งั้นตกรอบ'], [{k:'fix'}, 'แก้เหตุ', 'ชีวิตสำรอง ใช้อัตโนมัติตอนจั่วโดน'], [{k:'see'}, 'ดู CCTV', 'แอบดูไพ่ 3 ใบบนกอง'], [{k:'skip'}, 'พักเบรก', 'จบตาไม่ต้องจั่ว'], [{k:'atk'}, 'ส่งต่อ', 'จบตาไม่ต้องจั่ว คนถัดไปเล่น 2 ตา'], [{k:'shuf'}, 'สับราง', 'สับกองไพ่ใหม่'], [{k:'fav'}, 'ยืมไพ่', 'สุ่มเอาไพ่เพื่อน 1 ใบ'], [{k:'chr', c:0}, 'การ์ดตัวละคร', 'จับคู่ 2 ใบตัวเดียวกัน ขโมยไพ่เพื่อน 1 ใบ']],
    tip:'รู้จาก CCTV ว่าใบบนคือขบวนป่วน ให้ใช้พักเบรก ส่งต่อ หรือสับราง หนีไป'},
  ms:{t:'วิธีเล่นเศรษฐีรอบโลก', goal:'มีทรัพย์สินรวมมากที่สุดเมื่อครบรอบ หรือชนะทันทีด้วย 3 ทางลัด', steps:[
      'ทุกคนเริ่มที่ช่องเริ่มต้น มีเงิน ฿12,000 ผ่านช่องเริ่มต้นแต่ละครั้งรับ ฿1,500 เลือกเล่น 10, 15 หรือ 25 รอบได้ตอนเริ่มเกม',
      'ตาของเรากดทอยลูกเต๋า ตัวเราจะเดินตามแต้ม ทอยได้เลขคู่ได้ทอยอีกครั้ง แต่เลขคู่ 3 ครั้งติดโดนจับไปติดด่าน',
      'ตกเมืองว่างซื้อได้เลย กลับมาตกเมืองตัวเองสร้างบ้าน โรงแรม จนถึงแลนด์มาร์ก ยิ่งสร้างค่าเช่ายิ่งแพง',
      'ตกเมืองของเพื่อน จ่ายค่าเช่าแล้วขอซื้อต่อได้ในราคา 2 เท่า ยกเว้นเมืองที่สร้างแลนด์มาร์กแล้ว',
      'ชนะทันทีได้ 3 ทาง: มีเมืองครบ 3 กลุ่มสี มีเมืองครบทั้งแถว หรือมีสนามบินครบ 4 แห่ง ใครเหลืออีกเมืองเดียวจะมีเตือนให้ทุกคนรู้',
      'ทุกคนได้ภารกิจลับคนละข้อ ดูได้ที่แถบล่างจอ ทำสำเร็จรับโบนัส ฿3,000',
      'ทุก 3 รอบจะมีเทศกาลที่เมืองหนึ่ง ค่าเช่าเมืองนั้นคูณ 2 ไปอีก 2 รอบ',
      'ทุก 5 รอบจะมีข่าวโลก เช่น ราคาน้ำมันพุ่ง ที่ดินลดราคา หรือวิกฤตเศรษฐกิจ ดูข่าวที่กำลังเกิดได้ใต้ป้ายบอกรอบ',
      'เงินไม่พอจ่ายยังไม่ล้มละลาย ให้ขายที่ดินหรือรื้อตึกคืนธนาคารได้ครึ่งราคา ล้มละลายเมื่อขายทุกอย่างแล้วยังไม่พอ',
      'เล่นออนไลน์แล้วเพื่อนหลุดหรือไม่เล่นเกิน 1 นาที บอทจะเล่นแทนให้ก่อน เพื่อนกลับมากดเล่นเองต่อได้',
      'การ์ดโชคบางใบเก็บไว้ในมือได้ แผ่นดินไหวกดใช้ถล่มตึกเพื่อนตอนเป็นตาเรา ส่วนประกันภัยกับคูปองลดค่าเช่าครึ่งราคาจะใช้เองอัตโนมัติ',
      'แตะแลนด์มาร์กหรือช่องไหนบนกระดานก็ได้ ดูราคาและตารางค่าเช่า แตะชื่อเพื่อนดูว่าเพื่อนมีที่ไหนบ้าง',
      'กดปุ่มจานสีมุมขวาบนเพื่อเปลี่ยนธีมกระดานและตัวเดิน ส่วนปุ่ม ⋯ มีสถิติ เหรียญรางวัล และอันดับประจำสัปดาห์'],
    cards:[[{t:'wheel'}, 'วงล้อนำโชค', 'หมุนลุ้นเงิน การ์ดพิเศษ บัตรผ่าน หรือตั๋วทัวร์'], [{t:'tour'}, 'ทัวร์รอบโลก', 'ตาหน้าแตะเลือกบินไปช่องไหนก็ได้'], [{t:'air'}, 'สนามบิน', 'มีหลายแห่งค่าเช่ายิ่งแรง ครบ 4 แห่งชนะทันที'], [{t:'chance'}, 'การ์ดโชค', 'สุ่มดีบ้างร้ายบ้าง บางใบเก็บไว้ใช้ได้'], [{t:'chest'}, 'กล่องสมบัติ', 'ส่วนใหญ่ได้เงิน'], [{t:'jail'}, 'ติดด่าน ตม.', 'ทอยให้ได้เลขคู่ จ่ายค่าปรับ ฿500 หรือใช้บัตรผ่าน']],
    tip:'ถ้าเพื่อนใกล้ชนะทันที ให้รีบซื้อหรือซื้อต่อเมืองที่เขาขาดอยู่ เก็บแผ่นดินไหวไว้ถล่มเมืองที่ค่าเช่าแพงที่สุดของเพื่อน'},
};
function openHelp(k){
  const H = HELP[k]; if (!H || !gRoot) return;
  const art = c => k === 'dc' ? dcCard(c.id) : k === 'pc' ? svgCard(c) : k === 'ms' ? `<span class="ms-hpic">${MS_IC[c.t]}</span>` : svgBm(c);
  const b = document.createElement('div'); b.className = 'gm-end hp-wrap';
  b.innerHTML = `<div class="gm-endc hp-c"><b>${H.t}</b><p class="hp-goal">เป้าหมาย: ${H.goal}</p>
    <ol class="hp-steps">${H.steps.map(t => `<li>${gEsc(t)}</li>`).join('')}</ol>
    <h4>การ์ดในเกม</h4><div class="hp-cards">${H.cards.map(([c, n, d]) => `<div class="hp-card">${art(c)}<span><b>${gEsc(n)}</b><small>${gEsc(d)}</small></span></div>`).join('')}</div>
    <p class="hp-tip"><b>เทคนิค</b> ${gEsc(H.tip)}</p>
    <p class="hp-tip"><b>แซวเพื่อน</b> กดปุ่ม "แซว" ระหว่างเล่น เลือกประโยคชมหรือแซว ขึ้นบนหัวเราให้ทุกคนเห็น</p>
    <button type="button" class="gm-btn main" data-x>เข้าใจแล้ว</button></div>`;
  gRoot.appendChild(b); gSfx('tap');
  b.onclick = e => { if (e.target === b) b.remove(); };
  b.querySelector('[data-x]').onclick = () => b.remove();
}
/* ---------- หน้าจอเกม ---------- */
const gEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gSfx = n => { try { sfx(n); } catch(e){} };
const gToast = t => { try { toast(t); } catch(e){} };
const gVib = p => { try { navigator.vibrate && navigator.vibrate(p); } catch(e){} };
function myName(){ try { const nk = (localStorage.getItem('dutyGameName') || '').trim(); if (nk) return nk.slice(0, 20); } catch(e){} try { const p = ALL[st.id]; return String(p ? p[1] : 'ฉัน').replace(/\s*\(TAS\)$/, '').trim().split(/\s+/)[0] || 'ฉัน'; } catch(e) { return 'ฉัน'; } }
const GAMES = {
  ck:{t:'หมากฮอส', s:'กติกาไทย กินได้ต้องกิน', n:2, icon:() => svgChecker(0, true)},
  mk:{t:'หมากรุกไทย', s:'ตัวหมากน่ารักทุกตัว', n:2, icon:() => svgMakruk('K', 1)},
  bm:{t:'ขบวนป่วน', s:'2 ถึง 5 คน จั่วให้รอด อย่าเจอขบวนป่วน!', n:5, icon:() => `<div class="gh-fan">${[{k:'fix'},{k:'boom'},{k:'see'}].map((c, i) => `<i style="--i:${i}">${svgBm(c)}</i>`).join('')}</div>`},
  ms:{t:'เศรษฐีรอบโลก', s:'2 ถึง 4 คน ทอยเต๋า ซื้อเมืองดังทั่วโลก', n:4, icon:() => msIcon()},
  dc:{t:'ดวลการ์ด', s:'อัญเชิญมอนสเตอร์ ดวลล้มบอส สะสมการ์ด', n:2, icon:() => `<div class="gh-fan">${['t13','m09','s03'].map((id, i) => `<i style="--i:${i}">${dcCard(id)}</i>`).join('')}</div>`},
  pc:{t:'ไพ่ชมพู', s:'2 ถึง 5 คน เหลือใบเดียวตะโกนชมพู!', n:5, icon:() => `<div class="gh-fan">${[{c:0,v:7},{c:1,v:'T'},{c:-1,v:'W'}].map((c, i) => `<i style="--i:${i}">${svgCard(c)}</i>`).join('')}</div>`},
};
let G = null, gRoot = null, S = null, botTimer = null, unsub = null;
function gClose(){ clearTimeout(botTimer); if (unsub) { unsub(); unsub = null; } if (gRoot) { gRoot.remove(); gRoot = null; } document.documentElement.classList.remove('gm-lock'); S = null; }
function gShell(title, sub, back){
  if (!gRoot) { gRoot = document.createElement('div'); gRoot.className = 'gm-root'; gRoot.setAttribute('role', 'dialog'); gRoot.setAttribute('aria-modal', 'true'); document.body.appendChild(gRoot); document.documentElement.classList.add('gm-lock'); }
  gRoot.setAttribute('aria-label', title); gRoot.classList.remove('ms-fs', 'ms-dark', 'dc-fs');
  gRoot.innerHTML = `<header class="gm-top"><button type="button" class="gm-x" aria-label="กลับ"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div><b>${gEsc(title)}</b>${sub ? `<small>${gEsc(sub)}</small>` : ''}</div></header><main class="gm-body"></main>`;
  gRoot.querySelector('.gm-x').onclick = () => { gSfx('tap'); back ? back() : gClose(); };
  return gRoot.querySelector('.gm-body');
}
function hub(){
  clearTimeout(botTimer); if (unsub) { unsub(); unsub = null; } S = null;
  const body = gShell('เกมกระดาน', 'เล่นกับบอท หรือชวนเพื่อนเล่นออนไลน์');
  const pend = (() => { try { const r = JSON.parse(localStorage.getItem('dutyRpg') || 'null'); const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); return !r || r.last !== k; } catch(e) { return true; } })();
  body.innerHTML = `<button type="button" class="gh-rpg" data-rpg><span class="gh-rpgart"><i></i><i></i><i></i></span><span><em>ใหม่</em><b>ศึกรถไฟน้อย</b><small>สุ่มน้องรถไฟจากทั่วโลก จัดทีม 3 ตัวออกผจญภัย</small>${pend ? '<u>ตั๋ววันนี้รอรับ</u>' : ''}</span></button><div class="gh-list">${Object.entries(GAMES).map(([k, g]) => `<button type="button" class="gh-card gh-${k}" data-g="${k}"><span class="gh-art">${g.icon()}</span><span><b>${g.t}</b><small>${g.s}</small></span></button>`).join('')}</div>
    <button type="button" class="gm-join" data-join>มีรหัสห้องจากเพื่อน กดเข้าห้องตรงนี้</button>
    <p class="gm-note">เล่นตอนพักหรือวันหยุดนะ ระหว่างอยู่บนรถ ตั้งใจดูแลผู้โดยสารก่อน</p>`;
  body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { gSfx('tap'); menu(b.dataset.g); });
  body.querySelector('[data-join]').onclick = () => { gSfx('tap'); joinForm(); };
  body.querySelector('[data-rpg]').onclick = () => { gSfx('tap'); openRpgGame(); };
}
function openRpgGame(){
  const go = () => { gClose(); window.openRpg(); };
  if (window.openRpg) { go(); return; }
  const s = document.createElement('script'); s.src = 'rpg.js?v=' + Math.floor(Date.now() / 36e5); s.onload = go; s.onerror = () => gToast('โหลดเกมไม่สำเร็จ ลองใหม่อีกครั้ง'); document.head.appendChild(s);
}
function menu(k){
  const g = GAMES[k], body = gShell(g.t, g.s, hub);
  const multi = k === 'pc' || k === 'bm' || k === 'ms';
  const lv = multi ? '' : `<div class="gm-lv" role="group" aria-label="ความเก่งของบอท">${['ง่าย','กลาง','เก่ง'].map((t, i) => `<button type="button" data-lv="${i}" class="${i === 1 ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const bots = multi ? `<div class="gm-lv" role="group" aria-label="จำนวนบอท">${(k === 'ms' ? [1,2,3] : [1,2,3,4]).map(n => `<button type="button" data-nb="${n}" class="${n === 3 ? 'on' : ''}">${n} บอท</button>`).join('')}</div>` : '';
  body.innerHTML = `<div class="gm-hero">${k === 'ck' ? `<div class="ck-hero th-${ckPref().th}">${svgCheckerSet(0, false, ckPref().set)}${svgCheckerSet(1, true, ckPref().set)}</div>` : g.icon()}</div>${HELP[k] ? '<button type="button" class="gm-help" data-help>วิธีเล่น</button>' : ''}${k === 'ck' ? '<button type="button" class="gm-help" data-lk>แต่งกระดานและตัวหมาก</button>' : ''}
    ${k === 'pc' ? `<section class="gm-mode pcx-pre"><h3>นับแต้ม</h3><div class="gm-lv" role="group" aria-label="นับแต้ม">${[[0, 'รอบเดียว'], [200, '200 แต้ม'], [500, '500 แต้ม']].map(([v, t]) => `<button type="button" data-goal="${v}" class="${v === pcGoal() ? 'on' : ''}">${t}</button>`).join('')}</div><p>แบบนับแต้มเหมือน UNO จริง ลงไพ่หมดก่อนได้แต้มจากไพ่ในมือเพื่อน ใครถึงเป้าก่อนชนะ</p><h3>กติกา</h3><div class="pcx-rules">${Object.keys(PC_RULE_TXT).map(k2 => `<button type="button" data-rule="${k2}" class="${pcRules()[k2] ? 'on' : ''}">${PC_RULE_TXT[k2]}</button>`).join('')}</div><p>เล่นออนไลน์จะใช้กติกาของคนเปิดห้อง</p><h3>ความเก่งของบอท</h3><div class="gm-lv" role="group" aria-label="ความเก่งของบอท">${['ง่าย', 'ปกติ', 'เก่ง'].map((t, i) => `<button type="button" data-plv="${i}" class="${i === pcLv() ? 'on' : ''}">${t}</button>`).join('')}</div><p>บอทแต่ละตัวมีนิสัยต่างกัน ใจดีเล่นสบาย ๆ ขี้แกล้งชอบเล่นงานเรา เซียนจำไพ่และจับไว</p><div class="ms-prebtn"><button type="button" class="gm-btn" data-pq>ภารกิจรายวัน</button><button type="button" class="gm-btn" data-pme>ตัวละครของฉัน</button><button type="button" class="gm-btn" data-prk>อันดับสัปดาห์</button></div></section>` : ''}
    ${k === 'ms' ? `<section class="gm-mode ms-pre"><h3>จำนวนรอบ</h3><div class="gm-lv" role="group" aria-label="จำนวนรอบ">${[15, 25, 50, 0].map(r => `<button type="button" data-rounds="${r}" class="${r === msRoundsPref() ? 'on' : ''}">${r ? r + ' รอบ' : 'ไม่จำกัด'}</button>`).join('')}</div><p>ไม่จำกัดรอบ เล่นยาวจนมีคนชนะหรือล้มละลายหมด กดจบเกมนับทรัพย์สินได้ตลอด เหมาะกับนัดเล่นวันหยุด</p><div class="ms-prebtn"><button type="button" class="gm-btn" data-fidx>สมุดการ์ดดวง</button><button type="button" class="gm-btn" data-stat>สถิติและเหรียญ</button><button type="button" class="gm-btn" data-rank>อันดับสัปดาห์นี้</button></div></section>` : ''}
    <section class="gm-mode"><h3>เล่นกับบอท</h3>${lv}${bots}<button type="button" class="gm-btn main" data-m="bot">เริ่มเล่น</button></section>
    ${k === 'dc' ? dcMenuHtml() : ''}${!multi && k !== 'dc' ? '<section class="gm-mode"><h3>2 คนในเครื่องเดียว</h3><p>ผลัดกันเดินบนมือถือเครื่องนี้</p><button type="button" class="gm-btn" data-m="local">เริ่มเล่น</button></section>' : ''}
    <section class="gm-mode on"><h3>ออนไลน์กับเพื่อน</h3><p>${multi ? (k === 'ms' ? 'สร้างห้องแล้วส่งรหัสให้เพื่อน เล่นได้ถึง 4 คน' : 'สร้างห้องแล้วส่งรหัสให้เพื่อน เล่นได้ถึง 5 คน') : 'สร้างห้องแล้วส่งรหัสให้เพื่อน 1 คน'} เล่นคนละเครื่องได้เลย</p><button type="button" class="gm-btn main" data-m="host">สร้างห้อง</button><button type="button" class="gm-btn" data-m="join">เข้าห้องเพื่อน</button></section>`;
  const hb = body.querySelector('[data-help]'); if (hb) hb.onclick = () => openHelp(k);
  dcMenuBind(body);
  const lk = body.querySelector('[data-lk]'); if (lk) lk.onclick = () => { gSfx('tap'); lookPicker(() => menu(k)); };
  let level = 1, nb = 3;
  body.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { level = +b.dataset.lv; body.querySelectorAll('[data-lv]').forEach(x => x.classList.toggle('on', x === b)); gSfx('tap'); });
  body.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { pcSetPref('dutyPcGoal', b.dataset.goal); body.querySelectorAll('[data-goal]').forEach(x => x.classList.toggle('on', x === b)); gSfx('tap'); });
  body.querySelectorAll('[data-plv]').forEach(b => b.onclick = () => { pcSetPref('dutyPcLv', b.dataset.plv); body.querySelectorAll('[data-plv]').forEach(x => x.classList.toggle('on', x === b)); gSfx('tap'); });
  { const q = body.querySelector('[data-pq]'); if (q) q.onclick = pcQuestSheet; const m = body.querySelector('.pcx-pre [data-pme]'); if (m) m.onclick = pcMeSheet; const r = body.querySelector('[data-prk]'); if (r) r.onclick = pcRankSheet; }
  body.querySelectorAll('[data-rule]').forEach(b => b.onclick = () => { const R0 = pcRules(); R0[b.dataset.rule] = !R0[b.dataset.rule]; pcSetPref('dutyPcRules', JSON.stringify(R0)); b.classList.toggle('on', R0[b.dataset.rule]); gSfx('tap'); });
  body.querySelectorAll('[data-rounds]').forEach(b => b.onclick = () => { msSetPref('dutyMsRounds', b.dataset.rounds); body.querySelectorAll('[data-rounds]').forEach(x => x.classList.toggle('on', x === b)); gSfx('tap'); });
  { const sb = body.querySelector('.ms-pre [data-stat]'); if (sb) sb.onclick = msStatsSheet; const rb = body.querySelector('.ms-pre [data-rank]'); if (rb) rb.onclick = msRankSheet; const fi = body.querySelector('.ms-pre [data-fidx]'); if (fi) fi.onclick = msFortIndex; }
  body.querySelectorAll('[data-nb]').forEach(b => b.onclick = () => { nb = +b.dataset.nb; body.querySelectorAll('[data-nb]').forEach(x => x.classList.toggle('on', x === b)); gSfx('tap'); });
  body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { gSfx('tap'); const m = b.dataset.m;
    if (m === 'bot') startLocal(k, 'bot', {level, nb});
    else if (m === 'local') startLocal(k, 'local', {});
    else if (m === 'host') hostRoom(k);
    else joinForm(); });
}
function startLocal(k, mode, o){
  const names = (k === 'pc' || k === 'bm' || k === 'ms') ? [myName()].concat(['น้องชมพู','น้องฟ้า','น้องเหลือง','น้องเขียว'].slice(0, o.nb)) : mode === 'bot' ? [myName(), 'บอท' + ['ง่าย','กลาง','เก่ง'][o.level]] : ['ฝั่งชมพู', 'ฝั่งฟ้า'];
  pcBuildMode = mode; dcBuildLv = o.level == null ? 1 : o.level; S = {k, mode, me:0, names, level:o.level || 0, st:newState(k, names.length), sel:null}; pcBuildMode = null;
  play();
}
function newState(k, n){ if (k === 'dc') return dcNew(pcBuildMode ? {mode:pcBuildMode, fresh:1} : {mode:S && S.mode}); return k === 'ck' ? CK.init() : k === 'mk' ? MK.init() : k === 'bm' ? BM.init(n) : k === 'ms' ? MS.init(n, msRoundsPref()) : pcDecorate(PC.init(n, {goal:pcGoal(), rules:pcRules()})); }
function play(){ if (!S) return; if (S.k === 'dc') dcView(); else if (S.k === 'pc') cardsView(); else if (S.k === 'bm') bmView(); else if (S.k === 'ms') msView(); else boardView(); }
function actor(){ const s = S.st; return S.k === 'bm' && s.place ? s.place.who : s.turn; }
function isBotTurn(){ if (!(S && S.mode === 'bot' && S.st.winner == null)) return false; if (S.k === 'dc') return S.st.phase === 'play' && S.st.turn === 1 && !S.st.resp; if (S.k === 'pc') return S.st.phase === 'play' && (actor() !== 0 || (S.st.risk === 0 && S.pxCatchTry !== S.st.seq)); return (S.k === 'bm' || S.k === 'ms') ? actor() !== 0 : S.st.turn === 1; }
function scheduleBot(){
  clearTimeout(botTimer); if (!isBotTurn()) return;
  botTimer = setTimeout(() => {
    if (!isBotTurn()) return;
    if (S.k === 'bm') { const w = actor(), b = BM.bot(S.st, w); let ns = b.a === 'put' ? BM.putBack(S.st, w, b.pos) : b.a === 'play' ? BM.play(S.st, w, b.ids, b.target) : BM.draw(S.st, w); if (!ns) ns = BM.draw(S.st, w); if (ns) commit(ns); return; }
    if (S.k === 'ms') { const w = S.st.turn, b = MS.bot(S.st, w); let ns = b.a === 'pay' ? MS.payJail(S.st, w, S.names) : b.a === 'decide' ? MS.decide(S.st, w, b.yes, S.names) : b.a === 'fly' ? MS.fly(S.st, w, b.i, S.names) : b.a === 'quake' ? MS.quake(S.st, w, b.i, S.names) : b.a === 'sell' ? MS.sell(S.st, w, b.i, S.names) : MS.roll(S.st, w, S.names); if (!ns) ns = MS.roll(S.st, w, S.names) || MS.decide(S.st, w, false, S.names); if (ns) commit(ns); return; }
    if (S.k === 'dc') { if (S.st.resp) return; if (S.dcBusy) { scheduleBot(); return; } const b = DC.bot(S.st, 1), ns = DC.act(S.st, 1, b) || DC.end(S.st, 1); if (ns) commit(ns); return; }
    if (S.k === 'pc') {
      const st = S.st; if (st.risk === 0 && S.pxCatchTry !== st.seq) { S.pxCatchTry = st.seq; const by0 = st.turn !== 0 ? st.turn : 1, cp = {kind:.3, tease:.8, pro:.95}[st.pers && st.pers[by0]] || .75; if (Math.random() < cp) { const by = by0; const ns = PC.catch(st, by); if (ns) { commit(ns); return; } } if (st.turn === 0) return; }
      const w = st.turn, b = PC.bot(st, w); if (b.a === 'wait') return;
      const ns = b.a === 'play' ? PC.play(st, w, b.id, b.color) : b.a === 'draw' ? PC.drawOne(st, w) : b.a === 'take' ? PC.take(st, w) : b.a === 'chal' ? PC.challenge(st, w) : b.a === 'call' ? PC.call(st, w) : PC.pass(st, w);
      if (ns) commit(ns); else { const n2 = PC.drawOne(st, w) || PC.take(st, w) || PC.pass(st, w); if (n2) commit(n2); } return; }
    const E = S.k === 'ck' ? CK : MK, d = S.k === 'ck' ? [3, 5, 7][S.level] : [1, 2, 3][S.level];
    let m = botPick(E, S.st, d); if (S.level === 0 && Math.random() < .35) { const ms = E.moves(S.st); m = ms[Math.floor(Math.random() * ms.length)]; }
    commit(E.apply(S.st, m));
  }, S.k === 'dc' ? 750 : S.k === 'ms' ? Math.max(900, (S.msDelay || 0) + 700) : S.k === 'pc' ? (S.st.rules && S.st.rules.fast ? .6 : 1) * (S.st.risk === 0 ? 1900 : S.st.risk != null ? 2600 : (S.st.ev && S.st.ev.k === 'deal' ? 2200 : S.st.ev && S.st.ev.k === 'play' && S.st.ev.card && typeof S.st.ev.card.v !== 'number' && S.st.ev.card.v !== 'W' ? (S.st.ev.card.v === 'P' && S.st.ev.who === S.me ? 3900 : S.st.ev.card.v === 'R' ? 2700 : 1900) : 1100)) : S.k === 'bm' ? 1000 : 550);
}
function commit(ns){
  if (S.mode === 'online') { pushState(ns); return; }
  S.st = ns; S.sel = null; play();
}
/* ---------- กระดาน ---------- */
/* เอฟเฟกต์บนกระดาน */
const gbXY = (sq, flip) => { let r = sq >> 3, c = sq & 7; if (flip) { r = 7 - r; c = 7 - c; } return {x:(c + .5) * 12.5, y:(r + .5) * 12.5}; };
function gbAdd(cls, sq, flip, html, life, vars){ const F = gRoot && gRoot.querySelector('#gbFx'); if (!F) return; const p = sq == null ? {x:50, y:50} : gbXY(sq, flip), d = document.createElement('div'); d.className = 'gbf ' + cls; d.style.left = p.x + '%'; d.style.top = p.y + '%'; if (vars) Object.entries(vars).forEach(([a, b]) => d.style.setProperty(a, b)); d.innerHTML = html || ''; F.appendChild(d); setTimeout(() => d.remove(), life || 900); }
function gbSpark(sq, flip, n, col){ for (let i = 0; i < n; i++) gbAdd('gbpt', sq, flip, '', 700, {'--a':(i * 360 / n + Math.random() * 30) + 'deg', '--d':(18 + Math.random() * 16) + 'px', '--c':col}); }
function gbCapFx(L, flip){
  const n = L.caps.length, hopT = L.path && L.path.length > 2 ? 260 : 0;
  L.caps.forEach((q, i) => setTimeout(() => { gbAdd('gbring', q, flip, '', 600); gbSpark(q, flip, 9, ['#FF8FB8', '#FFE36E', '#8EC5FF'][i % 3]); gbAdd('gbstar', q, flip, '<svg viewBox="0 0 24 24"><path d="M12 1l3 7 8 .8-6 5.4 1.8 7.8L12 18l-6.8 4 1.8-7.8-6-5.4L9 8z" fill="#FFE36E" stroke="#fff" stroke-width="1.2"/></svg>', 800); }, hopT * (i + 1)));
  const w = n >= 4 ? 'กินรวด!!' : n === 3 ? 'กินสาม!' : n === 2 ? 'กินคู่!' : ['ฮั่นแน่!', 'งับ!', 'กินแล้ว!'][Math.floor(Math.random() * 3)];
  setTimeout(() => { gbAdd('gbword' + (n >= 2 ? ' big' : ''), L.to, flip, `<b>${w}</b>`, 1100); if (n >= 2) { const B = gRoot && gRoot.querySelector('#gbB'); if (B) { B.classList.remove('gbshk'); void B.offsetWidth; B.classList.add('gbshk'); } gVib([30, 40, 30]); } }, hopT * n + 80);
}
function gbPromoFx(sq, flip){
  gbAdd('gbcrown', sq, flip, `<svg viewBox="0 0 40 30"><path d="M3 26 L6 8 L14 16 L20 3 L26 16 L34 8 L37 26z" fill="#FFD23F" stroke="#C78A10" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="18" r="3" fill="#FF6FA0"/></svg>`, 1000);
  gbSpark(sq, flip, 12, '#FFD23F'); gbAdd('gbword big gold', sq, flip, '<b>เข้าฮอส!</b>', 1200); gSfx('win');
}
function lookPicker(onDone){
  const P = ckPref(), b = document.createElement('div'); b.className = 'gm-end ck-look';
  const draw = () => { b.innerHTML = `<div class="gm-endc"><b>แต่งกระดาน</b><h4>ธีมกระดาน</h4><div class="ck-ths">${CK_THEMES.map(([k, n]) => `<button type="button" data-th="${k}" class="${P.th === k ? 'on' : ''}"><span class="ck-sw th-${k}"><i></i><i></i><i></i><i></i></span><small>${n}</small></button>`).join('')}</div>
    <h4>ชุดตัวหมาก</h4><div class="ck-sets">${CK_SETS.map(([k, n]) => `<button type="button" data-set="${k}" class="${P.set === k ? 'on' : ''}"><span>${svgCheckerSet(0, false, k)}${svgCheckerSet(1, true, k)}</span><small>${n}</small></button>`).join('')}</div>
    <button type="button" class="gm-btn main" data-ok>เสร็จแล้ว</button></div>`;
    b.querySelectorAll('[data-th]').forEach(x => x.onclick = () => { P.th = x.dataset.th; ckSave(P); gSfx('tap'); draw(); });
    b.querySelectorAll('[data-set]').forEach(x => x.onclick = () => { P.set = x.dataset.set; ckSave(P); gSfx('tap'); draw(); });
    b.querySelector('[data-ok]').onclick = () => { b.remove(); onDone && onDone(); }; };
  draw(); gRoot.appendChild(b);
}
function boardView(){
  const k = S.k, E = k === 'ck' ? CK : MK, st_ = S.st, flip = S.mode === 'online' ? S.me === 1 : false;
  let body = gRoot && gRoot.querySelector('.gb-wrap') ? gRoot.querySelector('.gm-body') : null;
  if (!body) {
    body = gShell(GAMES[k].t, S.mode === 'online' ? 'ห้อง ' + S.room : S.mode === 'bot' ? 'เล่นกับบอท' : '2 คนในเครื่องเดียว', () => { if (S && S.mode === 'online' && S.st && S.st.winner == null && !confirm('ออกจากเกมนี้ใช่ไหม')) return; hub(); });
    body.innerHTML = `<div class="gb-bar top" id="gbTop"></div><div class="gb-wrap"><div class="gb-board ${k}${k === 'ck' ? ' th-' + ckPref().th : ''}" id="gbB">${Array.from({length:64}, (_, i) => { const r = i >> 3, c = i & 7; return `<div class="gb-sq${(r + c) % 2 ? ' dk' : ''}" data-sq="${flip ? 63 - i : i}"></div>`; }).join('')}<div class="gb-pcs" id="gbP"></div><div class="gb-fx" id="gbFx"></div></div></div><div class="gb-bar bot" id="gbBot"></div><p class="gb-msg" id="gbMsg"></p><div class="gb-acts" id="gbActs"></div>`;
    body.querySelectorAll('[data-sq]').forEach(e => e.onclick = () => tapSq(+e.dataset.sq));
  }
  const pos = sq => { let r = sq >> 3, c = sq & 7; if (flip) { r = 7 - r; c = 7 - c; } return `translate(${c * 100}%, ${r * 100}%)`; };
  // ตัวหมาก
  const P = body.querySelector('#gbP'), seen = new Set();
  st_.b.forEach((p, i) => { if (!p) return; seen.add(String(p.id));
    let el = P.querySelector(`[data-pid="${p.id}"]`);
    const html = k === 'ck' ? svgCheckerSet(p.s, p.k, ckPref().set) : svgMakruk(p.t, p.s), sig = k === 'ck' ? p.s + (p.k ? 'k' : '') : p.s + p.t;
    if (!el) { el = document.createElement('div'); el.className = 'gb-pc'; el.dataset.pid = p.id; el.style.transform = pos(i); el.innerHTML = `<div class="gb-in">${html}</div>`; el.dataset.sig = sig; P.appendChild(el); }
    else if (el.dataset.sig !== sig) { el.dataset.sig = sig; el.querySelector('.gb-in').innerHTML = html; el.classList.add('promo'); setTimeout(() => el.classList.remove('promo'), 900); if (k === 'ck' && p.k) setTimeout(() => gbPromoFx(i, flip), 500); }
    el.dataset.sq = i; el.classList.toggle('mine', canControl() && p.s === st_.turn);
    el.classList.toggle('sel', S.sel === i);
    el.classList.toggle('chk', k === 'mk' && p.t === 'K' && st_.check && p.s === st_.turn);
  });
  P.querySelectorAll('.gb-pc').forEach(el => { if (!seen.has(el.dataset.pid)) { el.classList.add('gone'); setTimeout(() => el.remove(), 450); } });
  // เดินทีละช่องให้เห็นการกระโดด
  const L = st_.last, anim = L && S.animSeq !== JSON.stringify(L);
  st_.b.forEach((p, i) => { if (!p) return; const el = P.querySelector(`[data-pid="${p.id}"]`);
    if (anim && i === L.to && k === 'ck' && L.path && L.path.length > 2) { let n = 1; const hop = () => { if (n >= L.path.length) return; el.style.transform = pos(L.path[n]); n++; setTimeout(hop, 260); }; hop(); }
    else el.style.transform = pos(i); });
  if (anim) { S.animSeq = JSON.stringify(L); if (L.caps && L.caps.length) { gSfx('pop'); gVib(30); if (k === 'ck') gbCapFx(L, flip); } else gSfx('tap');
    if (k === 'ck' && L.path && L.path.length > 2) L.path.slice(1).forEach((q, n) => setTimeout(() => gbSpark(q, flip, 4, '#FFE36E'), 260 * n + 120)); }
  // ช่องที่เดินได้ ช่องล่าสุด
  const ms = canControl() && st_.winner == null ? E.moves(st_) : [], from = m => k === 'ck' ? m.path[0] : m[0], to = m => k === 'ck' ? m.path[m.path.length - 1] : m[1];
  const movable = new Set(ms.map(from)), targets = S.sel != null ? ms.filter(m => from(m) === S.sel) : [];
  body.querySelectorAll('[data-sq]').forEach(e => { const q = +e.dataset.sq;
    e.classList.toggle('last', !!(L && (q === L.from || q === L.to)));
    e.classList.toggle('can', movable.has(q) && S.sel == null && k === 'ck' && ms[0] && ms[0].caps.length > 0);
    e.classList.toggle('tgt', targets.some(m => to(m) === q));
    e.classList.toggle('tcap', targets.some(m => to(m) === q && (k === 'ck' ? m.caps.length : !!st_.b[q]))); });
  // แถบผู้เล่น
  const bar = (side, el) => { const nm = S.names[side] || (side ? 'ฝั่งฟ้า' : 'ฝั่งชมพู'), left = st_.b.filter(p => p && p.s === side).length, turn = st_.turn === side && st_.winner == null;
    el.innerHTML = `<span class="gb-av">${k === 'ck' ? svgCheckerSet(side, false, ckPref().set) : svgMakruk('K', side)}</span><span><b>${gEsc(nm)}</b><small>${k === 'ck' ? 'เหลือ ' + left + ' ตัว' : (st_.check && st_.turn === side ? 'โดนรุก!' : 'หมาก ' + left + ' ตัว')}</small></span>${turn ? '<em>ตานี้</em>' : ''}`; el.classList.toggle('turn', turn); };
  const meSide = S.mode === 'online' ? S.me : 0;
  body.querySelector('#gbTop').dataset.seat = 1 - meSide; body.querySelector('#gbBot').dataset.seat = meSide; bar(1 - meSide, body.querySelector('#gbTop')); bar(meSide, body.querySelector('#gbBot'));
  const msg = body.querySelector('#gbMsg');
  msg.textContent = st_.winner != null ? '' : isBotTurn() ? 'บอทกำลังคิด...' : S.mode === 'online' && st_.turn !== S.me ? `รอ ${S.names[st_.turn] || 'เพื่อน'} เดิน` : k === 'ck' && ms[0] && ms[0].caps.length ? 'มีตัวให้กิน ต้องกินนะ' : k === 'mk' && st_.check ? 'ขุนโดนรุก หนีให้ทัน' : S.mode === 'local' ? `ตา${st_.turn ? 'ฝั่งฟ้า' : 'ฝั่งชมพู'}เดิน` : 'ตาของคุณ แตะหมากแล้วแตะช่องที่จะเดิน';
  const acts = body.querySelector('#gbActs');
  acts.innerHTML = st_.winner == null && S.mode === 'online' && (S.k === 'ck' || S.k === 'mk') ? '<button type="button" class="gm-btn sm" data-resign>ยอมแพ้</button>' : st_.winner == null && S.mode !== 'online' ? '<button type="button" class="gm-btn sm" data-new>เริ่มใหม่</button>' : '';
  if (k === 'ck') { acts.insertAdjacentHTML('afterbegin', '<button type="button" class="bm-say" data-look><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" fill="currentColor"/><circle cx="7.5" cy="11" r="1.5" fill="#fff"/><circle cx="10" cy="7" r="1.5" fill="#fff"/><circle cx="15" cy="7.5" r="1.5" fill="#fff"/></svg>แต่งกระดาน</button>'); acts.querySelector('[data-look]').onclick = () => lookPicker(() => { const B = gRoot.querySelector('#gbB'); B.className = B.className.replace(/th-\w+/, 'th-' + ckPref().th); B.querySelectorAll('.gb-pc').forEach(e => { e.dataset.sig = ''; }); boardView(); }); }
  if (S.mode !== 'local') { acts.insertAdjacentHTML('beforeend', '<button type="button" class="bm-say" data-say><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="currentColor"/></svg>แซว</button>'); acts.querySelector('[data-say]').onclick = sayMenu; }
  const rs = acts.querySelector('[data-resign]'); if (rs) rs.onclick = () => { if (confirm('ยอมแพ้ใช่ไหม')) commit(Object.assign({}, S.st, {winner:1 - S.me, resign:true})); };
  const nw = acts.querySelector('[data-new]'); if (nw) nw.onclick = () => { if (confirm('เริ่มเกมใหม่ใช่ไหม')) { S.st = k === 'ck' ? CK.init() : MK.init(); S.sel = null; S.animSeq = null; gRoot.querySelector('#gbP').innerHTML = ''; play(); } };
  if (st_.winner != null) endPop(); else scheduleBot();
}
function canControl(){ if (!S || S.st.winner != null) return false; if (S.mode === 'local') return true; if (S.mode === 'bot') return S.st.turn === 0; return S.st.turn === S.me; }
function tapSq(q){
  if (!canControl()) return; const k = S.k, E = k === 'ck' ? CK : MK, st_ = S.st, ms = E.moves(st_);
  const from = m => k === 'ck' ? m.path[0] : m[0], to = m => k === 'ck' ? m.path[m.path.length - 1] : m[1];
  if (S.sel != null) { const m = ms.find(m => from(m) === S.sel && to(m) === q); if (m) { S.sel = null; commit(E.apply(st_, m)); return; } }
  if (ms.some(m => from(m) === q)) { S.sel = S.sel === q ? null : q; gSfx('tap'); boardView(); return; }
  if (st_.b[q] && st_.b[q].s === st_.turn) { gToast(k === 'ck' ? 'ต้องเดินตัวที่กินได้ก่อนนะ' : 'ตัวนี้ยังเดินไม่ได้'); const el = gRoot.querySelector(`.gb-pc[data-sq="${q}"]`); if (el) { el.classList.add('no'); setTimeout(() => el.classList.remove('no'), 400); } }
  S.sel = null; boardView();
}
function endPop(){
  if (!gRoot || gRoot.querySelector('.gm-end')) return;
  const w = S.st.winner, iWin = S.mode === 'local' ? null : ((S.k === 'pc' || S.k === 'bm' || S.k === 'ms') ? w === S.me : w === (S.mode === 'online' ? S.me : 0));
  const title = w === 'draw' ? 'เสมอกัน' : S.mode === 'local' ? `ฝั่ง${w ? 'ฟ้า' : 'ชมพู'}ชนะ!` : iWin ? 'ชนะแล้ว เก่งมาก!' : `${S.names[w] || 'เพื่อน'} ชนะ`;
  if (iWin || S.mode === 'local') { try { confettiBurst(); } catch(e){} gSfx('win'); } else gSfx('pop');
  if (iWin) { try { const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), w = JSON.parse(localStorage.getItem('dutyRpgWin') || 'null'); localStorage.setItem('dutyRpgWin', JSON.stringify({d:k, n:(w && w.d === k ? w.n : 0) + 1})); } catch(e){} }
  const box = document.createElement('div'); box.className = 'gm-end';
  box.innerHTML = `<div class="gm-endc">${S.k === 'ms' ? `<span class="ms-endtk">${msToken(w)}</span>` : S.k === 'pc' ? pcEndHero() + pcEndExtra() : S.k === 'bm' ? svgBm({k:'fix'}) : S.k === 'ck' ? svgChecker(w === 1 ? 1 : 0, true) : svgMakruk('K', w === 1 ? 1 : 0)}<b>${gEsc(title)}</b>${S.st.resign ? '<small>อีกฝ่ายยอมแพ้</small>' : ''}${S.k === 'ms' ? msEndRecord() + (S.st.winBy ? '' : '<small class="ms-rk">นับทรัพย์สินรวม เงินสด ที่ดิน และตึก</small>') + msRank() : ''}
    <button type="button" class="gm-btn main" data-again>${S.mode === 'online' ? (S.host ? 'เล่นอีกตา' : 'รอเจ้าของห้องเริ่มตาใหม่') : 'เล่นอีกตา'}</button><button type="button" class="gm-btn" data-out>กลับหน้าเกม</button></div>`;
  setTimeout(() => { if (gRoot) gRoot.appendChild(box); }, 700);
  box.querySelector('[data-out]').onclick = () => hub();
  box.querySelector('[data-again]').onclick = () => {
    if (S.mode === 'online') { if (S.host) restartOnline(); return; }
    box.remove(); S.st = newState(S.k, S.names.length); S.sel = null; S.bmSeq = null; S.animSeq = null; S.msShown = null; const MW = gRoot.querySelector('.ms-wrap'); if (MW) MW.remove(); const P = gRoot.querySelector('#gbP'); if (P) P.innerHTML = ''; play(); };
}
/* ---------- ไพ่ชมพู ---------- */
function cardsView(){
  const st_ = S.st, me = S.me, body0 = gRoot && gRoot.querySelector('.pc-table');
  const body = body0 ? gRoot.querySelector('.gm-body') : gShell('ไพ่ชมพู', S.mode === 'online' ? 'ห้อง ' + S.room : 'เล่นกับบอท', () => { if (S && S.st.winner == null && !confirm('ออกจากเกมนี้ใช่ไหม')) return; hub(); });
  if (!body0) body.innerHTML = `<div class="pc-table"><div class="pc-opps" id="pcOpp"></div><div class="pc-mid"><button type="button" class="pc-deck" id="pcDeck" aria-label="จั่วไพ่">${svgCardBack()}<span id="pcDeckN"></span></button><div class="pc-pile" id="pcPile"></div><div class="pc-dir" id="pcDir"></div></div><div class="pc-log" id="pcLog"></div><p class="pc-msg" id="pcMsg"></p><div class="pc-info" id="pcInfo"></div><div class="pc-hand" id="pcHand" data-seat="${S.me}"></div><div class="pc-acts" id="pcActs"></div></div>`;
  // คู่แข่ง
  const order = []; for (let k = 1; k < st_.n; k++) order.push((me + k) % st_.n);
  body.querySelector('#pcOpp').innerHTML = order.map(i => `<div class="pc-op${st_.turn === i && st_.winner == null ? ' turn' : ''}" data-seat="${i}"><span class="pc-oc">${svgCardBack()}<b>${st_.hands[i].length}</b></span><small>${gEsc(S.names[i] || 'ผู้เล่น ' + (i + 1))}</small>${st_.hands[i].length === 1 ? '<em>ชมพู!</em>' : ''}</div>`).join('');
  // กลางโต๊ะ
  const top = st_.pile[st_.pile.length - 1], pile = body.querySelector('#pcPile');
  if (pile.dataset.seq !== String(st_.seq)) {
    pile.dataset.seq = st_.seq;
    const el = document.createElement('div'); el.className = 'pc-top'; el.style.setProperty('--r', ((st_.seq * 37) % 24 - 12) + 'deg'); el.innerHTML = svgCard(top);
    pile.appendChild(el); while (pile.children.length > 4) pile.firstElementChild.remove();
  }
  body.querySelector('#pcDir').innerHTML = `<span class="pc-ring" style="--c:${CARD_COL[st_.color] ? CARD_COL[st_.color].bg : '#ccc'}"><i class="${st_.dir < 0 ? 'ccw' : ''}">⟳</i></span><small>สี${CARD_COL[st_.color] ? CARD_COL[st_.color].n : ''}</small>`;
  body.querySelector('#pcDeckN').textContent = st_.deck.length;
  // มือเรา
  const myTurn = st_.turn === me && st_.winner == null && (S.mode !== 'bot' || me === 0);
  const hand = st_.hands[me] || [], hd = body.querySelector('#pcHand');
  const had = S.handIds || new Set(); let ni = 0;
  if (S.pcSel != null && !hand.some(c => c.id === S.pcSel)) S.pcSel = null;
  hd.innerHTML = hand.map((c, i) => { const ok = myTurn && PC.canPlay(st_, c), nw = !had.has(c.id); return `<button type="button" class="pc-c${ok ? ' ok' : ''}${nw ? ' new' : ''}${S.pcSel === c.id ? ' sel' : ''}" data-cid="${c.id}" style="--i:${nw ? ni++ : 0};--n:${hand.length}" aria-label="${c.c >= 0 ? 'สี' + CARD_COL[c.c].n + ' ' : ''}${cardLabel(c.v)}">${svgCard(c)}</button>`; }).join('');
  S.handIds = new Set(hand.map(c => c.id));
  const doPlay = c => { S.pcSel = null;
    if (c.c === -1) pickColor(col => { const ns = PC.play(S.st, me, c.id, col); if (ns) { gSfx('pop'); commit(ns); } });
    else { const ns = PC.play(st_, me, c.id); if (ns) { gSfx('pop'); commit(ns); } } };
  /* แตะครั้งแรก = ดูว่าไพ่ใบนี้คืออะไร แตะซ้ำหรือกดปุ่ม = ลงไพ่ */
  const info = body.querySelector('#pcInfo');
  const showInfo = c => {
    if (!c) { info.innerHTML = myTurn && !st_.drew ? '<p class="pc-ih">แตะไพ่ในมือเพื่อดูว่าใบนั้นทำอะไรได้ ใบที่ยกขึ้นคือใบที่ลงได้</p>' : ''; return; }
    const ok = myTurn && PC.canPlay(st_, c), why = !myTurn ? 'ยังไม่ถึงตาเรา รอก่อนนะ' : ok ? '' : pcWhyNot(st_, c);
    info.innerHTML = `<div class="pc-ic"><span class="pc-im">${svgCard(c)}</span><div><b>${gEsc(pcName(c))}</b><small>${gEsc(pcEffect(c))}</small>${why ? `<em class="no">${gEsc(why)}</em>` : ''}</div>${ok ? '<button type="button" class="gm-btn main sm" data-playsel>ลงใบนี้</button>' : ''}</div>`;
    const pb = info.querySelector('[data-playsel]'); if (pb) pb.onclick = () => doPlay(c);
  };
  showInfo(hand.find(c => c.id === S.pcSel));
  hd.querySelectorAll('[data-cid]').forEach(b => b.onclick = () => {
    const c = hand.find(x => x.id === +b.dataset.cid); if (!c) return;
    if (S.pcSel === c.id && myTurn && PC.canPlay(st_, c)) { doPlay(c); return; }
    S.pcSel = c.id; gSfx('tap'); hd.querySelectorAll('[data-cid]').forEach(x => x.classList.toggle('sel', x === b)); showInfo(c);
    if (myTurn && !PC.canPlay(st_, c)) { b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 400); }
  });
  pile.onclick = () => { const t = st_.pile[st_.pile.length - 1]; info.innerHTML = `<div class="pc-ic"><span class="pc-im">${svgCard(t)}</span><div><b>ใบกลางโต๊ะ: ${gEsc(pcName(t))}</b><small>ตอนนี้ต้องลงสี${CARD_COL[st_.color] ? CARD_COL[st_.color].n : ''} หรือไพ่${typeof t.v === 'number' ? 'เลข ' + t.v : gEsc(cardLabel(t.v))}เหมือนกัน หรือใบเปลี่ยนสี</small></div></div>`; S.pcSel = null; hd.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); };
  /* เล่าว่าเพิ่งเกิดอะไรขึ้น */
  const lg = body.querySelector('#pcLog'), E = st_.ev;
  if (E && lg.dataset.seq !== String(E.seq)) { lg.dataset.seq = E.seq; const nm = i => i === me ? 'คุณ' : (S.names[i] || 'ผู้เล่น ' + (i + 1));
    const t = E.k === 'draw' ? `${nm(E.who)} จั่วไพ่ 1 ใบ ลงไม่ได้ เลยผ่าน` : E.k === 'drawok' ? `${nm(E.who)} จั่วไพ่ 1 ใบ` : E.k === 'pass' ? `${nm(E.who)} ไม่ลง ผ่านตา`
      : `${nm(E.who)} ลง ${pcName(E.card)}` + (E.card.v === 'D2' ? ` ${nm(E.vic)} ต้องจั่ว 2 ใบ และโดนข้ามตา` : E.card.v === 'W4' ? ` เปลี่ยนเป็นสี${CARD_COL[E.card.c].n} ${nm(E.vic)} ต้องจั่ว 4 ใบ และโดนข้ามตา` : E.card.v === 'W' ? ` เปลี่ยนเป็นสี${CARD_COL[E.card.c].n}` : E.card.v === 'S' ? ` ${nm(E.vic)} โดนข้ามตา` : E.card.v === 'T' ? (st_.n === 2 ? ` ได้เล่นต่ออีกตา` : ' ทิศการเล่นกลับด้าน') : '');
    S.pcLog = (S.pcLog || []).concat({t, hot:E.k === 'play' && typeof E.card.v !== 'number', me:E.vic === me && E.k === 'play' && E.card.v !== 'T'}).slice(-3);
    lg.innerHTML = S.pcLog.map((x, i, a) => `<span class="${x.hot ? 'hot' : ''}${x.me ? ' me' : ''}${i === a.length - 1 ? ' new' : ''}">${gEsc(x.t)}</span>`).join('');
    if ((E.vic === me) && (E.card.v === 'D2' || E.card.v === 'W4' || E.card.v === 'S')) gVib([40, 30, 40]); }
  if (!S.pcTip) { S.pcTip = 1; let seen = false; try { seen = localStorage.getItem('dutyPcTip') === '1'; } catch(e){} if (!seen) pcCoach(); }
  const deck = body.querySelector('#pcDeck');
  deck.classList.toggle('ok', myTurn && !st_.drew);
  deck.onclick = () => { if (!myTurn || st_.drew) return; const ns = PC.drawOne(S.st, me); if (ns) { gSfx('tap'); commit(ns); } };
  const acts = body.querySelector('#pcActs');
  acts.innerHTML = (myTurn && st_.drew ? '<button type="button" class="gm-btn sm" data-pass>ไม่ลง ผ่าน</button>' : '') + '<button type="button" class="bm-say" data-hp>วิธีเล่น</button><button type="button" class="bm-say" data-say><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="currentColor"/></svg>แซว</button>';
  acts.querySelector('[data-say]').onclick = sayMenu; acts.querySelector('[data-hp]').onclick = () => openHelp('pc');
  const ps = acts.querySelector('[data-pass]'); if (ps) ps.onclick = () => { const ns = PC.pass(S.st, me); if (ns) commit(ns); };
  const who = st_.turn, nm = S.names[who] || 'ผู้เล่น';
  body.querySelector('#pcMsg').textContent = st_.winner != null ? '' : myTurn ? (st_.drew ? 'จั่วได้ใบที่ลงได้ จะลงเลยหรือผ่านก็ได้' : hand.some(c => PC.canPlay(st_, c)) ? 'ตาของคุณ เลือกไพ่ที่ยกขึ้นมา' : 'ไม่มีไพ่ลงได้ แตะกองไพ่เพื่อจั่ว') : `ตาของ ${nm}`;
  if (st_.shout != null && S.shoutSeq !== st_.seq) { S.shoutSeq = st_.seq; shout(S.names[st_.shout] || ''); }
  if (st_.winner != null) endPop(); else scheduleBot();
}
function pcName(c){ const col = c.c >= 0 && CARD_COL[c.c] ? 'สี' + CARD_COL[c.c].n : ''; return c.v === 'W' ? 'ไพ่เปลี่ยนสี' + (c.c >= 0 ? ' (' + col + ')' : '') : c.v === 'W4' ? 'ไพ่ +4 เปลี่ยนสี' + (c.c >= 0 ? ' (' + col + ')' : '') : typeof c.v === 'number' ? 'เลข ' + c.v + ' ' + col : 'ไพ่' + (c.v === 'T' ? ' ' : '') + cardLabel(c.v) + ' ' + col; }
function pcEffect(c){ return c.v === 'S' ? 'คนถัดไปโดนข้าม ไม่ได้เล่นตานี้' : c.v === 'T' ? 'กลับทิศการเล่น ถ้าเล่น 2 คน เราได้เล่นต่ออีกตา' : c.v === 'D2' ? 'คนถัดไปต้องจั่ว 2 ใบ และโดนข้ามตา' : c.v === 'W' ? 'ลงได้ทุกเมื่อ แล้วเลือกสีใหม่ได้ตามใจ' : c.v === 'W4' ? 'ลงได้ทุกเมื่อ เลือกสีใหม่ และคนถัดไปต้องจั่ว 4 ใบ โดนข้ามตา' : 'ไพ่ธรรมดา ลงทับได้ถ้าสีเดียวกัน หรือเลขเดียวกับใบกลาง'; }
function pcWhyNot(st, c){ const t = st.pile[st.pile.length - 1]; return `ลงไม่ได้ ไพ่ที่ลงได้ต้องเป็นสี${CARD_COL[st.color] ? CARD_COL[st.color].n : ''} หรือ${typeof t.v === 'number' ? 'เลข ' + t.v : 'ไพ่' + cardLabel(t.v)} เหมือนใบกลาง`; }
function pcCoach(){
  const b = document.createElement('div'); b.className = 'gm-end pc-coach';
  b.innerHTML = `<div class="gm-endc"><b>เล่นเป็นใน 30 วินาที</b><ol><li><span>1</span><p>ลงไพ่ที่ <u>สีเดียวกัน</u> หรือ <u>เลขเดียวกัน</u> กับใบกลางโต๊ะ ใบที่ลงได้จะยกขึ้นมาให้เห็น</p></li><li><span>2</span><p>แตะไพ่ 1 ครั้งเพื่อดูว่าใบนั้นทำอะไรได้ แตะซ้ำหรือกด "ลงใบนี้" เพื่อลง</p></li><li><span>3</span><p>ไพ่พิเศษมีคำอธิบายเขียนไว้บนการ์ด เช่น ข้ามตา จั่ว 2 เปลี่ยนสี</p></li><li><span>4</span><p>ไม่มีใบไหนลงได้ แตะกองไพ่คว่ำเพื่อจั่ว ไพ่หมดมือก่อนชนะ</p></li></ol><button type="button" class="gm-btn main" data-ok>เข้าใจแล้ว เริ่มเลย</button></div>`;
  gRoot.appendChild(b); b.querySelector('[data-ok]').onclick = () => { try { localStorage.setItem('dutyPcTip', '1'); } catch(e){} b.remove(); };
}
function shout(nm){
  const b = document.createElement('div'); b.className = 'pc-shout'; b.innerHTML = `<b>ชมพู!</b><small>${gEsc(nm)} เหลือใบเดียว</small>`;
  document.body.appendChild(b); gSfx('win'); gVib([30, 30, 30]); setTimeout(() => b.remove(), 1600);
}
function pickColor(cb){
  const b = document.createElement('div'); b.className = 'gm-end pc-pick';
  b.innerHTML = `<div class="gm-endc"><b>เลือกสีต่อไป</b><div class="pc-cols">${CARD_COL.map((c, i) => `<button type="button" data-col="${i}" style="background:${c.bg};color:#3B2340">${c.n}</button>`).join('')}</div></div>`;
  gRoot.appendChild(b);
  b.querySelectorAll('[data-col]').forEach(x => x.onclick = () => { b.remove(); cb(+x.dataset.col); });
}
/* ---------- ไพ่ชมพู: หน้าจอใหม่ (มาสคอต พัดไพ่ ลากลง แจกไพ่ เอฟเฟกต์ นับแต้ม) ---------- */
const PC_RULE_DEF = {stack:true, chal:true, sz:false, jump:false, neo:true, fast:false, party:false};
const pcRules = () => { try { return Object.assign({}, PC_RULE_DEF, JSON.parse(localStorage.getItem('dutyPcRules') || '{}')); } catch(e) { return Object.assign({}, PC_RULE_DEF); } };
const pcGoal = () => { const v = +pcPref('dutyPcGoal', '0'); return [0, 200, 500].includes(v) ? v : 0; };
const PC_RULE_TXT = {stack:'ซ้อน +2 และ +4', chal:'ท้าไพ่ +4', sz:'ลง 7 สลับไพ่ ลง 0 ส่งต่อ', jump:'แทรกตาได้', neo:'ไพ่พิเศษใหม่ ส่อง สลับมือ +สุ่ม', fast:'โหมดสายฟ้า ลงใน 10 วิ', party:'โหมดปาร์ตี้ เริ่ม 4 ใบ'};
const pcSeatCol = i => i === 4 ? {bg:'#C9B2F5', dk:'#7E5BC9', n:'ม่วง'} : CARD_COL[[3, 0, 1, 2][i % 4]];
const pcSort = h => h.slice().sort((a, b) => { const ca = a.c < 0 ? 9 : a.c, cb = b.c < 0 ? 9 : b.c; if (ca !== cb) return ca - cb; const va = typeof a.v === 'number' ? a.v : {S:10, T:11, D2:12, P:13, X:14, R:15, W:16, W4:17}[a.v], vb = typeof b.v === 'number' ? b.v : {S:10, T:11, D2:12, P:13, X:14, R:15, W:16, W4:17}[b.v]; return va - vb; });
function pcEffect(c){ const R = S && S.st && S.st.rules || PC_RULE_DEF;
  return c.v === 'S' ? 'คนถัดไปโดนข้าม ไม่ได้เล่นตานี้' : c.v === 'T' ? 'กลับทิศการเล่น ถ้าเล่น 2 คน เราได้เล่นต่ออีกตา'
    : c.v === 'D2' ? 'คนถัดไปต้องจั่ว 2 ใบ และโดนข้ามตา' + (R.stack ? ' ถ้าเขามี +2 ซ้อนกลับมาได้' : '')
    : c.v === 'W' ? 'ลงได้ทุกเมื่อ แล้วเลือกสีใหม่ได้ตามใจ'
    : c.v === 'W4' ? 'เลือกสีใหม่ คนถัดไปต้องจั่ว 4 ใบ โดนข้ามตา' + (R.chal ? ' ถ้าเรายังมีสีที่ลงได้ เขาท้าจับโกงได้นะ' : '')
    : c.v === 'P' ? 'แอบส่องไพ่ในมือทุกคนได้ 3 วินาที แล้วตาผ่านไปตามปกติ'
    : c.v === 'X' ? 'ทุกคนส่งไพ่ทั้งมือให้คนถัดไปตามทิศ ไพ่เยอะอยู่ลงตอนนี้คุ้มสุด'
    : c.v === 'R' ? 'หมุนวงล้อ คนถัดไปจั่ว 1 ถึง 6 ใบ และโดนข้ามตา ซ้อนไม่ได้'
    : (R.sz && c.v === 7) ? 'ลงแล้วเลือกสลับไพ่ทั้งมือกับเพื่อน 1 คน' : (R.sz && c.v === 0) ? 'ลงแล้วทุกคนส่งไพ่ทั้งมือต่อให้คนถัดไป'
    : 'ไพ่ธรรมดา ลงทับได้ถ้าสีเดียวกัน หรือเลขเดียวกับใบกลาง'; }
function pcWhyNot(st, c){ if (st.pend) return `ตอนนี้ต้องลง ${st.pend.v === 'D2' ? '+2 หรือ +4' : '+4'} ซ้อน หรือกดรับจั่ว ${st.pend.n} ใบ`; if (st.drew != null && c.id !== st.drew) return 'จั่วมาแล้ว ลงได้เฉพาะใบที่เพิ่งจั่ว หรือกดผ่าน'; const t = st.pile[st.pile.length - 1]; return `ลงไม่ได้ ไพ่ที่ลงได้ต้องเป็นสี${CARD_COL[st.color] ? CARD_COL[st.color].n : ''} หรือ${typeof t.v === 'number' ? 'เลข ' + t.v : 'ไพ่' + cardLabel(t.v)} เหมือนใบกลาง`; }
/* หน้าตามาสคอตตามสถานการณ์ */
function pcMood(st, i){
  const E = st.ev || {}, n = st.hands[i].length;
  if (st.rw && st.rw.who === i && st.phase !== 'play') return {e:'happy', m:'grin', c:'pcx-dance'};
  if (E.k === 'play' && E.vic === i && E.card.v === 'S') return {e:'open', m:'wave', ang:1};
  const hurt = (E.k === 'play' && E.vic === i && ['D2', 'W4', 'R'].includes(E.card.v)) || (E.k === 'take' && E.who === i) || (E.k === 'chal' && ((E.ok && E.by === i) || (!E.ok && E.who === i)));
  if (hurt) return {e:'closed', m:'open', tear:1, cry:1};
  if (E.k === 'catch' && E.who === i) return {e:'dizzy', m:'o'};
  if (E.k === 'play' && E.rot) return {e:'dizzy', m:'wave'};
  if (n === 1) return {e:'big', m:'o', sweat:1};
  if (E.k === 'play' && E.who === i && ['W4', 'D2', 'R', 'S', 'P'].includes(E.card.v)) return {e:'wink', m:'grin'};
  if (st.hands.some((h, j) => j !== i && h.length === 1)) return {e:'big', m:'wave', sweat:1};
  if (st.turn === i && st.winner == null) return {e:'open', m:'open'};
  return {e:'open', m:'smile'};
}
/* ตัวละคร 3 มิติ มีชีวิต: หายใจ กะพริบตา มองตามเกม และขยับตามอารมณ์ */
let pcmU = 0;
function pcChibi(C, M, o){
  o = o || {}; const u = 'pm' + (++pcmU), lt = C.lt || '#F4EEFF', dk = C.dk, lx = o.lx || 0, ly = o.ly || 0;
  const eye = (cx, kind) => kind === 'closed' ? `<path d="M${cx - 4} 0.5q4 3.4 8 0" stroke="#2A1830" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    : kind === 'happy' ? `<path d="M${cx - 4} 2q4 -5 8 0" stroke="#2A1830" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    : kind === 'dizzy' ? `<g class="cm-spin2" style="transform-origin:${cx}px 0px"><path d="M${cx} 0m-3.4 0a3.4 3.4 0 1 1 3.4 3.4a1.8 1.8 0 1 1-1.8-1.8" stroke="#2A1830" stroke-width="1.8" fill="none"/></g>`
    : (() => { const big = kind === 'big', rx = big ? 4.4 : 3.5, ry = big ? 5.3 : 4.3;
      return `<g class="pcm-blink"><ellipse cx="${cx}" cy="0" rx="${rx + .5}" ry="${ry + .5}" fill="#fff" opacity=".7"/><g class="pcm-look" style="transform:translate(${lx}px,${ly}px)"><ellipse cx="${cx}" cy="0" rx="${rx}" ry="${ry}" fill="url(#i${u})"/><circle cx="${cx + rx * .32}" cy="${-ry * .38}" r="${big ? 1.8 : 1.4}" fill="#fff"/><circle cx="${cx - rx * .35}" cy="${ry * .42}" r=".75" fill="#fff" opacity=".9"/></g></g>`; })();
  const eyes = M.e === 'wink' ? `<path d="M-12 0.5q4 -4 8 0" stroke="#2A1830" stroke-width="2.4" fill="none" stroke-linecap="round"/>${eye(8, 'open')}` : eye(-8, M.e) + eye(8, M.e);
  const mouth = M.m === 'open' ? `<path d="M-4.6 7.4q4.6 7 9.2 0z" fill="#7A2340"/><ellipse cx="0" cy="11" rx="2.6" ry="1.3" fill="#FF8FA8"/>`
    : M.m === 'o' ? `<ellipse cx="0" cy="9.4" rx="2.6" ry="3.1" fill="#7A2340"/><ellipse cx="-.6" cy="8.4" rx=".9" ry=".6" fill="#fff" opacity=".5"/>`
    : M.m === 'wave' ? `<path d="M-5.4 9.4q2.7 -2.7 5.4 0q2.7 2.7 5.4 0" stroke="#3B2340" stroke-width="1.9" fill="none" stroke-linecap="round"/>`
    : M.m === 'grin' ? `<path d="M-6.4 7q6.4 8 12.8 0z" fill="#7A2340"/><path d="M-4.6 7.6h9.2" stroke="#fff" stroke-width="1.6"/><ellipse cx="0" cy="11.6" rx="2.6" ry="1.1" fill="#FF8FA8"/>`
    : `<path d="M-4.6 7.6q4.6 5.2 9.2 0" stroke="#3B2340" stroke-width="2.1" fill="none" stroke-linecap="round"/>`;
  const extra = (M.ang ? `<path d="M-13 -9l8 3.4M13 -9l-8 3.4" stroke="#2A1830" stroke-width="2.6" stroke-linecap="round"/><g class="pcx-ang"><path d="M21 -30l3 4 4-3-1 5 5 1-5 2 1 5-4-3-3 4-1-5-5-1 5-2z" fill="#E5484D" stroke="#fff" stroke-width="1"/></g>` : '')
    + (M.tear ? `<path class="pcx-tear" d="M-10 5q-2.4 8 0 13M10 5q2.4 8 0 13" stroke="#7EC8F0" stroke-width="${M.cry ? 4 : 3}" fill="none" stroke-linecap="round"/>${M.cry ? '<path class="pcx-tear" style="animation-delay:.35s" d="M-14 3q-3 10 -1 17M14 3q3 10 1 17" stroke="#B5E2FF" stroke-width="3" fill="none" stroke-linecap="round"/>' : ''}` : '')
    + (M.sweat ? `<path class="pcx-sweat" d="M24 -18q4.4 6.6 0 9.6q-4.4 -3 0 -9.6z" fill="#9ED8FF" stroke="#fff" stroke-width=".8"/>` : '');
  return `<svg viewBox="-34 -38 68 78" class="pcx-mas pcmz ${o.cls || ''}" style="width:${o.sz}px;height:${o.sz * 1.15}px;--bd:${o.bd || 0}s;--bl:${o.bl || 4.4}s"><defs>
    <radialGradient id="b${u}" cx="34%" cy="22%" r="90%"><stop offset="0" stop-color="#fff"/><stop offset=".18" stop-color="${lt}"/><stop offset=".62" stop-color="${C.bg}"/><stop offset="1" stop-color="${dk}"/></radialGradient>
    <linearGradient id="s${u}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="#EAF5FF"/><stop offset="1" stop-color="#C6E2FA"/></linearGradient>
    <radialGradient id="i${u}" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#6B4A80"/><stop offset=".55" stop-color="#3B2340"/><stop offset="1" stop-color="#1E0F22"/></radialGradient>
    <radialGradient id="h${u}" cx="40%" cy="35%"><stop offset="0" stop-color="#FFFDF0"/><stop offset=".55" stop-color="#FFE27A"/><stop offset="1" stop-color="#E9A825"/></radialGradient>
    <radialGradient id="k${u}"><stop offset="0" stop-color="#FF7FA6" stop-opacity=".85"/><stop offset="1" stop-color="#FF7FA6" stop-opacity="0"/></radialGradient>
    <radialGradient id="g${u}"><stop offset="0" stop-color="#3B2340" stop-opacity=".38"/><stop offset="1" stop-color="#3B2340" stop-opacity="0"/></radialGradient>
    <clipPath id="c${u}"><rect x="-20" y="-13" width="40" height="30" rx="11"/></clipPath></defs>
    <ellipse class="pcm-sh" cx="0" cy="32" rx="27" ry="5.5" fill="url(#g${u})"/>
    <g class="pcm-body"><g class="pcm-react">
      <rect x="-27" y="-22" width="54" height="50" rx="19" fill="url(#b${u})" stroke="${dk}" stroke-width="2.2"/>
      <path d="M-26.4 9Q0 23 26.4 9V10Q26.4 27.6 8 27.6H-8Q-26.4 27.6 -26.4 10Z" fill="${dk}" opacity=".2"/>
      <path d="M23.4 -11q4 13 0 28" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".35"/>
      <ellipse cx="-12" cy="-17.4" rx="9.6" ry="3.4" fill="#fff" opacity=".8" transform="rotate(-13 -12 -17.4)"/><circle cx="2.6" cy="-19.6" r="1.7" fill="#fff" opacity=".85"/>
      <rect x="-21.6" y="-14.6" width="43.2" height="33.2" rx="12.4" fill="${dk}" opacity=".32"/>
      <rect x="-20" y="-13" width="40" height="30" rx="11" fill="url(#s${u})"/>
      <g clip-path="url(#c${u})"><path d="M-22 -13.4h44v4.6q-22 -4.4 -44 0z" fill="#3B2340" opacity=".09"/><path class="pcm-glint" d="M-4 -16L5 -16L-11 20L-20 20Z" fill="#fff" opacity=".5"/></g>
      ${eyes}<ellipse cx="-13.4" cy="6.4" rx="4.4" ry="2.8" fill="url(#k${u})"/><ellipse cx="13.4" cy="6.4" rx="4.4" ry="2.8" fill="url(#k${u})"/>${mouth}
      <circle cx="-15" cy="22" r="3.9" fill="url(#h${u})" stroke="${dk}" stroke-width="1.3"/><circle cx="15" cy="22" r="3.9" fill="url(#h${u})" stroke="${dk}" stroke-width="1.3"/><circle cx="-16.2" cy="20.8" r="1.1" fill="#fff"/><circle cx="13.8" cy="20.8" r="1.1" fill="#fff"/>
      ${extra}${o.fit && o.fit !== 'none' ? pcFitSvg(o.fit) : ''}</g></g></svg>`;
}
/* หน้าตาและท่าทางตามสถานการณ์ */
const pcMascot = (st, i, sz, look) => { const M = pcMood(st, i), LK = pcLookOf(st, i), C = LK.C, E = st.ev || {};
  const r = M.c ? M.c : M.cry ? 'r-cry' : M.ang ? 'r-ang' : (E.k === 'catch' && E.who === i) || (E.k === 'play' && E.rot) ? 'r-shock' : M.e === 'wink' ? 'r-hop' : M.sweat ? 'r-nerv' : (st.turn === i && st.phase === 'play' && st.winner == null) ? 'r-turn' : '';
  return pcChibi(C, M, Object.assign({sz, cls:r, bd:-(i * 1.37) % 4, bl:4 + (i % 3) * .7, fit:LK.fit}, look || {})); };
function pcFanBacks(n){ const k = Math.min(n, 7); return `<span class="pcx-fan">${Array.from({length:k}, (_, j) => `<i style="--r:${(j - (k - 1) / 2) * 9}deg">${svgCardBack()}</i>`).join('')}</span>`; }

function cardsView(){
  const st_ = S.st, me = S.me, body0 = gRoot && gRoot.querySelector('.pcx');
  const body = body0 ? gRoot.querySelector('.gm-body') : gShell('ไพ่ชมพู', S.mode === 'online' ? 'ห้อง ' + S.room : 'เล่นกับบอท', () => { if (S && S.st.winner == null && !confirm('ออกจากเกมนี้ใช่ไหม')) return; hub(); });
  const B = pcBack();
  if (!body0) { body.innerHTML = `<div class="pcx th-${B.k}">${pcSceneHtml()}<div class="pcx-stn" id="pxStn"></div><div class="pcx-opps" id="pxOpp"></div>
      <div class="pcx-mid"><button type="button" class="pcx-deck" id="pxDeck" aria-label="จั่วไพ่">${svgCardBack()}<span id="pxDeckN"></span></button><div class="pcx-pile" id="pxPile"></div><div class="pcx-side"><div class="pcx-ring" id="pxRing"></div><div class="pcx-pend" id="pxPend"></div></div></div>
      <p class="pcx-msg" id="pxMsg"></p><div class="pcx-log" id="pxLog"></div><div class="pcx-info" id="pxInfo"></div>
      <div class="pcx-acts" id="pxActs"></div>
      <div class="pcx-me" id="pxMe" data-seat="${me}"></div><div class="pcx-tmr" id="pxTmr"></div><div class="pcx-hand" id="pxHand"></div>
      <div class="pcx-tools"><button type="button" data-hp>วิธีเล่น</button><button type="button" data-sty>แต่งโต๊ะ</button><button type="button" data-stk>สติกเกอร์</button><button type="button" data-say>แซว</button><button type="button" data-pme>ตัวละคร</button><button type="button" data-mus>${pcMusicOn() ? 'ปิดเพลง' : 'เปิดเพลง'}</button></div></div>`;
    const T = body.querySelector('.pcx-tools'); T.querySelector('[data-hp]').onclick = () => openHelp('pc'); T.querySelector('[data-sty]').onclick = pcStyleSheet; T.querySelector('[data-stk]').onclick = pcStkSheet; T.querySelector('[data-say]').onclick = sayMenu; T.querySelector('[data-pme]').onclick = pcMeSheet; T.querySelector('[data-mus]').onclick = e => { const on = !pcMusicOn(); pcSetPref('dutyPcMusic', on ? 'on' : 'off'); e.target.textContent = on ? 'ปิดเพลง' : 'เปิดเพลง'; if (on) pcMusicStart(); else pcMusicStop(); gSfx('tap'); };
    S.handIds = new Set(); S.pxSeen = -1; }
  const root = body.querySelector('.pcx'); PC_BACKS.forEach(b => root.classList.toggle('th-' + b.k, b.k === B.k));
  const newSeq = S.pxSeen !== st_.seq; const prevSeq = S.pxSeen; S.pxSeen = st_.seq; const E = st_.ev || {};
  const dealing = newSeq && E.k === 'deal' && E.seq === st_.seq;
  if (newSeq && prevSeq !== -1) pcTrack(st_, E); else if (!S.pcCombo) S.pcCombo = Array(st_.n).fill(0);
  body.querySelector('#pxStn').innerHTML = pcStnHtml(st_);
  // คู่แข่ง
  const order = []; for (let k = 1; k < st_.n; k++) order.push((me + k) % st_.n);
  body.querySelector('#pxOpp').innerHTML = order.map(i => `<div class="pcx-op${st_.turn === i && st_.phase === 'play' && st_.winner == null ? ' turn' : ''}${st_.hands[i].length === 1 ? ' one' : ''}${st_.risk === i ? ' risk' : ''}" data-seat="${i}" style="--sc:${pcSeatCol(i).bg};--sd:${pcSeatCol(i).dk}">
      ${pcMascot(st_, i, 52, st_.turn === i ? {ly:2.4} : {lx:Math.max(-2.4, Math.min(2.4, ((order.length - 1) / 2 - order.indexOf(i)) * 1.8)), ly:1.8})}<b>${gEsc(S.names[i] || 'ผู้เล่น ' + (i + 1))}</b>${S.mode === 'bot' && st_.pers && st_.pers[i] ? `<i class="pcx-per p-${st_.pers[i]}">${PC_PER[st_.pers[i]]}</i>` : ''}${pcComboBadge(i)}<span class="pcx-cnt">${pcFanBacks(dealing ? 0 : st_.hands[i].length)}<em>${st_.hands[i].length}</em></span>${st_.goal ? `<small>${st_.scores[i]} แต้ม</small>` : ''}${st_.hands[i].length === 1 && st_.shout === i ? '<i class="pcx-pk">ชมพู!</i>' : ''}</div>`).join('');
  // เรา
  body.querySelector('#pxMe').innerHTML = `${pcMascot(st_, me, 44, st_.turn === me ? {ly:2.2} : {ly:-1.8})}<b>${gEsc(S.names[me] || 'คุณ')}</b>${pcComboBadge(me)}${st_.goal ? `<small>${st_.scores[me]} / ${st_.goal} แต้ม</small>` : ''}${st_.turn === me && st_.phase === 'play' && st_.winner == null ? '<i class="pcx-myturn">ตาของคุณ</i>' : ''}`;
  body.querySelector('#pxMe').classList.toggle('one', st_.hands[me].length === 1);
  // กลางโต๊ะ
  const top = st_.pile[st_.pile.length - 1], pile = body.querySelector('#pxPile');
  if (pile.dataset.seq !== String(st_.seq) && (newSeq || !pile.children.length)) {
    if (dealing) pile.innerHTML = '';
    if (!pile.lastElementChild || pile.lastElementChild.dataset.cid !== String(top.id)) {
      const el = document.createElement('div'); el.className = 'pcx-top' + (E.k === 'play' && E.seq === st_.seq ? ' drop' : ''); el.dataset.cid = top.id; el.style.setProperty('--r', ((top.id * 37) % 24 - 12) + 'deg'); el.innerHTML = svgCard(top);
      pile.appendChild(el); while (pile.children.length > 4) pile.firstElementChild.remove(); }
    pile.dataset.seq = st_.seq; }
  const cc = CARD_COL[st_.color];
  body.querySelector('#pxRing').innerHTML = `<span class="pcx-rg${st_.dir < 0 ? ' ccw' : ''}" style="--c:${cc ? cc.bg : '#ccc'};--d:${cc ? cc.dk : '#999'}"><svg viewBox="0 0 40 40"><path d="M8 20a12 12 0 0 1 22-7" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M32 20a12 12 0 0 1-22 7" stroke="currentColor" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M27 8l4 5-6 1M13 32l-4-5 6-1" stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span><small>สี${cc ? cc.n : ''}</small>`;
  body.querySelector('#pxPend').innerHTML = st_.pend ? `<b>+${st_.pend.n}</b><small>สะสม</small>` : '';
  body.querySelector('#pxDeckN').textContent = st_.deck.length;
  // มือเรา: เรียงสี จัดเป็นพัด
  const myTurn = st_.turn === me && st_.phase === 'play' && st_.winner == null && (S.mode !== 'bot' || me === 0);
  const hand = pcSort(st_.hands[me] || []), hd = body.querySelector('#pxHand');
  if (S.pcSel != null && !hand.some(c => c.id === S.pcSel)) S.pcSel = null;
  const canP = c => myTurn ? PC.canPlay(st_, c, me) : PC.canJump(st_, c, me);
  const had = S.handIds; let ni = 0; const myIdx = order.length;
  hd.innerHTML = hand.map((c, i) => { const ok = canP(c), nw = !had.has(c.id), d = dealing ? (i * st_.n + ((me - st_.turn + st_.n) % st_.n)) * 45 : (nw ? (ni++) * 90 : 0);
    return `<button type="button" class="pcx-c${ok ? ' ok' : ''}${!myTurn && ok ? ' jump' : ''}${nw ? ' pnew' : ''}${S.pcSel === c.id ? ' sel' : ''}${st_.drew === c.id ? ' drawn' : ''}" data-cid="${c.id}" style="--d:${d}ms" aria-label="${c.c >= 0 ? 'สี' + CARD_COL[c.c].n + ' ' : ''}${cardLabel(c.v)}">${svgCard(c)}</button>`; }).join('');
  const got = hand.filter(c => !had.has(c.id));
  S.handIds = new Set(hand.map(c => c.id));
  pcFan(hd);
  if (newSeq && prevSeq !== -1 && !dealing && got.length && ['draw', 'drawok', 'take', 'catch', 'chal'].includes(E.k)) pcReveal(got, E, st_);
  if (newSeq && prevSeq !== -1 && got.length && E.k === 'play' && E.card.v === 'R' && E.vic === me) setTimeout(() => { if (S && S.k === 'pc') pcReveal(got, {k:'rnd'}, st_); }, 2300);
  const doPlay = (c, el) => { S.pcSel = null; if (el) S.pxFrom = el.getBoundingClientRect();
    const go = (col, tgt) => { const ns = PC.play(S.st, me, c.id, col, tgt); if (ns) { gSfx('pop'); commit(ns); } };
    const after7 = col => { if (S.st.rules.sz && c.v === 7 && S.st.n > 2) pcPickTarget(t => go(col, t)); else go(col); };
    if (c.c === -1) pickColor(col => after7(col)); else after7(); };
  /* ข้อมูลไพ่ */
  const info = body.querySelector('#pxInfo');
  const showInfo = c => {
    if (!c) { info.innerHTML = myTurn && st_.drew == null && !st_.pend ? '<p class="pcx-ih">แตะไพ่เพื่อดูว่าทำอะไร ลากไพ่ขึ้นหรือแตะซ้ำเพื่อลง</p>' : ''; return; }
    const ok = canP(c), why = !myTurn && !ok ? 'ยังไม่ถึงตาเรา รอก่อนนะ' : ok ? '' : pcWhyNot(st_, c);
    info.innerHTML = `<div class="pcx-ic"><span class="pcx-im">${svgCard(c)}</span><div><b>${gEsc(pcName(c))}</b><small>${gEsc(pcEffect(c))}</small>${why ? `<em class="pno">${gEsc(why)}</em>` : ''}${!myTurn && ok ? '<em class="pyes">ไพ่ตรงกันเป๊ะ แทรกตาได้เลย!</em>' : ''}</div>${ok ? `<button type="button" class="gm-btn main sm" data-playsel>${myTurn ? 'ลงใบนี้' : 'แทรกเลย'}</button>` : ''}</div>`;
    const pb = info.querySelector('[data-playsel]'); if (pb) pb.onclick = () => doPlay(c, hd.querySelector(`[data-cid="${c.id}"]`));
  };
  showInfo(hand.find(c => c.id === S.pcSel));
  /* แตะ = ดู / แตะซ้ำ = ลง / ลากขึ้น = ลง */
  hd.querySelectorAll('[data-cid]').forEach(b => {
    const c = hand.find(x => x.id === +b.dataset.cid); let y0 = null, x0 = 0, moved = false;
    b.onpointerdown = e => { y0 = e.clientY; x0 = e.clientX; moved = false; try { b.setPointerCapture(e.pointerId); } catch(x){} };
    b.onpointermove = e => { if (y0 == null) return; const dy = e.clientY - y0; if (Math.abs(dy) > 8 || Math.abs(e.clientX - x0) > 8) moved = true; if (dy < 0) { b.style.setProperty('--dy', dy + 'px'); b.classList.add('drag'); b.classList.toggle('arm', dy < -60 && canP(c)); } };
    b.onpointerup = e => { if (y0 == null) return; const dy = e.clientY - y0; y0 = null; b.classList.remove('drag', 'arm'); b.style.removeProperty('--dy');
      if (moved && dy < -60) { if (canP(c)) doPlay(c, b); else { b.classList.add('pno'); setTimeout(() => b.classList.remove('pno'), 400); showInfo(c); } return; }
      if (moved) return;
      if (S.pcSel === c.id && canP(c)) { doPlay(c, b); return; }
      S.pcSel = c.id; gSfx('tap'); hd.querySelectorAll('[data-cid]').forEach(x => x.classList.toggle('sel', x === b)); pcFan(hd); showInfo(c);
      if (!canP(c) && myTurn) { b.classList.add('pno'); setTimeout(() => b.classList.remove('pno'), 400); } };
    b.onpointercancel = () => { y0 = null; b.classList.remove('drag', 'arm'); b.style.removeProperty('--dy'); };
  });
  pile.onclick = () => { const t = st_.pile[st_.pile.length - 1]; info.innerHTML = `<div class="pcx-ic"><span class="pcx-im">${svgCard(t)}</span><div><b>ใบกลางโต๊ะ: ${gEsc(pcName(t))}</b><small>${st_.pend ? `มี +${st_.pend.n} สะสมอยู่ ต้องลงซ้อนหรือรับจั่ว` : `ตอนนี้ต้องลงสี${cc ? cc.n : ''} หรือไพ่${typeof t.v === 'number' ? 'เลข ' + t.v : gEsc(cardLabel(t.v))}เหมือนกัน หรือใบเปลี่ยนสี`}</small></div></div>`; S.pcSel = null; hd.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); pcFan(hd); };
  /* ปุ่มกติกาจริง: ชมพู จับได้ รับจั่ว ท้า ผ่าน */
  const acts = body.querySelector('#pxActs'), my = st_.hands[me].length, A = [];
  if (st_.phase === 'play' && st_.winner == null) {
    const canCall = (my === 2 && myTurn && !st_.called[me]) || (my === 1 && st_.risk === me);
    if (canCall) A.push('<button type="button" class="pcx-call" data-call>ชมพู!</button>');
    else if (my <= 2 && st_.called[me]) A.push('<span class="pcx-called">กดชมพูแล้ว</span>');
    if (st_.risk != null && st_.risk !== me) A.push(`<button type="button" class="pcx-catch" data-catch>จับได้! ${gEsc(S.names[st_.risk] || '')} ลืมกดชมพู</button>`);
    if (myTurn && st_.pend) { A.push(`<button type="button" class="gm-btn" data-take>รับจั่ว ${st_.pend.n} ใบ</button>`); if (st_.w4) A.push('<button type="button" class="pcx-chal" data-chal>ท้า! เขาโกงหรือเปล่า</button>'); }
    if (myTurn && st_.drew != null) A.push('<button type="button" class="gm-btn sm" data-pass>เก็บไว้ ผ่านตา</button>');
  }
  acts.innerHTML = A.join('');
  const on = (q, f) => { const x = acts.querySelector(q); if (x) x.onclick = f; };
  on('[data-call]', () => { const ns = PC.call(S.st, me); if (ns) { gSfx('win'); commit(ns); } });
  on('[data-catch]', () => { const ns = PC.catch(S.st, me); if (ns) { gSfx('win'); commit(ns); } });
  on('[data-take]', () => { const ns = PC.take(S.st, me); if (ns) commit(ns); });
  on('[data-chal]', () => { if (!confirm('ท้าว่าเขาลง +4 ทั้งที่ยังมีสีที่ลงได้\nถ้าเขาโกงจริง เขาจั่ว 4 ใบแทน\nถ้าเขาไม่ได้โกง เราจั่ว 6 ใบ')) return; const ns = PC.challenge(S.st, me); if (ns) commit(ns); });
  on('[data-pass]', () => { const ns = PC.pass(S.st, me); if (ns) commit(ns); });
  /* เล่าเหตุการณ์ */
  const lg = body.querySelector('#pxLog');
  if (E.seq != null && lg.dataset.seq !== String(E.seq)) { lg.dataset.seq = E.seq; const nm = i => i === me ? 'คุณ' : (S.names[i] || 'ผู้เล่น ' + (i + 1));
    const t = E.k === 'deal' ? `เริ่มรอบที่ ${st_.round} แจกไพ่คนละ ${st_.rules && st_.rules.party ? 4 : 7} ใบ` : E.k === 'draw' ? `${nm(E.who)} จั่ว 1 ใบ ลงไม่ได้ เลยผ่าน` : E.k === 'drawok' ? `${nm(E.who)} จั่ว 1 ใบ` : E.k === 'pass' ? `${nm(E.who)} เก็บไพ่ไว้ ผ่านตา`
      : E.k === 'take' ? `${nm(E.who)} รับจั่ว ${E.n} ใบ` : E.k === 'call' ? `${nm(E.who)} ตะโกน ชมพู!` : E.k === 'catch' ? `${nm(E.by)} จับได้! ${nm(E.who)} ลืมกดชมพู โดนจั่ว 2 ใบ`
      : E.k === 'chal' ? (E.ok ? `${nm(E.who)} ท้าสำเร็จ! ${nm(E.by)} โกงจริง โดนจั่ว 4 ใบ` : `${nm(E.who)} ท้าพลาด ${nm(E.by)} ไม่ได้โกง ${nm(E.who)} โดนจั่ว 6 ใบ`)
      : `${nm(E.who)} ${E.jump ? 'แทรกตาลง' : 'ลง'} ${pcName(E.card)}` + (E.card.v === 'R' ? ` หมุนได้ ${E.rn} ${nm(E.vic)} จั่ว ${E.rn} ใบ` : E.card.v === 'X' ? ' ทุกคนส่งไพ่ทั้งมือต่อ' : E.card.v === 'P' ? ' แอบส่องไพ่ทุกคน' : E.pend ? ` สะสม +${E.pend} ให้ ${nm(E.vic)}` : E.card.v === 'D2' ? ` ${nm(E.vic)} จั่ว 2 ใบ` : E.card.v === 'W4' ? ` ${nm(E.vic)} จั่ว 4 ใบ` : E.card.v === 'W' ? ` เปลี่ยนเป็นสี${CARD_COL[E.card.c].n}` : E.card.v === 'S' ? ` ${nm(E.vic)} โดนข้ามตา` : E.card.v === 'T' ? (st_.n === 2 ? ' ได้เล่นต่ออีกตา' : ' กลับทิศ') : '') + (E.swap != null ? ` สลับไพ่กับ ${nm(E.swap)}` : E.rot ? ' ทุกคนส่งไพ่ต่อกัน' : '');
    S.pcLog = (S.pcLog || []).concat({t, hot:E.k !== 'play' || typeof E.card.v !== 'number'}).slice(-2);
    lg.innerHTML = S.pcLog.map((x, i, a) => `<span class="${x.hot ? 'hot' : ''}${i === a.length - 1 ? ' pnew' : ''}">${gEsc(x.t)}</span>`).join(''); }
  const deck = body.querySelector('#pxDeck');
  deck.classList.toggle('ok', myTurn && st_.drew == null && !st_.pend);
  deck.onclick = () => { if (!myTurn || st_.drew != null || st_.pend) return; const ns = PC.drawOne(S.st, me); if (ns) { gSfx('tap'); commit(ns); } };
  const who = st_.turn, nmw = S.names[who] || 'ผู้เล่น';
  body.querySelector('#pxMsg').textContent = st_.winner != null || st_.phase !== 'play' ? '' : myTurn ? (st_.pend ? `โดน +${st_.pend.n}! ลงซ้อนหรือรับจั่ว` : st_.drew != null ? 'จั่วได้ใบที่ลงได้ จะลงเลยหรือเก็บไว้ก็ได้' : hand.some(c => PC.canPlay(st_, c, me)) ? 'ตาของคุณ ลากไพ่ที่ยกขึ้นไปวางกลางโต๊ะ' : 'ไม่มีไพ่ลงได้ แตะกองไพ่เพื่อจั่ว') : `ตาของ ${nmw}`;
  root.classList.toggle('fire', (S.pcCombo && S.pcCombo[me] || 0) >= 2 && myTurn);
  if (newSeq && prevSeq !== -1) pcFx(body, st_, E);
  if (newSeq && prevSeq !== -1 && dealing && st_.round > 1) setTimeout(() => pcArrive(st_), 150);
  pcTimer(body, st_, myTurn); pcMusicStart(); if (S.mode === 'online') pcLookSync();
  if (dealing) pcDealFx(body, st_);
  if (!S.pcTip) { S.pcTip = 1; let seen = false; try { seen = localStorage.getItem('dutyPcTip') === '1'; } catch(e){} if (!seen) pcCoach(); }
  if (st_.phase === 'round' && st_.rw && S.pxRound !== st_.rw.seq) { S.pxRound = st_.rw.seq; setTimeout(() => pcRoundPop(), 900); }
  if (st_.phase !== 'round') { const rp = gRoot.querySelector('.pcx-rpop'); if (rp) rp.remove(); }
  if (st_.winner != null) setTimeout(endPop, 900); else scheduleBot();
}
/* โชว์ไพ่ที่เพิ่งจั่วใบใหญ่กลางจอ */
function pcReveal(cards, E, st){
  const old = gRoot.querySelector('.pcx-rev'); if (old) old.remove();
  const L = cards.slice(0, 8), b = document.createElement('div'); b.className = 'pcx-rev';
  const can = E.k === 'drawok', t = E.k === 'rnd' ? `วงล้อให้จั่ว ${cards.length} ใบ` : E.k === 'take' ? `รับจั่ว ${cards.length} ใบ` : E.k === 'catch' ? 'โดนจับได้ จั่ว 2 ใบ' : E.k === 'chal' ? `จั่ว ${cards.length} ใบ` : can ? 'จั่วได้ใบนี้ ลงได้เลย!' : 'จั่วได้ใบนี้ ลงไม่ได้ ผ่านตา';
  b.innerHTML = `<div class="pcx-revc"><b>${t}</b><div class="pcx-revs" style="--n:${L.length}">${L.map((c, i) => `<span style="--i:${i};--k:${i - (L.length - 1) / 2}">${svgCard(c)}</span>`).join('')}</div><small>แตะเพื่อปิด</small></div>`;
  gRoot.appendChild(b); gSfx('pop');
  const bye = () => { b.classList.add('bye'); setTimeout(() => b.remove(), 300); };
  b.onclick = bye; setTimeout(bye, can ? 1800 : 1500 + L.length * 120);
}
/* จัดไพ่เป็นพัดตามความกว้างจอ */
function pcFan(hd){
  const L = [...hd.children], n = L.length; if (!n) return; const W = (hd.clientWidth || 340) - 16, cw = Math.min(96, W / (n <= 5 ? 3.9 : n <= 8 ? 4.4 : n <= 12 ? 5 : 5.6));
  const step = n > 1 ? Math.min(cw * .78, (W - cw - 8) / (n - 1)) : 0, total = cw + step * (n - 1), x0 = 8 + (W - total) / 2, a = Math.min(4, 22 / n);
  L.forEach((b, i) => { const k = i - (n - 1) / 2; b.style.width = cw + 'px'; b.style.left = (x0 + i * step) + 'px'; b.style.setProperty('--rot', (k * a) + 'deg'); b.style.setProperty('--cy', (Math.abs(k) * Math.abs(k) * a * .35) + 'px'); b.style.zIndex = i + 1; });
  hd.style.height = (cw * 1.46 + 36) + 'px';
}
/* แจกไพ่: ไพ่บินจากกองไปหาทุกคน */
function pcDealFx(body, st){
  const deck = body.querySelector('#pxDeck'), R0 = gRoot.getBoundingClientRect(), dr = deck.getBoundingClientRect(); let k = 0;
  for (let r = 0; r < (st.rules && st.rules.party ? 4 : 7); r++) for (let s = 0; s < st.n; s++) { const seat = (st.turn + s) % st.n, el = seat === S.me ? body.querySelector('#pxHand') : body.querySelector(`.pcx-op[data-seat="${seat}"]`); if (!el) continue;
    const tr = el.getBoundingClientRect(), f = document.createElement('i'); f.className = 'pcx-fly'; f.innerHTML = svgCardBack();
    f.style.left = (dr.left - R0.left) + 'px'; f.style.top = (dr.top - R0.top + gRoot.scrollTop) + 'px'; f.style.setProperty('--dx', (tr.left + tr.width / 2 - dr.left - 22) + 'px'); f.style.setProperty('--dy', (tr.top + tr.height / 2 - dr.top - 32) + 'px'); f.style.animationDelay = (k * 45) + 'ms';
    gRoot.appendChild(f); setTimeout(() => f.remove(), 700 + k * 45); if (k % 4 === 0) setTimeout(() => gSfx('tap'), k * 45); k++; }
  const ops = body.querySelectorAll('.pcx-op .pcx-fan'); setTimeout(() => { if (S && S.k === 'pc') { ops.forEach((f, j) => { const i = +f.closest('.pcx-op').dataset.seat; f.outerHTML = pcFanBacks(S.st.hands[i].length); }); } }, k * 45 + 300);
}
/* เอฟเฟกต์ตามเหตุการณ์ */
function pcFx(body, st, E){
  const seatEl = i => i === S.me ? body.querySelector('#pxMe') : body.querySelector(`.pcx-op[data-seat="${i}"]`), root = body.querySelector('.pcx');
  const stamp = (i, txt, cls) => { const el = seatEl(i); if (!el) return; const s = document.createElement('i'); s.className = 'pcx-stamp ' + (cls || ''); s.textContent = txt; el.appendChild(s); setTimeout(() => s.remove(), 1500); };
  if (E.k === 'play') {
    pcSnd('slap'); if (E.card.v === 'W4' || E.card.v === 'D2') setTimeout(() => pcSnd('horn'), 250); if (E.card.v === 'R') pcSnd('tick'); if (E.card.v === 'X') pcSnd('swoosh');
    if ((S.pcCombo && S.pcCombo[E.who] || 0) >= 2) stamp(E.who, 'คอมโบ x' + S.pcCombo[E.who] + '!', 'combo');
    if (E.who !== S.me || S.pxFrom) { const from = E.who === S.me ? S.pxFrom : (seatEl(E.who) || {}).getBoundingClientRect && seatEl(E.who).getBoundingClientRect(), to = body.querySelector('#pxPile').getBoundingClientRect(), R0 = gRoot.getBoundingClientRect();
      if (from) { const f = document.createElement('i'); f.className = 'pcx-fly2'; f.innerHTML = svgCard(E.card); f.style.left = (from.left - R0.left + from.width / 2 - 30) + 'px'; f.style.top = (from.top - R0.top + gRoot.scrollTop + from.height / 2 - 44) + 'px'; f.style.setProperty('--dx', (to.left + to.width / 2 - from.left - from.width / 2) + 'px'); f.style.setProperty('--dy', (to.top + to.height / 2 - from.top - from.height / 2) + 'px'); gRoot.appendChild(f); setTimeout(() => f.remove(), 420);
        const tp = body.querySelector('.pcx-top:last-child'); if (tp) { tp.style.opacity = 0; setTimeout(() => { tp.style.opacity = ''; }, 380); } } }
    S.pxFrom = null;
    const v = E.card.v;
    if (v === 'W4') { root.classList.remove('quake'); void root.offsetWidth; root.classList.add('quake'); const L = document.createElement('i'); L.className = 'pcx-bolt'; root.appendChild(L); setTimeout(() => L.remove(), 900); gVib([60, 30, 90]); gSfx('no'); }
    if (v === 'W' || v === 'W4') { const r = document.createElement('i'); r.className = 'pcx-ripple'; r.style.setProperty('--c', CARD_COL[E.card.c].bg); body.querySelector('.pcx-mid').appendChild(r); setTimeout(() => r.remove(), 1100); }
    if (v === 'S' && E.vic != null) stamp(E.vic, 'หยุด!', 'stop');
    if (v === 'D2' && E.vic != null) stamp(E.vic, E.pend ? '+' + E.pend : '+2', 'plus');
    if (v === 'W4' && E.vic != null) stamp(E.vic, E.pend ? '+' + E.pend : '+4', 'plus');
    if (v === 'T') { const g = body.querySelector('.pcx-rg'); if (g) { g.classList.remove('spin'); void g.offsetWidth; g.classList.add('spin'); } }
    if (E.jump) stamp(E.who, 'แทรก!', 'jump');
    if (E.swap != null || E.rot) { body.querySelector('#pxHand').classList.add('swirl'); setTimeout(() => { const h = body.querySelector('#pxHand'); if (h) h.classList.remove('swirl'); }, 800); gSfx('pop'); }
    if (v === 'R' && E.vic != null) setTimeout(() => stamp(E.vic, '+' + E.rn, 'plus'), 1500);
    if (E.vic === S.me && ['S', 'D2', 'W4', 'R'].includes(v)) gVib([40, 30, 40]);
    if (st.winner == null) pcBigFx(st, E);
  }
  if (E.k === 'call') { shout(S.names[E.who] || ''); gSfx('win'); }
  if (E.k === 'catch') { stamp(E.who, 'จับได้!', 'catch'); gSfx('no'); gVib(E.who === S.me ? [60, 40, 60] : 20); }
  if (E.k === 'take') stamp(E.who, '+' + E.n, 'plus');
  if (E.k === 'chal') { stamp(E.ok ? E.by : E.who, E.ok ? 'โกง!' : 'พลาด!', 'catch'); gToast(E.ok ? 'ท้าสำเร็จ! คนลง +4 โกงจริง' : 'ท้าพลาด เขาไม่ได้โกง'); }
  if (st.shout != null && E.k === 'play' && E.who === st.shout) shout(S.names[st.shout] || '');
  pcBotTalk(st, E);
}
function pcPickTarget(cb){
  const st = S.st, b = document.createElement('div'); b.className = 'gm-end';
  b.innerHTML = `<div class="gm-endc"><b>ลง 7 สลับไพ่กับใคร</b><div class="pcx-tg">${st.hands.map((h, i) => i === S.me ? '' : `<button type="button" data-t="${i}" style="--sc:${pcSeatCol(i).bg}">${pcMascot(st, i, 36)}<b>${gEsc(S.names[i] || '')}</b><small>${h.length} ใบ</small></button>`).join('')}</div></div>`;
  gRoot.appendChild(b); b.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { b.remove(); cb(+x.dataset.t); });
}
/* สรุปแต้มจบรอบ */
function pcScoreTable(st){
  const L = st.scores.map((s, i) => ({i, s})).sort((a, b) => b.s - a.s);
  return `<div class="pcx-sc">${L.map((x, k) => `<div class="${st.rw && st.rw.who === x.i ? 'w' : ''}"><span>${pcMascot(st, x.i, 28)}</span><b>${gEsc(S.names[x.i] || '')}</b><i style="--p:${st.goal ? Math.min(100, x.s / st.goal * 100) : 0}%;--c:${pcSeatCol(x.i).bg}"></i><em>${x.s}${st.rw && st.rw.who === x.i ? ` <small>+${st.rw.pts}</small>` : ''}</em></div>`).join('')}</div>`;
}
function pcRoundPop(){
  if (!S || !S.st || S.st.phase !== 'round') return; const st = S.st, w = st.rw.who, old = gRoot.querySelector('.pcx-rpop'); if (old) old.remove();
  const b = document.createElement('div'); b.className = 'gm-end pcx-rpop';
  b.innerHTML = `<div class="gm-endc"><span class="pcx-rmas">${pcMascot(st, w, 84)}</span><b>${w === S.me ? 'คุณชนะรอบนี้!' : gEsc(S.names[w] || '') + ' ชนะรอบนี้'}</b><p>ได้ ${st.rw.pts} แต้มจากไพ่ที่เหลือในมือเพื่อน ใครถึง ${st.goal} แต้มก่อนชนะ</p>${pcScoreTable(st)}<button type="button" class="gm-btn main" data-nx>เริ่มรอบที่ ${st.round + 1}</button></div>`;
  gRoot.appendChild(b); gSfx('win'); try { if (w === S.me) confettiBurst(); } catch(e){}
  b.querySelector('[data-nx]').onclick = () => { const ns = PC.nextRound(S.st); b.remove(); if (ns) commit(ns); };
}
/* ต่อท้ายหน้าจบเกม */
function pcEndExtra(){
  const st = S.st; if (!st) return ''; const key = st.seq + ':' + (S.room || '') + ':' + st.scores.join(',');
  if (S.pxEnd !== key) { S.pxEnd = key; if (st.winner != null && S.mode !== 'local') { const iw = st.winner === S.me; pcRankAdd(1 + (iw ? (S.mode === 'online' ? 6 : st.lv === 2 ? 4 : 3) : 0)); if (iw) { pcAddCoin(10); pcQuest('win'); setTimeout(() => gToast('ชนะได้ 10 เหรียญ!'), 2200); } } if (st.winner === S.me && S.mode !== 'local') { const before = pcWins(); pcSetPref('dutyPcWins', String(before + 1)); const nu = PC_BACKS.find(b => b.need === before + 1); if (nu) setTimeout(() => gToast(`ปลดล็อกลายไพ่ใหม่ "${nu.n}" แล้ว! เปลี่ยนได้ที่ปุ่มแต่งโต๊ะ`), 1200); } }
  return st.goal ? `<p class="pcx-endp">ถึง ${st.goal} แต้มแล้ว!</p>${pcScoreTable(st)}` : '';
}
/* แต่งโต๊ะ: ลายหลังไพ่และผ้าปู */
function pcStyleSheet(){
  const b = document.createElement('div'); b.className = 'gm-end';
  const draw = () => { const cur = pcBack().k, w = pcWins();
    b.innerHTML = `<div class="gm-endc pcx-sty"><b>แต่งโต๊ะ</b><p>เลือกลายหลังไพ่และผ้าปูโต๊ะ ชนะมากขึ้นปลดลายใหม่ได้ (ชนะแล้ว ${w} ครั้ง)</p><div class="pcx-bks">${PC_BACKS.map(B => { const lock = w < B.need; return `<button type="button" class="${B.k === cur ? 'on' : ''}${lock ? ' plock' : ''}" data-bk="${B.k}">${svgCardBack(B)}<span>${B.n}</span>${lock ? `<small>ชนะอีก ${B.need - w} ครั้ง</small>` : ''}</button>`; }).join('')}</div><button type="button" class="gm-btn main" data-x>เสร็จแล้ว</button></div>`;
    b.querySelectorAll('[data-bk]').forEach(x => x.onclick = () => { const B = PC_BACKS.find(q => q.k === x.dataset.bk); if (pcWins() < B.need) { gToast(`ชนะอีก ${B.need - pcWins()} ครั้งเพื่อปลดลายนี้`); return; } pcSetPref('dutyPcBack', B.k); gSfx('tap'); const T = gRoot.querySelector('.pcx'); if (T) T.remove(); S.pxSeen = S.st.seq; cardsView(); gRoot.appendChild(b); draw(); });
  };
  draw(); gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
}
function pcStkSheet(){
  if (gRoot.querySelector('.pcx-stks')) return; const b = document.createElement('div'); b.className = 'gm-end pcx-stks'; const col = pcSeatCol(S.me);
  b.innerHTML = `<div class="gm-endc"><b>ส่งสติกเกอร์</b><div class="pcx-stkg">${Object.keys(PC_STK).map(k => `<button type="button" data-k="${k}">${pcStkSvg(k, col)}<span>${PC_STK[k].n}</span></button>`).join('')}</div><button type="button" class="gm-btn" data-x>ปิด</button></div>`;
  gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
  b.querySelectorAll('[data-k]').forEach(x => x.onclick = () => { b.remove(); doSay('stk:' + x.dataset.k); });
}

/* แอนิเมชันเต็มจอตอนลงไพ่พิเศษ */
function pcBigFx(st, E){
  if (!gRoot || E.k !== 'play') return; const v = E.card.v, me = S.me;
  if (!['W4', 'D2', 'S', 'T', 'R', 'X', 'P'].includes(v)) return;
  const nm = i => i === me ? 'คุณ' : (S.names[i] || 'ผู้เล่น ' + (i + 1)), who = nm(E.who), vic = E.vic != null ? nm(E.vic) : '';
  const old = document.querySelector('.pcx-bfx'); if (old) old.remove();
  const b = document.createElement('div'); b.className = 'pcx-bfx k-' + v; let html = '', txt = '', dur = 1700;
  const C = E.card.c >= 0 && CARD_COL[E.card.c] ? CARD_COL[E.card.c] : CARD_COL[0];
  if (v === 'W4' || v === 'D2') {
    const k = v === 'W4' ? 4 : 2, cars = Array.from({length:k}, (_, j) => pcCar(70 + j * 50, 40, 1.15, v === 'W4' ? CARD_COL[j].bg : '#fff', v === 'W4' ? CARD_COL[j].dk : C.dk)).join('');
    html = `<div class="pcx-btr"><svg viewBox="0 0 ${60 + k * 50 + 30} 80">${pcTrain(30, 40, 1.25, '#fff', v === 'W4' ? '#7A68B8' : C.dk)}${cars}<path d="M0 72h${60 + k * 50 + 30}" stroke="#ffffffaa" stroke-width="3" stroke-dasharray="8 6"/></svg></div>`;
    txt = E.vic === me ? `โดน +${E.pend || k}!` : `${vic} โดน +${E.pend || k}!`;
  } else if (v === 'S') {
    html = `<div class="pcx-bstop"><svg viewBox="-60 -60 120 150"><path d="M0 40v48" stroke="#fff" stroke-width="8"/><path d="M-22 -54h44l32 32v44l-32 32h-44l-32-32v-44z" fill="#E5484D" stroke="#fff" stroke-width="6"/><text y="10" text-anchor="middle" font-size="28" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">STOP</text></svg></div>`;
    txt = E.vic === me ? 'คุณโดนข้ามตา!' : `ข้ามตา ${vic}!`;
  } else if (v === 'T') {
    html = `<div class="pcx-brev"><svg viewBox="0 0 100 100"><g class="pcx-bspin"><path d="M20 50a30 30 0 0 1 56 -14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M80 50a30 30 0 0 1 -56 14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M70 30l7 7 3-11M30 70l-7-7-3 11" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>${pcTrain(50, 50, .62, '#fff', C.dk)}</svg></div>`;
    txt = st.n === 2 ? `${who} ได้เล่นต่ออีกตา!` : 'กลับทิศ!';
  } else if (v === 'R') {
    const cols = ['#F7A1C4', '#8EC5F2', '#FFD66E', '#8FE0B0', '#C9B2F5', '#FFB58A'], seg = [0, 1, 2, 3, 4, 5].map(k => { const a0 = (k * 60 - 90) * Math.PI / 180, a1 = ((k + 1) * 60 - 90) * Math.PI / 180, r = 46, f = x => x.toFixed(1); return `<path d="M0 0L${f(Math.cos(a0) * r)} ${f(Math.sin(a0) * r)}A${r} ${r} 0 0 1 ${f(Math.cos(a1) * r)} ${f(Math.sin(a1) * r)}z" fill="${cols[k]}" stroke="#fff" stroke-width="2"/><text x="${f(Math.cos((a0 + a1) / 2) * 31)}" y="${f(Math.sin((a0 + a1) / 2) * 31 + 6)}" text-anchor="middle" font-size="17" font-weight="900" fill="#3B2340" font-family="system-ui,sans-serif">${k + 1}</text>`; }).join('');
    html = `<div class="pcx-bwh"><svg viewBox="-56 -62 112 118"><g class="pcx-bwhs" style="--to:${1440 - ((E.rn || 1) - 1) * 60 - 30}deg">${seg}</g><circle r="46" fill="none" stroke="#fff" stroke-width="5"/><circle r="11" fill="#fff" stroke="#7A1F48" stroke-width="3"/><path d="M-9 -58h18l-9 14z" fill="#E5484D" stroke="#fff" stroke-width="2.4"/></svg></div>`;
    txt = `${E.vic === me ? 'คุณ' : vic} จั่ว ${E.rn} ใบ!`; dur = 2400;
  } else if (v === 'X') {
    html = `<div class="pcx-bsw">${[0, 1, 2, 3].map(k => `<i style="--a:${k * 90}deg">${svgCardBack()}</i>`).join('')}</div>`;
    txt = 'สลับมือทั้งวง!';
  } else if (v === 'P') {
    if (E.who === me) {
      const rows = []; for (let k = 1; k < st.n; k++) { const i = (me + k) % st.n, h = pcSort(st.hands[i]); rows.push(`<div class="pcx-pkr"><span>${pcMascot(st, i, 30)}<b>${gEsc(nm(i))}</b></span><div>${h.map(c => `<i>${svgCard(c)}</i>`).join('')}</div></div>`); }
      html = `<div class="pcx-peek"><b>แอบส่องไพ่ ดูให้ทันนะ!</b>${rows.join('')}<small>แตะเพื่อปิด</small><i class="pcx-pkbar"></i></div>`; dur = 3600; b.classList.add('me');
    } else { html = `<div class="pcx-bmag"><svg viewBox="0 0 100 100"><circle cx="42" cy="42" r="26" fill="#ffffff66" stroke="#fff" stroke-width="7"/><path d="M62 62l22 22" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M62 62l22 22" stroke="#7A1F48" stroke-width="5" stroke-linecap="round"/><ellipse cx="34" cy="42" rx="4.6" ry="6" fill="#3B2340"/><ellipse cx="50" cy="42" rx="4.6" ry="6" fill="#3B2340"/></svg></div>`; txt = `${who} แอบส่องไพ่ทุกคน!`; }
  }
  b.innerHTML = html + (txt ? `<b class="pcx-btx" style="--c:${v === 'W4' || v === 'S' ? '#E5484D' : C.dk}">${gEsc(txt)}</b>` : '');
  document.body.appendChild(b); gSfx(v === 'P' || v === 'T' || v === 'X' ? 'pop' : 'no');
  const bye = () => { if (!b.isConnected) return; b.classList.add('bye'); setTimeout(() => b.remove(), 300); };
  if (b.classList.contains('me')) b.onclick = bye;
  setTimeout(bye, dur);
}
/* บอทมีอารมณ์ พูดโต้ตอบ */
const PC_TALK = {
  hurtMe:['ใจร้ายจังเลย!', 'โอ๊ยยย ทำไมเป็นหนู', 'จำไว้นะ เดี๋ยวเอาคืน', 'ฮือออ ไพ่เต็มมือแล้ว', 'ไม่น่าเลยยย'],
  hurt:['โอ๊ยยย', 'ไม่นะ!', 'ทำไมต้องเป็นหนูอะ', 'ฮืออ'],
  skip:['ข้ามหนูอีกแล้ว!', 'ยังไม่ได้เล่นเลยนะ', 'ไม่ยุติธรรมเลย', 'ฮึ่ม!'],
  gloat:['แฮ่ ๆ โดนซะ', 'ขอโทษน้า (ไม่จริงหรอก)', 'รับไปเลยจ้า', 'อุ๊ย มือลั่น', 'ฮิฮิ'],
  take:['ไหวอยู่...มั้ง', 'ไพ่เต็มมือเลย', 'ไม่เป็นไร เดี๋ยวลงคืน'],
  one:['อีกใบเดียว!', 'ใกล้ชนะแล้วน้า', 'ใบสุดท้ายแล้ว ฮิฮิ'],
  meOne:['เฮ้ย ใกล้ชนะแล้ว!', 'ต้องหยุดให้ได้!', 'ใครมี +2 บ้าง!'],
  caught:['จับได้นะ! ลืมกดใช่ไหม', 'เห็นนะ ไม่ได้กดชมพู!'],
  swap:['ไพ่หนูหายไปไหน!', 'เอาไพ่หนูคืนมา!', 'อุ๊ย ได้ไพ่ดีด้วย'],
  peek:['อย่าแอบดูสิ!', 'ปิดไพ่ไม่ทัน!', 'เห็นหมดแล้วอะ'],
  rev:['เวียนหัวเลย', 'กลับทิศอีกแล้ว!'],
};
function pcBotTalk(st, E){
  if (!S || S.mode !== 'bot' || !E || st.winner != null) return;
  const me = S.me, pick = a => a[Math.floor(Math.random() * a.length)], bots = []; for (let i = 0; i < st.n; i++) if (i !== me) bots.push(i);
  let w = null, t = null; const v = E.k === 'play' ? E.card.v : null;
  if (E.k === 'play' && E.vic != null && E.vic !== me && ['W4', 'D2', 'R'].includes(v)) { w = E.vic; t = pick(E.who === me ? PC_TALK.hurtMe : PC_TALK.hurt); }
  else if (E.k === 'play' && v === 'S' && E.vic != null && E.vic !== me) { w = E.vic; t = pick(PC_TALK.skip); }
  else if (E.k === 'play' && E.vic === me && E.who !== me && ['W4', 'D2', 'R', 'S'].includes(v)) { w = E.who; t = pick(PC_TALK.gloat); }
  else if (E.k === 'play' && v === 'P' && E.who === me) { w = pick(bots); t = pick(PC_TALK.peek); }
  else if (E.k === 'play' && v === 'X') { w = pick(bots); t = pick(PC_TALK.swap); }
  else if (E.k === 'play' && v === 'T' && st.n > 2 && Math.random() < .4) { w = pick(bots); t = pick(PC_TALK.rev); }
  else if (E.k === 'catch' && E.who === me) { w = E.by; t = pick(PC_TALK.caught); }
  else if (E.k === 'take' && E.who !== me && Math.random() < .6) { w = E.who; t = pick(PC_TALK.take); }
  else if (E.k === 'play' && st.hands[E.who].length === 1 && E.who !== me && Math.random() < .7) { w = E.who; t = pick(PC_TALK.one); }
  else if (E.k === 'play' && E.who === me && st.hands[me].length === 1) { w = pick(bots); t = pick(PC_TALK.meOne); }
  if (w == null || !t) return;
  if (Math.random() < .25 && typeof PC_STK === 'object') t = 'stk:' + (/ใจร้าย|โอ๊ย|ฮือ|ไม่นะ|ไม่น่า/.test(t) ? 'cry' : /ฮึ่ม|ไม่ยุติธรรม|ข้าม/.test(t) ? 'angry' : /แฮ่|ฮิ|มือลั่น|รับไป/.test(t) ? 'laugh' : 'wow');
  setTimeout(() => { if (S && S.k === 'pc') showSay(w, t); }, v === 'R' ? 2300 : 1300);
}
/* ===== ไพ่ชมพู: ของเพิ่มรอบ 10 ข้อ ===== */
let pcBuildMode = null;
const PC_PER = {kind:'ใจดี', tease:'ขี้แกล้ง', pro:'เซียน', mid:'ทั่วไป'};
const pcLv = () => { const v = +pcPref('dutyPcLv', '1'); return [0, 1, 2].includes(v) ? v : 1; };
/* สถานีสายสีชมพู ใช้เป็นฉากแต่ละรอบ */
const PC_STATIONS = ['ศูนย์ราชการนนทบุรี','แคราย','สนามบินน้ำ','สามัคคี','กรมชลประทาน','แยกปากเกร็ด','เลี่ยงเมืองปากเกร็ด','แจ้งวัฒนะ-ปากเกร็ด 28','ศรีรัช','เมืองทองธานี','แจ้งวัฒนะ 14','ศูนย์ราชการเฉลิมพระเกียรติ','โทรคมนาคมแห่งชาติ','หลักสี่','ราชภัฏพระนคร','วงเวียนหลักสี่','รามอินทรา 3','ลาดปลาเค้า','รามอินทรา 31','มัยลาภ','วัชรพล','รามอินทรา 40','คู้บอน','รามอินทรา 83','วงแหวนตะวันออก','นพรัตน์','บางชัน','เศรษฐบุตรบำเพ็ญ','ตลาดมีนบุรี','มีนบุรี'];
const pcStation = r => { const i = (Math.max(1, r || 1) - 1) % PC_STATIONS.length; return {code:'PK' + String(i + 1).padStart(2, '0'), n:PC_STATIONS[i]}; };
/* สีตัวละครของเรา */
const PC_MYCOL = [
  {bg:'#F7A1C4', dk:'#C94C84', lt:'#FFD3E4', n:'ชมพู'}, {bg:'#8EC5F2', dk:'#3F7FB8', lt:'#CFE7FB', n:'ฟ้า'}, {bg:'#FFD66E', dk:'#C99A1E', lt:'#FFF0C2', n:'เหลือง'},
  {bg:'#8FE0B0', dk:'#2E9663', lt:'#D2F4E0', n:'เขียว'}, {bg:'#C9B2F5', dk:'#7E5BC9', lt:'#EAE0FF', n:'ม่วง'}, {bg:'#FFB58A', dk:'#D9713A', lt:'#FFE1CF', n:'ส้ม'},
  {bg:'#9FE3E0', dk:'#2E9A96', lt:'#D8F6F4', n:'มิ้นต์'}, {bg:'#F28B8B', dk:'#C0474F', lt:'#FFD6D6', n:'แดง'}];
/* ชุดแต่งตัว */
const PC_FITS = [{k:'none', n:'ไม่ใส่', p:0}, {k:'bow', n:'โบว์ชมพู', p:20}, {k:'cap', n:'หมวกแก๊ป', p:30}, {k:'flower', n:'ดอกไม้', p:30}, {k:'glass', n:'แว่นดำ', p:40},
  {k:'heart', n:'แว่นหัวใจ', p:40}, {k:'beanie', n:'หมวกไหมพรม', p:50}, {k:'party', n:'หมวกปาร์ตี้', p:50}, {k:'scarf', n:'ผ้าพันคอ', p:50}, {k:'phone', n:'หูฟัง', p:60},
  {k:'cat', n:'หูแมว', p:60}, {k:'staff', n:'หมวกพนักงานเดินรถ', p:80}, {k:'halo', n:'วงแหวนนางฟ้า', p:100}, {k:'crown', n:'มงกุฎ', p:150, w:10}];
function pcFitSvg(k){
  const heart = x => `<path transform="translate(${x} -1) scale(1.45)" d="M0 3C-6 -1 -6 -7 -2 -7C0 -7 0 -5 0 -4C0 -5 0 -7 2 -7C6 -7 6 -1 0 3Z" fill="#FF5C93" stroke="#C0306A" stroke-width=".6"/>`;
  return {
    bow:'<g transform="translate(-15 -22) rotate(-15)"><path d="M0 0L-12 -8Q-15 0 -12 8Z" fill="#F7A1C4" stroke="#C94C84" stroke-width="1.4"/><path d="M0 0L12 -8Q15 0 12 8Z" fill="#F7A1C4" stroke="#C94C84" stroke-width="1.4"/><circle r="3.6" fill="#E0699B" stroke="#C94C84" stroke-width="1.2"/></g>',
    cap:'<g><path d="M-20 -17Q-20 -35 0 -35Q20 -35 20 -17Z" fill="#E5484D" stroke="#A3243C" stroke-width="1.6"/><path d="M-4 -18Q14 -23 31 -16Q14 -11 -4 -15Z" fill="#C7323F" stroke="#A3243C" stroke-width="1.4"/><circle cx="0" cy="-34" r="2" fill="#A3243C"/><path d="M-12 -29q6 -3 10 -2" stroke="#fff" stroke-width="2" opacity=".5" fill="none" stroke-linecap="round"/></g>',
    flower:'<g transform="translate(16 -23)">' + [0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 4.6).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 4.6).toFixed(1)}" r="4" fill="#FFB8D4" stroke="#E0699B" stroke-width="1"/>`).join('') + '<circle r="3" fill="#FFD23F"/></g>',
    glass:'<g><rect x="-17" y="-5" width="14" height="9.6" rx="4.4" fill="#2A1830"/><rect x="3" y="-5" width="14" height="9.6" rx="4.4" fill="#2A1830"/><path d="M-3 -2h6M-17 -2l-6 -3M17 -2l6 -3" stroke="#2A1830" stroke-width="1.8"/><path d="M-14 -3l4 4M6 -3l4 4" stroke="#fff" stroke-width="1.4" opacity=".6"/></g>',
    heart:`<g>${heart(-9.5)}${heart(9.5)}<path d="M-3 -2h6" stroke="#C0306A" stroke-width="1.6"/></g>`,
    beanie:'<g><path d="M-21 -18Q-22 -39 0 -39Q22 -39 21 -18Z" fill="#8FE0B0" stroke="#2E9663" stroke-width="1.6"/><rect x="-22" y="-22" width="44" height="7" rx="3.5" fill="#2E9663"/><circle cx="0" cy="-41" r="4.6" fill="#fff" stroke="#2E9663" stroke-width="1.2"/><path d="M-12 -32v8M-4 -35v10M4 -35v10M12 -32v8" stroke="#2E9663" stroke-width="1.2" opacity=".5"/></g>',
    party:'<g transform="rotate(14 4 -22)"><path d="M-9 -20L4 -47L17 -20Z" fill="#8EC5F2" stroke="#3F7FB8" stroke-width="1.6" stroke-linejoin="round"/><path d="M-5 -28L13 -28M-1 -36L9 -36" stroke="#FFD66E" stroke-width="3"/><circle cx="4" cy="-48" r="3.6" fill="#F7A1C4" stroke="#fff" stroke-width="1"/></g>',
    scarf:'<g><path d="M-24 17Q0 29 24 17L25 23Q0 35 -25 23Z" fill="#E5484D" stroke="#A3243C" stroke-width="1.4"/><path d="M11 25l3 13l6 -2l-3 -12" fill="#E5484D" stroke="#A3243C" stroke-width="1.4"/><path d="M-16 23l4 2M-6 26l4 1M4 26l4 -1" stroke="#fff" stroke-width="1.6" opacity=".6"/></g>',
    phone:'<g><path d="M-27 -2Q-27 -40 0 -40Q27 -40 27 -2" stroke="#7E5BC9" stroke-width="4.4" fill="none"/><rect x="-33" y="-9" width="10" height="17" rx="4.4" fill="#C9B2F5" stroke="#7E5BC9" stroke-width="1.6"/><rect x="23" y="-9" width="10" height="17" rx="4.4" fill="#C9B2F5" stroke="#7E5BC9" stroke-width="1.6"/></g>',
    cat:'<g><path d="M-23 -15L-20 -35L-7 -22Z" fill="#FFF" stroke="#3B2340" stroke-width="1.6" stroke-linejoin="round"/><path d="M-20 -19L-19 -30L-11 -22Z" fill="#FFB8D4"/><path d="M23 -15L20 -35L7 -22Z" fill="#FFF" stroke="#3B2340" stroke-width="1.6" stroke-linejoin="round"/><path d="M20 -19L19 -30L11 -22Z" fill="#FFB8D4"/></g>',
    staff:'<g><path d="M-22 -22Q-24 -37 0 -38Q24 -37 22 -22Z" fill="#2B3A67" stroke="#1A2444" stroke-width="1.6"/><rect x="-21.4" y="-26" width="42.8" height="5" fill="#E0699B"/><path d="M-20 -21Q0 -14 20 -21L22 -17Q0 -9 -22 -17Z" fill="#1A2444"/><circle cx="0" cy="-31" r="3.4" fill="#FFD23F" stroke="#C9971E" stroke-width="1"/><path d="M-13 -34q7 -3 13 -2" stroke="#fff" stroke-width="1.6" opacity=".35" fill="none"/></g>',
    halo:'<g class="pcx-halo"><ellipse cx="0" cy="-33" rx="14" ry="4.4" fill="none" stroke="#FFF3B0" stroke-width="6" opacity=".6"/><ellipse cx="0" cy="-33" rx="14" ry="4.4" fill="none" stroke="#FFD23F" stroke-width="3"/></g>',
    crown:'<g><path d="M-13 -19L-15 -35L-7 -27L0 -39L7 -27L15 -35L13 -19Z" fill="#FFD23F" stroke="#C9971E" stroke-width="1.6" stroke-linejoin="round"/><path d="M-13 -22h26" stroke="#C9971E" stroke-width="1.4"/><circle cx="0" cy="-28" r="2.4" fill="#E5484D"/><circle cx="-8" cy="-24.6" r="1.6" fill="#4FA3E0"/><circle cx="8" cy="-24.6" r="1.6" fill="#4FA3E0"/><path d="M-10 -31l2 4" stroke="#fff" stroke-width="1.4" opacity=".7"/></g>',
  }[k] || '';
}
/* ข้อมูลตัวเรา: สี ชุด เหรียญ ของที่มี */
function pcMe(){ let m = {}; try { m = JSON.parse(localStorage.getItem('dutyPcMe') || '{}') || {}; } catch(e){} return {col:m.col == null ? 3 : m.col, fit:m.fit || 'none'}; }
function pcSetMe(m){ try { localStorage.setItem('dutyPcMe', JSON.stringify(m)); } catch(e){} }
const pcCoin = () => { const v = +pcPref('dutyPcCoin', '50'); return isFinite(v) ? v : 50; };
function pcAddCoin(n){ pcSetPref('dutyPcCoin', String(Math.max(0, pcCoin() + n))); }
function pcOwn(){ try { const a = JSON.parse(localStorage.getItem('dutyPcOwn') || '[]'); return Array.isArray(a) ? a : []; } catch(e) { return []; } }
function pcLookOf(st, i){ const L = st && st.looks && st.looks[i]; return L ? {C:PC_MYCOL[L.col] || pcSeatCol(i), fit:L.fit} : {C:pcSeatCol(i), fit:''}; }
/* ตั้งค่าตอนเริ่มเกม: นิสัยบอท และหน้าตาแต่ละคน */
function pcDecorate(st){
  const mode = pcBuildMode || (S && S.mode); pcBuildMode = null;
  st.looks = Array(st.n).fill(null);
  if (mode === 'online') { if (S && S.st && S.st.looks) st.looks = S.st.looks.slice(0, st.n).concat(Array(Math.max(0, st.n - S.st.looks.length)).fill(null)); if (S && S.me >= 0) st.looks[S.me] = pcMe(); else st.looks[0] = pcMe(); return st; }
  st.looks[0] = pcMe();
  if (mode === 'bot') {
    const lv = pcLv(), P = lv === 0 ? ['kind', 'kind', 'tease', 'kind'] : lv === 2 ? ['pro', 'tease', 'pro', 'pro'] : ['kind', 'tease', 'pro', 'mid'].sort(() => Math.random() - .5);
    st.pers = [null].concat(P.slice(0, st.n - 1)); st.lv = lv;
    const fits = PC_FITS.slice(1).sort(() => Math.random() - .5);
    for (let i = 1; i < st.n; i++) st.looks[i] = {col:i === 4 ? 4 : [3, 0, 1, 2][i % 4], fit:Math.random() < .7 ? fits[i].k : 'none'};
  }
  return st;
}
/* ออนไลน์: ส่งหน้าตาเราขึ้นห้อง */
async function pcLookSync(){
  if (!S || S.mode !== 'online' || S.k !== 'pc' || !S.st || S.me < 0 || !fb || !S.ref) return;
  const mine = pcMe(), cur = S.st.looks && S.st.looks[S.me];
  if (cur && cur.col === mine.col && cur.fit === mine.fit) return;
  if (S.pcLookBusy) return; S.pcLookBusy = 1;
  try { const {X, db} = fb; await X.runTransaction(db, async tx => { const s = await tx.get(S.ref); if (!s.exists()) return; const d = s.data(); if (!d.st) return; const st = JSON.parse(d.st); st.looks = st.looks || Array(st.n).fill(null); st.looks[S.me] = mine; tx.update(S.ref, {st:JSON.stringify(st), ver:d.ver + 1}); }); }
  catch(e) { console.warn('look', e); }
  setTimeout(() => { if (S) S.pcLookBusy = 0; }, 3000);
}

/* ---------- เสียงและเพลง ---------- */
const pcSndOk = () => { try { return typeof sndOn === 'function' && sndOn(); } catch(e) { return false; } };
function pcSnd(k){
  if (!pcSndOk()) return; let ac; try { ac = sndCtx(); } catch(e) { return; } if (!ac) return; const t = ac.currentTime + .02;
  try {
    if (k === 'slap') { crunch(ac, t, .1); tone(ac, t, 190, 80, .09, 'sine', .16); }
    else if (k === 'horn') { tone(ac, t, 392, 388, .5, 'triangle', .1); tone(ac, t, 494, 490, .5, 'triangle', .08); tone(ac, t + .55, 392, 388, .32, 'triangle', .1); tone(ac, t + .55, 494, 490, .32, 'triangle', .08); }
    else if (k === 'chime') { [1319, 1568, 2093].forEach((f, i) => tone(ac, t + i * .07, f, 0, .25, 'triangle', .09)); }
    else if (k === 'tick') { for (let i = 0; i < 14; i++) tone(ac, t + i * (.05 + i * .006), 1500, 0, .02, 'square', .04); tone(ac, t + 1.45, 660, 990, .16, 'triangle', .12); }
    else if (k === 'swoosh') { tone(ac, t, 220, 1400, .28, 'sine', .1); crunch(ac, t + .05, .06); }
    else if (k === 'station') { [784, 659, 523].forEach((f, i) => tone(ac, t + i * .28, f, 0, .5, 'sine', .1)); }
    else if (k === 'coin') { tone(ac, t, 988, 0, .08, 'square', .05); tone(ac, t + .08, 1319, 0, .22, 'square', .05); }
  } catch(e){}
}
const pcMusicOn = () => pcPref('dutyPcMusic', 'on') !== 'off';
let pcMus = null;
function pcMusicStart(){
  if (pcMus || !pcMusicOn() || !pcSndOk()) return; let ac; try { ac = sndCtx(); } catch(e) { return; } if (!ac) return;
  const MEL = [523, 659, 784, 880, 784, 659, 587, 659, 523, 587, 659, 784, 880, 1047, 880, 784, 698, 880, 1047, 880, 784, 659, 587, 523, 587, 659, 784, 659, 587, 523, 587, 0];
  const BAS = [131, 110, 87, 98], step = .3; let n = 0, next = ac.currentTime + .1;
  const out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
  const note = (f, t, d, type, v) => { if (!f) return; const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .05); };
  pcMus = {out, iv:setInterval(() => {
    const alive = S && S.k === 'pc' && gRoot && document.body.contains(gRoot) && !document.hidden && pcMusicOn() && pcSndOk();
    if (!alive) { pcMusicStop(); return; }
    while (next < ac.currentTime + .6) { const i = n % MEL.length; note(MEL[i], next, step * .9, 'triangle', .035); if (i % 8 === 0) note(BAS[(i / 8) % 4], next, step * 3.6, 'sine', .05); if (i % 2 === 0) note(MEL[i] ? MEL[i] * 2 : 0, next + step * .5, .06, 'sine', .008); next += step; n++; }
  }, 150)};
}
function pcMusicStop(){ if (!pcMus) return; clearInterval(pcMus.iv); try { pcMus.out.gain.value = 0; pcMus.out.disconnect(); } catch(e){} pcMus = null; }

/* ---------- ภารกิจรายวัน ---------- */
const PC_QUESTS = [
  {id:'win', n:'ชนะ 1 เกม', need:1, r:30}, {id:'w4', n:'ลงไพ่ +4 ให้ได้ 2 ใบ', need:2, r:15}, {id:'neo', n:'ลงไพ่ส่อง สลับมือ หรือ +สุ่ม 3 ใบ', need:3, r:15},
  {id:'call', n:'กดชมพูทัน 2 ครั้ง', need:2, r:15}, {id:'catch', n:'จับคนลืมกดชมพูได้ 1 ครั้ง', need:1, r:20}, {id:'combo', n:'ทำคอมโบ x3 ให้ได้', need:1, r:20},
  {id:'skip', n:'ลงไพ่ข้าม 3 ใบ', need:3, r:10}, {id:'rounds', n:'เล่นจบ 3 รอบ', need:3, r:15}, {id:'last7', n:'ลงไพ่ใบสุดท้ายเป็นเลข 7', need:1, r:25},
  {id:'stack', n:'ซ้อน +2 หรือ +4 กลับ 2 ครั้ง', need:2, r:15}];
const pcToday = () => { const d = new Date(Date.now() + 7 * 3600e3); return d.toISOString().slice(0, 10); };
function pcDaily(){
  const d = pcToday(); let Q = null; try { Q = JSON.parse(localStorage.getItem('dutyPcDaily') || 'null'); } catch(e){}
  if (!Q || Q.d !== d) { let seed = [...d].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0; const pool = PC_QUESTS.map(q => q.id), pick = [];
    while (pick.length < 3) { seed = (seed * 1103515245 + 12345) >>> 0; const id = pool.splice(seed % pool.length, 1)[0]; pick.push(id); }
    Q = {d, ids:pick, p:{}, done:{}, bonus:0}; try { localStorage.setItem('dutyPcDaily', JSON.stringify(Q)); } catch(e){} }
  return Q;
}
function pcQuest(id, k){
  const Q = pcDaily(); if (!Q.ids.includes(id) || Q.done[id]) return; const q = PC_QUESTS.find(x => x.id === id);
  Q.p[id] = Math.min(q.need, (Q.p[id] || 0) + (k || 1));
  if (Q.p[id] >= q.need) { Q.done[id] = 1; pcAddCoin(q.r); pcRankAdd(1); setTimeout(() => { gToast(`ภารกิจสำเร็จ! ${q.n} ได้ ${q.r} เหรียญ`); pcSnd('coin'); }, 1200);
    if (!Q.bonus && Q.ids.every(x => Q.done[x])) { Q.bonus = 1; pcAddCoin(30); setTimeout(() => gToast('ทำภารกิจครบ 3 ข้อ รับโบนัสอีก 30 เหรียญ!'), 3600); } }
  try { localStorage.setItem('dutyPcDaily', JSON.stringify(Q)); } catch(e){}
}
function pcQuestSheet(){
  const Q = pcDaily(), b = document.createElement('div'); b.className = 'gm-end pcq-pop';
  b.innerHTML = `<div class="gm-endc pcq"><b>ภารกิจรายวัน</b><p class="pcq-coin">${pcCoinSvg()}<span>${pcCoin()}</span> เหรียญ</p>
    ${Q.ids.map(id => { const q = PC_QUESTS.find(x => x.id === id), g = Q.p[id] || 0, ok = Q.done[id]; return `<div class="pcq-r${ok ? ' ok' : ''}"><div><b>${q.n}</b><i style="--p:${g / q.need * 100}%"></i></div><em>${ok ? 'สำเร็จ' : g + '/' + q.need}</em><small>${pcCoinSvg()}${q.r}</small></div>`; }).join('')}
    <p class="pcq-note">ทำครบ 3 ข้อรับโบนัสอีก 30 เหรียญ ภารกิจเปลี่ยนใหม่ทุกวันตอนเที่ยงคืน<br>ชนะเกมได้อีก 10 เหรียญ เอาเหรียญไปแลกชุดน้องได้ที่ "ตัวละครของฉัน"</p>
    <div class="ms-prebtn"><button type="button" class="gm-btn" data-me>ตัวละครของฉัน</button><button type="button" class="gm-btn main" data-x>ปิด</button></div></div>`;
  (gRoot || document.body).appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
  b.querySelector('[data-me]').onclick = () => { b.remove(); pcMeSheet(); };
}
const pcCoinSvg = () => '<svg class="pcq-c" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#FFD23F" stroke="#C9971E" stroke-width="1.6"/><circle cx="10" cy="10" r="5.6" fill="none" stroke="#C9971E" stroke-width="1.2"/><path d="M6 6.4l2 2" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>';

/* ---------- ตัวละครของฉัน: สี ชุด ร้านค้า ---------- */
function pcMeSheet(){
  const b = document.createElement('div'); b.className = 'gm-end pcq-pop'; (gRoot || document.body).appendChild(b);
  const draw = () => {
    const me = pcMe(), own = pcOwn(), coin = pcCoin(), wins = pcWins();
    b.innerHTML = `<div class="gm-endc pcme"><b>ตัวละครของฉัน</b><div class="pcme-hero">${pcChibi(PC_MYCOL[me.col], {e:'happy', m:'grin'}, {sz:120, fit:me.fit, cls:'r-hop'})}</div>
      <p class="pcq-coin">${pcCoinSvg()}<span>${coin}</span> เหรียญ</p>
      <h4>สีตัวรถ</h4><div class="pcme-cols">${PC_MYCOL.map((c, i) => `<button type="button" data-col="${i}" class="${i === me.col ? 'on' : ''}" style="--c:${c.bg};--d:${c.dk}" aria-label="สี${c.n}"></button>`).join('')}</div>
      <h4>ชุดแต่งตัว</h4><div class="pcme-fits">${PC_FITS.map(f => { const has = f.p === 0 || own.includes(f.k), lock = f.w && wins < f.w; return `<button type="button" data-fit="${f.k}" class="${me.fit === f.k ? 'on' : ''}${has ? '' : ' buy'}${lock ? ' lk' : ''}">${pcChibi(PC_MYCOL[me.col], {e:'open', m:'smile'}, {sz:46, fit:f.k})}<span>${f.n}</span>${has ? (me.fit === f.k ? '<em>ใส่อยู่</em>' : '') : lock ? `<em>ชนะ ${f.w} ครั้ง</em>` : `<em>${pcCoinSvg()}${f.p}</em>`}</button>`; }).join('')}</div>
      <p class="pcq-note">เพื่อนที่เล่นออนไลน์ด้วยจะเห็นตัวละครของเราแบบนี้</p><button type="button" class="gm-btn main" data-x>เสร็จแล้ว</button></div>`;
    b.querySelectorAll('[data-col]').forEach(x => x.onclick = () => { const m = pcMe(); m.col = +x.dataset.col; pcSetMe(m); gSfx('tap'); draw(); pcApplyMe(); });
    b.querySelectorAll('[data-fit]').forEach(x => x.onclick = () => { const f = PC_FITS.find(y => y.k === x.dataset.fit), m = pcMe(), own2 = pcOwn();
      if (f.p && !own2.includes(f.k)) { if (f.w && pcWins() < f.w) { gToast(`ต้องชนะอีก ${f.w - pcWins()} ครั้งถึงจะปลดล็อก`); return; } if (pcCoin() < f.p) { gToast(`เหรียญยังไม่พอ ขาดอีก ${f.p - pcCoin()} เหรียญ ทำภารกิจรายวันเพิ่มได้นะ`); return; }
        pcAddCoin(-f.p); own2.push(f.k); try { localStorage.setItem('dutyPcOwn', JSON.stringify(own2)); } catch(e){} pcSnd('coin'); gToast(`ได้${f.n}แล้ว!`); }
      m.fit = f.k; pcSetMe(m); gSfx('pop'); draw(); pcApplyMe(); });
  };
  draw(); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
}
function pcApplyMe(){ if (!S || S.k !== 'pc' || !S.st) return; if (S.mode === 'online') { pcLookSync(); return; } S.st.looks = S.st.looks || Array(S.st.n).fill(null); S.st.looks[S.me] = pcMe(); play(); }

/* ---------- อันดับประจำสัปดาห์ ---------- */
function pcRankAdd(pts){
  const wk = msWeek(); let R = {}; try { R = JSON.parse(localStorage.getItem('dutyPcWeek')) || {}; } catch(e){}
  if (R.wk !== wk) R = {wk, pts:0}; R.pts = Math.min(5000, R.pts + pts); try { localStorage.setItem('dutyPcWeek', JSON.stringify(R)); } catch(e){}
  pcRankPush(R);
}
async function pcRankPush(R){ try { const {X, db, uid} = await fbReady(); await X.setDoc(X.doc(db, 'msrank', 'pc' + R.wk, 'p', uid), {n:myName().slice(0, 40), pts:R.pts, ts:Date.now()}); } catch(e) { console.warn('pcrank', e); } }
function pcRankSheet(){
  const b = document.createElement('div'); b.className = 'gm-end ms-pop'; const wk = msWeek(); let R = {}; try { R = JSON.parse(localStorage.getItem('dutyPcWeek')) || {}; } catch(e){}
  const mine = R.wk === wk ? R.pts : 0;
  b.innerHTML = `<div class="gm-endc ms-rkw"><b>อันดับไพ่ชมพูประจำสัปดาห์</b><p class="ms-rkme">แต้มของเราสัปดาห์นี้ <b>${mine}</b></p><div class="ms-rkl" id="pcRkl"><p class="ms-note">กำลังโหลด...</p></div>
    <p class="ms-note">ชนะบอท +3 (บอทเก่ง +4) ชนะเพื่อนออนไลน์ +6 เล่นจนจบเกม +1 ทำภารกิจรายวันสำเร็จ +1<br>เริ่มนับใหม่ทุกวันจันทร์</p><button type="button" class="gm-btn main" data-x>ปิด</button></div>`;
  (gRoot || document.body).appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); };
  (async () => { const box = b.querySelector('#pcRkl');
    try { if (mine) await pcRankPush(R); const {X, db, uid} = await fbReady(), q = X.query(X.collection(db, 'msrank', 'pc' + wk, 'p'), X.orderBy('pts', 'desc'), X.limit(30)), sn = await X.getDocs(q); const L = [];
      sn.forEach(d => L.push(Object.assign({id:d.id}, d.data())));
      box.innerHTML = L.length ? L.map((v, i) => `<div class="ms-rkr${v.id === uid ? ' me' : ''}"><span class="p${i < 3 ? i + 1 : ''}">${i + 1}</span><b>${gEsc(v.n || '')}</b><em>${v.pts} แต้ม</em></div>`).join('') : '<p class="ms-note">สัปดาห์นี้ยังไม่มีใครเล่น เป็นคนแรกเลย!</p>';
    } catch(e) { console.warn(e); box.innerHTML = '<p class="ms-note">ต่ออินเทอร์เน็ตไม่ได้ ลองใหม่อีกครั้ง</p>'; } })();
}

/* ---------- ติดตามเหตุการณ์: คอมโบ สถิติ ภารกิจ ---------- */
function pcTrack(st, E){
  if (!E || E.seq == null) return; const me = S.me;
  if (E.k === 'deal') { S.pcCombo = Array(st.n).fill(0); if (st.round === 1) S.pcStat = {got:Array(st.n).fill(0), atk:Array(st.n).fill(0), best:{v:0, who:null}}; return; }
  const C = S.pcCombo = S.pcCombo && S.pcCombo.length === st.n ? S.pcCombo : Array(st.n).fill(0);
  const T = S.pcStat = S.pcStat || {got:Array(st.n).fill(0), atk:Array(st.n).fill(0), best:{v:0, who:null}};
  if (E.k === 'play') {
    C[E.who] = (C[E.who] || 0) + 1; if (C[E.who] > T.best.v) T.best = {v:C[E.who], who:E.who};
    const v = E.card.v; if (['W4', 'D2', 'S', 'R'].includes(v)) T.atk[E.who]++;
    if (v === 'R' && E.vic != null) T.got[E.vic] += E.rn || 0;
    if (!E.pend && (v === 'D2' || v === 'W4') && E.vic != null) T.got[E.vic] += v === 'D2' ? 2 : 4;
    if (E.who === me) {
      if (C[me] >= 2) { pcSnd('chime'); }
      if (C[me] === 3) pcQuest('combo');
      if (v === 'W4') pcQuest('w4'); if (['P', 'X', 'R'].includes(v)) pcQuest('neo'); if (v === 'S') pcQuest('skip');
      if (E.pend && E.pend > (v === 'D2' ? 2 : 4)) pcQuest('stack');
      if (st.rw && st.rw.who === me && st.rw.seq === st.seq && v === 7) pcQuest('last7');
    }
  } else if (['draw', 'drawok', 'take', 'catch'].includes(E.k)) { C[E.who] = 0; if (E.k === 'take') T.got[E.who] += E.n; if (E.k === 'catch') T.got[E.who] += 2; }
  else if (E.k === 'chal') { const lo = E.ok ? E.by : E.who; C[lo] = 0; T.got[lo] += E.ok ? 4 : 6; }
  if (E.k === 'call' && E.who === me) pcQuest('call');
  if (E.k === 'catch' && E.by === me) pcQuest('catch');
  if (st.rw && st.rw.seq === st.seq && S.pcRwSeen !== st.seq) { S.pcRwSeen = st.seq; pcQuest('rounds'); }
}
const pcComboBadge = i => { const n = S.pcCombo && S.pcCombo[i] || 0; return n >= 2 ? `<i class="pcx-cmb${n >= 4 ? ' hot' : ''}"><svg viewBox="0 0 12 14"><path d="M6 0C7 4 11 5 11 9a5 5 0 0 1-10 0c0-2 1-3 2-4c0 2 1 3 2 3C5 5 4 3 6 0z" fill="#FF8A3D"/><path d="M6 6c1 2 3 3 3 5a3 3 0 0 1-6 0c0-1 1-2 1-2c0 1 1 2 2 1c-1-1-1-3 0-4z" fill="#FFD23F"/></svg>x${n}</i>` : ''; };

/* ---------- ฉากรถไฟและสถานี ---------- */
function pcTrainSide(){ const car = (x, front) => `<g transform="translate(${x} 0)"><rect x="0" y="4" width="62" height="24" rx="${front ? 10 : 5}" fill="#F7A1C4" stroke="#C94C84" stroke-width="1.6"/>${front ? '<path d="M50 4q12 0 12 12v4h-8q-4 -10 -4 -16z" fill="#CDEBFF" stroke="#C94C84" stroke-width="1.2"/>' : ''}<rect x="0" y="17" width="62" height="3.6" fill="#fff" opacity=".9"/>${[6, 20, 34].map(w => `<rect x="${w}" y="8" width="10" height="7" rx="2" fill="#CDEBFF"/>`).join('')}<rect x="4" y="27" width="54" height="7" rx="3" fill="#C94C84"/></g>`;
  return `<svg viewBox="0 0 200 36">${car(0)}${car(66)}${car(132, 1)}</svg>`; }
function pcSceneHtml(){ return `<div class="pcx-scene" aria-hidden="true"><i class="pcx-beam"></i><span class="pcx-strain">${pcTrainSide()}</span></div>`; }
function pcStnHtml(st){ const s = pcStation(st.round); return `<span>${s.code}</span>สถานี${gEsc(s.n)}<small>รอบที่ ${st.round}</small>${st.rules && st.rules.fast ? '<em>สายฟ้า</em>' : ''}${st.rules && st.rules.party ? '<em>ปาร์ตี้</em>' : ''}`; }
function pcArrive(st){
  if (!gRoot) return; const s = pcStation(st.round), old = document.querySelector('.pcx-bfx'); if (old) old.remove();
  const b = document.createElement('div'); b.className = 'pcx-bfx k-arr'; b.innerHTML = `<div class="pcx-arr">${pcTrainSide()}</div><b class="pcx-btx" style="--c:#C94C84">ถึงสถานี${gEsc(s.n)}</b><small class="pcx-arrc">${s.code} เริ่มรอบที่ ${st.round}</small>`;
  document.body.appendChild(b); pcSnd('station'); setTimeout(() => { b.classList.add('bye'); setTimeout(() => b.remove(), 300); }, 1900);
}

/* ---------- โหมดสายฟ้า: นับเวลา 10 วินาที ---------- */
function pcTimer(body, st, myTurn){
  const el = body.querySelector('#pxTmr'); if (!el) return;
  const on = st.rules && st.rules.fast && myTurn && st.phase === 'play' && st.winner == null, key = st.seq + ':' + st.turn;
  if (!on) { el.innerHTML = ''; clearTimeout(S.pcTmrT); S.pcTmrK = null; return; }
  if (S.pcTmrK === key) return; S.pcTmrK = key; clearTimeout(S.pcTmrT);
  const extra = st.ev && st.ev.k === 'play' && st.ev.card && typeof st.ev.card.v !== 'number' ? 1.5 : 0, sec = 10 + extra;
  el.innerHTML = `<i style="animation-duration:${sec}s"></i><span>ลงไพ่ใน 10 วินาที</span>`;
  S.pcTmrT = setTimeout(() => { if (!S || S.k !== 'pc' || S.pcTmrK !== key) return; const s2 = S.st, me = S.me;
    const ns = s2.pend ? PC.take(s2, me) : s2.drew != null ? PC.pass(s2, me) : PC.drawOne(s2, me); if (ns) { gToast('หมดเวลา!'); commit(ns); } }, sec * 1000);
}

/* ---------- ฉากชนะจัดเต็ม ---------- */
function pcEndHero(){
  const st = S.st, w = st.winner, T = S.pcStat, nm = i => i === S.me ? 'คุณ' : (S.names[i] || 'ผู้เล่น ' + (i + 1));
  setTimeout(pcConfetti, 200); pcSnd('horn');
  const H = [];
  if (T) { const g = T.got.indexOf(Math.max(...T.got)); if (T.got[g] > 0) H.push(['โดนบวกเยอะสุด', `${nm(g)} รับไป ${T.got[g]} ใบ`]);
    const a = T.atk.indexOf(Math.max(...T.atk)); if (T.atk[a] > 0) H.push(['สายแกล้ง', `${nm(a)} ลงไพ่โจมตี ${T.atk[a]} ใบ`]);
    if (T.best.v >= 2) H.push(['คอมโบสูงสุด', `${nm(T.best.who)} x${T.best.v}`]); }
  return `<div class="pcx-ehero">${pcMascot(st, w, 120)}<i class="pcx-espot"></i></div>${H.length ? `<div class="pcx-ehl">${H.map(([a, b]) => `<p><small>${a}</small><b>${gEsc(b)}</b></p>`).join('')}</div>` : ''}`;
}
function pcConfetti(){
  const box = document.createElement('div'); box.className = 'pcx-conf'; const cols = ['#F7A1C4', '#8EC5F2', '#FFD66E', '#8FE0B0', '#C9B2F5', '#FFB58A', '#E5484D'];
  box.innerHTML = Array.from({length:70}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${cols[i % cols.length]};animation-delay:${(Math.random() * 1.2).toFixed(2)}s;animation-duration:${(2.2 + Math.random() * 1.8).toFixed(2)}s;--x:${(Math.random() * 80 - 40).toFixed(0)}px;--r:${Math.floor(Math.random() * 720)}deg;${i % 3 ? '' : 'border-radius:50%;'}"></i>`).join('');
  document.body.appendChild(box); setTimeout(() => box.remove(), 4800);
}
/* ===== ดวลการ์ด: ข้อมูลการ์ดและรูป ===== */
const DC_EL = {
  fire:{n:'ไฟ', c:'#FF6B3D', d:'#B8361A', l:'#FFD0B8', bg:['#FFB38A', '#E2451F']},
  water:{n:'น้ำ', c:'#3FA9F5', d:'#1F6FB0', l:'#CDEBFF', bg:['#9ED8FF', '#2C7FD0']},
  wind:{n:'ลม', c:'#4FC487', d:'#23875A', l:'#CFF3DE', bg:['#A8EFC6', '#2FA06A']},
  light:{n:'แสง', c:'#FFC93C', d:'#C9901A', l:'#FFF2C4', bg:['#FFF1B0', '#F2B21E']},
  dark:{n:'มืด', c:'#8A5CD8', d:'#4E2C94', l:'#E3D6FF', bg:['#A98BE8', '#2A1650']},
};
/* ธาตุที่ชนะทาง: โจมตีใส่ธาตุที่แพ้ทาง +300 */
const DC_BEAT = {fire:'wind', wind:'water', water:'fire', light:'dark', dark:'light'};
const DC_RAR = {N:{n:'ธรรมดา', c:'#B9A9C4'}, R:{n:'หายาก', c:'#9FB8D8'}, SR:{n:'หายากมาก', c:'#F2B21E'}, UR:{n:'ตำนาน', c:'#E0699B'}, LR:{n:'ตำนานสูงสุด', c:'#FFD23F'}, FU:{n:'ร่างรวม', c:'#B48BF0'}};
/* การ์ดทั้งหมด
   มอนสเตอร์: k:'m', side t ฝั่งรถไฟ / m ฝั่งมอนสเตอร์, el ธาตุ, lv ดาว, atk, def, fx เอฟเฟกต์ตอนลงสนาม
   เวท: k:'s' ใช้ทันที / กับดัก: k:'r' คว่ำไว้ ทำงานเอง */
const DC_CARDS = {
  t01:{k:'m', n:'น้องจุดไฟ', side:'t', el:'fire', lv:2, atk:800, def:600, r:'N', art:{col:7, fit:'none', fx:'fire'}},
  t02:{k:'m', n:'น้องหยดน้ำ', side:'t', el:'water', lv:2, atk:700, def:900, r:'N', art:{col:1, fit:'none', fx:'water'}},
  t03:{k:'m', n:'น้องสายลม', side:'t', el:'wind', lv:2, atk:900, def:500, r:'N', art:{col:3, fit:'cap', fx:'wind'}},
  t04:{k:'m', n:'น้องแสงเช้า', side:'t', el:'light', lv:3, atk:1000, def:800, r:'N', art:{col:2, fit:'flower', fx:'light'}},
  t05:{k:'m', n:'น้องโคมไฟ', side:'t', el:'fire', lv:3, atk:1200, def:700, r:'N', art:{col:5, fit:'party', fx:'fire'}},
  t06:{k:'m', n:'น้องคลื่นฟ้า', side:'t', el:'water', lv:3, atk:1000, def:1200, r:'N', art:{col:6, fit:'glass', fx:'water'}},
  t07:{k:'m', n:'น้องใบพัด', side:'t', el:'wind', lv:4, atk:1500, def:1000, r:'R', art:{col:3, fit:'phone', fx:'wind'}, fx:'draw1', fxt:'ลงสนามแล้วจั่วการ์ด 1 ใบ'},
  t08:{k:'m', n:'น้องนักดับเพลิง', side:'t', el:'water', lv:4, atk:1400, def:1600, r:'R', art:{col:7, fit:'beanie', fx:'water'}},
  t09:{k:'m', n:'น้องพนักงานเดินรถ', side:'t', el:'light', lv:4, atk:1600, def:1200, r:'R', art:{col:0, fit:'staff', fx:'light'}, fx:'heal500', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 500'},
  t10:{k:'m', n:'น้องรถด่วนสายฟ้า', side:'t', el:'wind', lv:5, atk:2000, def:1500, r:'SR', art:{col:6, fit:'glass', fx:'bolt'}, fx:'pierce', fxt:'ตีทะลวง ตีตัวตั้งรับแล้วยังทำดาเมจส่วนต่าง'},
  t11:{k:'m', n:'น้องหัวรถจักรเพลิง', side:'t', el:'fire', lv:6, atk:2300, def:1600, r:'SR', art:{col:7, fit:'scarf', fx:'fire2'}},
  t14:{k:'m', n:'น้องหิมะ', side:'t', el:'water', lv:5, atk:1800, def:2100, r:'SR', art:{col:6, fit:'beanie', fx:'snow'}},
  t12:{k:'m', n:'โมโนเรลเทวดา', side:'t', el:'light', lv:7, atk:2600, def:2200, r:'UR', art:{col:2, fit:'halo', fx:'holy'}, fx:'kill_low', fxt:'ลงสนามแล้วทำลายมอนสเตอร์ศัตรูที่ ATK ต่ำสุด 1 ตัว'},
  t13:{k:'m', n:'ราชาขบวนชมพู', side:'t', el:'light', lv:8, atk:3000, def:2500, r:'UR', art:{col:0, fit:'crown', fx:'holy'}, fx:'heal1000', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 1000'},
  m14:{k:'m', n:'ภูตไฟน้อย', side:'m', el:'fire', lv:1, atk:500, def:400, r:'N', art:{m:'wisp', a:'#FF8A3D', b:'#FFD23F'}},
  m01:{k:'m', n:'ค้างคาวเงา', side:'m', el:'dark', lv:2, atk:900, def:300, r:'N', art:{m:'bat', a:'#5B3A8E', b:'#2A1650'}},
  m02:{k:'m', n:'สไลม์พิษ', side:'m', el:'water', lv:2, atk:600, def:1000, r:'N', art:{m:'slime', a:'#7ED957', b:'#3E9B2C'}},
  m03:{k:'m', n:'หมาป่าเพลิง', side:'m', el:'fire', lv:3, atk:1300, def:600, r:'N', art:{m:'wolf', a:'#D88A5A', b:'#7A2A12', mane:['#FFF3A0', '#FF8A3D', '#C9301A']}},
  m04:{k:'m', n:'ภูตพายุ', side:'m', el:'wind', lv:3, atk:1100, def:800, r:'N', art:{m:'ghost', a:'#E8FFF4', b:'#1F7A5E'}},
  m05:{k:'m', n:'อัศวินกระดูก', side:'m', el:'dark', lv:4, atk:1600, def:1300, r:'R', art:{m:'knight', a:'#E8E2D6', b:'#5B4A6E'}},
  m06:{k:'m', n:'โกเลมหินผา', side:'m', el:'wind', lv:4, atk:1000, def:2000, r:'R', art:{m:'golem', a:'#9C9288', b:'#5E564F'}},
  m07:{k:'m', n:'แมงกะพรุนวิญญาณ', side:'m', el:'water', lv:4, atk:1500, def:1400, r:'R', art:{m:'jelly', a:'#9EE7FF', b:'#5C7CFA'}, fx:'burn500', fxt:'ลงสนามแล้วทำดาเมจคู่ต่อสู้ 500'},
  m11:{k:'m', n:'ปีศาจหน้ากาก', side:'m', el:'dark', lv:5, atk:2100, def:1200, r:'SR', art:{m:'mask', a:'#E5484D', b:'#3B1030'}},
  m12:{k:'m', n:'อินทรีฟ้าคำราม', side:'m', el:'wind', lv:5, atk:1900, def:1700, r:'SR', art:{m:'eagle', a:'#4A7BD0', b:'#22365E'}},
  m08:{k:'m', n:'จอมเวทมืด', side:'m', el:'dark', lv:6, atk:2400, def:1800, r:'SR', art:{m:'mage', a:'#4E2C94', b:'#1A0B33'}, fx:'break_trap', fxt:'ลงสนามแล้วทำลายกับดักที่คว่ำไว้ของคู่ต่อสู้ 1 ใบ'},
  m13:{k:'m', n:'ปูยักษ์เกราะทอง', side:'m', el:'water', lv:6, atk:2200, def:2400, r:'SR', art:{m:'crab', a:'#F2B21E', b:'#9A5B0E'}},
  m09:{k:'m', n:'มังกรเพลิงนรก', side:'m', el:'fire', lv:7, atk:2700, def:2000, r:'UR', art:{m:'dragon', a:'#E2451F', b:'#5A1206', e:'#FFE36E'}, fx:'burn500', fxt:'ลงสนามแล้วพ่นไฟใส่คู่ต่อสู้ 500'},
  m10:{k:'m', n:'มังกรสายฟ้าดำ', side:'m', el:'dark', lv:8, atk:3000, def:2500, r:'UR', art:{m:'dragon', a:'#3B2A6E', b:'#120826', e:'#7EE8FF'}, fx:'pierce', fxt:'ตีทะลวง ตีตัวตั้งรับแล้วยังทำดาเมจส่วนต่าง'},
  b01:{k:'m', n:'เพนกวินน้ำแข็ง', side:'b', el:'water', lv:2, atk:800, def:900, r:'N', art:{m:'penguin', a:'#3B4A7A', b:'#1A2444'}},
  b02:{k:'m', n:'แมวนินจา', side:'b', el:'wind', lv:3, atk:1300, def:700, r:'N', art:{m:'cat', a:'#FFB58A', b:'#D9713A'}},
  b03:{k:'m', n:'กระต่ายจอมเวท', side:'b', el:'light', lv:3, atk:1000, def:1100, r:'N', art:{m:'bunny', a:'#FFFFFF', b:'#E3D6FF'}, fx:'heal500', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 500'},
  b04:{k:'m', n:'นกฮูกปราชญ์', side:'b', el:'dark', lv:4, atk:1300, def:1500, r:'R', art:{m:'owl', a:'#B88A5C', b:'#6E4A2A'}, fx:'draw1', fxt:'ลงสนามแล้วจั่วการ์ด 1 ใบ'},
  b05:{k:'m', n:'หมีนักรบ', side:'b', el:'fire', lv:4, atk:1700, def:1100, r:'R', art:{m:'bear', a:'#A8774E', b:'#5E3A1E'}},
  b06:{k:'m', n:'แพนด้ากังฟู', side:'b', el:'wind', lv:4, atk:1600, def:1400, r:'R', art:{m:'panda', a:'#FFFFFF', b:'#2A2A33'}, fx:'pierce', fxt:'ตีทะลวง ตีตัวตั้งรับแล้วยังทำดาเมจส่วนต่าง'},
  b07:{k:'m', n:'เต่ายักษ์ภูผา', side:'b', el:'water', lv:5, atk:1500, def:2600, r:'SR', art:{m:'turtle', a:'#5DBB8A', b:'#23704A'}},
  b08:{k:'m', n:'จิ้งจอกเก้าหาง', side:'b', el:'fire', lv:6, atk:2400, def:1700, r:'SR', art:{m:'fox', a:'#FF9A4A', b:'#C9541A'}, fx:'burn500', fxt:'ลงสนามแล้วปล่อยไฟจิ้งจอกใส่คู่ต่อสู้ 500'},
  b09:{k:'m', n:'ยูนิคอร์นสายรุ้ง', side:'b', el:'light', lv:7, atk:2600, def:2300, r:'UR', art:{m:'unicorn', a:'#FFFFFF', b:'#E3D6FF'}, fx:'heal1000', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 1000'},
  b10:{k:'m', n:'นาคราชสามเศียร', side:'b', el:'water', lv:8, atk:3000, def:2700, r:'UR', art:{m:'naga', a:'#3FBF9A', b:'#0E5A44'}, fx:'kill_low', fxt:'ลงสนามแล้วทำลายมอนสเตอร์ศัตรูที่ ATK ต่ำสุด 1 ตัว'},
  b11:{k:'m', n:'พญาครุฑ', side:'b', el:'wind', lv:8, atk:3100, def:2400, r:'UR', art:{m:'garuda', a:'#E5484D', b:'#8A1020'}, fx:'pierce', fxt:'ตีทะลวง ตีตัวตั้งรับแล้วยังทำดาเมจส่วนต่าง'},
  x01:{k:'m', n:'มังกรชมพูพิทักษ์สาย', side:'t', el:'light', lv:8, atk:3300, def:2600, r:'LR', art:{epic:'pdragon'}, fx:'purge', fxt:'ลงสนามแล้วทำลายมอนสเตอร์ศัตรูทุกตัวที่ ATK 1500 ลงไป'},
  x02:{k:'m', n:'จักรพรรดิโมโนเรลทองคำ', side:'t', el:'light', lv:8, atk:3200, def:2800, r:'LR', art:{epic:'emperor'}, fx:'emperor', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 1000 และจั่วการ์ด 1 ใบ'},
  x03:{k:'m', n:'ฟีนิกซ์เพลิงอรุณ', side:'t', el:'fire', lv:7, atk:2900, def:2200, r:'LR', art:{epic:'phoenix'}, fx:'burn800', fxt:'ลงสนามแล้วพ่นเพลิงใส่คู่ต่อสู้ 800'},
  x04:{k:'m', n:'ราชันย์ปีศาจเงา', side:'m', el:'dark', lv:8, atk:3400, def:3000, r:'LR', art:{epic:'demon'}, fx:'doom', fxt:'ลงสนามแล้วทำลายมอนสเตอร์ศัตรูที่ ATK สูงสุด 1 ตัว'},
  f01:{k:'s', n:'รวมร่าง', r:'SR', fx:'fusion', tg:'fuse', fxt:'เอามอนสเตอร์ของเรา 2 ตัวมารวมร่างเป็นตัวใหม่ ธาตุตามตัวที่ ATK สูงกว่า', art:{s:'fusion'}},
  u01:{k:'m', n:'ไททันเพลิงหลอมรวม', side:'f', fu:1, el:'fire', lv:7, atk:2800, def:2200, r:'FU', art:{m:'golem', a:'#FF8A3D', b:'#8A1A06', e:'#FFE36E'}},
  u02:{k:'m', n:'เลวีอาธานวารี', side:'f', fu:1, el:'water', lv:7, atk:2700, def:2600, r:'FU', art:{m:'naga', a:'#5CC2FF', b:'#123E7A'}},
  u03:{k:'m', n:'กริฟฟอนพายุ', side:'f', fu:1, el:'wind', lv:7, atk:2800, def:2000, r:'FU', art:{m:'eagle', a:'#FFD23F', b:'#7A4A00', e:'#7EE8FF'}},
  u04:{k:'m', n:'อัศวินแสงรวมพลัง', side:'f', fu:1, el:'light', lv:7, atk:2900, def:2300, r:'FU', art:{m:'knight', a:'#FFF3C4', b:'#C98A14', e:'#7EE8FF'}},
  u05:{k:'m', n:'ไคเมร่าเงามืด', side:'f', fu:1, el:'dark', lv:7, atk:3000, def:1900, r:'FU', art:{m:'dragon', a:'#6A3FB8', b:'#1A0B33', e:'#FF3B4A'}},
  s01:{k:'s', n:'ยาเติมพลัง', r:'N', fx:'heal1000', fxt:'ฟื้นแต้มชีวิต 1000', art:{s:'potion'}},
  s02:{k:'s', n:'ลูกไฟ', r:'N', fx:'burn800', fxt:'ทำดาเมจคู่ต่อสู้ 800', art:{s:'fireball'}},
  s04:{k:'s', n:'เติมถ่าน', r:'N', fx:'buff800', tg:'my', fxt:'มอนสเตอร์ของเรา 1 ตัว ATK +800 จนจบเทิร์น', art:{s:'coal'}},
  s05:{k:'s', n:'จั่วด่วน', r:'R', fx:'draw2', fxt:'จั่วการ์ด 2 ใบ', art:{s:'cards'}},
  s06:{k:'s', n:'คืนชีพ', r:'R', fx:'revive', fxt:'เรียกมอนสเตอร์ ATK สูงสุดในสุสานของเรากลับมา', art:{s:'revive'}},
  s07:{k:'s', n:'พายุกวาดล้าง', r:'R', fx:'clear_trap', fxt:'ทำลายกับดักที่คว่ำไว้ของคู่ต่อสู้ทั้งหมด', art:{s:'storm'}},
  s08:{k:'s', n:'พลังสามัคคี', r:'R', fx:'team400', fxt:'มอนสเตอร์ของเราทุกตัว ATK +400 จนจบเทิร์น', art:{s:'team'}},
  s03:{k:'s', n:'สายฟ้าฟาด', r:'SR', fx:'kill', tg:'op', fxt:'ทำลายมอนสเตอร์ของคู่ต่อสู้ 1 ตัว', art:{s:'bolt'}},
  r03:{k:'r', n:'โล่สะท้อน', r:'N', on:'attack', fx:'negate', fxt:'เมื่อโดนโจมตี ยกเลิกการโจมตีนั้น', art:{s:'shield'}},
  r04:{k:'r', n:'ระเบิดสวนกลับ', r:'N', on:'lost', fx:'burn800', fxt:'เมื่อมอนสเตอร์ของเราถูกทำลายในการต่อสู้ ทำดาเมจคู่ต่อสู้ 800', art:{s:'bomb'}},
  r02:{k:'r', n:'หลุมพราง', r:'R', on:'summon', fx:'kill_summon', fxt:'เมื่อคู่ต่อสู้อัญเชิญมอนสเตอร์ ATK 1500 ขึ้นไป ทำลายตัวนั้น', art:{s:'pit'}},
  r01:{k:'r', n:'กำแพงกระจก', r:'SR', on:'attack', fx:'kill_attacker', fxt:'เมื่อโดนโจมตี ทำลายมอนสเตอร์ที่โจมตีมา', art:{s:'mirror'}},
};
let DC_IDS = Object.keys(DC_CARDS).filter(id => !DC_CARDS[id].fu);
const DC_FUSION = {fire:'u01', water:'u02', wind:'u03', light:'u04', dark:'u05'};
const dcTrib = lv => lv >= 7 ? 2 : lv >= 5 ? 1 : 0;

/* ---------- รูปการ์ด ---------- */
let dcU = 0;
function dcMonArtOld(A, el){
  const u = 'dm' + (++dcU), a = A.a, b = A.b, e = A.e || '#FFE36E';
  const eyes = (x1, x2, y, r) => `<g class="dc-eye"><circle cx="${x1}" cy="${y}" r="${r * 1.8}" fill="${e}" opacity=".35"/><circle cx="${x2}" cy="${y}" r="${r * 1.8}" fill="${e}" opacity=".35"/><circle cx="${x1}" cy="${y}" r="${r}" fill="${e}"/><circle cx="${x2}" cy="${y}" r="${r}" fill="${e}"/></g>`;
  const grad = `<defs><radialGradient id="g${u}" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs>`;
  const F = `url(#g${u})`;
  const M = {
    wisp:`<path d="M42 62c-12 0-18-9-16-18c2-8 8-10 8-20c6 4 6 10 6 10c2-8 8-12 8-20c8 8 14 16 14 28c0 12-8 20-20 20z" fill="${F}"/><path d="M42 60c-6 0-9-5-8-10c1-4 4-5 4-10c4 4 5 7 5 7c1-3 3-5 4-8c4 5 5 9 5 13c0 5-4 8-10 8z" fill="#FFF3B0"/>${eyes(37, 47, 50, 1.8)}<path d="M38 55q4 3 8 0" stroke="#7A2B0A" stroke-width="1.4" fill="none"/>`,
    bat:`<path d="M42 30c-10-14-28-12-36-2c8-1 12 2 12 6c4-3 8-2 10 2c2-4 6-6 14-6z" fill="${F}"/><path d="M42 30c10-14 28-12 36-2c-8-1-12 2-12 6c-4-3-8-2-10 2c-2-4-6-6-14-6z" fill="${F}"/><ellipse cx="42" cy="40" rx="11" ry="13" fill="${F}"/><path d="M33 29l3-9l4 7M51 29l-3-9l-4 7" fill="${b}"/>${eyes(38, 46, 37, 2)}<path d="M38 46l2 4l2-4l2 4l2-4" fill="#fff"/>`,
    slime:`<path d="M14 58c0-16 10-34 28-34s28 18 28 34c0 4-6 6-28 6s-28-2-28-6z" fill="${F}"/><path d="M58 60c0 4 2 8 0 8s-3-4-2-8" fill="${b}"/><ellipse cx="30" cy="36" rx="7" ry="4" fill="#fff" opacity=".5" transform="rotate(-25 30 36)"/>${eyes(34, 50, 46, 2.6)}<path d="M36 54q6 4 12 0" stroke="${b}" stroke-width="2" fill="none"/><circle cx="66" cy="30" r="3" fill="${a}" opacity=".7"/><circle cx="20" cy="26" r="2" fill="${a}" opacity=".6"/>`,
    wolf:`<path d="M20 62c4-18 6-30 10-38l6 10l6-4l6 4l6-10c4 8 6 20 10 38z" fill="#FF8A3D" opacity=".85"/><path d="M26 22l8 14h16l8-14l-6 24c-2 8-6 14-14 14s-12-6-14-14z" fill="${F}"/><path d="M36 50h12l-6 8z" fill="#2A1410"/>${eyes(35, 49, 40, 2.2)}<path d="M38 56l2 3l2-3l2 3l2-3" fill="#fff"/><path d="M22 62q-6-12 2-22M62 62q6-12-2-22" stroke="#FFD23F" stroke-width="2" fill="none" opacity=".8"/>`,
    ghost:`<path d="M22 62v-24c0-12 9-20 20-20s20 8 20 20v24l-5-5l-5 5l-5-5l-5 5l-5-5l-5 5l-5-5z" fill="${F}" opacity=".95"/><path d="M8 30q14-8 24 0M52 24q14-8 26 2M10 50q10-6 16 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7" stroke-linecap="round"/>${eyes(35, 49, 36, 2.4)}<ellipse cx="42" cy="46" rx="4" ry="3" fill="#1A4A33"/>`,
    knight:`<path d="M10 64L36 22M74 64L48 22" stroke="#C9C2D8" stroke-width="3"/><path d="M26 28c0-10 7-16 16-16s16 6 16 16v14c0 6-6 10-16 10s-16-4-16-10z" fill="${a}"/><path d="M24 30h36v8H24z" fill="${b}"/><rect x="30" y="31" width="9" height="5" fill="#120826"/><rect x="45" y="31" width="9" height="5" fill="#120826"/>${eyes(34.5, 49.5, 33.5, 1.6)}<path d="M34 46h16M36 46v4M40 46v4M44 46v4M48 46v4" stroke="#5B4A6E" stroke-width="1.4"/><path d="M42 12v-6" stroke="#E5484D" stroke-width="4" stroke-linecap="round"/><path d="M18 64c4-10 12-12 24-12s20 2 24 12z" fill="${b}"/>`,
    golem:`<rect x="22" y="22" width="40" height="34" rx="6" fill="${F}"/><rect x="10" y="30" width="14" height="22" rx="5" fill="${b}"/><rect x="60" y="30" width="14" height="22" rx="5" fill="${b}"/><rect x="30" y="10" width="24" height="16" rx="5" fill="${a}"/>${eyes(37, 47, 18, 2)}<circle cx="42" cy="38" r="6" fill="#7EE8FF"/><circle cx="42" cy="38" r="10" fill="#7EE8FF" opacity=".25"/><path d="M26 28l6 6l-3 6M58 46l-6-2l-2 6" stroke="#3A332D" stroke-width="1.4" fill="none"/><rect x="26" y="56" width="11" height="8" fill="${b}"/><rect x="47" y="56" width="11" height="8" fill="${b}"/>`,
    jelly:`<path d="M20 38c0-14 10-22 22-22s22 8 22 22c-4 3-8-2-11 1c-3 3-8-2-11 1c-3-3-8 2-11-1c-3-3-7 2-11-1z" fill="${F}" opacity=".9"/><path d="M26 40q-4 10 2 22M34 41q2 12-2 22M42 41q-3 12 2 22M50 41q3 12-2 22M58 40q4 10-2 22" stroke="${a}" stroke-width="2.4" fill="none" opacity=".8" stroke-linecap="round"/><ellipse cx="34" cy="24" rx="6" ry="3" fill="#fff" opacity=".6"/>${eyes(36, 48, 30, 2)}`,
    mask:`<path d="M20 14q-6 4-4 14l8-6zM64 14q6 4 4 14l-8-6z" fill="${b}"/><path d="M22 20c4-6 12-8 20-8s16 2 20 8c2 14-2 30-8 36c-4 4-8 6-12 6s-8-2-12-6c-6-6-10-22-8-36z" fill="${F}"/><path d="M28 32l10 4l-2 4l-9-2zM56 32l-10 4l2 4l9-2z" fill="#120826"/>${eyes(33, 51, 35.5, 1.8)}<path d="M32 48q10 8 20 0q-10 4-20 0z" fill="#120826"/><path d="M36 50l2 3l2-2l2 2l2-2l2 2l2-3" fill="#fff"/><path d="M42 14v12" stroke="#FFD23F" stroke-width="2"/>`,
    eagle:`<path d="M42 36L4 18c6 12 12 18 20 22c-6 2-12 2-16 0c8 8 18 10 26 8z" fill="${F}"/><path d="M42 36L80 18c-6 12-12 18-20 22c6 2 12 2 16 0c-8 8-18 10-26 8z" fill="${F}"/><ellipse cx="42" cy="42" rx="9" ry="14" fill="${a}"/><circle cx="42" cy="28" r="8" fill="#fff"/><path d="M42 30l6 3l-6 3z" fill="#FFC93C"/>${eyes(39, 45, 26, 1.4)}<path d="M60 8l-6 12h6l-6 12" stroke="#FFE36E" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    crab:`<ellipse cx="42" cy="44" rx="22" ry="14" fill="${F}"/><path d="M20 38c-10-4-14-14-8-20c2 6 8 6 10 2c2 6-2 12-2 18z" fill="${a}"/><path d="M64 38c10-4 14-14 8-20c-2 6-8 6-10 2c-2 6 2 12 2 18z" fill="${a}"/><path d="M24 54l-8 8M30 56l-4 8M60 54l8 8M54 56l4 8" stroke="${b}" stroke-width="3" stroke-linecap="round"/><path d="M36 30v-6M48 30v-6" stroke="${b}" stroke-width="2"/>${eyes(36, 48, 23, 2.4)}<ellipse cx="34" cy="38" rx="7" ry="3" fill="#fff" opacity=".45"/>`,
    mage:`<path d="M42 6L20 62h44z" fill="${F}"/><path d="M42 18c-8 0-12 6-12 14s4 12 12 12s12-4 12-12s-4-14-12-14z" fill="#0A0418"/>${eyes(37, 47, 31, 2)}<path d="M66 64V20" stroke="#8C6A3E" stroke-width="3"/><circle cx="66" cy="18" r="6" fill="#B48BF0"/><circle cx="66" cy="18" r="11" fill="#B48BF0" opacity=".3"/><path d="M28 52q14 6 28 0" stroke="#FFD23F" stroke-width="1.6" fill="none"/>`,
    dragon:`<path d="M42 30L2 8c4 14 6 24 18 30c-8 2-14 0-18-2c6 10 18 14 30 10z" fill="${b}" opacity=".95"/><path d="M42 30L82 8c-4 14-6 24-18 30c8 2 14 0 18-2c-6 10-18 14-30 10z" fill="${b}" opacity=".95"/><path d="M28 18l-6-12l12 8M56 18l6-12l-12 8" fill="#E8DCC8"/><path d="M26 20c4-6 10-8 16-8s12 2 16 8c4 8 2 18-4 24l-4 14h-16l-4-14c-6-6-8-16-4-24z" fill="${F}"/><path d="M30 46l12 18l12-18c-6 4-18 4-24 0z" fill="#2A0A06"/><path d="M33 48l2 5l2-4l2 5l2-4l2 5l2-4l2 5l2-5" fill="#fff"/><path d="M28 30l8 3M56 30l-8 3" stroke="#120826" stroke-width="2"/>${eyes(35, 49, 34, 2.4)}<path d="M36 64q6 6 12 0" stroke="${e}" stroke-width="3" fill="none" opacity=".8"/>`,
    penguin:`<path d="M24 62c-4-10-2-30 6-38c6-6 18-6 24 0c8 8 10 28 6 38z" fill="${F}"/><path d="M30 62c-2-8-2-22 4-28c4-3 12-3 16 0c6 6 6 20 4 28z" fill="#fff"/><path d="M38 34l4 5l4-5z" fill="#FFB547"/><circle cx="37" cy="29" r="2.4" fill="#1A2444"/><circle cx="47" cy="29" r="2.4" fill="#1A2444"/><circle cx="37.8" cy="28.2" r=".8" fill="#fff"/><circle cx="47.8" cy="28.2" r=".8" fill="#fff"/><path d="M26 38q16 6 32 0l-2 5q-14 5-28 0z" fill="#3FA9F5"/><path d="M54 41l6 12l-5 1z" fill="#3FA9F5"/><ellipse cx="34" cy="63" rx="5" ry="2" fill="#FFB547"/><ellipse cx="50" cy="63" rx="5" ry="2" fill="#FFB547"/><path d="M12 20l3 6l-6 0zM72 16l3 6h-6z" fill="#CDEBFF"/>`,
    cat:`<path d="M26 22L24 8l10 8M58 22l2-14l-10 8" fill="${F}"/><path d="M27 12l3 6M57 12l-3 6" stroke="#FFD3E4" stroke-width="2"/><ellipse cx="42" cy="32" rx="18" ry="16" fill="${F}"/><rect x="24" y="26" width="36" height="9" rx="4" fill="#2A1830"/><path d="M60 28q10-2 14-8M60 31q12 2 16-2" stroke="#2A1830" stroke-width="3" fill="none" stroke-linecap="round" class="dc-band"/><path d="M33 31q3-3 6 0M45 31q3-3 6 0" stroke="#FFE36E" stroke-width="2" fill="none"/><path d="M40 39l2 2l2-2" stroke="#7A2B0A" stroke-width="1.4" fill="none"/><path d="M28 40l-8-1M28 43l-8 2M56 40l8-1M56 43l8 2" stroke="#7A4A2A" stroke-width="1"/><path d="M30 62c0-8 4-14 12-14s12 6 12 14z" fill="#2A1830"/><g transform="translate(16 54) rotate(20)"><path d="M0-6l2 4l4 2l-4 2l-2 4l-2-4l-4-2l4-2z" fill="#C9D6E8" stroke="#6A7A90" stroke-width=".6"/></g>`,
    bunny:`<path d="M34 24c-4-12-4-20 0-22c4 0 6 10 4 22M50 24c4-12 4-20 0-22c-4 0-6 10-4 22" fill="${F}" stroke="#E3D6FF" stroke-width="1.2"/><path d="M35 20c-2-8-2-13 0-15M49 20c2-8 2-13 0-15" stroke="#FFC2DA" stroke-width="2.4"/><path d="M24 14l18-12l18 12z" fill="#7E5BC9"/><path d="M22 14h40" stroke="#5A3E99" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="4" r="2" fill="#FFD23F"/><ellipse cx="42" cy="34" rx="16" ry="14" fill="${F}"/><circle cx="36" cy="32" r="2.4" fill="#3B2340"/><circle cx="48" cy="32" r="2.4" fill="#3B2340"/><circle cx="36.8" cy="31.2" r=".8" fill="#fff"/><circle cx="48.8" cy="31.2" r=".8" fill="#fff"/><ellipse cx="42" cy="38" rx="2" ry="1.4" fill="#FF8FB1"/><ellipse cx="31" cy="38" rx="3" ry="2" fill="#FFC2DA"/><ellipse cx="53" cy="38" rx="3" ry="2" fill="#FFC2DA"/><path d="M30 62c0-10 5-14 12-14s12 4 12 14z" fill="#7E5BC9"/><path d="M60 62L66 40" stroke="#B88A5C" stroke-width="2.4"/><path d="M66 34l1.6 3.4l3.6.6l-2.6 2.6l.6 3.6l-3.2-1.8l-3.2 1.8l.6-3.6l-2.6-2.6l3.6-.6z" fill="#FFD23F"/>`,
    owl:`<path d="M24 20l6 8M60 20l-6 8" stroke="${b}" stroke-width="4" stroke-linecap="round"/><path d="M22 40c0-14 9-22 20-22s20 8 20 22c0 14-8 22-20 22s-20-8-20-22z" fill="${F}"/><path d="M30 46c0-6 5-8 12-8s12 2 12 8c0 8-5 12-12 12s-12-4-12-12z" fill="#F2DCC0"/><path d="M34 48h16M35 52h14M37 56h10" stroke="#C9A27A" stroke-width="1"/><circle cx="34" cy="32" r="7" fill="#fff"/><circle cx="50" cy="32" r="7" fill="#fff"/><circle cx="34" cy="32" r="4" fill="#FFC93C"/><circle cx="50" cy="32" r="4" fill="#FFC93C"/><circle cx="34" cy="32" r="2" fill="#2A1830"/><circle cx="50" cy="32" r="2" fill="#2A1830"/><circle cx="34" cy="32" r="8" fill="none" stroke="#5A3E2A" stroke-width="1.6"/><circle cx="50" cy="32" r="8" fill="none" stroke="#5A3E2A" stroke-width="1.6"/><path d="M42 32h0" stroke="#5A3E2A" stroke-width="1.6"/><path d="M40 38l2 4l2-4z" fill="#FFB547"/><rect x="56" y="48" width="16" height="12" rx="1.5" fill="#7A1F48"/><path d="M64 48v12" stroke="#FFD23F" stroke-width="1"/>`,
    bear:`<circle cx="28" cy="16" r="6" fill="${F}"/><circle cx="56" cy="16" r="6" fill="${F}"/><circle cx="28" cy="16" r="3" fill="#E8C4A0"/><circle cx="56" cy="16" r="3" fill="#E8C4A0"/><ellipse cx="42" cy="28" rx="16" ry="14" fill="${F}"/><path d="M26 22h32" stroke="#E5484D" stroke-width="4"/><path d="M58 22l8-4M58 23l9 2" stroke="#E5484D" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="42" cy="34" rx="7" ry="5" fill="#E8C4A0"/><ellipse cx="42" cy="32" rx="2.4" ry="1.6" fill="#2A1410"/><path d="M33 26l4 2M51 26l-4 2" stroke="#2A1410" stroke-width="2"/><circle cx="36" cy="29" r="1.8" fill="#2A1410"/><circle cx="48" cy="29" r="1.8" fill="#2A1410"/><path d="M22 62c0-12 8-20 20-20s20 8 20 20z" fill="${F}"/><circle cx="20" cy="48" r="7" fill="${F}"/><circle cx="64" cy="48" r="7" fill="${F}"/><path d="M17 46h6M61 46h6" stroke="#5E3A1E" stroke-width="1.4"/>`,
    panda:`<circle cx="28" cy="15" r="6" fill="#2A2A33"/><circle cx="56" cy="15" r="6" fill="#2A2A33"/><ellipse cx="42" cy="28" rx="17" ry="15" fill="#fff" stroke="#D8D8E0"/><ellipse cx="35" cy="28" rx="5" ry="6" fill="#2A2A33" transform="rotate(-20 35 28)"/><ellipse cx="49" cy="28" rx="5" ry="6" fill="#2A2A33" transform="rotate(20 49 28)"/><circle cx="35.6" cy="27.4" r="1.8" fill="#fff"/><circle cx="48.4" cy="27.4" r="1.8" fill="#fff"/><ellipse cx="42" cy="34" rx="2.4" ry="1.6" fill="#2A2A33"/><path d="M39 37q3 2 6 0" stroke="#2A2A33" stroke-width="1.2" fill="none"/><path d="M26 20h32" stroke="#4FC487" stroke-width="3.4"/><path d="M58 20l8-5M58 21l9 1" stroke="#4FC487" stroke-width="2.4" stroke-linecap="round"/><path d="M24 62c0-12 8-18 18-18s18 6 18 18z" fill="#2A2A33"/><path d="M34 46l8 8l8-8" stroke="#FFD23F" stroke-width="2" fill="none"/><circle cx="64" cy="40" r="7" fill="#2A2A33"/><path d="M60 34l4-6" stroke="#2A2A33" stroke-width="5" stroke-linecap="round"/><path d="M70 30l4-4M72 36l6-1" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`,
    turtle:`<path d="M10 58c2-6 6-8 10-8M74 58c-2-6-6-8-10-8" stroke="${b}" stroke-width="7" stroke-linecap="round"/><path d="M14 54c0-18 12-30 28-30s28 12 28 30z" fill="${F}"/><path d="M42 26v28M28 30l6 12l-12 8M56 30l-6 12l12 8M34 42h16" stroke="${b}" stroke-width="1.6" fill="none"/><path d="M14 54h56l-4 6H18z" fill="#C9B88A"/><path d="M66 44c6-4 14-4 16 4c1 5-3 8-8 8" fill="#8FD9A8" stroke="${b}" stroke-width="1.2"/><circle cx="76" cy="46" r="1.6" fill="#1A2A1A"/><path d="M75 52q3 1 5-1" stroke="#1A2A1A" stroke-width="1" fill="none"/><path d="M24 26l4-8l6 6M52 20l4-6l4 8" fill="#9C9288"/>`,
    fox:`<g class="dc-tails">${Array.from({length:9}, (_, i) => { const a = -150 + i * 15; return `<path transform="rotate(${a + 90} 42 48)" d="M42 48c-4-10-4-24 0-34c4 10 4 24 0 34z" fill="${a > -90 ? '#FFB06A' : '#FF8A3D'}" stroke="#C9541A" stroke-width=".6"/><circle transform="rotate(${a + 90} 42 48)" cx="42" cy="16" r="2.4" fill="#fff"/>`; }).join('')}</g><path d="M30 20l-4-12l10 8M54 20l4-12l-10 8" fill="${F}"/><path d="M28 24c2-6 8-8 14-8s12 2 14 8l-6 16c-2 4-4 6-8 6s-6-2-8-6z" fill="${F}"/><path d="M34 36c2 6 4 8 8 8s6-2 8-8c-4 2-12 2-16 0z" fill="#fff"/><circle cx="42" cy="40" r="1.6" fill="#2A1410"/><path d="M33 28q3-2 6 1M45 29q3-3 6-1" stroke="#2A1410" stroke-width="2" fill="none"/><path d="M36 14q6-4 12 0" stroke="#E5484D" stroke-width="2" fill="none"/><circle cx="16" cy="16" r="3" fill="#7EE8FF" opacity=".8"/><circle cx="70" cy="12" r="2.4" fill="#7EE8FF" opacity=".8"/>`,
    unicorn:`<path d="M52 10L58 -2L56 12z" fill="#FFD23F" stroke="#C9971E" stroke-width=".8"/><path d="M28 62c-2-12 2-24 8-30c-2-8 2-18 10-20c8-2 14 4 14 10c0 4-2 6-4 8c4 6 4 10 2 14c-2 4-8 4-10 2c-2 6-2 10 0 16z" fill="${F}" stroke="#D8CCF0" stroke-width="1"/><path d="M36 30c-6-4-10-12-6-20c2 6 6 6 8 4c-2-6 2-10 6-10c-2 4 0 8 4 8" fill="none" stroke="#FF8FB8" stroke-width="3" stroke-linecap="round"/><path d="M34 34c-4-4-6-10-4-16" stroke="#FFD66E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M32 40c-4-4-4-10-2-14" stroke="#8EC5F2" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M30 46c-3-4-3-8-2-12" stroke="#8FE0B0" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="18" r="2.2" fill="#3B2340"/><circle cx="50.8" cy="17.2" r=".7" fill="#fff"/><ellipse cx="56" cy="28" rx="2" ry="1.2" fill="#C9B2F5"/><path d="M16 30l2 4l4 1l-4 2l-2 4l-2-4l-4-2l4-1z" fill="#FFE36E"/><path d="M68 44l1.4 3l3 1l-3 1.4l-1.4 3l-1.4-3l-3-1.4l3-1z" fill="#FFB8D4"/>`,
    naga:`<path d="M10 64c4-10 14-14 22-12c6 2 8 8 16 8s14-6 22-10" stroke="${b}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M10 64c4-10 14-14 22-12c6 2 8 8 16 8s14-6 22-10" stroke="${a}" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="3 2"/>${[[24, 20, -12], [42, 10, 0], [60, 20, 12]].map(([x, y, r]) => `<g transform="rotate(${r} ${x} ${y + 26})"><path d="M${x - 5} ${y + 40}c0-14 0-20 5-24c5 4 5 10 5 24z" fill="${F}"/><path d="M${x - 9} ${y + 4}c0-6 4-10 9-10s9 4 9 10c0 6-4 10-9 12c-5-2-9-6-9-12z" fill="${F}" stroke="${b}" stroke-width=".8"/><path d="M${x - 6} ${y - 4}l3-6l3 4l3-4l3 6z" fill="#FFD23F" stroke="#B8860B" stroke-width=".5"/><circle cx="${x - 3.4}" cy="${y + 3}" r="1.6" fill="#FFE36E"/><circle cx="${x + 3.4}" cy="${y + 3}" r="1.6" fill="#FFE36E"/><path d="M${x - 2} ${y + 10}l2 3l2-3" stroke="#E5484D" stroke-width="1" fill="none"/></g>`).join('')}`,
    garuda:`<path d="M42 30L2 12c6 12 10 18 18 22c-6 2-12 2-16 0c8 8 18 10 26 8z" fill="#FFD23F" stroke="#B8860B" stroke-width=".8"/><path d="M42 30L82 12c-6 12-10 18-18 22c6 2 12 2 16 0c-8 8-18 10-26 8z" fill="#FFD23F" stroke="#B8860B" stroke-width=".8"/><path d="M8 16l14 10M76 16l-14 10M6 26l16 6M78 26l-16 6" stroke="#E5484D" stroke-width="1.4"/><path d="M32 34c-2 10 2 24 10 28c8-4 12-18 10-28c-4-4-16-4-20 0z" fill="${F}" stroke="#8A1020" stroke-width=".8"/><path d="M36 40h12M35 46h14M36 52h12" stroke="#FFD23F" stroke-width="1.4"/><path d="M34 10l2-8l3 5l3-7l3 7l3-5l2 8z" fill="#FFD23F" stroke="#B8860B" stroke-width=".6"/><path d="M34 12h16v4H34z" fill="#FFD23F"/><path d="M33 22c0-6 4-8 9-8s9 2 9 8c0 4-3 8-9 8s-9-4-9-8z" fill="#2E9663"/><path d="M40 24l2 8l2-8z" fill="#FFD23F" stroke="#B8860B" stroke-width=".6"/><path d="M36 20l3 1.6M48 20l-3 1.6" stroke="#fff" stroke-width="1.8"/><circle cx="38" cy="21.4" r="1" fill="#E5484D"/><circle cx="46" cy="21.4" r="1" fill="#E5484D"/>`,
  }[A.m] || '';
  return grad + M;
}
function dcSpellArt(k){
  return {
    potion:'<path d="M36 14h12v10l10 14c4 8 0 22-16 22s-20-14-16-22l10-14z" fill="#FFF" opacity=".9" stroke="#2F8F6A" stroke-width="2"/><path d="M28 42c2-4 28-4 28 0c2 8-4 16-14 16s-16-8-14-16z" fill="#5DDB9A"/><circle cx="38" cy="48" r="2" fill="#fff"/><circle cx="46" cy="44" r="1.4" fill="#fff"/><path d="M42 26v8M38 30h8" stroke="#E5484D" stroke-width="3"/>',
    fireball:'<path d="M58 14c-6 10-20 10-26 22c-6 12 2 24 14 24c14 0 22-12 18-24c-2-6-8-8-6-22z" fill="#FF8A3D"/><path d="M50 30c-4 6-12 8-12 16c0 6 4 10 10 10s10-6 8-12c-1-4-4-6-6-14z" fill="#FFD23F"/><path d="M14 58l10-8M10 46l12-4M18 66l8-10" stroke="#FFB547" stroke-width="3" stroke-linecap="round"/>',
    coal:'<path d="M20 50l8-14l14 4l14-8l10 16l-6 10h-34z" fill="#3B3340"/><path d="M28 40l10 6M50 38l-4 10" stroke="#FF6B3D" stroke-width="2.4"/><path d="M42 8c-4 8-10 10-10 18c0 6 4 10 10 10s10-4 10-10c0-8-6-10-10-18z" fill="#FF6B3D"/><path d="M42 18c-2 4-5 5-5 9c0 3 2 5 5 5s5-2 5-5c0-4-3-5-5-9z" fill="#FFD23F"/>',
    cards:'<rect x="18" y="16" width="26" height="38" rx="4" fill="#F7A1C4" stroke="#fff" stroke-width="2" transform="rotate(-14 31 35)"/><rect x="40" y="16" width="26" height="38" rx="4" fill="#8EC5F2" stroke="#fff" stroke-width="2" transform="rotate(12 53 35)"/><path d="M42 56v8M36 60l6 6l6-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
    revive:'<ellipse cx="42" cy="56" rx="22" ry="6" fill="#4E2C94" opacity=".5"/><path d="M42 54V16M30 28l12-12l12 12" stroke="#FFF3B0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="42" cy="34" r="16" fill="#FFF3B0" opacity=".25"/><path d="M22 40l-4-4M62 40l4-4M26 20l-3-5M58 20l3-5" stroke="#FFE36E" stroke-width="2.4" stroke-linecap="round"/>',
    storm:'<path d="M12 30q16-16 30 0t30 0M8 44q18-14 34 0t34 0M14 58q14-10 28 0t28 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 10l-8 14h8l-8 14" stroke="#FFE36E" stroke-width="3" fill="none"/>',
    team:'<g fill="#fff" stroke="#2F8F6A" stroke-width="1.6"><rect x="10" y="30" width="20" height="18" rx="7"/><rect x="32" y="22" width="20" height="18" rx="7"/><rect x="54" y="30" width="20" height="18" rx="7"/></g><path d="M20 56h44" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/><path d="M42 8v10M36 12l6-6l6 6" stroke="#FFD23F" stroke-width="3" fill="none" stroke-linecap="round"/>',
    bolt:'<path d="M48 4L24 38h16L30 64l30-36H44z" fill="#FFE36E" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><circle cx="42" cy="36" r="26" fill="#FFE36E" opacity=".18"/>',
    shield:'<path d="M42 8l26 10v16c0 16-12 26-26 30c-14-4-26-14-26-30V18z" fill="#C9B2F5" stroke="#fff" stroke-width="3"/><path d="M42 18v38M26 30h32" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M8 50q10-4 14-14M76 50q-10-4-14-14" stroke="#FFE36E" stroke-width="2.4" fill="none"/>',
    bomb:'<circle cx="40" cy="42" r="18" fill="#2A1830"/><ellipse cx="34" cy="36" rx="5" ry="3" fill="#fff" opacity=".4"/><path d="M52 28l8-10" stroke="#8C6A3E" stroke-width="3"/><path d="M60 14l4-6M64 18l6-2M58 10l-2-6" stroke="#FFB547" stroke-width="2.4" stroke-linecap="round"/>',
    pit:'<ellipse cx="42" cy="46" rx="30" ry="12" fill="#120826"/><ellipse cx="42" cy="44" rx="26" ry="9" fill="#2A1650"/><path d="M22 44l4-12l4 12M36 46l4-14l4 14M50 44l4-12l4 12" fill="#C9C2D8"/><path d="M8 36q34-14 68 0" stroke="#E5484D" stroke-width="2" stroke-dasharray="4 3" fill="none"/>',
    fusion:'<circle cx="42" cy="36" r="26" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 4"/><path d="M42 10a26 26 0 0 1 0 52a13 13 0 0 1 0-26a13 13 0 0 0 0-26z" fill="#F7A1C4"/><path d="M42 62a26 26 0 0 1 0-52a13 13 0 0 1 0 26a13 13 0 0 0 0 26z" fill="#8EC5F2"/><circle cx="42" cy="23" r="4" fill="#8EC5F2"/><circle cx="42" cy="49" r="4" fill="#F7A1C4"/><path d="M8 20l6 4M76 20l-6 4M8 54l6-4M76 54l-6-4" stroke="#FFE36E" stroke-width="2.4" stroke-linecap="round"/>',
    mirror:'<rect x="20" y="8" width="44" height="54" rx="6" fill="#CDEBFF" stroke="#fff" stroke-width="3"/><path d="M26 54L54 14M34 56L60 20" stroke="#fff" stroke-width="3" opacity=".8"/><path d="M30 22l6 8l-4 6l8 6" stroke="#5C7CFA" stroke-width="1.6" fill="none"/>',
  }[k] || '';
}
function dcTrainArt(A){
  const s = pcChibi(PC_MYCOL[A.col] || PC_MYCOL[0], {e:A.fx === 'holy' ? 'happy' : 'open', m:A.fx === 'fire2' || A.fx === 'bolt' ? 'grin' : 'smile'}, {sz:60, fit:A.fit, cls:'dc-ch'});
  const fx = {fire:'<path d="M16 60c-4-10 2-16 2-24c4 4 4 8 4 8c2-6 6-8 6-14c6 6 8 14 6 22" fill="#FF8A3D" opacity=".55"/><path d="M68 60c4-10-2-16-2-24c-4 4-4 8-4 8c-2-6-6-8-6-14c-6 6-8 14-6 22" fill="#FF8A3D" opacity=".55"/>',
    fire2:'<path d="M6 64c-4-16 4-26 6-40c6 6 6 12 6 12c4-10 10-14 10-24c10 10 14 24 10 40M78 64c4-16-4-26-6-40c-6 6-6 12-6 12c-4-10-10-14-10-24c-10 10-14 24-10 40" fill="#FF6B3D" opacity=".55"/>',
    water:'<g fill="#fff" opacity=".7"><circle cx="14" cy="20" r="4"/><circle cx="70" cy="14" r="3"/><circle cx="74" cy="44" r="5"/><circle cx="10" cy="50" r="3"/></g>',
    wind:'<path d="M4 22q14-8 24 0M56 14q14-8 24 2M4 52q10-6 18 0M60 56q10-6 20 0" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>',
    light:'<g stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"><path d="M10 14l6 6M74 14l-6 6M6 40h8M70 40h8"/></g>',
    bolt:'<path d="M12 8l-6 16h8l-6 16M74 10l-6 14h8l-6 16" stroke="#FFE36E" stroke-width="3" fill="none" stroke-linejoin="round"/>',
    snow:'<g stroke="#fff" stroke-width="1.8" opacity=".9"><path d="M14 12v12M8 18h12M10 14l8 8M18 14l-8 8M70 40v10M65 45h10"/></g>',
    holy:'<circle cx="42" cy="34" r="34" fill="#FFF3B0" opacity=".4"/><g stroke="#FFF3B0" stroke-width="3" stroke-linecap="round" opacity=".9"><path d="M42 0v6M8 34h6M70 34h6M16 8l5 5M68 8l-5 5"/></g>'}[A.fx] || '';
  return fx + s.replace(/<svg viewBox="-34 -38 68 78" class="[^"]*" style="[^"]*">/, '<svg x="12" y="2" width="60" height="69" viewBox="-34 -38 68 78" class="pcx-mas pcmz">');
}
/* วาดการ์ด 1 ใบ: inst = ข้อมูลตัวบนสนาม (ATK ที่บวกแล้ว) */
function dcCard(id, inst){
  const c = DC_CARDS[id]; if (!c) return dcBack();
  const u = 'dc' + (++dcU), mon = c.k === 'm', E = mon ? DC_EL[c.el] : null;
  const fr = c.r === 'FU' ? ['#C9B2F5', '#5A3E99'] : c.r === 'LR' ? ['#4A3290', '#140A30'] : mon ? [E.c, E.d] : c.k === 's' ? ['#3FBF9A', '#1F7A5E'] : ['#D9589A', '#7A1F5E'];
  const bg = mon ? E.bg : c.k === 's' ? ['#B8F0DA', '#2F9F7A'] : ['#F5B8D8', '#8A2E6E'];
  const art = mon ? (c.art.epic ? dcEpicArt(c.art.epic, 'card') : c.side === 't' ? dcTrainFull(c, 'idle') : c.art.hero ? dcHeroArt(c.art.hero, 'idle') : dcMonArt(c.art, c.el)) : dcSpellArt(c.art.s);
  if (c.alt) return dcCardAlt(c, art, inst, u);
  const atk = inst ? dcAtk(inst) : c.atk, up = inst && atk > c.atk;
  const rar = c.r === 'UR' || c.r === 'LR' ? `url(#h${u})` : c.r === 'SR' ? '#F2B21E' : c.r === 'R' ? '#C9D6E8' : '#fff';
  const stars = mon ? Array.from({length:c.lv}, (_, i) => `<path transform="translate(${89 - i * Math.min(8.6, 62 / c.lv)} 25.5) scale(${c.lv > 6 ? .36 : .4})" d="M0-10l3 6.5l7 1l-5 5l1.2 7L0 6l-6.2 3.5L-5 2.5l-5-5l7-1z" fill="#FFD23F" stroke="#A86B00" stroke-width="1.4"/>`).join('') : '';
  const badge = mon ? `<rect x="5" y="19" width="${E.n.length > 2 ? 19 : 15}" height="12" rx="6" fill="${E.c}" stroke="#fff" stroke-width="1.3"/><text x="${E.n.length > 2 ? 14.5 : 12.5}" y="27.8" text-anchor="middle" font-size="7.4" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${E.n}</text>`
    : `<rect x="6" y="19" width="${c.k === 's' ? 22 : 28}" height="12" rx="6" fill="${fr[1]}"/><text x="${c.k === 's' ? 17 : 20}" y="27.6" text-anchor="middle" font-size="7.6" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${c.k === 's' ? 'เวท' : 'กับดัก'}</text>`;
  const bot = mon ? `<rect x="5" y="122" width="90" height="18" rx="5" fill="#fff" opacity=".96"/><text x="8" y="133.6" font-size="5.2" font-weight="900" fill="#B04040" font-family="system-ui,sans-serif">ATK</text><text x="33" y="135.2" text-anchor="middle" font-size="11" font-weight="900" fill="${up ? '#E5484D' : '#3B2340'}" font-family="system-ui,sans-serif">${atk}</text><path d="M50 125v12" stroke="#E5D6E0"/><text x="53" y="133.6" font-size="5.2" font-weight="900" fill="#3F6FB0" font-family="system-ui,sans-serif">DEF</text><text x="78" y="135.2" text-anchor="middle" font-size="11" font-weight="900" fill="#3B2340" font-family="system-ui,sans-serif">${c.def}</text>`
    : '';
  const txt = c.fxt ? `<foreignObject x="7" y="${mon ? 96 : 96}" width="86" height="${mon ? 25 : 42}"><div xmlns="http://www.w3.org/1999/xhtml" class="dc-ct${c.fxt.length > (mon ? 30 : 60) ? ' sm' : ''}">${c.fxt}</div></foreignObject>` : (mon ? `<foreignObject x="7" y="96" width="86" height="25"><div xmlns="http://www.w3.org/1999/xhtml" class="dc-ct dim">${c.side === 't' ? 'ทีมน้องรถไฟ' : c.side === 'b' ? 'ทีมสัตว์เทพ' : c.side === 'f' ? 'ร่างรวม ได้จากการ์ดรวมร่าง' : c.side === 'h' ? 'ทีมผู้กล้า' : 'ทีมมอนสเตอร์'} ธาตุ${E.n} ${dcTrib(c.lv) && !c.fu ? 'ต้องสังเวย ' + dcTrib(c.lv) + ' ตัว' : ''}</div></foreignObject>` : '');
  return `<svg viewBox="0 0 100 146" class="dc-svg r-${c.r}"><defs><linearGradient id="f${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${fr[0]}"/><stop offset="1" stop-color="${fr[1]}"/></linearGradient>
    <radialGradient id="b${u}" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></radialGradient>
    <linearGradient id="h${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8FB8"/><stop offset=".25" stop-color="#FFE36E"/><stop offset=".5" stop-color="#8FE0B0"/><stop offset=".75" stop-color="#8EC5F2"/><stop offset="1" stop-color="#C9B2F5"/></linearGradient>
    <clipPath id="c${u}"><rect x="8" y="33" width="84" height="62" rx="4"/></clipPath></defs>
    <rect x="1.5" y="1.5" width="97" height="143" rx="9" fill="url(#f${u})" stroke="${c.r === 'UR' || c.r === 'LR' ? '#FFD23F' : rar}" stroke-width="3"/>${c.r === 'UR' || c.r === 'LR' ? `<rect class="dc-holo" x="1.5" y="1.5" width="97" height="143" rx="9" fill="none" stroke="url(#h${u})" stroke-width="3"/>` : ''}${c.r === 'LR' ? `<rect x="3.5" y="3.5" width="93" height="139" rx="7.5" fill="none" stroke="#FFD23F" stroke-width="1" stroke-dasharray="2 2" class="dc-lrb"/><g fill="#FFD23F" stroke="#A86B00" stroke-width=".6">${[[4,4,0],[96,4,90],[96,142,180],[4,142,270]].map(([x, y, r]) => `<path transform="translate(${x} ${y}) rotate(${r})" d="M0 0h9l-2 2h-5v5l-2 2z"/>`).join('')}</g><rect x="36" y="140" width="28" height="7" rx="3.5" fill="#FFD23F" stroke="#A86B00" stroke-width=".6"/><text x="50" y="145.4" text-anchor="middle" font-size="5.2" font-weight="900" fill="#7A4A00" font-family="system-ui,sans-serif">ตำนานสูงสุด</text>` : ''}
    ${dcFrameDeco(c, u)}<rect x="6" y="5" width="88" height="13" rx="4" fill="#fff" opacity=".95"/><text x="50" y="14.6" text-anchor="middle" font-size="${c.n.length > 17 ? 6.4 : c.n.length > 13 ? 7.4 : 8.6}" font-weight="900" fill="#3B2340" font-family="system-ui,sans-serif">${c.n}</text>
    ${badge}${stars}
    <rect x="8" y="33" width="84" height="62" rx="4" fill="url(#b${u})"/><g clip-path="url(#c${u})"><svg x="8" y="31" width="84" height="66" viewBox="0 0 84 66">${art}</svg>${c.r === 'LR' ? `<g class="dc-lrsp">${[[16,40],[76,46],[24,84],[70,80],[50,38]].map(([x, y], i) => `<path style="animation-delay:${i * .4}s" d="M${x} ${y - 4}l1.2 2.8l2.8 1.2l-2.8 1.2l-1.2 2.8l-1.2-2.8l-2.8-1.2l2.8-1.2z" fill="#fff"/>`).join('')}</g>` : ''}${c.r === 'UR' || c.r === 'SR' || c.r === 'LR' ? `<rect class="dc-shine" x="-40" y="20" width="24" height="90" fill="#fff" opacity=".35" transform="rotate(25 50 60)"/>` : ''}</g>
    <rect x="8" y="33" width="84" height="62" rx="4" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>
    ${txt}${bot}</svg>`;
}
function dcBack(){
  const u = 'dk' + (++dcU);
  return `<svg viewBox="0 0 100 146" class="dc-svg"><defs><radialGradient id="k${u}" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#6A3FB8"/><stop offset="1" stop-color="#1E0F3A"/></radialGradient></defs>
    <rect x="1.5" y="1.5" width="97" height="143" rx="9" fill="url(#k${u})" stroke="#C9A2FF" stroke-width="3"/><rect x="8" y="8" width="84" height="130" rx="6" fill="none" stroke="#C9A2FF" stroke-width="1" opacity=".6"/>
    <circle cx="50" cy="73" r="30" fill="none" stroke="#FFD23F" stroke-width="2"/><path d="M50 48l7 18h19l-15 11l6 19l-17-12l-17 12l6-19l-15-11h19z" fill="#FFD23F" opacity=".9"/><circle cx="50" cy="73" r="40" fill="#C9A2FF" opacity=".08"/></svg>`;
}
const dcAtk = m => { const c = DC_CARDS[m.id]; return Math.max(0, c.atk + (m.buff || 0) + (m.sb || 0)); };
/* ===== ดวลการ์ด: กติกาและบอท =====
   แต้มชีวิต 4000 / มอนสเตอร์ 3 ช่อง / กับดัก 2 ช่อง / เริ่มถือ 4 ใบ / เทิร์นแรกของเกมห้ามโจมตีและไม่จั่ว
   อัญเชิญได้เทิร์นละ 1 ตัว ดาว 5-6 สังเวย 1 ดาว 7-8 สังเวย 2 / ธาตุชนะทาง +300 */
const DC_LP = 4000, DC_DECK = 20;
const DC = {
  cp: s => JSON.parse(JSON.stringify(s)),
  init(o){ o = o || {}; const st = {k:'dc', n:2, seq:0, phase:'deck', ask:o.ask || [true, false], decks:[o.d0 || null, o.d1 || null], stars:[o.s0 || {}, o.s1 || {}], lv:o.lv == null ? 1 : o.lv, stage:o.stage == null ? null : o.stage, ev:null, uc:0};
    if (st.decks[0] && st.decks[1]) DC.start(st); return st; },
  shuffle(a){ for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  start(st, first){
    Object.assign(st, {phase:'play', lp:[DC_LP, DC_LP], deck:st.decks.map(d => DC.shuffle(d.slice())), hand:[[], []], mon:[[null, null, null], [null, null, null]], trap:[[null, null], [null, null]], gy:[[], []], winner:null, tn:0, did:{sum:0}});
    st.first = first == null ? Math.floor(Math.random() * 2) : first; st.turn = st.first; st.L = [{k:'duel', first:st.first}];
    for (let p = 0; p < 2; p++) for (let i = 0; i < 4; i++) DC.drawRaw(st, p);
    DC.beginTurn(st); DC.flush(st); return st;
  },
  flush(st){ st.seq++; st.ev = {seq:st.seq, L:st.L || []}; st.L = []; },
  push(st, e){ (st.L = st.L || []).push(e); },
  drawRaw(st, p){ if (!st.deck[p].length) return false; st.hand[p].push({u:++st.uc, id:st.deck[p].shift()}); return true; },
  draw(st, p, n){ for (let i = 0; i < (n || 1); i++) { if (!DC.drawRaw(st, p)) { DC.lose(st, p, 'deck'); return; } DC.push(st, {k:'draw', p}); } },
  beginTurn(st){ st.tn++; st.did = {sum:0}; const p = st.turn; st.mon[p].forEach(m => { if (m) { m.hit = 0; m.pc = 0; m.nw = 0; } });
    DC.push(st, {k:'turn', p, tn:st.tn}); if (st.tn > 1) DC.draw(st, p, 1); },
  lose(st, p, why){ if (st.winner != null) return; st.winner = 1 - p; st.phase = 'over'; st.why = why; DC.push(st, {k:'win', p:1 - p, why}); },
  dmg(st, p, n, src){ if (n <= 0 || st.winner != null) return; st.lp[p] = Math.max(0, st.lp[p] - n); DC.push(st, {k:'dmg', p, n, src}); if (!st.lp[p]) DC.lose(st, p, 'lp'); },
  heal(st, p, n){ st.lp[p] += n; DC.push(st, {k:'heal', p, n}); },
  kill(st, p, z, why){ const m = st.mon[p][z]; if (!m) return; st.mon[p][z] = null; st.gy[p].push(m.id); DC.push(st, {k:'die', p, z, id:m.id, why}); },
  free: (st, p) => st.mon[p].findIndex(x => !x),
  canAttackTurn: st => st.tn > 1,
  /* ค่าพลังตอนสู้ รวมธาตุชนะทาง */
  sb(st, p, id){ const t = st.stars && st.stars[p]; return t && t[id] ? Math.min(5, t[id]) * 100 : 0; },
  eff(st, m, vs, useDef){ const c = DC_CARDS[m.id], base = useDef ? c.def + (m.sb || 0) : dcAtk(m); return base + (vs && DC_BEAT[c.el] === DC_CARDS[vs.id].el ? 300 : 0); },
  /* ---------- ลงการ์ด ---------- */
  summon(st0, p, u, pos, trib){
    const st = DC.cp(st0); if (st.phase !== 'play' || st.turn !== p || st.did.sum) return null; if (st.resp) return null;
    const hi = st.hand[p].findIndex(x => x.u === u); if (hi < 0) return null; const c = DC_CARDS[st.hand[p][hi].id]; if (c.k !== 'm') return null;
    const need = dcTrib(c.lv); trib = (trib || []).filter((z, i, a) => a.indexOf(z) === i && st.mon[p][z]);
    if (trib.length !== need) return null;
    trib.forEach(z => { const m = st.mon[p][z]; st.mon[p][z] = null; st.gy[p].push(m.id); DC.push(st, {k:'trib', p, z, id:m.id}); });
    const z = DC.free(st, p); if (z < 0) return null;
    const card = st.hand[p].splice(hi, 1)[0], m = {u:card.u, id:card.id, pos:pos === 'def' ? 'def' : 'atk', buff:0, hit:0, pc:1, nw:1, sb:DC.sb(st, p, card.id)};
    st.mon[p][z] = m; st.did.sum = 1; DC.push(st, {k:'summon', p, z, id:m.id, pos:m.pos, boss:c.lv >= 7});
    /* กับดักหลุมพรางของอีกฝ่าย */
    const q = 1 - p, ti = st.trap[q].findIndex(t => t && DC_CARDS[t.id].on === 'summon');
    if (ti >= 0 && c.atk >= 1500 && st.ask && st.ask[q]) { st.resp = {k:'sum', p, z, q}; DC.push(st, {k:'decl', p, z, q, sum:1}); DC.flush(st); return st; }
    if (ti >= 0 && c.atk >= 1500) { const t = st.trap[q][ti]; st.trap[q][ti] = null; st.gy[q].push(t.id); DC.push(st, {k:'trap', p:q, id:t.id}); DC.kill(st, p, z, 'trap'); DC.flush(st); return st; }
    DC.onSummon(st, p, z, c);
    DC.flush(st); return st;
  },
  onSummon(st, p, z, c){
    const q = 1 - p, f = c.fx; if (!f) return;
    if (f === 'draw1') DC.draw(st, p, 1);
    if (f === 'heal500') DC.heal(st, p, 500);
    if (f === 'heal1000') DC.heal(st, p, 1000);
    if (f === 'burn800') { DC.push(st, {k:'fx', p, id:st.mon[p][z].id, f}); DC.dmg(st, q, 800, 'fx'); }
    if (f === 'emperor') { DC.heal(st, p, 1000); DC.draw(st, p, 1); }
    if (f === 'purge') { const L = st.mon[q].map((m, i) => m && dcAtk(m) <= 1500 ? i : -1).filter(i => i >= 0); if (L.length) { DC.push(st, {k:'fx', p, id:st.mon[p][z].id, f}); L.forEach(i => DC.kill(st, q, i, 'fx')); } }
    if (f === 'doom') { let b = -1; st.mon[q].forEach((m, i) => { if (m && (b < 0 || dcAtk(m) > dcAtk(st.mon[q][b]))) b = i; }); if (b >= 0) { DC.push(st, {k:'fx', p, id:st.mon[p][z].id, f, tz:b}); DC.kill(st, q, b, 'fx'); } }
    if (f === 'burn500') { DC.push(st, {k:'fx', p, id:st.mon[p][z].id, f}); DC.dmg(st, q, 500, 'fx'); }
    if (f === 'kill_low') { let b = -1; st.mon[q].forEach((m, i) => { if (m && (b < 0 || dcAtk(m) < dcAtk(st.mon[q][b]))) b = i; }); if (b >= 0) { DC.push(st, {k:'fx', p, id:st.mon[p][z].id, f, tz:b}); DC.kill(st, q, b, 'fx'); } }
    if (f === 'break_trap') { const i = st.trap[q].findIndex(t => t); if (i >= 0) { const t = st.trap[q][i]; st.trap[q][i] = null; st.gy[q].push(t.id); DC.push(st, {k:'trapbreak', p:q, i, id:t.id}); } }
  },
  setTrap(st0, p, u){
    const st = DC.cp(st0); if (st.phase !== 'play' || st.turn !== p) return null; if (st.resp) return null;
    const hi = st.hand[p].findIndex(x => x.u === u); if (hi < 0 || DC_CARDS[st.hand[p][hi].id].k !== 'r') return null;
    const i = st.trap[p].findIndex(t => !t); if (i < 0) return null;
    const card = st.hand[p].splice(hi, 1)[0]; st.trap[p][i] = {u:card.u, id:card.id}; DC.push(st, {k:'set', p, i}); DC.flush(st); return st;
  },
  spellOk(st, p, id, t){
    const c = DC_CARDS[id], q = 1 - p;
    if (c.fx === 'buff800') return t != null && !!st.mon[p][t];
    if (c.fx === 'kill') return t != null && !!st.mon[q][t];
    if (c.fx === 'fusion') return t == null ? st.mon[p].filter(Boolean).length >= 2 : Array.isArray(t) && t.length === 2 && t[0] !== t[1] && !!st.mon[p][t[0]] && !!st.mon[p][t[1]];
    if (c.fx === 'revive') return DC.free(st, p) >= 0 && st.gy[p].some(x => DC_CARDS[x].k === 'm');
    if (c.fx === 'clear_trap') return st.trap[q].some(x => x);
    if (c.fx === 'team400') return st.mon[p].some(x => x);
    return true;
  },
  spell(st0, p, u, t){
    const st = DC.cp(st0); if (st.phase !== 'play' || st.turn !== p) return null; if (st.resp) return null;
    const hi = st.hand[p].findIndex(x => x.u === u); if (hi < 0) return null; const id = st.hand[p][hi].id, c = DC_CARDS[id]; if (c.k !== 's' || !DC.spellOk(st, p, id, t)) return null;
    st.hand[p].splice(hi, 1); st.gy[p].push(id); const q = 1 - p; DC.push(st, {k:'spell', p, id, t});
    const f = c.fx;
    if (f === 'heal1000') DC.heal(st, p, 1000);
    if (f === 'burn800') DC.dmg(st, q, 800, 'spell');
    if (f === 'draw2') DC.draw(st, p, 2);
    if (f === 'buff800') { st.mon[p][t].buff += 800; DC.push(st, {k:'buff', p, z:t, n:800}); }
    if (f === 'team400') st.mon[p].forEach((m, z) => { if (m) { m.buff += 400; DC.push(st, {k:'buff', p, z, n:400}); } });
    if (f === 'kill') DC.kill(st, q, t, 'spell');
    if (f === 'clear_trap') st.trap[q].forEach((x, i) => { if (x) { st.trap[q][i] = null; st.gy[q].push(x.id); DC.push(st, {k:'trapbreak', p:q, i, id:x.id}); } });
    if (f === 'fusion') { const [z1, z2] = t, m1 = st.mon[p][z1], m2 = st.mon[p][z2], hi = dcAtk(m1) >= dcAtk(m2) ? m1 : m2, fid = DC_FUSION[DC_CARDS[hi.id].el];
      st.mon[p][z1] = null; st.mon[p][z2] = null; st.gy[p].push(m1.id, m2.id); st.mon[p][z1] = {u:++st.uc, id:fid, pos:'atk', buff:0, hit:0, pc:1, nw:1};
      DC.push(st, {k:'fuse', p, zs:[z1, z2], mats:[m1.id, m2.id], z:z1, id:fid}); }
    if (f === 'revive') { let bi = -1; st.gy[p].forEach((x, i) => { if (DC_CARDS[x].k === 'm' && (bi < 0 || DC_CARDS[x].atk > DC_CARDS[st.gy[p][bi]].atk)) bi = i; });
      const id2 = st.gy[p].splice(bi, 1)[0], z = DC.free(st, p); st.mon[p][z] = {u:++st.uc, id:id2, pos:'atk', buff:0, hit:0, pc:1, nw:1, sb:DC.sb(st, p, id2)}; DC.push(st, {k:'summon', p, z, id:id2, pos:'atk', revive:1}); }
    DC.flush(st); return st;
  },
  flip(st0, p, z){ const st = DC.cp(st0), m = st.mon[p][z]; if (st.phase !== 'play' || st.turn !== p || !m || m.pc || m.hit) return null; m.pos = m.pos === 'atk' ? 'def' : 'atk'; m.pc = 1; DC.push(st, {k:'pos', p, z, pos:m.pos}); DC.flush(st); return st; },
  canAttack(st, p, z){ const m = st.mon[p][z]; return st.phase === 'play' && st.turn === p && DC.canAttackTurn(st) && m && m.pos === 'atk' && !m.hit; },
  /* ---------- โจมตี: tz = -1 โจมตีตรง ---------- */
  attack(st0, p, z, tz){
    const st = DC.cp(st0); if (st.resp || !DC.canAttack(st, p, z)) return null; const q = 1 - p, a = st.mon[p][z];
    if (tz < 0 && st.mon[q].some(x => x)) return null; if (tz >= 0 && !st.mon[q][tz]) return null;
    a.hit = 1; st.did.atk = (st.did.atk || 0) + 1;
    /* รุมโจมตี: ตัวที่ 3 ของเทิร์นได้ ATK +500 */
    if (st.did.atk === 3) { a.buff += 500; DC.push(st, {k:'team', p, z, ids:st.mon[p].filter(Boolean).map(m => m.id)}); }
    DC.push(st, {k:'atk', p, z, tz, id:a.id, n:st.did.atk});
    const tis = st.trap[q].map((t, i) => t && DC_CARDS[t.id].on === 'attack' ? i : -1).filter(i => i >= 0);
    if (tis.length && st.ask && st.ask[q]) { st.resp = {k:'atk', p, z, tz, q}; DC.push(st, {k:'decl', p, z, tz, q}); DC.flush(st); return st; }
    if (tis.length) { DC.useAtkTrap(st, q, tis[0], p, z); DC.flush(st); return st; }
    DC.battle(st, p, z, tz); DC.flush(st); return st;
  },
  useAtkTrap(st, q, ti, p, z){ const t = st.trap[q][ti]; st.trap[q][ti] = null; st.gy[q].push(t.id); DC.push(st, {k:'trap', p:q, id:t.id, z, ap:p});
    if (DC_CARDS[t.id].fx === 'kill_attacker') DC.kill(st, p, z, 'trap'); else DC.push(st, {k:'negate', p:q}); },
  battle(st, p, z, tz){
    const q = 1 - p, a = st.mon[p][z]; if (!a) return;
    if (tz < 0) { DC.dmg(st, q, dcAtk(a), 'direct'); return; }
    const d = st.mon[q][tz]; if (!d) return; const av = DC.eff(st, a, d), ac = DC_CARDS[a.id];
    if (d.pos === 'atk') { const dv = DC.eff(st, d, a);
      if (av > dv) { DC.kill(st, q, tz, 'battle'); DC.dmg(st, q, av - dv, 'battle'); DC.lostTrap(st, q); }
      else if (av < dv) { DC.kill(st, p, z, 'battle'); DC.dmg(st, p, dv - av, 'battle'); DC.lostTrap(st, p); }
      else { DC.kill(st, q, tz, 'battle'); DC.kill(st, p, z, 'battle'); DC.push(st, {k:'tie'}); DC.lostTrap(st, q); DC.lostTrap(st, p); }
    } else { const dv = DC.eff(st, d, a, true);
      if (av > dv) { DC.kill(st, q, tz, 'battle'); if (ac.fx === 'pierce') DC.dmg(st, q, av - dv, 'pierce'); DC.lostTrap(st, q); }
      else if (av < dv) { DC.push(st, {k:'bounce', p, z}); DC.dmg(st, p, dv - av, 'battle'); }
      else DC.push(st, {k:'block', p:q, z:tz}); }
  },
  /* ผู้เล่นตอบว่าจะเปิดกับดักไหม ti = ช่องกับดัก หรือ -1 ไม่เปิด */
  respond(st0, q, ti){
    const st = DC.cp(st0), R = st.resp; if (!R || R.q !== q) return null; st.resp = null; const p = R.p;
    if (R.k === 'atk') { const ok = ti != null && ti >= 0 && st.trap[q][ti] && DC_CARDS[st.trap[q][ti].id].on === 'attack';
      if (ok) DC.useAtkTrap(st, q, ti, p, R.z); else { DC.push(st, {k:'pass', p:q}); const am = st.mon[p][R.z]; if (am) DC.push(st, {k:'atk', p, z:R.z, tz:R.tz, id:am.id, resumed:1}); DC.battle(st, p, R.z, R.tz); } }
    else if (R.k === 'sum') { const m = st.mon[p][R.z], ok = ti != null && ti >= 0 && st.trap[q][ti] && DC_CARDS[st.trap[q][ti].id].on === 'summon';
      if (ok && m) { const t = st.trap[q][ti]; st.trap[q][ti] = null; st.gy[q].push(t.id); DC.push(st, {k:'trap', p:q, id:t.id}); DC.kill(st, p, R.z, 'trap'); }
      else { DC.push(st, {k:'pass', p:q}); if (m) DC.onSummon(st, p, R.z, DC_CARDS[m.id]); } }
    DC.flush(st); return st;
  },
  lostTrap(st, q){ if (st.winner != null) return; const i = st.trap[q].findIndex(t => t && DC_CARDS[t.id].on === 'lost'); if (i < 0) return; const t = st.trap[q][i]; st.trap[q][i] = null; st.gy[q].push(t.id); DC.push(st, {k:'trap', p:q, id:t.id}); DC.dmg(st, 1 - q, 800, 'trap'); },
  end(st0, p){ const st = DC.cp(st0); if (st.phase !== 'play' || st.turn !== p) return null; if (st.resp) return null;
    st.mon.forEach(r => r.forEach(m => { if (m) m.buff = 0; })); DC.push(st, {k:'end', p}); st.turn = 1 - p; DC.beginTurn(st); DC.flush(st); return st; },
  /* ---------- บอท ---------- */
  bot(st, p){
    if (st.phase !== 'play' || st.turn !== p || st.resp) return {a:'wait'};
    const q = 1 - p, H = st.hand[p], lv = st.lv == null ? 1 : st.lv, my = st.mon[p], op = st.mon[q];
    const opMax = Math.max(0, ...op.filter(Boolean).map(m => m.pos === 'atk' ? dcAtk(m) : DC_CARDS[m.id].def));
    const myMax = Math.max(0, ...my.filter(Boolean).map(m => dcAtk(m)));
    /* เวทที่ควรใช้ก่อนสู้ */
    for (const h of H) { const c = DC_CARDS[h.id]; if (c.k !== 's') continue; const f = c.fx;
      if (f === 'fusion') { const L = my.map((m, i) => m ? i : -1).filter(i => i >= 0).sort((x, y) => dcAtk(my[x]) - dcAtk(my[y])); if (L.length >= 2 && dcAtk(my[L[0]]) < 2000 && dcAtk(my[L[1]]) < 2200) return {a:'spell', u:h.u, t:[L[1], L[0]]}; }
      if (f === 'kill') { let b = -1; op.forEach((m, i) => { if (m && (b < 0 || dcAtk(m) > dcAtk(op[b]))) b = i; }); if (b >= 0 && (dcAtk(op[b]) >= 1500 || dcAtk(op[b]) > myMax)) return {a:'spell', u:h.u, t:b}; }
      if (f === 'clear_trap' && st.trap[q].some(x => x) && lv > 0) return {a:'spell', u:h.u};
      if (f === 'burn800') return {a:'spell', u:h.u};
      if (f === 'draw2' && H.length < 6) return {a:'spell', u:h.u};
      if (f === 'heal1000' && st.lp[p] <= 2500) return {a:'spell', u:h.u};
      if (f === 'revive' && DC.spellOk(st, p, h.id) && st.gy[p].some(x => DC_CARDS[x].k === 'm' && DC_CARDS[x].atk >= 1400)) return {a:'spell', u:h.u}; }
    /* อัญเชิญ */
    if (!st.did.sum) { let best = null;
      for (const h of H) { const c = DC_CARDS[h.id]; if (c.k !== 'm') continue; const need = dcTrib(c.lv), mine = my.map((m, z) => m ? z : -1).filter(z => z >= 0);
        if (need > mine.length) continue; if (!need && DC.free(st, p) < 0) continue;
        const tr = mine.sort((a, b) => dcAtk(my[a]) - dcAtk(my[b])).slice(0, need), loss = tr.reduce((s, z) => s + dcAtk(my[z]), 0);
        const sc = c.atk - loss * (lv === 0 ? .2 : .9); if (need && sc <= 300) continue;
        if (!best || sc > best.sc) best = {sc, u:h.u, tr, c}; }
      if (best) { const c = best.c, pos = !op.some(Boolean) || c.atk >= opMax || c.def <= c.atk ? 'atk' : 'def'; return {a:'summon', u:best.u, pos:lv === 0 ? 'atk' : pos, trib:best.tr}; } }
    /* บัฟก่อนตี */
    if (DC.canAttackTurn(st)) for (const h of H) { const c = DC_CARDS[h.id]; if (c.k !== 's') continue;
      if (c.fx === 'team400' && my.filter(m => m && m.pos === 'atk' && !m.hit).length >= 2) return {a:'spell', u:h.u};
      if (c.fx === 'buff800') { const z = my.findIndex(m => m && m.pos === 'atk' && !m.hit && op.some(o => o && (o.pos === 'atk' ? dcAtk(o) : DC_CARDS[o.id].def) >= dcAtk(m) && (o.pos === 'atk' ? dcAtk(o) : DC_CARDS[o.id].def) < dcAtk(m) + 800)); if (z >= 0) return {a:'spell', u:h.u, t:z}; } }
    /* โจมตี */
    if (DC.canAttackTurn(st)) for (let z = 0; z < 3; z++) { const m = my[z]; if (!m || m.pos !== 'atk' || m.hit) continue;
      if (!op.some(Boolean)) return {a:'attack', z, tz:-1};
      let bt = -1, bv = -1; op.forEach((o, i) => { if (!o) return; const av = DC.eff(st, m, o), dv = o.pos === 'atk' ? DC.eff(st, o, m) : DC.eff(st, o, m, true); if (av > dv && dcAtk(o) > bv) { bv = dcAtk(o); bt = i; } });
      if (bt < 0 && lv === 0 && Math.random() < .35) bt = op.findIndex(Boolean);
      if (bt >= 0) return {a:'attack', z, tz:bt}; }
    /* ตั้งรับตัวที่อ่อนกว่า */
    if (lv > 0) for (let z = 0; z < 3; z++) { const m = my[z]; if (m && !m.pc && !m.hit && m.pos === 'atk' && dcAtk(m) < opMax && DC_CARDS[m.id].def > dcAtk(m)) return {a:'flip', z}; }
    /* คว่ำกับดัก */
    const tr = H.find(h => DC_CARDS[h.id].k === 'r'); if (tr && st.trap[p].some(t => !t)) return {a:'set', u:tr.u};
    return {a:'end'};
  },
  act(st, p, b){
    return b.a === 'summon' ? DC.summon(st, p, b.u, b.pos, b.trib) : b.a === 'spell' ? DC.spell(st, p, b.u, b.t) : b.a === 'set' ? DC.setTrap(st, p, b.u)
      : b.a === 'attack' ? DC.attack(st, p, b.z, b.tz) : b.a === 'flip' ? DC.flip(st, p, b.z) : b.a === 'end' ? DC.end(st, p) : null;
  },
};
/* ===== ดวลการ์ด: หน้าจอ แอนิเมชัน สะสม เนื้อเรื่อง ===== */
let dcBuildLv = 1;
const DC_STARTER = ['t01','t01','t02','t02','t03','t03','t04','t04','t05','t05','t06','t06','m03','m04','s01','s02','s04','s05','r03','r04'];
const dcGet = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch(e) { return d; } };
const dcPut = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} };
function dcCol(){ let c = dcGet('dutyDcCol', null); if (!c) { c = {}; DC_STARTER.forEach(id => c[id] = (c[id] || 0) + 1); dcPut('dutyDcCol', c); } if (!dcGet('dutyDcGift1', 0)) { c.f01 = (c.f01 || 0) + 1; dcPut('dutyDcCol', c); dcPut('dutyDcGift1', 1); } return c; }
const dcCoin = () => { const v = dcGet('dutyDcCoin', 300); return typeof v === 'number' ? v : 300; };
const dcAddCoin = n => dcPut('dutyDcCoin', Math.max(0, dcCoin() + n));
function dcMyDeck(){ const d = dcGet('dutyDcDeck', null), col = dcCol(); if (Array.isArray(d) && d.length === DC_DECK && dcDeckOk(d, col)) return d.slice(); return DC_STARTER.slice(); }
function dcDeckOk(d, col){ const cnt = {}; for (const id of d) { if (!DC_CARDS[id]) return false; cnt[id] = (cnt[id] || 0) + 1; if (cnt[id] > 3 || cnt[id] > (col[id] || 0)) return false; } return d.length === DC_DECK; }
/* เด็คบอทตามระดับ */
function dcBotDeck(lv){
  const pool = lv === 0 ? ['m14','m01','m02','m03','m04','b01','b02','b03','h01','h02','h09','h13','m19','m05','m06','s01','s02','r03'] : lv === 1 ? ['m01','m02','m03','m04','m05','m06','m07','m11','m12','b04','b05','b06','b07','h03','h04','h05','h06','h10','h11','m15','m20','f01','s01','s02','s04','s05','r03','r04','r02'] : ['m03','m05','m07','m11','m12','m08','m13','m09','m10','b08','b09','b10','b11','h07','h08','h12','h14','m16','m17','m18','n01','n02','f01','s02','s03','s05','s06','s08','r01','r02','r04'];
  const d = []; while (d.length < DC_DECK) { const id = pool[Math.floor(Math.random() * pool.length)]; if (d.filter(x => x === id).length < (DC_CARDS[id].lv >= 7 ? 1 : 2)) d.push(id); } return d;
}
/* ---------- โหมดเนื้อเรื่อง: ไล่ล้มบอสตามสถานีสายสีชมพู ---------- */
const DC_STAGES = [
  {st:'PK02 แคราย', n:'ค้างคาวขี้เล่น', av:'m01', lv:0, deck:['m01','m01','m14','m14','m02','m02','m04','m04','m03','m03','t01','t02','t03','m01','m02','s01','s02','s01','r03','m04'], say:'ฮิฮิ ขบวนรถตรงนี้เป็นของเราแล้ว มาดวลกันสิ!', lose:'แงง แพ้ซะได้ ไปบอกพี่หมาป่าดีกว่า', re:'t07'},
  {st:'PK06 แยกปากเกร็ด', n:'หมาป่าเพลิง', av:'m03', lv:0, deck:['m03','m03','m03','m14','m14','m01','m01','m04','m04','m05','m02','m02','t05','t01','s02','s02','s04','s01','r04','r03'], say:'แฮ่! ไฟของข้าร้อนกว่าหัวรถจักรเจ้าแน่นอน', lose:'ไฟข้ามอดแล้ว... ระวังโกเลมที่เมืองทองฯ นะ', re:'s05'},
  {st:'PK10 เมืองทองธานี', n:'โกเลมหินผา', av:'m06', lv:1, deck:['m06','m06','m06','m02','m02','m04','m04','m05','m05','m12','m01','m03','s01','s01','s04','s05','r03','r03','r04','m07'], say:'โครม... ไม่มีใครผ่านกำแพงหินนี้ไปได้', lose:'หินแตก... เจ้าแข็งแกร่งจริง', re:'t08'},
  {st:'PK14 หลักสี่', n:'แมงกะพรุนวิญญาณ', av:'m07', lv:1, deck:['m07','m07','m07','m02','m02','m13','m04','m04','m05','m12','m12','m06','s02','s02','s05','s06','r01','r03','r04','m01'], say:'ลอยไปลอยมา... จะดูดพลังชีวิตเจ้าให้หมด', lose:'ฟู่... ข้ากลับลงทะเลดีกว่า', re:'t09'},
  {st:'PK16 วงเวียนหลักสี่', n:'อัศวินกระดูก', av:'m05', lv:1, deck:['m05','m05','m05','m11','m11','m01','m01','m03','m03','m12','m04','m06','s02','s04','s08','s05','r01','r02','r04','m14'], say:'ดาบของข้าไม่เคยแพ้ใคร ชักการ์ดออกมา!', lose:'กระดูกข้ากระจายหมด... ท่านจอมเวทจะไม่ปล่อยเจ้าไว้', re:'t10'},
  {st:'PK21 วัชรพล', n:'จอมเวทมืด', av:'m08', lv:2, deck:['m08','m08','m11','m11','m05','m05','m07','m07','m12','m03','m01','m04','s03','s02','s05','s06','s07','r01','r02','r04'], say:'เวทมนตร์ความมืดจะกลืนสายสีชมพูทั้งสาย!', lose:'เป็นไปไม่ได้... แสงของเจ้าแรงเกินไป', re:'t11'},
  {st:'PK26 นพรัตน์', n:'มังกรเพลิงนรก', av:'m09', lv:2, deck:['m09','m09','m03','m03','m14','m14','m11','m11','m12','m05','m13','m07','s02','s02','s04','s08','s03','r01','r02','r04'], say:'กร๊ากกก! ข้าจะเผาทุกขบวนให้เป็นจุณ!', lose:'เปลวไฟข้าดับแล้ว... ราชาแห่งความมืดรออยู่ที่ปลายทาง', re:'t14'},
  {st:'PK30 มีนบุรี', n:'มังกรสายฟ้าดำ', av:'m10', lv:2, deck:['m10','m10','m09','m08','m08','m11','m11','m05','m05','m12','m13','m07','s03','s03','s02','s06','s08','r01','r01','r02'], say:'มาถึงปลายทางแล้วสินะ ดวลครั้งสุดท้ายกับข้า!', lose:'แสงสีชมพู... สว่างกว่าความมืดของข้าจริง ๆ แต่ท่านราชันย์ยังรออยู่...', re:'x01'},
  {st:'ใต้ดิน มีนบุรี', n:'ราชันย์ปีศาจเงา', av:'x04', lv:2, deck:['x04','m10','m09','m08','m08','m11','m11','m05','m05','m12','m13','m07','s03','s03','s02','s06','s08','r01','r01','r02'], say:'ฮึ ฮึ ฮึ... เจ้าล้มลูกน้องข้าได้ทั้งหมด งั้นมาลิ้มรสพลังที่แท้จริงของราชันย์!', lose:'ไม่จริง... แสงสีชมพูนี่มัน... ข้ายอมแพ้', re:'x02', fin:1},
];
const dcStory = () => dcGet('dutyDcStory', {clear:0});

/* ---------- เริ่มเกม ---------- */
function dcNew(o){ /* เรียกจาก newState */
  const mode = o.mode; if (mode === 'online') return dcTradeMode ? dcTradeInit() : DC.init({lv:1, ask:[true, true]});
  const d0 = dcMyDeck(), s0 = dcStarsFor(d0);
  if (!o.fresh && S && S.dcTower != null) return dcTowerInit(S.dcTower);
  if (!o.fresh && S && S.dcStage != null) { const g = DC_STAGES[S.dcStage]; return DC.init({d0, s0, d1:g.deck.slice(), lv:g.lv, stage:S.dcStage}); }
  return DC.init({d0, s0, d1:dcBotDeck(dcBuildLv), lv:dcBuildLv});
}
function dcStartStage(i){
  const g = DC_STAGES[i]; S = {k:'dc', mode:'bot', me:0, names:[myName(), g.n], level:g.lv, dcStage:i, sel:null}; const d0 = dcMyDeck(); S.st = DC.init({d0, s0:dcStarsFor(d0), d1:g.deck.slice(), lv:g.lv, stage:i}); play();
}

/* ---------- หน้าดวล ---------- */
const dcName = (i) => i === S.me ? 'คุณ' : (S.names[i] || 'คู่ต่อสู้');
function dcView(){ try { if (dc3Want()) d3FieldStart(); } catch(e){}
  const st = S.st; if (!gRoot || !gRoot.querySelector('.dc')) {
    const body = gShell('ดวลการ์ด', S.dcStage != null ? 'เนื้อเรื่อง ' + DC_STAGES[S.dcStage].st : S.mode === 'online' ? 'ห้อง ' + S.room : 'ดวลกับบอท', () => { if (S && S.st && S.st.phase === 'play' && !confirm('ออกจากการดวลใช่ไหม')) return; dcMenuBack(); });
    gRoot.classList.add('dc-fs'); body.innerHTML = `<div class="dc"><div class="dc-stage" id="dcStg">${dcArenaHtml()}<div class="dc-board" id="dcB"></div></div><div class="dc-hand" id="dcH"></div><div class="dc-sheet" id="dcSh"></div></div>`;
    S.dcD = null; S.dcSeen = -1; }
  if (st.phase !== 'over') { const oe = gRoot.querySelector('.dc-end'); if (oe) oe.remove(); }
  if (st.phase === 'deck') { S.dcD = null; S.dcSeen = -1; S.dcBusy = 0; dcDeckPhase(); return; }
  if (st.phase === 'trade') { S.dcD = null; S.dcSeen = -1; S.dcBusy = 0; dcTradePhase(); return; }
  if (S.dcSeen === st.seq && !S.dcBusy) { dcRender(S.dcD || st); return; }
  if (S.dcBusy) { S.dcPending = 1; return; }
  const first = S.dcSeen === -1 || !S.dcD; S.dcSeen = st.seq;
  if (first) { S.dcD = DC.cp(st); dcRender(S.dcD); if (st.ev && st.ev.L.some(e => e.k === 'duel')) { dcVsIntro(); setTimeout(dcAfter, 2300); return; } dcAfter(); return; }
  dcRunEvents(st.ev ? st.ev.L : [], st);
}
function dcMenuBack(){ const k = 'dc'; S = null; menu(k); }
function dcAfter(){ const st = S.st; if (st.phase === 'over') { setTimeout(dcEndPop, 600); return; } if (st.resp) { if (st.resp.q === S.me) dcTrapAsk(); return; } if (S.mode === 'bot') scheduleBot(); }
/* เล่นเหตุการณ์ทีละขั้น */
async function dcRunEvents(L, fin){
  S.dcBusy = 1; const D = S.dcD, me = S.me, wait = ms => new Promise(r => setTimeout(r, ms));
  try {
    for (let ei = 0; ei < L.length; ei++) { const e = L[ei]; if (!S || S.k !== 'dc') return; const p = e.p;
      if (e.k === 'duel') { dcVsIntro(); await wait(2300); continue; }
      if (e.k === 'turn') { D.turn = p; D.tn = e.tn; D.mon[p].forEach(m => { if (m) { m.hit = 0; m.pc = 0; } }); dcRender(D); dcBanner(p === me ? 'ตาของคุณ' : 'ตาของ ' + dcName(p), p === me ? 'me' : 'op', 900); await wait(800); continue; }
      if (e.k === 'draw') { D.deck[p].shift(); if (p !== me) D.hand[p].push({u:-Math.random(), id:'?'}); dcRender(D); dcFlyDraw(p); dcSnd('draw'); await wait(260); continue; }
      if (e.k === 'trib') { dcZoneFx(p, 'mon', e.z, 'fade'); dcSnd('trib'); await wait(380); D.mon[p][e.z] = null; D.gy[p].push(e.id); dcRender(D); continue; }
      if (e.k === 'summon') { dcTakeHand(D, p, e.id); D.mon[p][e.z] = {u:0, id:e.id, pos:e.pos, buff:0, hit:0, pc:1, nw:1};
        if (e.boss) { await dcBossCine(e.id, p); } else if (DC_CARDS[e.id].lv >= 5 && !e.revive) { await dcCutIn(e.id, p, 'อัญเชิญ!', 'ออกมาเลย ' + DC_CARDS[e.id].n + '!'); }
        const et = dcEntType(DC_CARDS[e.id]); dcRender(D, {sum:[p, e.z], ent:et}); dcSnd(e.boss ? 'boss' : 'summon'); const tw = dcEntrance(p, e.z, et); if (et === 'ground' || et === 'warp') setTimeout(() => dcDust(p, e.z, e.boss), tw - 200); await wait(tw + 150); continue; }
      if (e.k === 'set') { dcTakeHand(D, p, null, 'r'); D.trap[p][e.i] = {u:0, id:p === me ? '?' : '?'}; dcRender(D, {set:[p, e.i]}); dcSnd('set'); await wait(450); continue; }
      if (e.k === 'spell') { dcTakeHand(D, p, e.id); dcRender(D); await dcBigCard(e.id, 'spell', p); await dcSpellFx(e); continue; }
      if (e.k === 'trap') { const i = D.trap[p].findIndex(t => t); if (i >= 0) D.trap[p][i] = null; dcRender(D); await dcBigCard(e.id, 'trap', p); continue; }
      if (e.k === 'trapbreak') { dcZoneFx(p, 'trap', e.i, 'shatter'); await wait(420); D.trap[p][e.i] = null; dcRender(D); continue; }
      if (e.k === 'buff') { const m = D.mon[p][e.z]; if (m) m.buff = (m.buff || 0) + e.n; dcRender(D); dcFloat(dcZoneEl(p, 'mon', e.z), '+' + e.n, 'buf'); dcSnd('buff'); await wait(450); continue; }
      if (e.k === 'pos') { const m = D.mon[p][e.z]; if (m) m.pos = e.pos; dcRender(D); dcSnd('set'); await wait(350); continue; }
      if (e.k === 'fx') { await dcFxAnim(e); continue; }
      if (e.k === 'team') { await dcTeamCut(e); continue; }
      if (e.k === 'decl') { continue; }
      if (e.k === 'pass') { if (p !== me) dcBanner(dcName(p) + ' ไม่เปิดกับดัก', 'op', 700); continue; }
      if (e.k === 'fuse') { e.zs.forEach(z => { const mm = D.mon[p][z]; if (mm) { D.gy[p].push(mm.id); D.mon[p][z] = null; } }); dcTakeHand(D, p, null, 's'); dcRender(D); await dcFuseCine(e); D.mon[p][e.z] = {u:0, id:e.id, pos:'atk', buff:0, hit:0, pc:1, nw:1}; dcRender(D, {sum:[p, e.z], ent:'warp'}); setTimeout(() => dcDust(p, e.z, true), 1050); await wait(1200); continue; }
      if (e.k === 'atk') { const m = D.mon[p][e.z]; if (m) m.hit = 1; const nx = L.slice(ei + 1), nxs = nx.slice(0, (nx.findIndex(x => x.k === 'atk' || x.k === 'end') + 1 || nx.length + 1) - 1), dm = nxs.find(x => x.k === 'dmg'), ko = nx.some(x => x.k === 'win'), out = nx[0] && (nx[0].k === 'trap' || nx[0].k === 'decl') ? 'trap' : nx.some(x => x.k === 'tie') ? 'tie' : nx.some(x => x.k === 'die' && x.p === p && x.why === 'battle') ? 'lose' : nx.some(x => x.k === 'bounce') ? 'bounce' : nx.some(x => x.k === 'block') ? 'block' : 'win'; await dcLunge(p, e.z, e.tz, out, m ? m.id : e.id, ko, {dmg:dm}, L[ei - 1] && L[ei - 1].k === 'team'); continue; }
      if (e.k === 'negate') { dcBanner('ยกเลิกการโจมตี!', 'op', 800); await wait(700); continue; }
      if (e.k === 'die') { dcZoneFx(p, 'mon', e.z, 'shatter'); dcSnd('die'); await wait(480); D.mon[p][e.z] = null; D.gy[p].push(e.id); dcRender(D); continue; }
      if (e.k === 'dmg') { if (e.n >= 1500) { dcCrit(e.n); await wait(450); } D.lp[p] = Math.max(0, D.lp[p] - e.n); dcRender(D); dcLpFx(p, -e.n); dcSnd('hit'); if (p === me) gVib([50, 30, 50]); await wait(650); continue; }
      if (e.k === 'heal') { D.lp[p] += e.n; dcRender(D); dcLpFx(p, e.n); dcSnd('heal'); await wait(550); continue; }
      if (e.k === 'tie') { dcBanner('ชนะกันไม่ลง พังทั้งคู่!', 'op', 800); await wait(600); continue; }
      if (e.k === 'bounce' || e.k === 'block') { dcFloat(dcZoneEl(e.k === 'bounce' ? p : p, 'mon', e.z), e.k === 'bounce' ? 'เด้งกลับ!' : 'กันได้!', 'blk'); await wait(500); continue; }
      if (e.k === 'win') { await wait(300); continue; }
    }
  } catch(err) { console.warn('dc anim', err); }
  if (!S || S.k !== 'dc') return;
  S.dcD = DC.cp(S.st); S.dcBusy = 0; dcRender(S.dcD);
  if (S.dcPending) { S.dcPending = 0; dcView(); return; }
  dcAfter();
}
function dcTakeHand(D, p, id, kind){ const h = D.hand[p]; let i = id ? h.findIndex(c => c.id === id) : kind ? h.findIndex(c => c.id !== '?' && DC_CARDS[c.id] && DC_CARDS[c.id].k === kind) : -1; if (i < 0) i = h.findIndex(c => c.id === '?'); if (i < 0) i = h.length - 1; if (i >= 0) h.splice(i, 1); }

/* วาดสนาม */
function dcRender(D, fx){
  const B = gRoot && gRoot.querySelector('#dcB'); if (!B) return; fx = fx || {}; const STG = gRoot.querySelector('#dcStg'); if (STG) { STG.classList.toggle('t-me', D.turn === S.me && D.phase !== 'over'); STG.classList.toggle('t-op', D.turn !== S.me && D.phase !== 'over'); } const me = S.me, op = 1 - me, live = S.st, myTurn = !S.dcBusy && live.phase === 'play' && live.turn === me && !live.resp;
  const lpBar = p => { const v = D.lp[p], w = Math.min(100, v / DC_LP * 100); return `<div class="dc-lp${v <= 1000 ? ' low' : ''}"><i style="width:${w}%"></i><b>${v}</b></div>`; };
  const av = p => p === me ? pcChibi(PC_MYCOL[pcMe().col] || PC_MYCOL[3], {e:'open', m:'smile'}, {sz:34, fit:pcMe().fit}) : S.dcStage != null ? `<span class="dc-avc">${dcCard(DC_STAGES[S.dcStage].av)}</span>` : pcChibi(PC_MYCOL[4], {e:'wink', m:'grin'}, {sz:34, fit:'mage'});
  const bar = p => `<div class="dc-bar ${p === me ? 'me' : 'op'}${D.turn === p && D.phase !== 'over' ? ' turn' : ''}" data-bar="${p}"><span class="dc-av">${av(p)}</span><div class="dc-who"><b>${gEsc(dcName(p))}</b>${lpBar(p)}</div><span class="dc-cnt" title="การ์ดในมือ"><i class="dc-ic">${dcBack()}</i>${D.hand[p].length}</span><span class="dc-cnt" title="กองการ์ด">กอง ${D.deck[p].length}</span><button type="button" class="dc-gy" data-gy="${p}">สุสาน ${D.gy[p].length}</button></div>`;
  const zone = (p, z) => { const m = D.mon[p][z], sel = S.dcSel && S.dcSel.kind === 'mon' && S.dcSel.p === p && S.dcSel.z === z, M = S.dcMode;
    const pick = M && (((M.m === 'trib' || M.m === 'fuse') && p === me && m) || (M.m === 'target' && ((M.side === 'op' && p === op) || (M.side === 'my' && p === me)) && m) || (M.m === 'attack' && p === op && m));
    const can = myTurn && p === me && m && DC.canAttack(live, me, z) && !M;
    return `<button type="button" class="dc-z mon${m ? ' has' : ''}${sel ? ' sel' : ''}${pick ? ' pick' : ''}${M && M.picked && M.picked.includes(z) && p === me ? ' picked' : ''}${can ? ' can' : ''}${fx.sum && fx.sum[0] === p && fx.sum[1] === z ? ' sum ent-' + (fx.ent || 'warp') : ''}" data-z="${p}:${z}" style="--dir:${p === me ? -1 : 1}">${m ? dcFigure(m, p, fx.sum && fx.sum[0] === p && fx.sum[1] === z) : '<i class="dc-zl">มอนสเตอร์</i>'}</button>`; };
  const tz = (p, i) => { const t = D.trap[p][i], real = p === me && live.trap[me][i]; return `<button type="button" class="dc-z trp${t ? ' has' : ''}${fx.set && fx.set[0] === p && fx.set[1] === i ? ' sum' : ''}" data-t="${p}:${i}">${t ? `<span class="dc-zc">${dcBack()}${real ? `<em>${gEsc(DC_CARDS[real.id].n)}</em>` : ''}</span>` : '<i class="dc-zl">กับดัก</i>'}</button>`; };
  const hint = live.resp ? (live.resp.q === me ? 'ตัดสินใจเรื่องกับดัก...' : 'รอ ' + dcName(live.resp.q) + ' ตัดสินใจ...') : S.dcMode ? (S.dcMode.m === 'fuse' ? `เลือกมอนสเตอร์ของเรา 2 ตัวมารวมร่าง ${S.dcMode.picked.length}/2` : S.dcMode.m === 'trib' ? `เลือกมอนสเตอร์ที่จะสังเวย ${S.dcMode.picked.length}/${S.dcMode.need} ตัว` : S.dcMode.m === 'attack' ? 'แตะมอนสเตอร์ฝั่งตรงข้ามที่จะโจมตี' : S.dcMode.side === 'op' ? 'แตะมอนสเตอร์ฝั่งตรงข้ามเป็นเป้า' : 'แตะมอนสเตอร์ของเราที่จะเพิ่มพลัง')
    : D.phase === 'over' ? '' : myTurn ? (live.tn === 1 ? 'เทิร์นแรกยังโจมตีไม่ได้ ลงการ์ดแล้วกดจบเทิร์น' : live.did.sum ? 'อัญเชิญไปแล้ว โจมตีได้เลย หรือกดจบเทิร์น' : 'แตะการ์ดในมือเพื่ออัญเชิญหรือใช้') : D.turn === me ? '' : 'รอ ' + dcName(D.turn) + ' เล่น...';
  B.innerHTML = `${bar(op)}<div class="dc-row trp op">${[0, 1].map(i => tz(op, i)).join('')}</div><div class="dc-row mon op">${[0, 1, 2].map(z => zone(op, z)).join('')}</div>
    <div class="dc-mid"><p>${gEsc(hint)}</p>${S.dcMode ? '<button type="button" class="dc-btn ghost" data-cancel>ยกเลิก</button>' : ''}${S.dcMode && S.dcMode.m === 'attack' && !live.mon[op].some(Boolean) ? '' : ''}${myTurn && !S.dcMode ? '<button type="button" class="dc-btn end" data-end>จบเทิร์น</button>' : ''}</div>
    <div class="dc-row mon me">${[0, 1, 2].map(z => zone(me, z)).join('')}</div><div class="dc-row trp me">${[0, 1].map(i => tz(me, i)).join('')}</div>${bar(me)}`;
  /* มือเรา */
  const H = gRoot.querySelector('#dcH'), hand = D.hand[me] || [], selU = S.dcSel && S.dcSel.kind === 'hand' ? S.dcSel.u : null;
  H.innerHTML = hand.map(c => { const ok = myTurn && dcHandOk(live, c); return `<button type="button" class="dc-hc${ok ? ' ok' : ''}${selU === c.u ? ' sel' : ''}" data-u="${c.u}">${dcCard(c.id)}</button>`; }).join('');
  dcFanHand(H);
  dcBind(B, H, myTurn);
}
function dcHandOk(st, c){ const me = S.me, k = DC_CARDS[c.id]; if (!k) return false;
  if (k.k === 'm') { if (st.did.sum) return false; const need = dcTrib(k.lv), mine = st.mon[me].filter(Boolean).length; return need ? mine >= need : DC.free(st, me) >= 0; }
  if (k.k === 'r') return st.trap[me].some(t => !t);
  if (k.fx === 'buff800') return st.mon[me].some(Boolean); if (k.fx === 'kill') return st.mon[1 - me].some(Boolean);
  return DC.spellOk(st, me, c.id); }
function dcFanHand(H){ const L = [...H.children], n = L.length; if (!n) { H.style.height = '0px'; return; } const W = (H.clientWidth || 360) - 12, cw = Math.min(82, W / Math.max(3.4, n * .78), (window.innerHeight || 700) * .105);
  const step = n > 1 ? Math.min(cw * .86, (W - cw) / (n - 1)) : 0, x0 = 6 + (W - (cw + step * (n - 1))) / 2;
  L.forEach((b, i) => { const k = i - (n - 1) / 2; b.style.width = cw + 'px'; b.style.left = (x0 + i * step) + 'px'; b.style.setProperty('--rot', (k * 3) + 'deg'); b.style.zIndex = i + 1; }); H.style.height = (cw * 1.46 + 18) + 'px'; }

/* แตะต่าง ๆ */
function dcBind(B, H, myTurn){
  const me = S.me, op = 1 - me, st = S.st;
  const endB = B.querySelector('[data-end]'); if (endB) endB.onclick = () => { const ns = DC.end(S.st, me); dcClear(); if (ns) commit(ns); };
  const cb = B.querySelector('[data-cancel]'); if (cb) cb.onclick = () => { dcClear(); dcRender(S.dcD || st); };
  B.querySelectorAll('[data-gy]').forEach(b => b.onclick = () => dcGySheet(+b.dataset.gy));
  H.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { if (S.dcBusy) return; const u = +b.dataset.u, c = st.hand[me].find(x => x.u === u); if (!c) return; S.dcMode = null; S.dcSel = {kind:'hand', u}; gSfx('tap'); dcRender(S.dcD || st); dcSheetHand(c, myTurn); });
  B.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const [p, i] = b.dataset.t.split(':').map(Number), t = st.trap[p][i]; if (p === me && t) dcSheetInfo(t.id, 'กับดักที่คว่ำไว้ จะทำงานเองเมื่อถึงเงื่อนไข'); else if (t) dcToast('กับดักของคู่ต่อสู้ ยังไม่รู้ว่าเป็นอะไร ระวังนะ'); });
  B.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { if (S.dcBusy) return; const [p, z] = b.dataset.z.split(':').map(Number), m = st.mon[p][z], M = S.dcMode;
    if (M && M.m === 'fuse') { if (p !== me || !m) return; const i = M.picked.indexOf(z); if (i >= 0) M.picked.splice(i, 1); else if (M.picked.length < 2) M.picked.push(z); gSfx('tap');
      if (M.picked.length === 2) { const ns = DC.spell(S.st, me, M.u, M.picked.slice()); dcClear(); if (ns) commit(ns); return; } dcRender(S.dcD || st); return; }
    if (M && M.m === 'trib') { if (p !== me || !m) return; const i = M.picked.indexOf(z); if (i >= 0) M.picked.splice(i, 1); else if (M.picked.length < M.need) M.picked.push(z); gSfx('tap');
      if (M.picked.length === M.need) { dcPickPos(M.u, M.picked.slice()); return; } dcRender(S.dcD || st); return; }
    if (M && M.m === 'target') { if (!m || (M.side === 'op' ? p !== op : p !== me)) return; const ns = DC.spell(S.st, me, M.u, z); dcClear(); if (ns) commit(ns); return; }
    if (M && M.m === 'attack') { if (p !== op || !m) return; const ns = DC.attack(S.st, me, M.z, z); dcClear(); if (ns) commit(ns); return; }
    if (!m) return; S.dcSel = {kind:'mon', p, z}; gSfx('tap'); dcRender(S.dcD || st);
    if (p === me && myTurn) dcSheetMon(z); else dcSheetInfo(m.id, p === me ? '' : 'มอนสเตอร์ของ' + dcName(p), m); });
}
function dcClear(){ S.dcMode = null; S.dcSel = null; const sh = gRoot && gRoot.querySelector('#dcSh'); if (sh) { sh.innerHTML = ''; sh.classList.remove('on'); } }
function dcSheet(html){ const sh = gRoot.querySelector('#dcSh'); sh.innerHTML = `<div class="dc-shc">${html}<button type="button" class="dc-shx" data-shx aria-label="ปิด">ปิด</button></div>`; sh.classList.add('on'); sh.querySelector('[data-shx]').onclick = () => { dcClear(); dcRender(S.dcD || S.st); }; sh.onclick = e => { if (e.target === sh) { dcClear(); dcRender(S.dcD || S.st); } }; return sh; }
function dcSheetInfo(id, note, inst){ const c = DC_CARDS[id]; const sh = dcSheet(`<div class="dc-shrow"><span class="dc-big" data-insp>${dcCard(id, inst)}</span><div class="dc-shtx"><b>${gEsc(c.n)}</b><small>${dcDesc(c)}</small>${note ? `<em>${gEsc(note)}</em>` : ''}<div class="dc-shb"><button type="button" class="dc-btn" data-insp>ดูการ์ด 3 มิติ</button></div></div></div>`); sh.querySelectorAll('[data-insp]').forEach(x => x.onclick = () => dcInspect(id)); }
function dcDesc(c){ const lo = dcLore(c.id); return dcDesc0(c) + (lo ? '<br><i class="dc-lore">' + gEsc(lo) + '</i>' : ''); }
function dcDesc0(c){ if (c.k === 'm') { const E = DC_EL[c.el], need = dcTrib(c.lv); return `มอนสเตอร์ธาตุ${E.n} ${c.lv} ดาว ATK ${c.atk} DEF ${c.def}<br>${need ? `ต้องสังเวยมอนสเตอร์ของเรา ${need} ตัวก่อนอัญเชิญ<br>` : ''}ชนะทางธาตุ${DC_EL[DC_BEAT[c.el]].n} ได้พลังเพิ่ม 300${c.fxt ? '<br>พิเศษ: ' + gEsc(c.fxt) : ''}`; }
  return (c.k === 's' ? 'การ์ดเวท ใช้แล้วได้ผลทันที: ' : 'การ์ดกับดัก คว่ำไว้ก่อน แล้วทำงานเอง: ') + gEsc(c.fxt); }
function dcSheetHand(c, myTurn){
  const k = DC_CARDS[c.id], st = S.st, me = S.me, ok = myTurn && dcHandOk(st, c); let btn = '', why = '';
  if (!myTurn) why = 'ยังไม่ถึงตาเรา';
  else if (k.k === 'm') { const need = dcTrib(k.lv); if (st.did.sum) why = 'เทิร์นนี้อัญเชิญไปแล้ว'; else if (!ok) why = need ? `ต้องมีมอนสเตอร์บนสนามให้สังเวย ${need} ตัว` : 'ช่องมอนสเตอร์เต็มแล้ว';
    else btn = need ? `<button type="button" class="dc-btn main" data-trib>สังเวย ${need} ตัว แล้วอัญเชิญ</button>` : '<button type="button" class="dc-btn main" data-sum="atk">อัญเชิญ ท่าโจมตี</button><button type="button" class="dc-btn" data-sum="def">อัญเชิญ ท่าตั้งรับ</button>'; }
  else if (k.k === 'r') { if (!ok) why = 'ช่องกับดักเต็มแล้ว'; else btn = '<button type="button" class="dc-btn main" data-set>คว่ำกับดักไว้</button>'; }
  else { if (!ok) why = k.fx === 'kill' ? 'ฝั่งตรงข้ามยังไม่มีมอนสเตอร์' : k.fx === 'clear_trap' ? 'คู่ต่อสู้ไม่มีกับดักให้ทำลาย' : k.fx === 'revive' ? 'ยังไม่มีมอนสเตอร์ในสุสาน หรือช่องเต็ม' : 'ยังใช้ไม่ได้ตอนนี้'; else btn = '<button type="button" class="dc-btn main" data-use>ใช้การ์ดนี้</button>'; }
  const sh = dcSheet(`<div class="dc-shrow"><span class="dc-big" data-insp>${dcCard(c.id)}</span><div class="dc-shtx"><b>${gEsc(k.n)}</b><small>${dcDesc(k)}</small>${why ? `<em>${why}</em>` : ''}<div class="dc-shb">${btn}</div></div></div>`);
  sh.querySelectorAll('[data-insp]').forEach(x => x.onclick = () => dcInspect(c.id));
  sh.querySelectorAll('[data-sum]').forEach(b => b.onclick = () => { const ns = DC.summon(S.st, me, c.u, b.dataset.sum, []); dcClear(); if (ns) commit(ns); });
  const tb = sh.querySelector('[data-trib]'); if (tb) tb.onclick = () => { S.dcMode = {m:'trib', u:c.u, need:dcTrib(k.lv), picked:[]}; sh.innerHTML = ''; sh.classList.remove('on'); dcRender(S.dcD || st); };
  const sb = sh.querySelector('[data-set]'); if (sb) sb.onclick = () => { const ns = DC.setTrap(S.st, me, c.u); dcClear(); if (ns) commit(ns); };
  const ub = sh.querySelector('[data-use]'); if (ub) ub.onclick = () => { if (k.tg === 'fuse') { S.dcMode = {m:'fuse', u:c.u, picked:[]}; sh.innerHTML = ''; sh.classList.remove('on'); dcRender(S.dcD || st); return; } if (k.tg) { S.dcMode = {m:'target', u:c.u, side:k.tg}; sh.innerHTML = ''; sh.classList.remove('on'); dcRender(S.dcD || st); return; } const ns = DC.spell(S.st, me, c.u); dcClear(); if (ns) commit(ns); };
}
function dcPickPos(u, trib){ const sh = dcSheet(`<div class="dc-shtx c"><b>อัญเชิญในท่าไหน</b><small>ท่าโจมตีใช้ ATK สู้ ท่าตั้งรับใช้ DEF กันและไม่เสียแต้มชีวิตเมื่อแพ้</small><div class="dc-shb"><button type="button" class="dc-btn main" data-p="atk">ท่าโจมตี</button><button type="button" class="dc-btn" data-p="def">ท่าตั้งรับ</button></div></div>`);
  sh.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const ns = DC.summon(S.st, S.me, u, b.dataset.p, trib); dcClear(); if (ns) commit(ns); else dcToast('อัญเชิญไม่สำเร็จ ลองใหม่อีกครั้ง'); }); }
function dcSheetMon(z){
  const st = S.st, me = S.me, op = 1 - me, m = st.mon[me][z], c = DC_CARDS[m.id], canA = DC.canAttack(st, me, z), canF = !m.pc && !m.hit;
  const why = !canA ? (st.tn === 1 ? 'เทิร์นแรกของเกมยังโจมตีไม่ได้' : m.pos !== 'atk' ? 'อยู่ท่าตั้งรับ โจมตีไม่ได้' : m.hit ? 'ตัวนี้โจมตีไปแล้วเทิร์นนี้' : '') : '';
  const direct = canA && !st.mon[op].some(Boolean);
  const sh = dcSheet(`<div class="dc-shrow"><span class="dc-big">${dcCard(m.id, m)}</span><div class="dc-shtx"><b>${gEsc(c.n)}</b><small>${dcDesc(c)}<br>ตอนนี้อยู่${m.pos === 'atk' ? 'ท่าโจมตี' : 'ท่าตั้งรับ'}</small>${why ? `<em>${why}</em>` : ''}<div class="dc-shb">${direct ? '<button type="button" class="dc-btn main" data-dir>โจมตีตรงไปที่คู่ต่อสู้!</button>' : canA ? '<button type="button" class="dc-btn main" data-atk>โจมตี</button>' : ''}${canF ? `<button type="button" class="dc-btn" data-flip>เปลี่ยนเป็น${m.pos === 'atk' ? 'ท่าตั้งรับ' : 'ท่าโจมตี'}</button>` : ''}</div></div></div>`);
  const d = sh.querySelector('[data-dir]'); if (d) d.onclick = () => { const ns = DC.attack(S.st, me, z, -1); dcClear(); if (ns) commit(ns); };
  const a = sh.querySelector('[data-atk]'); if (a) a.onclick = () => { S.dcMode = {m:'attack', z}; sh.innerHTML = ''; sh.classList.remove('on'); dcRender(S.dcD || st); };
  const f = sh.querySelector('[data-flip]'); if (f) f.onclick = () => { const ns = DC.flip(S.st, me, z); dcClear(); if (ns) commit(ns); };
}
function dcGySheet(p){ const L = (S.dcD || S.st).gy[p]; dcSheet(`<div class="dc-shtx c"><b>สุสานของ${gEsc(dcName(p))}</b><small>${L.length ? 'การ์ดที่ใช้แล้วหรือถูกทำลาย' : 'ยังว่างอยู่'}</small></div><div class="dc-gyl">${L.map(id => `<span>${dcCard(id)}</span>`).join('')}</div>`); }
function dcToast(t){ gToast(t); }

/* ---------- แอนิเมชัน ---------- */
const dcZoneEl = (p, kind, i) => gRoot && gRoot.querySelector(kind === 'mon' ? `[data-z="${p}:${i}"]` : `[data-t="${p}:${i}"]`);
function dcZoneFx(p, kind, i, cls){ const el = dcZoneEl(p, kind, i); if (!el) return; const c = el.querySelector('.dc-zc'); if (c) { c.classList.add(cls); if (cls === 'shatter') { const R = el.getBoundingClientRect(), ec = getComputedStyle(c).getPropertyValue('--ec') || '#C9B2F5'; const sm = document.createElement('i'); sm.className = 'dc-smoke'; sm.style.left = (R.left + R.width / 2) + 'px'; sm.style.top = (R.top + R.height / 2) + 'px'; document.body.appendChild(sm); setTimeout(() => sm.remove(), 900); for (let k = 0; k < 18; k++) { const s = document.createElement('i'); s.className = 'dc-shard'; s.style.background = `linear-gradient(135deg,#fff,${ec.trim() || '#C9B2F5'})`; s.style.left = (R.left + R.width / 2) + 'px'; s.style.top = (R.top + R.height / 2) + 'px'; s.style.setProperty('--x', (Math.random() * 160 - 80) + 'px'); s.style.setProperty('--y', (Math.random() * 160 - 80) + 'px'); s.style.setProperty('--r', (Math.random() * 540) + 'deg'); document.body.appendChild(s); setTimeout(() => s.remove(), 700); } } } }
function dcFloat(el, t, cls){ if (!el) return; const R = el.getBoundingClientRect(), f = document.createElement('b'); f.className = 'dc-float ' + (cls || ''); f.textContent = t; f.style.left = (R.left + R.width / 2) + 'px'; f.style.top = (R.top + R.height / 3) + 'px'; document.body.appendChild(f); setTimeout(() => f.remove(), 1200); }
function dcLpFx(p, n){ const bar = gRoot.querySelector(`[data-bar="${p}"]`); if (!bar) return; bar.classList.remove('hurt', 'healed'); void bar.offsetWidth; bar.classList.add(n < 0 ? 'hurt' : 'healed'); dcFloat(bar, (n > 0 ? '+' : '') + n, n < 0 ? 'dmg' : 'heal');
  if (n < 0) { const b = gRoot.querySelector('.dc'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } }
function dcBanner(t, cls, ms){ const b = document.createElement('div'); b.className = 'dc-ban ' + (cls || ''); b.innerHTML = `<b>${gEsc(t)}</b>`; document.body.appendChild(b); setTimeout(() => b.classList.add('bye'), ms || 900); setTimeout(() => b.remove(), (ms || 900) + 350); }
function dcFlyDraw(p){ const bar = gRoot.querySelector(`[data-bar="${p}"]`), to = p === S.me ? gRoot.querySelector('#dcH') : bar; if (!bar || !to) return; const a = bar.querySelector('.dc-cnt:nth-of-type(2)') || bar, R = a.getBoundingClientRect(), T = to.getBoundingClientRect();
  const f = document.createElement('i'); f.className = 'dc-fly'; f.innerHTML = dcBack(); f.style.left = R.left + 'px'; f.style.top = R.top + 'px'; f.style.setProperty('--dx', (T.left + T.width / 2 - R.left - 20) + 'px'); f.style.setProperty('--dy', (T.top + T.height / 2 - R.top - 28) + 'px'); document.body.appendChild(f); setTimeout(() => f.remove(), 450); }
function dcBigCard(id, kind, p){ return new Promise(res => { const b = document.createElement('div'); b.className = 'dc-bigc k-' + kind; const c = DC_CARDS[id];
  b.innerHTML = `<span class="dc-bigcc">${dcCard(id)}</span><b>${kind === 'trap' ? 'กับดัก!' : 'ใช้เวท!'}</b><small>${gEsc(dcName(p))} ใช้ ${gEsc(c.n)}</small>`; document.body.appendChild(b); dcSnd(kind);
  setTimeout(() => { b.classList.add('bye'); setTimeout(() => { b.remove(); res(); }, 280); }, kind === 'trap' ? 1150 : 1000); }); }
function dcBossCine(id, p){ return new Promise(res => { const c = DC_CARDS[id], b = document.createElement('div'); b.className = 'dc-boss el-' + c.el;
  b.innerHTML = `<i class="dc-bray"></i><i class="dc-bring"></i><span class="dc-bossc">${dcCard(id)}</span><b>อัญเชิญ ${gEsc(c.n)}!</b><small>ATK ${c.atk} ธาตุ${DC_EL[c.el].n}</small>`; document.body.appendChild(b); dcSnd('boss'); gVib([80, 40, 120]);
  setTimeout(() => { b.classList.add('bye'); setTimeout(() => { b.remove(); res(); }, 320); }, 1900); }); }
async function dcLunge(p, z, tz){ const a = dcZoneEl(p, 'mon', z), card = a && a.querySelector('.dc-zc'); const tgt = tz >= 0 ? dcZoneEl(1 - p, 'mon', tz) : gRoot.querySelector(`[data-bar="${1 - p}"]`); if (!card || !tgt) return;
  const A = card.getBoundingClientRect(), T = tgt.getBoundingClientRect(), el = card.dataset.el || 'fire';
  card.style.setProperty('--dx', (T.left + T.width / 2 - A.left - A.width / 2) * .78 + 'px'); card.style.setProperty('--dy', (T.top + T.height / 2 - A.top - A.height / 2) * .78 + 'px');
  card.classList.add('lunge'); dcSnd('atk'); await new Promise(r => setTimeout(r, 420));
  dcHitFx(el, T.left + T.width / 2, T.top + T.height / 2); dcSnd('hit');
  const tf = tgt.querySelector('.dc-fig'); if (tf) { tf.classList.remove('ouch'); void tf.offsetWidth; tf.classList.add('ouch'); dcOuchFx(tf); }
  await new Promise(r => setTimeout(r, 480)); card.classList.remove('lunge'); }
/* เอฟเฟกต์ท่าโจมตีตามธาตุ */
function dcHitFx(el, x, y){ const f = document.createElement('div'); f.className = 'dc-hfx el-' + el; f.style.left = x + 'px'; f.style.top = y + 'px';
  f.innerHTML = el === 'fire' ? '<i></i><i></i><i></i><i></i><i></i><i></i>' : el === 'water' ? '<i></i><i></i><i></i><b></b><b></b><b></b><b></b>' : el === 'wind' ? '<i></i><i></i><i></i>' : el === 'light' ? '<i></i><b></b>' : '<i></i><b></b><b></b>';
  document.body.appendChild(f); setTimeout(() => f.remove(), 900);
  const x2 = document.createElement('i'); x2.className = 'dc-boom'; x2.style.left = x + 'px'; x2.style.top = y + 'px'; document.body.appendChild(x2); setTimeout(() => x2.remove(), 600); }
/* ตัวละครที่ออกมายืนบนสนาม */
function dcFigArt(c){ const A = c.art; if (A.epic) return `<svg viewBox="0 0 84 66" class="dc-mfig dc-epicf">${dcEpicArt(A.epic, 'fig')}</svg>`;
  if (c.side === 't') return pcChibi(PC_MYCOL[A.col] || PC_MYCOL[0], {e:c.lv >= 7 ? 'happy' : 'open', m:c.lv >= 5 ? 'grin' : 'smile'}, {sz:100, fit:A.fit, cls:'dc-chf'});
  return `<svg viewBox="2 2 80 64" class="dc-mfig">${dcMonArt(A, c.el)}</svg>`; }
function dcFigure(m, p, isNew){ const c = DC_CARDS[m.id], E = DC_EL[c.el], atk = dcAtk(m);
  return `<span class="dc-zc dc-fig k-${c.art.epic || c.art.m || (c.art.hero ? 'hero' : 'train')} ${m.pos}${m.hit ? ' hit' : ''}${p === S.me ? ' mine' : ' foe'}${c.lv >= 7 ? ' boss' : ''}${c.r === 'LR' ? ' lr' : ''}" data-el="${c.el}" data-id="${m.id}" data-u="${m.u}-${p}" style="--ec:${E.c};--ed:${E.d}"><i class="dc-pad"></i><i class="dc-aura"></i>
    <span class="dc-fart">${dcFigArt(c)}</span>${m.pos === 'def' ? '<i class="dc-shield"></i>' : ''}${isNew ? `<span class="dc-sumcard">${dcCard(m.id)}</span>` : ''}
    <b class="dc-fst"><em class="a${m.pos === 'atk' ? ' on' : ''}${atk > c.atk ? ' up' : ''}">${atk}</em><em class="d${m.pos === 'def' ? ' on' : ''}">${c.def + (m.sb || 0)}</em></b><small class="dc-fnm">${m.sb ? `<i class="dc-fstar">${'★'.repeat(m.sb / 100)}</i>` : ''}${gEsc(c.n)}</small></span>`; }

async function dcFxAnim(e){ const z = dcZoneEl(e.p, 'mon', e.tz != null ? e.tz : 0), src = gRoot.querySelector(`[data-bar="${e.p}"]`);
  const c = DC_CARDS[e.id]; dcBanner(c.n + ' ใช้พลัง!', e.p === S.me ? 'me' : 'op', 800); await new Promise(r => setTimeout(r, 700)); }
/* เสียง */
function dcSnd(k){ if (!pcSndOk()) return; let ac; try { ac = sndCtx(); } catch(e) { return; } if (!ac) return; const t = ac.currentTime + .02;
  try { if (k === 'summon') { tone(ac, t, 300, 900, .25, 'triangle', .12); tone(ac, t + .15, 900, 1400, .2, 'sine', .08); }
    else if (k === 'boss') { tone(ac, t, 110, 55, 1.1, 'sawtooth', .07); tone(ac, t + .2, 220, 880, .9, 'triangle', .1); [523, 659, 784, 1047].forEach((f, i) => tone(ac, t + .9 + i * .1, f, 0, .5, 'triangle', .09)); }
    else if (k === 'atk') { crunch(ac, t, .12); tone(ac, t, 600, 200, .18, 'square', .05); }
    else if (k === 'hit') { crunch(ac, t, .2); tone(ac, t, 160, 60, .25, 'sine', .2); }
    else if (k === 'die') { crunch(ac, t, .16); crunch(ac, t + .08, .12); tone(ac, t, 400, 90, .4, 'triangle', .08); }
    else if (k === 'heal') [784, 988, 1319].forEach((f, i) => tone(ac, t + i * .08, f, 0, .3, 'sine', .09));
    else if (k === 'spell') { tone(ac, t, 520, 1560, .35, 'sine', .1); tone(ac, t + .1, 1040, 2080, .3, 'triangle', .05); }
    else if (k === 'trap') { tone(ac, t, 300, 300, .12, 'square', .06); tone(ac, t + .14, 450, 450, .12, 'square', .06); tone(ac, t + .28, 300, 600, .3, 'square', .06); }
    else if (k === 'set') tone(ac, t, 200, 140, .1, 'triangle', .12);
    else if (k === 'buff') tone(ac, t, 400, 1200, .3, 'triangle', .1);
    else if (k === 'trib') tone(ac, t, 700, 200, .35, 'sine', .08);
    else if (k === 'draw') tone(ac, t, 900, 1300, .06, 'sine', .06);
    else if (k === 'win') [523, 659, 784, 1047, 1319].forEach((f, i) => tone(ac, t + i * .1, f, 0, .45, 'triangle', .1));
    else if (k === 'lose') [392, 349, 311, 262].forEach((f, i) => tone(ac, t + i * .18, f, 0, .4, 'triangle', .09));
  } catch(e){} }

/* ---------- จบเกม ---------- */
function dcEndPop(){
  if (!S || S.k !== 'dc' || gRoot.querySelector('.dc-end')) return; const st = S.st, win = st.winner === S.me; let coin = 0, extra = '';
  if (S.dcCheer !== st.seq) { S.dcCheer = st.seq; if (dcCheer(win)) { setTimeout(dcEndPop, 1900); return; } }
  if (S.dcRewarded !== st.seq) { S.dcRewarded = st.seq;
    if (S.dcTower != null) { const r = dcTowerReward(win); coin = r.coin; extra = r.extra; }
    else if (S.dcStage != null) { const sd = dcStory(); if (win) { const first = sd.clear <= S.dcStage; coin = first ? 100 : 30; if (first) { sd.clear = S.dcStage + 1; dcPut('dutyDcStory', sd); const re = DC_STAGES[S.dcStage].re, col = dcCol(); col[re] = (col[re] || 0) + 1; dcPut('dutyDcCol', col); extra = `<div class="dc-endre"><small>ได้การ์ดรางวัล</small><span>${dcCard(re)}</span></div>`; } } }
    else if (S.mode === 'online') coin = win ? 80 : 20; else coin = win ? [30, 50, 80][st.lv] || 50 : 10;
    if (coin) dcAddCoin(coin); if (win && typeof pcRankAdd === 'function' && S.mode !== 'local') pcRankAdd(0); }
  dcSnd(win ? 'win' : 'lose'); if (win) setTimeout(pcConfetti, 200);
  const g = S.dcStage != null ? DC_STAGES[S.dcStage] : null, why = st.why === 'deck' ? (win ? 'คู่ต่อสู้การ์ดหมดกอง' : 'การ์ดในกองหมด') : '';
  const b = document.createElement('div'); b.className = 'gm-end dc-end';
  b.innerHTML = `<div class="gm-endc dc-endc ${win ? 'win' : 'lose'}"><b class="dc-endt">${win ? 'ชนะการดวล!' : 'แพ้แล้ว...'}</b>${why ? `<small>${why}</small>` : ''}
    ${g ? `<div class="dc-say"><span>${dcCard(g.av)}</span><p>${gEsc(win ? g.lose : 'ฮ่า ๆ ยังอ่อนนัก กลับไปฝึกมาใหม่!')}</p></div>` : ''}${extra}
    ${coin ? `<p class="dc-coin">${pcCoinSvg()} ได้ ${coin} เหรียญการ์ด</p>` : ''}${g && g.fin && win ? '<p class="dc-fin">ปกป้องสายสีชมพูได้สำเร็จ! เคลียร์เนื้อเรื่องครบทุกด่านแล้ว</p>' : ''}
    <div class="dc-shb"><button type="button" class="dc-btn main" data-again>${S.dcTower != null ? (win ? 'ขึ้นชั้นต่อไป' : 'ท้าชั้นนี้อีกครั้ง') : g && win && !g.fin ? 'ด่านต่อไป' : 'ดวลอีกครั้ง'}</button><button type="button" class="dc-btn" data-home>กลับหน้าเมนู</button></div></div>`;
  gRoot.appendChild(b);
  b.querySelector('[data-home]').onclick = () => { b.remove(); dcMenuBack(); };
  b.querySelector('[data-again]').onclick = () => { b.remove(); if (S.mode === 'online') { restartOnline(); return; } if (S.dcTower != null) { dcStartTower(dcTowerGet().fl); return; } if (g) { const nx = win && !g.fin ? S.dcStage + 1 : S.dcStage; dcStageIntro(nx); return; } dcBuildLv = S.level == null ? 1 : S.level; S.st = dcNew({mode:'bot', fresh:1}); S.dcD = null; S.dcSeen = -1; play(); };
}

/* ---------- ออนไลน์: ส่งเด็คก่อนเริ่ม ---------- */
async function dcDeckPhase(){
  const B = gRoot.querySelector('#dcB'), st = S.st, me = S.me; gRoot.querySelector('#dcH').innerHTML = '';
  const mine = st.decks && st.decks[me], both = st.decks && st.decks[0] && st.decks[1];
  B.innerHTML = `<div class="dc-wait"><span>${dcBack()}</span><b>${both ? 'กำลังสับการ์ด...' : mine ? 'ส่งเด็คแล้ว รอเพื่อนอีกคน' : 'กำลังส่งเด็คของคุณ...'}</b><small>ใช้เด็คที่จัดไว้ในหน้าเมนู</small></div>`;
  if (!mine && !S.dcDeckBusy && fb && S.ref) { S.dcDeckBusy = 1; const deck = dcMyDeck();
    try { const {X, db} = fb; await X.runTransaction(db, async tx => { const s = await tx.get(S.ref); if (!s.exists()) return; const d = s.data(), cur = JSON.parse(d.st); if (cur.phase !== 'deck') return; cur.decks[me] = deck; cur.stars = cur.stars || [{}, {}]; cur.stars[me] = dcStarsFor(deck); tx.update(S.ref, {st:JSON.stringify(cur), ver:d.ver + 1}); }); } catch(e) { console.warn(e); }
    setTimeout(() => { if (!S) return; S.dcDeckBusy = 0; dcDeckRetry(); }, 1500); }
  if (both && me === 0 && !S.dcStarting) { S.dcStarting = 1; const ns = DC.cp(st); DC.start(ns); pushState(ns); setTimeout(() => { if (!S) return; S.dcStarting = 0; dcDeckRetry(); }, 3000); }
}
/* ถ้ายังค้างอยู่หน้าส่งเด็ค ให้ลองใหม่เอง ไม่ต้องรอข้อมูลจากอีกเครื่อง */
function dcDeckRetry(){ if (S && S.k === 'dc' && S.mode === 'online' && S.st && S.st.phase === 'deck' && gRoot.querySelector('#dcB')) dcDeckPhase(); }

/* ---------- เมนูเสริม: เด็ค สะสม ซอง เนื้อเรื่อง ---------- */
function dcMenuHtml(){ const sd = dcStory(); return `<section class="gm-mode dc-pre"><h3>โหมดเนื้อเรื่อง</h3><p>ปีศาจบุกสายสีชมพู! ดวลล้มบอสไล่ไปตามสถานีจนถึงมีนบุรี ผ่านแล้ว ${Math.min(sd.clear, DC_STAGES.length)}/${DC_STAGES.length} ด่าน</p><button type="button" class="gm-btn main" data-dcstory>เข้าโหมดเนื้อเรื่อง</button>
  <h3>การ์ดของฉัน</h3><p class="dc-coinl">${pcCoinSvg()} ${dcCoin()} เหรียญการ์ด</p><div class="ms-prebtn"><button type="button" class="gm-btn" data-dcpack>เปิดซองการ์ด</button><button type="button" class="gm-btn" data-dcdeck>จัดเด็ค</button><button type="button" class="gm-btn" data-dcbook>สมุดสะสม</button></div></section>`; }
function dcMenuBind(body){ const q = s => body.querySelector(s); if (!q('.dc-pre')) return; q('[data-dcstory]').onclick = dcStoryMap; q('[data-dcpack]').onclick = dcPackShop; q('[data-dcdeck]').onclick = dcDeckBuilder; q('[data-dcbook]').onclick = dcBook; }
function dcPop(html, cls){ const b = document.createElement('div'); b.className = 'gm-end dc-pop ' + (cls || ''); b.innerHTML = `<div class="gm-endc">${html}</div>`; gRoot.appendChild(b); b.onclick = e => { if (e.target === b || e.target.closest('[data-x]')) b.remove(); }; return b; }
function dcStoryMap(){
  const sd = dcStory(); const b = dcPop(`<b class="dc-pt">เส้นทางพิทักษ์สายสีชมพู</b><div class="dc-map">${DC_STAGES.map((g, i) => { const lock = i > sd.clear, done = i < sd.clear; return `<button type="button" class="dc-node${lock ? ' lock' : ''}${done ? ' done' : ''}${i === sd.clear ? ' now' : ''}" data-st="${i}" ${lock ? 'disabled' : ''}><i></i><span class="dc-nav">${lock ? dcBack() : dcCard(g.av)}</span><span class="dc-ntx"><small>${g.st}</small><b>${lock ? '???' : gEsc(g.n)}</b><em>${done ? 'ผ่านแล้ว' : lock ? 'ยังล็อกอยู่' : ['ง่าย', 'ปานกลาง', 'ยาก'][g.lv]}</em></span></button>`; }).join('')}</div><button type="button" class="dc-btn" data-x>ปิด</button>`, 'dc-mapp');
  b.querySelectorAll('[data-st]').forEach(x => x.onclick = () => { b.remove(); dcStageIntro(+x.dataset.st); });
}
function dcStageIntro(i){
  const g = DC_STAGES[i]; if (!g) return; const b = dcPop(`<small class="dc-pst">${g.st}</small><span class="dc-introc">${dcCard(g.av)}</span><b class="dc-pt">${gEsc(g.n)}</b><div class="dc-say"><p>${gEsc(g.say)}</p></div><p class="dc-note">ชนะครั้งแรกได้ 100 เหรียญ และการ์ดรางวัล</p><div class="dc-shb"><button type="button" class="dc-btn main" data-go>เริ่มดวล!</button><button type="button" class="dc-btn" data-x>ไว้ก่อน</button></div>`, 'dc-intro');
  b.querySelector('[data-go]').onclick = () => { b.remove(); gSfx('tap'); dcStartStage(i); };
}
const DC_ODDS = [['LR', .015], ['UR', .05], ['SR', .14], ['R', .32], ['N', 1]];
function dcRoll(minR){ const r = Math.random(); let rar = DC_ODDS.find(([k, p]) => r < p)[0]; if (minR && rar === 'N') rar = 'R'; const L = DC_PACK().filter(id => DC_CARDS[id].r === rar); const id = L[Math.floor(Math.random() * L.length)]; return DC_CARDS[id].k === 'm' && Math.random() < .05 && DC_CARDS[id + '_a'] ? id + '_a' : id; }
function dcPackShop(){
  const b = dcPop(`<b class="dc-pt">เปิดซองการ์ด</b><div class="dc-pack">${dcPackSvg()}</div><p class="dc-coin">${pcCoinSvg()} มี ${dcCoin()} เหรียญ</p><p class="dc-note">ซองละ 100 เหรียญ ได้ 5 ใบ การันตีหายากขึ้นไป 1 ใบ<br>ได้เหรียญจากการดวลชนะและโหมดเนื้อเรื่อง</p><div class="dc-shb"><button type="button" class="dc-btn main" data-open ${dcCoin() < 100 ? 'disabled' : ''}>เปิดซอง 100 เหรียญ</button><button type="button" class="dc-btn" data-x>ปิด</button></div>`, 'dc-packp');
  b.querySelector('[data-open]').onclick = () => { if (dcCoin() < 100) { gToast('เหรียญยังไม่พอ ไปดวลหาเหรียญก่อนนะ'); return; } dcAddCoin(-100); b.remove(); dcOpenPack(); };
}
function dcPackSvg(){ return `<svg viewBox="0 0 120 170" class="dc-packs"><defs><linearGradient id="pk1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8FB8"/><stop offset=".5" stop-color="#8A5CD8"/><stop offset="1" stop-color="#2A1650"/></linearGradient></defs><path d="M6 10h108l-4 6l4 6v132l-4 6l4 6H6l4-6l-4-6V22l4-6z" fill="url(#pk1)" stroke="#FFD23F" stroke-width="3"/><circle cx="60" cy="80" r="34" fill="#fff" opacity=".15"/><path d="M60 50l8 20h21l-17 12l6 20l-18-12l-18 12l6-20l-17-12h21z" fill="#FFD23F"/><text x="60" y="140" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">ดวลการ์ด</text><rect class="dc-shine" x="-40" y="0" width="30" height="200" fill="#fff" opacity=".3" transform="rotate(20 60 85)"/></svg>`; }
function dcOpenPack(){
  const got = [dcRoll(true), dcRoll(), dcRoll(), dcRoll(), dcRoll()].sort((a, b) => 'NRSUL'.indexOf(DC_CARDS[a].r[0]) - 'NRSUL'.indexOf(DC_CARDS[b].r[0]));
  const col = dcCol(); got.forEach(id => col[id] = (col[id] || 0) + 1); dcPut('dutyDcCol', col);
  const b = dcPop(`<b class="dc-pt">แตะการ์ดเพื่อเปิด!</b><div class="dc-open">${dcPackSvg()}</div><div class="dc-got">${got.map((id, i) => `<button type="button" class="dc-gc r-${DC_CARDS[id].r}" style="--i:${i}" data-i="${i}"><span class="bk">${dcBack()}</span><span class="fr">${dcCard(id)}</span></button>`).join('')}</div><div class="dc-shb"><button type="button" class="dc-btn" data-all>เปิดทั้งหมด</button><button type="button" class="dc-btn main" data-x>เก็บเข้าสมุด</button></div>`, 'dc-openp');
  dcSnd('spell'); setTimeout(() => b.classList.add('torn'), 900);
  const flip = x => { if (x.classList.contains('flip')) { dcInspect(got[+x.dataset.i]); return; } if (got[+x.dataset.i].endsWith('_a')) setTimeout(() => dcBanner('ลายพิเศษ!!', 'lr', 1300), 300); x.classList.add('flip'); const r = x.className.match(/r-(\w+)/)[1]; dcSnd(r === 'UR' || r === 'LR' ? 'boss' : r === 'SR' ? 'win' : 'draw'); if (r === 'LR') { dcBanner('ตำนานสูงสุด!!', 'lr', 1400); pcConfetti(); } if (r === 'UR' || r === 'SR' || r === 'LR') dcFloat(x, r === 'LR' ? 'ตำนานสูงสุด!' : r === 'UR' ? 'ตำนาน!' : 'หายากมาก!', r === 'SR' ? 'sr' : 'ur'); };
  b.querySelectorAll('[data-i]').forEach(x => x.onclick = () => flip(x));
  b.querySelector('[data-all]').onclick = () => b.querySelectorAll('[data-i]').forEach((x, i) => setTimeout(() => flip(x), i * 220));
}
function dcBook(){
  const col = dcCol(), own = DC_IDS.filter(id => col[id]).length;
  dcPop(`<b class="dc-pt">สมุดสะสมการ์ด</b><p class="dc-note">สะสมแล้ว ${own}/${DC_IDS.length} แบบ ลายพิเศษ ${DC_ALTS.filter(id => col[id]).length} ใบ แตะการ์ดเพื่อดูแบบ 3 มิติ</p><div class="dc-book">${DC_IDS.concat(DC_ALTS.filter(id => col[id])).map(id => col[id] ? `<button type="button" data-id="${id}"><span>${dcCard(id)}</span><em>x${col[id]}${dcStarOf(id) ? ' <b class="dc-bst">' + '★'.repeat(dcStarOf(id)) + '</b>' : ''}</em></button>` : `<button type="button" class="no"><span>${dcBack()}</span><em>???</em></button>`).join('')}</div><button type="button" class="dc-btn" data-x>ปิด</button>`, 'dc-bookp')
    .querySelectorAll('[data-id]').forEach(x => x.onclick = () => dcInspect(x.dataset.id));
}
function dcDeckBuilder(){
  const col = dcCol(); let deck = dcMyDeck();
  const b = dcPop('', 'dc-deckp');
  const draw = () => { const cnt = {}; deck.forEach(id => cnt[id] = (cnt[id] || 0) + 1); const sorted = deck.slice().sort((a, c) => DC_IDS.indexOf(a) - DC_IDS.indexOf(c));
    const mons = deck.filter(id => DC_CARDS[id].k === 'm').length;
    b.querySelector('.gm-endc').innerHTML = `<b class="dc-pt">จัดเด็ค ${deck.length}/${DC_DECK} ใบ</b><p class="dc-note">มอนสเตอร์ ${mons} เวท ${deck.filter(id => DC_CARDS[id].k === 's').length} กับดัก ${deck.filter(id => DC_CARDS[id].k === 'r').length} ใส่ได้แบบละไม่เกิน 3 ใบ แนะนำมอนสเตอร์ 12 ใบขึ้นไป</p>
      <div class="dc-dk">${sorted.map((id, i) => `<button type="button" data-rm="${id}" title="เอาออก"><span>${dcCard(id)}</span></button>`).join('') || '<p class="dc-note">ยังไม่มีการ์ดในเด็ค</p>'}</div>
      <h4 class="dc-h4">การ์ดที่มี แตะเพื่อใส่เด็ค</h4><div class="dc-book">${DC_IDS.concat(DC_ALTS).filter(id => col[id]).map(id => { const left = Math.min(3, col[id]) - (cnt[id] || 0); return `<button type="button" data-add="${id}" class="${left <= 0 ? 'no' : ''}"><span>${dcCard(id)}</span><em>${cnt[id] || 0}/${Math.min(3, col[id])}</em></button>`; }).join('')}</div>
      <div class="dc-shb"><button type="button" class="dc-btn main" data-save ${deck.length === DC_DECK ? '' : 'disabled'}>บันทึกเด็ค</button><button type="button" class="dc-btn" data-reset>เด็คเริ่มต้น</button><button type="button" class="dc-btn" data-x>ปิด</button></div>`;
    b.querySelectorAll('[data-rm]').forEach(x => x.onclick = () => { const i = deck.indexOf(x.dataset.rm); if (i >= 0) deck.splice(i, 1); gSfx('tap'); draw(); });
    b.querySelectorAll('[data-add]').forEach(x => x.onclick = () => { const id = x.dataset.add, n = deck.filter(y => y === id).length; if (deck.length >= DC_DECK) { gToast('เด็คเต็ม 20 ใบแล้ว เอาใบอื่นออกก่อน'); return; } if (n >= Math.min(3, col[id])) { gToast('ใส่ใบนี้ครบแล้ว'); return; } deck.push(id); gSfx('pop'); draw(); });
    b.querySelector('[data-save]').onclick = () => { if (!dcDeckOk(deck, col)) { gToast('เด็คยังไม่ครบ 20 ใบ'); return; } dcPut('dutyDcDeck', deck); gToast('บันทึกเด็คแล้ว!'); b.remove(); };
    b.querySelector('[data-reset]').onclick = () => { deck = DC_STARTER.slice(); draw(); };
  };
  draw();
}

/* ฉากสนามประลอง (วาดครั้งเดียว ไม่วาดซ้ำตอนเล่น) */
function dcArenaHtml(){
  const stars = Array.from({length:40}, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;top:${(Math.random() * 100).toFixed(1)}%;--d:${(Math.random() * 3).toFixed(2)}s;--s:${(1 + Math.random() * 2).toFixed(1)}px"></i>`).join('');
  const motes = Array.from({length:22}, () => `<i style="left:${(Math.random() * 100).toFixed(1)}%;--d:${(Math.random() * 8).toFixed(2)}s;--t:${(6 + Math.random() * 6).toFixed(1)}s;--s:${(2 + Math.random() * 3).toFixed(1)}px"></i>`).join('');
  const hex = `<svg class="dc-hexg" viewBox="0 0 200 400" preserveAspectRatio="none"><defs><pattern id="dchx" width="20" height="34.6" patternUnits="userSpaceOnUse"><path d="M10 0L20 5.8V17.3L10 23.1L0 17.3V5.8Z M10 23.1V34.6" fill="none" stroke="#9FB6FF" stroke-width=".5"/></pattern></defs><rect width="200" height="400" fill="url(#dchx)"/></svg>`;
  const circ = `<svg class="dc-mcirc" viewBox="-60 -60 120 120"><g fill="none" stroke="#FFD9F0" stroke-width=".8"><circle r="56"/><circle r="50" stroke-dasharray="2 3"/><circle r="30"/><path d="M0-50L43.3 25H-43.3Z M0 50L-43.3-25H43.3Z"/>${Array.from({length:16}, (_, i) => { const a = i * Math.PI / 8; return `<path d="M${(Math.cos(a) * 30).toFixed(1)} ${(Math.sin(a) * 30).toFixed(1)}L${(Math.cos(a) * 50).toFixed(1)} ${(Math.sin(a) * 50).toFixed(1)}" opacity=".5"/>`; }).join('')}</g></svg>`;
  const pillar = side => `<div class="dc-pil ${side}"><i class="dc-flame"><b></b><b></b></i><span></span></div>`;
  return `<div class="dc-arena" aria-hidden="true"><div class="dc-sky">${stars}</div><div class="dc-floor">${hex}<i class="dc-half op"></i><i class="dc-half me"></i>${circ}<i class="dc-line"></i></div>${pillar('l')}${pillar('r')}<div class="dc-motes">${motes}</div><i class="dc-frame"></i></div>`;
}
/* ===== ดวลการ์ด: ตัวละครตำนานสูงสุด และฉากอลังการ ===== */
function dcEpicArt(k, mode){
  const u = 'ep' + (++dcU), g = (id, stops, x2, y2) => `<linearGradient id="${id}${u}" x1="0" y1="0" x2="${x2 == null ? 0 : x2}" y2="${y2 == null ? 1 : y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const rg = (id, stops) => `<radialGradient id="${id}${u}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
  const U = id => `url(#${id}${u})`;
  const spark = (x, y, r, d) => `<path class="dc-tw" style="animation-delay:${d}s" d="M${x} ${y - r}l${r * .28} ${r * .72} ${r * .72} ${r * .28} -${r * .72} ${r * .28} -${r * .28} ${r * .72} -${r * .28} -${r * .72} -${r * .72} -${r * .28} ${r * .72} -${r * .28}z" fill="#fff"/>`;
  if (k === 'pdragon') return `<defs>${g('b', [[0, '#FFE3EF'], [.5, '#F28AB8'], [1, '#A8326E']], .4, 1)}${g('w', [[0, '#ffffff', .95], [.5, '#F7A1C4', .75], [1, '#B48BF0', .55]], 1, 1)}${g('h', [[0, '#FFF3B0'], [1, '#D99A1E']])}${rg('gl', [[0, '#FFF6C8', .9], [1, '#FFF6C8', 0]])}${g('be', [[0, '#FFF6FA'], [1, '#FFC2DA']])}</defs>
    <circle cx="42" cy="30" r="32" fill="${U('gl')}" class="dc-pulse"/>
    <g class="dc-wl" style="transform-origin:35px 31px"><path d="M35 31C24 14 10 6 1 12L9 17L2 24L12 26L5 35L17 34L12 43L27 38Z" fill="${U('w')}" stroke="#fff" stroke-width=".8"/><path d="M35 31L9 17M33 33L12 26M31 35L17 34M29 37L12 43" stroke="#fff" stroke-width=".7" opacity=".8"/></g>
    <g class="dc-wr" style="transform-origin:49px 31px"><path d="M49 31C60 14 74 6 83 12L75 17L82 24L72 26L79 35L67 34L72 43L57 38Z" fill="${U('w')}" stroke="#fff" stroke-width=".8"/><path d="M49 31L75 17M51 33L72 26M53 35L67 34M55 37L72 43" stroke="#fff" stroke-width=".7" opacity=".8"/></g>
    <path class="dc-tail" style="transform-origin:50px 56px" d="M49 55C61 64 74 61 79 50C77 57 66 62 55 57C60 60 70 59 74 54" fill="${U('b')}" stroke="#A8326E" stroke-width=".8"/>
    <path d="M31 35C29 47 34 59 42 61C50 59 55 47 53 35C49 30 35 30 31 35Z" fill="${U('b')}" stroke="#A8326E" stroke-width=".9"/>
    <path d="M37 37C36 46 38 55 42 57C46 55 48 46 47 37Z" fill="${U('be')}"/><path d="M37.5 41h9M37 45h10M37.5 49h9M38.5 53h7" stroke="#F28AB8" stroke-width=".8"/>
    <path d="M38 52l-5 5l2 1l3-3M46 52l5 5l-2 1l-3-3" fill="#FFF3B0" stroke="#D99A1E" stroke-width=".6"/>
    <path d="M37 36C36 28 38 22 42 20C46 22 48 28 47 36Z" fill="${U('b')}"/>
    <path d="M31 12l-6-6l7 2l-2-7l6 5l1-6l3 6l3-6l1 6l6-5l-2 7l7-2l-6 6" fill="#fff" opacity=".95"/>
    <path d="M36 9C32 4 29 1 25 -1C30 0 35 2 39 6Z" fill="${U('h')}" stroke="#B87A00" stroke-width=".5"/><path d="M48 9C52 4 55 1 59 -1C54 0 49 2 45 6Z" fill="${U('h')}" stroke="#B87A00" stroke-width=".5"/>
    <path d="M34 13C34 8 38 5 42 5C46 5 50 8 50 13L48 19C46 24 44 26 42 26C40 26 38 24 36 19Z" fill="${U('b')}" stroke="#A8326E" stroke-width=".9"/>
    <path d="M38 19C38 23 40 26 42 26C44 26 46 23 46 19C44 20.5 40 20.5 38 19Z" fill="${U('be')}"/><path d="M39.5 22.6l1 1.8l.9-1.6M44.5 22.6l-1 1.8l-.9-1.6" fill="#fff"/>
    <path d="M34.5 10.5L40.5 12.5M49.5 10.5L43.5 12.5" stroke="#7A1F48" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M33 15l-4 2l4 1M51 15l4 2l-4 1" fill="#FFF3B0" stroke="#D99A1E" stroke-width=".5"/>
    <g class="dc-eye"><path d="M35.8 13.6Q38 12 40.4 14Q38.2 16.2 35.8 13.6Z" fill="#7EE8FF"/><path d="M48.2 13.6Q46 12 43.6 14Q45.8 16.2 48.2 13.6Z" fill="#7EE8FF"/><circle cx="38.2" cy="14" r="4.2" fill="#7EE8FF" opacity=".22"/><circle cx="45.8" cy="14" r="4.2" fill="#7EE8FF" opacity=".22"/><ellipse cx="38.3" cy="14" rx=".7" ry="1.3" fill="#123"/><ellipse cx="45.7" cy="14" rx=".7" ry="1.3" fill="#123"/></g>
    <path d="M42 38l3 4l-3 4l-3-4z" fill="#7EE8FF" stroke="#fff" stroke-width=".7" class="dc-pulse"/>
    ${spark(10, 50, 3, 0)}${spark(74, 6, 2.6, .5)}${spark(70, 44, 2.2, 1)}${spark(14, 8, 2.2, 1.4)}`;
  if (k === 'emperor') return `<defs>${g('w', [[0, '#FFFBE0', .95], [.6, '#FFD23F', .6], [1, '#FFB547', 0]], 1, 0)}${g('c', [[0, '#E5484D'], [1, '#6A0E1C']])}${g('s', [[0, '#ffffff'], [.5, '#CDEBFF'], [1, '#8CA6C8']], 1, 0)}${rg('gl', [[0, '#FFF3B0', .95], [1, '#FFF3B0', 0]])}${g('au', [[0, '#FFE88A'], [1, '#C98A14']])}</defs>
    <circle cx="42" cy="28" r="34" fill="${U('gl')}" class="dc-pulse"/>
    <g opacity=".55" stroke="#FFF3B0" stroke-width="2" stroke-linecap="round" class="dc-rays" style="transform-origin:42px 26px">${Array.from({length:12}, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(42 + Math.cos(a) * 26).toFixed(1)} ${(26 + Math.sin(a) * 26).toFixed(1)}L${(42 + Math.cos(a) * 33).toFixed(1)} ${(26 + Math.sin(a) * 33).toFixed(1)}"/>`; }).join('')}</g>
    <g class="dc-wl" style="transform-origin:30px 34px">${[0, 1, 2, 3].map(i => `<path d="M30 34C${20 - i * 4} ${30 - i * 6} ${10 - i * 2} ${26 - i * 6} ${2 + i} ${24 - i * 6}C${10 - i} ${30 - i * 4} ${18 - i * 2} ${34 - i * 3} 30 ${38 - i}Z" fill="${U('w')}"/>`).join('')}</g>
    <g class="dc-wr" style="transform-origin:54px 34px">${[0, 1, 2, 3].map(i => `<path d="M54 34C${64 + i * 4} ${30 - i * 6} ${74 + i * 2} ${26 - i * 6} ${82 - i} ${24 - i * 6}C${74 + i} ${30 - i * 4} ${66 + i * 2} ${34 - i * 3} 54 ${38 - i}Z" fill="${U('w')}"/>`).join('')}</g>
    <path class="dc-cape" style="transform-origin:42px 30px" d="M25 30C21 44 19 56 15 66L69 66C65 56 63 44 59 30Z" fill="${U('c')}"/><path d="M25 30C21 44 19 56 15 66" stroke="#FFD23F" stroke-width="1.4" fill="none"/><path d="M59 30C63 44 65 56 69 66" stroke="#FFD23F" stroke-width="1.4" fill="none"/>
    <svg x="20" y="9" width="44" height="50" viewBox="-34 -38 68 78" overflow="visible">${pcChibi({bg:'#FFD66E', dk:'#9A6400', lt:'#FFF6CC'}, {e:'open', m:'grin'}, {sz:44, fit:'crown', cls:'dc-chf'}).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>
    <ellipse cx="23" cy="38" rx="6.5" ry="4.6" fill="${U('au')}" stroke="#9A6400" stroke-width=".9"/><ellipse cx="61" cy="38" rx="6.5" ry="4.6" fill="${U('au')}" stroke="#9A6400" stroke-width=".9"/><circle cx="23" cy="38" r="1.6" fill="#E5484D"/><circle cx="61" cy="38" r="1.6" fill="#E5484D"/>
    <g class="dc-sword"><path d="M73 4L76 8V44H70V8Z" fill="${U('s')}" stroke="#fff" stroke-width=".7"/><path d="M73 6V42" stroke="#fff" stroke-width=".8" opacity=".9"/><path d="M65 44H81L79 47H67Z" fill="${U('au')}" stroke="#9A6400" stroke-width=".7"/><rect x="71.6" y="47" width="2.8" height="8" fill="#7A1F48"/><circle cx="73" cy="56" r="2.2" fill="${U('au')}"/><path d="M73 4L76 8V44H70V8Z" fill="#fff" opacity=".25" class="dc-glint2"/></g>
    ${spark(8, 50, 3, .2)}${spark(14, 14, 2.4, .9)}${spark(78, 60, 2.4, 1.3)}`;
  if (k === 'phoenix') return `<defs>${g('f', [[0, '#FFF6C8'], [.3, '#FFC23D'], [.7, '#FF5A1F'], [1, '#A8160A']], 0, 1)}${g('fw', [[0, '#FFF3B0'], [.35, '#FFB547'], [.75, '#FF4A1F'], [1, '#A8160A', .8]], 1, 1)}${rg('gl', [[0, '#FFD38A', .95], [1, '#FF6B3D', 0]])}${g('bd', [[0, '#FFE7A0'], [1, '#F27A1E']])}</defs>
    <circle cx="42" cy="30" r="33" fill="${U('gl')}" class="dc-pulse"/>
    <g class="dc-wl" style="transform-origin:38px 32px"><path class="dc-flk" d="M38 32C30 20 16 10 1 10C9 15 10 18 5 21C14 21 16 23 9 28C19 27 21 30 13 36C23 33 26 36 20 43C29 38 34 38 38 40Z" fill="${U('fw')}"/><path d="M36 33C28 24 18 17 8 15M35 35C26 29 18 26 11 26M34 37C27 34 21 34 16 35" stroke="#FFF3B0" stroke-width=".8" fill="none" opacity=".8"/></g>
    <g class="dc-wr" style="transform-origin:46px 32px"><path class="dc-flk" style="animation-delay:-.3s" d="M46 32C54 20 68 10 83 10C75 15 74 18 79 21C70 21 68 23 75 28C65 27 63 30 71 36C61 33 58 36 64 43C55 38 50 38 46 40Z" fill="${U('fw')}"/><path d="M48 33C56 24 66 17 76 15M49 35C58 29 66 26 73 26M50 37C57 34 63 34 68 35" stroke="#FFF3B0" stroke-width=".8" fill="none" opacity=".8"/></g>
    <g class="dc-flk" style="transform-origin:42px 44px"><path d="M40 44C36 52 30 58 24 66C32 62 36 58 40 52C39 58 38 62 40 66C42 60 43 56 42 50C44 56 46 60 52 66C50 58 46 52 44 44Z" fill="${U('f')}"/></g>
    <ellipse cx="42" cy="37" rx="6.5" ry="9" fill="${U('bd')}" stroke="#C9541A" stroke-width=".7"/>
    <path d="M38 13C37 8 39 4 41 2C40 6 42 7 42 9C43 6 45 4 47 3C45 7 46 10 45 13Z" fill="${U('f')}" class="dc-flk" style="transform-origin:42px 13px"/>
    <circle cx="42" cy="21" r="6.5" fill="${U('bd')}" stroke="#C9541A" stroke-width=".7"/><path d="M40.4 23.5L42 27.5L43.6 23.5Z" fill="#FFD23F" stroke="#B87A00" stroke-width=".5"/>
    <g class="dc-eye"><path d="M37.6 19.4L40.6 20.6L37.8 21.4Z" fill="#fff"/><path d="M46.4 19.4L43.4 20.6L46.2 21.4Z" fill="#fff"/><circle cx="38.8" cy="20.5" r=".8" fill="#A8160A"/><circle cx="45.2" cy="20.5" r=".8" fill="#A8160A"/></g>
    <g class="dc-emb">${[[12, 50], [70, 54], [20, 30], [64, 28], [50, 60], [30, 58]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1 + (i % 2)}" fill="#FFD23F" style="animation-delay:${i * .3}s"/>`).join('')}</g>`;
  if (k === 'demon') return `<defs>${g('cp', [[0, '#4A3290'], [.6, '#22104A'], [1, '#0A0418']], 0, 1)}${g('ln', [[0, '#C0284A'], [1, '#4A0818']])}${g('hn', [[0, '#F2E6D2'], [1, '#8C7A66']], 1, 1)}${rg('gl', [[0, '#B48BF0', .8], [1, '#4E2C94', 0]])}${g('ar', [[0, '#5B4A8A'], [1, '#1A0F33']])}${g('cr', [[0, '#FFE36E'], [1, '#B8860B']])}</defs>
    <circle cx="42" cy="30" r="34" fill="${U('gl')}" class="dc-pulse"/>
    <g class="dc-flk" style="transform-origin:42px 60px" opacity=".7"><path d="M14 64C10 50 18 44 16 34C22 40 22 46 26 46C24 38 28 30 26 22C34 30 34 40 36 44M70 64C74 50 66 44 68 34C62 40 62 46 58 46C60 38 56 30 58 22C50 30 50 40 48 44" fill="#8A5CD8" opacity=".55"/></g>
    <path class="dc-cape" style="transform-origin:42px 26px" d="M42 24C24 20 8 24 0 42C8 38 12 40 10 48C18 42 22 44 22 52L62 52C62 44 66 42 74 48C72 40 76 38 84 42C76 24 60 20 42 24Z" fill="${U('cp')}" stroke="#7A5CC8" stroke-width=".8"/>
    <path d="M22 52L22 66L62 66L62 52Z" fill="${U('cp')}"/><path d="M42 26C30 26 24 32 22 52H62C60 32 54 26 42 26Z" fill="${U('ln')}" opacity=".85"/>
    <path d="M30 34C30 46 34 60 42 62C50 60 54 46 54 34C50 30 34 30 30 34Z" fill="${U('ar')}" stroke="#8A5CD8" stroke-width=".9"/><path d="M42 34V60M34 42H50M35 50H49" stroke="#8A5CD8" stroke-width=".8" opacity=".7"/><path d="M42 38l3 4l-3 4l-3-4z" fill="#E5484D" class="dc-pulse"/>
    <path d="M24 30L17 24L22 34ZM20 34L12 32L20 38Z" fill="${U('hn')}"/><path d="M60 30L67 24L62 34ZM64 34L72 32L64 38Z" fill="${U('hn')}"/>
    <ellipse cx="25" cy="35" rx="7" ry="5" fill="${U('ar')}" stroke="#8A5CD8" stroke-width=".8"/><ellipse cx="59" cy="35" rx="7" ry="5" fill="${U('ar')}" stroke="#8A5CD8" stroke-width=".8"/>
    <path d="M36 14C30 11 24 7 22 1C27 5 31 6 36 8C33 5 32 3 32 1C35 4 37 7 38 10Z" fill="${U('hn')}" stroke="#5A4A3A" stroke-width=".6"/><path d="M48 14C54 11 60 7 62 1C57 5 53 6 48 8C51 5 52 3 52 1C49 4 47 7 46 10Z" fill="${U('hn')}" stroke="#5A4A3A" stroke-width=".6"/>
    <path d="M34 18C34 11 38 8 42 8C46 8 50 11 50 18C50 25 46 30 42 30C38 30 34 25 34 18Z" fill="#160A2A" stroke="#8A5CD8" stroke-width=".9"/>
    <path d="M35 12L37 7L39 11L42 5L45 11L47 7L49 12Z" fill="${U('cr')}" stroke="#7A5A00" stroke-width=".5"/><circle cx="42" cy="10" r="1.1" fill="#E5484D"/>
    <g class="dc-eye"><path d="M36.4 17.4L40.8 19.2L36.8 20.2Z" fill="#FF3B4A"/><path d="M47.6 17.4L43.2 19.2L47.2 20.2Z" fill="#FF3B4A"/><circle cx="38.4" cy="19" r="4" fill="#FF3B4A" opacity=".25"/><circle cx="45.6" cy="19" r="4" fill="#FF3B4A" opacity=".25"/></g>
    <path d="M38.6 25L40 27L41.4 25L42.8 27L44.2 25L45.4 26" stroke="#F2E6D2" stroke-width=".9" fill="none"/>
    <g class="dc-orb">${[[10, 16, 3.4], [74, 14, 3], [78, 54, 2.6]].map(([x, y, r], i) => `<g style="animation-delay:${i * .6}s"><circle cx="${x}" cy="${y}" r="${r * 2}" fill="#B48BF0" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#B48BF0"/><circle cx="${x - r * .3}" cy="${y - r * .3}" r="${r * .35}" fill="#fff" opacity=".7"/></g>`).join('')}</g>`;
  return '';
}

/* ---------- ฉากอัญเชิญบอส (เวอร์ชันอลังการ) ---------- */
function dcBossCine(id, p){ return new Promise(res => {
  const c = DC_CARDS[id], lr = c.r === 'LR', E = DC_EL[c.el], b = document.createElement('div'); b.className = 'dc-boss el-' + c.el + (lr ? ' lr' : '');
  const circle = `<svg class="dc-mc" viewBox="-60 -60 120 120"><g fill="none" stroke="${E.c}" stroke-width="1.4"><circle r="56" class="dr"/><circle r="48" class="dr" style="animation-delay:.15s"/><circle r="22" class="dr" style="animation-delay:.3s"/>
    <path class="dr" style="animation-delay:.35s" d="M0-48L41.6 24H-41.6Z M0 48L-41.6-24H41.6Z"/>${Array.from({length:24}, (_, i) => { const a = i * Math.PI / 12; return `<path class="dr" style="animation-delay:${.4 + i * .01}s" d="M${(Math.cos(a) * 50).toFixed(1)} ${(Math.sin(a) * 50).toFixed(1)}L${(Math.cos(a) * 54).toFixed(1)} ${(Math.sin(a) * 54).toFixed(1)}"/>`; }).join('')}</g></svg>`;
  const bolt = cls => `<svg class="dc-bolt ${cls}" viewBox="0 0 40 200"><path d="M24 0L8 80H20L4 200L36 70H22L34 0Z" fill="#fff"/><path d="M24 0L8 80H20L4 200L36 70H22L34 0Z" fill="${E.c}" opacity=".5" transform="translate(2 0)"/></svg>`;
  b.innerHTML = `<i class="dc-bdark"></i><i class="dc-bray"></i>${circle}${lr ? bolt('b1') + bolt('b2') : ''}<i class="dc-bring"></i><i class="dc-bring r2"></i>
    <span class="dc-bossc">${dcCard(id)}</span><span class="dc-bossf">${c.art.epic ? `<svg viewBox="0 0 84 66">${dcEpicArt(c.art.epic, 'fig')}</svg>` : dcFigArt(c)}</span>
    <div class="dc-btxt">${lr ? '<em class="dc-brar">ตำนานสูงสุด</em>' : '<em class="dc-brar ur">ตำนาน</em>'}<b>อัญเชิญ ${gEsc(c.n)}!</b><small>ATK <span class="dc-cnt-up">0</span>   ธาตุ${E.n}</small></div>
    <div class="dc-bpt">${Array.from({length:lr ? 26 : 16}, () => `<i style="--x:${(Math.random() * 100).toFixed(0)}vw;--d:${(Math.random() * 1.5).toFixed(2)}s;--s:${(2 + Math.random() * 4).toFixed(1)}px"></i>`).join('')}</div>`;
  document.body.appendChild(b); dcSnd('boss'); gVib(lr ? [80, 40, 80, 40, 160] : [80, 40, 120]);
  const sp = b.querySelector('.dc-cnt-up'), t0 = Date.now() + (lr ? 1500 : 1100);
  const iv = setInterval(() => { const k = Math.min(1, Math.max(0, (Date.now() - t0) / 700)); sp.textContent = Math.round(c.atk * k); if (k >= 1) clearInterval(iv); }, 40);
  if (lr) setTimeout(() => { dcSnd('hit'); const dd = gRoot && gRoot.querySelector('.dc'); if (dd) { dd.classList.remove('shake'); void dd.offsetWidth; dd.classList.add('shake'); } }, 600);
  setTimeout(() => { b.classList.add('bye'); setTimeout(() => { b.remove(); clearInterval(iv); res(); }, 350); }, lr ? 3900 : 2900);
}); }

/* ---------- ฉาก VS ตอนเริ่มดวล ---------- */
function dcVsIntro(){
  if (!S || document.querySelector('.dc-vs')) return; const me = S.me, op = 1 - me, b = document.createElement('div'); b.className = 'dc-vs';
  const opAv = S.dcStage != null ? `<span class="dc-vsc">${dcCard(DC_STAGES[S.dcStage].av)}</span>` : pcChibi(PC_MYCOL[4], {e:'wink', m:'grin'}, {sz:110});
  b.innerHTML = `<div class="dc-vsl"><span class="dc-vsa">${pcChibi(PC_MYCOL[pcMe().col] || PC_MYCOL[3], {e:'open', m:'grin'}, {sz:110, fit:pcMe().fit})}</span><b>${gEsc(S.names[me] || 'คุณ')}</b></div>
    <div class="dc-vsr"><span class="dc-vsa">${opAv}</span><b>${gEsc(S.names[op] || 'คู่ต่อสู้')}</b></div><i class="dc-vsflash"></i><b class="dc-vsx">VS</b><b class="dc-vsgo">ดวล!</b>`;
  document.body.appendChild(b); dcSnd('summon'); setTimeout(() => dcSnd('hit'), 650); setTimeout(() => dcSnd('win'), 1350);
  setTimeout(() => { b.classList.add('bye'); setTimeout(() => b.remove(), 400); }, 2200);
}
/* ตีแรง */
function dcCrit(n){ const f = document.createElement('div'); f.className = 'dc-crit'; f.innerHTML = `<i></i><b>โจมตีรุนแรง!</b><em>-${n}</em>`; document.body.appendChild(f); gVib([120, 40, 120]); setTimeout(() => f.remove(), 1300); }
/* พลังพิเศษตอนลงสนาม */
async function dcFxAnim(e){ const c = DC_CARDS[e.id], q = 1 - e.p, wait = ms => new Promise(r => setTimeout(r, ms));
  dcBanner(c.n + ' ใช้พลัง!', e.p === S.me ? 'me' : 'op', 800); await wait(500);
  if (e.f === 'purge') { const w = document.createElement('div'); w.className = 'dc-purge'; document.body.appendChild(w); dcSnd('spell'); setTimeout(() => w.remove(), 1000); await wait(700); }
  else if (e.f === 'doom' || e.f === 'kill_low') { const z = dcZoneEl(q, 'mon', e.tz); if (z) { const R = z.getBoundingClientRect(); dcHitFx(e.f === 'doom' ? 'dark' : 'light', R.left + R.width / 2, R.top + R.height / 2); } dcSnd('hit'); await wait(600); }
  else if (/burn/.test(e.f)) { const bar = gRoot.querySelector(`[data-bar="${q}"]`); if (bar) { const R = bar.getBoundingClientRect(); dcHitFx('fire', R.left + R.width / 2, R.top + R.height / 2); } await wait(400); }
  else await wait(300); }
/* ===== ดวลการ์ด: ท่าต่อสู้แบบเป็นธรรมชาติ ===== */
const DC_ULT = {fire:'ลมหายใจนรก', water:'คลื่นยักษ์ถล่ม', wind:'พายุคลั่ง', light:'ลำแสงพิทักษ์', dark:'สายฟ้าทมิฬ'};
const dcW = ms => new Promise(r => setTimeout(r, ms));
const dcAn = (el, kf, o) => el && el.animate ? el.animate(kf, Object.assign({fill:'forwards'}, o)).finished.catch(() => {}) : dcW(o.duration || 0);
function dcCenter(el){ const R = el.getBoundingClientRect(); return {x:R.left + R.width / 2, y:R.top + R.height / 2, R}; }
function dcShakeDir(ux, uy, k){ const b = gRoot && gRoot.querySelector('.dc-stage'); if (!b || !b.animate) return; k = k || 1;
  b.animate([{transform:'none'}, {transform:`translate(${ux * 9 * k}px,${uy * 9 * k}px)`}, {transform:`translate(${-ux * 5 * k}px,${-uy * 5 * k}px)`}, {transform:`translate(${ux * 2 * k}px,${uy * 2 * k}px)`}, {transform:'none'}], {duration:380 + 120 * k, easing:'ease-out'}); }
function dcSparks(x, y, col, n){ for (let i = 0; i < (n || 12); i++) { const s = document.createElement('i'), a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 60; s.className = 'dc-spk'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.background = col || '#FFE36E';
  document.body.appendChild(s); s.animate([{transform:'translate(-50%,-50%) scale(1)', opacity:1}, {transform:`translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) scale(.2)`, opacity:0}], {duration:420 + Math.random() * 260, easing:'cubic-bezier(.2,.8,.4,1)'}).finished.then(() => s.remove()); } }
function dcGhosts(fart, x0, y0, dx, dy, col){ const R = fart.getBoundingClientRect(); for (let i = 1; i <= 3; i++) { const g = document.createElement('div'); g.className = 'dc-ghost'; g.innerHTML = fart.innerHTML; g.style.cssText = `left:${R.left + dx * i * .22}px;top:${R.top + dy * i * .22}px;width:${R.width}px;--gc:${col}`;
  document.body.appendChild(g); g.animate([{opacity:.55 - i * .1}, {opacity:0}], {duration:380, delay:i * 40}).finished.then(() => g.remove()); } }
function dcSpeedLines(x, y, ang){ const w = document.createElement('div'); w.className = 'dc-speed'; w.style.left = x + 'px'; w.style.top = y + 'px'; w.style.transform = `translate(-50%,-50%) rotate(${ang}rad)`; w.innerHTML = '<i></i><i></i><i></i><i></i><i></i>'; document.body.appendChild(w); setTimeout(() => w.remove(), 450); }
function dcFlashScreen(col, ms){ const f = document.createElement('div'); f.className = 'dc-flashs'; f.style.background = col || '#fff'; document.body.appendChild(f); f.animate([{opacity:.75}, {opacity:0}], {duration:ms || 260}).finished.then(() => f.remove()); }
/* ตัวที่โดนตีกระเด็น */
function dcReact(fart, ux, uy, hard, guard){ if (!fart) return;
  if (guard) { const c = dcCenter(fart); const sh = document.createElement('i'); sh.className = 'dc-guard'; sh.style.left = c.x + 'px'; sh.style.top = c.y + 'px'; document.body.appendChild(sh); setTimeout(() => sh.remove(), 550); dcSparks(c.x, c.y, '#9ED8FF', 10); }
  const k = guard ? .45 : hard ? 1.6 : 1;
  return dcAn(fart, [{transform:'none', filter:'brightness(1)'}, {transform:`translate(${ux * 18 * k}px,${uy * 18 * k}px) rotate(${ux * 16 * k}deg) scale(.92,1.06)`, filter:'brightness(3.5) saturate(0)', offset:.15}, {transform:`translate(${ux * 10 * k}px,${uy * 10 * k}px) rotate(${ux * 8 * k}deg)`, filter:'brightness(1.4) sepia(.5) hue-rotate(-30deg)', offset:.45}, {transform:`translate(${-ux * 3}px,${-uy * 3}px)`, filter:'brightness(1)', offset:.75}, {transform:'none', filter:'brightness(1)'}], {duration:hard ? 620 : 520, easing:'ease-out', fill:'none'}); }
/* ลูกพลังตามธาตุ */
async function dcProjectile(el, a, b, big){ const p = document.createElement('div'); p.className = 'dc-proj el-' + el + (big ? ' big' : ''); p.innerHTML = '<i></i><b></b>'; document.body.appendChild(p);
  const dx = b.x - a.x, dy = b.y - a.y, ang = Math.atan2(dy, dx), arc = el === 'water' || el === 'dark' ? -40 : el === 'wind' ? 0 : -18;
  const trail = setInterval(() => { const r = p.getBoundingClientRect(), t = document.createElement('i'); t.className = 'dc-ptrail el-' + el; t.style.left = (r.left + r.width / 2) + 'px'; t.style.top = (r.top + r.height / 2) + 'px'; document.body.appendChild(t); setTimeout(() => t.remove(), 420); }, 30);
  await dcAn(p, [{transform:`translate(${a.x}px,${a.y}px) translate(-50%,-50%) rotate(${ang}rad) scale(.4)`}, {transform:`translate(${a.x + dx * .5}px,${a.y + dy * .5 + arc}px) translate(-50%,-50%) rotate(${ang}rad) scale(1.15)`, offset:.5}, {transform:`translate(${b.x}px,${b.y}px) translate(-50%,-50%) rotate(${ang}rad) scale(1.3)`}], {duration:big ? 520 : 420, easing:'cubic-bezier(.45,0,.75,.6)'});
  clearInterval(trail); p.remove(); }
/* ลำแสงท่าไม้ตาย */
async function dcBeam(el, a, b){ const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy), bm = document.createElement('div'); bm.className = 'dc-beam el-' + el;
  bm.style.cssText = `left:${a.x}px;top:${a.y}px;width:${len}px;transform:translateY(-50%) rotate(${Math.atan2(dy, dx)}rad)`; bm.innerHTML = '<i></i><b></b>'; document.body.appendChild(bm);
  await dcAn(bm, [{clipPath:'inset(0 100% 0 0)'}, {clipPath:'inset(0 0 0 0)'}], {duration:260, easing:'ease-in'}); await dcW(320);
  bm.animate([{opacity:1}, {opacity:0, transform:`translateY(-50%) rotate(${Math.atan2(dy, dx)}rad) scaleY(2.2)`}], {duration:300, fill:'forwards'}).finished.then(() => bm.remove()); }
function dcCharge(c, col){ const w = document.createElement('div'); w.className = 'dc-charge'; w.style.left = c.x + 'px'; w.style.top = c.y + 'px'; w.style.setProperty('--cc', col); w.innerHTML = Array.from({length:12}, (_, i) => `<i style="--a:${i * 30}deg;--d:${(i % 4) * .06}s"></i>`).join(''); document.body.appendChild(w); setTimeout(() => w.remove(), 700); }
/* ท่าโจมตีหลัก */
async function dcLunge(p, z, tz, out, id, ko){
  const az = dcZoneEl(p, 'mon', z), fig = az && az.querySelector('.dc-fig'), fart = fig && fig.querySelector('.dc-fart');
  const tgtEl = tz >= 0 ? dcZoneEl(1 - p, 'mon', tz) : gRoot.querySelector(`[data-bar="${1 - p}"]`); if (!fart || !tgtEl) return;
  const c = DC_CARDS[id || (S.dcD.mon[p][z] || {}).id] || {el:fig.dataset.el, side:'m', lv:4}, el = c.el || fig.dataset.el || 'fire', E = DC_EL[el];
  const tfig = tz >= 0 ? tgtEl.querySelector('.dc-fig') : null, tfart = tfig && tfig.querySelector('.dc-fart');
  const A = dcCenter(fart), T = dcCenter(tfart || tgtEl), dx = T.x - A.x, dy = T.y - A.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  const ult = c.lv >= 7, ranged = !ult && c.side === 'm' && c.lv >= 2 && !['knight', 'golem', 'wolf', 'crab'].includes((c.art || {}).m);
  if (out !== 'trap') await dcCutIn(c.id || id, p, ko ? 'ท่าปิดฉาก!' : (dcName(p) === 'คุณ' ? 'สั่งโจมตี!' : dcName(p) + ' สั่งโจมตี!'), dcSkillName(id), ko);
  const tmo = ko ? 1.7 : 1; if (ko) { gRoot.querySelector('.dc').classList.add('slowmo'); }
  az.style.zIndex = 40; az.style.position = 'relative'; const guard = tfig && tfig.classList.contains('def') && (out === 'block' || out === 'bounce' || out === 'win');
  const hitTarget = async (hard) => { dcHitFx(el, T.x, T.y); dcSparks(T.x, T.y, E.c, hard ? 22 : 14); dcShakeDir(ux, uy, hard ? 1.8 : 1); dcSnd('hit'); gVib(hard ? [60, 30, 90] : 30);
    if (out === 'lose') { dcReact(fart, -ux, -uy, true); if (tfart) dcReact(tfart, ux, uy, false, false); }
    else if (out === 'tie') { dcReact(fart, -ux, -uy, true); if (tfart) dcReact(tfart, ux, uy, true); }
    else if (tfart) dcReact(tfart, ux, uy, hard, guard); else { const bar = tgtEl; bar.animate && bar.animate([{transform:'none'}, {transform:`translate(${ux * 10}px,${uy * 10}px)`}, {transform:'none'}], {duration:360}); } };
  try {
    if (ult) {
      dcBanner('ท่าไม้ตาย! ' + (DC_ULT[el] || ''), p === S.me ? 'me' : 'op', 900); const dim = document.createElement('div'); dim.className = 'dc-dim'; document.body.appendChild(dim);
      dcCharge(A, E.c); dcSnd('boss'); await dcAn(fart, [{transform:'none'}, {transform:`translate(${-ux * 10}px,${-uy * 10}px) scale(1.25)`, filter:`drop-shadow(0 0 18px ${E.c}) brightness(1.5)`}], {duration:650, easing:'ease-in'});
      dcFlashScreen(E.l, 200); await dcBeam(el, A, T); await hitTarget(true); dcFlashScreen('#fff', 320);
      await dcAn(fart, [{transform:`translate(${-ux * 10}px,${-uy * 10}px) scale(1.25)`}, {transform:'none'}], {duration:360, easing:'ease-out', fill:'none'}); dim.remove(); await dcW(300);
    } else if (ranged) {
      await dcAn(fart, [{transform:'none'}, {transform:`translate(${-ux * 8}px,${-uy * 8}px) scale(1.12) rotate(${-ux * 6}deg)`, filter:`drop-shadow(0 0 10px ${E.c})`}], {duration:280, easing:'ease-out'});
      dcSnd('atk'); fart.animate([{transform:`translate(${-ux * 8}px,${-uy * 8}px) scale(1.12)`}, {transform:`translate(${ux * 10}px,${uy * 10}px) scale(.95,1.05)`}, {transform:'none'}], {duration:360, easing:'ease-out', fill:'forwards'});
      await dcProjectile(el, A, T, c.lv >= 5); await hitTarget(c.lv >= 5); await dcW(420);
    } else {
      /* พุ่งชน */
      await dcAn(fart, [{transform:'none'}, {transform:`translate(${-ux * 10}px,${-uy * 10 + 4}px) scale(1.14,.84) rotate(${-ux * 8}deg)`}], {duration:230, easing:'ease-out'});
      dcSnd('atk'); dcSpeedLines(A.x + dx * .4, A.y + dy * .4, Math.atan2(dy, dx)); dcGhosts(fart, A.x, A.y, dx, dy, E.c);
      const stop = out === 'lose' || out === 'bounce' || out === 'block' ? .62 : .78;
      await dcAn(fart, [{transform:`translate(${-ux * 10}px,${-uy * 10 + 4}px) scale(1.14,.84)`}, {transform:`translate(${dx * .45}px,${dy * .45 - 24}px) scale(1.18) rotate(${ux * 10}deg)`, offset:.55}, {transform:`translate(${dx * stop}px,${dy * stop}px) scale(1.28,1.1) rotate(${ux * 14}deg)`}], {duration:300, easing:'cubic-bezier(.5,0,.9,.5)'});
      await dcW(70); await hitTarget(c.lv >= 5);
      const back = out === 'lose' || out === 'bounce' ? 1.6 : 1;
      await dcAn(fart, [{transform:`translate(${dx * stop}px,${dy * stop}px) scale(1.28,1.1) rotate(${ux * 14}deg)`}, {transform:`translate(${dx * stop * .45}px,${dy * stop * .45 - 22 * back}px) rotate(${-ux * 18 * back}deg)`, offset:.5}, {transform:'translateY(2px) scale(1.12,.88)', offset:.82}, {transform:'none'}], {duration:440, easing:'ease-out', fill:'none'});
      const d = dcCenter(fart); dcPuff(d.x, d.R.bottom - 6); await dcW(160);
    }
    if (ko) { dcKO(); await dcW(900); }
  } finally { az.style.zIndex = ''; const dd = gRoot && gRoot.querySelector('.dc'); if (dd) dd.classList.remove('slowmo'); fart.getAnimations && fart.getAnimations().forEach(a => { if (a.constructor && a.constructor.name !== 'CSSAnimation') a.cancel(); }); }
}
function dcPuff(x, y){ for (let i = 0; i < 6; i++) { const d = document.createElement('i'); d.className = 'dc-puff'; d.style.left = x + 'px'; d.style.top = y + 'px'; document.body.appendChild(d); const s = i % 2 ? 1 : -1;
  d.animate([{transform:'translate(-50%,-50%) scale(.4)', opacity:.8}, {transform:`translate(calc(-50% + ${s * (10 + i * 5)}px),calc(-50% - ${4 + i * 2}px)) scale(1.6)`, opacity:0}], {duration:520, easing:'ease-out'}).finished.then(() => d.remove()); } }
function dcDust(p, z, boss){ const el = dcZoneEl(p, 'mon', z); if (!el) return; const c = dcCenter(el); dcPuff(c.x, c.R.bottom - 14); if (boss) { dcPuff(c.x - 20, c.R.bottom - 10); dcPuff(c.x + 20, c.R.bottom - 10); }
  dcShakeDir(0, 1, boss ? 1.6 : .6); dcSnd('trib'); const r = document.createElement('i'); r.className = 'dc-land'; r.style.left = c.x + 'px'; r.style.top = (c.R.bottom - 16) + 'px'; document.body.appendChild(r); setTimeout(() => r.remove(), 600); }
/* ===== ดวลการ์ด: ชื่อท่า คัตอิน ท่าปิดฉาก เอฟเฟกต์การ์ดเวท ===== */
const DC_SKILL = {
  t01:'ประกายไฟน้อย', t02:'ฟองน้ำพุ่ง', t03:'ลมหมุนจิ๋ว', t04:'แสงอรุณส่อง', t05:'โคมไฟระเบิด', t06:'คลื่นสาดซัด', t07:'ใบพัดพายุ', t08:'สายฉีดดับเพลิง',
  t09:'ประกาศเตือนภัย', t10:'ด่วนสายฟ้าทะลวง', t11:'หัวรถจักรถล่ม', t14:'พายุหิมะ', t12:'ลำแสงเทวา', t13:'ขบวนราชันย์ทะลุฟ้า',
  m14:'วิญญาณไฟ', m01:'คลื่นเสียงเงา', m02:'เมือกพิษ', m03:'เขี้ยวเพลิง', m04:'ลมหลอน', m05:'ดาบกระดูก', m06:'กำปั้นหินผา', m07:'หนวดดูดวิญญาณ',
  m11:'คำสาปหน้ากาก', m12:'กรงเล็บฟ้าคำราม', m08:'เวทมนตร์ทมิฬ', m13:'ก้ามทองบดขยี้', m09:'เพลิงนรกพิโรธ', m10:'สายฟ้าดำวินาศ',
  b01:'สไลด์น้ำแข็ง', b02:'ดาวกระจายนินจา', b03:'เวทกระต่ายดวงดาว', b04:'ปัญญาราตรี', b05:'หมัดหมีคลั่ง', b06:'ฝ่ามือกังฟู', b07:'กระดองถล่มภูผา',
  b08:'ไฟจิ้งจอกเก้าหาง', b09:'รุ้งศักดิ์สิทธิ์', b10:'อสนีนาคา', b11:'ปีกครุฑพิฆาต',
  x01:'ลมหายใจคริสตัลชมพู', x02:'ดาบจักรพรรดิทองคำ', x03:'ปีกเพลิงอรุณรุ่ง', x04:'อเวจีราชันย์',
};
const dcSkillName = id => { const c = DC_CARDS[id]; return 'ท่า ' + (DC_SKILL[id] || (c && DC_SKILL[c.base]) || 'โจมตี'); };
/* คัตอินแบบเกมการ์ด: แถบเฉียงกลางจอ ภาพตัวละครพุ่งเข้ามา ชื่อท่าขึ้นใหญ่ */
function dcCutIn(id, p, title, sub, big){ return new Promise(res => {
  const c = DC_CARDS[id]; if (!c || c.k !== 'm') { res(); return; } const E = DC_EL[c.el], me = p === S.me, b = document.createElement('div');
  b.className = 'dc-cut ' + (me ? 'me' : 'op') + (big ? ' big' : '') + (c.r === 'LR' ? ' lr' : '');
  b.style.setProperty('--ec', E.c); b.style.setProperty('--ed', E.d);
  b.innerHTML = `<div class="dc-cutb"><i class="dc-cutl"></i><span class="dc-cuta">${dcFigArt(c)}</span><div class="dc-cutt"><small>${gEsc(title)}</small><b>${gEsc(sub)}</b><em>${gEsc(c.n)}</em></div></div>`;
  document.body.appendChild(b); dcSnd(big ? 'boss' : 'spell');
  setTimeout(() => { b.classList.add('bye'); setTimeout(() => { b.remove(); res(); }, 260); }, big ? 1250 : 820); }); }
function dcKO(){ const k = document.createElement('div'); k.className = 'dc-ko'; k.innerHTML = '<i></i><b>K.O.</b>'; document.body.appendChild(k); dcSnd('boss'); gVib([150, 60, 200]); setTimeout(() => k.remove(), 1500); }
/* เอฟเฟกต์การ์ดเวทแต่ละใบ */
async function dcSpellFx(e){
  const c = DC_CARDS[e.id], f = c.fx, p = e.p, q = 1 - p, bar = i => gRoot.querySelector(`[data-bar="${i}"]`);
  if (f === 'burn800') { const A = dcCenter(bar(p)), B = dcCenter(bar(q)); await dcProjectile('fire', A, B, true); dcHitFx('fire', B.x, B.y); dcSparks(B.x, B.y, '#FF6B3D', 18); dcShakeDir(0, p === S.me ? -1 : 1, 1.2); await dcW(250); }
  else if (f === 'kill' && e.t != null) { const z = dcZoneEl(q, 'mon', e.t); if (z) { const T = dcCenter(z), bolt = document.createElement('div'); bolt.className = 'dc-skybolt'; bolt.style.left = T.x + 'px'; bolt.style.top = T.y + 'px'; document.body.appendChild(bolt); dcFlashScreen('#FFF6C8', 220); await dcW(180); dcHitFx('light', T.x, T.y); dcSparks(T.x, T.y, '#FFE36E', 20); dcShakeDir(0, 1, 1.4); dcSnd('hit'); await dcW(420); bolt.remove(); } }
  else if (f === 'heal1000') { const B = dcCenter(bar(p)); for (let i = 0; i < 3; i++) setTimeout(() => dcSparks(B.x + (i - 1) * 40, B.y, '#7CF2A8', 10), i * 120); await dcW(400); }
  else if (f === 'clear_trap') { const w = document.createElement('div'); w.className = 'dc-purge h'; document.body.appendChild(w); setTimeout(() => w.remove(), 1000); await dcW(600); }
  else if (f === 'team400' || f === 'buff800') { const zs = f === 'buff800' && e.t != null ? [e.t] : [0, 1, 2]; zs.forEach(z => { const el = dcZoneEl(p, 'mon', z); if (el && el.querySelector('.dc-fig')) { const C = dcCenter(el); dcCharge(C, '#FFD23F'); setTimeout(() => dcSparks(C.x, C.y, '#FFD23F', 12), 450); } }); await dcW(600); }
  else if (f === 'revive') { dcFlashScreen('#F3E8FF', 260); await dcW(200); }
}
/* ===== ดวลการ์ด: ฉากปะทะเต็มจอ ท่าไม้ตายเฉพาะตัว สีหน้า รวมร่าง รุมโจมตี ถามเปิดกับดัก ===== */
/* ภาพตัวละครพร้อมสีหน้า mood: atk บุก / hurt เจ็บ / win ดีใจ */
function dcFigArt(c, mood){ const A = c.art;
  if (A.epic) return `<svg viewBox="0 0 84 66" class="dc-mfig dc-epicf md-${mood || 'idle'}">${dcEpicArt(A.epic, 'fig')}</svg>`;
  if (c.side === 't') { const M = mood === 'atk' ? {e:'open', m:'grin', ang:1} : mood === 'hurt' ? {e:'closed', m:'open', tear:1, cry:1} : mood === 'win' ? {e:'happy', m:'grin'} : {e:c.lv >= 7 ? 'happy' : 'open', m:c.lv >= 5 ? 'grin' : 'smile'};
    return pcChibi(PC_MYCOL[A.col] || PC_MYCOL[0], M, {sz:100, fit:A.fit, cls:'dc-chf md-' + (mood || 'idle')}); }
  return `<svg viewBox="2 2 80 64" class="dc-mfig md-${mood || 'idle'}">${dcMonArt(A, c.el)}</svg>`; }
const dcSk = o => ms => new Promise(r => { if (o.skip) { r(); return; } const t = setTimeout(r, ms); o.wk = () => { clearTimeout(t); r(); }; });

/* ---------- ฉากปะทะเต็มจอ ---------- */
async function dcBattle(o){
  const me = S.me, A = DC_CARDS[o.id], T = o.tid ? DC_CARDS[o.tid] : null, EA = DC_EL[A.el], ET = T ? DC_EL[T.el] : DC_EL.dark;
  const ult = A.lv >= 7, wait = dcSk(o), mineA = o.p === me;
  const b = document.createElement('div'); b.className = 'dc-bt' + (ult ? ' ult env-' + A.el : '') + (o.ko ? ' ko' : '');
  b.style.setProperty('--ea', EA.c); b.style.setProperty('--eb', ET.c); b.style.setProperty('--ead', EA.d); b.style.setProperty('--ebd', ET.d);
  dc3dDefs();
  const lpT = (S.dcD || S.st).lp[1 - o.p];
  const tgtHtml = T ? `${dcPlat(T)}<span class="dc-btf">${dcFigArt(T, 'idle')}</span>${o.dpos === 'def' ? '<i class="dc-btsh"></i>' : ''}`
    : `<span class="dc-plat duel" style="--pc:#FF8FB8"><i class="dc-platb"></i></span><span class="dc-btf duel">${S.dcStage != null && 1 - o.p !== me ? `<span class="dc-btcard">${dcCard(DC_STAGES[S.dcStage].av)}</span>` : 1 - o.p === me ? pcChibi(PC_MYCOL[pcMe().col] || PC_MYCOL[3], {e:'big', m:'o', sweat:1}, {sz:120, fit:pcMe().fit}) : pcChibi(PC_MYCOL[4], {e:'big', m:'o', sweat:1}, {sz:120})}</span>`;
  b.innerHTML = `<div class="dc-btbg">${dcStageHtml(A.el, T ? T.el : 'dark', ult)}</div><i class="dc-lbx t"></i><i class="dc-lbx b"></i>${dcHud(A, T, o, lpT)}
    <div class="dc-btT">${tgtHtml}</div><div class="dc-btA">${dcPlat(A)}<span class="dc-btf rise">${dcFigArt(A, 'atk')}</span></div>
    <b class="dc-btsk">${gEsc(o.ko ? 'ท่าปิดฉาก! ' : '')}${gEsc(dcSkillName(o.id))}</b><small class="dc-btskip">แตะเพื่อข้าม</small>`;
  b.style.setProperty('--g1', DC_EL[A.el].c); b.style.setProperty('--g2', T ? DC_EL[T.el].c : '#FF8FB8');
  const UB = gRoot.querySelector('#dcB'), ubT = setTimeout(() => { if (UB) UB.style.visibility = 'hidden'; }, 350);
  document.body.appendChild(b); b.onclick = () => { o.skip = 1; if (o.wk) o.wk(); };
  const fA = b.querySelector('.dc-btA .dc-btf'), fT = b.querySelector('.dc-btT .dc-btf'), boxA = b.querySelector('.dc-btA'), boxT = b.querySelector('.dc-btT');
  let d3b = null; try { d3b = d3BattleStart(b, A, T, o, fA, fT, boxA, boxT); } catch(e) { console.warn('d3', e); }
  try {
    dcSnd('atk'); dcSay(dcSkillName(o.id)); await wait(620);
    const PA = dcCenter(fA), PT = dcCenter(fT), dx = PT.x - PA.x, dy = PT.y - PA.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
    /* ชาร์จพลัง */
    dcCharge(PA, EA.c); fA.animate([{transform:'none'}, {transform:`translate(${-ux * 14}px,${-uy * 14}px) scale(1.12,.9)`, filter:`drop-shadow(0 0 16px ${EA.c}) brightness(1.3)`}], {duration:420, fill:'forwards', easing:'ease-in'});
    await wait(ult ? 650 : 420);
    /* ท่าโจมตี */
    if (ult) { await dcGodCut(A, o); }
    const uk = DC_ULT_FX[o.id] ? o.id : A.base;
    if (A.lv >= 5) { fA.animate([{transform:`translate(${-ux * 14}px,${-uy * 14}px) scale(1.12,.9)`}, {transform:'translateY(-14px) scale(1.15)', filter:`drop-shadow(0 0 24px ${EA.c}) brightness(1.5)`}], {duration:400, fill:'forwards'}); await dcSpirit(A.el, PA, PT, o, DC_GOD[o.id] || DC_GOD[A.base], ult); if (ult && DC_ULT_FX[uk]) await DC_ULT_FX[uk](b, PA, PT, EA, fA, o); }
    else if (A.lv >= 3) { fA.animate([{transform:`translate(${-ux * 14}px,${-uy * 14}px) scale(1.12,.9)`}, {transform:`translate(${ux * 10}px,${uy * 10}px) scale(1.06)`}, {transform:'none'}], {duration:420, fill:'forwards'}); await dcSpiritMini(A.el, PA, PT, o); }
    else if (ult) { dcFlashScreen(EA.l, 180); await dcBeam(A.el, PA, PT); }
    else if (A.art.ranged || (A.side === 'm' && !['knight', 'golem', 'wolf', 'crab'].includes(A.art.m) && A.lv >= 2)) { fA.animate([{transform:`translate(${-ux * 14}px,${-uy * 14}px) scale(1.12,.9)`}, {transform:`translate(${ux * 16}px,${uy * 16}px) scale(.95,1.06)`}, {transform:'none'}], {duration:380, fill:'forwards'}); dcSnd('atk'); await dcProjectile(A.el, PA, PT, A.lv >= 5); }
    else { dcSpeedLines((PA.x + PT.x) / 2, (PA.y + PT.y) / 2, Math.atan2(dy, dx)); dcGhosts(fA, PA.x, PA.y, dx, dy, EA.c); dcSnd('atk');
      const k = o.out === 'lose' || o.out === 'bounce' || o.out === 'block' ? .62 : .8;
      await fA.animate([{transform:`translate(${-ux * 14}px,${-uy * 14}px) scale(1.12,.9)`}, {transform:`translate(${dx * .45}px,${dy * .45 - 40}px) scale(1.15) rotate(${ux * 12}deg)`, offset:.55}, {transform:`translate(${dx * k}px,${dy * k}px) scale(1.25,1.08) rotate(${ux * 16}deg)`}], {duration:330, fill:'forwards', easing:'cubic-bezier(.5,0,.9,.5)'}).finished.catch(() => {}); }
    /* ปะทะ */
    if (!o.skip) await new Promise(r => setTimeout(r, 90));
    dcHitFx(A.el, PT.x, PT.y); dcSparks(PT.x, PT.y, EA.c, ult ? 28 : 16); dcFlashScreen('#fff', ult ? 300 : 180); dcSnd('hit'); gVib(ult ? [80, 40, 120] : [40, 20, 40]);
    const big = ult || o.ko || (o.res && o.res.dmg && o.res.dmg.n >= 1500); dcShock(PT.x, PT.y, EA.c, big); if (big) dcCrack(PT.x, PT.y); dcBurst(PT.x, PT.y, A.el, big ? 1.7 : 1.05); if (big) { dcImpactFrame(); if (A.el === 'wind' || A.el === 'dark' || A.el === 'light') dcBoltDown(PT.x, PT.y, EA.l, 2); }
    const bg = b.querySelector('.dc-btbg'); if (bg) bg.animate([{transform:'scale(1)'}, {transform:`scale(1.12) translate(${-ux * 10}px,${-uy * 10}px)`, offset:.25}, {transform:'scale(1)'}], {duration:700, easing:'ease-out'});
    b.animate([{transform:'none'}, {transform:`translate(${ux * 12}px,${uy * 12}px)`}, {transform:`translate(${-ux * 6}px,${-uy * 6}px)`}, {transform:'none'}], {duration:420});
    const R = o.res || {}, loserA = o.out === 'lose' || o.out === 'tie', loserT = o.out === 'win' || o.out === 'tie';
    if (loserA || o.out === 'bounce') { dcSwapMood(fA, A, 'hurt'); dcReact(fA, -ux, -uy, true); }
    if (T && (loserT || o.out === 'block' || o.out === 'bounce')) { if (loserT) dcSwapMood(fT, T, 'hurt'); dcReact(fT, ux, uy, loserT, o.dpos === 'def' && !loserT); }
    if (!T) { dcSwapMood(fT, null, 'hurt'); dcReact(fT, ux, uy, true); }
    if (R.dmg) { const tgt = R.dmg.p === o.p ? boxA : boxT, C = dcCenter(tgt); const n = document.createElement('b'); n.className = 'dc-btdmg' + (R.dmg.n >= 1500 ? ' crit' : ''); n.textContent = '-' + R.dmg.n; n.style.left = C.x + 'px'; n.style.top = (C.y - 30) + 'px'; document.body.appendChild(n); setTimeout(() => n.remove(), 1300); }
    { const Rd = o.res && o.res.dmg; if (T && loserT) dcHudHit(b, 't', 1); if (loserA) dcHudHit(b, 'a', 1); if (!T && Rd) dcHudHit(b, 't', Math.min(1, Rd.n / Math.max(1, lpT))); else if (T && Rd && !loserT && Rd.p !== o.p) dcHudHit(b, 't', .3); if (Rd && Rd.p === o.p && !loserA) dcHudHit(b, 'a', .3); }
    if (o.out === 'block') { const C = dcCenter(boxT); dcFloat(boxT, 'กันได้!', 'blk'); }
    await wait(480);
    /* ผลลัพธ์ */
    const shat = (f, el) => { const C = dcCenter(f); dcSparks(C.x, C.y, el.c, 24); f.animate([{opacity:1, filter:'brightness(1)'}, {opacity:0, transform:'scale(1.3)', filter:'brightness(5) blur(4px)'}], {duration:480, fill:'forwards'}); dcSnd('die'); };
    if (loserT && T) shat(fT, ET); if (loserA) shat(fA, EA);
    if (!loserA) dcSwapMood(fA, A, 'win');
    fA.animate([{transform:fA.style.transform || 'none'}, {transform:'none'}], {duration:300, fill:'forwards'});
    await wait(o.ko ? 300 : 560);
    if (o.ko) { dcKO(); await wait(1100); }
  } finally { if (d3b) d3b.stop(); clearTimeout(ubT); if (UB) UB.style.visibility = ''; b.classList.add('bye'); setTimeout(() => b.remove(), 260); await new Promise(r => setTimeout(r, 200)); }
}
function dcSwapMood(f, c, mood){ if (!f) return; if (c) { const html = dcFigArt(c, mood); f.innerHTML = html; } else { const s = f.querySelector('svg'); if (s) s.classList.add('md-hurt'); } }
/* ใช้ฉากปะทะแทนการพุ่งบนสนาม */
async function dcLunge(p, z, tz, out, id, ko, res, team){
  const D = S.dcD, a = D.mon[p][z], d = tz >= 0 ? D.mon[1 - p][tz] : null;
  await dcDuelistCall(p, id || (a && a.id));
  if (out === 'trap') { await dcCutIn(id, p, 'สั่งโจมตี!', dcSkillName(id)); return; }
  await dcBattle({p, z, tz, out, id:id || (a && a.id), tid:d && d.id, dpos:d && d.pos, ko, res, team});
}

/* ---------- ท่าไม้ตายเฉพาะตัว ---------- */
const dcMk = (cls, css, html) => { const e = document.createElement('div'); e.className = cls; if (css) e.style.cssText = css; if (html) e.innerHTML = html; document.body.appendChild(e); return e; };
const DC_ULT_FX = {
  /* หุ่นยนต์: เลเซอร์คู่ */
  n01: async (b, A, T) => { dcSnd('boss'); dcCharge(A, '#7EE8FF'); await dcW(300); const p1 = dcBeam('water', {x:A.x - 8, y:A.y}, T); await dcW(120); await dcBeam('light', {x:A.x + 8, y:A.y}, T); await p1; },
  /* ราชาสิงโต: คำรามคลื่นเสียงทอง */
  n02: async (b, A, T, E, fA, o) => { dcSnd('boss'); for (let i = 0; i < 4; i++) { const r = document.createElement('div'); r.className = 'dc-roar'; r.style.left = A.x + 'px'; r.style.top = A.y + 'px'; r.style.setProperty('--dx', (T.x - A.x) + 'px'); r.style.setProperty('--dy', (T.y - A.y) + 'px'); document.body.appendChild(r); setTimeout(() => r.remove(), 700); await dcW(110); } await dcW(300); },
  /* มังกรชมพู: ลมหายใจคริสตัล ลำแสงชมพูพร้อมเกล็ดคริสตัล */
  x01: async (b, A, T) => { dcSnd('boss'); const bm = dcBeam('light', A, T); document.querySelectorAll('.dc-beam').forEach(x => x.style.setProperty('--bc2', '#FF8FB8'));
    for (let i = 0; i < 14; i++) setTimeout(() => { const s = dcMk('dc-crys', `left:${A.x}px;top:${A.y}px`); s.animate([{transform:'translate(-50%,-50%) rotate(0) scale(.4)'}, {transform:`translate(calc(-50% + ${T.x - A.x + (Math.random() * 60 - 30)}px),calc(-50% + ${T.y - A.y + (Math.random() * 60 - 30)}px)) rotate(${Math.random() * 720}deg) scale(1.2)`, opacity:.2}], {duration:520, easing:'ease-in'}).finished.then(() => s.remove()); }, i * 40);
    await bm; },
  /* จักรพรรดิ: ดาบกากบาททอง */
  x02: async (b, A, T, E, fA) => { await fA.animate([{transform:'none'}, {transform:`translate(${(T.x - A.x) * .75}px,${(T.y - A.y) * .75}px) scale(1.2)`}], {duration:260, fill:'forwards', easing:'ease-in'}).finished.catch(() => {});
    for (const r of [45, -45]) { const s = dcMk('dc-xslash', `left:${T.x}px;top:${T.y}px;transform:translate(-50%,-50%) rotate(${r}deg)`); dcSnd('atk'); setTimeout(() => s.remove(), 700); await dcW(160); }
    const pil = dcMk('dc-pillar', `left:${T.x}px;top:${T.y}px`); setTimeout(() => pil.remove(), 800); },
  /* ฟีนิกซ์: บินขึ้นแล้วดิ่งลงเป็นลูกไฟ */
  x03: async (b, A, T, E, fA) => { await fA.animate([{transform:'none'}, {transform:'translateY(-70vh) scale(.7)', opacity:.9}], {duration:380, fill:'forwards', easing:'ease-in'}).finished.catch(() => {});
    const fb = dcMk('dc-dive', `left:${T.x}px;top:${T.y}px`); await fb.animate([{transform:'translate(-50%,-50%) translate(-30vw,-80vh) scale(.6)'}, {transform:'translate(-50%,-50%) scale(1.6)'}], {duration:420, easing:'ease-in'}).finished.catch(() => {}); fb.remove();
    const ring = dcMk('dc-exring', `left:${T.x}px;top:${T.y}px`); setTimeout(() => ring.remove(), 700); fA.animate([{transform:'translateY(-70vh)', opacity:0}, {transform:'none', opacity:1}], {duration:500, fill:'forwards', delay:200}); },
  /* ราชันย์ปีศาจ: ประตูอเวจี */
  x04: async (b, A, T) => { const pt = dcMk('dc-abyss', `left:${T.x}px;top:${T.y + 40}px`, Array.from({length:10}, (_, i) => `<i style="--a:${-60 + i * 13}deg;--d:${i * .04}s"></i>`).join('')); dcSnd('boss'); await dcW(650);
    const eye = dcMk('dc-redeye'); setTimeout(() => eye.remove(), 600); await dcW(200); setTimeout(() => pt.remove(), 600); },
  /* นาคราช: งูน้ำสามสาย */
  b10: async (b, A, T) => { const L = [-50, 0, 50].map((off, i) => dcW(i * 120).then(() => dcProjectile('water', {x:A.x + off * .4, y:A.y}, {x:T.x + off * .3, y:T.y}, true))); await Promise.all(L); },
  /* พญาครุฑ: พายุขนนกทอง */
  b11: async (b, A, T) => { for (let i = 0; i < 16; i++) setTimeout(() => { const f = dcMk('dc-feather', `left:${A.x}px;top:${A.y}px`); const ox = Math.random() * 80 - 40, oy = Math.random() * 60 - 30; f.animate([{transform:'translate(-50%,-50%) rotate(0)'}, {transform:`translate(calc(-50% + ${T.x - A.x + ox}px),calc(-50% + ${T.y - A.y + oy}px)) rotate(${Math.atan2(T.y - A.y, T.x - A.x)}rad)`}], {duration:420, easing:'cubic-bezier(.5,0,.8,.6)'}).finished.then(() => f.remove()); }, i * 35);
    dcSnd('atk'); await dcW(620); },
  /* มังกรเพลิงนรก: พ่นไฟต่อเนื่อง */
  m09: async (b, A, T) => { for (let i = 0; i < 26; i++) setTimeout(() => { const f = dcMk('dc-ptrail el-fire', `left:${A.x}px;top:${A.y}px;width:22px;height:22px`); f.animate([{transform:'scale(.6)', opacity:1}, {transform:`translate(${T.x - A.x + Math.random() * 30 - 15}px,${T.y - A.y + Math.random() * 30 - 15}px) scale(2.2)`, opacity:.2}], {duration:420, easing:'ease-out'}).finished.then(() => f.remove()); }, i * 22); dcSnd('boss'); await dcW(720); },
  /* มังกรสายฟ้าดำ: สายฟ้าซิกแซก */
  m10: async (b, A, T) => { for (let k = 0; k < 3; k++) { const pts = [[A.x, A.y]]; for (let i = 1; i < 7; i++) pts.push([A.x + (T.x - A.x) * i / 7 + (Math.random() * 40 - 20), A.y + (T.y - A.y) * i / 7 + (Math.random() * 40 - 20)]); pts.push([T.x, T.y]);
      const sv = dcMk('dc-zap'); sv.innerHTML = `<svg width="100%" height="100%"><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#C9A2FF" stroke-width="8" opacity=".5"/><polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="2.4"/></svg>`; dcSnd('hit'); dcFlashScreen('#C9A2FF', 120); await dcW(170); sv.remove(); } },
};

/* ---------- รุมโจมตี ---------- */
function dcTeamCut(e){ return new Promise(res => { const b = document.createElement('div'); b.className = 'dc-team';
  b.innerHTML = `<div class="dc-teamb">${(e.ids || []).slice(0, 3).map((id, i) => `<span style="--i:${i}">${dcFigArt(DC_CARDS[id], 'atk')}</span>`).join('')}</div><b>รวมพลังทีม!</b><small>โจมตีครั้งที่ 3 ATK +500</small>`;
  document.body.appendChild(b); dcSnd('boss'); gVib([60, 30, 60]); setTimeout(() => { b.classList.add('bye'); setTimeout(() => { b.remove(); res(); }, 300); }, 1500); }); }

/* ---------- รวมร่าง ---------- */
function dcFuseCine(e){ return new Promise(res => { const c = DC_CARDS[e.id], b = document.createElement('div'); b.className = 'dc-fuse el-' + c.el;
  b.innerHTML = `<i class="dc-fvort"></i><span class="dc-fm l">${dcFigArt(DC_CARDS[e.mats[0]], 'atk')}</span><span class="dc-fm r">${dcFigArt(DC_CARDS[e.mats[1]], 'atk')}</span><i class="dc-fflash"></i>
    <span class="dc-fres">${dcFigArt(c, 'atk')}</span><div class="dc-btxt"><em class="dc-brar">ร่างรวม</em><b>รวมร่าง! ${gEsc(c.n)}</b><small>ATK ${c.atk}   ธาตุ${DC_EL[c.el].n}</small></div>`;
  document.body.appendChild(b); dcSnd('spell'); setTimeout(() => dcSnd('boss'), 1200); setTimeout(() => gVib([80, 40, 140]), 1300);
  setTimeout(() => { b.classList.add('bye'); setTimeout(() => { b.remove(); res(); }, 320); }, 3000); }); }

/* ---------- ถามเปิดกับดัก ---------- */
function dcTrapAsk(){
  const st = S.st, R = st.resp, me = S.me; if (!R || R.q !== me || gRoot.querySelector('.dc-ask')) return;
  const want = R.k === 'atk' ? 'attack' : 'summon', L = st.trap[me].map((t, i) => t && DC_CARDS[t.id].on === want ? i : -1).filter(i => i >= 0);
  const am = st.mon[R.p][R.z], ac = am && DC_CARDS[am.id];
  const b = document.createElement('div'); b.className = 'dc-ask';
  b.innerHTML = `<i class="dc-askbg"></i><div class="dc-askc"><b class="dc-askt">${R.k === 'atk' ? `${gEsc(dcName(R.p))} สั่งโจมตี!` : `${gEsc(dcName(R.p))} อัญเชิญ ${gEsc(ac ? ac.n : '')}!`}</b>
    ${ac ? `<span class="dc-askm">${dcFigArt(ac, 'atk')}</span><small>${gEsc(ac.n)} ATK ${dcAtk(am)}${R.k === 'atk' ? (R.tz >= 0 ? ' โจมตีมอนสเตอร์ของคุณ' : ' โจมตีตรงใส่คุณ!') : ''}</small>` : ''}
    <p>จะเปิดกับดักสวนกลับไหม</p><div class="dc-askl">${L.map(i => `<button type="button" data-ti="${i}"><span>${dcCard(st.trap[me][i].id)}</span><b>เปิดกับดัก!</b></button>`).join('')}</div>
    <button type="button" class="dc-btn" data-no>ไม่เปิด ปล่อยไป</button></div>`;
  document.body.appendChild(b); dcSnd('trap'); gVib([40, 30, 40]);
  const go = ti => { b.remove(); const ns = DC.respond(S.st, me, ti); if (ns) commit(ns); };
  b.querySelectorAll('[data-ti]').forEach(x => x.onclick = () => go(+x.dataset.ti)); b.querySelector('[data-no]').onclick = () => go(-1);
}
/* ===== ดวลการ์ด: รูปตัวละครชุดใหม่ ละเอียดขึ้น ===== */
/* มอนสเตอร์รุ่นแรกวาดใหม่ทั้งหมด มีแสงเงา ลายผิว และชิ้นส่วนที่ขยับได้ */
function dcMonArt(A, el){
  const u = 'dn' + (++dcU), a = A.a, b = A.b, e = A.e || '#FFE36E';
  const lg = (id, s, x2, y2) => `<linearGradient id="${id}${u}" x1="0" y1="0" x2="${x2 == null ? 0 : x2}" y2="${y2 == null ? 1 : y2}">${s.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</linearGradient>`;
  const rg = (id, s, cx, cy) => `<radialGradient id="${id}${u}" cx="${cx || '40%'}" cy="${cy || '30%'}" r="75%">${s.map(([o, c, op]) => `<stop offset="${o}" stop-color="${c}"${op != null ? ` stop-opacity="${op}"` : ''}/>`).join('')}</radialGradient>`;
  const U = id => `url(#${id}${u})`;
  const shadow = (w) => `<ellipse cx="42" cy="63" rx="${w || 20}" ry="3" fill="#000" opacity=".28"/>`;
  const glowEye = (x, y, r, c) => `<g class="dc-eye"><circle cx="${x}" cy="${y}" r="${r * 2.2}" fill="${c || e}" opacity=".3"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${c || e}"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .38}" fill="#fff"/></g>`;
  const cuteEye = (x, y, r) => `<g class="dc-eye"><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.2}" fill="#2A1830"/><circle cx="${x + r * .3}" cy="${y - r * .4}" r="${r * .42}" fill="#fff"/><circle cx="${x - r * .35}" cy="${y + r * .45}" r="${r * .2}" fill="#fff"/></g>`;
  const D = {
    unicorn:() => { const R = ['#FF8FB8', '#FFB58A', '#FFE36E', '#8FE0B0', '#9ED8FF', '#C9A2FF'];
      return `<defs>${rg('f', [[0, '#FFFFFF'], [.6, '#F4EEFF'], [1, b]], '40%', '30%')}${lg('h', [[0, '#FFF6C8'], [.5, '#FFD23F'], [1, '#C99A00']], 1, 0)}</defs>${shadow(22)}
      <g class="dc-tail" style="transform-origin:22px 40px">${R.map((c, i) => `<path d="M22 40c-8 2-14 10-14 20" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round" transform="translate(${i * .9 - 2} ${i * .6})"/>`).join('')}</g>
      <path d="M28 54v9M34 55v8M50 55v8M56 54v9" stroke="#E8E0F5" stroke-width="5" stroke-linecap="round"/><path d="M26 62h5M32 62h5M48 62h5M54 62h5" stroke="${U('h')}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M22 46c0-8 8-12 20-12s20 4 20 12s-8 12-20 12s-20-4-20-12z" fill="${U('f')}" stroke="#B8A8D8" stroke-width=".9"/>
      <path d="M50 40c2-10 4-18 10-22l8 2c4 4 4 10 2 14l-6 2l-8 10z" fill="${U('f')}" stroke="#B8A8D8" stroke-width=".9"/>
      <path d="M62 16c6-2 12 2 12 8c0 4-2 8-6 8c-4 0-6-2-8-2z" fill="${U('f')}" stroke="#B8A8D8" stroke-width=".9"/><ellipse cx="72" cy="27" rx="1.6" ry="1.2" fill="#C9A2D8"/>
      <g class="dc-pulse"><path d="M64 15l4-15l2 15z" fill="${U('h')}" stroke="#C99A00" stroke-width=".6"/><path d="M65 11l4-1M65.6 7l3.4-1" stroke="#fff" stroke-width=".7" opacity=".8"/><circle cx="66" cy="2" r="3" fill="#FFF6C8" opacity=".6"/></g>
      <path d="M60 14l-2-6l5 4z" fill="${U('f')}" stroke="#B8A8D8" stroke-width=".7"/>
      ${R.map((c, i) => `<path class="dc-band" style="animation-delay:${-i * .12}s" d="M${60 - i * 1.6} ${15 + i * 2.4}c-6 ${2 + i} -10 ${6 + i} -12 ${12 + i}" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`).join('')}
      ${cuteEye(66, 22, 2.2)}<ellipse cx="68" cy="27" rx="2" ry="1.1" fill="#FF8FB1" opacity=".6"/><path d="M28 42q14 -4 26 0" stroke="#fff" stroke-width="1.6" opacity=".55" fill="none" stroke-linecap="round"/>
      <g class="dc-emb">${[[16, 20], [36, 18], [78, 40]].map(([x, y], i) => `<path style="animation-delay:${i * .5}s" d="M${x} ${y - 3}l.9 2.1l2.1.9l-2.1.9l-.9 2.1l-.9-2.1l-2.1-.9l2.1-.9z" fill="#FFE36E"/>`).join('')}</g>`; },
    naga:() => { const head = (x, y, s, d) => `<g class="dc-nagah" style="--d:${d}s;transform-origin:${x}px ${y + 30}px">
        <path d="M${x} ${y + 30}c-4-10-2-20 0-26" stroke="${U('s')}" stroke-width="${7 * s}" fill="none" stroke-linecap="round"/><path d="M${x + 1.4} ${y + 28}c-3-8-2-16 0-22" stroke="#B8F0D2" stroke-width="${2.4 * s}" fill="none" stroke-dasharray="2 1.4" opacity=".8"/>
        <path d="M${x - 7 * s} ${y + 2}c0-6 3-9 7-9s7 3 7 9c0 4-3 7-7 8c-4-1-7-4-7-8z" fill="${U('s')}" stroke="#062E22" stroke-width=".8"/>
        <path d="M${x - 6 * s} ${y - 4}l${2 * s}-${9 * s}l${2 * s} ${4 * s}l${2 * s}-${7 * s}l${2 * s} ${7 * s}l${2 * s}-${4 * s}l${2 * s} ${9 * s}z" fill="#FFD23F" stroke="#B8860B" stroke-width=".6"/><circle cx="${x}" cy="${y - 6}" r="${1.2 * s}" fill="#E5484D"/>
        <ellipse cx="${x - 2.6 * s}" cy="${y + 1}" rx="${1.4 * s}" ry="${1.8 * s}" fill="#FFE36E"/><ellipse cx="${x + 2.6 * s}" cy="${y + 1}" rx="${1.4 * s}" ry="${1.8 * s}" fill="#FFE36E"/><path d="M${x - 2.6 * s} ${y}v2M${x + 2.6 * s} ${y}v2" stroke="#062E22" stroke-width=".8"/>
        <path class="dc-spjaw" style="transform-origin:${x}px ${y + 5}px" d="M${x - 4 * s} ${y + 5}q${4 * s} ${4 * s} ${8 * s} 0" fill="#7A1A2A" stroke="#062E22" stroke-width=".6"/><path d="M${x - 2.6 * s} ${y + 5.4}l.6 1.8l.6-1.6M${x + 1.4 * s} ${y + 5.4}l.6 1.6l.6-1.8" fill="#fff"/></g>`;
      return `<defs>${lg('s', [[0, '#8FF0C8'], [.5, a], [1, b]], 1, 1)}</defs>${shadow(26)}
      <path d="M14 58c0-8 12-12 28-12s28 4 28 12s-12 6-28 6s-28 2-28-6z" fill="${U('s')}" stroke="#062E22" stroke-width="1"/><path d="M22 56c6 3 34 3 40 0" stroke="#B8F0D2" stroke-width="2" fill="none" stroke-dasharray="3 2" opacity=".8"/>
      <path d="M24 52c0-6 8-9 18-9s18 3 18 9" stroke="${U('s')}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M66 58c6 0 10-4 10-10c2 4 0 10-4 12z" fill="${U('s')}" stroke="#062E22" stroke-width=".8"/>
      ${head(26, 16, .9, -.4)}${head(58, 16, .9, -.8)}${head(42, 6, 1.1, 0)}
      <g class="dc-pulse"><circle cx="42" cy="50" r="3" fill="#7EE8FF" stroke="#fff" stroke-width=".7"/></g>`; },
    garuda:() => { const wing = sd => { const m = sd === 'l' ? -1 : 1; return `<g class="dc-spwing ${sd}" style="transform-origin:42px 30px">${[2, 1, 0].map(k => `<path d="M42 30C${42 + m * (14 + k * 4)} ${14 - k * 4} ${42 + m * (32 + k * 4)} ${6 + k * 2} ${42 + m * (40 - k * 3)} ${10 + k * 12}c${-m * 4} 2 ${-m * 6} 5 ${-m * 7} 8c${-m * 3} -1 ${-m * 6} 1 ${-m * 8} 4c${-m * 6} 0 ${-m * 14} 4 ${-m * 20} 8z" fill="${k === 0 ? '#FFD23F' : k === 1 ? a : b}" stroke="#5A0A10" stroke-width=".7" opacity="${1 - k * .08}"/>`).join('')}</g>`; };
      return `<defs>${lg('r', [[0, '#FF8A7A'], [.5, a], [1, b]])}${lg('g', [[0, '#FFF6C8'], [.5, '#FFD23F'], [1, '#B8860B']])}</defs>${shadow(22)}
      ${wing('l')}${wing('r')}
      <path d="M34 62l2-10M50 62l-2-10" stroke="${U('g')}" stroke-width="4" stroke-linecap="round"/><path d="M31 63l3-3l3 3M47 63l3-3l3 3" stroke="#5A0A10" stroke-width="1.2" fill="none"/>
      <path d="M32 30c-2 8-2 16 0 24h20c2-8 2-16 0-24c-3-2-6-3-10-3s-7 1-10 3z" fill="${U('r')}" stroke="#5A0A10" stroke-width="1"/>
      <path d="M33 34h18l-2 6H35zM36 44h12" stroke="${U('g')}" stroke-width="2" fill="none"/><path d="M42 34l3 3l-3 3l-3-3z" fill="#7EE8FF" stroke="#FFD23F" stroke-width=".6"/>
      <path d="M30 34c-4 4-6 10-5 14M54 34c4 4 6 10 5 14" stroke="${U('r')}" stroke-width="4.6" fill="none" stroke-linecap="round"/><circle cx="25" cy="49" r="2.6" fill="${U('g')}"/><circle cx="59" cy="49" r="2.6" fill="${U('g')}"/>
      <path d="M32 20c0-7 4-11 10-11s10 4 10 11c0 5-4 8-10 9c-6-1-10-4-10-9z" fill="${U('r')}" stroke="#5A0A10" stroke-width="1"/>
      <path d="M39 21q3-1 6 0q1 4-2 8q-1-3-4-4z" fill="${U('g')}" stroke="#8A5A00" stroke-width=".6"/>
      <path d="M34 17l5 2M50 17l-5 2" stroke="#2A0408" stroke-width="1.6" stroke-linecap="round"/>${glowEye(37.5, 20, 1.6, '#FFE36E')}${glowEye(46.5, 20, 1.6, '#FFE36E')}
      <path d="M34 12l8-16l8 16z" fill="${U('g')}" stroke="#8A5A00" stroke-width=".8"/><path d="M36 9h12M37.4 5h9.2M39 1h6" stroke="#8A5A00" stroke-width=".6"/><circle cx="42" cy="-6" r="1.6" fill="#E5484D"/><path d="M32 12q10 4 20 0" stroke="${U('g')}" stroke-width="2.4" fill="none"/>`; },
    penguin:() => `<defs>${rg('p', [[0, '#6A7AB8'], [.6, a], [1, b]], '40%', '25%')}${rg('w', [[0, '#FFFFFF'], [1, '#D8E6F5']], '45%', '35%')}</defs>${shadow(16)}
      <path d="M33 60q-2 3 3 3h5l-1-4zM51 60q2 3-3 3h-5l1-4z" fill="#FFA43D" stroke="#B8600A" stroke-width=".7"/>
      <g class="dc-flip" style="transform-origin:28px 36px"><path d="M28 34c-6 4-10 12-10 18c4 0 8-4 10-8z" fill="${U('p')}" stroke="#0A1028" stroke-width=".8"/></g>
      <g class="dc-flip r" style="transform-origin:56px 36px"><path d="M56 34c6 4 10 12 10 18c-4 0-8-4-10-8z" fill="${U('p')}" stroke="#0A1028" stroke-width=".8"/><path d="M66 50l6-22l2 1l-5 22z" fill="#CDEBFF" stroke="#7EC8F0" stroke-width=".7"/><path d="M64 48l6 2" stroke="#3F6FA8" stroke-width="2" stroke-linecap="round"/></g>
      <path d="M42 10c-12 0-17 10-17 24s4 26 17 26s17-12 17-26s-5-24-17-24z" fill="${U('p')}" stroke="#0A1028" stroke-width="1"/>
      <path d="M42 22c-8 0-11 8-11 16s3 18 11 18s11-10 11-18s-3-16-11-16z" fill="${U('w')}"/><path d="M33 20c3-4 6-5 9-5s6 1 9 5c-2 3-5 4-9 4s-7-1-9-4z" fill="${U('w')}"/>
      ${cuteEye(37.5, 22, 2.2)}${cuteEye(46.5, 22, 2.2)}<ellipse cx="34" cy="26.5" rx="2" ry="1.1" fill="#FF8FB1" opacity=".6"/><ellipse cx="50" cy="26.5" rx="2" ry="1.1" fill="#FF8FB1" opacity=".6"/>
      <path d="M39 26l3 3.6l3-3.6z" fill="#FFA43D" stroke="#B8600A" stroke-width=".6"/>
      <path d="M30 32q12 5 24 0v3q-12 5-24 0z" fill="#3FA9F5" stroke="#1F6FB0" stroke-width=".6"/><path class="dc-band" d="M52 34q8 0 12-5M52 35q9 3 13 0" stroke="#3FA9F5" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M34 13q3-3 8-3" stroke="#fff" stroke-width="1.4" opacity=".45" fill="none" stroke-linecap="round"/>`,
    cat:() => `<defs>${rg('f', [[0, '#FFE2C8'], [.5, a], [1, b]], '40%', '30%')}</defs>${shadow(18)}
      <g class="dc-tail" style="transform-origin:56px 54px"><path d="M56 54c8 0 14-6 14-14c0-4 3-6 5-4c-1 2-2 4-2 6c0 10-8 16-17 16z" fill="${U('f')}" stroke="#7A3A12" stroke-width=".8"/></g>
      <path d="M28 62c-2-10 2-20 14-20s16 10 14 20z" fill="${U('f')}" stroke="#7A3A12" stroke-width="1"/><path d="M28 50h28" stroke="#2A1830" stroke-width="3"/><path d="M40 47h4v6h-4z" fill="#E5484D"/>
      <path d="M34 62v-6M50 62v-6" stroke="#7A3A12" stroke-width="1"/>
      <path d="M25 22l2-14l10 8zM59 22l-2-14l-10 8z" fill="${U('f')}" stroke="#7A3A12" stroke-width=".9"/><path d="M27.6 17l1-6l4 4zM56.4 17l-1-6l-4 4z" fill="#FF8FB8"/>
      <ellipse cx="42" cy="28" rx="17" ry="14" fill="${U('f')}" stroke="#7A3A12" stroke-width="1"/>
      <path d="M25 25q17-6 34 0v6q-17-5-34 0z" fill="#2A1830"/><path class="dc-band" d="M58 27q9-2 13-8M58 30q10 0 14-4" stroke="#2A1830" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <g class="dc-eye"><path d="M33 28q3-3 6 0q-3 2-6 0zM45 28q3-3 6 0q-3 2-6 0z" fill="#7CF2A8"/><path d="M36 26v4M48 26v4" stroke="#0A2A18" stroke-width="1.2"/></g>
      <path d="M40.6 34h2.8l-1.4 1.6z" fill="#E5484D"/><path d="M42 35.6q-2 2-4 1M42 35.6q2 2 4 1" stroke="#7A3A12" stroke-width=".8" fill="none"/><path d="M27 34l-6-1M27 36l-6 1M57 34l6-1M57 36l6 1" stroke="#7A3A12" stroke-width=".6"/>
      <g class="dc-shu" style="transform-origin:20px 48px"><path d="M20 40l2 6l6 2l-6 2l-2 6l-2-6l-6-2l6-2z" fill="#C9C2D8" stroke="#5A5470" stroke-width=".7"/><circle cx="20" cy="48" r="1.4" fill="#2A1830"/></g>`,
    bunny:() => `<defs>${rg('f', [[0, '#FFFFFF'], [1, b]], '40%', '30%')}${lg('c', [[0, '#9A6AE8'], [1, '#4E2C94']])}</defs>${shadow(16)}
      <g class="dc-ear" style="transform-origin:36px 20px"><path d="M36 20c-6-10-6-20-2-20s6 10 6 20z" fill="${U('f')}" stroke="#9A8AB8" stroke-width=".8"/><path d="M36 16c-3-6-3-12-1-12s3 6 3 12z" fill="#FFC2DA"/></g>
      <g class="dc-ear r" style="transform-origin:48px 20px"><path d="M47 20c2-8 8-14 12-12s-2 10-8 14z" fill="${U('f')}" stroke="#9A8AB8" stroke-width=".8"/><path d="M49 17c2-4 5-7 7-6s-1 5-4 7z" fill="#FFC2DA"/></g>
      <path d="M28 62c0-10 4-18 14-18s14 8 14 18z" fill="${U('c')}" stroke="#2A1650" stroke-width="1"/><path d="M42 44v18" stroke="#FFD23F" stroke-width="1"/>${[[34, 52], [50, 56], [38, 59]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9" fill="#FFE36E"/>`).join('')}
      <circle cx="42" cy="31" r="13" fill="${U('f')}" stroke="#9A8AB8" stroke-width=".8"/>${cuteEye(37.5, 30, 2.2)}${cuteEye(46.5, 30, 2.2)}
      <ellipse cx="33.5" cy="34.5" rx="2.4" ry="1.3" fill="#FF8FB1" opacity=".7"/><ellipse cx="50.5" cy="34.5" rx="2.4" ry="1.3" fill="#FF8FB1" opacity=".7"/><path d="M41 34.6h2l-1 1.2z" fill="#E5709A"/><path d="M42 35.8q-1.6 1.6-3 .6M42 35.8q1.6 1.6 3 .6" stroke="#9A6A80" stroke-width=".7" fill="none"/>
      <path d="M58 60L64 30" stroke="#C98A4A" stroke-width="2" stroke-linecap="round"/><g class="dc-pulse"><path d="M64 22l2 5l5 .6l-4 3.4l1.2 5l-4.2-2.8l-4.2 2.8l1.2-5l-4-3.4l5-.6z" fill="#FFE36E" stroke="#C99A00" stroke-width=".6"/></g>
      <g class="dc-emb"><circle cx="70" cy="20" r="1" fill="#fff"/><circle cx="58" cy="18" r=".8" fill="#FFE36E" style="animation-delay:.5s"/></g>`,
    owl:() => `<defs>${rg('f', [[0, '#E8C8A0'], [.6, a], [1, b]], '45%', '30%')}${rg('d', [[0, '#FFF6E8'], [1, '#E8D2B0']], '50%', '40%')}</defs>${shadow(18)}
      <path d="M36 62l-2 2h4zM48 62l2 2h-4z" fill="#FFA43D"/>
      <path d="M42 10c-14 0-20 10-20 24c0 16 8 28 20 28s20-12 20-28c0-14-6-24-20-24z" fill="${U('f')}" stroke="#3A2210" stroke-width="1"/>
      ${[0, 1, 2, 3, 4].map(i => `<path d="M${34 + i * 4} ${48 + (i % 2) * 2}q2 2 4 0" stroke="#5A3A1E" stroke-width=".8" fill="none"/>`).join('')}
      <g class="dc-flip" style="transform-origin:24px 34px"><path d="M24 30c-6 8-6 18-2 24c4-4 6-12 4-20z" fill="${b}" stroke="#3A2210" stroke-width=".8"/></g>
      <path d="M54 40h14v18H54z" fill="#7A2340" stroke="#3A0A1A" stroke-width=".8" transform="rotate(-8 61 49)"/><path d="M56 41h10" stroke="#FFD23F" stroke-width="1" transform="rotate(-8 61 49)"/>
      <path d="M24 16l6 4l-2-8zM60 16l-6 4l2-8z" fill="${b}" stroke="#3A2210" stroke-width=".8"/>
      <ellipse cx="35" cy="28" rx="9" ry="9" fill="${U('d')}"/><ellipse cx="49" cy="28" rx="9" ry="9" fill="${U('d')}"/>
      <circle cx="35" cy="28" r="5" fill="#FFD23F"/><circle cx="49" cy="28" r="5" fill="#FFD23F"/><g class="dc-eye"><circle cx="35" cy="28" r="3" fill="#1A0A06"/><circle cx="49" cy="28" r="3" fill="#1A0A06"/><circle cx="36" cy="27" r="1" fill="#fff"/><circle cx="50" cy="27" r="1" fill="#fff"/></g>
      <circle cx="35" cy="28" r="7" fill="none" stroke="#3A2A1A" stroke-width="1.2"/><circle cx="49" cy="28" r="7" fill="none" stroke="#3A2A1A" stroke-width="1.2"/><path d="M42 27h0" stroke="#3A2A1A" stroke-width="1.2"/>
      <path d="M40 34l2 4l2-4z" fill="#FFA43D" stroke="#B8600A" stroke-width=".6"/>
      <path d="M28 10l14-6l14 6l-14 6z" fill="#2A1830"/><path d="M34 12v4h16v-4" fill="#2A1830"/><path class="dc-band" d="M56 10v8" stroke="#FFD23F" stroke-width="1.4"/><circle cx="56" cy="19" r="1.4" fill="#FFD23F"/>`,
    bear:() => `<defs>${rg('f', [[0, '#D8A87A'], [.6, a], [1, b]], '40%', '30%')}${lg('ar', [[0, '#E8F0FF'], [.5, '#9AA8C8'], [1, '#5A6680']])}</defs>${shadow(22)}
      <path d="M32 62v-6M52 62v-6" stroke="#3A2210" stroke-width="6" stroke-linecap="round"/>
      <path d="M24 60c-2-14 4-26 18-26s20 12 18 26z" fill="${U('f')}" stroke="#3A2210" stroke-width="1"/>
      <path d="M31 40h22l-2 14H33z" fill="${U('ar')}" stroke="#3A4460" stroke-width=".9"/><path d="M42 40v14M33 47h18" stroke="#3A4460" stroke-width=".7"/><circle cx="42" cy="47" r="2" fill="#E5484D"/>
      <g class="dc-pump"><circle cx="20" cy="48" r="6" fill="${U('f')}" stroke="#3A2210" stroke-width=".9"/><path d="M15 46h10M15 49h10" stroke="#E8E0D0" stroke-width="1.6"/></g>
      <g class="dc-pump" style="animation-delay:-.6s"><circle cx="64" cy="48" r="6" fill="${U('f')}" stroke="#3A2210" stroke-width=".9"/><path d="M59 46h10M59 49h10" stroke="#E8E0D0" stroke-width="1.6"/></g>
      <circle cx="28" cy="14" r="5" fill="${U('f')}" stroke="#3A2210" stroke-width=".9"/><circle cx="56" cy="14" r="5" fill="${U('f')}" stroke="#3A2210" stroke-width=".9"/><circle cx="28" cy="14" r="2.4" fill="#E8B89A"/><circle cx="56" cy="14" r="2.4" fill="#E8B89A"/>
      <circle cx="42" cy="24" r="14" fill="${U('f')}" stroke="#3A2210" stroke-width="1"/>
      <path d="M28 19q14-5 28 0v4q-14-5-28 0z" fill="#E5484D"/><path class="dc-band" d="M56 20q8 0 12-6M56 22q9 2 13-2" stroke="#E5484D" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M33 25l5 1.6M51 25l-5 1.6" stroke="#3A2210" stroke-width="1.4" stroke-linecap="round"/>${cuteEye(37, 28, 1.9)}${cuteEye(47, 28, 1.9)}
      <ellipse cx="42" cy="33" rx="6" ry="4.4" fill="#F0D8C0"/><ellipse cx="42" cy="31.4" rx="2.2" ry="1.5" fill="#2A1408"/><path d="M42 33v1.4M39.4 35q2.6 2 5.2 0" stroke="#2A1408" stroke-width=".9" fill="none"/>
      <path d="M48 12l4 4M50 10l3 5" stroke="#7A4A2A" stroke-width=".8" opacity=".6"/>`,
    panda:() => `<defs>${rg('f', [[0, '#FFFFFF'], [1, '#D8D8E4']], '40%', '30%')}${lg('r', [[0, '#FF6B5A'], [1, '#A8160A']])}</defs>${shadow(20)}
      <path d="M32 62v-6M52 62v-6" stroke="#1A1A22" stroke-width="6" stroke-linecap="round"/>
      <path d="M25 60c-2-14 4-24 17-24s19 10 17 24z" fill="${U('r')}" stroke="#5A0A04" stroke-width="1"/><path d="M42 36v24M36 42l6 4l6-4" stroke="#FFD23F" stroke-width="1.2" fill="none"/>${[44, 50, 56].map(y => `<path d="M40 ${y}h4" stroke="#FFD23F" stroke-width="1.4"/>`).join('')}
      <g class="dc-swing" style="transform-origin:60px 48px"><path d="M60 48L74 6" stroke="#7DBF4A" stroke-width="3" stroke-linecap="round"/><path d="M71 15l4 1M68 25l4 1M65 35l4 1" stroke="#4A8A2A" stroke-width="1"/><path d="M73 10q6-2 8 2q-5 0-8-2z" fill="#7DBF4A"/></g>
      <circle cx="21" cy="48" r="5.6" fill="#1A1A22"/><circle cx="62" cy="48" r="5.6" fill="#1A1A22"/>
      <circle cx="29" cy="12" r="5.4" fill="#1A1A22"/><circle cx="55" cy="12" r="5.4" fill="#1A1A22"/>
      <circle cx="42" cy="24" r="14.5" fill="${U('f')}" stroke="#9A9AB0" stroke-width=".8"/>
      <ellipse cx="36" cy="25" rx="4.6" ry="5.6" fill="#1A1A22" transform="rotate(20 36 25)"/><ellipse cx="48" cy="25" rx="4.6" ry="5.6" fill="#1A1A22" transform="rotate(-20 48 25)"/>
      <g class="dc-eye"><circle cx="36.6" cy="25" r="1.8" fill="#fff"/><circle cx="47.4" cy="25" r="1.8" fill="#fff"/><circle cx="37" cy="25.2" r="1" fill="#1A1A22"/><circle cx="47" cy="25.2" r="1" fill="#1A1A22"/></g>
      <path d="M32 19l6 2M52 19l-6 2" stroke="#1A1A22" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="42" cy="31" rx="2" ry="1.4" fill="#1A1A22"/><path d="M39 33.6q3 2.4 6 0" stroke="#1A1A22" stroke-width="1" fill="none"/>
      <ellipse cx="33" cy="31" rx="2" ry="1.1" fill="#FF8FB1" opacity=".6"/><ellipse cx="51" cy="31" rx="2" ry="1.1" fill="#FF8FB1" opacity=".6"/>
      <path d="M28 16q14-6 28 0" stroke="#4FC487" stroke-width="2.6" fill="none"/><path class="dc-band" d="M56 16q8 1 11-4M56 17q9 4 12 1" stroke="#4FC487" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    turtle:() => `<defs>${rg('s', [[0, '#C9B08A'], [.55, '#8A7A5A'], [1, '#4A3A2A']], '45%', '30%')}${rg('k', [[0, '#B8F0D2'], [1, b]], '40%', '30%')}</defs>${shadow(30)}
      <path d="M18 60v-6h8v6zM58 60v-6h8v6z" fill="${U('k')}" stroke="#0E3A28" stroke-width=".8"/>
      <path d="M12 56c0-22 12-38 30-38s30 16 30 38z" fill="${U('s')}" stroke="#2A1E10" stroke-width="1.2"/>
      <path d="M30 28l12-6l12 6l2 12l-14 6l-14-6zM18 46l12-6M66 46l-12-6M30 40l-6 14M54 40l6 14M42 46v10" stroke="#2A1E10" stroke-width="1" fill="none" opacity=".75"/>
      <path d="M34 22l3-10l4 7l3-12l4 11l3-6l2 10z" fill="#7A8A9A" stroke="#3A4450" stroke-width=".8"/><path d="M40 12l2-4l2 4" fill="#fff" opacity=".8"/>
      <g class="dc-pulse"><path d="M22 36l3-7l3 7l-3 3z" fill="#7EE8FF" stroke="#fff" stroke-width=".6"/><path d="M58 30l2-5l2 5l-2 2z" fill="#7EE8FF" stroke="#fff" stroke-width=".6"/></g>
      <path d="M14 54q6-3 10 0M60 54q6-3 10 0M30 24q4-2 6 0" stroke="#5DBB8A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M12 56h60" stroke="#2A1E10" stroke-width="1.6"/>
      <g class="dc-pump"><path d="M30 50c0-8 5-12 12-12s12 4 12 12c0 6-5 10-12 10s-12-4-12-10z" fill="${U('k')}" stroke="#0E3A28" stroke-width="1"/>${cuteEye(37.5, 49, 2)}${cuteEye(46.5, 49, 2)}<path d="M34 44.6l6 1.6M50 44.6l-6 1.6" stroke="#E8E0D0" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="34" cy="53" rx="2" ry="1.1" fill="#FF8FB1" opacity=".6"/><ellipse cx="50" cy="53" rx="2" ry="1.1" fill="#FF8FB1" opacity=".6"/><path d="M39 54q3 2 6 0" stroke="#0E3A28" stroke-width=".9" fill="none"/><path d="M38 57q4 4 8 0q-2 6-4 6t-4-6z" fill="#E8E0D0" opacity=".9"/></g>`,
    fox:() => `<defs>${lg('t', [[0, '#FFF3A0'], [.3, a], [1, b]])}${rg('f', [[0, '#FFE2C8'], [.5, a], [1, b]], '40%', '30%')}</defs>${shadow(20)}
      ${Array.from({length:9}, (_, i) => { const r = -80 + i * 20; return `<g class="dc-ftail" style="--r:${r}deg;--d:${-i * .15}s;transform-origin:42px 50px"><path d="M42 50c-2-10-2-22 2-32c4 6 6 14 4 24z" fill="${U('t')}" stroke="#7A2A0A" stroke-width=".6" transform="rotate(${r} 42 50)"/><circle class="dc-flk" cx="${(42 + Math.sin(r * Math.PI / 180) * 30).toFixed(1)}" cy="${(50 - Math.cos(r * Math.PI / 180) * 30).toFixed(1)}" r="2.4" fill="#FFE36E" opacity=".9"/></g>`; }).join('')}
      <path d="M30 62c-2-10 2-18 12-18s14 8 12 18z" fill="${U('f')}" stroke="#7A2A0A" stroke-width="1"/><path d="M36 48c2 6 4 10 6 10s4-4 6-10c-4 2-8 2-12 0z" fill="#FFF6EE"/>
      <path d="M27 24l1-14l10 8zM57 24l-1-14l-10 8z" fill="${U('f')}" stroke="#7A2A0A" stroke-width=".9"/><path d="M29.6 19l.6-6l4 4zM54.4 19l-.6-6l-4 4z" fill="#2A1408"/>
      <path d="M26 28c0-8 7-12 16-12s16 4 16 12c0 6-6 12-16 14c-10-2-16-8-16-14z" fill="${U('f')}" stroke="#7A2A0A" stroke-width="1"/><path d="M33 34c3 4 6 6 9 7c3-1 6-3 9-7c-6 2-12 2-18 0z" fill="#FFF6EE"/>
      <path d="M31 26q3-2 6 0M47 26q3-2 6 0" stroke="#C9301A" stroke-width="1.4" fill="none"/><g class="dc-eye"><path d="M32 28q3-2.4 6 0q-3 1.6-6 0zM46 28q3-2.4 6 0q-3 1.6-6 0z" fill="#FFD23F"/><circle cx="35" cy="28" r=".9" fill="#2A1408"/><circle cx="49" cy="28" r=".9" fill="#2A1408"/></g>
      <path d="M40.6 35h2.8l-1.4 1.6z" fill="#2A1408"/><path d="M42 21l-1.6 3h3.2z" fill="#C9301A"/>`,
    bat:() => `<defs>${rg('bd', [[0, '#B49AE8'], [.5, a], [1, b]], '40%', '30%')}${lg('w', [[0, '#7A5AC8'], [1, '#1E1040']])}${rg('mo', [[0, '#FFF6D8'], [1, '#E8D08A']], '40%', '40%')}</defs>
      <circle cx="62" cy="16" r="10" fill="${U('mo')}" opacity=".85"/><circle cx="66" cy="13" r="9" fill="#120A2A" opacity=".0"/>${shadow(14)}
      <g class="dc-bwl" style="transform-origin:34px 34px"><path d="M34 34C26 18 12 12 0 16c5 2 7 7 6 12c4-4 9-3 10 2c3-5 8-5 10 0c2-4 6-4 8-1z" fill="${U('w')}" stroke="#0E0620" stroke-width=".9"/><path d="M33 33L6 20M33 33l-17 0M33 33l-9 2" stroke="#B49AE8" stroke-width=".6" opacity=".6"/></g>
      <g class="dc-bwr" style="transform-origin:50px 34px"><path d="M50 34C58 18 72 12 84 16c-5 2-7 7-6 12c-4-4-9-3-10 2c-3-5-8-5-10 0c-2-4-6-4-8-1z" fill="${U('w')}" stroke="#0E0620" stroke-width=".9"/><path d="M51 33L78 20M51 33h17M51 33l9 2" stroke="#B49AE8" stroke-width=".6" opacity=".6"/></g>
      <path d="M32 26l-4-13l9 8zM52 26l4-13l-9 8z" fill="${U('bd')}" stroke="#0E0620" stroke-width=".9"/><path d="M32.4 22l-1.6-6l3.6 3.4zM51.6 22l1.6-6l-3.6 3.4z" fill="#FF8FB8"/>
      <ellipse cx="42" cy="38" rx="12.5" ry="13.5" fill="${U('bd')}" stroke="#0E0620" stroke-width="1"/><path d="M34 44q8 6 16 0q-2 6-8 7q-6-1-8-7z" fill="#D8C8F8" opacity=".55"/>
      <path d="M33 31l6 2M51 31l-6 2" stroke="#0E0620" stroke-width="1.4" stroke-linecap="round"/>${glowEye(37.5, 35, 2.2, '#FF3B4A')}${glowEye(46.5, 35, 2.2, '#FF3B4A')}
      <path d="M38 41.5q4 2.6 8 0" stroke="#0E0620" stroke-width="1" fill="none"/><path d="M39 41.8l1 3l1-2.6M43 41.8l1 2.6l1-3" fill="#fff" stroke="#0E0620" stroke-width=".3"/>
      <path d="M37 51l-2 5l3-1M47 51l2 5l-3-1" stroke="#0E0620" stroke-width="1.4" fill="none" stroke-linecap="round"/><path d="M36 30q3-4 6-4" stroke="#fff" stroke-width="1" opacity=".4" fill="none"/>`,
    mage:() => `<defs>${lg('r', [[0, a], [.6, b], [1, '#05020D']])}${rg('o', [[0, '#fff'], [.5, '#C9A2FF'], [1, '#6A3FB8']], '50%', '50%')}</defs>
      <ellipse class="dc-dash" cx="42" cy="62" rx="26" ry="5" fill="none" stroke="#C9A2FF" stroke-width="1.2" stroke-dasharray="3 2" opacity=".85"/>${shadow(20)}
      <path d="M42 6C30 14 24 30 20 62h44C60 30 54 14 42 6z" fill="${U('r')}" stroke="#0A0418" stroke-width="1"/>
      <path d="M42 6c-4 6-6 10-6 14" stroke="#7E5BC9" stroke-width="1" fill="none" opacity=".7"/><path d="M26 58q16-6 32 0" stroke="#FFD23F" stroke-width="1.4" fill="none"/>${[[30, 50], [54, 48], [42, 56]].map(([x, y]) => `<path d="M${x} ${y - 2}l.8 1.4l1.4.6l-1.4.6l-.8 1.4l-.8-1.4l-1.4-.6l1.4-.6z" fill="#FFE36E"/>`).join('')}
      <path d="M42 18c-7 0-11 5-11 12s4 11 11 11s11-4 11-11s-4-12-11-12z" fill="#05020D"/>${glowEye(37.5, 29, 2, '#C9A2FF')}${glowEye(46.5, 29, 2, '#C9A2FF')}<path d="M38 35q4 2 8 0" stroke="#7E5BC9" stroke-width=".8" fill="none" opacity=".8"/>
      <g class="dc-bookb"><path d="M10 40l8-4l8 4v10l-8-4l-8 4z" fill="#7A2340" stroke="#3A0A1A" stroke-width=".8"/><path d="M18 36v10" stroke="#FFD23F" stroke-width=".8"/><path d="M12 44l4-2M20 42l4 2" stroke="#FFD6EA" stroke-width=".6"/></g>
      <path d="M66 64V24" stroke="#5A3A1E" stroke-width="2.6" stroke-linecap="round"/><path d="M60 24q6-8 12 0q-6-3-12 0z" fill="#5A3A1E"/>
      <g class="dc-pulse"><circle cx="66" cy="18" r="6" fill="${U('o')}" stroke="#fff" stroke-width=".8"/><circle cx="66" cy="18" r="10" fill="#C9A2FF" opacity=".25"/></g>`,
    wisp:() => `<defs>${rg('o', [[0, '#FFE36E'], [.6, '#FF8A3D'], [1, '#C9301A']], '50%', '70%')}${rg('i', [[0, '#fff'], [.5, '#FFF3B0'], [1, '#FFB547']], '50%', '65%')}</defs>${shadow(12)}
      <g class="dc-flk" style="transform-origin:42px 62px"><path d="M42 62c-14 0-20-10-17-20c3-8 9-11 9-21c6 4 7 11 7 11c2-9 9-14 9-23c10 9 16 19 15 32c-1 13-9 21-23 21z" fill="${U('o')}"/>
      <path d="M42 60c-8 0-12-6-10-12c2-5 5-6 5-12c4 4 5 8 5 8c1-4 4-7 5-10c5 6 7 11 6 16c0 6-4 10-11 10z" fill="${U('i')}"/></g>
      ${cuteEye(37.5, 49, 2.2)}${cuteEye(46.5, 49, 2.2)}<ellipse cx="34" cy="53" rx="2.4" ry="1.4" fill="#FF6B8B" opacity=".6"/><ellipse cx="50" cy="53" rx="2.4" ry="1.4" fill="#FF6B8B" opacity=".6"/><path d="M39.5 54q2.5 2.4 5 0" stroke="#7A2B0A" stroke-width="1.3" fill="none" stroke-linecap="round"/>
      <g class="dc-emb">${[[22, 40], [64, 36], [28, 22], [60, 18]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#FFD23F" style="animation-delay:${i * .35}s"/>`).join('')}</g>`,
    slime:() => `<defs>${rg('s', [[0, '#E6FFD9'], [.35, a], [1, b]], '38%', '28%')}</defs>${shadow(26)}
      <path d="M12 58c0-18 12-34 30-34s30 16 30 34c0 5-8 7-30 7s-30-2-30-7z" fill="${U('s')}" stroke="${b}" stroke-width="1.2"/>
      <circle cx="56" cy="46" r="3" fill="#fff" opacity=".35"/><circle cx="26" cy="52" r="2" fill="#fff" opacity=".35"/><circle cx="60" cy="54" r="1.6" fill="#fff" opacity=".3"/>
      <ellipse cx="30" cy="34" rx="8" ry="4.4" fill="#fff" opacity=".65" transform="rotate(-25 30 34)"/><circle cx="38" cy="30" r="1.8" fill="#fff" opacity=".7"/>
      <path class="dc-drip" d="M64 58c0 5 2 9 0 9s-3-5-2-9z" fill="${a}"/>
      ${cuteEye(34, 46, 3)}${cuteEye(50, 46, 3)}<ellipse cx="29" cy="52" rx="3" ry="1.6" fill="#FF8FB1" opacity=".5"/><ellipse cx="55" cy="52" rx="3" ry="1.6" fill="#FF8FB1" opacity=".5"/><path d="M37 53q5 4 10 0" stroke="${b}" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      <path d="M42 24c-2-6 0-10 4-12c-1 4 1 7 3 8" fill="${a}" stroke="${b}" stroke-width="1"/>`,
    wolf:() => `<defs>${lg('f', [[0, a], [.6, b], [1, '#2A0A10']])}${lg('m', A.mane ? [[0, A.mane[0]], [.45, A.mane[1]], [1, A.mane[2]]] : [[0, '#FFFFFF'], [.35, a], [1, b]])}${rg('c', [[0, '#FFF6EE'], [1, '#D8C0B0']], '50%', '30%')}</defs>${shadow(22)}
      <g class="dc-tail" style="transform-origin:58px 54px"><path d="M58 54c10-2 16-10 16-22c4 8 4 18-2 24c-4 4-10 4-14 2z" fill="${U('f')}" stroke="#1A0A10" stroke-width=".9"/><path d="M70 30c2 4 2 8 0 12" stroke="${a}" stroke-width="2" fill="none" opacity=".7"/></g>
      <path d="M24 62c-2-12 2-22 10-26h16c8 4 12 14 10 26z" fill="${U('f')}" stroke="#1A0A10" stroke-width="1"/>
      <path d="M33 62V48c0-3 2-5 4-5s4 2 4 5v14zM43 62V48c0-3 2-5 4-5s4 2 4 5v14z" fill="${U('f')}" stroke="#1A0A10" stroke-width=".9"/><path d="M32 62h10M42 62h10" stroke="#1A0A10" stroke-width="1.6" stroke-linecap="round"/><path d="M35 60v2M38 60v2M45 60v2M48 60v2" stroke="#1A0A10" stroke-width=".7"/>
      <path d="M34 40c2 6 5 10 8 10s6-4 8-10c-4 2-12 2-16 0z" fill="${U('c')}"/>
      <g class="dc-flk" style="transform-origin:42px 40px"><path d="M20 40l6-6l-2-6l7 2l3-7l4 5l4-6l4 6l4-5l3 7l7-2l-2 6l6 6l-8 2c-4 4-10 6-18 6s-14-2-18-6z" fill="${U('m')}" opacity=".95"/></g>
      <path d="M28 18l3-14l8 11zM56 18l-3-14l-8 11z" fill="${U('f')}" stroke="#1A0A10" stroke-width=".9"/><path d="M30.4 14l1.4-6l3.6 5zM53.6 14l-1.4-6l-3.6 5z" fill="#FF8FB8"/>
      <path d="M26 22c2-6 8-9 16-9s14 3 16 9c1 6-1 11-4 14l-12 4l-12-4c-3-3-5-8-4-14z" fill="${U('f')}" stroke="#1A0A10" stroke-width="1"/>
      <path d="M34 30c0-2 4-3 8-3s8 1 8 3c0 5-3 9-8 9s-8-4-8-9z" fill="${U('c')}" stroke="#1A0A10" stroke-width=".7"/>
      <path d="M28 24l7 3M56 24l-7 3" stroke="#1A0A10" stroke-width="2" stroke-linecap="round"/>${glowEye(34.6, 26, 2, e)}${glowEye(49.4, 26, 2, e)}
      <ellipse cx="42" cy="30.6" rx="2.6" ry="1.8" fill="#1A0A06"/><circle cx="41.2" cy="30" r=".6" fill="#fff"/><path d="M42 32.4v2M38 35q4 3 8 0" stroke="#1A0A06" stroke-width="1.1" fill="none"/><path d="M38.8 35.2l.9 2.4l.9-2M43.4 35.4l.9 2l.9-2.4" fill="#fff"/>
      <path d="M26 30l-5 1l4 3M58 30l5 1l-4 3" fill="${U('f')}" stroke="#1A0A10" stroke-width=".6"/>`,
    ghost:() => `<defs>${rg('g', [[0, '#ffffff', .98], [.6, a, .9], [1, b, .85]], '45%', '30%')}</defs>${shadow(16)}
      <g class="dc-ghw"><path d="M22 60V36c0-13 9-21 20-21s20 8 20 21v24l-5-5l-5 6l-5-6l-5 6l-5-6l-5 6l-5-6z" fill="${U('g')}" stroke="${b}" stroke-width="1"/></g>
      <path d="M22 40c-6 2-10 6-10 10c4-2 7-2 10-1M62 40c6 2 10 6 10 10c-4-2-7-2-10-1" fill="${U('g')}" stroke="${b}" stroke-width=".8"/>
      <g class="dc-swirl"><path d="M6 24q14-10 26-2M54 16q14-8 26 4M8 54q10-6 14 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".75" stroke-linecap="round"/></g>
      <ellipse cx="35" cy="34" rx="3.4" ry="4.6" fill="#0E2A1E"/><ellipse cx="49" cy="34" rx="3.4" ry="4.6" fill="#0E2A1E"/>${glowEye(35, 35, 1.4, '#7CF2A8')}${glowEye(49, 35, 1.4, '#7CF2A8')}<ellipse cx="42" cy="45" rx="3.4" ry="4" fill="#0E2A1E"/>`,
    knight:() => `<defs>${lg('ar', [[0, '#8A7AA8'], [1, '#2E2448']])}${lg('bn', [[0, '#FFFFFF'], [1, '#C9C2B0']])}${lg('bl', [[0, '#fff'], [1, '#9FB6D8']], 1, 0)}</defs>${shadow(22)}
      <g class="dc-glint"><path d="M64 4l4 4v40h-6V8z" fill="${U('bl')}" stroke="#fff" stroke-width=".6"/><path d="M58 48h14l-2 3H60z" fill="#C9A227"/><rect x="63.6" y="51" width="2.8" height="8" fill="#5B3A1E"/></g>
      <path d="M14 62c2-12 10-20 28-20s26 8 28 20z" fill="${U('ar')}" stroke="#120826" stroke-width="1"/><path d="M14 46c-2-6 2-10 8-10l6 8zM70 46c2-6-2-10-8-10l-6 8z" fill="${U('ar')}" stroke="#120826" stroke-width=".9"/><path d="M42 44v18M30 50l12 4l12-4" stroke="#B48BF0" stroke-width="1.2" fill="none"/>
      <path d="M27 30c0-12 7-18 15-18s15 6 15 18v8c0 6-7 9-15 9s-15-3-15-9z" fill="${U('bn')}" stroke="#4A3A5A" stroke-width="1"/>
      <path d="M25 26c2-10 9-16 17-16s15 6 17 16l-2 6H27z" fill="${U('ar')}" stroke="#120826" stroke-width="1"/><path d="M27 29h30v5H27z" fill="#120826"/>${glowEye(35, 31.5, 1.6, '#FF3B4A')}${glowEye(49, 31.5, 1.6, '#FF3B4A')}
      <path d="M34 42h16M36 42v3M40 42v3M44 42v3M48 42v3" stroke="#4A3A5A" stroke-width="1.2"/><path class="dc-plume" d="M42 10c-2-6 2-10 8-10c-3 2-4 5-3 8" fill="#E5484D"/>
      <path d="M16 40c0-6 6-8 10-6l-2 16c-6 0-8-4-8-10z" fill="#5B4A8A" stroke="#120826" stroke-width=".8"/>`,
    golem:() => `<defs>${lg('r', [[0, '#B8AEA2'], [1, b]])}${rg('c', [[0, '#fff'], [.4, '#7EE8FF'], [1, '#1F6FB0']], '50%', '50%')}</defs>${shadow(26)}
      <path d="M8 34c0-6 6-8 10-6l4 22c-2 6-12 6-14 0z" fill="${U('r')}" stroke="#3A332D" stroke-width="1"/><path d="M76 34c0-6-6-8-10-6l-4 22c2 6 12 6 14 0z" fill="${U('r')}" stroke="#3A332D" stroke-width="1"/>
      <path d="M8 50c0-4 4-6 8-6s8 2 8 6s-4 8-8 8s-8-4-8-8zM60 50c0-4 4-6 8-6s8 2 8 6s-4 8-8 8s-8-4-8-8z" fill="${b}" stroke="#3A332D" stroke-width="1" class="dc-pump"/>
      <path d="M22 26l6-4h28l6 4v28l-6 6H28l-6-6z" fill="${U('r')}" stroke="#3A332D" stroke-width="1.2"/><path d="M28 30l6 6l-3 7M56 48l-6-2l-2 7M50 28l-4 5" stroke="#3A332D" stroke-width="1.1" fill="none"/>
      <path d="M26 24c4-4 10-2 12 0M48 24c4-2 8-2 10 2" stroke="#6FBF5A" stroke-width="3" stroke-linecap="round"/>
      <path d="M31 8h22l3 6v10l-4 4H32l-4-4V14z" fill="${U('r')}" stroke="#3A332D" stroke-width="1.1"/>${glowEye(36.5, 17, 2, '#7EE8FF')}${glowEye(47.5, 17, 2, '#7EE8FF')}
      <g class="dc-pulse"><circle cx="42" cy="40" r="11" fill="#7EE8FF" opacity=".25"/><path d="M42 33l6 7l-6 7l-6-7z" fill="${U('c')}" stroke="#fff" stroke-width=".8"/></g>
      <path d="M33 48l5 3M51 48l-5 3M42 52v4" stroke="#7EE8FF" stroke-width="1.2" opacity=".8"/>`,
    jelly:() => `<defs>${rg('j', [[0, '#ffffff', .95], [.5, a, .85], [1, b, .9]], '45%', '25%')}</defs>${shadow(16)}
      <g class="dc-tent">${[24, 32, 40, 48, 56].map((x, i) => `<path d="M${x + 2} 38q${i % 2 ? 6 : -6} 8 0 14t0 12" stroke="${a}" stroke-width="${i === 2 ? 3 : 2.2}" fill="none" stroke-linecap="round" opacity=".85" style="animation-delay:${i * .15}s"/>`).join('')}</g>
      <path d="M18 38c0-15 11-24 24-24s24 9 24 24c-4 4-8-2-12 1c-4 3-8-2-12 1c-4-3-8 2-12-1c-4-3-8 3-12-1z" fill="${U('j')}" stroke="${b}" stroke-width="1"/>
      <path d="M26 32q16-10 32 0" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6"/>${[[30, 30], [42, 26], [54, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#B5F1FF"/>`).join('')}
      <ellipse cx="32" cy="22" rx="7" ry="3" fill="#fff" opacity=".6" transform="rotate(-15 32 22)"/>${cuteEye(36, 33, 2.2)}${cuteEye(48, 33, 2.2)}<path d="M40 37q2 1.6 4 0" stroke="#1E2A5A" stroke-width="1" fill="none"/>`,
    mask:() => `<defs>${lg('m', [[0, '#FF6B6B'], [.5, a], [1, b]])}${lg('h', [[0, '#F2E6D2'], [1, '#6E5A46']], 1, 1)}${lg('fl', [[0, '#C9A2FF'], [1, '#4E2C94', 0]], 0, 0)}</defs>
      <g class="dc-flk" style="transform-origin:42px 60px" opacity=".8"><path d="M12 62c-2-16 6-22 4-34c6 8 6 14 10 14c-2-10 4-20 2-30c8 10 8 22 10 26M72 62c2-16-6-22-4-34c-6 8-6 14-10 14c2-10-4-20-2-30c-8 10-8 22-10 26" fill="#8A5CD8" opacity=".6"/></g>
      <path d="M24 18C18 12 16 4 18 0c4 6 8 8 12 10zM60 18c6-6 8-14 6-18c-4 6-8 8-12 10z" fill="${U('h')}" stroke="#3A2A1A" stroke-width=".8"/>
      <path d="M22 20c4-6 12-9 20-9s16 3 20 9c3 14-1 30-8 37c-4 4-8 6-12 6s-8-2-12-6c-7-7-11-23-8-37z" fill="${U('m')}" stroke="#3B1030" stroke-width="1.2"/>
      <path d="M30 18q12-6 24 0M28 24q14 4 28 0" stroke="#FFD23F" stroke-width="1.2" fill="none" opacity=".85"/><path d="M42 14v8M36 50q6 3 12 0" stroke="#FFD23F" stroke-width="1"/>
      <path d="M27 32l12 4l-2 5l-11-3zM57 32l-12 4l2 5l11-3z" fill="#120826"/>${glowEye(33, 36, 1.8, '#FFE36E')}${glowEye(51, 36, 1.8, '#FFE36E')}
      <path d="M31 47q11 9 22 0q-11 5-22 0z" fill="#120826"/><path d="M35 48.6l2 3.4l2-2.6l2 2.8l2-2.8l2 2.6l2-3.4" fill="#fff"/><circle cx="42" cy="26" r="2.4" fill="#7EE8FF" stroke="#FFD23F" stroke-width=".8" class="dc-pulse"/>`,
    eagle:() => `<defs>${lg('w', [[0, a], [1, b]])}${lg('h', [[0, '#fff'], [1, '#D8DCE8']])}</defs>
      <g class="dc-bwl" style="transform-origin:36px 34px"><path d="M36 34L2 14c4 12 8 18 16 22c-6 2-12 2-16 0c8 8 18 10 28 8z" fill="${U('w')}" stroke="#121E3A" stroke-width=".8"/><path d="M34 35L8 20M33 37L10 30M32 39L14 38" stroke="#9FB6FF" stroke-width=".7" opacity=".8"/></g>
      <g class="dc-bwr" style="transform-origin:48px 34px"><path d="M48 34L82 14c-4 12-8 18-16 22c6 2 12 2 16 0c-8 8-18 10-28 8z" fill="${U('w')}" stroke="#121E3A" stroke-width=".8"/><path d="M50 35L76 20M51 37L74 30M52 39L70 38" stroke="#9FB6FF" stroke-width=".7" opacity=".8"/></g>
      <path d="M33 34c-2 12 2 24 9 28c7-4 11-16 9-28c-4-4-14-4-18 0z" fill="${U('w')}" stroke="#121E3A" stroke-width="1"/><path d="M36 42l6 3l6-3M36 48l6 3l6-3" stroke="#9FB6FF" stroke-width=".8" fill="none"/>
      <path d="M34 24c0-6 4-10 8-10s8 4 8 10s-4 10-8 10s-8-4-8-10z" fill="${U('h')}" stroke="#8A90A8" stroke-width=".8"/><path d="M40 26l2 0l5 3l-5 3l-2-1z" fill="#FFC93C" stroke="#B87A00" stroke-width=".6"/>
      <path d="M36 21l4 2M48 21l-4 2" stroke="#121E3A" stroke-width="1.6" stroke-linecap="round"/>${glowEye(38.4, 24, 1.3, '#FFC93C')}${glowEye(45.6, 24, 1.3, '#FFC93C')}
      <path class="dc-zapb" d="M62 6l-6 10h6l-6 10" stroke="#FFE36E" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`,
    crab:() => `<defs>${rg('c', [[0, '#FFF0B0'], [.5, a], [1, b]], '40%', '30%')}</defs>${shadow(24)}
      <path d="M22 54l-10 8M28 56l-6 9M62 54l10 8M56 56l6 9" stroke="${b}" stroke-width="3.4" stroke-linecap="round"/>
      <g class="dc-clawl" style="transform-origin:22px 42px"><path d="M22 42c-12-2-18-14-12-22c2 8 8 8 10 4c2 6-2 10 2 18z" fill="${U('c')}" stroke="${b}" stroke-width="1"/><path d="M12 22c4-4 10-4 12 2" stroke="${b}" stroke-width="1" fill="none"/></g>
      <g class="dc-clawr" style="transform-origin:62px 42px"><path d="M62 42c12-2 18-14 12-22c-2 8-8 8-10 4c-2 6 2 10-2 18z" fill="${U('c')}" stroke="${b}" stroke-width="1"/><path d="M72 22c-4-4-10-4-12 2" stroke="${b}" stroke-width="1" fill="none"/></g>
      <ellipse cx="42" cy="46" rx="22" ry="14" fill="${U('c')}" stroke="${b}" stroke-width="1.2"/><path d="M26 44q16-10 32 0M30 50q12-6 24 0" stroke="${b}" stroke-width="1" fill="none" opacity=".6"/><circle cx="42" cy="42" r="3" fill="#E5484D" stroke="#fff" stroke-width=".8"/>
      <path d="M36 34v-8M48 34v-8" stroke="${b}" stroke-width="2"/>${cuteEye(36, 24, 2.6)}${cuteEye(48, 24, 2.6)}<ellipse cx="33" cy="40" rx="7" ry="3" fill="#fff" opacity=".45"/><path d="M38 52q4 2 8 0" stroke="${b}" stroke-width="1.2" fill="none"/>`,
    dragon:() => `<defs>${lg('s', [[0, '#ffffff', .25], [.15, a], [1, b]], .3, 1)}${lg('w', [[0, a], [1, b]], 1, 1)}${lg('h', [[0, '#F2E6D2'], [1, '#7A6A56']])}${rg('mo', [[0, '#fff'], [.4, e], [1, b]], '50%', '40%')}</defs>
      <g class="dc-bwl" style="transform-origin:32px 32px"><path d="M32 32L2 6c2 14 4 24 14 32c-8 2-14 0-16-2c6 10 18 14 30 10z" fill="${U('w')}" stroke="#05020D" stroke-width=".9"/><path d="M30 33L6 12M28 35L10 26M27 38L6 36" stroke="${e}" stroke-width=".6" opacity=".5"/></g>
      <g class="dc-bwr" style="transform-origin:52px 32px"><path d="M52 32L82 6c-2 14-4 24-14 32c8 2 14 0 16-2c-6 10-18 14-30 10z" fill="${U('w')}" stroke="#05020D" stroke-width=".9"/><path d="M54 33L78 12M56 35L74 26M57 38L78 36" stroke="${e}" stroke-width=".6" opacity=".5"/></g>
      <path d="M27 17l-7-13l12 8M57 17l7-13l-12 8" fill="${U('h')}" stroke="#3A2A1A" stroke-width=".7"/><path d="M24 24l-8-2l7 6M60 24l8-2l-7 6" fill="${U('h')}"/>
      <path d="M25 20c4-7 10-9 17-9s13 2 17 9c4 9 2 19-4 25l-4 14H33l-4-14c-6-6-8-16-4-25z" fill="${U('s')}" stroke="#05020D" stroke-width="1.1"/>
      <path d="M34 22l8 3l8-3M32 28l10 3l10-3" stroke="#05020D" stroke-width=".8" fill="none" opacity=".5"/><path d="M27 31l9 3M57 31l-9 3" stroke="#05020D" stroke-width="2.2" stroke-linecap="round"/>
      ${glowEye(35, 35, 2.4)}${glowEye(49, 35, 2.4)}<path d="M30 47l12 18l12-18c-6 4-18 4-24 0z" fill="${U('mo')}"/><path d="M33 48l2 5l2-4l2 5l2-4l2 5l2-4l2 5l2-5" fill="#fff"/>
      <g class="dc-smoke2"><circle cx="38" cy="42" r="1.4" fill="#fff" opacity=".5"/><circle cx="46" cy="42" r="1.4" fill="#fff" opacity=".5"/></g>`,
    robot:() => `<defs>${lg('m', [[0, '#ffffff'], [.4, a], [1, b]], .3, 1)}${rg('c', [[0, '#fff'], [.4, e], [1, '#1F6FB0']], '50%', '50%')}</defs>${shadow(22)}
      <g class="dc-pump"><path d="M10 34h10v18H12q-4 0-4-4z" fill="${U('m')}" stroke="#2A3A6A" stroke-width="1"/><circle cx="14" cy="54" r="4" fill="#4A5A8A"/></g><g class="dc-pump" style="animation-delay:-.6s"><path d="M74 34H64v18h8q4 0 4-4z" fill="${U('m')}" stroke="#2A3A6A" stroke-width="1"/><path d="M70 52l6 6l-4 2z" fill="#FFD23F"/></g>
      <path d="M22 32h40l-2 24H24z" fill="${U('m')}" stroke="#2A3A6A" stroke-width="1.2"/><path d="M28 40h28M30 48h24" stroke="#9FB6FF" stroke-width="1"/><g class="dc-pulse"><circle cx="42" cy="44" r="6" fill="${U('c')}" stroke="#fff" stroke-width="1"/></g>
      <path d="M30 56h8v7h-8zM46 56h8v7h-8z" fill="#4A5A8A"/><g class="dc-flk" style="transform-origin:42px 66px"><path d="M31 63l3 4l3-4M47 63l3 4l3-4" fill="#FFB547"/></g>
      <rect x="26" y="8" width="32" height="24" rx="6" fill="${U('m')}" stroke="#2A3A6A" stroke-width="1.2"/><rect x="29" y="14" width="26" height="9" rx="4.5" fill="#0A1A3A"/>${glowEye(36, 18.5, 2, e)}${glowEye(48, 18.5, 2, e)}
      <path d="M36 27h12" stroke="#2A3A6A" stroke-width="1.4" stroke-linecap="round"/><path d="M42 8V2" stroke="#2A3A6A" stroke-width="1.4"/><circle cx="42" cy="2" r="2" fill="#E5484D" class="dc-pulse"/><circle cx="26" cy="20" r="3" fill="#9FB6FF" stroke="#2A3A6A"/><circle cx="58" cy="20" r="3" fill="#9FB6FF" stroke="#2A3A6A"/>`,
    lion:() => `<defs>${rg('mn', [[0, '#FFF3B0'], [.5, a], [1, b]], '50%', '50%')}${rg('f', [[0, '#FFF6D8'], [1, '#E8B860']], '45%', '35%')}</defs>${shadow(22)}
      <g class="dc-rays" style="transform-origin:42px 30px">${Array.from({length:16}, (_, i) => { const t = i * Math.PI / 8; return `<path d="M${(42 + Math.cos(t) * 14).toFixed(1)} ${(30 + Math.sin(t) * 14).toFixed(1)}L${(42 + Math.cos(t + .2) * 27).toFixed(1)} ${(30 + Math.sin(t + .2) * 27).toFixed(1)}L${(42 + Math.cos(t + .4) * 15).toFixed(1)} ${(30 + Math.sin(t + .4) * 15).toFixed(1)}z" fill="${U('mn')}" stroke="${b}" stroke-width=".6"/>`; }).join('')}</g>
      <path d="M26 64c0-10 6-18 16-18s16 8 16 18z" fill="${U('f')}" stroke="${b}" stroke-width="1"/><circle cx="42" cy="30" r="15" fill="${U('f')}" stroke="${b}" stroke-width="1"/><circle cx="30" cy="18" r="4" fill="${U('f')}" stroke="${b}" stroke-width=".8"/><circle cx="54" cy="18" r="4" fill="${U('f')}" stroke="${b}" stroke-width=".8"/>
      ${glowEye(36, 28, 1.8, '#C98A14')}${glowEye(48, 28, 1.8, '#C98A14')}<path d="M33 23l5 2M51 23l-5 2" stroke="#7A4A00" stroke-width="1.6" stroke-linecap="round"/><path d="M39 34h6l-3 3z" fill="#7A3A1E"/><path d="M42 37v2M38 40q4 3 8 0" stroke="#7A3A1E" stroke-width="1.2" fill="none"/>
      <path d="M31 12l3-7l4 5l4-7l4 7l4-5l3 7z" fill="#FFD23F" stroke="#B8860B" stroke-width=".8"/><circle cx="42" cy="6" r="1.4" fill="#E5484D"/>`,
  };
  /* ทีมสัตว์เทพใช้รูปเดิมจากชุดแรก */
  return (A.under || '') + (D[A.m] ? D[A.m]() : dcMonArtOld(A, el)) + (A.over || '');
}

/* ---------- น้องรถไฟแต่ละตัวมีของประจำตัว ---------- */
const DC_KIT = {
  t01:{back:'<path d="M62 46l8-26" stroke="#8C6A3E" stroke-width="3" stroke-linecap="round"/><path class="dc-flk" style="transform-origin:70px 20px" d="M70 22c-5 0-7-4-5-8c1-3 4-4 4-8c3 3 6 6 6 10c0 4-2 6-5 6z" fill="#FF8A3D"/><path d="M70 20c-2 0-3-2-2-3c1-2 2-2 2-4c2 2 3 3 3 5s-1 2-3 2z" fill="#FFE36E"/>'},
  t02:{front:'<g class="dc-emb">' + [[16, 44], [68, 40], [20, 20], [66, 16]].map(([x, y], i) => `<path style="animation-delay:${i * .3}s" d="M${x} ${y - 4}c2 3 3 5 3 6a3 3 0 0 1-6 0c0-1 1-3 3-6z" fill="#9ED8FF" stroke="#fff" stroke-width=".6"/>`).join('') + '</g>'},
  t03:{back:'<g class="dc-spinp" style="transform-origin:42px 6px"><path d="M42 6l-14-3l14 1zM42 6l14 3l-14-1z" fill="#8FE0B0" stroke="#2E9663" stroke-width=".6"/></g><path d="M42 6v6" stroke="#2E9663" stroke-width="1.4"/>'},
  t04:{back:'<g class="dc-rays" style="transform-origin:42px 30px">' + Array.from({length:12}, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(42 + Math.cos(a) * 26).toFixed(1)} ${(30 + Math.sin(a) * 26).toFixed(1)}L${(42 + Math.cos(a) * 31).toFixed(1)} ${(30 + Math.sin(a) * 31).toFixed(1)}" stroke="#FFE36E" stroke-width="2.6" stroke-linecap="round"/>`; }).join('') + '</g>'},
  t05:{front:'<path d="M66 30v6" stroke="#8C6A3E" stroke-width="1.2"/><rect x="62" y="36" width="8" height="11" rx="3" fill="#FFE36E" stroke="#C9541A" stroke-width="1"/><circle cx="66" cy="41.5" r="6" fill="#FFE36E" opacity=".35" class="dc-pulse"/>'},
  t06:{back:'<path d="M8 50c10-6 30-30 46-32c4 0 2 4-2 8c-14 12-32 26-44 24z" fill="#FFD66E" stroke="#C99A1E" stroke-width="1"/><path d="M14 46c10-6 26-20 36-24" stroke="#E5484D" stroke-width="1.6"/>'},
  t07:{back:'<g class="dc-wl" style="transform-origin:26px 34px"><ellipse cx="14" cy="30" rx="13" ry="4" fill="#CDEBFF" stroke="#3F7FB8" stroke-width=".8" transform="rotate(-20 14 30)"/></g><g class="dc-wr" style="transform-origin:58px 34px"><ellipse cx="70" cy="30" rx="13" ry="4" fill="#CDEBFF" stroke="#3F7FB8" stroke-width=".8" transform="rotate(20 70 30)"/></g>'},
  t08:{front:'<path d="M60 52c6 0 10-4 12-10" stroke="#E5484D" stroke-width="3.4" fill="none" stroke-linecap="round"/><rect x="69" y="36" width="5" height="8" rx="1.4" fill="#C9C2D8" transform="rotate(20 71 40)"/><g class="dc-emb"><circle cx="76" cy="32" r="1.6" fill="#9ED8FF"/><circle cx="79" cy="28" r="1.3" fill="#9ED8FF" style="animation-delay:.3s"/></g>'},
  t09:{front:'<path d="M14 58V30" stroke="#8C6A3E" stroke-width="1.8"/><path class="dc-flagw" d="M14 30l14 4l-14 5z" fill="#E5484D"/><circle cx="64" cy="48" r="3.4" fill="#C9C2D8" stroke="#6A7A90" stroke-width=".8"/><path d="M64 44.6v-5" stroke="#E5484D" stroke-width="1.2"/>'},
  t10:{back:'<path d="M18 22l-10 10h8l-8 12M66 22l10 10h-8l8 12" stroke="#FFE36E" stroke-width="2.6" fill="none" stroke-linejoin="round" class="dc-zapb"/>'},
  t11:{back:'<rect x="36" y="0" width="12" height="10" rx="2" fill="#4A4250" stroke="#2A2430" stroke-width=".8"/><g class="dc-steam">' + [0, 1, 2].map(i => `<circle cx="${42 + (i - 1) * 4}" cy="${-2 - i * 3}" r="${3 + i}" fill="#fff" opacity=".7" style="animation-delay:${i * .4}s"/>`).join('') + '</g>'},
  t14:{back:'<path d="M14 24l4-10l4 10zM62 24l4-10l4 10zM38 6l4-8l4 8z" fill="#CDEBFF" stroke="#fff" stroke-width=".8"/>', front:'<g class="dc-emb">' + [[12, 40], [72, 46], [70, 18]].map(([x, y], i) => `<path style="animation-delay:${i * .4}s" d="M${x} ${y - 3}v6M${x - 3} ${y}h6M${x - 2} ${y - 2}l4 4M${x + 2} ${y - 2}l-4 4" stroke="#fff" stroke-width="1"/>`).join('') + '</g>'},
  t12:{back:'<g class="dc-wl" style="transform-origin:28px 34px"><path d="M28 34C18 26 8 24 2 26c6 2 8 4 6 8c6-2 10 0 10 4c4-4 8-4 10-4z" fill="#fff" stroke="#E3D6FF" stroke-width=".8"/></g><g class="dc-wr" style="transform-origin:56px 34px"><path d="M56 34C66 26 76 24 82 26c-6 2-8 4-6 8c-6-2-10 0-10 4c-4-4-8-4-10-4z" fill="#fff" stroke="#E3D6FF" stroke-width=".8"/></g>'},
  t13:{back:'<path class="dc-cape" style="transform-origin:42px 40px" d="M24 40c-4 10-6 18-8 24h52c-2-6-4-14-8-24z" fill="#E5484D" stroke="#FFD23F" stroke-width="1"/>', front:'<path d="M68 60V24" stroke="#FFD23F" stroke-width="2.4"/><circle cx="68" cy="22" r="4" fill="#E5484D" stroke="#FFD23F" stroke-width="1.4" class="dc-pulse"/>'},
};
function dcTrainFull(c, mood){
  const A = c.art, K = DC_KIT[c.base || c.id] || DC_KIT[c.kit] || {}, M = mood === 'atk' ? {e:'open', m:'grin', ang:1} : mood === 'hurt' ? {e:'closed', m:'open', tear:1, cry:1} : mood === 'win' ? {e:'happy', m:'grin'} : {e:c.lv >= 7 ? 'happy' : 'open', m:c.lv >= 5 ? 'grin' : 'smile'};
  const ch = pcChibi(PC_MYCOL[A.col] || PC_MYCOL[0], M, {sz:60, fit:A.fit, cls:'dc-chf md-' + (mood || 'idle')}).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const fx = {fire:'<path d="M16 60c-4-10 2-16 2-24c4 4 4 8 4 8c2-6 6-8 6-14c6 6 8 14 6 22" fill="#FF8A3D" opacity=".5"/><path d="M68 60c4-10-2-16-2-24c-4 4-4 8-4 8c-2-6-6-8-6-14c-6 6-8 14-6 22" fill="#FF8A3D" opacity=".5"/>',
    fire2:'<g class="dc-flk" style="transform-origin:42px 64px"><path d="M6 64c-4-16 4-26 6-40c6 6 6 12 6 12c4-10 10-14 10-24c10 10 14 24 10 40M78 64c4-16-4-26-6-40c-6 6-6 12-6 12c-4-10-10-14-10-24c-10 10-14 24-10 40" fill="#FF6B3D" opacity=".5"/></g>',
    holy:dcSoftAura('#FFF3B0', 1), aura:dcSoftAura((DC_EL[c.el] || DC_EL.light).c)}[A.fx] || '';
  return `${fx}${K.back || ''}<svg x="12" y="2" width="60" height="69" viewBox="-34 -38 68 78" overflow="visible">${ch}</svg>${K.front || ''}`;
}
function dcTrainArt(A){ const c = Object.values(DC_CARDS).find(x => x.art === A) || {art:A, lv:3}; return dcTrainFull(c, 'idle'); }
/* ===== ดวลการ์ด: การ์ดชุดใหม่ ทีมผู้กล้า วิวัฒนาการ ลายพิเศษ และเรื่องราว ===== */
/* ---------- รูปทีมผู้กล้า: ตัวละครคนแบบจิบิ ---------- */
function dcHeroArt(H, mood){
  const u = 'hr' + (++dcU), sk = H.skin || '#FFE0C8', hr = H.hair, o1 = H.o1, o2 = H.o2, ey = H.eye || '#3B2340';
  const ang = mood === 'atk', hurt = mood === 'hurt', win = mood === 'win';
  const eyes = hurt ? `<path d="M33 25q3 2.4 6 0M45 25q3 2.4 6 0" stroke="#3B2340" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M34 28q-1 5 0 8M50 28q1 5 0 8" stroke="#7EC8F0" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : win ? `<path d="M33 26q3-3.4 6 0M45 26q3-3.4 6 0" stroke="#3B2340" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : `<g class="dc-eye"><ellipse cx="36" cy="25.5" rx="2.8" ry="3.6" fill="${ey}"/><ellipse cx="48" cy="25.5" rx="2.8" ry="3.6" fill="${ey}"/><circle cx="37" cy="24" r="1.1" fill="#fff"/><circle cx="49" cy="24" r="1.1" fill="#fff"/><circle cx="35.4" cy="27" r=".5" fill="#fff"/><circle cx="47.4" cy="27" r=".5" fill="#fff"/></g>${ang ? '<path d="M32 20.5l6 2M52 20.5l-6 2" stroke="#3B2340" stroke-width="1.6" stroke-linecap="round"/>' : ''}`;
  const mouth = hurt ? '<ellipse cx="42" cy="32.6" rx="2" ry="2.4" fill="#7A2340"/>' : ang || win ? '<path d="M38.6 31q3.4 4 6.8 0z" fill="#7A2340"/>' : '<path d="M39.6 31.4q2.4 2 4.8 0" stroke="#7A2340" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
  const hairBack = {long:`<path d="M27 22c-4 14-4 28 0 36h30c4-8 4-22 0-36z" fill="${hr}"/>`, pony:`<path class="dc-pony" style="transform-origin:56px 18px" d="M55 16c10 2 14 14 10 26c-2-8-6-12-12-14z" fill="${hr}"/>`, bob:`<path d="M27 22c-3 8-2 16 2 20h26c4-4 5-12 2-20z" fill="${hr}"/>`}[H.style] || '';
  const hairTop = H.style === 'knot' ? `<circle cx="42" cy="7" r="5" fill="${hr}"/><path d="M38 9h8" stroke="#E5484D" stroke-width="1.6"/>` : '';
  const hairFront = {spiky:`<path d="M27 22c-1-10 6-17 15-17s16 7 15 17l-4-5l-2 5l-4-7l-3 6l-3-7l-3 7l-3-6l-4 7l-2-5z" fill="${hr}"/>`,
    long:`<path d="M28 22c0-10 6-16 14-16s14 6 14 16c-4-2-6-6-8-9c-2 4-8 7-14 8c-2 1-4 1-6 1z" fill="${hr}"/>`, bob:`<path d="M28 22c0-10 6-16 14-16s14 6 14 16l-6-4l-4 3l-4-4l-4 4l-4-3z" fill="${hr}"/>`,
    pony:`<path d="M28 21c0-9 6-15 14-15s14 6 14 15c-3-3-7-5-10-9c-3 4-10 8-18 9z" fill="${hr}"/>`, knot:`<path d="M28 21c0-9 6-15 14-15s14 6 14 15c-4-4-8-6-14-6s-10 2-14 6z" fill="${hr}"/>`}[H.style] || '';
  const wings = H.wings ? `<g class="dc-wl" style="transform-origin:34px 40px"><path d="M34 40C24 28 10 26 6 32c4 2 4 6 2 10c6 0 10 2 12 6c4-4 10-6 14-8z" fill="${H.wings}" opacity=".85" stroke="#fff" stroke-width=".8"/></g><g class="dc-wr" style="transform-origin:50px 40px"><path d="M50 40C60 28 74 26 78 32c-4 2-4 6-2 10c-6 0-10 2-12 6c-4-4-10-6-14-8z" fill="${H.wings}" opacity=".85" stroke="#fff" stroke-width=".8"/></g>` : '';
  const hat = {wizard:`<path d="M24 16l18-16l18 16z" fill="${o1}" stroke="${o2}" stroke-width="1"/><path d="M22 16h40" stroke="${o2}" stroke-width="3" stroke-linecap="round"/><path d="M42 2l1 2l2 .6l-2 .8l-1 2l-1-2l-2-.8l2-.6z" fill="#FFE36E"/>`,
    hood:`<path d="M24 26c0-14 8-22 18-22s18 8 18 22c-4-6-10-10-18-10s-14 4-18 10z" fill="${o1}" stroke="${o2}" stroke-width="1"/>`,
    helm:`<path d="M26 22c0-11 7-17 16-17s16 6 16 17l-3 2H29z" fill="#C9C2D8" stroke="#5A5470" stroke-width="1"/><path d="M28 16h28" stroke="#5A5470" stroke-width="1.4"/><path class="dc-plume" d="M42 5c-2-6 4-9 10-8c-4 2-5 5-4 8" fill="${o2}"/>`,
    crown:`<path d="M31 10l3-7l4 5l4-7l4 7l4-5l3 7z" fill="#FFD23F" stroke="#B8860B" stroke-width=".8"/><circle cx="42" cy="6" r="1.4" fill="#7EE8FF"/>`,
    tiara:`<path d="M31 12q11-6 22 0" stroke="#FFD23F" stroke-width="2" fill="none"/><path d="M42 5l2 4l-2 3l-2-3z" fill="#FF8FB8" stroke="#FFD23F" stroke-width=".6"/>`,
    witch:`<path d="M22 16q20-6 40 0l-4 2q-16-4-32 0z" fill="#3B2350"/><path d="M30 16L46 -4l2 8l8 4L52 16z" fill="#4E2C94" stroke="#2A1650" stroke-width=".8"/><path d="M31 14h22" stroke="#FFD23F" stroke-width="2"/>`,
    pirate:`<path d="M24 14q18-14 36 0q-4 4-18 4t-18-4z" fill="#2A2430" stroke="#1A1420" stroke-width=".8"/><path d="M30 12q12-4 24 0" stroke="#FFD23F" stroke-width="1.2" fill="none"/><circle cx="42" cy="9" r="2.6" fill="#fff"/><path d="M40.6 9h2.8M42 7.6v2.8" stroke="#2A2430" stroke-width=".8"/>`,
    flower:`<g>${[-10, -4, 2, 8].map((x, i) => `<circle cx="${42 + x}" cy="${9 + (i % 2) * 2}" r="3" fill="${['#FF8FB8', '#FFE36E', '#C9B2F5', '#8FE0B0'][i]}" stroke="#fff" stroke-width=".6"/>`).join('')}</g>`,
    bard:`<path d="M26 16q16-12 32 0q-2 3-16 3t-16-3z" fill="#5DBB8A" stroke="#23704A" stroke-width=".8"/><path class="dc-plume" d="M56 13c6-8 12-8 14-6c-6 0-10 4-12 8z" fill="#E5484D"/>`,
    band:`<path d="M27 17q15-5 30 0v4q-15-5-30 0z" fill="${o2}"/><path class="dc-band" d="M57 18q8-1 12-6M57 20q9 1 13-2" stroke="${o2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}[H.hat] || '';
  const weapon = {sword:`<g class="dc-swing" style="transform-origin:60px 48px"><path d="M60 48L70 14l3 1l-8 34z" fill="#E8F0FF" stroke="#8CA6C8" stroke-width=".7"/><path d="M56 47l9 3" stroke="#C9A227" stroke-width="2.4" stroke-linecap="round"/><path d="M60 50l-2 6" stroke="#5B3A1E" stroke-width="2.4" stroke-linecap="round"/></g>`,
    bow:`<g class="dc-bowp"><path d="M18 20q-10 22 0 40" stroke="#8C5A2E" stroke-width="2.6" fill="none"/><path d="M18 20v40" stroke="#fff" stroke-width=".7"/><path d="M18 40h20" stroke="#C9C2B0" stroke-width="1.2"/><path d="M38 40l-4-2v4z" fill="#C9C2B0"/></g>`,
    staff:`<path d="M64 62V20" stroke="#8C6A3E" stroke-width="2.6" stroke-linecap="round"/><circle cx="64" cy="18" r="5" fill="${H.orb || '#9ED8FF'}" stroke="#fff" stroke-width="1" class="dc-pulse"/><circle cx="64" cy="18" r="9" fill="${H.orb || '#9ED8FF'}" opacity=".3" class="dc-pulse"/>`,
    daggers:`<g class="dc-swing" style="transform-origin:62px 46px"><path d="M62 46l8-10l2 1l-7 11z" fill="#C9C2D8"/></g><g class="dc-swing" style="transform-origin:22px 46px;animation-delay:-.4s"><path d="M22 46l-8-10l-2 1l7 11z" fill="#C9C2D8"/></g>`,
    katana:`<g class="dc-swing" style="transform-origin:60px 48px"><path d="M60 48Q66 30 76 12l1.6 1Q69 32 62 49z" fill="#E8F0FF" stroke="#8CA6C8" stroke-width=".6"/><path d="M57 46l8 4" stroke="#2A1830" stroke-width="2.6" stroke-linecap="round"/><path d="M60 50l-2 6" stroke="#7A1F48" stroke-width="2.4" stroke-linecap="round"/></g>`,
    lute:`<g class="dc-bowp"><ellipse cx="62" cy="50" rx="7" ry="8" fill="#C98A4A" stroke="#7A4A1E" stroke-width="1"/><circle cx="62" cy="50" r="2.2" fill="#4A2A10"/><path d="M62 42L70 24" stroke="#7A4A1E" stroke-width="2.4"/><path d="M68 22l4 2" stroke="#7A4A1E" stroke-width="2"/></g><g class="dc-emb"><path d="M74 36l2-4v6a1.6 1.6 0 1 1-1-1.4z" fill="#FFE36E"/><path d="M14 30l2-4v6a1.6 1.6 0 1 1-1-1.4z" fill="#FFE36E" style="animation-delay:.6s"/></g>`,
    trident:`<path d="M66 62V18" stroke="#FFD23F" stroke-width="2.4"/><path d="M60 22l6-8l6 8M66 14v8M60 22v-6M72 22v-6" stroke="#FFD23F" stroke-width="1.8" fill="none"/>`,
    lance:`<path d="M66 62L74 4" stroke="#C9A227" stroke-width="2.4"/><path d="M74 4l-3 8l5 1z" fill="#E8F0FF" stroke="#8CA6C8" stroke-width=".6"/><path class="dc-flagw" d="M73 12l-10 3l9 4z" fill="#E5484D"/>`,
    sshield:`<g class="dc-swing" style="transform-origin:60px 48px"><path d="M60 48L70 14l3 1l-8 34z" fill="#E8F0FF" stroke="#8CA6C8" stroke-width=".7"/><path d="M56 47l9 3" stroke="#C9A227" stroke-width="2.4" stroke-linecap="round"/></g><path d="M14 38c0-4 4-6 10-6s10 2 10 6c0 10-4 16-10 18c-6-2-10-8-10-18z" fill="${o1}" stroke="#FFD23F" stroke-width="1.4"/><path d="M24 36v16M18 42h12" stroke="#FFD23F" stroke-width="1.4"/>`}[H.weapon] || '';
  const cape = H.cape ? `<path class="dc-cape" style="transform-origin:42px 38px" d="M30 38c-6 8-10 16-12 26h48c-2-10-6-18-12-26z" fill="${H.cape}"/>` : '';
  const aura = H.fx ? dcSoftAura(H.fx) : '';
  return `<defs><linearGradient id="o${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o1}"/><stop offset="1" stop-color="${o2}"/></linearGradient><radialGradient id="s${u}" cx="45%" cy="35%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="${sk}"/><stop offset="1" stop-color="#E8B89A"/></radialGradient></defs>
    ${aura}<ellipse cx="42" cy="63" rx="16" ry="2.6" fill="#000" opacity=".25"/>${wings}${cape}${hairBack}
    ${H.tail ? `<path class="dc-tailf" style="transform-origin:42px 56px" d="M33 54c0 6 4 8 9 8s9-2 9-8zM42 60l-8 5l8-1l8 1z" fill="${H.tail}" stroke="#fff" stroke-width=".6"/>` : '<path d="M36 57v5h5v-5zM43 57v5h5v-5z" fill="#4A3A5A"/>'}<path d="M31 40c-3 6-3 14-2 19h26c1-5 1-13-2-19c-3-2-6-3-11-3s-8 1-11 3z" fill="url(#o${u})" stroke="${o2}" stroke-width=".8"/>
    <path d="M47 39c4 2 6 3 6 3c2 6 2 12 2 17h-6c1-6 0-14-2-20z" fill="#000" opacity=".14"/><path d="M33 42c-1 4-1 9 0 13" stroke="#fff" stroke-width="1.2" opacity=".35" fill="none" stroke-linecap="round"/><path d="M38 40l4 5l4-5" stroke="#FFD23F" stroke-width="1.2" fill="none"/><path d="M31 48h22" stroke="#5B3A1E" stroke-width="2"/><rect x="40" y="46.6" width="4" height="3" rx=".6" fill="#FFD23F"/>
    <ellipse cx="28" cy="48" rx="3.4" ry="5" fill="url(#o${u})" transform="rotate(14 28 48)"/><ellipse cx="56" cy="48" rx="3.4" ry="5" fill="url(#o${u})" transform="rotate(-14 56 48)"/><circle cx="27" cy="52" r="2.4" fill="${sk}"/><circle cx="57" cy="52" r="2.4" fill="${sk}"/>
    <circle cx="42" cy="24" r="14" fill="url(#s${u})" stroke="#C98A6A" stroke-width=".6"/>${eyes}<ellipse cx="32.6" cy="29.4" rx="2.6" ry="1.5" fill="#FF8FB1" opacity=".55"/><ellipse cx="51.4" cy="29.4" rx="2.6" ry="1.5" fill="#FF8FB1" opacity=".55"/>${mouth}
    <path d="M30 31q12 7 24 0" stroke="#C98A6A" stroke-width="0" fill="none"/>${hairTop}${hairFront}<path d="M30 14q5-6 13-6" stroke="#fff" stroke-width="1.6" fill="none" opacity=".5" stroke-linecap="round"/><path d="M31.5 17q2-3 5-4" stroke="#fff" stroke-width="1" fill="none" opacity=".35" stroke-linecap="round"/>${hat}${H.patch ? '<path d="M44 22h8v6q-4 2-8 0z" fill="#1A1420"/><path d="M28 20l24-1" stroke="#1A1420" stroke-width=".9"/>' : ''}${weapon}`;
}
/* ---------- การ์ดใหม่ ---------- */
Object.assign(DC_CARDS, {
  h01:{k:'m', n:'นักดาบหนุ่ม', side:'h', el:'wind', lv:3, atk:1300, def:900, r:'N', art:{hero:{hair:'#7A4A2A', style:'spiky', o1:'#5DBB8A', o2:'#23704A', weapon:'sword', cape:'#23704A'}}},
  h02:{k:'m', n:'นักบวชแสง', side:'h', el:'light', lv:3, atk:900, def:1200, r:'N', fx:'heal500', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 500', art:{hero:{hair:'#FFD66E', style:'long', o1:'#FFFFFF', o2:'#E8D8A0', weapon:'staff', hat:'tiara', orb:'#FFE36E', eye:'#3F7FD0'}, ranged:1}},
  h03:{k:'m', n:'นักธนูป่า', side:'h', el:'wind', lv:4, atk:1500, def:1000, r:'R', art:{hero:{hair:'#4FC487', style:'pony', o1:'#8C6A3E', o2:'#4A3A1E', weapon:'bow', hat:'hood', eye:'#23704A'}, ranged:1}},
  h04:{k:'m', n:'นักเวทน้ำแข็ง', side:'h', el:'water', lv:4, atk:1400, def:1300, r:'R', fx:'draw1', fxt:'ลงสนามแล้วจั่วการ์ด 1 ใบ', art:{hero:{hair:'#9ED8FF', style:'bob', o1:'#3F7FD0', o2:'#1F3F80', weapon:'staff', hat:'wizard', orb:'#CDEBFF', eye:'#1F6FB0'}, ranged:1}},
  h05:{k:'m', n:'นินจาเงา', side:'h', el:'dark', lv:4, atk:1700, def:800, r:'R', fx:'pierce', fxt:'ตีทะลวง ตีตัวตั้งรับแล้วยังทำดาเมจส่วนต่าง', art:{hero:{hair:'#2A1830', style:'spiky', o1:'#4E2C94', o2:'#1A0B33', weapon:'daggers', hat:'band', eye:'#E5484D'}}},
  h06:{k:'m', n:'อัศวินเพลิง', side:'h', el:'fire', lv:5, atk:2100, def:1700, r:'SR', art:{hero:{hair:'#C9301A', style:'spiky', o1:'#E5484D', o2:'#7A1020', weapon:'sshield', hat:'helm', cape:'#7A1020', fx:'#FF6B3D'}}},
  h07:{k:'m', n:'ราชินีน้ำแข็ง', side:'h', el:'water', lv:7, atk:2700, def:2400, r:'UR', fx:'kill_low', fxt:'ลงสนามแล้วแช่แข็งทำลายมอนสเตอร์ศัตรูที่ ATK ต่ำสุด 1 ตัว', art:{hero:{hair:'#E8F6FF', style:'long', o1:'#9ED8FF', o2:'#3F7FD0', weapon:'staff', hat:'crown', orb:'#E8F6FF', cape:'#CDEBFF', fx:'#9ED8FF', eye:'#3F7FD0'}, ranged:1}},
  h08:{k:'m', n:'จอมทัพมังกร', side:'h', el:'fire', lv:8, atk:3000, def:2500, r:'UR', fx:'burn800', fxt:'ลงสนามแล้วสั่งมังกรพ่นไฟใส่คู่ต่อสู้ 800', art:{hero:{hair:'#E5484D', style:'spiky', o1:'#FFD23F', o2:'#B8860B', weapon:'lance', hat:'crown', cape:'#C9301A', fx:'#FF8A3D', eye:'#C9301A'}}},
  h09:{k:'m', n:'นางฟ้าดอกไม้', side:'h', el:'light', lv:3, atk:1000, def:1100, r:'N', fx:'heal500', fxt:'ลงสนามแล้วโปรยดอกไม้ฟื้นแต้มชีวิต 500', art:{hero:{hair:'#FFB8D4', style:'long', o1:'#B8F0DA', o2:'#5DBB8A', weapon:'staff', hat:'flower', orb:'#FF8FB8', wings:'#E3F6FF', eye:'#C94C84'}, ranged:1}},
  h10:{k:'m', n:'แม่มดน้อย', side:'h', el:'dark', lv:4, atk:1500, def:1100, r:'R', fx:'draw1', fxt:'ลงสนามแล้วเสกการ์ด จั่ว 1 ใบ', art:{hero:{hair:'#8A5CD8', style:'bob', o1:'#4E2C94', o2:'#1A0B33', weapon:'staff', hat:'witch', orb:'#7CF2A8', eye:'#7E5BC9'}, ranged:1}},
  h11:{k:'m', n:'โจรสลัดทะเล', side:'h', el:'water', lv:4, atk:1700, def:1000, r:'R', art:{hero:{hair:'#7A4A2A', style:'spiky', o1:'#E5484D', o2:'#2A2430', weapon:'katana', hat:'pirate', patch:1}}},
  h12:{k:'m', n:'ซามูไรพายุ', side:'h', el:'wind', lv:5, atk:2200, def:1500, r:'SR', fx:'pierce', fxt:'ตีทะลวง ตีตัวตั้งรับแล้วยังทำดาเมจส่วนต่าง', art:{hero:{hair:'#2A1830', style:'knot', o1:'#4FC487', o2:'#1F3F30', weapon:'katana', cape:'#23704A', fx:'#4FC487'}}},
  h13:{k:'m', n:'นักดนตรีกวี', side:'h', el:'light', lv:2, atk:700, def:800, r:'N', fx:'draw1', fxt:'ลงสนามแล้วเล่นเพลงปลุกใจ จั่วการ์ด 1 ใบ', art:{hero:{hair:'#E8B860', style:'bob', o1:'#FFB58A', o2:'#C9541A', weapon:'lute', hat:'bard'}}},
  h14:{k:'m', n:'เจ้าหญิงนางเงือก', side:'h', el:'water', lv:6, atk:2200, def:2200, r:'SR', fx:'heal1000', fxt:'ลงสนามแล้วร้องเพลงฟื้นแต้มชีวิต 1000', art:{hero:{hair:'#FF8FB8', style:'long', o1:'#9ED8FF', o2:'#3F7FD0', weapon:'trident', hat:'tiara', tail:'#3FBF9A', fx:'#9ED8FF', eye:'#1F6FB0'}, ranged:1}},
  m15:{k:'m', n:'หมาป่าน้ำแข็ง', side:'m', el:'water', lv:4, atk:1600, def:1200, r:'R', art:{m:'wolf', a:'#CDEBFF', b:'#3F6FA8', e:'#9EF0FF', over:'<path d="M20 20l3-8l3 8zM58 20l3-8l3 8zM12 40l3-6l3 6z" fill="#E8F6FF" stroke="#fff" stroke-width=".6"/>'}},
  m16:{k:'m', n:'ค้างคาวแวมไพร์', side:'m', el:'dark', lv:5, atk:2000, def:1300, r:'SR', fx:'burn500', fxt:'ลงสนามแล้วดูดพลังชีวิตคู่ต่อสู้ 500', art:{m:'bat', a:'#C0284A', b:'#2A0818', e:'#FF3B4A', under:'<path d="M42 30C30 40 26 54 24 64h36c-2-10-6-24-18-34z" fill="#4A0818" stroke="#C0284A" stroke-width=".8"/>'}},
  m17:{k:'m', n:'สไลม์ราชา', side:'m', el:'water', lv:6, atk:2100, def:2300, r:'SR', fx:'heal500', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 500', art:{m:'slime', a:'#7EC8FF', b:'#2C5AA8', over:'<path d="M31 22l3-8l4 5l4-7l4 7l4-5l3 8z" fill="#FFD23F" stroke="#B8860B" stroke-width=".8"/><circle cx="42" cy="16" r="1.4" fill="#E5484D"/>'}},
  m18:{k:'m', n:'โกเลมคริสตัล', side:'m', el:'light', lv:5, atk:1800, def:2200, r:'SR', art:{m:'golem', a:'#FFD3E4', b:'#C94C84', over:'<path d="M14 24l4-10l4 10zM64 22l4-10l4 10zM38 4l4-6l4 6z" fill="#FF8FB8" stroke="#fff" stroke-width=".7" opacity=".9"/>'}},
  m19:{k:'m', n:'แมงกะพรุนสายฟ้า', side:'m', el:'wind', lv:3, atk:1200, def:700, r:'N', art:{m:'jelly', a:'#FFF3A0', b:'#C9A200', over:'<path class="dc-zapb" d="M14 30l-4 8h5l-4 8M70 28l-4 8h5l-4 8" stroke="#FFE36E" stroke-width="2" fill="none"/>'}},
  m20:{k:'m', n:'ปูลาวา', side:'m', el:'fire', lv:4, atk:1500, def:1500, r:'R', art:{m:'crab', a:'#FF8A3D', b:'#7A1A06', over:'<g class="dc-emb"><circle cx="30" cy="34" r="1.6" fill="#FFE36E"/><circle cx="54" cy="32" r="1.4" fill="#FFE36E" style="animation-delay:.4s"/></g>'}},
  n01:{k:'m', n:'หุ่นยนต์ผู้พิทักษ์', side:'m', el:'light', lv:7, atk:2800, def:2600, r:'UR', fx:'kill_low', fxt:'ลงสนามแล้วยิงเลเซอร์ทำลายมอนสเตอร์ศัตรูที่ ATK ต่ำสุด 1 ตัว', art:{m:'robot', a:'#E8F0FF', b:'#5C7CFA', e:'#7EE8FF'}},
  n02:{k:'m', n:'ราชาสิงโตทองคำ', side:'b', el:'light', lv:8, atk:3100, def:2600, r:'UR', fx:'heal1000', fxt:'ลงสนามแล้วคำรามปลุกขวัญ ฟื้นแต้มชีวิต 1000', art:{m:'lion', a:'#FFD66E', b:'#C98A14', e:'#FFF3B0'}},
  /* ร่างวิวัฒนาการ: ได้จากการอัปร่างในสมุดสะสม */
  e01:{k:'m', n:'น้องเปลวเพลิง', side:'t', ev:1, kit:'e01', el:'fire', lv:5, atk:2100, def:1500, r:'SR', fx:'burn500', fxt:'ลงสนามแล้วพ่นไฟใส่คู่ต่อสู้ 500', art:{col:7, fit:'scarf', fx:'fire2'}},
  e02:{k:'m', n:'เทพเพลิงชมพู', side:'t', ev:1, kit:'e02', el:'fire', lv:7, atk:2800, def:2100, r:'UR', fx:'burn800', fxt:'ลงสนามแล้วพ่นเพลิงศักดิ์สิทธิ์ใส่คู่ต่อสู้ 800', art:{col:0, fit:'crown', fx:'fire2'}},
  e03:{k:'m', n:'น้องธาราใส', side:'t', ev:1, kit:'e03', el:'water', lv:5, atk:1900, def:2000, r:'SR', fx:'heal500', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 500', art:{col:1, fit:'glass', fx:'aura'}},
  e04:{k:'m', n:'เทพธาราชมพู', side:'t', ev:1, kit:'e04', el:'water', lv:7, atk:2700, def:2500, r:'UR', fx:'kill_low', fxt:'ลงสนามแล้วซัดคลื่นทำลายมอนสเตอร์ศัตรูที่ ATK ต่ำสุด 1 ตัว', art:{col:0, fit:'tiara', fx:'aura'}},
  e05:{k:'m', n:'น้องพายุหมุน', side:'t', ev:1, kit:'e05', el:'wind', lv:5, atk:2000, def:1600, r:'SR', fx:'draw1', fxt:'ลงสนามแล้วจั่วการ์ด 1 ใบ', art:{col:3, fit:'phone', fx:'aura'}},
  e06:{k:'m', n:'เทพวายุชมพู', side:'t', ev:1, kit:'e06', el:'wind', lv:7, atk:2800, def:2200, r:'UR', fx:'pierce', fxt:'ตีทะลวง ตีตัวตั้งรับแล้วยังทำดาเมจส่วนต่าง', art:{col:0, fit:'halo', fx:'aura'}},
  e07:{k:'m', n:'กระต่ายเทพจันทรา', side:'b', ev:1, el:'light', lv:7, atk:2700, def:2400, r:'UR', fx:'heal1000', fxt:'ลงสนามแล้วฟื้นแต้มชีวิต 1000', art:{m:'bunny', a:'#FFFFFF', b:'#E3D6FF', under:'<circle cx="62" cy="14" r="12" fill="#FFF3B0"/><circle cx="66" cy="11" r="10" fill="#7E5BC9" opacity=".0"/><circle class="dc-pulse" cx="62" cy="14" r="18" fill="#FFF3B0" opacity=".3"/>', over:'<path d="M31 10l3-6l4 4l4-6l4 6l4-4l3 6z" fill="#FFD23F" stroke="#B8860B" stroke-width=".8"/>'}},
});
const DC_EVO = {t01:{to:'e01', n:2, c:100}, e01:{to:'e02', n:2, c:200}, t02:{to:'e03', n:2, c:100}, e03:{to:'e04', n:2, c:200}, t03:{to:'e05', n:2, c:100}, e05:{to:'e06', n:2, c:200}, b03:{to:'e07', n:3, c:250}};
Object.assign(DC_KIT, {
  e01:{back:'<g class="dc-wl" style="transform-origin:26px 36px"><path class="dc-flk" d="M26 36C16 26 8 22 2 24c4 4 4 6 2 10c6 0 8 2 8 6c4-4 10-4 14-4z" fill="#FF8A3D"/></g><g class="dc-wr" style="transform-origin:58px 36px"><path class="dc-flk" d="M58 36C68 26 76 22 82 24c-4 4-4 6-2 10c-6 0-8 2-8 6c-4-4-10-4-14-4z" fill="#FF8A3D"/></g>'},
  e02:{back:'<circle cx="42" cy="32" r="33" fill="#FFB547" opacity=".3" class="dc-pulse"/><g class="dc-wl" style="transform-origin:26px 36px"><path class="dc-flk" d="M26 36C14 22 4 16 0 18c4 4 4 8 1 12c8-1 9 2 9 6c6-4 12-2 16 0z M24 40C14 36 6 38 2 42c6 0 8 2 8 6c4-4 10-4 14-6z" fill="#FF6B3D"/></g><g class="dc-wr" style="transform-origin:58px 36px"><path class="dc-flk" d="M58 36C70 22 80 16 84 18c-4 4-4 8-1 12c-8-1-9 2-9 6c-6-4-12-2-16 0z M60 40C70 36 78 38 82 42c-6 0-8 2-8 6c-4-4-10-4-14-6z" fill="#FF6B3D"/></g><g class="dc-rays" style="transform-origin:42px 30px" opacity=".7">' + Array.from({length:8}, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${(42 + Math.cos(a) * 28).toFixed(1)} ${(30 + Math.sin(a) * 28).toFixed(1)}L${(42 + Math.cos(a) * 34).toFixed(1)} ${(30 + Math.sin(a) * 34).toFixed(1)}" stroke="#FFE36E" stroke-width="3" stroke-linecap="round"/>`; }).join('') + '</g>'},
  e03:{back:'<ellipse cx="42" cy="36" rx="34" ry="10" fill="none" stroke="#9ED8FF" stroke-width="2.4" class="dc-orbr" style="transform-origin:42px 36px"/><path d="M14 30l-8-6l2 10zM70 30l8-6l-2 10z" fill="#5CC2FF"/>'},
  e04:{back:'<g class="dc-wl" style="transform-origin:26px 36px"><path d="M26 36C16 24 6 22 0 26c6 2 8 4 6 8c4-2 8 0 8 4c4-4 8-4 12-2z" fill="#5CC2FF" opacity=".85"/></g><g class="dc-wr" style="transform-origin:58px 36px"><path d="M58 36C68 24 78 22 84 26c-6 2-8 4-6 8c-4-2-8 0-8 4c-4-4-8-4-12-2z" fill="#5CC2FF" opacity=".85"/></g>', front:'<path d="M70 62V18" stroke="#FFD23F" stroke-width="2.2"/><path d="M64 22l6-8l6 8M70 14v8M64 22v-6M76 22v-6" stroke="#FFD23F" stroke-width="1.8" fill="none"/>'},
  e05:{back:'<g class="dc-orbr" style="transform-origin:42px 40px"><path d="M10 40q32-20 64 0M14 48q28-14 56 0M18 56q24-10 48 0" stroke="#BFF5D6" stroke-width="2" fill="none" opacity=".8"/></g>'},
  e06:{back:'<g class="dc-wl" style="transform-origin:26px 36px">' + [0, 1, 2].map(i => `<path d="M26 ${36 - i * 2}C${16 - i * 4} ${26 - i * 6} ${6 - i * 2} ${22 - i * 5} 0 ${24 - i * 5}c6 3 10 6 10 10c4-1 10 0 16 2z" fill="#fff" stroke="#BFF5D6" stroke-width=".6"/>`).join('') + '</g><g class="dc-wr" style="transform-origin:58px 36px">' + [0, 1, 2].map(i => `<path d="M58 ${36 - i * 2}C${68 + i * 4} ${26 - i * 6} ${78 + i * 2} ${22 - i * 5} 84 ${24 - i * 5}c-6 3-10 6-10 10c-4-1-10 0-16 2z" fill="#fff" stroke="#BFF5D6" stroke-width=".6"/>`).join('') + '</g>'},
});
/* ใส่รหัสให้การ์ดทุกใบ และสร้างการ์ดลายพิเศษ (ภาพเต็มใบ) ของมอนสเตอร์ทุกตัวที่ได้จากซอง */
Object.keys(DC_CARDS).forEach(k => DC_CARDS[k].id = k);
const DC_ALTS = [];
Object.keys(DC_CARDS).forEach(k => { const c = DC_CARDS[k]; if (c.k === 'm' && !c.fu && !c.ev) { const a = Object.assign({}, c, {id:k + '_a', alt:1, base:k}); DC_CARDS[k + '_a'] = a; DC_ALTS.push(k + '_a'); } });
DC_IDS = Object.keys(DC_CARDS).filter(id => !DC_CARDS[id].fu && !DC_CARDS[id].alt);
const DC_PACK = () => DC_IDS.filter(id => !DC_CARDS[id].ev);
Object.assign(DC_SKILL, {h09:'สายรุ้งดอกไม้', h10:'ไม้กวาดเวทมนตร์', h11:'ฟันโจรสลัด', h12:'ฟันลมพายุ', h13:'บทเพลงพลังเสียง', h14:'บทเพลงแห่งทะเล', m15:'เขี้ยวน้ำแข็ง', m16:'ดูดเลือดราตรี', m17:'ทับแหลกราชันย์', m18:'หมัดคริสตัล', m19:'ช็อตไฟฟ้า', m20:'ก้ามลาวา', n01:'เลเซอร์ผู้พิทักษ์', n02:'คำรามราชสีห์', h01:'ดาบพายุหมุน', h02:'แสงแห่งการรักษา', h03:'ลูกธนูสายลม', h04:'หอกน้ำแข็งพันปี', h05:'มีดเงาไร้เสียง', h06:'ดาบเพลิงพิทักษ์', h07:'บัลลังก์น้ำแข็ง', h08:'ทัพมังกรผงาด',
  e01:'ปีกเปลวเพลิง', e02:'เพลิงเทวาชมพู', e03:'วังวนธารา', e04:'ตรีศูลธาราชมพู', e05:'พายุหมุนติ้ว', e06:'ปีกวายุเทพ', e07:'แสงจันทร์ศักดิ์สิทธิ์'});
/* ---------- เรื่องราวประจำตัว ---------- */
const DC_LORE = {
  t01:'น้องรถไฟตัวเล็กที่จุดไฟให้อุ่นทุกเช้า ฝันอยากเป็นหัวรถจักรเพลิงให้ได้สักวัน', t02:'ชอบเล่นน้ำที่สถานีสนามบินน้ำ ทุกคนบอกว่าน้องเย็นใจที่สุดในขบวน', t03:'ใบพัดบนหัวหมุนเร็วตามลม ยิ่งตื่นเต้นยิ่งหมุนไว',
  t04:'ตื่นก่อนใครในดีโป้ คอยส่งแสงเช้าให้ทุกขบวนออกวิ่งตรงเวลา', t05:'ถือโคมไฟนำทางในอุโมงค์มืด ไม่เคยกลัวความมืดเลย', t06:'นักโต้คลื่นประจำขบวน ใส่แว่นดำเท่ ๆ ตลอดเวลา',
  t07:'ผู้คุมใบพัดลม ช่วยระบายอากาศให้ผู้โดยสารรู้สึกสบาย', t08:'หน่วยดับเพลิงประจำสถานี พร้อมฉีดน้ำทุกเมื่อที่มีเหตุ', t09:'พนักงานเดินรถผู้ดูแลผู้โดยสารทุกสถานี ยิ้มแย้มและปลอดภัยไว้ก่อนเสมอ',
  t10:'ขบวนด่วนที่เร็วที่สุดในสาย วิ่งผ่านแล้วเหลือแค่ประกายสายฟ้า', t11:'หัวรถจักรรุ่นเก๋า ควันพวยพุ่งเมื่อเร่งเครื่องเต็มกำลัง', t14:'มาจากแดนหิมะ ผ้าพันคอผืนนี้เป็นของขวัญจากเพื่อนรัก',
  t12:'เทวดาผู้คุ้มครองรางรถไฟ ปรากฏตัวเมื่อขบวนตกอยู่ในอันตราย', t13:'ราชาแห่งขบวนชมพู ผู้นำทุกขบวนออกพิทักษ์สายสีชมพู',
  m14:'ภูตไฟจิ๋วที่หลุดออกมาจากเตาเผา ชอบแกล้งไล่จุดไฟทุกที่', m01:'ค้างคาวที่อาศัยใต้สะพาน ส่งเสียงแหลมแกล้งผู้คนตอนกลางคืน', m02:'สไลม์ที่เกิดจากน้ำเสีย ตัวเหนียวหนึบและมีพิษอ่อน ๆ',
  m03:'หมาป่าที่ขนกลายเป็นไฟเพราะกินถ่านหินของหัวรถจักร', m04:'วิญญาณที่ลอยตามลมพายุ ชอบหัวเราะเสียงหลอน ๆ', m05:'อัศวินโบราณที่กลับมาจากหลุมศพ ยังภักดีต่อเจ้านายปีศาจ',
  m06:'กองหินที่มีชีวิตขึ้นมาเพราะพลังมืด หัวใจเป็นคริสตัลสีฟ้า', m07:'แมงกะพรุนที่ดูดพลังวิญญาณของสัตว์ทะเล เรืองแสงยามค่ำ', m11:'หน้ากากต้องสาปที่สิงร่างใครก็ตามที่สวมมัน',
  m12:'นกอินทรีแห่งพายุ เสียงร้องของมันเรียกฟ้าผ่าได้', m08:'จอมเวทผู้หลงใหลความมืด ต้องการครอบครองสายสีชมพูทั้งสาย', m13:'ปูยักษ์ที่สะสมทองไว้ในกระดอง ยิ่งรวยยิ่งแข็งแกร่ง',
  m09:'มังกรเพลิงแห่งนรก ลมหายใจของมันหลอมเหล็กได้ในพริบตา', m10:'มังกรแห่งพายุดำ ราชาเหนือมอนสเตอร์ทั้งปวงก่อนราชันย์ปีศาจจะตื่น',
  b01:'เพนกวินจากขั้วโลก ชอบสไลด์บนน้ำแข็งและผ้าพันคอสีฟ้า', b02:'แมวนินจาที่ฝึกวิชาบนหลังคาสถานี เงียบเชียบแต่ขี้เล่น', b03:'กระต่ายที่แอบหยิบไม้กายสิทธิ์ของพ่อมดมาใช้',
  b04:'นกฮูกผู้อ่านหนังสือครบทุกเล่มในห้องสมุดโบราณ', b05:'หมีนักสู้ที่ฝึกหมัดทุกวัน คาดผ้าแดงเป็นเครื่องหมายนักรบ', b06:'แพนด้ากังฟูจากภูเขาไผ่ เคลื่อนไหวช้าแต่ฝ่ามือหนักมาก',
  b07:'เต่ายักษ์อายุพันปี บนกระดองมีภูเขาเล็ก ๆ ทั้งลูก', b08:'จิ้งจอกที่บำเพ็ญเพียรจนหางงอกครบเก้าหาง', b09:'ยูนิคอร์นที่เกิดจากสายรุ้งหลังฝนตก',
  b10:'พญานาคผู้พิทักษ์แม่น้ำ สามเศียรเห็นได้ทุกทิศ', b11:'พญาครุฑผู้ครองท้องฟ้า เป็นคู่ปรับของนาคราชมาแต่โบราณ',
  x01:'มังกรผู้พิทักษ์สายสีชมพู ปีกคริสตัลสะท้อนแสงได้ทุกสี', x02:'จักรพรรดิแห่งรางทองคำ ผู้ถือดาบที่ฟันความมืดได้ขาด', x03:'ฟีนิกซ์ที่เกิดใหม่ทุกรุ่งอรุณ ไม่มีวันดับสูญ',
  x04:'ราชันย์แห่งความมืดผู้หลับใหลใต้มีนบุรี ต้นเหตุที่มอนสเตอร์บุกสายสีชมพู',
  h01:'นักดาบฝึกหัดที่ฝันจะเป็นอัศวิน ฝึกฟันดาบกับลมทุกเช้า', h02:'นักบวชผู้อ่อนโยน พลังแสงของเธอรักษาบาดแผลได้ทุกชนิด', h03:'นักธนูแห่งป่าลึก ยิงแม่นจนลูกธนูผ่ารูเข็มได้',
  h04:'นักเวทจากหอคอยน้ำแข็ง ขี้อายแต่เวทมนตร์แรงมาก', h05:'นินจาผู้ไร้เงา ไม่มีใครเคยเห็นหน้าจริงของเขา', h06:'อัศวินผู้สาบานจะปกป้องเมืองด้วยดาบเพลิง',
  h07:'ราชินีแห่งดินแดนหิมะ ลมหายใจของเธอแช่แข็งศัตรูได้ทันที', h08:'แม่ทัพผู้ขี่มังกรนำทัพ ไม่เคยพ่ายแพ้ในสงครามใดเลย',
  e01:'ร่างที่น้องจุดไฟฝึกจนไฟลุกท่วมตัว ปีกเปลวเพลิงงอกออกมาเป็นครั้งแรก', e02:'ร่างสุดท้ายของน้องจุดไฟ เพลิงสีชมพูศักดิ์สิทธิ์ที่ไม่มีวันมอด',
  e03:'น้องหยดน้ำที่เติบโตจนควบคุมสายน้ำได้ทั้งสาย', e04:'ร่างเทพแห่งสายน้ำ ถือตรีศูลที่เรียกคลื่นยักษ์ได้',
  e05:'น้องสายลมที่หมุนเร็วจนกลายเป็นพายุ', e06:'ร่างเทพแห่งสายลม ปีกขาวสามชั้นพาบินได้เร็วกว่าเสียง', e07:'กระต่ายที่ได้รับพรจากดวงจันทร์ จนกลายเป็นเทพเจ้า',
  h09:'นางฟ้าตัวจิ๋วที่เกิดจากดอกไม้แรกแย้ม บินโปรยกลีบดอกไม้ไปทั่วสวน', h10:'แม่มดฝึกหัดที่ปรุงยาพลาดบ่อย แต่เสกการ์ดได้เก่งมาก', h11:'โจรสลัดผู้ตามหาขุมทรัพย์ใต้ทะเล ปิดตาข้างหนึ่งเพราะเท่',
  h12:'ซามูไรผู้ฟันลมได้ขาด เคลื่อนไหวเร็วจนเหลือแค่เงา', h13:'นักดนตรีพเนจร เพลงของเขาทำให้ทุกคนฮึกเหิม', h14:'เจ้าหญิงแห่งวังใต้ทะเล เสียงเพลงของเธอรักษาทุกบาดแผล',
  m15:'หมาป่าจากเขาน้ำแข็ง ลมหายใจเย็นจนแช่แข็งได้', m16:'ราชาค้างคาวผู้ตื่นเฉพาะคืนพระจันทร์เต็มดวง', m17:'สไลม์ที่กินสไลม์ตัวอื่นจนตัวโตและได้สวมมงกุฎ',
  m18:'โกเลมที่สร้างจากคริสตัลสีชมพู ส่องประกายยามโดนแสง', m19:'แมงกะพรุนที่สะสมไฟฟ้าจากพายุฝนฟ้าคะนอง', m20:'ปูที่อาศัยในภูเขาไฟ กระดองร้อนจนไข่สุกได้',
  n01:'หุ่นยนต์ที่วิศวกรสร้างไว้ปกป้องเมือง มีหัวใจเป็นแกนพลังงานแสง', n02:'ราชาแห่งสัตว์ทั้งปวง แผงคอสีทองส่องแสงเหมือนดวงอาทิตย์',
  u01:'ร่างรวมแห่งไฟ แข็งแกร่งดั่งภูเขาไฟ', u02:'ร่างรวมแห่งน้ำ อสรพิษยักษ์แห่งท้องทะเล', u03:'ร่างรวมแห่งลม ครึ่งนกครึ่งสิงห์ทองคำ', u04:'ร่างรวมแห่งแสง อัศวินผู้ส่องสว่าง', u05:'ร่างรวมแห่งความมืด สัตว์ร้ายหลายหัว',
  s01:'ยาที่ปรุงจากดอกไม้ข้างราง ดื่มแล้วสดชื่นทันที', s02:'ลูกไฟจากเตาหัวรถจักร ร้อนแรงไม่ปรานี', s04:'ถ่านหินชั้นดี เติมแล้วพลังพุ่งพรวด', s05:'จั่วการ์ดเร็วเหมือนขบวนด่วน',
  s06:'เวทมนตร์โบราณที่เรียกเพื่อนกลับมาจากสุสาน', s07:'พายุที่กวาดล้างกับดักทุกชนิด', s08:'เมื่อทุกคนร่วมใจ พลังก็ทวีคูณ', s03:'สายฟ้าจากฟ้าที่เลือกเป้าหมายได้เอง', f01:'วงเวทโบราณที่หลอมสองร่างให้เป็นหนึ่ง',
  r03:'โล่วิเศษที่สะท้อนการโจมตีกลับไป', r04:'ระเบิดที่ซ่อนไว้ใต้ราง ทำงานเมื่อเพื่อนถูกทำลาย', r02:'หลุมที่ขุดรอศัตรูตัวใหญ่', r01:'กำแพงกระจกที่ทำลายผู้โจมตีทุกตัว',
};
const dcLore = id => { const c = DC_CARDS[id]; return DC_LORE[id] || (c && DC_LORE[c.base]) || ''; };
/* ===== ดวลการ์ด: กรอบพรีเมียม ลายพิเศษ ดูการ์ด 3 มิติ ฟอยล์ วิวัฒนาการ ===== */
/* ภาพตัวละครบนสนามและในฉากต่อสู้ (รองรับน้องรถไฟมีของประจำตัว และทีมผู้กล้า) */
function dcFigArt0(c, mood){ const A = c.art;
  if (A.epic) return `<svg viewBox="0 0 84 66" class="dc-mfig dc-epicf md-${mood || 'idle'}">${dcEpicArt(A.epic, 'fig')}</svg>`;
  if (c.side === 't') return `<svg viewBox="0 -4 84 74" class="dc-mfig dc-trf md-${mood || 'idle'}" overflow="visible">${dcTrainFull(c, mood)}</svg>`;
  if (A.hero) return `<svg viewBox="0 -2 84 68" class="dc-mfig md-${mood || 'idle'}" overflow="visible">${dcHeroArt(A.hero, mood)}</svg>`;
  return `<svg viewBox="2 2 80 64" class="dc-mfig md-${mood || 'idle'}" overflow="visible">${dcMonArt(A, c.el)}</svg>`; }
/* กรอบตามระดับ: วาดทับขอบการ์ด */
function dcFrameDeco(c, u){
  const corner = (col, dk) => [[5, 5, 0], [95, 5, 90], [95, 141, 180], [5, 141, 270]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0c6 0 10 2 12 6c-3-2-6-2-8 0c-1-3-2-5-4-6zM0 0c0 6 2 10 6 12c-2-3-2-6 0-8c-3-1-5-2-6-4z" fill="${col}" stroke="${dk}" stroke-width=".5"/></g>`).join('');
  if (c.r === 'R') return `<rect x="4.5" y="4.5" width="91" height="137" rx="7" fill="none" stroke="#E8F0FF" stroke-width=".9" stroke-dasharray="1 2.4" opacity=".9"/>${[[7, 7], [93, 7], [93, 139], [7, 139]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#E8F0FF" stroke="#8CA6C8" stroke-width=".5"/>`).join('')}`;
  if (c.r === 'SR') return `<rect x="4.5" y="4.5" width="91" height="137" rx="7" fill="none" stroke="#FFE88A" stroke-width="1" opacity=".95"/>${corner('#FFD23F', '#A86B00')}`;
  if (c.r === 'UR') return `<rect x="4.5" y="4.5" width="91" height="137" rx="7" fill="none" stroke="#FFE88A" stroke-width="1"/>${corner('#FFD23F', '#A86B00')}<g>${[[50, 3.5], [50, 142.5]].map(([x, y]) => `<path d="M${x} ${y - 3}l3 3l-3 3l-3-3z" fill="#FF8FB8" stroke="#fff" stroke-width=".6"/>`).join('')}</g>`;
  if (c.r === 'FU') return `<rect x="4.5" y="4.5" width="91" height="137" rx="7" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="4 2"/>${corner('#E3D6FF', '#7E5BC9')}`;
  return '';
}
/* การ์ดลายพิเศษ: ภาพเต็มใบ */
function dcCardAlt(c, art, inst, u0){
  const u = 'al' + (++dcU), E = DC_EL[c.el], atk = inst ? dcAtk(inst) : c.atk;
  return `<svg viewBox="0 0 100 146" class="dc-svg r-${c.r} alt"><defs><radialGradient id="b${u}" cx="50%" cy="40%" r="80%"><stop offset="0" stop-color="${E.bg[0]}"/><stop offset=".7" stop-color="${E.bg[1]}"/><stop offset="1" stop-color="#140A30"/></radialGradient>
    <linearGradient id="h${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FF8FB8"/><stop offset=".25" stop-color="#FFE36E"/><stop offset=".5" stop-color="#8FE0B0"/><stop offset=".75" stop-color="#8EC5F2"/><stop offset="1" stop-color="#C9B2F5"/></linearGradient>
    <linearGradient id="t${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient><clipPath id="c${u}"><rect x="3" y="3" width="94" height="140" rx="8"/></clipPath></defs>
    <rect x="1.5" y="1.5" width="97" height="143" rx="9" fill="url(#b${u})"/><g clip-path="url(#c${u})">
    <g opacity=".35">${Array.from({length:10}, (_, i) => `<path d="M50 60L${50 + Math.cos(i * .63) * 90} ${60 + Math.sin(i * .63) * 90}" stroke="#fff" stroke-width="5"/>`).join('')}</g>
    <svg x="-14" y="16" width="128" height="100" viewBox="0 0 84 66" overflow="visible">${art}</svg><rect x="0" y="96" width="100" height="50" fill="url(#t${u})"/><rect class="dc-shine" x="-40" y="20" width="24" height="90" fill="#fff" opacity=".35" transform="rotate(25 50 60)"/>
    <g class="dc-lrsp">${[[14, 30], [84, 40], [20, 86], [80, 90], [50, 24]].map(([x, y], i) => `<path style="animation-delay:${i * .35}s" d="M${x} ${y - 4}l1.2 2.8l2.8 1.2l-2.8 1.2l-1.2 2.8l-1.2-2.8l-2.8-1.2l2.8-1.2z" fill="#fff"/>`).join('')}</g></g>
    <rect class="dc-holo" x="1.5" y="1.5" width="97" height="143" rx="9" fill="none" stroke="url(#h${u})" stroke-width="3"/>
    <rect x="22" y="6" width="56" height="12" rx="6" fill="#000a"/><text x="50" y="14.4" text-anchor="middle" font-size="${c.n.length > 14 ? 5.2 : c.n.length > 10 ? 6 : 7.4}" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${c.n}</text>
    <rect x="5" y="6" width="16" height="12" rx="6" fill="${E.c}" stroke="#fff" stroke-width="1"/><text x="13" y="14.4" text-anchor="middle" font-size="6.6" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${E.n}</text>
    <rect x="80" y="6" width="15" height="12" rx="6" fill="#FFD23F"/><text x="87.5" y="14.4" text-anchor="middle" font-size="5.8" font-weight="900" fill="#7A4A00" font-family="system-ui,sans-serif">พิเศษ</text>
    <g>${Array.from({length:c.lv}, (_, i) => `<path transform="translate(${50 - (c.lv - 1) * 3.6 + i * 7.2} 122) scale(.32)" d="M0-10l3 6.5l7 1l-5 5l1.2 7L0 6l-6.2 3.5L-5 2.5l-5-5l7-1z" fill="#FFD23F" stroke="#A86B00" stroke-width="1.4"/>`).join('')}</g>
    <text x="6" y="137" font-size="4.6" font-weight="900" fill="#FF9A9A" font-family="system-ui,sans-serif">ATK</text><text x="33" y="138.4" text-anchor="middle" font-size="10.4" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${atk}</text>
    <text x="54" y="137" font-size="4.6" font-weight="900" fill="#9EC5FF" font-family="system-ui,sans-serif">DEF</text><text x="80" y="138.4" text-anchor="middle" font-size="10.4" font-weight="900" fill="#fff" font-family="system-ui,sans-serif">${c.def}</text></svg>`;
}
/* ---------- ดูการ์ด 3 มิติ: ลากหมุน ฟอยล์ตามนิ้ว พลิกดูหลัง เรียกตัวละคร ---------- */
function dcInspect(id){
  const c = DC_CARDS[id]; if (!c) return; const col = dcCol(), have = col[id] || 0, evo = DC_EVO[c.base || id] && !c.alt ? DC_EVO[id] : null;
  const b = document.createElement('div'); b.className = 'dc-insp';
  b.innerHTML = `<i class="dc-inbg"></i><div class="dc-instage"><div class="dc-in3d"><div class="dc-inf">${dcCard(id)}<i class="dc-glare"></i></div><div class="dc-inb">${dcBack()}</div></div><div class="dc-inpop"></div></div>
    <div class="dc-inpanel"><b>${gEsc(c.n)}</b><small>${DC_RAR[c.r] ? DC_RAR[c.r].n : ''}${c.alt ? ' ลายพิเศษ' : ''}${have ? ` มีอยู่ ${have} ใบ` : ''}</small><p class="dc-inlore">${gEsc(dcLore(id))}</p>${c.k === 'm' ? `<p class="dc-insk">${gEsc(dcSkillName(id))}</p>` : ''}
    <div class="dc-shb">${c.k === 'm' ? '<button type="button" class="dc-btn main" data-call>เรียกตัวละครออกมา</button>' : ''}<button type="button" class="dc-btn" data-flip>พลิกดูด้านหลัง</button>${c.k === 'm' && have && !c.fu ? `<button type="button" class="dc-btn star" data-star>${dcStarOf(id) >= 5 ? 'ดาวเต็ม ★★★★★' : `อัปดาว ${'★'.repeat(dcStarOf(id))}☆ (${dcStarOf(id) + 1} ใบ + ${dcStarCost(id)} เหรียญ)`}</button>` : ''}${evo ? `<button type="button" class="dc-btn evo" data-evo>วิวัฒนาการ (${evo.n} ใบ + ${evo.c} เหรียญ)</button>` : ''}<button type="button" class="dc-btn ghost" data-x>ปิด</button></div><small class="dc-inhint">ลากนิ้วบนการ์ดเพื่อเอียงดูประกาย</small></div>`;
  document.body.appendChild(b); dcSnd('spell');
  const card = b.querySelector('.dc-in3d'), glare = b.querySelector('.dc-glare'), stg = b.querySelector('.dc-instage'); let flip = 0, rx = 0, ry = 0;
  const apply = () => { card.style.transform = `rotateX(${rx}deg) rotateY(${ry + flip * 180}deg)`; glare.style.background = `radial-gradient(circle at ${50 + ry * 2.2}% ${50 - rx * 2.2}%,#ffffffaa,transparent 45%),linear-gradient(${110 + ry * 3}deg,transparent 30%,#FF8FB855 42%,#FFE36E55 50%,#8EC5F255 58%,transparent 70%)`; };
  stg.onpointermove = e => { const R = stg.getBoundingClientRect(); ry = ((e.clientX - R.left) / R.width - .5) * 36; rx = -((e.clientY - R.top) / R.height - .5) * 30; apply(); };
  stg.onpointerleave = () => { rx = 0; ry = 0; apply(); };
  let t0 = 0; const idle = () => { if (!b.isConnected) return; if (Date.now() - t0 > 1200) { const t = Date.now() / 1000; rx = Math.sin(t * 1.1) * 6; ry = Math.cos(t * .8) * 10; apply(); } requestAnimationFrame(idle); }; stg.addEventListener('pointermove', () => t0 = Date.now()); idle();
  const ori = e => { if (e.beta == null) return; t0 = Date.now(); rx = Math.max(-25, Math.min(25, (e.beta - 45) * .6)); ry = Math.max(-30, Math.min(30, e.gamma * .8)); apply(); };
  window.addEventListener('deviceorientation', ori);
  const close = () => { window.removeEventListener('deviceorientation', ori); b.remove(); };
  b.querySelector('[data-x]').onclick = close; b.querySelector('.dc-inbg').onclick = close;
  b.querySelector('[data-flip]').onclick = () => { flip = 1 - flip; apply(); dcSnd('set'); };
  const cb = b.querySelector('[data-call]'); if (cb) cb.onclick = () => { const pop = b.querySelector('.dc-inpop'); pop.innerHTML = `<i class="dc-inpil"></i><span class="dc-inchar">${dcFigArt(c, 'win')}</span>`; pop.classList.remove('on'); void pop.offsetWidth; pop.classList.add('on'); dcSnd(c.lv >= 7 ? 'boss' : 'summon'); try { if (c.k === 'm') d3Viewer(pop.querySelector('.dc-inchar'), id, 'win'); } catch(e) {} };
  const sbt = b.querySelector('[data-star]'); if (sbt) sbt.onclick = () => { if (dcStarUp(id)) { close(); dcStarCine(id); } };
  const eb = b.querySelector('[data-evo]'); if (eb) eb.onclick = () => { const col2 = dcCol(); if ((col2[id] || 0) < evo.n) { gToast(`ต้องมีการ์ดใบนี้ ${evo.n} ใบ ตอนนี้มี ${col2[id] || 0} ใบ`); return; } if (dcCoin() < evo.c) { gToast(`เหรียญไม่พอ ต้องใช้ ${evo.c} เหรียญ`); return; }
    col2[id] -= evo.n; if (col2[id] <= 0) delete col2[id]; col2[evo.to] = (col2[evo.to] || 0) + 1; dcPut('dutyDcCol', col2); dcAddCoin(-evo.c); close(); dcEvolveCine(id, evo.to); };
}
function dcEvolveCine(from, to){ const A = DC_CARDS[from], B = DC_CARDS[to], b = document.createElement('div'); b.className = 'dc-evo el-' + B.el;
  b.innerHTML = `<i class="dc-bray"></i><span class="dc-evf">${dcFigArt(A, 'idle')}</span><span class="dc-evt">${dcFigArt(B, 'win')}</span><i class="dc-fflash"></i><div class="dc-btxt"><em class="dc-brar">วิวัฒนาการ!</em><b>${gEsc(A.n)} กลายร่างเป็น ${gEsc(B.n)}!</b><small>ATK ${B.atk}   ${DC_RAR[B.r].n}</small></div><button type="button" class="dc-btn main" data-ok>เยี่ยมเลย!</button>`;
  document.body.appendChild(b); dcSnd('spell'); setTimeout(() => dcSnd('boss'), 1500); setTimeout(() => pcConfetti(), 1700);
  b.querySelector('[data-ok]').onclick = () => { b.remove(); dcInspect(to); }; }
/* ===== ดวลการ์ด: น้องรถไฟรูปทรงเฉพาะตัว มีแขนขา และท่าเปิดตัวเฉพาะแบบ ===== */
const DC_SHAPE = {t01:'steam', t02:'tram', t03:'bullet', t04:'metro', t05:'steam', t06:'tram', t07:'bullet', t08:'metro', t09:'mono', t10:'bullet', t11:'steam', t14:'tram', t12:'mono', t13:'mono',
  e01:'steam', e02:'steam', e03:'tram', e04:'tram', e05:'bullet', e06:'bullet'};
/* ใบหน้าในกระจกหน้ารถ */
function dcTrainFace(cx, cy, s, mood, dk){
  const e = mood === 'hurt' ? `<path d="M${cx - 9} ${cy}q3.5 2.6 7 0M${cx + 2} ${cy}q3.5 2.6 7 0" stroke="#2A1830" stroke-width="2" fill="none" stroke-linecap="round"/><path class="pcx-tear" d="M${cx - 7} ${cy + 3}q-2 6 0 9M${cx + 7} ${cy + 3}q2 6 0 9" stroke="#7EC8F0" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
    : mood === 'win' ? `<path d="M${cx - 9} ${cy + 1}q3.5-4 7 0M${cx + 2} ${cy + 1}q3.5-4 7 0" stroke="#2A1830" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    : `<g class="pcm-blink" style="transform-box:fill-box;transform-origin:center"><ellipse cx="${cx - 5.5}" cy="${cy}" rx="${3 * s}" ry="${3.7 * s}" fill="#2A1830"/><ellipse cx="${cx + 5.5}" cy="${cy}" rx="${3 * s}" ry="${3.7 * s}" fill="#2A1830"/><circle cx="${cx - 4.6}" cy="${cy - 1.5}" r="${1.2 * s}" fill="#fff"/><circle cx="${cx + 6.4}" cy="${cy - 1.5}" r="${1.2 * s}" fill="#fff"/><circle cx="${cx - 6.6}" cy="${cy + 1.6}" r=".55" fill="#fff"/><circle cx="${cx + 4.4}" cy="${cy + 1.6}" r=".55" fill="#fff"/></g>`;
  const brow = mood === 'atk' ? `<path d="M${cx - 10} ${cy - 6}l7 2.4M${cx + 10} ${cy - 6}l-7 2.4" stroke="#2A1830" stroke-width="1.8" stroke-linecap="round"/>` : '';
  const m = mood === 'hurt' ? `<ellipse cx="${cx}" cy="${cy + 7}" rx="2" ry="2.4" fill="#7A2340"/>` : mood === 'atk' || mood === 'win' ? `<path d="M${cx - 4} ${cy + 5}q4 5 8 0z" fill="#7A2340"/><path d="M${cx - 2.6} ${cy + 5.4}h5.2" stroke="#fff" stroke-width="1"/>` : `<path d="M${cx - 3.4} ${cy + 5.4}q3.4 3.4 6.8 0" stroke="#2A1830" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
  return `${e}${brow}<ellipse cx="${cx - 10}" cy="${cy + 4}" rx="2.6" ry="1.6" fill="#FF8FB1" opacity=".7"/><ellipse cx="${cx + 10}" cy="${cy + 4}" rx="2.6" ry="1.6" fill="#FF8FB1" opacity=".7"/>${m}`;
}
/* แขน: ท่าตามอารมณ์ */
function dcTrainArms(C, mood, y0){
  const P = mood === 'atk' ? [[13, y0 + 4], [76, y0 - 12]] : mood === 'win' ? [[9, y0 - 18], [75, y0 - 18]] : mood === 'hurt' ? [[24, y0 - 8], [60, y0 - 8]] : [[15, y0 + 9], [68, y0 + 8]];
  const arm = (x0, [x, y], cls) => `<g class="${cls}" style="transform-origin:${x0}px ${y0}px"><path d="M${x0} ${y0}Q${(x0 + x) / 2} ${Math.max(y0, y) + 3} ${x} ${y}" stroke="${C.dk}" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="M${x0} ${y0}Q${(x0 + x) / 2} ${Math.max(y0, y) + 3} ${x} ${y}" stroke="${C.bg}" stroke-width="3.2" fill="none" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="3.8" fill="#fff" stroke="${C.dk}" stroke-width="1.3"/></g>`;
  return arm(21, P[0], mood === 'win' ? 'dc-armup' : '') + arm(63, P[1], mood === 'atk' ? 'dc-armpunch' : mood === 'win' ? 'dc-armup r' : 'dc-armw');
}
const dcWheels = (C, y) => `<g class="dc-wheels">${[29, 55].map(x => `<g class="dc-whl" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="5.2" fill="#3B3340" stroke="${C.dk}" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="2" fill="#C9C2D8"/><path d="M${x - 4.6} ${y}h9.2M${x} ${y - 4.6}v9.2" stroke="#6A6070" stroke-width="1"/></g>`).join('')}</g>`;
/* ตัวรถ 5 แบบ (มุมมองด้านหน้า) */
function dcTrainBody(c, mood){
  const C = PC_MYCOL[c.art.col] || PC_MYCOL[0], u = 'tb' + (++dcU), sh = DC_SHAPE[c.base || c.id] || 'mono';
  const defs = `<defs><linearGradient id="b${u}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".2" stop-color="${C.lt || C.bg}"/><stop offset=".7" stop-color="${C.bg}"/><stop offset="1" stop-color="${C.dk}"/></linearGradient>
    <linearGradient id="g${u}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".65" stop-color="#E6F3FF"/><stop offset="1" stop-color="#BCDDF8"/></linearGradient>
    <radialGradient id="h${u}" cx="40%" cy="35%"><stop offset="0" stop-color="#FFFDF0"/><stop offset=".6" stop-color="#FFE27A"/><stop offset="1" stop-color="#E9A825"/></radialGradient></defs>`;
  const B = `url(#b${u})`, G = `url(#g${u})`, H = `url(#h${u})`, hl = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r || 3}" fill="${H}" stroke="${C.dk}" stroke-width="1"/><circle cx="${x - .9}" cy="${y - .9}" r=".9" fill="#fff"/>`;
  const glint = (d) => `<path d="${d}" fill="#fff" opacity=".45"/>`;
  let body = '', face = '', armsY = 38, top = 8, eyeY = 26, bottom = 56, feet = '';
  if (sh === 'mono') { /* โมโนเรลสายสีชมพู: คร่อมรางคานคอนกรีต */
    body = `<rect x="33" y="56" width="18" height="12" fill="#B9B2BE" stroke="#7E7686" stroke-width=".8"/><path d="M18 50h48v8c0 3-2 5-5 5H23c-3 0-5-2-5-5z" fill="#4A4250" stroke="#2A2430" stroke-width=".8"/>
      <path d="M20 52V22Q20 7 42 7Q64 7 64 22V52Z" fill="${B}" stroke="${C.dk}" stroke-width="1.4"/><rect x="31" y="9" width="22" height="5" rx="2" fill="#2A1830"/><path d="M34 11.5h4M40 11.5h10" stroke="#FF8FB8" stroke-width="1.2"/>
      <path d="M24 17Q42 12 60 17L58 36Q42 40 26 36Z" fill="${G}" stroke="${C.dk}" stroke-width="1.2"/>${glint('M27 19Q34 16 38 16L30 34Q27 33 26 32Z')}<path d="M20 41h44v4H20z" fill="#fff" opacity=".85"/><path d="M20 45h44v2H20z" fill="${C.dk}" opacity=".5"/>${hl(27, 48, 2.6)}${hl(57, 48, 2.6)}`;
    eyeY = 25; feet = ''; armsY = 34; top = 7; }
  else if (sh === 'bullet') { /* รถด่วนหัวกระสุน */
    body = `<path d="M42 5C59 5 67 22 67 40V54H17V40C17 22 25 5 42 5Z" fill="${B}" stroke="${C.dk}" stroke-width="1.4"/><path d="M17 40l-6 10h8zM67 40l6 10h-8z" fill="${C.dk}"/>
      <path d="M25 22Q42 13 59 22L57 34Q42 30 27 34Z" fill="${G}" stroke="${C.dk}" stroke-width="1.2"/>${glint('M28 22Q34 19 38 18L31 32Q29 32 27 32Z')}
      <path d="M20 40Q42 46 64 40" stroke="#fff" stroke-width="3" fill="none"/><path d="M22 44Q42 50 62 44" stroke="${C.dk}" stroke-width="1.6" fill="none"/>${hl(26, 47, 2.4)}${hl(58, 47, 2.4)}<path d="M38 52h8" stroke="#2A2430" stroke-width="2" stroke-linecap="round"/>`;
    eyeY = 27; feet = dcWheels(C, 58); armsY = 36; top = 6; }
  else if (sh === 'steam') { /* หัวรถจักรไอน้ำ: หน้าอยู่บนประตูหม้อไอน้ำ */
    body = `<rect x="35" y="0" width="14" height="10" rx="2" fill="#4A4250" stroke="#2A2430" stroke-width=".9"/><rect x="33" y="-2" width="18" height="4" rx="2" fill="#5A5262"/><g class="dc-steam">${[0, 1, 2].map(i => `<circle cx="${42 + (i - 1) * 5}" cy="${-5 - i * 4}" r="${3 + i}" fill="#fff" opacity=".75" style="animation-delay:${i * .4}s"/>`).join('')}</g>
      <rect x="15" y="16" width="54" height="38" rx="6" fill="${B}" stroke="${C.dk}" stroke-width="1.4"/><circle cx="42" cy="31" r="18" fill="#5A5262" stroke="#2A2430" stroke-width="1.2"/><circle cx="42" cy="31" r="15" fill="${G}"/>${glint('M31 24a13 13 0 0 1 9-7l-3 6z')}
      ${hl(42, 11, 3.6)}<path d="M18 54L42 66L66 54Z" fill="#E5484D" stroke="#8A1020" stroke-width="1"/><path d="M26 56l4 6M34 56l3 8M42 56v9M50 56l-3 8M58 56l-4 6" stroke="#8A1020" stroke-width="1"/>
      ${[16, 68].map(x => `<g class="dc-whl" style="transform-origin:${x}px 52px"><circle cx="${x}" cy="52" r="7" fill="#C0392B" stroke="#5A1A12" stroke-width="1.2"/><circle cx="${x}" cy="52" r="2.2" fill="#FFD23F"/><path d="M${x - 6} 52h12M${x} 46v12M${x - 4.2} 47.8l8.4 8.4M${x + 4.2} 47.8l-8.4 8.4" stroke="#5A1A12" stroke-width=".9"/></g>`).join('')}`;
    eyeY = 29; feet = ''; armsY = 36; top = 2; }
  else if (sh === 'tram') { /* รถราง: มีแพนโทกราฟบนหลังคา */
    body = `<path d="M36 10l6-8l6 8M30 2h24" stroke="#4A4250" stroke-width="1.6" fill="none"/><rect x="16" y="10" width="52" height="46" rx="7" fill="${B}" stroke="${C.dk}" stroke-width="1.4"/><rect x="27" y="13" width="30" height="5" rx="1.6" fill="#2A1830"/><path d="M30 15.5h8M40 15.5h14" stroke="#FFE36E" stroke-width="1.1"/>
      <rect x="21" y="20" width="42" height="18" rx="4" fill="${G}" stroke="${C.dk}" stroke-width="1.2"/>${glint('M24 22h10l-6 14h-4z')}<rect x="16" y="42" width="52" height="3" fill="#fff" opacity=".8"/><rect x="18" y="50" width="48" height="5" rx="2" fill="#4A4250"/>${hl(24, 47, 2.4)}${hl(60, 47, 2.4)}`;
    eyeY = 28; feet = dcWheels(C, 59); armsY = 34; top = 4; }
  else { /* metro: รถไฟฟ้าใต้ดิน */
    body = `<circle cx="42" cy="8" r="2.4" fill="#FF6B6B" class="dc-pulse"/><path d="M18 18Q18 10 26 10H58Q66 10 66 18V56H18Z" fill="${B}" stroke="${C.dk}" stroke-width="1.4"/>
      <path d="M22 16H62V36Q42 40 22 36Z" fill="${G}" stroke="${C.dk}" stroke-width="1.2"/><path d="M42 16v3" stroke="${C.dk}" stroke-width="1"/>${glint('M25 18h9l-6 16h-3z')}
      <rect x="22" y="42" width="40" height="3.4" rx="1.7" fill="#FFF3B0" class="dc-pulse"/><rect x="38" y="52" width="8" height="5" rx="1.4" fill="#6A6070"/>${hl(26, 49, 2.2)}${hl(58, 49, 2.2)}`;
    eyeY = 26; feet = dcWheels(C, 59); armsY = 36; top = 8; }
  face = dcTrainFace(42, eyeY, 1, mood, C.dk);
  /* หมวก แว่น ผ้าพันคอ จากชุดเดิม */
  const f = c.art.fit, fit = !f || f === 'none' ? '' : ['glass', 'heart'].includes(f) ? `<g transform="translate(42 ${eyeY}) scale(.86)">${pcFitSvg(f)}</g>` : f === 'scarf' ? `<g transform="translate(42 ${bottom - 21}) scale(.9)">${pcFitSvg(f)}</g>` : `<g transform="translate(42 ${top + 17}) scale(.78)">${pcFitSvg(f)}</g>`;
  const ang = mood === 'atk' ? `<g class="pcx-ang"><path d="M66 6l3 4l4-3l-1 5l5 1l-5 2l1 5l-4-3l-3 4l-1-5l-5-1l5-2z" fill="#E5484D" stroke="#fff" stroke-width=".8"/></g>` : '';
  return `${defs}<ellipse cx="42" cy="65" rx="24" ry="3" fill="#000" opacity=".25"/>${feet}${body}${face}${fit}${dcTrainArms(C, mood, armsY)}${ang}`;
}
function dcTrainFull(c, mood){
  const A = c.art, K = DC_KIT[c.base || c.id] || DC_KIT[c.kit] || {};
  const fx = {fire:'<path d="M10 60c-4-10 2-16 2-24c4 4 4 8 4 8c2-6 6-8 6-14c6 6 8 14 6 22" fill="#FF8A3D" opacity=".45"/><path d="M74 60c4-10-2-16-2-24c-4 4-4 8-4 8c-2-6-6-8-6-14c-6 6-8 14-6 22" fill="#FF8A3D" opacity=".45"/>',
    fire2:'<g class="dc-flk" style="transform-origin:42px 64px"><path d="M4 64c-4-16 4-26 6-40c6 6 6 12 6 12c4-10 10-14 10-24c10 10 14 24 10 40M80 64c4-16-4-26-6-40c-6 6-6 12-6 12c-4-10-10-14-10-24c-10 10-14 24-10 40" fill="#FF6B3D" opacity=".45"/></g>',
    holy:dcSoftAura('#FFF3B0', 1), aura:dcSoftAura((DC_EL[c.el] || DC_EL.light).c)}[A.fx] || '';
  return `${fx}${K.back || ''}${dcTrainBody(c, mood || 'idle')}${K.front || ''}`;
}

/* ---------- ท่าเปิดตัวเฉพาะแบบ ---------- */
const DC_FLY = ['bat', 'eagle', 'dragon', 'garuda'];
function dcEntType(c){ if (!c) return 'ground'; if (c.side === 't') return 'rail'; if (c.side === 'h' || c.side === 'f') return 'warp';
  if (DC_FLY.includes(c.art.m) || ['pdragon', 'phoenix'].includes(c.art.epic)) return 'sky'; if (c.side === 'b') return 'leap'; return 'ground'; }
function dcEntrance(p, z, type){
  const el = dcZoneEl(p, 'mon', z); if (!el) return 1000; const C = dcCenter(el), bot = C.R.bottom - 12, mk = (cls, css, h) => { const d = document.createElement('div'); d.className = cls; d.style.cssText = css; if (h) d.innerHTML = h; document.body.appendChild(d); return d; };
  if (type === 'rail') { const r = mk('dc-rail', `left:${C.x}px;top:${bot}px`); setTimeout(() => r.remove(), 1500); pcSnd('horn'); setTimeout(() => { dcSparks(C.x - 14, bot, '#FFE36E', 10); dcSparks(C.x + 14, bot, '#FFE36E', 10); dcPuff(C.x, bot); }, 760); return 1150; }
  if (type === 'ground') { const k = mk('dc-crack', `left:${C.x}px;top:${bot}px`); setTimeout(() => k.remove(), 1300); dcShakeDir(0, 1, 1); dcSnd('hit');
    for (let i = 0; i < 8; i++) { const s = mk('dc-rock', `left:${C.x}px;top:${bot}px`), a = -Math.PI * (.15 + Math.random() * .7), d = 30 + Math.random() * 40; s.animate([{transform:'translate(-50%,-50%)'}, {transform:`translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d}px)) rotate(${Math.random() * 360}deg)`, opacity:0}], {duration:700, easing:'cubic-bezier(.2,.8,.4,1)'}).finished.then(() => s.remove()); }
    setTimeout(() => { const sm = mk('dc-smoke', `left:${C.x}px;top:${bot - 10}px;background:radial-gradient(circle,#B48BF0aa,#4E2C9455 60%,transparent 72%)`); setTimeout(() => sm.remove(), 900); }, 200); return 1100; }
  if (type === 'warp') { const w = mk('dc-warpc', `left:${C.x}px;top:${bot}px`, '<i></i><b></b>'); setTimeout(() => w.remove(), 1400); dcSnd('spell'); return 1250; }
  if (type === 'leap') { setTimeout(() => { dcPuff(C.x, bot); dcSparks(C.x, bot - 10, '#8FE0B0', 10); dcSnd('pop'); }, 820); dcSnd('draw'); return 1100; }
  if (type === 'sky') { const s = mk('dc-skysh', `left:${C.x}px;top:${bot}px`); setTimeout(() => s.remove(), 1200); setTimeout(() => { dcDust(p, z, true); }, 820); return 1200; }
  return 1000;
}
/* ===== ดวลการ์ด: ฉากสนามต่อสู้แบบเต็ม (ท้องฟ้า ฉากหลัง พื้นสนาม แท่นเวท อนุภาค HUD) ===== */
const DC_SCN = {
  fire:{sky:['#2A0604', '#7A1A06', '#F2602A'], far:`<path d="M0 230L60 170L95 190L150 90L175 110L200 80L230 120L270 150L330 120L400 180V300H0z" fill="#3A0A06"/><path d="M150 90L175 110L200 80L190 95L175 88z" fill="#FFB547"/><path d="M178 92q-6 40-30 80q20-10 40-60z" fill="#FF6B3D" opacity=".75"/><path d="M0 250L70 215L130 235L200 205L280 230L340 210L400 235V300H0z" fill="#1E0402"/>`, glow:'#FF6B3D', pt:'ember'},
  water:{sky:['#041330', '#0E3A7A', '#3FA9F5'], far:`<circle cx="300" cy="70" r="30" fill="#E8F6FF" opacity=".9"/><circle cx="300" cy="70" r="46" fill="#CDEBFF" opacity=".15"/><path d="M0 200q50-12 100 0t100 0t100 0t100 0V300H0z" fill="#0A2A5A"/><path class="dc-scw" d="M0 215q25-8 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0V300H0z" fill="#123E7A"/><path d="M40 200l10-40l6 10l8-28l10 58z" fill="#06203F"/><path d="M330 200l8-30l6 10l6-20l8 40z" fill="#06203F"/>`, glow:'#3FA9F5', pt:'bubble'},
  wind:{sky:['#0B2E3A', '#1F7A6A', '#A8EFC6'], far:`<g class="dc-scc"><ellipse cx="80" cy="60" rx="40" ry="10" fill="#fff" opacity=".35"/><ellipse cx="300" cy="40" rx="55" ry="12" fill="#fff" opacity=".3"/></g><path d="M250 110h70l-10 22h-50z" fill="#2F7A55"/><path d="M262 132l14 26l16-26z" fill="#5A4030"/><path d="M60 140h50l-8 16h-34z" fill="#2F7A55"/><path d="M0 220q80-60 160-20t140-10t100 10V300H0z" fill="#1F6A48"/><path d="M0 245q100-40 200-10t200-10V300H0z" fill="#0E3A28"/>`, glow:'#4FC487', pt:'leaf'},
  light:{sky:['#3A2A08', '#C98A14', '#FFF1B0'], far:`<g class="dc-scr" style="transform-origin:200px 60px">${Array.from({length:12}, (_, i) => `<path d="M200 60L${200 + Math.cos(i * .524) * 420} ${60 + Math.sin(i * .524) * 420}L${200 + Math.cos(i * .524 + .14) * 420} ${60 + Math.sin(i * .524 + .14) * 420}z" fill="#FFF6D8" opacity=".14"/>`).join('')}</g><circle cx="200" cy="60" r="26" fill="#FFF6D8"/><path d="M90 230V140h14v90M296 230V140h14v90M140 230V120h12v110M248 230V120h12v110" fill="#E8C880" opacity=".75"/><path d="M80 140h240l-20-24H100z" fill="#E8C880" opacity=".8"/><path d="M0 230h400V300H0z" fill="#8A6010"/>`, glow:'#FFC93C', pt:'spark'},
  dark:{sky:['#05020D', '#1A0B33', '#4E2C94'], far:`<circle cx="90" cy="70" r="28" fill="#C9A2FF" opacity=".85"/><circle cx="100" cy="64" r="26" fill="#1A0B33"/><path d="M200 230V120l10-20l10 20v-30l12-24l12 24v30l10-20l10 20v110z" fill="#0A0418"/><path d="M226 130h12v12h-12z" fill="#FF3B4A" opacity=".8"/><path d="M0 240l40-30l30 20l50-40l40 30l50-20l60 30l50-30l80 40V300H0z" fill="#0A0418"/>`, glow:'#8A5CD8', pt:'mote'},
};
function dcStageHtml(el, el2, ult){
  const s = DC_SCN[el] || DC_SCN.dark, g2 = (DC_SCN[el2] || s).glow;
  const pts = Array.from({length:22}, (_, i) => `<i style="left:${(i * 37 + 11) % 100}%;top:${(i * 53 + 7) % 100}%;--d:${(i % 7) * .45}s;--s:${.6 + (i % 4) * .25}"></i>`).join('');
  return `<div class="dc-sg sc-${el}${ult ? ' ult' : ''}" style="--g1:${s.glow};--g2:${g2}">
    <div class="dc-sgsky" style="background:linear-gradient(180deg,${s.sky[0]},${s.sky[1]} 55%,${s.sky[2]})"></div>
    <svg class="dc-sgfar" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice">${s.far}</svg>
    <div class="dc-sgfl"><i></i></div><i class="dc-sgfog"></i>
    <div class="dc-sgpt pt-${s.pt}">${pts}</div><i class="dc-sgvig"></i>
    ${ult ? '<i class="dc-sgult"></i>' : ''}</div>`;
}
const dcPlat = c => `<span class="dc-plat" style="--pc:${DC_EL[c.el].c}"><svg viewBox="-50 -50 100 100"><circle r="46" fill="none" stroke="currentColor" stroke-width="2"/><circle r="38" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3"/>${Array.from({length:6}, (_, i) => `<path d="M0 -38L${(Math.sin(i * 1.047 + .52) * 38).toFixed(1)} ${(-Math.cos(i * 1.047 + .52) * 38).toFixed(1)}" stroke="currentColor" stroke-width=".8" transform="rotate(${i * 60})"/>`).join('')}<circle r="20" fill="currentColor" opacity=".18"/></svg><span class="dc-platc">${dcCard(c.id)}</span><i class="dc-platb"></i></span>`;
function dcHud(A, T, o, lpT){
  const tv = T ? (o.dpos === 'def' ? T.def : T.atk) : lpT, tl = T ? (o.dpos === 'def' ? 'DEF' : 'ATK') : 'LP';
  const pct = v => Math.max(8, Math.min(100, v / (T ? 3500 : 8000) * 100)).toFixed(0);
  return `<div class="dc-hud"><div class="dc-hb a"><b>${gEsc(A.n)}</b><span class="dc-hbar"><i style="width:${pct(A.atk)}%"></i></span><small>ATK ${A.atk + (o.team ? 500 : 0)}  ธาตุ${DC_EL[A.el].n}</small></div>
    <b class="dc-hvs">VS</b>
    <div class="dc-hb t"><b>${gEsc(T ? T.n : dcName(1 - o.p))}</b><span class="dc-hbar"><i data-v="${tv}" style="width:${pct(tv)}%"></i></span><small>${tl} ${tv}${T ? '  ธาตุ' + DC_EL[T.el].n : ''}</small></div></div>`;
}
/* แท่งพลังลดตอนโดน */
function dcHudHit(b, side, frac){ const i = b.querySelector(`.dc-hb.${side} .dc-hbar i`); if (!i) return; const w = parseFloat(i.style.width) || 0; i.parentNode.classList.add('hit'); i.style.width = Math.max(0, w * (1 - frac)).toFixed(0) + '%'; }
/* คลื่นกระแทก + รอยร้าว */
function dcShock(x, y, col, big){ const w = document.createElement('i'); w.className = 'dc-shock' + (big ? ' big' : ''); w.style.cssText = `left:${x}px;top:${y}px;--sc:${col}`; document.body.appendChild(w); setTimeout(() => w.remove(), 700); }
function dcCrack(x, y){ const c = document.createElement('div'); c.className = 'dc-crack'; const L = Array.from({length:9}, (_, i) => { const a = i * .7 + Math.random() * .4; let px = x, py = y, d = `M${x} ${y}`; for (let k = 0; k < 4; k++) { px += Math.cos(a + (Math.random() - .5) * .6) * (40 + Math.random() * 50); py += Math.sin(a + (Math.random() - .5) * .6) * (40 + Math.random() * 50); d += `L${px.toFixed(0)} ${py.toFixed(0)}`; } return d; }).join('');
  c.innerHTML = `<svg width="100%" height="100%"><path d="${L}" fill="none" stroke="#000" stroke-width="5" opacity=".35"/><path d="${L}" fill="none" stroke="#fff" stroke-width="2"/></svg>`; document.body.appendChild(c); setTimeout(() => c.remove(), 1100); }
/* ===== ดวลการ์ด: ปลดปล่อยวิญญาณ ท่าที่ออกมาเป็นสัตว์ยักษ์ (มังกร ฟีนิกซ์ อินทรี สิงห์) ===== */
const DC_SPIRIT = {
  fire:{k:'bird', n:'ฟีนิกซ์เพลิง', a:'#FFE36E', b:'#FF6B3D', c:'#B8160A'},
  water:{k:'dragon', n:'มังกรวารี', a:'#E8F6FF', b:'#3FA9F5', c:'#0E3A7A'},
  wind:{k:'bird', n:'อินทรีพายุ', a:'#E8FFF0', b:'#4FC487', c:'#0E5A38'},
  light:{k:'lion', n:'สิงห์ทองคำ', a:'#FFFBE0', b:'#FFC93C', c:'#A8700A'},
  dark:{k:'dragon', n:'มังกรเงาอเวจี', a:'#F0E0FF', b:'#8A5CD8', c:'#2A0B50', eye:'#FF3B4A'},
};
function dcSpiritSvg(S){ const {a, b, c} = S, eye = S.eye || '#fff';
  const defs = `<defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient><filter id="spf"><feGaussianBlur stdDeviation="2.2" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  if (S.k === 'dragon') {
    const segs = Array.from({length:15}, (_, i) => { const x = 18 + i * 13.5, y = 60 + Math.sin(i * .62) * 18, r = 7 + i * .75;
      return `<g class="dc-spseg" style="--i:${i}"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#spg)" stroke="${a}" stroke-width="1.2"/><path d="M${x - 3} ${y - r}l4 -${6 + i * .4}l4 ${6 + i * .4}z" fill="${a}" opacity=".9"/><path d="M${x - r * .5} ${y + 1}q${r * .5} ${r * .5} ${r} 0" stroke="${c}" stroke-width="1" fill="none" opacity=".6"/></g>`; }).join('');
    return `<svg viewBox="0 0 300 120" class="dc-spsvg">${defs}
      <path d="M18 60q-14 -8 -16 -22q8 10 20 12z" fill="${b}" stroke="${a}"/>${segs}
      <g class="dc-sphead"><path d="M232 44q30 -10 52 4l14 6l-12 4q-8 2 -14 -1q-6 4 -14 4z" fill="url(#spg)" stroke="${a}" stroke-width="1.4"/>
      <path class="dc-spjaw" d="M236 62q22 10 46 2l-4 8q-24 8 -44 -2z" fill="${c}" stroke="${a}" stroke-width="1.2"/>
      <path d="M262 56l3 6l3 -6M272 56l3 6l3 -6M268 66l3 -5l3 5" fill="#fff"/>
      <path d="M240 42q-8 -22 -26 -30q14 14 16 32zM252 40q0 -24 -12 -38q6 18 4 40z" fill="${a}" stroke="${c}"/>
      <path d="M284 52q22 -4 30 -18M282 56q20 8 24 26" stroke="${a}" stroke-width="2" fill="none" class="dc-spwh"/>
      <ellipse cx="262" cy="48" rx="5" ry="3.4" fill="${eye}"/><ellipse cx="263" cy="48" rx="1.4" ry="3" fill="#000"/>
      <path d="M232 50q-10 4 -18 14" stroke="${a}" stroke-width="5" fill="none" opacity=".8"/></g>
      <g class="dc-spclaw"><path d="M120 78l-8 22l6 -4l2 8l4 -10l4 6l-2 -20z" fill="${a}" stroke="${c}"/><path d="M200 80l-6 20l6 -4l3 8l3 -10l5 5l-4 -19z" fill="${a}" stroke="${c}"/></g></svg>`; }
  if (S.k === 'bird') {
    const wing = s => `<g class="dc-spwing ${s}"><path d="M150 64C${s === 'l' ? '110 20 50 0 6 10c26 10 40 22 50 36c-20 -2 -34 4 -40 12c26 -4 46 2 60 10c-14 4 -22 12 -22 20c30 -14 64 -20 96 -24' : '190 20 250 0 294 10c-26 10 -40 22 -50 36c20 -2 34 4 40 12c-26 -4 -46 2 -60 10c14 4 22 12 22 20c-30 -14 -64 -20 -96 -24'}z" fill="url(#spg)" stroke="${a}" stroke-width="1.5"/></g>`;
    return `<svg viewBox="0 0 300 160" class="dc-spsvg">${defs}
      <g class="dc-sptail">${[-14, 0, 14].map(o => `<path d="M150 90q${o * .4} 30 ${o} 66q-${8 + o * .2} -26 -${o * .4 + 2} -66z" fill="${b}" stroke="${a}" opacity=".9"/>`).join('')}</g>
      ${wing('l')}${wing('r')}<ellipse cx="150" cy="72" rx="16" ry="26" fill="url(#spg)" stroke="${a}" stroke-width="1.5"/>
      <circle cx="150" cy="42" r="13" fill="url(#spg)" stroke="${a}" stroke-width="1.5"/><path d="M146 50l4 12l4 -12z" fill="#FFD23F" stroke="${c}"/>
      <path d="M140 32q-6 -16 -2 -26q4 10 8 18zM150 29q0 -18 6 -26q0 12 -2 26zM158 32q8 -12 16 -16q-6 10 -10 20z" fill="${a}" stroke="${b}"/>
      <path d="M142 40l5 3M158 40l-5 3" stroke="${c}" stroke-width="2"/><circle cx="145" cy="44" r="2" fill="${eye}"/><circle cx="155" cy="44" r="2" fill="${eye}"/></svg>`; }
  if (S.k === 'angel') {
    const wing = sd => { const m = sd === 'l' ? -1 : 1; return `<g class="dc-spwing ${sd}" style="transform-origin:150px 96px">${[0, 1, 2].map(k => `<path d="M150 96C${150 + m * (40 + k * 10)} ${40 - k * 6} ${150 + m * (110 + k * 12)} ${20 + k * 6} ${150 + m * (146 - k * 6)} ${30 + k * 22}c${-m * 14} 6 ${-m * 18} 12 ${-m * 20} 20c${-m * 10} 0 ${-m * 18} 6 ${-m * 20} 14c${-m * 20} 2 ${-m * 40} 8 ${-m * 56} 18z" fill="url(#spg)" stroke="${a}" stroke-width="1.2" opacity="${1 - k * .18}"/>`).join('')}</g>`; };
    return `<svg viewBox="0 0 300 230" class="dc-spsvg">${defs}
      <g class="dc-sprays" style="transform-origin:150px 60px">${Array.from({length:16}, (_, i) => `<path d="M150 60L${(150 + Math.cos(i * .393) * 150).toFixed(0)} ${(60 + Math.sin(i * .393) * 150).toFixed(0)}L${(150 + Math.cos(i * .393 + .1) * 150).toFixed(0)} ${(60 + Math.sin(i * .393 + .1) * 150).toFixed(0)}z" fill="${a}" opacity=".18"/>`).join('')}</g>
      ${wing('l')}${wing('r')}
      <path d="M150 84l-34 128h68z" fill="url(#spg)" stroke="${a}" stroke-width="1.4"/><path d="M150 96l-14 116M150 96l14 116" stroke="${a}" stroke-width="1" opacity=".6"/>
      <path d="M124 100q-30 -26 -28 -66" stroke="${b}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M176 100q30 -26 28 -66" stroke="${b}" stroke-width="9" stroke-linecap="round" fill="none"/>
      <g class="dc-spspear"><path d="M200 40L200 -40" stroke="${a}" stroke-width="5"/><path d="M200 -60l-10 22h20z" fill="#fff" stroke="${b}" stroke-width="1.5"/><circle cx="200" cy="-38" r="8" fill="#fff" opacity=".7"/></g>
      <path d="M134 66q-6 30 -4 44q6 -16 8 -20zM166 66q6 30 4 44q-6 -16 -8 -20z" fill="${a}"/>
      <circle cx="150" cy="64" r="17" fill="#FFF0E0" stroke="${a}" stroke-width="1.4"/><path d="M133 62q2 -20 17 -20t17 20q-8 -8 -17 -9t-17 9z" fill="${a}"/>
      <path d="M142 64q3 3 6 0M152 64q3 3 6 0" stroke="#5A3A1A" stroke-width="1.6" fill="none"/><path d="M146 72q4 3 8 0" stroke="#C94C84" stroke-width="1.4" fill="none"/>
      <ellipse class="dc-sphalo" cx="150" cy="36" rx="22" ry="6" fill="none" stroke="#FFE36E" stroke-width="4"/></svg>`; }
  /* สิงห์ */
  return `<svg viewBox="0 0 200 200" class="dc-spsvg">${defs}
    <g class="dc-spmane">${Array.from({length:20}, (_, i) => { const t = i * Math.PI / 10; return `<path d="M${(100 + Math.cos(t) * 46).toFixed(1)} ${(100 + Math.sin(t) * 46).toFixed(1)}L${(100 + Math.cos(t + .16) * 96).toFixed(1)} ${(100 + Math.sin(t + .16) * 96).toFixed(1)}L${(100 + Math.cos(t + .32) * 48).toFixed(1)} ${(100 + Math.sin(t + .32) * 48).toFixed(1)}z" fill="url(#spg)" stroke="${a}"/>`; }).join('')}</g>
    <circle cx="100" cy="100" r="54" fill="url(#spg)" stroke="${a}" stroke-width="2"/>
    <path d="M70 84l20 8M130 84l-20 8" stroke="${c}" stroke-width="5" stroke-linecap="round"/><ellipse cx="82" cy="96" rx="7" ry="5" fill="#fff"/><ellipse cx="118" cy="96" rx="7" ry="5" fill="#fff"/><circle cx="82" cy="96" r="2.6" fill="${c}"/><circle cx="118" cy="96" r="2.6" fill="${c}"/>
    <path d="M92 110h16l-8 8z" fill="${c}"/><path class="dc-spjaw" d="M74 124q26 40 52 0q-26 10 -52 0z" fill="#5A0A0A" stroke="${a}" stroke-width="2"/>
    <path d="M80 126l5 9l4 -8M120 126l-5 9l-4 -8" fill="#fff"/></svg>`;
}
/* ปลดปล่อย: ก่อตัวเหนือผู้โจมตี คำราม พุ่งใส่เป้าหมาย ระเบิด */
async function dcSpirit(el, A, T, o, cus, god){
  const S = cus || DC_SPIRIT[el] || DC_SPIRIT.dark, W = Math.min(innerWidth * 1.05, 560), skip = () => o && o.skip, sk = document.querySelector('.dc-btsk');
  const dk = document.createElement('div'); dk.className = 'dc-spdark'; dk.style.setProperty('--sc', S.b); document.body.appendChild(dk);
  const sp = document.createElement('div'); sp.className = 'dc-spirit k-' + S.k; sp.style.cssText = `width:${S.k === 'angel' ? W * 1.15 : S.k === 'lion' ? W * .7 : S.k === 'dragon' ? W * 1.3 : W * 1.1}px;--sc:${S.b};--sa:${S.a}`;
  sp.innerHTML = dcSpiritSvg(S); document.body.appendChild(sp); dcSay(S.n);
  const lab = document.createElement('div'); lab.className = 'dc-splab'; lab.style.setProperty('--sc', S.b); lab.innerHTML = `<small>${god ? 'ปลดปล่อยวิญญาณเทพ' : 'ปลดปล่อยวิญญาณ'}</small><b>${gEsc(S.n)}</b>`; document.body.appendChild(lab);
  const sx = innerWidth / 2, sy = innerHeight * (S.k === 'angel' ? .36 : .42), ang = S.k === 'dragon' ? Math.atan2(T.y - sy, T.x - sx) : 0;
  const pos = (x, y, sc, r, op) => ({transform:`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${r || 0}rad) scale(${sc})`, opacity:op == null ? 1 : op});
  if (sk) sk.style.opacity = 0;
  try {
    dcSnd('boss'); dcCharge(A, S.b);
    /* ก่อตัว: พุ่งขึ้นจากผู้โจมตี */
    await dcAn(sp, [pos(A.x, A.y, .1, -.4, 0), pos(sx, sy, 1.08, -.08), pos(sx, sy, 1, 0)], {duration:skip() ? 120 : 620, easing:'cubic-bezier(.2,1.2,.4,1)', fill:'forwards'});
    /* คำราม */
    gVib([60, 30, 90]); dcFlashScreen(S.b, 90); for (let i = 0; i < 3; i++) setTimeout(() => dcShock(sx, sy, S.b, true), i * 120);
    sp.classList.add('roar'); document.querySelector('.dc-bt')?.animate([{transform:'none'}, {transform:'translate(-6px,4px)'}, {transform:'translate(6px,-4px)'}, {transform:'none'}], {duration:160, iterations:3});
    await dcW(skip() ? 60 : 560);
    if (S.k === 'angel') { lab.classList.add('bye'); dcSnd('atk'); const sp2 = sp.querySelector('.dc-spspear'); if (sp2) sp2.style.opacity = 0;
      const R = sp.getBoundingClientRect(), from = {x:R.left + R.width * .67, y:R.top + R.height * .05}, ang2 = Math.atan2(T.y - from.y, T.x - from.x);
      const spr = document.createElement('div'); spr.className = 'dc-gspear'; spr.style.setProperty('--sc', S.b); document.body.appendChild(spr);
      await dcAn(spr, [{transform:`translate(${from.x}px,${from.y}px) rotate(${ang2}rad) scale(.6)`}, {transform:`translate(${T.x}px,${T.y}px) rotate(${ang2}rad) scale(1.2)`}], {duration:skip() ? 100 : 300, easing:'cubic-bezier(.6,0,.9,.5)', fill:'forwards'}); spr.remove();
      dcFlashScreen(S.b, 120); dcShock(T.x, T.y, S.b, true); dcBurst(T.x, T.y, 'light', 2); dcImpactFrame();
      if (god) await dcGodPillars(T, S, skip); sp.animate([{opacity:1}, {opacity:0, transform:getComputedStyle(sp).transform + ' translateY(-60px)'}], {duration:400, fill:'forwards'}); return; }
    /* พุ่งใส่ ทิ้งเงาไว้ข้างหลัง */
    lab.classList.add('bye'); dcSnd('atk');
    const tr = setInterval(() => { dcTrailEl(el, sp); const g = sp.cloneNode(true); g.classList.add('dc-spghost'); g.style.transform = getComputedStyle(sp).transform; document.body.appendChild(g); setTimeout(() => g.remove(), 300); }, 90);
    await dcAn(sp, [pos(sx, sy, 1, ang * .3), pos((sx + T.x) / 2 - 30, (sy + T.y) / 2 - 50, 1.1, ang), pos(T.x, T.y, .7, ang, .9)], {duration:skip() ? 120 : 430, easing:'cubic-bezier(.55,0,.85,.4)', fill:'forwards'});
    clearInterval(tr);
    /* ระเบิด */
    sp.style.filter = 'brightness(3)'; dcFlashScreen(S.a, 260); gVib([100, 40, 140]);
    dcBurst(T.x, T.y, el, god ? 2.4 : 1.9);
    const ex = document.createElement('div'); ex.className = 'dc-spexp'; ex.style.cssText = `left:${T.x}px;top:${T.y}px;--sc:${S.b};--sa:${S.a}`; ex.innerHTML = Array.from({length:12}, (_, i) => `<i style="--a:${i * 30}deg"></i>`).join(''); document.body.appendChild(ex); setTimeout(() => ex.remove(), 900);
    sp.animate([{opacity:.9}, {opacity:0}], {duration:220, fill:'forwards'});
    if (god) await dcGodPillars(T, S, skip);
  } finally { if (sk) sk.style.opacity = ''; setTimeout(() => { sp.remove(); lab.remove(); }, 260); dk.classList.add('bye'); setTimeout(() => dk.remove(), 400); }
}

/* ตัวละครเทพ: วิญญาณเฉพาะตัว */
const DC_GOD = {
  t12:{k:'angel', n:'เทวดาพิทักษ์ราง', a:'#FFFBE0', b:'#FFD23F', c:'#B8860B'},
  t13:{k:'dragon', n:'มังกรราชันย์ชมพู', a:'#FFE8F2', b:'#FF5FA2', c:'#9A1F55', eye:'#FFE36E'},
  e02:{k:'bird', n:'ฟีนิกซ์เทพเพลิงชมพู', a:'#FFE8F2', b:'#FF5F7A', c:'#9A1F2A'},
  e04:{k:'dragon', n:'มังกรเทพธารา', a:'#E8FFFF', b:'#3FD0F5', c:'#0E4A7A'},
  e06:{k:'bird', n:'พญาอินทรีเทพวายุ', a:'#F0FFF6', b:'#3FE0A0', c:'#0E5A38'},
  e07:{k:'angel', n:'เทพธิดาจันทรา', a:'#FFFFFF', b:'#B8C8FF', c:'#4A5AA8'},
  h07:{k:'dragon', n:'มังกรน้ำแข็งนิรันดร์', a:'#FFFFFF', b:'#9EF0FF', c:'#3F6FA8'},
  h08:{k:'dragon', n:'มังกรเพลิงจอมทัพ', a:'#FFF3A0', b:'#FF6B3D', c:'#7A0A04', eye:'#FFE36E'},
  b09:{k:'angel', n:'เทพยูนิคอร์นสายรุ้ง', a:'#FFFFFF', b:'#E0A8FF', c:'#7E5BC9'},
  u04:{k:'angel', n:'อัศวินเทพแห่งแสง', a:'#FFFBE0', b:'#FFC93C', c:'#8A6010'},
  n02:{k:'lion', n:'ราชสีห์สุริยเทพ', a:'#FFFBE0', b:'#FFB300', c:'#8A5000'},
  m09:{k:'dragon', n:'มังกรเพลิงนรกันต์', a:'#FFE36E', b:'#FF4A1F', c:'#5A0A02', eye:'#FFE36E'},
  m10:{k:'dragon', n:'มังกรอสนีทมิฬ', a:'#E8D8FF', b:'#7E3CFF', c:'#1A0638', eye:'#FFE36E'},
  b10:{k:'dragon', n:'พญานาคราชวารี', a:'#E8FFF8', b:'#2FD0B0', c:'#0A4A5A', eye:'#FFD23F'},
  b11:{k:'bird', n:'พญาครุฑทองคำ', a:'#FFF6C8', b:'#FFB300', c:'#8A3A00', eye:'#E5484D'},
  x01:{k:'dragon', n:'มังกรชมพูผู้พิทักษ์', a:'#FFF0F6', b:'#FF7EB8', c:'#9A1F55', eye:'#FFE36E'},
  x02:{k:'angel', n:'จักรพรรดิเทพทองคำ', a:'#FFFBE0', b:'#FFC000', c:'#7A4A00'},
  x03:{k:'bird', n:'ฟีนิกซ์อรุณรุ่ง', a:'#FFF3A0', b:'#FF8A1F', c:'#A8160A'},
  x04:{k:'dragon', n:'มังกรราชันย์อเวจี', a:'#FFD0D0', b:'#C0284A', c:'#1A0010', eye:'#FF3B4A'},
  n01:{k:'angel', n:'เทพจักรกลพิทักษ์', a:'#F0FAFF', b:'#5CC8FF', c:'#2A4A8A'},
  u01:{k:'dragon', n:'ไททันมังกรเพลิง', a:'#FFE8B0', b:'#FF6B3D', c:'#6A1004'},
  u02:{k:'dragon', n:'เลวีอาธานแห่งห้วงลึก', a:'#D8F4FF', b:'#2F8FE0', c:'#06204A'},
  u03:{k:'bird', n:'กริฟฟอนพายุคลั่ง', a:'#F0FFF6', b:'#4FC487', c:'#0E4A30'},
  u05:{k:'dragon', n:'ไคเมร่าเงามืด', a:'#F0E0FF', b:'#9A5CE8', c:'#20083A', eye:'#7CF2A8'},
};
/* เสาแสงสวรรค์ถล่มลงมา */
async function dcGodPillars(T, S, skip){ const L = [-70, 50, -20, 80, 0];
  dcBoltDown(T.x, T.y, S.b, 3); for (let i = 0; i < L.length; i++) { const p = document.createElement('i'); p.className = 'dc-gpil'; p.style.cssText = `left:${T.x + L[i]}px;top:${T.y}px;--sc:${S.b};--sa:${S.a}`; document.body.appendChild(p); setTimeout(() => p.remove(), 700); dcBurst(T.x + L[i], T.y, 'light', .55); dcSnd('hit'); gVib(30); await dcW(skip() ? 10 : 90); }
  dcCrack(T.x, T.y); dcFlashScreen(S.b, 160); dcShock(T.x, T.y, '#fff', true); gVib([120, 40, 160]); await dcW(skip() ? 50 : 300); }
/* ฉากเปิดท่าไม้ตายเทพ: ตัวละครเต็มจอ */
function dcGodCut(c, o){ return new Promise(res => { if (o && o.skip) return res();
  const E = DC_EL[c.el], g = document.createElement('div'); g.className = 'dc-godc'; g.style.cssText = `--sc:${E.c};--sd:${E.d};--sl:${E.l}`;
  g.innerHTML = `<i class="dc-godbg"></i><i class="dc-godsl"></i><span class="dc-godf">${dcFigArt(c, 'atk')}</span><div class="dc-godt"><small>${'★'.repeat(Math.min(c.lv, 10))}</small><em>ท่าไม้ตายเทพ</em><b>${gEsc(dcSkillName(c.id))}</b><span>${gEsc(c.n)}</span></div>`;
  document.body.appendChild(g); dcSnd('boss'); gVib([50, 30, 50, 30, 120]); dcSay('ท่าไม้ตายเทพ'); const done = () => { g.classList.add('bye'); setTimeout(() => { g.remove(); res(); }, 260); };
  const t = setTimeout(done, 1500); g.onclick = () => { clearTimeout(t); done(); }; }); }
/* ===== ดวลการ์ด: นักดวล เสียงพากย์ อัปดาว แลกการ์ด หอคอย ===== */
/* ---------- อัปดาวการ์ด ---------- */
const dcStarMap = () => dcGet('dutyDcStar', {});
const dcStarOf = id => Math.min(5, dcStarMap()[id] || 0);
const dcStarCost = id => 40 * (dcStarOf(id) + 1);
const dcDeckCnt = id => dcMyDeck().filter(x => x === id).length;
function dcStarsFor(deck){ const m = dcStarMap(), o = {}; (deck || []).forEach(id => { if (m[id]) o[id] = Math.min(5, m[id]); }); return o; }
function dcStarUp(id){ const k = dcStarOf(id); if (k >= 5) { gToast('การ์ดใบนี้ดาวเต็มแล้ว'); return false; }
  const col = dcCol(), need = k + 1, spare = (col[id] || 0) - Math.max(1, dcDeckCnt(id)), cost = dcStarCost(id);
  if (spare < need) { gToast(`ต้องมีการ์ดใบนี้เกินมา ${need} ใบ (ไม่นับใบที่ใส่เด็คไว้) ตอนนี้เกินมา ${Math.max(0, spare)} ใบ`); return false; }
  if (dcCoin() < cost) { gToast(`เหรียญไม่พอ ต้องใช้ ${cost} เหรียญ`); return false; }
  col[id] -= need; dcPut('dutyDcCol', col); dcAddCoin(-cost); const m = dcStarMap(); m[id] = k + 1; dcPut('dutyDcStar', m); return true; }
function dcStarCine(id){ const c = DC_CARDS[id], n = dcStarOf(id), b = document.createElement('div'); b.className = 'dc-starup el-' + c.el;
  b.innerHTML = `<i class="dc-bray"></i><span class="dc-sucard">${dcCard(id)}</span><div class="dc-sustars">${Array.from({length:5}, (_, i) => `<i class="${i < n ? 'on' : ''}${i === n - 1 ? ' new' : ''}">★</i>`).join('')}</div>
    <div class="dc-btxt"><em class="dc-brar">อัปดาวสำเร็จ!</em><b>${gEsc(c.n)} ${n} ดาว</b><small>ลงสนามแล้ว ATK และ DEF เพิ่ม ${n * 100}</small></div><button type="button" class="dc-btn main" data-ok>เยี่ยมเลย!</button>`;
  document.body.appendChild(b); dcSnd('boss'); setTimeout(() => { dcSnd('spell'); gVib([40, 20, 80]); }, 900); dcSay(`อัปดาว ${gEsc(c.n)} ${n} ดาว`, 1);
  b.querySelector('[data-ok]').onclick = () => { b.remove(); dcBook(); }; }

/* ---------- เสียงพากย์ ---------- */
const dcVoiceOn = () => !!dcGet('dutyDcVoice', 1);
function dcSay(t, now){ try { if (!dcVoiceOn() || !window.speechSynthesis || !pcSndOk()) return; const vs = speechSynthesis.getVoices(), th = vs.find(v => /^th/i.test(v.lang));
  if (vs.length && !th) return; if (now) speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(String(t).replace(/[!]/g, '')); u.lang = 'th-TH'; if (th) u.voice = th; u.rate = 1.12; u.pitch = 1.15; u.volume = 1; speechSynthesis.speak(u); } catch(e){} }

/* ---------- นักดวลชี้สั่งโจมตี ---------- */
function dcDuelistArt(p){ const me = S.me;
  if (p === me) { const m = pcMe(); return pcChibi(PC_MYCOL[m.col] || PC_MYCOL[3], {e:'open', m:'grin', ang:1}, {sz:150, fit:m.fit}); }
  if (S.dcStage != null) return dcFigArt(DC_CARDS[DC_STAGES[S.dcStage].av], 'atk');
  if (S.dcTower != null && S.dcTower % 10 === 0) return dcFigArt(DC_CARDS[dcTowerBoss(S.dcTower)], 'atk');
  return pcChibi(PC_MYCOL[S.mode === 'online' ? 1 : 4] || PC_MYCOL[0], {e:'open', m:'grin', ang:1}, {sz:150}); }
function dcDuelistCall(p, id){ return new Promise(res => { const c = DC_CARDS[id]; if (!c) return res();
  const lines = ['ไปเลย', 'จัดการมันเลย', 'โจมตี', 'ลุยเลย'], say = `${c.n}! ${lines[(id.length + (S.st.tn || 0)) % lines.length]}!`;
  const b = document.createElement('div'); b.className = 'dc-duel ' + (p === S.me ? 'me' : 'op'); b.style.setProperty('--sc', DC_EL[c.el].c);
  b.innerHTML = `<i class="dc-duelsl"></i><span class="dc-duelf">${dcDuelistArt(p)}<svg class="dc-duelhand" viewBox="0 0 60 30"><path d="M2 18h30l10-6h12q4 0 4 4t-4 4H44l-2 6H8q-6 0-6-8z" fill="#FFE0C8" stroke="#7A4A2A" stroke-width="1.6"/><path d="M44 14h14" stroke="#7A4A2A" stroke-width="1.4"/></svg></span>
    <div class="dc-duelb"><small>${gEsc(p === S.me ? myName() : (S.names[p] || 'คู่ต่อสู้'))}</small><b>${gEsc(say)}</b></div>`;
  document.body.appendChild(b); dcSnd('atk'); dcSay(say, 1);
  const done = () => { b.classList.add('bye'); setTimeout(() => { b.remove(); res(); }, 200); }; const t = setTimeout(done, 950); b.onclick = () => { clearTimeout(t); done(); }; }); }

/* ---------- วิญญาณขนาดเล็กสำหรับการ์ด 3-4 ดาว ---------- */
async function dcSpiritMini(el, A, T, o){ const S = DC_SPIRIT[el] || DC_SPIRIT.dark, W = Math.min(innerWidth, 520);
  const sp = document.createElement('div'); sp.className = 'dc-spirit mini k-' + S.k; sp.style.cssText = `width:${S.k === 'lion' ? W * .38 : W * .62}px;--sc:${S.b};--sa:${S.a}`; sp.innerHTML = dcSpiritSvg(S); document.body.appendChild(sp);
  const ang = S.k === 'dragon' ? Math.atan2(T.y - A.y, T.x - A.x) : 0, pos = (x, y, sc, op) => ({transform:`translate(${x}px,${y}px) translate(-50%,-50%) rotate(${ang}rad) scale(${sc})`, opacity:op});
  const tr = setInterval(() => { dcTrailEl(el, sp); const g = sp.cloneNode(true); g.classList.add('dc-spghost'); g.style.transform = getComputedStyle(sp).transform; document.body.appendChild(g); setTimeout(() => g.remove(), 260); }, 100);
  try { dcSnd('atk'); await dcAn(sp, [pos(A.x, A.y, .2, 0), pos(A.x + (T.x - A.x) * .35, A.y + (T.y - A.y) * .35 - 50, .95, 1), pos(T.x, T.y, .8, .9)], {duration:o && o.skip ? 100 : 620, easing:'cubic-bezier(.4,0,.8,.5)', fill:'forwards'});
  } finally { clearInterval(tr); dcBurst(T.x, T.y, el, 1.15); const ex = document.createElement('div'); ex.className = 'dc-spexp mini'; ex.style.cssText = `left:${T.x}px;top:${T.y}px;--sc:${S.b};--sa:${S.a}`; ex.innerHTML = Array.from({length:8}, (_, i) => `<i style="--a:${i * 45}deg"></i>`).join(''); document.body.appendChild(ex); setTimeout(() => ex.remove(), 800);
    sp.animate([{opacity:.9}, {opacity:0}], {duration:180, fill:'forwards'}); setTimeout(() => sp.remove(), 200); } }

/* ---------- หอคอยท้าทาย 50 ชั้น ---------- */
const DC_TOWER_TOP = 50;
const dcTowerGet = () => dcGet('dutyDcTower', {fl:1, best:0});
const dcTowerBoss = fl => ['m09', 'b10', 'm10', 'b11', 'x04'][Math.max(0, Math.min(4, fl / 10 - 1))];
const dcTowerLv = fl => fl <= 8 ? 0 : fl <= 22 ? 1 : 2;
function dcTowerInit(fl){ const d0 = dcMyDeck(), d1 = dcBotDeck(dcTowerLv(fl)); if (fl % 10 === 0) { const bs = dcTowerBoss(fl); d1[0] = bs; d1[1] = bs; }
  const st = Math.min(5, Math.floor((fl - 1) / 8)), s1 = {}; if (st) d1.forEach(id => { if (DC_CARDS[id] && DC_CARDS[id].k === 'm') s1[id] = st; });
  return DC.init({d0, s0:dcStarsFor(d0), d1, s1, lv:dcTowerLv(fl)}); }
function dcStartTower(fl){ fl = Math.max(1, Math.min(DC_TOWER_TOP, fl)); S = {k:'dc', mode:'bot', me:0, names:[myName(), fl % 10 === 0 ? `บอสชั้น ${fl}` : `ผู้พิทักษ์ชั้น ${fl}`], level:dcTowerLv(fl), dcTower:fl, sel:null}; S.st = dcTowerInit(fl); play(); }
function dcTowerReward(win){ const fl = S.dcTower, t = dcTowerGet(); if (!win) return {coin:5, extra:''};
  let coin = 20 + fl * 3, extra = ''; const first = fl > t.best;
  if (first) { t.best = fl; if (fl % 10 === 0) { const pool = DC_PACK().filter(id => DC_CARDS[id].r === (fl >= 40 ? 'LR' : 'UR')), id = pool.length ? pool[Math.floor(Math.random() * pool.length)] : 'x01', col = dcCol(); col[id] = (col[id] || 0) + 1; dcPut('dutyDcCol', col); coin += 100;
    extra = `<div class="dc-endre"><small>รางวัลพิชิตบอสชั้น ${fl}</small><span>${dcCard(id)}</span></div>`; } }
  t.fl = Math.min(DC_TOWER_TOP, Math.max(t.fl, fl + 1)); if (fl === DC_TOWER_TOP) t.done = 1; dcPut('dutyDcTower', t);
  if (fl === DC_TOWER_TOP && first) extra += '<p class="dc-fin">พิชิตหอคอยครบ 50 ชั้นแล้ว! สุดยอดนักดวลแห่งสายสีชมพู</p>';
  return {coin, extra}; }
function dcTowerMap(){ const t = dcTowerGet(), cur = t.fl, top = Math.min(DC_TOWER_TOP, cur + 4), bot = Math.max(1, top - 7), rows = [];
  for (let f = top; f >= bot; f--) { const boss = f % 10 === 0, done = f <= t.best, now = f === cur, lock = f > cur;
    rows.push(`<button type="button" class="dc-tfl${boss ? ' boss' : ''}${done ? ' done' : ''}${now ? ' now' : ''}${lock ? ' lock' : ''}" data-fl="${f}" ${lock ? 'disabled' : ''}><b>ชั้น ${f}</b>${boss ? `<span class="dc-tbs">${dcFigArt(DC_CARDS[dcTowerBoss(f)], 'idle')}</span><em>บอส + การ์ด${f >= 40 ? ' LR' : ' UR'}</em>` : `<em>${done ? 'ผ่านแล้ว' : lock ? 'ยังล็อก' : '+' + (20 + f * 3) + ' เหรียญ'}</em>`}${f > 8 ? `<small>${'★'.repeat(Math.min(5, Math.floor((f - 1) / 8)))}</small>` : ''}</button>`); }
  const b = dcPop(`<b class="dc-pt">หอคอยท้าทาย</b><p class="dc-note">ไต่ขึ้นไปให้ถึงชั้น 50 ยิ่งสูงศัตรูยิ่งแรงและมีดาวเพิ่ม ทุก 10 ชั้นเจอบอสพร้อมการ์ดรางวัล ชั้นสูงสุดที่ผ่าน ${t.best}</p>
    <div class="dc-tower">${rows.join('')}</div><div class="dc-shb"><button type="button" class="dc-btn main" data-go>ขึ้นชั้น ${cur}</button><button type="button" class="dc-btn" data-x>ปิด</button></div>`, 'dc-towerp');
  const go = f => { b.remove(); gSfx('tap'); dcStartTower(f); };
  b.querySelector('[data-go]').onclick = () => go(cur); b.querySelectorAll('[data-fl]').forEach(x => x.onclick = () => go(+x.dataset.fl)); }

/* ---------- แลกการ์ดกับเพื่อน ---------- */
let dcTradeMode = 0;
const dcTrId = () => Math.random().toString(36).slice(2, 9);
function dcTradeInit(){ return {k:'dc', n:2, seq:0, phase:'trade', tr:{id:dcTrId(), o:[null, null], ok:[0, 0], ap:[0, 0]}, decks:[null, null], stars:[{}, {}], ask:[true, true], lv:1, stage:null, ev:null, uc:0}; }
const dcSpare = id => (dcCol()[id] || 0) - dcDeckCnt(id);
async function dcRoomTx(fn){ if (!fb || !S || !S.ref) return; try { const {X, db} = fb; await X.runTransaction(db, async tx => { const s = await tx.get(S.ref); if (!s.exists()) return; const d = s.data(), cur = JSON.parse(d.st); if (fn(cur) === false) return; tx.update(S.ref, {st:JSON.stringify(cur), ver:d.ver + 1}); }); } catch(e) { console.warn(e); gToast('ส่งข้อมูลไม่สำเร็จ ลองใหม่อีกครั้ง'); } }
function dcTradePhase(){
  const B = gRoot.querySelector('#dcB'); if (!B) return; gRoot.querySelector('#dcH').innerHTML = ''; const st = S.st, T = st.tr, me = S.me, op = 1 - me, both = T.o[0] && T.o[1];
  if (both && T.ok[0] && T.ok[1] && !T.ap[me]) { const key = 'dutyDcTrDone', L = dcGet(key, []), k = T.id + ':' + me;
    if (!L.includes(k) && S.dcTrAp !== k) { S.dcTrAp = k; const col = dcCol(); if ((col[T.o[me]] || 0) > 0) { col[T.o[me]]--; if (col[T.o[me]] <= 0) delete col[T.o[me]]; col[T.o[op]] = (col[T.o[op]] || 0) + 1; dcPut('dutyDcCol', col); L.push(k); dcPut(key, L.slice(-40)); dcTradeCine(T.o[me], T.o[op]); }
      dcRoomTx(cur => { if (!cur.tr || cur.tr.id !== T.id) return false; cur.tr.ap[me] = 1; }); } }
  const done = T.ap[0] && T.ap[1], slot = (id, mine) => id ? `<span class="dc-trc">${dcCard(id)}</span>` : `<span class="dc-tre"><i>${mine ? '+' : '?'}</i><b>${mine ? 'แตะเพื่อเลือกการ์ด' : 'รอเพื่อนเลือก'}</b></span>`;
  B.innerHTML = `<div class="dc-trade"><b class="dc-trt">แลกการ์ดกับ ${gEsc(S.names[op] || 'เพื่อน')}</b>
    <div class="dc-trrow"><div class="dc-trs"><small>การ์ดของคุณ</small><button type="button" data-pick ${T.ok[me] || done ? 'disabled' : ''}>${slot(T.o[me], 1)}</button>${T.ok[me] ? '<em>ยืนยันแล้ว</em>' : ''}</div>
    <i class="dc-trar">⇄</i><div class="dc-trs"><small>การ์ดของ ${gEsc(S.names[op] || 'เพื่อน')}</small><div>${slot(T.o[op], 0)}</div>${T.ok[op] ? '<em>ยืนยันแล้ว</em>' : ''}</div></div>
    ${done ? `<p class="dc-trok">แลกการ์ดสำเร็จ!</p><button type="button" class="dc-btn main" data-again>แลกใบอื่นต่อ</button>` : `<button type="button" class="dc-btn main" data-ok ${both && !T.ok[me] ? '' : 'disabled'}>${T.ok[me] ? 'รอเพื่อนกดยืนยัน...' : both ? 'ยืนยันแลกการ์ด' : 'เลือกการ์ดให้ครบทั้งสองฝั่งก่อน'}</button>`}
    <small class="dc-trn">เลือกได้เฉพาะการ์ดที่มีเกินจากในเด็ค ถ้าใครเปลี่ยนการ์ด ทั้งสองฝั่งต้องกดยืนยันใหม่</small></div>`;
  const pk = B.querySelector('[data-pick]'); if (pk) pk.onclick = dcTradePick;
  const ok = B.querySelector('[data-ok]'); if (ok) ok.onclick = () => { if (dcSpare(T.o[me]) <= 0) { gToast('การ์ดใบนี้ไม่มีเหลือให้แลกแล้ว'); return; } ok.disabled = true; dcRoomTx(cur => { if (!cur.tr || !cur.tr.o[0] || !cur.tr.o[1]) return false; cur.tr.ok[me] = 1; }); };
  const ag = B.querySelector('[data-again]'); if (ag) ag.onclick = () => dcRoomTx(cur => { if (!cur.tr || !(cur.tr.ap[0] && cur.tr.ap[1])) return false; cur.tr = {id:dcTrId(), o:[null, null], ok:[0, 0], ap:[0, 0]}; });
}
function dcTradePick(){ const col = dcCol(), ids = Object.keys(col).filter(id => DC_CARDS[id] && dcSpare(id) > 0);
  const b = dcPop(`<b class="dc-pt">เลือกการ์ดที่จะแลก</b><p class="dc-note">${ids.length ? 'แสดงเฉพาะการ์ดที่มีเกินจากในเด็ค' : 'ยังไม่มีการ์ดเกินจากในเด็คเลย ลองเปิดซองหรือถอดการ์ดออกจากเด็คก่อน'}</p><div class="dc-book">${ids.map(id => `<button type="button" data-id="${id}"><span>${dcCard(id)}</span><em>เกิน ${dcSpare(id)}</em></button>`).join('')}</div><button type="button" class="dc-btn" data-x>ปิด</button>`, 'dc-bookp');
  b.querySelectorAll('[data-id]').forEach(x => x.onclick = () => { const id = x.dataset.id; b.remove(); const me = S.me; dcRoomTx(cur => { if (!cur.tr) return false; cur.tr.o[me] = id; cur.tr.ok = [0, 0]; }); }); }
function dcTradeCine(give, get){ const b = document.createElement('div'); b.className = 'dc-trcine';
  b.innerHTML = `<i class="dc-bray"></i><span class="dc-trg">${dcCard(give)}</span><span class="dc-trn2">${dcCard(get)}</span><div class="dc-btxt"><em class="dc-brar">แลกสำเร็จ!</em><b>ได้ ${gEsc(DC_CARDS[get].n)}</b><small>ส่ง ${gEsc(DC_CARDS[give].n)} ให้เพื่อนแล้ว</small></div>`;
  document.body.appendChild(b); dcSnd('summon'); setTimeout(() => dcSnd('boss'), 900); dcSay(`ได้การ์ด ${DC_CARDS[get].n}`, 1); b.onclick = () => b.remove(); setTimeout(() => { b.classList.add('bye'); setTimeout(() => b.remove(), 300); }, 3200); }

/* ---------- หน้าเมนู ---------- */
function dcMenuHtml(){ dcTradeMode = 0; const sd = dcStory(), tw = dcTowerGet();
  return `<section class="gm-mode dc-pre"><h3>โหมดเนื้อเรื่อง</h3><p>ปีศาจบุกสายสีชมพู! ดวลล้มบอสไล่ไปตามสถานีจนถึงมีนบุรี ผ่านแล้ว ${Math.min(sd.clear, DC_STAGES.length)}/${DC_STAGES.length} ด่าน</p><button type="button" class="gm-btn main" data-dcstory>เข้าโหมดเนื้อเรื่อง</button>
  <h3>หอคอยท้าทาย</h3><p>ไต่ 50 ชั้น ทุก 10 ชั้นเจอบอสพร้อมการ์ดตำนาน ตอนนี้อยู่ชั้น ${tw.fl}</p><button type="button" class="gm-btn main" data-dctower>ขึ้นหอคอย</button>
  <h3>การ์ดของฉัน</h3><p class="dc-coinl">${pcCoinSvg()} ${dcCoin()} เหรียญการ์ด</p><div class="ms-prebtn"><button type="button" class="gm-btn" data-dcpack>เปิดซองการ์ด</button><button type="button" class="gm-btn" data-dcdeck>จัดเด็ค</button><button type="button" class="gm-btn" data-dcbook>สมุดสะสม อัปดาว</button></div>
  <h3>แลกการ์ดกับเพื่อน</h3><p>เปิดห้องแลก แล้วส่งลิงก์ทาง LINE ให้เพื่อน ต่างคนต่างเลือกการ์ดที่จะแลก กดยืนยันทั้งคู่ก็ได้การ์ดทันที</p><button type="button" class="gm-btn" data-dctrade>เปิดห้องแลกการ์ด</button>
  <h3>เสียงพากย์</h3><p>ตะโกนชื่อท่าตอนดวล ใช้เสียงภาษาไทยในมือถือ</p><button type="button" class="gm-btn" data-dcvoice>${dcVoiceOn() ? 'เปิดอยู่ แตะเพื่อปิด' : 'ปิดอยู่ แตะเพื่อเปิด'}</button>
  <h3>ลานประลอง</h3><p>เลือกฉากกระดานที่ชอบ ใช้ได้ทุกโหมด</p><div class="dc-arsel">${DC_ARENAS.map(a => `<button type="button" class="gm-btn${dcArenaK() === a.k ? ' main' : ''}" data-arena="${a.k}">${a.n}</button>`).join('')}</div>
  <h3>ตัวละคร 3 มิติ</h3><p>ถ้าเครื่องกระตุก ปิดไว้ได้ เกมจะใช้รูปการ์ตูนแทน</p><button type="button" class="gm-btn" data-dc3d>${dc3Want() ? 'เปิดอยู่ แตะเพื่อปิด' : 'ปิดอยู่ แตะเพื่อเปิด'}</button></section>`; }
function dcMenuBind(body){ const q = s => body.querySelector(s); if (!q('.dc-pre')) return; q('[data-dcstory]').onclick = dcStoryMap; q('[data-dcpack]').onclick = dcPackShop; q('[data-dcdeck]').onclick = dcDeckBuilder; q('[data-dcbook]').onclick = dcBook;
  q('[data-dctower]').onclick = dcTowerMap; q('[data-dctrade]').onclick = () => { dcTradeMode = 1; hostRoom('dc'); };
  body.querySelectorAll('[data-arena]').forEach(b => b.onclick = () => { dcPut('dutyDcArena', b.dataset.arena); body.querySelectorAll('[data-arena]').forEach(x => x.classList.toggle('main', x === b)); gSfx('tap'); });
  q('[data-dc3d]').onclick = e => { const on = !dc3Want(); dcPut('dutyDc3d', on ? 1 : 0); e.currentTarget.textContent = on ? 'เปิดอยู่ แตะเพื่อปิด' : 'ปิดอยู่ แตะเพื่อเปิด'; };
  q('[data-dcvoice]').onclick = e => { const on = !dcVoiceOn(); dcPut('dutyDcVoice', on ? 1 : 0); e.currentTarget.textContent = on ? 'เปิดอยู่ แตะเพื่อปิด' : 'ปิดอยู่ แตะเพื่อเปิด'; if (on) dcSay('เปิดเสียงพากย์แล้ว ดวลกันเลย', 1); }; }
/* ===== ดวลการ์ด: ออร่าตามระดับ แสงเรือง และประกายรอบตัวละคร ===== */
let dcAuU = 0;
/* ออร่านุ่มแทนวงกลมทึบ */
function dcSoftAura(col, holy){ const id = 'au' + (++dcAuU);
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${holy ? .7 : .55}"/><stop offset=".55" stop-color="${col}" stop-opacity=".18"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
    <circle cx="42" cy="34" r="36" fill="url(#${id})" class="dc-pulse"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle class="dc-orb" style="--d:${-i * .5}s;--r:${i * 60}deg" cx="72" cy="34" r="1.3" fill="#fff"/>`).join('')}`; }
/* ออร่าระดับ SR UR LR วาดไว้ด้านหลังตัวละคร */
function dcRarAura(c){ const r = c.r, E = DC_EL[c.el] || DC_EL.light, id = 'ra' + (++dcAuU);
  if (r === 'SR') return `<g class="dc-rau"><defs><radialGradient id="${id}"><stop offset="0" stop-color="#FFE88A" stop-opacity=".5"/><stop offset="1" stop-color="#FFE88A" stop-opacity="0"/></radialGradient></defs><ellipse cx="42" cy="40" rx="34" ry="28" fill="url(#${id})"/></g>`;
  if (r === 'UR' || r === 'FU') { const col = r === 'FU' ? '#C9A2FF' : '#FFD23F';
    return `<g class="dc-rau"><defs><radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity=".55"/><stop offset=".7" stop-color="${E.c}" stop-opacity=".15"/><stop offset="1" stop-color="${E.c}" stop-opacity="0"/></radialGradient></defs>
      <radialGradient id="${id}r" gradientUnits="userSpaceOnUse" cx="42" cy="36" r="46"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient><circle cx="42" cy="36" r="40" fill="url(#${id})"/><g class="dc-raur">${Array.from({length:12}, (_, i) => { const t = i * Math.PI / 6; return `<path d="M42 36L${(42 + Math.cos(t) * 46).toFixed(1)} ${(36 + Math.sin(t) * 46).toFixed(1)}L${(42 + Math.cos(t + .12) * 46).toFixed(1)} ${(36 + Math.sin(t + .12) * 46).toFixed(1)}z" fill="url(#${id}r)"/>`; }).join('')}</g>
      ${[0, 1, 2, 3].map(i => `<path class="dc-rasp" style="animation-delay:${i * .45}s" d="M${[14, 70, 20, 66][i]} ${[18, 22, 50, 48][i]}l1.2 2.8l2.8 1.2l-2.8 1.2l-1.2 2.8l-1.2-2.8l-2.8-1.2l2.8-1.2z" fill="#fff"/>`).join('')}</g>`; }
  if (r === 'LR') { const C = ['#FF8FB8', '#FFE36E', '#8FE0B0', '#9ED8FF', '#C9A2FF', '#FFB58A'];
    return `<g class="dc-rau lr"><defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".4" stop-color="#FFE36E" stop-opacity=".35"/><stop offset="1" stop-color="#FF8FB8" stop-opacity="0"/></radialGradient></defs>
      <radialGradient id="${id}r" gradientUnits="userSpaceOnUse" cx="42" cy="36" r="52"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".5" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><circle cx="42" cy="36" r="44" fill="url(#${id})"/><g class="dc-raur">${Array.from({length:18}, (_, i) => { const t = i * Math.PI / 9; return `<path d="M42 36L${(42 + Math.cos(t) * 52).toFixed(1)} ${(36 + Math.sin(t) * 52).toFixed(1)}L${(42 + Math.cos(t + .1) * 52).toFixed(1)} ${(36 + Math.sin(t + .1) * 52).toFixed(1)}z" fill="${C[i % 6]}" opacity=".45" style="mask:none"/><path d="M42 36L${(42 + Math.cos(t) * 52).toFixed(1)} ${(36 + Math.sin(t) * 52).toFixed(1)}L${(42 + Math.cos(t + .1) * 52).toFixed(1)} ${(36 + Math.sin(t + .1) * 52).toFixed(1)}z" fill="url(#${id}r)"/>`; }).join('')}</g>
      <circle cx="42" cy="36" r="38" fill="none" stroke="#FFE36E" stroke-width=".8" stroke-dasharray="2 4" class="dc-raur2" opacity=".8"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<path class="dc-rasp" style="animation-delay:${i * .3}s" d="M${[10, 74, 16, 70, 42, 30][i]} ${[14, 18, 52, 50, -6, 4][i]}l1.4 3.2l3.2 1.4l-3.2 1.4l-1.4 3.2l-1.4-3.2l-3.2-1.4l3.2-1.4z" fill="${C[i]}"/>`).join('')}</g>`; }
  return ''; }
/* รูปตัวละคร: ใส่ออร่าระดับไว้ข้างหลัง */
let dc3dOk = 0;
const DC_MAT = {wolf:'fur', cat:'fur', bear:'fur', panda:'fur', fox:'fur', owl:'fur', bunny:'fur', lion:'fur', unicorn:'fur', penguin:'fur', bat:'fur', robot:'met', knight:'met', golem:'sto', turtle:'sto', crab:'met'};
function dcMat(c){ const A = c.art || {}; if (c.side === 't' || A.col != null) return 'met'; return DC_MAT[A.m] || ''; }
function dcFigArt(c, mood){ if (!dc3dOk && document.body) { dc3dOk = 1; try { dc3dDefs(); } catch(e){} }
  let svg = dcFigArt0(c, mood); const mt = c && c.k === 'm' ? dcMat(c) : ''; if (mt) svg = svg.replace('class="dc-mfig', `class="dc-mfig mat-${mt}`);
  const au = c && c.k === 'm' ? dcRarAura(c) : ''; if (!au) return svg;
  const i = svg.indexOf('>') + 1; return svg.slice(0, i) + au + svg.slice(i); }
/* ===== ดวลการ์ด: เอฟเฟกต์สมจริง (อนุภาคมีแรงโน้มถ่วง ไฟ น้ำ ควัน เศษหิน สายฟ้า) และแสงเงา 3 มิติ ===== */
const DCP = {cv:null, cx:null, L:[], run:0, dpr:1};
function dcPCanvas(){ if (DCP.cv && DCP.cv.isConnected) return DCP.cx;
  const c = document.createElement('canvas'); c.className = 'dc-pcv'; document.body.appendChild(c); DCP.cv = c; DCP.cx = c.getContext('2d');
  const fit = () => { DCP.dpr = Math.min(2, devicePixelRatio || 1); c.width = innerWidth * DCP.dpr; c.height = innerHeight * DCP.dpr; DCP.cx.setTransform(DCP.dpr, 0, 0, DCP.dpr, 0, 0); };
  fit(); addEventListener('resize', fit); return DCP.cx; }
const dcR = (a, b) => a + Math.random() * (b - a);
const DCSP = {};
function dcSprite(c0, c1){ const key = c0 + '|' + c1; if (DCSP[key]) return DCSP[key]; const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, c0); if (c1) g.addColorStop(.35, c1); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return DCSP[key] = cv; }
const DCP_MAX = innerWidth < 600 ? 220 : 360;
function dcPAdd(p){ if (DCP.L.length >= DCP_MAX) DCP.L.splice(0, DCP.L.length - DCP_MAX + 1); DCP.L.push(Object.assign({t:0, a:0, va:0, g:0, dr:.98, sz:4, gr:0}, p)); if (!DCP.run) { DCP.run = 1; dcPCanvas(); requestAnimationFrame(dcPLoop); } }
function dcPLoop(){ const cx = DCP.cx; if (!cx) { DCP.run = 0; return; } cx.clearRect(0, 0, innerWidth, innerHeight);
  DCP.L = DCP.L.filter(p => p.t < p.life);
  for (const p of DCP.L) { p.t++; const k = p.t / p.life;
    if (p.ty !== 'bolt') { p.vx *= p.dr; p.vy = p.vy * p.dr + p.g; p.x += p.vx; p.y += p.vy; p.a += p.va; p.sz += p.gr; }
    if (p.floor && p.y > p.floor) { p.y = p.floor; p.vy *= -.45; p.vx *= .7; if (p.ty === 'drop' && !p.sp) { p.sp = 1; p.life = p.t + 6; for (let i = 0; i < 3; i++) dcPAdd({ty:'drop', x:p.x, y:p.floor - 1, vx:dcR(-1.5, 1.5), vy:dcR(-3, -1), g:.25, life:14, sz:1.4, c:p.c}); } }
    dcPDraw(cx, p, k); }
  cx.globalCompositeOperation = 'source-over';
  if (DCP.L.length) requestAnimationFrame(dcPLoop); else { DCP.run = 0; cx.clearRect(0, 0, innerWidth, innerHeight); } }
function dcPDraw(cx, p, k){ const al = p.ty === 'ring' ? 1 - k : k < .15 ? k / .15 : 1 - (k - .15) / .85;
  cx.globalCompositeOperation = p.add ? 'lighter' : 'source-over'; cx.globalAlpha = Math.max(0, al) * (p.op || 1);
  if (p.ty === 'glow' || p.ty === 'ember') { const r = p.sz * (p.ty === 'glow' ? 1 : 2.2), c0 = p.ty === 'ember' ? (k < .3 ? '#FFFFF0' : k < .6 ? '#FFD23F' : '#FF6B1F') : p.c;
    cx.drawImage(dcSprite(c0, p.c2 || p.c), p.x - r, p.y - r, r * 2, r * 2); return; }
  if (p.ty === 'smoke' || p.ty === 'mist') { const r = p.sz; cx.drawImage(dcSprite(p.c, null), p.x - r, p.y - r, r * 2, r * 2); return; }
  if (p.ty === 'spark') { const sp = Math.hypot(p.vx, p.vy) + .01, l = Math.min(26, sp * 3.2); cx.strokeStyle = p.c; cx.lineWidth = p.sz; cx.lineCap = 'round'; cx.beginPath(); cx.moveTo(p.x, p.y); cx.lineTo(p.x - p.vx / sp * l, p.y - p.vy / sp * l); cx.stroke(); return; }
  if (p.ty === 'drop') { const ang = Math.atan2(p.vy, p.vx); cx.save(); cx.translate(p.x, p.y); cx.rotate(ang); cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0, 0, p.sz * 1.8, p.sz, 0, 0, 6.283); cx.fill(); cx.fillStyle = 'rgba(255,255,255,.8)'; cx.beginPath(); cx.arc(p.sz * .6, -p.sz * .3, p.sz * .35, 0, 6.283); cx.fill(); cx.restore(); return; }
  if (p.ty === 'leaf') { cx.save(); cx.translate(p.x + Math.sin(p.t * .2 + p.ph) * 6, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.beginPath(); cx.ellipse(0, 0, p.sz * 1.6, p.sz * .7, 0, 0, 6.283); cx.fill(); cx.strokeStyle = 'rgba(0,60,30,.5)'; cx.lineWidth = .6; cx.beginPath(); cx.moveTo(-p.sz * 1.4, 0); cx.lineTo(p.sz * 1.4, 0); cx.stroke(); cx.restore(); return; }
  if (p.ty === 'rock') { cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.strokeStyle = 'rgba(0,0,0,.5)'; cx.lineWidth = 1; cx.beginPath(); p.pts.forEach(([x, y], i) => i ? cx.lineTo(x * p.sz, y * p.sz) : cx.moveTo(x * p.sz, y * p.sz)); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle = 'rgba(255,255,255,.25)'; cx.beginPath(); cx.arc(-p.sz * .3, -p.sz * .3, p.sz * .3, 0, 6.283); cx.fill(); cx.restore(); return; }
  if (p.ty === 'ring') { const r = p.sz + k * p.R; cx.strokeStyle = p.c; cx.lineWidth = 6 * (1 - k) + 1; cx.beginPath(); cx.ellipse(p.x, p.y, r, r * .32, 0, 0, 6.283); cx.stroke(); return; }
  if (p.ty === 'bolt') { const pts = dcBoltPts(p.x, p.y, p.x2, p.y2, 5); cx.strokeStyle = p.c; cx.lineCap = 'round'; cx.lineJoin = 'round';
    for (const [w, o] of [[12, .25], [5, .6], [2, 1]]) { cx.globalAlpha = Math.max(0, al) * o; cx.lineWidth = w; cx.strokeStyle = w === 2 ? '#fff' : p.c; cx.beginPath(); pts.forEach(([x, y], i) => i ? cx.lineTo(x, y) : cx.moveTo(x, y)); cx.stroke(); }
    if (p.t % 3 === 0) { const m = pts[Math.floor(pts.length / 2)]; cx.globalAlpha = al * .7; cx.lineWidth = 1.6; cx.beginPath(); cx.moveTo(m[0], m[1]); const b = dcBoltPts(m[0], m[1], m[0] + dcR(-60, 60), m[1] + dcR(20, 70), 3); b.forEach(([x, y]) => cx.lineTo(x, y)); cx.stroke(); } } }
function dcBoltPts(x1, y1, x2, y2, d){ let P = [[x1, y1], [x2, y2]];
  for (let i = 0; i < d; i++) { const N = []; const off = Math.hypot(x2 - x1, y2 - y1) / Math.pow(2, i + 2);
    for (let j = 0; j < P.length - 1; j++) { const [a, b] = [P[j], P[j + 1]]; N.push(a, [(a[0] + b[0]) / 2 + dcR(-off, off), (a[1] + b[1]) / 2 + dcR(-off, off) * .4]); } N.push(P[P.length - 1]); P = N; }
  return P; }
/* สูตรระเบิดตามธาตุ */
function dcBurst(x, y, el, pw){ pw = (pw || 1) * (innerWidth < 600 ? .7 : 1); const fl = y + 46 * Math.min(1.4, pw), N = n => Math.round(n * pw), ang = () => dcR(0, 6.283);
  const spray = (n, f) => { for (let i = 0; i < N(n); i++) { const a = ang(), v = dcR(2, 9) * Math.sqrt(pw); f(Math.cos(a) * v, Math.sin(a) * v - dcR(0, 3)); } };
  dcPAdd({ty:'glow', x, y, vx:0, vy:0, life:16, sz:70 * pw, gr:3, c:'rgba(255,255,255,.95)', c2:(DC_EL[el] || DC_EL.light).c, add:1});
  dcPAdd({ty:'ring', x, y:fl - 6, vx:0, vy:0, life:24, sz:10, R:140 * pw, c:(DC_EL[el] || DC_EL.light).l || '#fff'});
  if (el === 'fire') { spray(26, (vx, vy) => dcPAdd({ty:'ember', x, y, vx, vy, g:-.06, dr:.96, life:dcR(30, 60), sz:dcR(1.4, 3), c:'#FF8A1F', add:1}));
    for (let i = 0; i < N(12); i++) dcPAdd({ty:'glow', x:x + dcR(-20, 20), y:y + dcR(-14, 14), vx:dcR(-2, 2), vy:dcR(-3, -.5), dr:.95, life:dcR(18, 30), sz:dcR(14, 30), gr:.6, c:'rgba(255,220,120,.9)', c2:'rgba(255,90,20,.6)', add:1});
    for (let i = 0; i < N(8); i++) dcPAdd({ty:'smoke', x:x + dcR(-24, 24), y:y + dcR(-10, 10), vx:dcR(-1, 1), vy:dcR(-1.6, -.4), dr:.97, life:dcR(40, 70), sz:dcR(14, 22), gr:.7, c:'rgba(60,40,40,.55)', op:.8}); }
  if (el === 'water') { spray(40, (vx, vy) => dcPAdd({ty:'drop', x, y, vx, vy:vy - 3, g:.32, dr:.99, life:dcR(30, 55), sz:dcR(1.6, 3.4), c:'rgba(190,235,255,.95)', floor:fl}));
    for (let i = 0; i < N(10); i++) dcPAdd({ty:'mist', x:x + dcR(-30, 30), y:y + dcR(-10, 20), vx:dcR(-1.4, 1.4), vy:dcR(-1, .2), dr:.96, life:dcR(30, 50), sz:dcR(16, 26), gr:.9, c:'rgba(210,240,255,.55)'}); }
  if (el === 'wind') { for (let i = 0; i < N(22); i++) { const a = ang(), v = dcR(3, 8); dcPAdd({ty:'leaf', x, y, vx:Math.cos(a) * v, vy:Math.sin(a) * v - 2, g:.05, dr:.95, life:dcR(40, 70), sz:dcR(2.4, 4), va:dcR(-.3, .3), ph:dcR(0, 6), c:['#8FE0B0', '#4FC487', '#C9F2A8'][i % 3]}); }
    spray(18, (vx, vy) => dcPAdd({ty:'spark', x, y, vx:vx * 1.4, vy, g:0, dr:.93, life:dcR(14, 24), sz:1.6, c:'rgba(230,255,240,.9)', add:1})); }
  if (el === 'light') { spray(40, (vx, vy) => dcPAdd({ty:'spark', x, y, vx:vx * 1.3, vy:vy * 1.3, g:.12, dr:.95, life:dcR(18, 34), sz:dcR(1.4, 2.4), c:['#FFF6C8', '#FFD23F', '#FFFFFF'][Math.floor(dcR(0, 3))], add:1, floor:fl}));
    for (let i = 0; i < N(8); i++) dcPAdd({ty:'glow', x:x + dcR(-30, 30), y:y + dcR(-30, 20), vx:0, vy:dcR(-1, -.2), life:dcR(20, 36), sz:dcR(6, 14), c:'rgba(255,255,230,.95)', c2:'rgba(255,200,60,.5)', add:1}); }
  if (el === 'dark') { for (let i = 0; i < N(14); i++) dcPAdd({ty:'smoke', x:x + dcR(-16, 16), y:y + dcR(-10, 10), vx:dcR(-2.4, 2.4), vy:dcR(-1.6, .6), dr:.95, life:dcR(40, 70), sz:dcR(14, 26), gr:.8, c:'rgba(70,20,120,.7)'});
    spray(20, (vx, vy) => dcPAdd({ty:'ember', x, y, vx, vy, g:-.03, dr:.95, life:dcR(30, 50), sz:dcR(1.2, 2.4), c:'#B56CFF', c2:'rgba(140,60,255,.6)', add:1})); }
  if (pw >= 1.3) for (let i = 0; i < N(8); i++) { const k = 5 + Math.floor(dcR(0, 3)); dcPAdd({ty:'rock', x:x + dcR(-14, 14), y:fl - 4, vx:dcR(-5, 5), vy:dcR(-9, -4), g:.45, dr:.99, va:dcR(-.3, .3), life:dcR(45, 70), sz:dcR(3, 6), floor:fl, c:['#7A6A5A', '#5A4A3E', '#9A8A78'][i % 3], pts:Array.from({length:k}, (_, j) => { const t = j / k * 6.283; const r = dcR(.6, 1.1); return [Math.cos(t) * r, Math.sin(t) * r]; })}); } }
/* อนุภาคตามหลังวิญญาณ */
function dcTrail(el, x, y){ const c = {fire:['ember', '#FF8A1F'], water:['drop', 'rgba(190,235,255,.9)'], wind:['leaf', '#8FE0B0'], light:['spark', '#FFF6C8'], dark:['ember', '#B56CFF']}[el] || ['spark', '#fff'];
  for (let i = 0; i < 4; i++) dcPAdd({ty:c[0], x:x + dcR(-14, 14), y:y + dcR(-14, 14), vx:dcR(-1.5, 1.5), vy:dcR(-1.5, 1.5), g:c[0] === 'drop' ? .25 : c[0] === 'ember' ? -.04 : 0, dr:.95, life:dcR(16, 30), sz:dcR(1.4, 3), va:.2, ph:dcR(0, 6), c:c[1], add:c[0] !== 'drop' && c[0] !== 'leaf'}); }
function dcTrailEl(el, node){ const r = node.getBoundingClientRect(); if (r.width) dcTrail(el, r.left + r.width / 2, r.top + r.height / 2); }
/* สายฟ้าฟาดลงจากฟ้า */
function dcBoltDown(x, y, c, n){ for (let i = 0; i < (n || 1); i++) setTimeout(() => dcPAdd({ty:'bolt', x:x + dcR(-40, 40), y:-10, x2:x + dcR(-10, 10), y2:y, vx:0, vy:0, life:12, c:c || '#B8E0FF', add:1}), i * 90); }
/* เฟรมกระแทกแบบอนิเมะ: กลับสีชั่ววินาที */
function dcImpactFrame(){ const b = document.querySelector('.dc-bt'); if (!b) return; b.classList.add('dc-ifr'); setTimeout(() => b.classList.replace('dc-ifr', 'dc-ifr2'), 60); setTimeout(() => b.classList.remove('dc-ifr2'), 120); }
/* ฟิลเตอร์แสงเงา 3 มิติ ใส่ครั้งเดียวในหน้า */
function dc3dDefs(){ if (document.getElementById('dcStoF')) return; const old = document.getElementById('dc3dF'); if (old) old.closest('svg').remove(); const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', '0'); s.setAttribute('height', '0'); s.style.position = 'absolute';
  s.innerHTML = `<defs>
    <filter id="dc3dF" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="ba"/><feSpecularLighting in="ba" surfaceScale="2.6" specularConstant=".75" specularExponent="26" lighting-color="#ffffff" result="s"><feDistantLight azimuth="225" elevation="48"></feDistantLight></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
    <feOffset in="SourceAlpha" dx="-2.2" dy="-2.6" result="of"/><feGaussianBlur in="of" stdDeviation="1.6" result="ob"/><feComposite in="SourceAlpha" in2="ob" operator="out" result="edge"/><feFlood flood-color="#1A0830" flood-opacity=".38"/><feComposite in2="edge" operator="in" result="sh"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/></feMerge><feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3=".32"/></filter>
    <filter id="dcFurF" x="-6%" y="-6%" width="112%" height="112%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2" xChannelSelector="R" yChannelSelector="G" result="fur"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.45 0.26" result="na"/><feComposite in="na" in2="fur" operator="in" result="grain"/>
      <feGaussianBlur in="fur" stdDeviation="1.4" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="ba"/><feSpecularLighting in="ba" surfaceScale="2.6" specularConstant=".6" specularExponent="18" lighting-color="#ffffff" result="s"><feDistantLight azimuth="225" elevation="50"></feDistantLight></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
    <feOffset in="SourceAlpha" dx="-2.2" dy="-2.6" result="of"/><feGaussianBlur in="of" stdDeviation="1.6" result="ob"/><feComposite in="fur" in2="ob" operator="out" result="edge"/><feFlood flood-color="#1A0830" flood-opacity=".38"/><feComposite in2="edge" operator="in" result="sh"/><feMerge result="m"><feMergeNode in="fur"/><feMergeNode in="grain"/><feMergeNode in="sh"/></feMerge><feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3=".28"/></filter>
    <filter id="dcMetF" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="ba"/><feSpecularLighting in="ba" surfaceScale="2.6" specularConstant="1.3" specularExponent="42" lighting-color="#ffffff" result="s"><feDistantLight azimuth="225" elevation="40"></feDistantLight></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
    <feOffset in="SourceAlpha" dx="-2.2" dy="-2.6" result="of"/><feGaussianBlur in="of" stdDeviation="1.6" result="ob"/><feComposite in="SourceAlpha" in2="ob" operator="out" result="edge"/><feFlood flood-color="#1A0830" flood-opacity=".38"/><feComposite in2="edge" operator="in" result="sh"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/></feMerge><feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3=".55"/></filter>
    <filter id="dcStoF" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.0 0.6" result="na"/><feComposite in="na" in2="SourceAlpha" operator="in" result="grain"/>
      <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b"/><feColorMatrix in="b" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="ba"/><feSpecularLighting in="ba" surfaceScale="2.6" specularConstant=".7" specularExponent="14" lighting-color="#ffffff" result="s"><feDistantLight azimuth="225" elevation="52"></feDistantLight></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s2"/>
    <feOffset in="SourceAlpha" dx="-2.2" dy="-2.6" result="of"/><feGaussianBlur in="of" stdDeviation="1.6" result="ob"/><feComposite in="SourceAlpha" in2="ob" operator="out" result="edge"/><feFlood flood-color="#1A0830" flood-opacity=".38"/><feComposite in2="edge" operator="in" result="sh"/><feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="grain"/><feMergeNode in="sh"/></feMerge><feComposite in="m" in2="s2" operator="arithmetic" k2="1" k3=".3"/></filter>
    </defs>`;
  document.body.appendChild(s); }

/* อนุภาคตอนโดนตีในสนาม ตามชนิดตัวละคร */
function dcOuchFx(f){ const r = f.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * .45, k = (f.className.match(/k-(\w+)/) || [])[1] || '';
  if (/robot|golem|knight|train/.test(k)) { for (let i = 0; i < 16; i++) { const a = dcR(0, 6.283), v = dcR(2, 6); dcPAdd({ty:'spark', x, y, vx:Math.cos(a) * v, vy:Math.sin(a) * v - 2, g:.3, dr:.96, life:dcR(14, 26), sz:1.4, c:['#FFF6C8', '#FFD23F', '#FF8A1F'][i % 3], add:1, floor:r.bottom - 8}); } if (k === 'train') for (let i = 0; i < 5; i++) dcPAdd({ty:'smoke', x:x + dcR(-10, 10), y:r.top + 10, vx:dcR(-.6, .6), vy:dcR(-1.4, -.6), life:40, sz:8, gr:.5, c:'rgba(120,120,130,.5)'}); }
  else if (/slime|jelly/.test(k)) { for (let i = 0; i < 14; i++) dcPAdd({ty:'drop', x, y, vx:dcR(-4, 4), vy:dcR(-6, -2), g:.3, life:30, sz:dcR(1.6, 2.6), c:k === 'slime' ? 'rgba(140,230,140,.9)' : 'rgba(200,190,255,.9)', floor:r.bottom - 8}); }
  else if (/ghost|wisp/.test(k)) { for (let i = 0; i < 6; i++) dcPAdd({ty:'mist', x:x + dcR(-12, 12), y:y + dcR(-10, 10), vx:dcR(-1, 1), vy:dcR(-1, 0), life:34, sz:10, gr:.6, c:'rgba(230,240,255,.6)'}); }
  else for (let i = 0; i < 8; i++) { const a = dcR(0, 6.283); dcPAdd({ty:'spark', x, y, vx:Math.cos(a) * 4, vy:Math.sin(a) * 4, dr:.9, life:12, sz:1.6, c:'#fff', add:1}); } }

/* ฉลองชัยก่อนขึ้นหน้าสรุปผล: ตัวละครฝั่งที่ชนะทำท่าดีใจ ฝั่งแพ้ทรุดลง */
function dcCheer(win){ const F = [...gRoot.querySelectorAll('.dc-fig')]; if (!F.length) return false;
  F.forEach((f, i) => { const mine = f.classList.contains('mine'); f.style.setProperty('--cd', (i % 3) * .15 + 's'); f.classList.add(mine === win ? 'cheer' : 'sad'); });
  if (win) { dcSnd('boss'); const C = ['#FF8FB8', '#FFE36E', '#8FE0B0', '#9ED8FF', '#C9A2FF', '#FFB58A'];
    for (let k = 0; k < 3; k++) setTimeout(() => { for (let i = 0; i < 40; i++) dcPAdd({ty:'spark', x:dcR(0, innerWidth), y:dcR(-40, 0), vx:dcR(-1.5, 1.5), vy:dcR(2, 5), g:.06, dr:.995, life:dcR(60, 100), sz:dcR(2.4, 4), c:C[i % 6]}); }, k * 400);
    F.filter(f => f.classList.contains('cheer')).forEach(f => { const r = f.getBoundingClientRect(); setTimeout(() => dcBurst(r.left + r.width / 2, r.top + r.height * .4, 'light', .5), 300 + Math.random() * 600); }); }
  else dcSnd('lose');
  return true; }
/* ===== ดวลการ์ด: ตัวละครโมเดล 3 มิติ (Three.js) ===== */
let DC3P = null;
function dc3Load(){ if (window.THREE) return Promise.resolve(); if (DC3P) return DC3P;
  DC3P = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'three.min.js'; s.onload = ok; s.onerror = () => { DC3P = null; no(new Error('three')); }; document.head.appendChild(s); }); return DC3P; }
const DC3 = {};
/* ---------- วัสดุและชิ้นส่วนพื้นฐาน ---------- */
const D3RIM = {c:{value:null}, k:{value:.55}};
function d3Rim(m){ if (!D3RIM.c.value) D3RIM.c.value = new THREE.Color(0xC9A2FF);
  m.onBeforeCompile = sh => { sh.uniforms.rimC = D3RIM.c; sh.uniforms.rimK = D3RIM.k; sh.fragmentShader = 'uniform vec3 rimC; uniform float rimK;\n' + sh.fragmentShader.replace('#include <dithering_fragment>', 'float fr = pow(1.0 - clamp(abs(dot(normalize(vViewPosition), normal)), 0.0, 1.0), 2.6); gl_FragColor.rgb += rimC * fr * rimK;\n#include <dithering_fragment>'); };
  m.customProgramCacheKey = () => 'rim'; return m; }
let D3NM = null;
function d3Noise(){ if (D3NM) return D3NM; const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), h = new Float32Array(N * N); for (let i = 0; i < N * N; i++) h[i] = Math.random();
  for (let k = 0; k < 2; k++) for (let i = 0; i < N * N; i++) h[i] = (h[i] * 2 + h[(i + 1) % (N * N)] + h[(i + N) % (N * N)]) / 4;
  const im = x.createImageData(N, N); for (let yy = 0; yy < N; yy++) for (let xx = 0; xx < N; xx++) { const i = yy * N + xx, dx = h[yy * N + (xx + 1) % N] - h[i], dy = h[((yy + 1) % N) * N + xx] - h[i]; im.data[i * 4] = 128 + dx * 255; im.data[i * 4 + 1] = 128 + dy * 255; im.data[i * 4 + 2] = 255; im.data[i * 4 + 3] = 255; }
  x.putImageData(im, 0, 0); D3NM = new THREE.CanvasTexture(cv); D3NM.wrapS = D3NM.wrapT = THREE.RepeatWrapping; D3NM.repeat.set(3, 3); return D3NM; }
function d3Mat(c, o){ const T = THREE; o = o || {}; c = new T.Color(c).convertSRGBToLinear(); if (o.em) o.em = new T.Color(o.em).convertSRGBToLinear();
  if (o.glass) return new T.MeshPhysicalMaterial({color:c, roughness:.08, metalness:0, clearcoat:1, clearcoatRoughness:.05, transparent:true, opacity:o.op || .82, emissive:o.em || 0x000000, emissiveIntensity:o.ei || 0});
  const rough = o.r == null ? .55 : o.r;
  return d3Rim(new T.MeshStandardMaterial({envMapIntensity:o.m > .5 ? 1 : .55, normalMap:rough >= .6 && !o.flat ? d3Noise() : null, normalScale:new T.Vector2(.55, .55), color:c, roughness:rough, metalness:o.m || 0, emissive:o.em || 0x000000, emissiveIntensity:o.ei == null ? 1 : o.ei, flatShading:!!o.flat, transparent:!!o.op, opacity:o.op || 1, side:o.ds ? THREE.DoubleSide : THREE.FrontSide})); }
function d3M(geo, mat, x, y, z){ const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; return m; }
const d3S = (r, mat, x, y, z, sx, sy, sz, seg) => { const m = d3M(new THREE.SphereGeometry(r, seg || 32, Math.round((seg || 32) * .7)), mat, x, y, z); m.scale.set(sx || 1, sy || sx || 1, sz || sx || 1); return m; };
const d3C = (rt, rb, h, mat, x, y, z, seg) => d3M(new THREE.CylinderGeometry(rt, rb, h, seg || 24), mat, x, y, z);
const d3K = (r, h, mat, x, y, z, seg) => d3M(new THREE.ConeGeometry(r, h, seg || 20), mat, x, y, z);
const d3B = (w, h, d, mat, x, y, z) => d3M(new THREE.BoxGeometry(w, h, d), mat, x, y, z);
function d3Cap(r, h, mat, x, y, z){ const pts = []; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r - h / 2)); } for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r + h / 2)); } return d3M(new THREE.LatheGeometry(pts, 20), mat, x, y, z); }
function d3Lathe(pts, mat, x, y, z, seg){ return d3M(new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), seg || 32), mat, x, y, z); }
function d3Tube(points, r, mat, taper){ const cv = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), g = new THREE.TubeGeometry(cv, 60, r, 14, false);
  if (taper) { const pos = g.attributes.position, n = 61, ring = 15; for (let i = 0; i < n; i++) { const t = i / (n - 1), c = cv.getPoint(t), k = taper(t); for (let j = 0; j < ring; j++) { const id = i * ring + j; pos.setXYZ(id, c.x + (pos.getX(id) - c.x) * k, c.y + (pos.getY(id) - c.y) * k, c.z + (pos.getZ(id) - c.z) * k); } } g.computeVertexNormals(); }
  return d3M(g, mat); }
function d3Shape(pts, depth, mat, bevel){ const s = new THREE.Shape(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); const g = new THREE.ExtrudeGeometry(s, {depth:depth || .04, bevelEnabled:!!bevel, bevelThickness:.02, bevelSize:.02, bevelSegments:2}); g.translate(0, 0, -(depth || .04) / 2); return d3M(g, mat); }
function d3RBox(w, h, d, r, mat){ const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, {depth:d - .16, bevelEnabled:true, bevelThickness:.08, bevelSize:.08, bevelSegments:4, curveSegments:10}); g.translate(0, 0, -(d - .16) / 2); return d3M(g, mat); }
const d3G = (...ch) => { const g = new THREE.Group(); ch.forEach(c => c && g.add(c)); return g; };
/* ---------- หน้าตา: วาดตาและปากลงผิวทรงกลม ---------- */
function d3FaceTex(st, mood, ec, flat, noEye){ const cv = document.createElement('canvas'); cv.width = flat ? 256 : 512; cv.height = 256; const x = cv.getContext('2d'), cx = 128, cy = flat ? 110 : st === 'fierce' ? 116 : 132; if (flat) x.scale(1.5, 1.5), x.translate(-43, -40);
  const eye = (ex, ey, w, h) => { if (noEye && st !== 'glow' && mood !== 'blink' && mood !== 'hurt') return; if (mood === 'blink' && st !== 'glow') { x.strokeStyle = '#1A0E24'; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(ex - w, ey + 2); x.quadraticCurveTo(ex, ey + h * .6, ex + w, ey + 2); x.stroke(); return; } if (mood === 'hurt') { x.strokeStyle = '#2A1830'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(ex - w, ey - h * .5); x.lineTo(ex + w * .6, ey); x.lineTo(ex - w, ey + h * .5); x.stroke(); return; }
    if (st === 'glow') { const g = x.createRadialGradient(ex, ey, 0, ex, ey, w * 1.8); g.addColorStop(0, '#fff'); g.addColorStop(.3, ec); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(ex - w * 2, ey - w * 2, w * 4, w * 4); return; }
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ex, ey, w * 1.12, h * 1.1, 0, 0, 6.283); x.fill();
    const g = x.createLinearGradient(0, ey - h, 0, ey + h); g.addColorStop(0, '#1A0E24'); g.addColorStop(.55, ec); g.addColorStop(1, '#fff'); x.fillStyle = g; x.beginPath(); x.ellipse(ex, ey + 1, w * .9, h, 0, 0, 6.283); x.fill();
    x.fillStyle = '#0A0510'; x.beginPath(); x.ellipse(ex, ey + 2, w * .42, h * .5, 0, 0, 6.283); x.fill();
    x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ex - w * .32, ey - h * .4, w * .32, h * .26, -.4, 0, 6.283); x.fill(); x.beginPath(); x.arc(ex + w * .35, ey + h * .45, w * .14, 0, 6.283); x.fill();
    x.strokeStyle = '#1A0E24'; x.lineWidth = 4; x.beginPath(); x.ellipse(ex, ey, w * 1.12, h * 1.1, 0, Math.PI * 1.08, Math.PI * 1.92); x.stroke(); };
  const W = st === 'small' ? 9 : st === 'big' ? 17 : 13, H = W * 1.25, gap = st === 'big' ? 30 : 26;
  eye(cx - gap, cy, W, H); eye(cx + gap, cy, W, H);
  if (mood === 'atk' || st === 'fierce') { x.strokeStyle = '#1A0E24'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx - gap - W, cy - H - 8); x.lineTo(cx - gap + W, cy - H + 2); x.moveTo(cx + gap + W, cy - H - 8); x.lineTo(cx + gap - W, cy - H + 2); x.stroke(); }
  if (st !== 'glow' && st !== 'none') { x.fillStyle = 'rgba(255,120,150,.45)'; x.beginPath(); x.ellipse(cx - gap - 10, cy + H + 6, 11, 6, 0, 0, 6.283); x.ellipse(cx + gap + 10, cy + H + 6, 11, 6, 0, 0, 6.283); x.fill(); }
  if (st !== 'none') { x.strokeStyle = '#5A1A2A'; x.fillStyle = '#7A2340'; x.lineWidth = 4; x.lineCap = 'round'; x.beginPath();
    if (mood === 'atk' || mood === 'win') { x.moveTo(cx - 9, cy + H + 10); x.quadraticCurveTo(cx, cy + H + 24, cx + 9, cy + H + 10); x.closePath(); x.fill(); }
    else if (mood === 'hurt') { x.ellipse(cx, cy + H + 14, 5, 7, 0, 0, 6.283); x.fill(); }
    else { x.moveTo(cx - 7, cy + H + 10); x.quadraticCurveTo(cx, cy + H + 17, cx + 7, cy + H + 10); x.stroke(); } }
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 4; t.encoding = THREE.sRGBEncoding; return t; }
const D3FC = {};
function d3FaceT(st, mood, ec, flat, ne){ const k = [st, mood, ec, flat ? 1 : 0, ne ? 1 : 0].join('|'); return D3FC[k] || (D3FC[k] = d3FaceTex(st, mood, ec, flat, ne)); }
function d3Eyes(r, st, ec){ const T = THREE, g = new T.Group(), big = st === 'big', e = r * (big ? .26 : st === 'small' ? .16 : .2), yaw = big ? .36 : .32, pit = st === 'fierce' ? .06 : st === 'normal' ? .12 : -.1;
  const wht = new T.MeshPhysicalMaterial({color:0xFFFFFF, roughness:.15, clearcoat:1, clearcoatRoughness:.05}), irisC = new T.Color(ec).convertSRGBToLinear(), iris = new T.MeshPhysicalMaterial({color:irisC, roughness:.2, clearcoat:1, emissive:irisC, emissiveIntensity:.15}), pup = new T.MeshStandardMaterial({color:0x050208, roughness:.2}), hl = new T.MeshBasicMaterial({color:0xFFFFFF});
  [-1, 1].forEach(sd => { const eg = new T.Group(), dir = new T.Vector3(Math.sin(yaw * sd) * Math.cos(pit), Math.sin(pit), Math.cos(yaw * sd) * Math.cos(pit)); eg.position.copy(dir.clone().multiplyScalar(r * .96)); eg.lookAt(dir.clone().multiplyScalar(r * 3));
    const w = new T.Mesh(new T.SphereGeometry(e, 20, 14), wht); w.scale.set(1, 1.25, .5); const ir = new T.Mesh(new T.SphereGeometry(e * .8, 20, 14), iris); ir.scale.set(1, 1.2, .4); ir.position.z = e * .2; ir.position.y = -e * .08;
    const pp = new T.Mesh(new T.SphereGeometry(e * .4, 14, 10), pup); pp.scale.set(1, 1.2, .3); pp.position.set(0, -e * .1, e * .34); const h1 = new T.Mesh(new T.SphereGeometry(e * .2, 10, 8), hl); h1.position.set(-e * .32 * sd, e * .32, e * .42); const h2 = new T.Mesh(new T.SphereGeometry(e * .09, 8, 6), hl); h2.position.set(e * .3 * sd, -e * .38, e * .4);
    const br = new T.Mesh(new T.CylinderGeometry(e * .16, e * .16, e * 1.5, 8), new T.MeshStandardMaterial({color:0x2A1830, roughness:.6})); br.rotation.z = Math.PI / 2; br.position.set(0, e * 1.75, e * .2); br.userData.face = 1; br.userData.brow = sd; const bg2 = new T.Group(); bg2.add(br); bg2.userData.brow = sd; bg2.position.y = 0; eg.add(bg2);
    eg.add(w, ir, pp, h1, h2); eg.userData.face = 1; [w, ir, pp, h1, h2].forEach(m => { m.userData.face = 1; m.castShadow = false; }); g.add(eg); });
  return g; }
function d3Face(r, st, ec, x, y, z){ const ne = st !== 'glow' && st !== 'none', m = new THREE.MeshStandardMaterial({map:d3FaceT(st, 'idle', ec, 0, ne), transparent:true, roughness:.35, depthWrite:false}); const f = d3S(r * 1.012, m, x, y, z); f.castShadow = false; f.userData.face = {st, ec, ne};
  if (ne) { const eyes = d3Eyes(r, st, ec); f.add(eyes); f.userData.eyes = eyes; } return f; }
/* ---------- ตัวละครแต่ละแบบ ---------- */
const d3hex = c => new THREE.Color(c);
function d3Train(c){ const C = PC_MYCOL[c.art.col] || PC_MYCOL[0], sh = DC_SHAPE[c.base || c.id] || 'mono', R = {}, g = new THREE.Group();
  const body = d3Mat(C.bg, {r:.28, m:.35}), dk = d3Mat(C.dk, {r:.35, m:.4}), lt = d3Mat(C.lt, {r:.3, m:.2}), glass = d3Mat(0xDDF2FF, {glass:true, op:.9}), chrome = d3Mat(0xE8ECF4, {r:.15, m:1}), blk = d3Mat(0x2A2430, {r:.6});
  const B = d3RBox(1.3, sh === 'bullet' ? 1.15 : 1.35, 1, .3, body); B.position.y = 1; g.add(B); R.body = B;
  g.add(d3B(1.34, .12, 1.04, dk, 0, .62, 0)); g.add(d3B(1.36, .08, 1.06, lt, 0, 1.36, 0));
  const scr = d3RBox(.95, .62, .14, .16, glass); scr.position.set(0, 1.18, .48); g.add(scr);
  const fm = new THREE.MeshStandardMaterial({map:d3FaceT('big', 'idle', '#3B6FD0', 1), transparent:true, roughness:.3}), face = new THREE.Mesh(new THREE.PlaneGeometry(.9, .9), fm); face.position.set(0, 1.18, .565); face.userData.face = {st:'big', ec:'#3B6FD0', flat:1}; g.add(face); R.face = face;
  [-1, 1].forEach(s => { const hl = d3S(.09, d3Mat(0xFFF3B0, {em:0xFFD23F, ei:.9}), s * .46, .74, .5); g.add(hl); });
  R.wheels = [];[-1, 1].forEach(s => [-.3, .3].forEach(z => { const w = d3C(.2, .2, .12, blk, s * .66, .32, z); w.rotation.z = Math.PI / 2; const hub = d3C(.1, .1, .14, chrome, s * .66, .32, z); hub.rotation.z = Math.PI / 2; g.add(w, hub); R.wheels.push(w); }));
  if (sh === 'steam') { const boil = d3C(.3, .3, .5, dk, 0, .5, .6); boil.rotation.x = Math.PI / 2; g.add(d3C(.31, .31, .04, d3Mat(0xFFD23F, {m:.9, r:.25}), 0, .5, .86).rotateX(Math.PI / 2)); g.add(boil); g.add(d3C(.14, .2, .5, blk, 0, 1.9, .1)); g.add(d3C(.22, .16, .12, blk, 0, 2.18, .1)); scr.position.y = 1.32; face.position.y = 1.32; }
  if (sh === 'bullet') { const n = d3S(.55, body, 0, .55, .5, 1.1, .5, 1.0); g.add(n); scr.position.set(0, 1.18, .52); face.position.set(0, 1.18, .6); }
  if (sh === 'tram') { g.add(d3B(.06, .5, .06, blk, 0, 1.92, 0)); const p = d3B(.7, .04, .06, chrome, 0, 2.16, 0); g.add(p); }
  if (sh === 'mono') { g.add(d3B(.7, .5, 1.6, d3Mat(0xB8B4C4, {r:.85}), 0, .05, 0)); }
  if (sh === 'metro') { g.add(d3B(1.32, .06, 1.02, d3Mat(0xFFD23F), 0, .9, 0)); }
  R.armL = d3G(d3Cap(.08, .32, body, 0, -.2, 0), d3S(.13, lt, 0, -.42, 0)); R.armL.position.set(-.78, 1.1, .1); R.armR = d3G(d3Cap(.08, .32, body, 0, -.2, 0), d3S(.13, lt, 0, -.42, 0)); R.armR.position.set(.78, 1.1, .1); g.add(R.armL, R.armR);
  const rw = d3RBox(.8, .45, .1, .12, d3Mat(0x2A3A5A, {r:.1, m:.4})); rw.position.set(0, 1.22, -.5); g.add(rw); g.add(d3B(.86, .05, .02, lt, 0, 1.0, -.53));
  [-1, 1].forEach(sd => { g.add(d3S(.075, d3Mat(0xFF3B4A, {em:0xFF2030, ei:1.4}), sd * .48, .74, -.52)); g.add(d3B(.12, .04, .02, chrome, sd * .3, .74, -.53)); });
  g.add(d3C(.08, .08, .18, blk, 0, .5, -.6).rotateX(Math.PI / 2)); g.add(d3B(.5, .08, .02, d3Mat(0xFFD23F, {m:.8, r:.3}), 0, .9, -.53));
  d3Fit(g, c.art.fit, 1.75, C); return {g, R, kind:'train'}; }
function d3Fit(g, fit, y, C){ const gold = d3Mat(0xFFD23F, {r:.25, m:.9});
  if (fit === 'crown') { const ring = d3C(.32, .32, .16, gold, 0, y + .1, 0); g.add(ring); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, k = d3K(.07, .22, gold, Math.cos(a) * .3, y + .28, Math.sin(a) * .3); g.add(k); } g.add(d3S(.06, d3Mat(0xE5484D, {em:0x600000}), 0, y + .14, .33)); }
  if (fit === 'halo') { const h = d3M(new THREE.TorusGeometry(.36, .04, 12, 40), d3Mat(0xFFE36E, {em:0xFFC93C, ei:.9}), 0, y + .4, 0); h.rotation.x = Math.PI / 2; g.add(h); }
  if (fit === 'cap' || fit === 'staff') { const cp = d3S(.4, d3Mat(fit === 'staff' ? 0x2A3A6A : 0xE5484D), 0, y, 0, 1, .5, 1); g.add(cp); g.add(d3C(.3, .3, .04, d3Mat(fit === 'staff' ? 0x1A2440 : 0xC0303A), 0, y - .02, .28)); }
  if (fit === 'party') { const k = d3K(.22, .6, d3Mat(0xFF8FB8), 0, y + .26, 0); g.add(k); g.add(d3S(.07, d3Mat(0xFFE36E), 0, y + .58, 0)); }
  if (fit === 'beanie') g.add(d3S(.42, d3Mat(0x8FE0B0, {r:.9}), 0, y - .04, 0, 1, .55, 1));
  if (fit === 'cat') [-1, 1].forEach(s => g.add(d3K(.14, .3, d3Mat(C ? C.dk : 0x7E5BC9), s * .32, y + .1, 0)));
  if (fit === 'tiara') { const t = d3M(new THREE.TorusGeometry(.3, .03, 8, 30, Math.PI), gold, 0, y, .05); g.add(t); g.add(d3S(.06, d3Mat(0xFF8FB8, {glass:true}), 0, y + .3, .05)); } }
/* มือคน: ฝ่ามือ นิ้ว 4 นิ้ว และนิ้วโป้ง */
function d3Hand(mat, sd){ const g = new THREE.Group(); g.add(d3S(.085, mat, 0, 0, 0, 1, .85, .6)); for (let i = 0; i < 4; i++) { const f = d3Cap(.022, .06, mat, (i - 1.5) * .04, -.1 - (i === 1 || i === 2 ? .01 : 0), .015); f.rotation.x = .35; g.add(f); } const th = d3Cap(.024, .05, mat, sd * .085, -.02, .04); th.rotation.z = sd * .8; g.add(th); return g; }
/* อุ้งเท้าสัตว์: ปลายมีนิ้ว 3 นิ้วพร้อมเล็บ */
function d3Paw(mat, r, claw){ const g = new THREE.Group(); g.add(d3S(r, mat, 0, 0, 0, 1, .85, 1)); const cm = d3Mat(claw || 0xF4EAD8, {r:.35}), pad = d3Mat(0xE87A9A, {r:.6});
  for (let i = -1; i <= 1; i++) { g.add(d3S(r * .32, mat, i * r * .55, -r * .35, r * .72, 1, .8, 1)); const c = d3K(r * .12, r * .38, cm, i * r * .55, -r * .45, r * 1.02); c.rotation.x = Math.PI / 2 + .4; g.add(c); g.add(d3S(r * .16, pad, i * r * .5, -r * .7, r * .5, 1, .4, 1)); } return g; }
function d3Hero(c){ const H = c.art.hero, g = new THREE.Group(), R = {}, sk = d3Mat(H.skin || 0xFFE0C8, {r:.6}), hair = d3Mat(H.hair, {r:.45}), o1 = d3Mat(H.o1, {r:.6}), o2 = d3Mat(H.o2, {r:.6}), metal = d3Mat(0xE8F0FF, {r:.18, m:1}), gold = d3Mat(0xFFD23F, {r:.25, m:.9});
  if (H.tail) { const t = d3Lathe([[0, 0], [.3, .1], [.38, .5], [.3, .9], [0, 1]], d3Mat(H.tail, {r:.3, m:.2})); t.position.y = 0; g.add(t); g.add(d3Shape([[-.3, 0], [0, -.15], [.3, 0], [0, .2]], .05, d3Mat(H.tail)).translateY(.05).translateZ(.3)); }
  else { R.legs = [-1, 1].map(s => { const l = d3Cap(.1, .26, o2, s * .14, .26, 0); g.add(l); g.add(d3S(.14, d3Mat(0x5A3A2A, {r:.35, m:.1}), s * .14, .07, .06, 1, .62, 1.45)); g.add(d3C(.11, .12, .06, d3Mat(0x3A2418), s * .14, .17, 0)); return l; }); }
  const torso = d3Lathe([[0, 0], [.34, 0], [.38, .2], [.3, .55], [.2, .7], [0, .72]], o1); torso.position.y = .42; g.add(torso); R.body = torso;
  g.add(d3M(new THREE.TorusGeometry(.33, .04, 10, 30), d3Mat(0x5B3A1E), 0, .7, 0).rotateX(Math.PI / 2)); g.add(d3B(.12, .1, .06, gold, 0, .7, .33));
  if (H.cape) { const cg = new THREE.PlaneGeometry(.9, 1, 8, 10), cm = d3M(cg, d3Mat(H.cape, {ds:true, r:.8}), 0, .65, -.3); cm.rotation.x = .12; g.add(cm); R.cape = cm; R.capeBase = cg.attributes.position.array.slice(); }
  if (H.wings) [-1, 1].forEach(s => { const w = d3Shape([[0, 0], [s * .5, .4], [s * .9, .3], [s * .8, -.1], [s * .4, -.2]], .02, d3Mat(H.wings, {op:.8, ds:true})); w.position.set(s * .1, .95, -.22); g.add(w); (R.wings = R.wings || []).push(w); });
  R.armL = d3G(d3Cap(.09, .3, o1, 0, -.18, 0), d3C(.1, .1, .06, o2, 0, -.33, 0), d3Hand(sk, -1).translateY(-.42)); R.armL.position.set(-.42, 1.02, 0); R.armR = d3G(d3Cap(.09, .3, o1, 0, -.18, 0), d3C(.1, .1, .06, o2, 0, -.33, 0), d3Hand(sk, 1).translateY(-.42)); R.armR.position.set(.42, 1.02, 0); g.add(R.armL, R.armR);
  const head = d3G(d3S(.5, sk), d3Face(.5, 'big', H.eye || '#4A3A80')); head.position.y = 1.62; g.add(head); R.head = head; R.face = head.children[1];
  g.add(d3C(.11, .13, .2, sk, 0, 1.17, 0)); const col = d3M(new THREE.TorusGeometry(.17, .05, 10, 24), o2, 0, 1.12, 0); col.rotation.x = Math.PI / 2; g.add(col);
  for (let i = 0; i < 7; i++) { const a2 = -.9 + i * .3, bg = d3S(.12, hair, Math.sin(a2) * .4, .4 - Math.abs(a2) * .1, Math.cos(a2) * .36, .8, 1.05, .55); bg.rotation.z = -a2 * .4; head.add(bg); }
  head.add(d3S(.07, d3Mat(0xFFB8A8, {r:.6}), 0, -.12, .49, 1, .7, .5)); [-1, 1].forEach(sd => head.add(d3S(.09, sk, sd * .49, -.02, 0, .5, 1, .8)));
  const hcap = d3M(new THREE.SphereGeometry(.53, 32, 16, 0, Math.PI * 2, 0, Math.PI * .48), hair); hcap.rotation.x = -.35; head.add(hcap);
  const hb = d3S(.52, hair, 0, -.08, -.12, 1.02, .95, .95); head.add(hb); for (let i = 0; i < 5; i++) { const lk = d3Cap(.09, .14, hair, (i - 2) * .17, -.38, -.34 - Math.abs(i - 2) * -.02); lk.rotation.x = .25; head.add(lk); }
  if (H.style === 'spiky') for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, k = d3K(.12, .34, hair, Math.cos(a) * .32, .36, Math.sin(a) * .32 - .05); k.rotation.set(Math.sin(a) * .6, 0, -Math.cos(a) * .6); head.add(k); }
  if (H.style === 'long') { const b = d3Cap(.42, .5, hair, 0, -.35, -.2); b.scale.set(1.05, 1, .6); head.add(b); }
  if (H.style === 'bob') { const b = d3S(.56, hair, 0, -.05, -.08, 1, .8, .95); head.add(b); }
  if (H.style === 'pony') { const p = d3Cap(.12, .4, hair, .3, -.1, -.4); p.rotation.x = .6; head.add(p); R.pony = p; }
  if (H.style === 'knot') head.add(d3S(.18, hair, 0, .5, -.12));
  const hat = H.hat; if (hat === 'wizard' || hat === 'witch') { head.add(d3C(.7, .7, .04, d3Mat(hat === 'witch' ? 0x3B2350 : H.o1), 0, .38, 0)); const k = d3K(.38, .9, d3Mat(hat === 'witch' ? 0x4E2C94 : H.o1), 0, .82, -.05); k.rotation.x = -.2; head.add(k); }
  if (hat === 'crown') { const r = d3C(.3, .3, .14, gold, 0, .5, 0); head.add(r); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; head.add(d3K(.06, .2, gold, Math.cos(a) * .28, .64, Math.sin(a) * .28)); } }
  if (hat === 'helm') { head.add(d3M(new THREE.SphereGeometry(.56, 32, 16, 0, Math.PI * 2, 0, Math.PI * .5), metal, 0, .02, 0)); head.add(d3K(.08, .4, d3Mat(H.o2), 0, .65, -.1)); }
  if (hat === 'hood') { const hd = d3M(new THREE.SphereGeometry(.6, 32, 16, 0, Math.PI * 2, 0, Math.PI * .62), d3Mat(H.o1, {r:.8}), 0, .02, -.04); hd.rotation.x = -.5; head.add(hd); }
  if (hat === 'tiara' || hat === 'flower' || hat === 'band' || hat === 'bard' || hat === 'pirate') { const ring = d3M(new THREE.TorusGeometry(.5, .05, 10, 40), hat === 'band' ? d3Mat(H.o2) : hat === 'pirate' ? d3Mat(0x2A2430) : gold, 0, .2, 0); ring.rotation.x = Math.PI / 2 - .3; head.add(ring); if (hat === 'flower') [0, 1, 2, 3].forEach(i => head.add(d3S(.09, d3Mat([0xFF8FB8, 0xFFE36E, 0xC9B2F5, 0x8FE0B0][i]), -.3 + i * .2, .45, .15))); if (hat === 'pirate') { const p = d3C(.55, .5, .2, d3Mat(0x2A2430), 0, .42, 0); p.scale.z = .6; head.add(p); } }
  const w = H.weapon, hand = R.armR; let wp = null;
  if (w === 'sword' || w === 'sshield' || w === 'katana') { wp = d3G(d3B(.07, .9, .02, metal, 0, .55, 0), d3B(.3, .05, .08, gold, 0, .1, 0), d3C(.03, .03, .2, d3Mat(0x5B3A1E), 0, 0, 0)); if (w === 'katana') wp.children[0].rotation.z = .08; }
  if (w === 'staff' || w === 'trident') { wp = d3G(d3C(.03, .03, 1.5, d3Mat(w === 'trident' ? 0xFFD23F : 0x8C6A3E, {m:w === 'trident' ? .8 : 0}), 0, .3, 0)); if (w === 'staff') { const orb = d3S(.13, d3Mat(H.orb || 0x9ED8FF, {glass:true, em:H.orb || 0x9ED8FF, ei:.8}), 0, 1.1, 0); wp.add(orb); R.orb = orb; } else [-1, 0, 1].forEach(s => wp.add(d3K(.03, .25, gold, s * .1, 1.15, 0))); }
  if (w === 'lance') wp = d3G(d3C(.03, .03, 1.8, gold, 0, .5, 0), d3K(.07, .3, metal, 0, 1.5, 0));
  if (w === 'bow') { wp = d3G(d3M(new THREE.TorusGeometry(.45, .025, 8, 30, Math.PI), d3Mat(0x8C5A2E), 0, 0, 0)); wp.children[0].rotation.z = -Math.PI / 2; }
  if (w === 'lute') { wp = d3G(d3S(.2, d3Mat(0xC98A4A, {r:.4}), 0, 0, 0, 1, 1.2, .5), d3B(.05, .5, .04, d3Mat(0x7A4A1E), 0, .4, 0)); }
  if (w === 'daggers') wp = d3G(d3B(.05, .3, .02, metal, 0, .2, 0));
  if (wp) { wp.position.set(0, -.42, .05); hand.add(wp); R.weapon = wp; }
  if (w === 'sshield') { const sh = d3S(.3, d3Mat(H.o1, {m:.4, r:.4}), -.05, -.3, .12, 1, 1.2, .25); R.armL.add(sh); }
  if (H.fx) { const au = d3S(1.1, new THREE.MeshBasicMaterial({color:H.fx, transparent:true, opacity:.12, depthWrite:false}), 0, 1.1, 0); au.castShadow = false; g.add(au); }
  return {g, R, kind:'hero'}; }
/* สัตว์และสัตว์ประหลาด: ชิ้นส่วนตามชนิด */
const D3SPEC = {
  wolf:{ear:'cone', snout:.32, tail:'bush', legs:4, rough:.9, face:'fierce'}, cat:{ear:'cone', snout:.14, tail:'thin', legs:2, band:0x2A1830, face:'normal'}, bear:{ear:'round', snout:.2, legs:2, belly:1, band:0xE5484D, face:'normal', chunk:1}, panda:{ear:'round', snout:.18, legs:2, belly:0, band:0x4FC487, face:'normal', chunk:1, panda:1},
  fox:{ear:'cone', snout:.32, tail:'nine', legs:2, face:'fierce'}, lion:{ear:'round', snout:.24, tail:'thin', legs:4, mane:1, face:'fierce'}, bunny:{ear:'long', snout:.1, legs:2, robe:0x6A3FB8, face:'big'}, penguin:{ear:'none', beak:1, legs:2, belly:1, face:'big', egg:1},
  owl:{ear:'tuft', beak:1, legs:2, wings:'owl', face:'big', egg:1}, eagle:{ear:'none', beak:2, legs:2, wings:'bird', face:'fierce', noArms:1, fan:1}, garuda:{ear:'none', beak:1, legs:2, wings:'bird', face:'fierce', crown:1, armor:1}, bat:{ear:'cone', snout:0, legs:0, wings:'bat', face:'glow', egg:1, float:1},
  unicorn:{horse:1, face:'big'}};
/* ปีกขนนกเป็นแผง: ขนแต่ละเส้นซ้อนกัน 3 แถว */
function d3FeatherWing(s, sz, cols){ const g = new THREE.Group(); const rows = [[11, .8, cols[0]], [9, .58, cols[1] || cols[0]], [7, .36, cols[2] || cols[0]]];
  rows.forEach(([n, len, col], ri) => { const m = d3Mat(col, {ds:true, r:.65}); for (let i = 0; i < n; i++) { const t = i / (n - 1), L = len * (1 - t * .35) * sz, f = d3Shape([[0, 0], [.13 * sz, -L * .2], [.1 * sz, -L * .9], [0, -L * 1.08], [-.1 * sz, -L * .9], [-.13 * sz, -L * .2]], .02, m, 0);
    f.position.set(s * (.1 + t * 1.15) * sz, (.6 + Math.sin(t * Math.PI) * .12 - ri * .07) * sz, ri * .02); f.rotation.z = s * (.1 + t * .9); g.add(f); } });
  g.add(d3Tube([[0, .5 * sz, 0], [s * .6 * sz, .62 * sz, 0], [s * 1.25 * sz, .52 * sz, 0]], .06 * sz, d3Mat(cols[0], {r:.6}), t => 1 - t * .5)); return g; }
/* ปีกค้างคาว มังกร: มีกระดูกนิ้วและพังผืดบาง */
function d3BoneWing(s, sz, memC, boneC){ const g = new THREE.Group(), mem = d3Mat(memC, {ds:true, r:.55, op:.92}), bone = d3Mat(boneC, {r:.5});
  const P = [[0, 0], [s * .5 * sz, .7 * sz], [s * 1.5 * sz, 1.0 * sz], [s * 1.35 * sz, .5 * sz], [s * 1.15 * sz, .6 * sz], [s * .95 * sz, .15 * sz], [s * .7 * sz, .3 * sz], [s * .4 * sz, -.1 * sz]]; g.add(d3Shape(P, .015, mem, 0));
  const tip = [s * .5 * sz, .7 * sz]; g.add(d3Tube([[0, 0, .02], [tip[0], tip[1], .02]], .05 * sz, bone)); [P[2], P[4], P[6]].forEach(q => g.add(d3Tube([[tip[0], tip[1], .02], [q[0], q[1], .02]], .025 * sz, bone, t => 1 - t * .6))); g.add(d3K(.05 * sz, .18 * sz, d3Mat(0xFFF0D8), tip[0], tip[1] + .08 * sz, .02)); return g; }
function d3Beast(c){ const A = c.art, k = A.m, P = D3SPEC[k] || {}, g = new THREE.Group(), R = {}, main = d3Mat(A.a, {r:P.rough || .7}), sec = d3Mat(A.b, {r:.75}), light = d3Mat(k === 'panda' ? 0xFFFFFF : 0xFFF6EE, {r:.8}), ec = A.e || (P.face === 'glow' ? '#FF3B4A' : '#4A2A10');
  if (P.horse) return d3Horse(c);
  const bodyY = P.legs === 4 ? .62 : .72, bs = P.chunk ? 1.15 : 1;
  const body = d3S(.55 * bs, k === 'panda' ? d3Mat(0x2A2A33, {r:.8}) : main, 0, bodyY, 0, P.egg ? 1 : .95, P.egg ? 1.25 : 1.05, P.legs === 4 ? 1.25 : .9); g.add(body); R.body = body;
  if (P.belly || P.egg) g.add(d3S(.42 * bs, light, 0, bodyY - .02, .22, .9, 1.05, .7));
  if (P.robe) { const rb = d3Lathe([[0, 0], [.55, 0], [.45, .6], [0, .7]], d3Mat(P.robe, {r:.7})); rb.position.y = .1; g.add(rb); }
  if (P.armor) { g.add(d3S(.45, d3Mat(0xFFD23F, {m:.9, r:.25}), 0, bodyY + .05, .15, 1, .9, .6)); }
  const legM = k === 'panda' ? d3Mat(0x2A2A33, {r:.8}) : main;
  if (P.legs === 4) { R.legs = [[-.25, .35], [.25, .35], [-.25, -.35], [.25, -.35]].map(([x, z]) => { const l = d3Cap(.1, .4, legM, x, .3, z); g.add(l); const pw = d3Paw(sec, .13); pw.position.set(x, .08, z + .03); g.add(pw); return l; }); }
  if (P.legs === 2) { R.legs = [-1, 1].map(s => { const l = d3Cap(.13 * bs, .2, legM, s * .22, .2, .05); g.add(l); if (P.beak) { const ft = new THREE.Group(); [-.5, 0, .5].forEach(a => { const t = d3Cap(.035, .16, d3Mat(0xFFA43D), Math.sin(a) * .1, .03, Math.cos(a) * .1); t.rotation.set(Math.PI / 2 - .2, 0, -a); ft.add(t); const cl = d3K(.025, .07, d3Mat(0x2A1A10), Math.sin(a) * .2, .03, Math.cos(a) * .2); cl.rotation.x = Math.PI / 2; ft.add(cl); }); ft.position.set(s * .22, 0, .06); g.add(ft); } else { const pw = d3Paw(sec, .16 * bs); pw.position.set(s * .22, .08, .1); pw.scale.y = .7; g.add(pw); } return l; }); }
  if (!P.egg && P.legs && !P.noArms) { R.armL = d3G(d3Cap(.1 * bs, .3, legM, 0, -.18, 0), d3Paw(legM, .13 * bs).translateY(-.38).rotateX(.4)); R.armL.position.set(-.55 * bs, bodyY + .25, .1); R.armR = R.armL.clone(); R.armR.position.x = .55 * bs; g.add(R.armL, R.armR); }
  if (P.wings) [-1, 1].forEach(s => { const wsc = P.fan ? 1.35 : 1, pts0 = P.wings === 'bat' ? [[0, 0], [s * .5, .5], [s * 1.2, .55], [s * 1.05, .2], [s * .85, .3], [s * .7, 0], [s * .5, .15], [s * .3, -.15]] : P.wings === 'owl' ? [[0, 0], [s * .3, .2], [s * .42, -.3], [s * .2, -.5]] : [[0, 0], [s * .6, .5], [s * 1.3, .6], [s * 1.2, .3], [s * 1.0, .2], [s * .9, -.05], [s * .5, -.1]], pts = pts0.map(([a, b]) => [a * wsc, b * wsc]);
    const w = P.wings === 'bat' ? d3BoneWing(s, .85, 0x3A2A6A, 0x2A1A4A) : P.wings === 'owl' ? d3Shape(pts, .05, sec, 1) : d3FeatherWing(s, wsc, P.armor ? [0xFFB300, A.a, A.b] : [A.b, A.a, 0xFFF6E8]); w.position.set(s * .35, bodyY + (P.wings === 'bird' ? -.15 : .25), -.15); if (P.wings === 'bird') w.rotation.z = s * .38; g.add(w); (R.wings = R.wings || []).push(w); w.userData.s = s; });
  const hy = P.egg ? bodyY + .5 : bodyY + .78, hz = P.legs === 4 ? .55 : .05, hr = P.egg ? 0 : .42;
  const head = new THREE.Group(); head.position.set(0, hy, hz); g.add(head); R.head = head;
  if (hr) { head.add(d3S(hr, k === 'panda' ? light : main, 0, 0, 0)); head.add(d3Face(hr, P.face === 'glow' ? 'glow' : P.face === 'fierce' ? 'fierce' : 'big', ec)); R.face = head.children[1]; }
  else { const f = d3Face(.5 * bs, P.face === 'glow' ? 'glow' : 'big', ec, 0, -.5, 0); f.scale.set(1, 1.25, 1); f.position.set(0, -.5 + .05, 0); head.add(f); R.face = f; }
  if (P.panda) [-1, 1].forEach(s => { const p = d3S(.11, d3Mat(0x2A2A33), s * .15, .03, .36, 1, 1.3, .5); p.rotation.z = s * .4; head.add(p); });
  if (P.snout) { const sn = d3S(.14 + P.snout * .25, k === 'panda' || k === 'bear' ? light : k === 'lion' ? d3Mat(0xFFF2D0) : main, 0, -.2, hr * .8 + P.snout * .2, 1, .7, 1 + P.snout * 1.3); head.add(sn); head.add(d3S(.055, d3Mat(0x1A0A06, {r:.3}), 0, -.13, hr * .8 + P.snout * .2 + .13 + P.snout * .3)); }
  if (P.beak) { const bk = d3K(P.beak === 2 ? .13 : .1, P.beak === 2 ? .38 : .26, d3Mat(0xFFA43D, {r:.4}), 0, hr ? -.05 : -.3, (hr || .45) + .08); bk.rotation.x = Math.PI / 2; head.add(bk); }
  const earM = k === 'panda' ? d3Mat(0x2A2A33) : main, ey = hr ? hr * .8 : 0;
  if (P.ear === 'cone') [-1, 1].forEach(s => { const e = d3K(.13, .32, earM, s * .26, ey + .12, 0); e.rotation.z = -s * .3; head.add(e); });
  if (P.ear === 'round') [-1, 1].forEach(s => head.add(d3S(.13, earM, s * .3, ey, -.02, 1, 1, .6)));
  if (P.ear === 'long') [-1, 1].forEach(s => { const e = d3Cap(.09, .5, main, s * .15, ey + .38, 0); e.scale.z = .6; e.rotation.z = -s * .15; head.add(e); (R.ears = R.ears || []).push(e); });
  if (P.ear === 'tuft') [-1, 1].forEach(s => { const e = d3K(.08, .22, sec, s * .3, .45, 0); e.rotation.z = -s * .5; head.add(e); });
  if (P.mane) { for (let i = 0; i < 18; i++) { const a = i / 18 * 6.283, m = d3K(.13, .38, d3Mat(A.b, {r:.8}), Math.cos(a) * .42, Math.sin(a) * .42, -.1); m.rotation.z = a - Math.PI / 2; head.add(m); } }
  if (P.band) { const b = d3M(new THREE.TorusGeometry(hr * 1.01, .045, 8, 40), d3Mat(P.band), 0, .1, 0); b.rotation.x = Math.PI / 2 - .25; head.add(b); }
  if (P.crown) { const ck = d3K(.18, .6, d3Mat(0xFFD23F, {m:.9, r:.25}), 0, hr + .3, 0); head.add(ck); }
  if (P.fan) for (let i = 0; i < 7; i++) { const a = (i - 3) * .28, f = d3Shape([[0, 0], [-.1, -.7], [0, -.85], [.1, -.7]], .03, sec, 1); f.position.set(0, bodyY - .1, -.45); f.rotation.set(-1.1, 0, a); g.add(f); }
  if (P.tail === 'bush') { const t = d3Tube([[0, .5, -.6], [0, .7, -.95], [0, 1.15, -1.05]], .16, main, t => .5 + Math.sin(t * Math.PI) * .9); g.add(t); R.tail = t; }
  if (P.tail === 'thin') { const t = d3Tube([[0, .45, -.45], [0, .55, -.8], [0, .9, -.9], [0, 1.0, -.75]], .05, main); g.add(t); R.tail = t; }
  if (P.tail === 'nine') { R.tails = []; for (let i = 0; i < 9; i++) { const a = -1.3 + i * .325, t = d3Tube([[0, .5, -.3], [Math.sin(a) * .5, .9, -.6], [Math.sin(a) * 1.0, 1.4 + Math.cos(a) * .2, -.7]], .1, d3Mat(A.a, {r:.8}), t => .6 + Math.sin(t * Math.PI) * .7); g.add(t); g.add(d3S(.09, d3Mat(0xFFE36E, {em:0xFF8A3D, ei:.9}), Math.sin(a) * 1.0, 1.42 + Math.cos(a) * .2, -.7)); R.tails.push(t); } }
  if (P.float) g.position.y = .3;
  return {g, R, kind:k}; }
function d3Horse(c){ const A = c.art, g = new THREE.Group(), R = {}, wh = d3Mat(0xFFFFFF, {r:.5}), gold = d3Mat(0xFFD23F, {m:.9, r:.2}), RB = [0xFF8FB8, 0xFFB58A, 0xFFE36E, 0x8FE0B0, 0x9ED8FF, 0xC9A2FF];
  const body = d3S(.55, wh, 0, .95, 0, .9, .8, 1.5); g.add(body); R.body = body;
  R.legs = [[-.25, .5], [.25, .5], [-.25, -.5], [.25, -.5]].map(([x, z]) => { const l = d3Cap(.09, .55, wh, x, .4, z); g.add(l); g.add(d3C(.11, .12, .1, gold, x, .05, z)); return l; });
  const neck = d3Cap(.22, .5, wh, 0, 1.4, .6); neck.rotation.x = .5; g.add(neck);
  const head = new THREE.Group(); head.position.set(0, 1.85, .85); g.add(head); R.head = head;
  head.add(d3S(.32, wh, 0, 0, 0, .9, 1, 1.2)); head.add(d3S(.2, wh, 0, -.12, .32, 1, .8, 1)); const f = d3Face(.32, 'big', '#7E5BC9'); f.scale.set(.9, 1, 1.2); head.add(f); R.face = f;
  const horn = d3K(.08, .55, d3Mat(0xFFE36E, {m:.9, r:.15, em:0xFFC93C, ei:.5}), 0, .42, .15); horn.rotation.x = .35; head.add(horn);
  [-1, 1].forEach(s => { const e = d3K(.07, .2, wh, s * .16, .3, -.05); head.add(e); });
  R.mane = []; RB.forEach((col, i) => { const m = d3Tube([[0, .25 - i * .08, -.12 - i * .02], [0, .0 - i * .1, -.4], [0, -.4 - i * .1, -.35 + i * .05]], .055, d3Mat(col, {r:.5})); head.add(m); R.mane.push(m); });
  const tail = new THREE.Group(); tail.position.set(0, 1.05, -.8); RB.forEach((col, i) => tail.add(d3Tube([[0, 0, 0], [(i - 2.5) * .05, -.2, -.3], [(i - 2.5) * .08, -.65, -.35]], .05, d3Mat(col)))); g.add(tail); R.tail = tail;
  return {g, R, kind:'unicorn'}; }
function d3Blob(c){ const A = c.art, k = A.m, g = new THREE.Group(), R = {};
  if (k === 'slime') { const b = d3Lathe([[0, 0], [.7, .02], [.78, .3], [.6, .75], [.3, 1.0], [0, 1.05]], d3Mat(A.a, {glass:true, op:.85})); g.add(b); R.body = b; g.add(d3S(.2, d3Mat(0xFFFFFF, {glass:true, op:.4}), -.25, .7, .35)); const f = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8), new THREE.MeshStandardMaterial({map:d3FaceT('big', 'idle', '#2A6A2A', 1), transparent:true, roughness:.3})); f.position.set(0, .5, .74); f.renderOrder = 3; f.userData.face = {st:'big', ec:'#2A6A2A', flat:1}; g.add(f); R.face = f; if (c.lv >= 6) d3Fit(g, 'crown', 1.02); }
  if (k === 'jelly') { const b = d3M(new THREE.SphereGeometry(.65, 32, 16, 0, Math.PI * 2, 0, Math.PI * .55), d3Mat(A.a, {glass:true, op:.75}), 0, 1.0, 0); g.add(b); R.body = b; const f = d3Face(.6, 'big', '#4A3A80', 0, 1.1, 0); g.add(f); R.face = f; R.tent = []; for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, t = d3Tube([[Math.cos(a) * .4, 1.0, Math.sin(a) * .4], [Math.cos(a) * .45, .6, Math.sin(a) * .45], [Math.cos(a) * .35, .2, Math.sin(a) * .35]], .05, d3Mat(A.b, {glass:true, op:.7}), t => 1 - t * .7); g.add(t); R.tent.push(t); } }
  if (k === 'ghost') { const b = d3Lathe([[0, .15], [.5, .1], [.55, .6], [.45, 1.1], [.2, 1.35], [0, 1.4]], d3Mat(0xF4F8FF, {op:.88, em:0xC8D8FF, ei:.35})); g.add(b); R.body = b; const f = d3Face(.5, 'big', '#2A2A4A', 0, .95, .02); g.add(f); R.face = f; g.position.y = .25; R.float = 1; }
  if (k === 'wisp') { R.fl = []; [[1, 0xFF6A1F, .85], [.78, 0xFFA43D, .9], [.52, 0xFFF3B0, 1]].forEach(([k2, col, op], i) => { const m = d3Lathe([[0, 0], [.45, .15], [.55, .45], [.4, .85], [.15, 1.25], [0, 1.5]].map(([a, b]) => [a * k2, b * k2]), d3Mat(col, {em:col, ei:1.1, op}), 0, .1 + i * .05, i * .12); g.add(m); R.fl.push(m); }); const f = d3Face(.38, 'big', '#3A1A00', 0, .55, .12); g.add(f); R.face = f; R.float = 1; }
  if (k === 'golem' || k === 'turtle') { const rock = d3Mat(A.a, {r:.95, flat:true}), dk = d3Mat(A.b, {r:.95, flat:true});
    if (k === 'golem') { const b = d3M(new THREE.DodecahedronGeometry(.6, 0), rock, 0, .95, 0); b.scale.set(1.1, 1, .8); g.add(b); R.body = b; const h = d3M(new THREE.DodecahedronGeometry(.35, 0), rock, 0, 1.75, .05); g.add(h); R.head = h; const f = d3Face(.33, 'glow', A.e || '#7EE8FF', 0, 1.75, .1); g.add(f); R.face = f;
      R.armL = d3G(d3M(new THREE.DodecahedronGeometry(.28, 0), dk, 0, -.3, 0), d3M(new THREE.DodecahedronGeometry(.3, 0), rock, 0, -.7, 0)); R.armL.position.set(-.85, 1.25, 0); R.armR = R.armL.clone(); R.armR.position.x = .85; g.add(R.armL, R.armR);
      [-1, 1].forEach(s => g.add(d3M(new THREE.DodecahedronGeometry(.25, 0), dk, s * .3, .22, 0))); g.add(d3M(new THREE.OctahedronGeometry(.15), d3Mat(0x7EE8FF, {em:0x3FA9F5, ei:1}), 0, 1.0, .5)); }
    else { const sh = d3M(new THREE.SphereGeometry(.85, 12, 8, 0, Math.PI * 2, 0, Math.PI * .5), d3Mat(0x8A7A5A, {r:.95, flat:true}), 0, .35, 0); sh.scale.set(1, .85, 1.1); g.add(sh); R.body = sh; for (let i = 0; i < 5; i++) g.add(d3K(.12, .4, d3Mat(0x7A8A9A, {flat:true}), (i - 2) * .15, 1.05 + (i % 2) * .1, 0)); g.add(d3M(new THREE.OctahedronGeometry(.1), d3Mat(0x7EE8FF, {em:0x7EE8FF, ei:.8}), .45, .85, .35));
      const head = new THREE.Group(); head.position.set(0, .45, .9); head.add(d3S(.32, d3Mat(A.a, {r:.7}))); const f = d3Face(.32, 'normal', '#0E3A28'); head.add(f); R.face = f; g.add(head); R.head = head; [[-.5, .5], [.5, .5], [-.5, -.5], [.5, -.5]].forEach(([x, z]) => g.add(d3C(.16, .18, .3, d3Mat(A.a), x, .15, z))); } }
  if (k === 'robot' || k === 'knight') { const mt = d3Mat(k === 'robot' ? A.a : 0x8A8AA8, {m:.95, r:.22}), dk = d3Mat(k === 'robot' ? A.b : 0x3A3A50, {m:.9, r:.3});
    const t = d3RBox(.9, .8, .6, .15, mt); t.position.y = .95; g.add(t); R.body = t; g.add(d3B(.5, .25, .25, dk, 0, .45, 0));
    [-1, 1].forEach(s => { g.add(d3B(.22, .45, .25, dk, s * .22, .2, 0)); });
    const head = new THREE.Group(); head.position.y = 1.62; head.add(d3RBox(.65, .5, .55, .12, mt)); const vz = d3B(.5, .14, .05, d3Mat(0x0A1A3A, {r:.1, m:.3}), 0, .02, .28); head.add(vz); [-1, 1].forEach(s => head.add(d3S(.05, d3Mat(A.e || 0xFF3B4A, {em:A.e || 0xFF3B4A, ei:1.5}), s * .12, .02, .31))); g.add(head); R.head = head;
    if (k === 'robot') { head.add(d3C(.015, .015, .3, dk, 0, .4, 0)); head.add(d3S(.05, d3Mat(0xE5484D, {em:0xE5484D}), 0, .56, 0)); g.add(d3S(.13, d3Mat(0x7EE8FF, {em:0x7EE8FF, ei:1.2, glass:true}), 0, 1.0, .32)); }
    else { head.add(d3K(.07, .35, d3Mat(0xE5484D), 0, .4, -.05)); const cp = new THREE.PlaneGeometry(.9, 1.1, 6, 8), cm = d3M(cp, d3Mat(0x5A1F6A, {ds:true}), 0, .8, -.35); g.add(cm); R.cape = cm; R.capeBase = cp.attributes.position.array.slice(); }
    R.armL = d3G(d3B(.22, .5, .22, mt, 0, -.25, 0), d3S(.14, dk, 0, -.55, 0)); R.armL.position.set(-.62, 1.15, 0); R.armR = d3G(d3B(.22, .5, .22, mt, 0, -.25, 0), d3S(.14, dk, 0, -.55, 0)); R.armR.position.set(.62, 1.15, 0); g.add(R.armL, R.armR);
    if (k === 'knight') { const sw = d3G(d3B(.08, 1, .02, d3Mat(0xE8F0FF, {m:1, r:.1}), 0, .5, 0), d3B(.32, .05, .08, d3Mat(0xFFD23F, {m:.9}), 0, 0, 0)); sw.position.set(0, -.6, .1); R.armR.add(sw); } }
  if (k === 'mage') { const rb = d3K(.7, 1.6, d3Mat(A.a, {r:.8}), 0, .8, 0, 32); g.add(rb); R.body = rb; const hd = d3S(.36, d3Mat(0x05020D, {r:.9}), 0, 1.35, .15); g.add(hd); const f = d3Face(.36, 'glow', '#C9A2FF', 0, 1.35, .17); g.add(f); R.face = f; const hood = d3M(new THREE.SphereGeometry(.46, 24, 16, 0, Math.PI * 2, 0, Math.PI * .6), d3Mat(A.a, {r:.8}), 0, 1.38, .05); hood.rotation.x = -.6; g.add(hood);
    const st = d3G(d3C(.03, .03, 1.8, d3Mat(0x5A3A1E), 0, 0, 0)); const orb = d3S(.14, d3Mat(0xC9A2FF, {glass:true, em:0x9A6AE8, ei:1}), 0, 1, 0); st.add(orb); st.position.set(.75, .9, .1); g.add(st); R.orb = orb; R.float = 1; }
  if (k === 'crab') { const sh = d3S(.6, d3Mat(A.a, {r:.4, m:.1}), 0, .55, 0, 1.3, .6, 1); g.add(sh); R.body = sh; const f = d3Face(.5, 'big', '#2A1010', 0, .65, .15); f.scale.set(1.2, .7, 1); g.add(f); R.face = f;
    [-1, 1].forEach(s => { const cl = d3G(d3Cap(.08, .3, d3Mat(A.b), 0, 0, 0), d3S(.2, d3Mat(A.a, {r:.4}), 0, .3, 0, 1, 1.2, .7)); cl.position.set(s * .8, .75, .2); cl.rotation.z = -s * .6; g.add(cl); (R.claws = R.claws || []).push(cl); }); for (let i = 0; i < 3; i++) [-1, 1].forEach(s => { const l = d3Cap(.04, .35, d3Mat(A.b), s * (.55 + i * .1), .25, -.2 + i * .2); l.rotation.z = s * .8; g.add(l); }); }
  if (k === 'mask') { const h = d3S(.6, d3Mat(A.a, {r:.35, m:.2}), 0, 1.2, 0, 1, 1.1, .8); g.add(h); R.body = h; const f = d3Face(.6, 'glow', '#FFE36E', 0, 1.2, .02); f.scale.set(1, 1.1, .8); g.add(f); R.face = f; [-1, 1].forEach(s => { const hn = d3K(.12, .6, d3Mat(0xE8D8C0, {r:.4}), s * .45, 1.8, 0); hn.rotation.z = -s * .5; g.add(hn); }); const cp = d3K(.7, 1.1, d3Mat(A.b, {ds:true}), 0, .55, -.1); g.add(cp); R.float = 1; }
  if (!R.body) { const b = d3S(.6, d3Mat(A.a || 0xC9B2F5), 0, .7, 0); g.add(b); R.body = b; const f = d3Face(.6, 'big', '#2A1830', 0, .7, 0); g.add(f); R.face = f; }
  return {g, R, kind:k}; }
function d3Serpent(c, heads, wings){ const A = c.art, g = new THREE.Group(), R = {}, sc = d3Mat(A.a || 0xFF7EB8, {r:.35, m:.25}), bel = d3Mat(A.b || 0x9A1F55, {r:.5}), gold = d3Mat(0xFFD23F, {m:.9, r:.2});
  const coil = d3Tube([[-.6, .2, .2], [0, .18, .55], [.6, .2, .2], [.4, .22, -.4], [-.3, .25, -.4], [-.4, .3, .1]], .22, sc, t => .7 + t * .3); g.add(coil); R.body = coil; R.heads = [];
  const H = heads || 1; for (let i = 0; i < H; i++) { const x = H === 1 ? 0 : (i - 1) * .55, top = H === 1 ? 1.9 : 1.55 + (i === 1 ? .35 : 0);
    const neck = d3Tube([[-.3 + x * .3, .3, -.1], [x * .8, .9, .05], [x, top - .3, .2]], .16, sc, t => 1 - t * .3); g.add(neck);
    const hd = new THREE.Group(); hd.position.set(x, top, .3); hd.add(d3S(.3, sc, 0, 0, 0, .9, .8, 1.2)); hd.add(d3S(.2, bel, 0, -.12, .25, .9, .5, 1.1)); const f = d3Face(.3, 'fierce', A.e || '#FFE36E'); f.scale.set(.9, .8, 1.2); hd.add(f);
    [-1, 1].forEach(s => { const h = d3K(.06, .4, gold, s * .16, .28, -.1); h.rotation.x = -.6; h.rotation.z = -s * .3; hd.add(h); }); if (H === 3) { hd.add(d3K(.16, .35, gold, 0, .35, 0)); }
    g.add(hd); R.heads.push(hd); if (!R.face) R.face = f; }
  if (wings) [-1, 1].forEach(s => { const w = d3Shape([[0, 0], [s * .6, .6], [s * 1.4, .8], [s * 1.2, .3], [s * 1.0, .4], [s * .8, 0], [s * .5, .2]], .04, d3Mat(A.b || 0x9A1F55, {ds:true, r:.5}), 1); w.position.set(s * .2, 1.0, -.3); g.add(w); (R.wings = R.wings || []).push(w); });
  return {g, R, kind:'serpent'}; }
function d3Dragon(c){ const A = c.art, g = new THREE.Group(), R = {}, sc = d3Mat(A.a, {r:.35, m:.2}), bel = d3Mat(A.b, {r:.5}), horn = d3Mat(0xFFF0D8, {r:.4}), gold = d3Mat(0xFFD23F, {m:.9, r:.2});
  const body = d3S(.6, sc, 0, .85, 0, 1, .9, 1.25); g.add(body); R.body = body; g.add(d3S(.45, bel, 0, .78, .3, .85, .8, .9));
  R.legs = [[-.38, .4], [.38, .4], [-.4, -.4], [.4, -.4]].map(([x, z]) => { const l = d3Cap(.14, .35, sc, x, .32, z); g.add(l); [-1, 0, 1].forEach(t => g.add(d3K(.04, .12, horn, x + t * .07, .06, z + .18).rotateX(Math.PI / 2))); return l; });
  const neck = d3Tube([[0, 1.0, .45], [0, 1.45, .6], [0, 1.85, .55]], .24, sc, t => 1 - t * .25); g.add(neck);
  const head = new THREE.Group(); head.position.set(0, 2.0, .65); g.add(head); R.head = head;
  head.add(d3S(.34, sc, 0, 0, 0, 1, .9, 1)); head.add(d3S(.24, sc, 0, -.08, .32, .9, .65, 1.2)); const jaw = d3S(.2, bel, 0, -.2, .3, .85, .35, 1.1); head.add(jaw); R.jaw = jaw;
  [-1, 1].forEach(s => { head.add(d3S(.035, d3Mat(0x1A0A06), s * .08, -.02, .6)); const h = d3K(.07, .45, horn, s * .2, .32, -.15); h.rotation.x = -.7; h.rotation.z = -s * .3; head.add(h); [0, 1].forEach(i => { const t = d3K(.025, .08, d3Mat(0xFFFFFF), s * (.06 + i * .07), -.2, .5); t.rotation.x = Math.PI; head.add(t); }); });
  const f = d3Face(.34, 'fierce', A.e || '#FFE36E'); head.add(f); R.face = f;
  for (let i = 0; i < 6; i++) { const sp = d3K(.07, .22, bel, 0, 1.45 - i * .12 + (i < 2 ? .15 : 0), .1 - i * .22); sp.rotation.x = -.3; g.add(sp); }
  const tail = d3Tube([[0, .8, -.6], [0, .5, -1.1], [.3, .3, -1.5], [.6, .35, -1.6]], .2, sc, t => 1 - t * .85); g.add(tail); R.tail = tail; g.add(d3K(.12, .25, bel, .68, .36, -1.62).rotateZ(-Math.PI / 2));
  [-1, 1].forEach(s => { const w = d3BoneWing(s, 1, A.b, A.a); w.position.set(s * .25, 1.15, -.15); g.add(w); (R.wings = R.wings || []).push(w); });
  return {g, R, kind:'dragon'}; }
function d3Epic(c){ const e = c.art.epic;
  if (e === 'pdragon') { const r = d3Dragon({art:{a:0xFF7EB8, b:0xFFD6EA, e:'#FFE36E'}}); d3Fit(r.R.head, 'crown', .3); return r; }
  if (e === 'phoenix') { const r = d3Beast({art:{m:'eagle', a:0xFF9A2F, b:0xE5301A, e:'#FFF3A0'}, lv:9}); const T = THREE, fire = c2 => d3Mat(c2, {em:c2, ei:.9, r:.4});
    r.g.traverse(o => { if (o.material && o.material.emissive && !o.userData.face) { o.material.emissive = new T.Color(0xFF5A10).convertSRGBToLinear(); o.material.emissiveIntensity = .45; } });
    r.R.tail = new T.Group(); [[-.35, 0xFFD23F], [0, 0xFF8A1F], [.35, 0xFFE36E], [-.18, 0xFF5A10], [.18, 0xFF5A10]].forEach(([dx, col], i) => { r.R.tail.add(d3Tube([[0, .55, -.35], [dx * .8, .35, -.9], [dx * 1.6, .1 - (i % 2) * .1, -1.5], [dx * 2, .25, -1.9]], .07, fire(col), t => 1 - t * .5)); r.R.tail.add(d3S(.13, fire(0xFFF3B0), dx * 2, .25, -1.9)); });
    r.g.add(r.R.tail); for (let i = 0; i < 5; i++) { const cr = d3K(.05, .35, fire(i % 2 ? 0xFFD23F : 0xFF6A1F), (i - 2) * .08, 1.75 + Math.abs(i - 2) * -.05, -.05); cr.rotation.x = -.5; cr.rotation.z = (i - 2) * -.2; r.g.add(cr); }
    if (r.R.wings) r.R.wings.forEach(w => { w.scale.set(1.4, 1.5, 1); w.material = fire(0xFF7A1F); }); return r; }
  if (e === 'phoenix_old') { const r = d3Beast({art:{m:'eagle', a:0xFF8A1F, b:0xC9301A, e:'#FFF3A0'}, lv:9}); r.g.traverse(o => { if (o.material && o.material.emissive) { o.material.emissive = new THREE.Color(0xFF5A10).convertSRGBToLinear(); o.material.emissiveIntensity = .5; } }); return r; }
  if (e === 'emperor') { const r = d3Blob({art:{m:'knight', a:0xFFD23F, b:0x8A5A00, e:0xFFE36E}}); r.g.traverse(o => { if (o.material && o.material.color && o.material.metalness > .8) o.material.color = new THREE.Color(0xFFC93C).convertSRGBToLinear(); }); d3Fit(r.g, 'crown', 1.95); return r; }
  const r = d3Blob({art:{m:'knight', a:0x5A1A6A, b:0x1A0420, e:0xFF3B4A}}); [-1, 1].forEach(s => { const w = d3Shape([[0, 0], [s * .6, .6], [s * 1.5, .8], [s * 1.3, .3], [s * 1.1, .4], [s * .9, 0], [s * .5, .2]], .04, d3Mat(0x2A0A3A, {ds:true}), 1); w.position.set(s * .3, 1.3, -.3); r.g.add(w); (r.R.wings = r.R.wings || []).push(w); }); return r; }
/* สร้างตัวละครจากการ์ด แล้วปรับขนาดให้สูงเท่ากัน */
function d3Build(id){ const c = DC_CARDS[id]; if (!c) return null; const A = c.art || {}; let r;
  if (A.epic) r = d3Epic(c); else if (c.side === 't' || A.col != null) r = d3Train(c); else if (A.hero) r = d3Hero(c);
  else if (A.m === 'dragon') r = d3Dragon(c); else if (A.m === 'naga') r = d3Serpent(c, 3, 0);
  else if (D3SPEC[A.m]) r = d3Beast(c); else r = d3Blob(c);
  try { d3Surface(r, c); d3Glows(r); } catch(e){}
  const box = new THREE.Box3().setFromObject(r.g), h = box.max.y - box.min.y || 1, s = 1.9 / h; r.g.scale.setScalar(s); r.gs = s; r.g.position.y = -box.min.y * s; r.base = r.g.position.y;
  const wrap = new THREE.Group(); wrap.add(r.g); r.wrap = wrap;
  if (!D3.cs) { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), g2 = x.createRadialGradient(32, 32, 0, 32, 32, 32); g2.addColorStop(0, 'rgba(0,0,0,.55)'); g2.addColorStop(.6, 'rgba(0,0,0,.2)'); g2.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g2; x.fillRect(0, 0, 64, 64); D3.cs = new THREE.CanvasTexture(cv); }
  const sw = Math.max(.6, Math.min(1.6, (box.max.x - box.min.x) * s * .45)), cs = new THREE.Mesh(new THREE.PlaneGeometry(sw * 2, sw * 1.6), new THREE.MeshBasicMaterial({map:D3.cs, transparent:true, depthWrite:false})); cs.rotation.x = -Math.PI / 2; cs.position.y = .015; cs.userData.face = 1; wrap.add(cs); r.cs = cs; r.t0 = Math.random() * 10; r.mood = 'idle'; return r; }
function d3SetMood(r, mood){ if (!r || !r.R.face) return; r.want = mood; d3ApplyFace(r, mood); }
function d3ApplyFace(r, mood){ if (r.mood === mood) return; r.mood = mood; const f = r.R.face, u = f.userData.face || {st:'big', ec:'#4A3A80'}; f.userData.face = u; f.material.map = d3FaceT(u.st, mood, u.ec, u.flat, u.ne); f.material.needsUpdate = true; const ey = f.userData.eyes; if (ey) { ey.visible = mood !== 'hurt'; ey.children.forEach(e => { e.children.forEach(ch => { if (ch.userData.brow) { const sd = ch.userData.brow; ch.rotation.z = mood === 'atk' ? sd * -.45 : mood === 'win' ? sd * .15 : 0; ch.position.y = mood === 'atk' ? -.012 : mood === 'win' ? .02 : 0; } else ch.scale.y = mood === 'blink' ? .08 : mood === 'win' ? .55 : 1; }); }); } }
/* ขยับร่างกายตามเวลา */
function d3Anim(r, t){ const R = r.R, k = t + r.t0, b = Math.sin(k * 2.4);
  const bl = (k * 1000) % 4200 < 130; if (R.face && (r.want || 'idle') === 'idle') d3ApplyFace(r, bl ? 'blink' : 'idle');
  r.g.rotation.z = Math.sin(k * .7) * .035; r.g.position.x = Math.sin(k * .7) * .03; if (r.cs) r.cs.scale.setScalar(1 - (r.g.position.y - r.base) * .4);
  r.g.position.y = r.base + (R.float ? .12 + Math.sin(k * 1.6) * .1 : 0);
  if (R.body) R.body.scale.y = (R.body.userData.sy || (R.body.userData.sy = R.body.scale.y)) * (1 + b * .02);
  if (R.head) R.head.rotation.z = Math.sin(k * .9) * .06;
  if (R.armL) R.armL.rotation.z = -.25 + Math.sin(k * 2) * .1; if (R.armR) R.armR.rotation.z = .25 - Math.sin(k * 2) * .1;
  if (R.wings) R.wings.forEach((w, i) => { w.rotation.y = (i ? -1 : 1) * (Math.sin(k * 7) * .5 + .2); });
  if (R.tail) R.tail.rotation.y = Math.sin(k * 2.2) * .3; if (R.tails) R.tails.forEach((tl, i) => tl.rotation.z = Math.sin(k * 2 + i * .4) * .06);
  if (R.wheels) R.wheels.forEach(w => w.rotation.x = k * 3);
  if (R.ears) R.ears.forEach((e, i) => e.rotation.x = Math.sin(k * 1.4 + i) * .1);
  if (R.heads) R.heads.forEach((h, i) => { h.rotation.y = Math.sin(k * 1.1 + i * 1.4) * .25; h.position.x += Math.sin(k * 1.2 + i) * .002; });
  if (R.tent) R.tent.forEach((tn, i) => tn.rotation.z = Math.sin(k * 2 + i) * .08);
  if (R.fl) R.fl.forEach((f, i) => { f.scale.set(1 + Math.sin(k * 9 + i) * .06, 1 + Math.sin(k * 7 + i * 2) * .1, 1); });
  if (R.orb) R.orb.material.emissiveIntensity = .7 + Math.sin(k * 4) * .4;
  if (R.cape) { const p = R.cape.geometry.attributes.position, b0 = R.capeBase; for (let i = 0; i < p.count; i++) { const y = b0[i * 3 + 1]; p.setZ(i, b0[i * 3 + 2] - Math.sin(k * 3 + y * 3 + b0[i * 3] * 2) * .06 * (.5 - y)); } p.needsUpdate = true; }
  if (R.mane) R.mane.forEach((m, i) => m.rotation.x = Math.sin(k * 3 + i * .5) * .12);
  if (!r.gl) { r.gl = []; r.g.traverse(o => { if (o.userData.glow) r.gl.push(o); }); } r.gl.forEach((o, i) => o.material.opacity = .45 + Math.sin(k * 3 + i) * .15);
  /* ท่าทางตามสถานการณ์: เดิน ก้าวบุก โดนตี ดีใจ */
  const wp = r.wrap.position, lp = r.lp || (r.lp = wp.clone()), sp = Math.min(1, wp.distanceTo(lp) * 40); r.lp = wp.clone(); r.walk = (r.walk || 0) * .85 + sp * .15; const w = r.walk, ph = k * 14;
  if (R.legs) R.legs.forEach((l, i) => { l.rotation.x = Math.sin(ph + i * Math.PI) * .7 * w; }); if (w > .05) r.g.position.y += Math.abs(Math.sin(ph)) * .08 * w;
  const md = r.want || 'idle', S0 = r.st || (r.st = {lean:0, arm:0, sq:0}), tl = md === 'atk' ? 1 : 0, th = md === 'hurt' ? 1 : 0, tw = md === 'win' ? 1 : 0;
  S0.lean += (tl * .35 - th * .3 - S0.lean) * .15; S0.arm += ((tl ? 1.6 : tw ? 2.6 : 0) - S0.arm) * .18; S0.sq += (th - S0.sq) * .2;
  r.g.rotation.x = S0.lean; if (R.armR) R.armR.rotation.x = -S0.arm * (tw ? 1 : .8) + Math.sin(ph) * .5 * w; if (R.armL) R.armL.rotation.x = -(tw ? S0.arm : S0.arm * .3) - Math.sin(ph) * .5 * w;
  if (tw) r.g.position.y += Math.abs(Math.sin(k * 7)) * .25; if (S0.sq > .02) { const gs = r.gs || 1; r.g.scale.set(gs * (1 + S0.sq * .12), gs * (1 - S0.sq * .15), gs * (1 + S0.sq * .12)); r.g.position.x += Math.sin(k * 40) * .03 * S0.sq; } else r.g.scale.setScalar(r.gs || 1);
  if (R.head && R.legs && R.legs.length === 2) R.head.rotation.x = -S0.lean * .6 + (th ? .25 : 0); }
/* ---------- เวที: ไฟ เงา กล้อง ---------- */
function d3Stage(canvas, w, h){ const T = THREE, rd = new T.WebGLRenderer({canvas, alpha:true, antialias:true}); rd.setPixelRatio(Math.min(2, devicePixelRatio || 1)); rd.setSize(w, h, false); rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFSoftShadowMap; rd.outputEncoding = T.sRGBEncoding; rd.toneMapping = T.ACESFilmicToneMapping; rd.toneMappingExposure = .9;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(32, w / h, .1, 60);
  sc.add(new T.HemisphereLight(0xFFF4E8, 0x5A3A8A, .6));
  const key = new T.DirectionalLight(0xFFFFFF, 1.25); key.position.set(-3, 6, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.camera.left = -5; key.shadow.camera.right = 5; key.shadow.camera.top = 5; key.shadow.camera.bottom = -5; key.shadow.radius = 4; key.shadow.bias = -.0008; sc.add(key);
  const rim = new T.DirectionalLight(0xC9A2FF, 1.1); rim.position.set(3, 3, -5); sc.add(rim); const rim2 = new T.PointLight(0xFF8FB8, .6, 12); rim2.position.set(-3, 1, -3); sc.add(rim2);
  try { const es = new T.Scene(), cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const x = cv.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#FFFFFF'); gr.addColorStop(.35, '#FFE6F2'); gr.addColorStop(.55, '#8A7AC8'); gr.addColorStop(1, '#2A1A4A'); x.fillStyle = gr; x.fillRect(0, 0, 64, 256);
    const tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding; es.add(new T.Mesh(new T.SphereGeometry(10, 32, 16), new T.MeshBasicMaterial({map:tx, side:T.BackSide})));
    [[-4, 5, 4, 0xFFFFFF], [5, 2, -3, 0xFFB8DA], [0, 6, -6, 0xC9E4FF]].forEach(([a, b, c2, col]) => { const p = new T.Mesh(new T.PlaneGeometry(3, 3), new T.MeshBasicMaterial({color:col, side:T.DoubleSide})); p.position.set(a, b, c2); p.lookAt(0, 0, 0); es.add(p); });
    const pm = new T.PMREMGenerator(rd); sc.environment = pm.fromScene(es, .04).texture; pm.dispose(); } catch(e){}
  const gnd = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({opacity:.35})); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; sc.add(gnd);
  return {rd, sc, cam, key, rim, rim2}; }
function d3Plat(col){ const cv = document.createElement('canvas'); cv.width = cv.height = 256; const x = cv.getContext('2d'); x.translate(128, 128); x.strokeStyle = col; x.shadowColor = col; x.shadowBlur = 12; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 118, 0, 6.283); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(0, 0, 96, 0, 6.283); x.stroke();
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, b = a + 6.283 / 3; x.beginPath(); x.moveTo(Math.cos(a) * 96, Math.sin(a) * 96); x.lineTo(Math.cos(b) * 96, Math.sin(b) * 96); x.stroke(); }
  x.fillStyle = col; x.globalAlpha = .18; x.beginPath(); x.arc(0, 0, 118, 0, 6.283); x.fill(); const t = new THREE.CanvasTexture(cv);
  const m = new THREE.Mesh(new THREE.CircleGeometry(1.3, 48), new THREE.MeshBasicMaterial({map:t, transparent:true, depthWrite:false, blending:THREE.AdditiveBlending})); m.rotation.x = -Math.PI / 2; m.position.y = .01; return m; }
/* ---------- ฉากต่อสู้แบบ 3 มิติ: ใช้ตัวเรนเดอร์ตัวเดียวทั้งเกม ---------- */
const D3 = {S:null, cv:null, ok:null};
const dc3Want = () => !!dcGet('dutyDc3d', 1);
function dc3Ready(){ if (!dc3Want()) return false; if (D3.ok === false) return false; if (!window.THREE) { dc3Load().catch(() => { D3.ok = false; }); return false; }
  if (!D3.S) { try { D3.cv = document.createElement('canvas'); D3.cv.className = 'dc-bt3d'; D3.S = d3Stage(D3.cv, innerWidth, innerHeight); if (innerWidth < 600) D3.S.rd.setPixelRatio(Math.min(1.6, devicePixelRatio || 1)); D3.ok = true; } catch(e) { D3.ok = false; return false; } }
  return true; }
function d3Clear(){ const sc = D3.S.sc; [...sc.children].forEach(o => { if (o.userData.d3tmp) { sc.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map && !m.userData.face) m.material.map.dispose(); m.material.dispose(); } }); } }); }
function d3Ground(S, px, py){ const v = new THREE.Vector3((px / innerWidth) * 2 - 1, -(py / innerHeight) * 2 + 1, .5).unproject(S.cam), d = v.sub(S.cam.position).normalize(), t = -S.cam.position.y / d.y; return S.cam.position.clone().add(d.multiplyScalar(t)); }
function d3Place(S, r, box, frac){ const R = box.getBoundingClientRect(), p = d3Ground(S, R.left + R.width / 2, R.bottom - R.height * .06); r.wrap.position.copy(p); r.home = p.clone();
  const top = p.clone(); top.y = 1.9; top.project(S.cam); const bot = p.clone().project(S.cam), hpx = (top.y - bot.y) / 2 * innerHeight, want = R.height * (frac || .92); r.sc = want / Math.max(1, hpx); r.wrap.scale.setScalar(r.sc); r.kpx = 1.9 * r.sc / want; }
function d3Sync(r, el){ if (!el) return; const cs = getComputedStyle(el), m = new DOMMatrixReadOnly(cs.transform === 'none' ? undefined : cs.transform), k = r.kpx || .01;
  const sx = Math.hypot(m.a, m.b) || 1, ang = Math.atan2(m.b, m.a); r.wrap.position.set(r.home.x + m.e * k, Math.max(0, -m.f * k), r.home.z); r.wrap.scale.setScalar(r.sc * sx); r.wrap.rotation.z = -ang * .8;
  const op = +cs.opacity; r.wrap.visible = !r.dead && op > .25; const sv = el.querySelector('svg'); if (sv) { const mood = sv.classList.contains('md-hurt') ? 'hurt' : sv.classList.contains('md-win') ? 'win' : sv.classList.contains('md-atk') ? 'atk' : 'idle'; d3SetMood(r, mood); }
  const br = /brightness\(([\d.]+)\)/.exec(cs.filter); r.flash = br ? Math.max(0, +br[1] - 1) : 0; }
function d3BattleStart(b, A, T, o, fA, fT, boxA, boxT){ if (!dc3Ready()) return null; const S = D3.S; d3Clear();
  S.rd.setSize(innerWidth, innerHeight, false); S.cam.aspect = innerWidth / innerHeight; S.cam.fov = 34; S.cam.position.set(0, 3.1, 9); S.cam.lookAt(.3, .9, -1.2); S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  S.rim.color.set(DC_EL[A.el].c); S.rim2.color.set(T ? DC_EL[T.el].c : '#FF8FB8'); D3.rimC = new THREE.Color(DC_EL[A.el].l || DC_EL[A.el].c).convertSRGBToLinear();
  const add = o2 => { o2.userData.d3tmp = 1; S.sc.add(o2); return o2; };
  const rA = d3Build(o.id); if (!rA) return null; add(rA.wrap); d3Place(S, rA, boxA, .82);
  let rT = null; if (T) { rT = d3Build(o.tid); add(rT.wrap); d3Place(S, rT, boxT, .9); }
  const look = (r, p) => { r.g.rotation.y = Math.atan2(p.x - r.wrap.position.x, p.z - r.wrap.position.z) * .55; };
  if (rT) { const d = rT.wrap.position.clone().sub(rA.wrap.position); rA.g.rotation.y = Math.atan2(d.x, d.z) - .35; rT.g.rotation.y = Math.atan2(-d.x, -d.z) * .55; } else rA.g.rotation.y = Math.PI - .5;
  [[rA, A], [rT, T]].forEach(([r, c]) => { if (!r) return; const pl = add(d3Plat(DC_EL[c.el].c)); pl.position.set(r.home.x, .02, r.home.z); pl.scale.setScalar(r.sc * .9); r.plat = pl; });
  [[rA, A], [rT, T]].forEach(([r, c]) => { if (!r) return; const au = d3Aura(c); if (au) { au.userData.d3tmp = 1; au.position.copy(r.home); au.scale.setScalar(r.sc); S.sc.add(au); r.aura = au; } });
  const dust = d3Dust(S.sc, DC_EL[A.el].l || 0xFFFFFF, 60); let shake = 0, lastFl = 0, hitT = 0; const loserT = o.out === 'win' || o.out === 'tie', loserA = o.out === 'lose' || o.out === 'tie';
  b.insertBefore(D3.cv, b.querySelector('.dc-lbx')); b.classList.add('d3on'); if (fA) fA.classList.add('d3h'); if (fT && T) fT.classList.add('d3h');
  let run = 1; const t0 = performance.now();
  const loop = () => { if (!run || !b.isConnected) return; const t = (performance.now() - t0) / 1000;
    d3Sync(rA, fA); d3Anim(rA, t); if (rT) { d3Sync(rT, fT); d3Anim(rT, t); }
    [rA, rT].forEach(r => { if (r && r.plat) r.plat.rotation.z = t * .6; });
    S.key.intensity = 1.25 + ((rA.flash || 0) + (rT ? rT.flash || 0 : 0)) * 1.2;
    d3DustTick(dust, t); [rA, rT].forEach(r => { if (r && r.aura) { r.aura.position.set(r.wrap.position.x, 0, r.wrap.position.z); r.aura.visible = r.wrap.visible; d3AuraAnim(r.aura, t); } });
    const fl = Math.max(rT ? rT.flash || 0 : 0, rA.flash || 0); if (fl > .8 && lastFl <= .8 && t > .9) { shake = 1; if (!hitT) hitT = t; } lastFl = fl; shake *= .9;
    if (hitT) { const dk = t - hitT, dir = rT ? rT.wrap.position.clone().sub(rA.wrap.position).setY(0).normalize() : null;
      if (rT && !rT.dead && dk < .6) { const kb = Math.sin(Math.min(1, dk / .6) * Math.PI) * .9 * rT.sc; rT.wrap.position.addScaledVector(dir, kb); rT.g.rotation.x = -Math.sin(Math.min(1, dk / .6) * Math.PI) * .35; }
      if (rT && !rT.dead && loserT && dk > .3) d3Shatter(S.sc, rT, dir);
      if (!rA.dead && loserA && dk > .45) d3Shatter(S.sc, rA, dir ? dir.clone().negate() : null); }
    d3ShatterTick();
    const intro = Math.min(1, t / .55), e = 1 - Math.pow(1 - intro, 3);
    S.cam.position.set(Math.sin(t * .35) * .3 + (1 - e) * -1.6 + (Math.random() - .5) * shake * .25, 3.1 - (1 - e) * 1.3 + (Math.random() - .5) * shake * .2, 9 - (1 - e) * 3.2);
    S.cam.lookAt(.3 - (1 - e) * 1.2, .9, -1.2 + (1 - e) * 2);
    D3RIM.c.value = D3.rimC; D3RIM.k.value = .7; S.rd.render(S.sc, S.cam); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  return {stop(){ run = 0; }}; }
/* ดูตัวละคร 3 มิติแบบหมุนรอบตัว */
function d3Viewer(el, id, mood){ if (!dc3Ready()) return null; const S = D3.S; d3Clear(); const W = Math.round(el.clientWidth || 260), H = Math.round(W * 1.15);
  S.rd.setSize(W, H, false); D3.cv.className = 'dc-in3d'; D3.cv.style.cssText = `width:${W}px;height:${H}px`; el.innerHTML = ''; el.appendChild(D3.cv);
  S.cam.aspect = W / H; S.cam.fov = 30; S.cam.position.set(0, 2.2, 6.4); S.cam.lookAt(0, .95, 0); S.cam.updateProjectionMatrix(); S.cam.updateMatrixWorld(true);
  const c = DC_CARDS[id]; S.rim.color.set(DC_EL[c.el].c); S.rim2.color.set(DC_EL[c.el].l || '#fff');
  const r = d3Build(id); if (!r) return null; r.wrap.userData.d3tmp = 1; S.sc.add(r.wrap); r.home = new THREE.Vector3(); r.sc = 1; if (mood) d3SetMood(r, mood);
  const pl = d3Plat(DC_EL[c.el].c); pl.userData.d3tmp = 1; S.sc.add(pl);
  let run = 1, rot = -.6, drag = null; const t0 = performance.now();
  el.style.pointerEvents = 'auto'; el.onpointerdown = e => { drag = e.clientX; }; el.onpointermove = e => { if (drag != null) { rot += (e.clientX - drag) * .012; drag = e.clientX; } }; el.onpointerup = el.onpointercancel = () => { drag = null; };
  const loop = () => { if (!run || !el.isConnected) return; const t = (performance.now() - t0) / 1000; if (drag == null) rot += .008; r.wrap.rotation.y = rot; d3Anim(r, t); pl.rotation.z = t * .5; S.rd.render(S.sc, S.cam); requestAnimationFrame(loop); };
  requestAnimationFrame(loop); return {stop(){ run = 0; }}; }
/* ---------- สนาม 3 มิติ: ตัวละครทุกตัวบนกระดานเป็นโมเดล ---------- */
const DF = {S:null, cv:null, M:{}, run:0};
function d3FieldTick(){ const stg = gRoot && gRoot.querySelector('#dcStg'); if (!stg || !S || S.k !== 'dc') { DF.run = 0; return; }
  if (!dc3Want() || !window.THREE || D3.ok === false) { stg.classList.remove('f3on'); DF.run = 0; return; }
  if (!DF.S) { try { DF.cv = document.createElement('canvas'); DF.cv.className = 'dc-f3d'; DF.S = d3Stage(DF.cv, 300, 300); DF.S.rd.setPixelRatio(Math.min(innerWidth < 600 ? 1.6 : 2, devicePixelRatio || 1)); DF.S.key.shadow.mapSize.set(1024, 1024); DF.S.key.shadow.camera.left = -7; DF.S.key.shadow.camera.right = 7; DF.S.key.shadow.camera.top = 7; DF.S.key.shadow.camera.bottom = -7; DF.board = d3Board(DF.S, dcArenaK()); } catch(e) { D3.ok = false; return; } }
  const SS = DF.S; if (DF.cv.parentNode !== stg) { stg.insertBefore(DF.cv, stg.querySelector('#dcB')); }
  stg.classList.add('f3on'); const R0 = stg.getBoundingClientRect(); if (!R0.width) { requestAnimationFrame(d3FieldTick); return; }
  if (DF.w !== R0.width || DF.h !== R0.height) { DF.w = R0.width; DF.h = R0.height; SS.rd.setSize(R0.width, R0.height, false); SS.cam.aspect = R0.width / R0.height; SS.cam.fov = 30; SS.cam.position.set(0, 5.5, 11); SS.cam.lookAt(0, 0, 0); SS.cam.updateProjectionMatrix(); SS.cam.updateMatrixWorld(true); }
  if (!document.querySelector('.dc-bt')) {
    const seen = {}, t = performance.now() / 1000;
    stg.querySelectorAll('.dc-fig[data-u]').forEach(f => { const key = f.dataset.u + ':' + f.dataset.id; seen[key] = 1; let r = DF.M[key];
      if (!r) { r = d3Build(f.dataset.id); if (!r) return; r.wrap.userData.d3tmp = 1; SS.sc.add(r.wrap); const c = DC_CARDS[f.dataset.id]; r.plat = d3Plat(DC_EL[c.el].c); r.plat.userData.d3tmp = 1; SS.sc.add(r.plat); r.aura = d3Aura(c); if (r.aura) SS.sc.add(r.aura); r.born = performance.now(); r.fxCol = DC_EL[c.el].c; DF.M[key] = r; }
      const a = f.querySelector('.dc-fart'), rc = (a || f).getBoundingClientRect(), fr = f.getBoundingClientRect(); if (!rc.width) { r.wrap.visible = false; return; }
      const px = rc.left - R0.left + rc.width / 2, py = rc.bottom - R0.top - rc.height * .04, v = new THREE.Vector3(px / R0.width * 2 - 1, -py / R0.height * 2 + 1, .5).unproject(SS.cam), d = v.sub(SS.cam.position).normalize(), gp = SS.cam.position.clone().add(d.multiplyScalar(-SS.cam.position.y / d.y));
      const base = new THREE.Vector3(fr.left - R0.left + fr.width / 2, 0, 0); r.wrap.position.copy(gp); r.wrap.visible = +getComputedStyle(a || f).opacity > .2;
      const top = gp.clone(); top.y = 1.9; top.project(SS.cam); const bot = gp.clone().project(SS.cam), hpx = Math.max(1, (top.y - bot.y) / 2 * R0.height); const sc = rc.height * (f.classList.contains('mine') ? .8 : .85) / hpx; r.wrap.scale.setScalar(sc);
      const mine = f.classList.contains('mine'), def = f.classList.contains('def'); const toward = Math.atan2(-gp.x * .15, mine ? -1 : 1); r.g.rotation.y = def ? (mine ? Math.PI - 1.2 : -1.2) : toward;
      if (r.spin0) { const k = Math.min(1, (performance.now() - r.spin0) / 900), e2 = 1 - Math.pow(1 - k, 3); r.g.rotation.y += (1 - e2) * Math.PI * 2; r.wrap.scale.multiplyScalar(.3 + .7 * e2 + Math.sin(k * Math.PI) * .15); if (k >= 1) r.spin0 = 0; }
      d3SetMood(r, f.classList.contains('ouch') ? 'hurt' : f.classList.contains('cheer') ? 'win' : f.classList.contains('lunge') ? 'atk' : 'idle');
      if (r.born && DF.ready) { d3SummonFx(SS.sc, gp, r.fxCol, sc); r.spin0 = performance.now(); r.born = 0; } else if (r.born) r.born = 0;
      if (r.aura) { r.aura.position.set(gp.x, 0, gp.z); r.aura.scale.setScalar(sc); r.aura.visible = r.wrap.visible; d3AuraAnim(r.aura, t); }
      d3Anim(r, t); r.plat.position.set(gp.x, .02, gp.z); r.plat.scale.setScalar(sc * .8); r.plat.rotation.z = t * .5; r.plat.visible = r.wrap.visible; });
    Object.keys(DF.M).forEach(k => { if (!seen[k]) { const r = DF.M[k]; if (r.wrap.visible && !r.dead) { try { d3Shatter(SS.sc, r, null); } catch(e){} } [r.wrap, r.plat, r.aura].filter(Boolean).forEach(o => { SS.sc.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map && !m.userData.face) m.material.map.dispose(); m.material.dispose(); } }); }); delete DF.M[k]; } });
    if (DF.board && DF.board.userData.board !== dcArenaK()) { SS.sc.remove(DF.board); DF.board.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) { if (m.material.map) m.material.map.dispose(); if (m.material.emissiveMap) m.material.emissiveMap.dispose(); m.material.dispose(); } }); DF.board = d3Board(SS, dcArenaK()); }
    DF.ready = 1; d3FxTick(SS.sc); d3ShatterTick(); if (!DF.dust || DF.dustK !== dcArenaK()) { if (DF.dust) SS.sc.remove(DF.dust); DF.dustK = dcArenaK(); const F = D3ARF[DF.dustK]; DF.dust = d3Dust(SS.sc, F[1], 70); DF.dust.userData.d3tmp = 0; SS.sc.fog = new THREE.Fog(F[0], 13, 26); }
    d3DustTick(DF.dust, t);
    if (DF.board) DF.board.children.forEach(o => { if (o.userData.spin) { o.rotation.y = t * 1.2; o.position.y = 2.6 + Math.sin(t * 2 + o.position.x) * .12; } if (o.userData.train) { o.position.x = ((t * 2.2) % 26) - 13; } });
    D3RIM.c.value = new THREE.Color(D3ARF[dcArenaK()][1]).convertSRGBToLinear(); D3RIM.k.value = .45; SS.rd.render(SS.sc, SS.cam); }
  requestAnimationFrame(d3FieldTick); }
function d3FieldStart(){ if (DF.run) return; if (!dc3Want()) return; dc3Load().then(() => { if (DF.run) return; DF.run = 1; requestAnimationFrame(d3FieldTick); }).catch(() => { D3.ok = false; }); }
/* ---------- ลานประลอง: เลือกได้หลายแบบ ---------- */
const DC_ARENAS = [{k:'magic', n:'วิหารเวทมนตร์'}, {k:'pink', n:'สถานีสายสีชมพู'}, {k:'lava', n:'ปล่องภูเขาไฟ'}, {k:'ice', n:'ทะเลสาบน้ำแข็ง'}, {k:'sakura', n:'สวนซากุระ'}];
const dcArenaK = () => { const k = dcGet('dutyDcArena', 'magic'); return DC_ARENAS.some(a => a.k === k) ? k : 'magic'; };
function d3BoardTex(k){ const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const x = cv.getContext('2d'); let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  const em = document.createElement('canvas'); em.width = em.height = 1024; const e = em.getContext('2d'); e.fillStyle = '#000'; e.fillRect(0, 0, 1024, 1024);
  const hexes = (R, fill, stroke, sw) => { const H = R * Math.sqrt(3); for (let row = -1; row < 1024 / H + 1; row++) for (let col = -1; col < 1024 / (R * 1.5) + 1; col++) { const cx = col * R * 1.5, cy = row * H + (col % 2 ? H / 2 : 0); x.beginPath(); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; x.lineTo(cx + Math.cos(a) * (R - 3), cy + Math.sin(a) * (R - 3)); } x.closePath(); x.fillStyle = fill(cx, cy); x.fill();
      const gg = x.createLinearGradient(cx - R, cy - R, cx + R, cy + R); gg.addColorStop(0, 'rgba(255,255,255,.12)'); gg.addColorStop(.6, 'rgba(255,255,255,0)'); gg.addColorStop(1, 'rgba(0,0,0,.25)'); x.fillStyle = gg; x.fill(); x.strokeStyle = stroke; x.lineWidth = sw; x.stroke(); } };
  const circle = (col, glow) => { x.save(); x.translate(512, 512); x.strokeStyle = col; x.shadowColor = glow; x.shadowBlur = 18; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 300, 0, 6.283); x.stroke(); x.lineWidth = 2.5; x.beginPath(); x.arc(0, 0, 250, 0, 6.283); x.stroke(); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283 - Math.PI / 2, b = a + 6.283 * 2 / 5; x.beginPath(); x.moveTo(Math.cos(a) * 250, Math.sin(a) * 250); x.lineTo(Math.cos(b) * 250, Math.sin(b) * 250); x.stroke(); } x.restore(); e.save(); e.translate(512, 512); e.strokeStyle = '#fff'; e.lineWidth = 4; e.beginPath(); e.arc(0, 0, 300, 0, 6.283); e.stroke(); e.restore(); };
  if (k === 'magic') { hexes(46, (cx, cy) => `hsl(${cy < 512 ? 268 : 320},${30 + rnd() * 12}%,${(30 + rnd() * 18) * .55}%)`, 'rgba(10,4,24,.85)', 6); circle('rgba(255,190,240,.85)', '#FF8FD8'); x.fillStyle = 'rgba(255,200,240,.7)'; x.fillRect(0, 510, 1024, 3); }
  if (k === 'pink') { for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) { const l = 50 + rnd() * 8; x.fillStyle = `hsl(250,8%,${l}%)`; x.fillRect(c * 64 + 2, r * 64 + 2, 60, 60); for (let i = 0; i < 30; i++) { x.fillStyle = `rgba(${rnd() < .5 ? '60,60,70' : '255,255,255'},${.15 + rnd() * .2})`; x.fillRect(c * 64 + rnd() * 60, r * 64 + rnd() * 60, 2, 2); } }
    x.fillStyle = '#5A5866'; for (let i = 0; i <= 16; i++) { x.fillRect(i * 64 - 1, 0, 3, 1024); x.fillRect(0, i * 64 - 1, 1024, 3); }
    [470, 530].forEach(y => { x.fillStyle = '#FFD23F'; x.fillRect(0, y - 18, 1024, 36); x.fillStyle = '#E0B020'; for (let i = 0; i < 64; i++) for (let j = 0; j < 2; j++) { x.beginPath(); x.arc(i * 16 + 8, y - 8 + j * 16, 4, 0, 6.283); x.fill(); } });
    x.fillStyle = '#E5509A'; x.fillRect(0, 497, 1024, 10); e.fillStyle = '#FF8FC8'; e.fillRect(0, 497, 1024, 10); x.fillStyle = 'rgba(229,80,154,.9)'; x.font = 'bold 90px sans-serif'; x.textAlign = 'center'; x.fillText('PK', 512, 300); x.save(); x.translate(512, 760); x.rotate(Math.PI); x.fillText('PK', 0, 30); x.restore(); }
  if (k === 'lava') { hexes(52, () => `hsl(12,${10 + rnd() * 10}%,${10 + rnd() * 8}%)`, '#000', 7); e.strokeStyle = '#FF7A1F'; e.lineWidth = 5; x.strokeStyle = '#FF6A1F'; x.shadowColor = '#FF8A1F'; x.shadowBlur = 14; x.lineWidth = 4;
    for (let i = 0; i < 26; i++) { let px = rnd() * 1024, py = rnd() * 1024; x.beginPath(); e.beginPath(); x.moveTo(px, py); e.moveTo(px, py); for (let j = 0; j < 6; j++) { px += (rnd() - .5) * 120; py += (rnd() - .5) * 120; x.lineTo(px, py); e.lineTo(px, py); } x.stroke(); e.stroke(); } x.shadowBlur = 0; circle('rgba(255,160,60,.9)', '#FF6A1F'); }
  if (k === 'ice') { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const g = x.createLinearGradient(c * 128, r * 128, c * 128 + 128, r * 128 + 128); g.addColorStop(0, '#9FD4F0'); g.addColorStop(1, `hsl(205,55%,${38 + rnd() * 14}%)`); x.fillStyle = g; x.fillRect(c * 128, r * 128, 128, 128); }
    x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2; for (let i = 0; i < 40; i++) { let px = rnd() * 1024, py = rnd() * 1024; x.beginPath(); x.moveTo(px, py); for (let j = 0; j < 4; j++) { px += (rnd() - .5) * 90; py += (rnd() - .5) * 90; x.lineTo(px, py); } x.stroke(); }
    x.strokeStyle = 'rgba(120,180,220,.6)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 128, 0); x.lineTo(i * 128, 1024); x.moveTo(0, i * 128); x.lineTo(1024, i * 128); x.stroke(); } circle('rgba(140,220,255,.9)', '#7EE8FF'); }
  if (k === 'sakura') { x.fillStyle = '#3F7A34'; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 14000; i++) { x.fillStyle = `hsl(${95 + rnd() * 30},${40 + rnd() * 25}%,${28 + rnd() * 22}%)`; x.fillRect(rnd() * 1024, rnd() * 1024, 2, 5); }
    x.fillStyle = 'rgba(210,200,180,.95)'; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, r0 = 300; x.beginPath(); x.ellipse(512 + Math.cos(a) * r0, 512 + Math.sin(a) * r0, 30, 22, a, 0, 6.283); x.fill(); }
    x.fillStyle = 'rgba(200,190,170,.95)'; x.fillRect(480, 0, 64, 1024); for (let i = 0; i < 400; i++) { x.fillStyle = `rgba(255,${170 + rnd() * 50},${200 + rnd() * 30},.9)`; x.beginPath(); x.ellipse(rnd() * 1024, rnd() * 1024, 5, 3, rnd() * 3, 0, 6.283); x.fill(); } }
  const T = THREE, tx = new T.CanvasTexture(cv); tx.encoding = T.sRGBEncoding; tx.anisotropy = 8; const et = new T.CanvasTexture(em); et.encoding = T.sRGBEncoding; return [tx, et]; }
function d3Board(SS, k){ const T = THREE, [tx, et] = d3BoardTex(k), grp = new T.Group(), L = c => new T.Color(c).convertSRGBToLinear();
  const P = {magic:{r:.82, m:0, em:0x553377, ei:.25, edge:0x1A0A30, hemi:[0xFFF4E8, 0x5A3A8A]}, pink:{r:.45, m:.05, em:0xFF8FC8, ei:.9, edge:0x8A8898, hemi:[0xFFFFFF, 0x8A7A9A]}, lava:{r:.9, m:0, em:0xFF6A1F, ei:2.2, edge:0x1A0804, hemi:[0xFFD8B0, 0x3A0A04]}, ice:{r:.28, m:.05, em:0x7EE8FF, ei:.8, edge:0x8AC8E8, hemi:[0xF0FAFF, 0x6A9AC8]}, sakura:{r:.9, m:0, em:0x000000, ei:0, edge:0x5A3A20, hemi:[0xFFF6F0, 0x6A8A4A]}}[k];
  const fl = new T.Mesh(new T.PlaneGeometry(16, 22), new T.MeshStandardMaterial({map:tx, roughness:P.r, metalness:P.m, emissiveMap:et, emissive:L(P.em), emissiveIntensity:P.ei, envMapIntensity:.3})); fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; fl.position.y = -.005;
  const edge = new T.Mesh(new T.BoxGeometry(16.3, .5, 22.3), new T.MeshStandardMaterial({color:L(P.edge), roughness:.8})); edge.position.y = -.26; grp.add(fl, edge);
  SS.sc.children.forEach(o => { if (o.isHemisphereLight) { o.color.set(P.hemi[0]); o.groundColor.set(P.hemi[1]); } });
  const corners = [[-5.2, -4.6], [5.2, -4.6], [-5.2, 3.4], [5.2, 3.4]], mat = (c, o) => d3Mat(c, o || {});
  const light = (col, x, y, z, it) => { const l = new T.PointLight(col, it || .9, 8, 2); l.position.set(x, y, z); grp.add(l); };
  if (k === 'magic') corners.forEach(([px, pz], i) => { const col = i < 2 ? 0xB98CFF : 0xFF8FC8; grp.add(d3C(.28, .36, 2.2, mat(0x3A2A5A, {r:.7}), px, 1.1, pz, 8)); const cr = d3M(new T.OctahedronGeometry(.34), mat(col, {em:col, ei:1.4, r:.1}), px, 2.6, pz); cr.userData.spin = 1; grp.add(cr); light(col, px, 2.6, pz); });
  if (k === 'pink') { corners.forEach(([px, pz]) => { grp.add(d3C(.35, .35, 3.4, mat(0xF2B8D2, {r:.4}), px, 1.7, pz, 24)); grp.add(d3C(.45, .45, .12, mat(0xE5509A, {r:.35, m:.3}), px, 3.4, pz)); light(0xFFE8F4, px, 3, pz, .7); });
    const beam = d3B(16, .55, .7, mat(0xC8C4D0, {r:.85}), 0, 3.6, -6); grp.add(beam); [-5, 0, 5].forEach(x => grp.add(d3C(.3, .35, 3.6, mat(0xC8C4D0, {r:.85}), x, 1.8, -6)));
    const tr = new T.Group(); tr.add(d3RBox(5, 1.2, 1.1, .35, mat(0xFFFFFF, {r:.3, m:.2})), d3B(5.02, .22, 1.12, mat(0xE5509A, {r:.3}), 0, -.15, 0)); for (let i = 0; i < 5; i++) tr.add(d3B(.6, .4, 1.14, mat(0x2A3A5A, {r:.1, m:.4}), -2 + i, .2, 0)); tr.position.set(-9, 4.5, -6); tr.userData.train = 1; grp.add(tr); }
  if (k === 'lava') { corners.forEach(([px, pz], i) => { const sp = d3K(.7, 2.6 + i * .3, mat(0x2A1410, {r:.95, flat:true}), px, 1.3, pz, 6); grp.add(sp); grp.add(d3S(.25, mat(0xFF7A1F, {em:0xFF5A10, ei:2}), px, 2.4 + i * .15, pz)); light(0xFF6A1F, px, 2.2, pz, 1.4); }); }
  if (k === 'ice') corners.forEach(([px, pz]) => { for (let j = 0; j < 4; j++) { const c = d3M(new T.OctahedronGeometry(.4 + j * .1), d3Mat(0xBFEFFF, {glass:true, op:.75, em:0x3FA9F5, ei:.4}), px + (j - 1.5) * .3, .6 + j * .25, pz + (j % 2) * .3); c.scale.y = 2.4; c.rotation.z = (j - 1.5) * .3; grp.add(c); } light(0x9EE8FF, px, 1.8, pz, 1); });
  if (k === 'sakura') corners.forEach(([px, pz]) => { grp.add(d3C(.18, .28, 2.2, mat(0x6A4028, {r:.9}), px, 1.1, pz, 10)); for (let j = 0; j < 7; j++) grp.add(d3S(.55 + (j % 3) * .15, mat(j % 2 ? 0xFFB8D2 : 0xFF9AC0, {r:.85}), px + Math.cos(j) * .6, 2.5 + Math.sin(j * 2) * .3, pz + Math.sin(j) * .6, 1, .8, 1, 12)); light(0xFFE0B0, px, 1.4, pz, .6); });
  grp.userData.board = k; SS.sc.add(grp); return grp; }
/* ---------- เอฟเฟกต์ 3 มิติเพิ่ม: ออร่าตามระดับ เสาแสงอัญเชิญ ฝุ่นแสงลอยในอากาศ ---------- */
let D3SP = null;
function d3SparkTex(){ if (D3SP) return D3SP; const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 2; x.beginPath(); x.moveTo(32, 4); x.lineTo(32, 60); x.moveTo(4, 32); x.lineTo(60, 32); x.stroke(); return D3SP = new THREE.CanvasTexture(cv); }
function d3Aura(c){ const T = THREE, r = c.r, g = new T.Group(); if (!['SR', 'UR', 'LR', 'FU'].includes(r)) return null; const col = r === 'LR' ? 0xFFE36E : r === 'FU' ? 0xC9A2FF : r === 'UR' ? 0xFFD23F : 0xFFF3B0;
  const n = r === 'SR' ? 10 : r === 'UR' ? 18 : 28, pos = new Float32Array(n * 3), cols = new Float32Array(n * 3), C = [0xFF8FB8, 0xFFE36E, 0x8FE0B0, 0x9ED8FF, 0xC9A2FF];
  for (let i = 0; i < n; i++) { const a = i / n * 6.283, rr = .9 + (i % 3) * .2; pos.set([Math.cos(a) * rr, .2 + (i * .37 % 1.8), Math.sin(a) * rr], i * 3); const cc = new T.Color(r === 'LR' ? C[i % 5] : col); cols.set([cc.r, cc.g, cc.b], i * 3); }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('color', new T.BufferAttribute(cols, 3));
  const pts = new T.Points(geo, new T.PointsMaterial({size:r === 'SR' ? .14 : .2, map:d3SparkTex(), vertexColors:true, transparent:true, depthWrite:false, blending:T.AdditiveBlending})); pts.userData.orbit = 1; g.add(pts);
  if (r !== 'SR') { const beam = new T.Mesh(new T.CylinderGeometry(.7, 1.0, 3.2, 32, 1, true), new T.MeshBasicMaterial({color:col, transparent:true, opacity:.12, side:T.DoubleSide, depthWrite:false, blending:T.AdditiveBlending})); beam.position.y = 1.6; beam.userData.beam = 1; g.add(beam);
    const ring = new T.Mesh(new T.TorusGeometry(1.05, .03, 8, 60), new T.MeshBasicMaterial({color:col, transparent:true, opacity:.8, blending:T.AdditiveBlending})); ring.rotation.x = Math.PI / 2; ring.position.y = .06; ring.userData.ring = 1; g.add(ring); }
  g.userData.face = 1; return g; }
function d3AuraAnim(a, t){ if (!a) return; a.children.forEach(o => { if (o.userData.orbit) { o.rotation.y = t * .8; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (.2 + ((i * .37 + t * .35) % 1.8))); p.needsUpdate = true; } if (o.userData.beam) o.material.opacity = .1 + Math.sin(t * 3) * .04; if (o.userData.ring) o.scale.setScalar(1 + Math.sin(t * 2.4) * .05); }); }
/* เสาแสงตอนอัญเชิญ */
function d3SummonFx(scene, pos, col, sc){ const T = THREE, g = new T.Group(); g.position.copy(pos); g.scale.setScalar(sc || 1); g.userData.d3tmp = 1; g.userData.born = performance.now();
  const beam = new T.Mesh(new T.CylinderGeometry(.5, .9, 7, 32, 1, true), new T.MeshBasicMaterial({color:col, transparent:true, opacity:.6, side:T.DoubleSide, depthWrite:false, blending:T.AdditiveBlending})); beam.position.y = 3.5; g.add(beam);
  const ring = new T.Mesh(new T.RingGeometry(.2, .35, 48), new T.MeshBasicMaterial({color:col, transparent:true, opacity:.9, side:T.DoubleSide, blending:T.AdditiveBlending, depthWrite:false})); ring.rotation.x = -Math.PI / 2; ring.position.y = .05; g.add(ring);
  scene.add(g); (D3.fx = D3.fx || []).push(g); return g; }
function d3FxTick(scene){ if (!D3.fx) return; const now = performance.now(); D3.fx = D3.fx.filter(g => { const k = (now - g.userData.born) / 900; if (k >= 1 || !g.parent) { if (g.parent) g.parent.remove(g); g.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); return false; }
  const [beam, ring] = g.children; beam.material.opacity = .6 * (1 - k); beam.scale.set(1 - k * .7, 1, 1 - k * .7); ring.scale.setScalar(1 + k * 9); ring.material.opacity = .9 * (1 - k); return true; }); }
/* ฝุ่นแสงลอยในอากาศ และหมอกให้ฉากมีระยะลึก */
function d3Dust(scene, col, n){ const T = THREE, pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) pos.set([(Math.random() - .5) * 14, Math.random() * 5, (Math.random() - .5) * 16], i * 3);
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); const p = new T.Points(geo, new T.PointsMaterial({size:.09, color:col, map:d3SparkTex(), transparent:true, opacity:.8, depthWrite:false, blending:T.AdditiveBlending})); p.userData.dust = 1; p.userData.d3tmp = 1; scene.add(p); return p; }
function d3DustTick(p, t){ if (!p) return; const a = p.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let y = a.getY(i) + .006; if (y > 5) y = 0; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(t + i) * .002); } a.needsUpdate = true; }
const D3ARF = {magic:[0x2A1850, 0xD8B0FF], pink:[0xE8E0F0, 0xFFC8E0], lava:[0x2A0804, 0xFFB070], ice:[0xCDE8F5, 0xFFFFFF], sakura:[0xD8EED0, 0xFFD0E4]};
/* แตกกระจายเป็นชิ้นตอนพ่ายแพ้: ทุกชิ้นส่วนหลุดออก มีแรงโน้มถ่วง เด้งพื้น แล้วจางหาย */
function d3Shatter(scene, r, dir){ const T = THREE, parts = []; r.wrap.updateMatrixWorld(true); const ms = []; r.g.traverse(m => { if (m.isMesh && !m.userData.face) ms.push(m); });
  ms.forEach(m => { scene.attach(m); m.material = m.material.clone(); m.material.transparent = true; const c = new T.Vector3(); m.getWorldPosition(c);
    parts.push({m, v:new T.Vector3((Math.random() - .5) * .14 + (dir ? dir.x * .06 : 0), .08 + Math.random() * .12, (Math.random() - .5) * .14 + (dir ? dir.z * .06 : 0)), w:new T.Vector3(Math.random() - .5, Math.random() - .5, Math.random() - .5).multiplyScalar(.25)}); });
  r.wrap.visible = false; r.dead = 1; (D3.sh = D3.sh || []).push({parts, t0:performance.now(), scene}); }
function d3ShatterTick(){ if (!D3.sh) return; const now = performance.now(); D3.sh = D3.sh.filter(s => { const k = (now - s.t0) / 1600;
  s.parts.forEach(p => { p.v.y -= .007; p.m.position.add(p.v); p.m.rotation.x += p.w.x; p.m.rotation.y += p.w.y; p.m.rotation.z += p.w.z; if (p.m.position.y < .05) { p.m.position.y = .05; p.v.y *= -.35; p.v.x *= .7; p.v.z *= .7; p.w.multiplyScalar(.7); } p.m.material.opacity = Math.max(0, 1 - Math.max(0, k - .45) / .55); });
  if (k >= 1) { s.parts.forEach(p => { s.scene.remove(p.m); p.m.geometry.dispose(); p.m.material.dispose(); }); return false; } return true; }); }
/* ---------- พื้นผิวเฉพาะแบบ: ขนเป็นเส้น เกล็ดนูน เกราะลายสลัก ---------- */
const D3TX = {};
function d3Nrm(kind){ if (D3TX[kind]) return D3TX[kind]; const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'), h = new Float32Array(N * N), H = (i, j) => h[((j + N) % N) * N + ((i + N) % N)];
  if (kind === 'scale') { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const r = 16, row = Math.floor(j / r), ox = row % 2 ? r : 0, cx = (Math.floor((i + ox) / (r * 2)) * r * 2 + r) - ox, cy = row * r; const d = Math.hypot(i - cx, (j - cy) * 1.3) / (r * 1.2); h[j * N + i] = Math.max(0, 1 - d * d); } }
  else if (kind === 'fur') { for (let i = 0; i < N * N; i++) h[i] = Math.random(); for (let k = 0; k < 6; k++) { const o = new Float32Array(h); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) h[j * N + i] = (o[j * N + i] + o[((j + 1) % N) * N + i] + o[((j + N - 1) % N) * N + i]) / 3; } }
  else { for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = i % 64, v = j % 64; h[j * N + i] = (u < 3 || v < 3 ? 0 : .6) + (((u - 32) ** 2 + (v - 32) ** 2) < 90 ? .4 : 0) + Math.random() * .05; } }
  const im = x.createImageData(N, N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const p = (j * N + i) * 4, dx = (H(i + 1, j) - H(i - 1, j)) * (kind === 'fur' ? 3 : 2), dy = (H(i, j + 1) - H(i, j - 1)) * (kind === 'fur' ? 3 : 2); im.data[p] = 128 - dx * 127; im.data[p + 1] = 128 - dy * 127; im.data[p + 2] = 255; im.data[p + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(kind === 'scale' ? 4 : kind === 'fur' ? 3 : 2, kind === 'scale' ? 4 : kind === 'fur' ? 3 : 2); return D3TX[kind] = t; }
function d3FurAlpha(){ if (D3TX.fa) return D3TX.fa; const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N; const x = cv.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, N, N);
  for (let i = 0; i < 5200; i++) { const v = 120 + Math.random() * 135; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(Math.random() * N, Math.random() * N, 1.4, 1.4); } const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5, 5); return D3TX.fa = t; }
function d3Shells(m, n){ const out = []; for (let i = 1; i <= n; i++) { const mat = new THREE.MeshStandardMaterial({color:m.material.color.clone().multiplyScalar(1 + i * .05), roughness:.95, alphaMap:d3FurAlpha(), transparent:true, alphaTest:.35 + i * .14, depthWrite:false});
  const sh = new THREE.Mesh(m.geometry, mat); sh.scale.setScalar(1 + i * .028); sh.userData.face = 1; sh.castShadow = false; sh.renderOrder = 1; m.add(sh); out.push(sh); } return out; }
const D3FUR = ['wolf', 'cat', 'bear', 'panda', 'fox', 'lion', 'bunny', 'owl', 'unicorn', 'penguin'];
function d3Surface(r, c){ const A = c.art || {}, k = A.m || (A.epic === 'pdragon' ? 'dragon' : ''), lite = innerWidth < 600;
  const kind = D3FUR.includes(k) ? 'fur' : ['dragon', 'naga'].includes(k) || A.epic === 'pdragon' ? 'scale' : ['knight', 'robot'].includes(k) || A.epic === 'emperor' || A.epic === 'demon' ? 'armor' : '';
  if (!kind) return; const nm = d3Nrm(kind === 'armor' ? 'armor' : kind);
  r.g.traverse(o => { if (!o.isMesh || o.userData.face || !o.material || !o.material.isMeshStandardMaterial) return; const big = o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere);
    if (kind === 'armor' && o.material.metalness < .7) return; o.material.normalMap = nm; o.material.normalScale = new THREE.Vector2(kind === 'fur' ? .9 : kind === 'scale' ? 1.1 : .7, kind === 'fur' ? .9 : kind === 'scale' ? 1.1 : .7);
    if (kind === 'scale') { o.material.roughness = .32; o.material.metalness = Math.max(o.material.metalness, .25); }
    if (kind === 'armor') o.material.roughness = .28;
    o.material.needsUpdate = true; if (kind === 'fur' && big.radius > .25 && !o.material.transparent) d3Shells(o, lite ? 2 : 3); }); }

/* แสงฟุ้งรอบส่วนที่เรืองแสง (ไฟหน้า คริสตัล ลูกแก้ว ตาเรือง) */
function d3Glows(r){ const add = []; r.g.traverse(o => { if (o.isMesh && o.material && o.material.emissive && o.material.emissiveIntensity >= .9 && o.material.emissive.getHex() !== 0) add.push(o); });
  add.slice(0, 12).forEach(o => { const bs = o.geometry.boundingSphere || (o.geometry.computeBoundingSphere(), o.geometry.boundingSphere); if (bs.radius > .3) return; const sp = new THREE.Sprite(new THREE.SpriteMaterial({map:d3SparkTex(), color:o.material.emissive.clone(), transparent:true, opacity:.55, depthWrite:false, blending:THREE.AdditiveBlending}));
    const sz = Math.max(.25, bs.radius * 4.5); sp.scale.set(sz, sz, 1); sp.userData.face = 1; sp.userData.glow = 1; o.add(sp); }); }
/* ===== เศรษฐี: การ์ดดวง 30 ใบ 4 หมวด ป้ายข่าว อันดับ และเล่นไม่จำกัดรอบ ===== */
const MS_FCAT = {atk:{n:'โจมตี', c:'#E5484D', d:'#8A1020'}, def:{n:'ป้องกัน', c:'#3E7CC9', d:'#163E7A'}, chaos:{n:'ป่วน', c:'#8A5CD8', d:'#3E1E80'}, eco:{n:'เศรษฐกิจ', c:'#2E9663', d:'#0E5A38'}};
const MS_FORT = [
  {n:'ระเบิดย้อนเวลา', c:'atk', a:'nuke', ic:'bomb', d:'ถล่มเมืองที่แพงที่สุดของคู่แข่ง ตึกทั้งหมดกลับเป็นที่ดินเปล่า (ประกันภัยกันได้)'},
  {n:'ฉกโฉนด', c:'atk', a:'heist', ic:'thief', d:'ขโมยเมืองที่ยังไม่มีตึกของคู่แข่งมาเป็นของเรา 1 เมือง (ประกันภัยกันได้)'},
  {n:'ปิดปรับปรุงสถานี', c:'atk', a:'down', ic:'cone', d:'สุ่มเมืองของคู่แข่ง 1 เมือง ลดตึกลง 1 ขั้น (ประกันภัยกันได้)'},
  {n:'แจ้งจับ', c:'atk', a:'jailR', ic:'police', d:'ส่งคู่แข่งที่รวยที่สุดไปติดด่าน ตม.'},
  {n:'เก็บค่าผ่านทาง', c:'atk', a:'toll', ic:'gate', d:'คู่แข่งทุกคนจ่ายให้เรา 8% ของเงินสดที่มี'},
  {n:'ปรับคนรวย', c:'atk', a:'fine', ic:'gavel', d:'คนที่รวยที่สุดจ่ายให้เรา ฿1,500 (ถ้าเราเองรวยสุด ไม่มีผล)'},
  {n:'แผ่นดินไหว', c:'atk', a:'hand', v:'quake', ic:'quake', d:'เก็บไว้ใช้ลดตึกในเมืองของเพื่อน 1 ขั้น'},
  {n:'ประกันภัย', c:'def', a:'hand', v:'shield', ic:'shield', d:'กันการ์ดโจมตีหรือแผ่นดินไหวได้ 1 ครั้ง ใช้เองอัตโนมัติ'},
  {n:'ประกันคู่', c:'def', a:'shield2', ic:'shield', d:'ได้การ์ดประกันภัย 2 ใบ'},
  {n:'คูปองลดค่าเช่า', c:'def', a:'hand', v:'half', ic:'coupon', d:'จ่ายค่าเช่าครึ่งเดียว ใช้เองอัตโนมัติ'},
  {n:'บัตรผ่านด่าน', c:'def', a:'free', ic:'pass', d:'ออกจากด่าน ตม. ได้ฟรี 1 ครั้ง'},
  {n:'ช่างใจดี', c:'def', a:'upfree', ic:'hammer', d:'สร้างตึกเพิ่ม 1 ขั้นฟรีในเมืองของเรา'},
  {n:'คืนภาษี', c:'def', a:'cash', v:1500, ic:'coins', d:'รับเงินคืน ฿1,500'},
  {n:'วาร์ปสลับตัว', c:'chaos', a:'swapPos', ic:'swap', d:'สลับตำแหน่งกับคู่แข่ง 1 คนแบบสุ่ม'},
  {n:'แลกโฉนด', c:'chaos', a:'swapCity', ic:'swapdeed', d:'สุ่มแลกเมือง 1 เมืองของเรากับของคู่แข่ง'},
  {n:'ดีดนิ้ว', c:'chaos', a:'snap', ic:'snap', d:'ทุกคน รวมถึงเรา เสียเงินสด 25%'},
  {n:'ทุกคนกลับบ้าน', c:'chaos', a:'allHome', ic:'home', d:'ผู้เล่นทุกคนกลับไปจุดเริ่มต้น'},
  {n:'แบ่งเท่าเท่ากัน', c:'chaos', a:'share', ic:'scale', d:'รวมเงินสดทุกคนแล้วแบ่งเท่ากัน'},
  {n:'หลงทาง', c:'chaos', a:'back', v:3, ic:'map', d:'ถอยหลัง 3 ช่อง'},
  {n:'บินด่วน', c:'chaos', a:'air', ic:'plane', d:'บินไปสนามบินที่ใกล้ที่สุด'},
  {n:'ทำพาสปอร์ตหาย', c:'chaos', a:'jail', ic:'passport', d:'ไปติดด่าน ตม.'},
  {n:'ถูกลอตเตอรี่', c:'eco', a:'cash', v:2000, ic:'ticket', d:'รับเงิน ฿2,000'},
  {n:'แจ็กพอต', c:'eco', a:'cash', v:4000, ic:'jackpot', d:'รับเงิน ฿4,000'},
  {n:'ดอกเบี้ยแตก', c:'eco', a:'interest', ic:'bank', d:'รับดอกเบี้ย 10% ของเงินสดที่มี'},
  {n:'ปันผลตึก', c:'eco', a:'dividend', ic:'building', d:'รับ ฿300 ต่อตึก 1 ขั้นที่มีทั้งหมด'},
  {n:'วันเกิด!', c:'eco', a:'bday', v:400, ic:'cake', d:'เพื่อนทุกคนให้คนละ ฿400'},
  {n:'จัดเทศกาล', c:'eco', a:'fest', ic:'party', d:'เมืองที่แพงที่สุดของเราได้ค่าเช่า x2 อีก 2 รอบ'},
  {n:'ตั๋วทัวร์รอบโลก', c:'eco', a:'tour', ic:'globe', d:'ตาหน้าเลือกบินไปช่องไหนก็ได้'},
  {n:'ซ่อมบ้าน', c:'eco', a:'repair', v:200, ic:'wrench', d:'จ่ายค่าซ่อมตึกขั้นละ ฿200'},
  {n:'เลี้ยงข้าวเพื่อน', c:'eco', a:'treat', v:250, ic:'food', d:'จ่ายให้เพื่อนทุกคนคนละ ฿250'},
];
/* ---------- กติกา ---------- */
const msRivals = (st, w) => MS.alive(st).filter(j => j !== w);
const msCityVal = (st, i) => MS_T[i].p + (st.own[i] ? st.own[i].lv * MS.upCost(i) : 0);
function msShieldOf(st, v){ const h = st.p[v].hand || [], k = h.indexOf('shield'); if (k >= 0) { h.splice(k, 1); return true; } return false; }
function msFortDo(st, w, c, names){ const P = st.p[w], nm = MS.name(st, w, names), R = msRivals(st, w), rnd = L => L[Math.floor(Math.random() * L.length)];
  const rivCities = (f) => Object.keys(st.own).map(Number).filter(i => st.own[i].o !== w && !st.p[st.own[i].o].out && MS_T[i].t === 'city' && (!f || f(i)));
  let note = '';
  if (c.a === 'nuke' || c.a === 'down' || c.a === 'heist') { const L = rivCities(c.a === 'heist' ? i => st.own[i].lv === 0 : c.a === 'down' ? i => st.own[i].lv > 0 : i => st.own[i].lv > 0);
    if (!L.length) note = ' แต่ไม่มีเมืองให้เล็ง';
    else { const i = c.a === 'nuke' ? L.sort((a, b) => msCityVal(st, b) - msCityVal(st, a))[0] : rnd(L), v = st.own[i].o;
      if (msShieldOf(st, v)) note = ` แต่ ${MS.name(st, v, names)} ใช้ประกันภัยกันไว้ได้`;
      else if (c.a === 'nuke') { st.own[i].lv = 0; note = ` ${MS_T[i].n} ของ ${MS.name(st, v, names)} กลับเป็นที่ดินเปล่า!`; st.fx = {k:'nuke', i, seq:st.seq}; }
      else if (c.a === 'down') { st.own[i].lv--; note = ` ${MS_T[i].n} ลดลง 1 ขั้น`; st.fx = {k:'nuke', i, seq:st.seq}; }
      else { st.own[i].o = w; note = ` ได้ ${MS_T[i].n} มาจาก ${MS.name(st, v, names)}`; st.fx = {k:'buy', w, i, seq:st.seq}; } } }
  else if (c.a === 'jailR') { if (R.length) { const v = R.sort((a, b) => MS.worth(st, b) - MS.worth(st, a))[0]; MS.toJail(st, v); st.p[v].jail = 3; note = ` ${MS.name(st, v, names)} ไปติดด่าน ตม.`; st.mv = null; } }
  else if (c.a === 'toll') R.forEach(j => { const t = Math.round(st.p[j].cash * .08 / 10) * 10; if (t > 0) MS.pay(st, j, t, w); });
  else if (c.a === 'fine') { const top = MS.alive(st).sort((a, b) => MS.worth(st, b) - MS.worth(st, a))[0]; if (top !== w) { MS.pay(st, top, 1500, w); note = ` ${MS.name(st, top, names)} จ่าย ฿1,500`; } else note = ' แต่เรารวยที่สุดเอง'; }
  else if (c.a === 'hand') MS.give(st, w, c.v);
  else if (c.a === 'shield2') { MS.give(st, w, 'shield'); MS.give(st, w, 'shield'); }
  else if (c.a === 'free') P.free++;
  else if (c.a === 'upfree') { const L = msOwnBy(st, w).filter(i => MS_T[i].t === 'city' && st.own[i].lv < 4).sort((a, b) => MS_T[b].p - MS_T[a].p); if (L.length) { st.own[L[0]].lv++; note = ` สร้างตึกที่ ${MS_T[L[0]].n}`; st.fx = {k:'build', w, i:L[0], lv:st.own[L[0]].lv, seq:st.seq}; } else note = ' แต่ยังไม่มีเมืองให้สร้าง'; }
  else if (c.a === 'cash') { if (c.v > 0) P.cash += c.v; else MS.pay(st, w, -c.v); }
  else if (c.a === 'swapPos') { if (R.length) { const v = rnd(R), a = P.pos; P.pos = st.p[v].pos; st.p[v].pos = a; st.mv = {w, path:[P.pos], seq:st.seq, jump:1}; note = ` สลับที่กับ ${MS.name(st, v, names)}`; } }
  else if (c.a === 'swapCity') { const mine = msOwnBy(st, w).filter(i => MS_T[i].t === 'city'), L = rivCities(); if (mine.length && L.length) { const a = rnd(mine), b = rnd(L), v = st.own[b].o; st.own[a].o = v; st.own[b].o = w; note = ` แลก ${MS_T[a].n} กับ ${MS_T[b].n}`; } else note = ' แต่ไม่มีเมืองให้แลก'; }
  else if (c.a === 'snap') MS.alive(st).forEach(j => { const t = Math.round(st.p[j].cash * .25 / 10) * 10; if (t > 0) st.p[j].cash -= t; });
  else if (c.a === 'allHome') { MS.alive(st).forEach(j => { if (!st.p[j].jail) st.p[j].pos = 0; }); st.mv = {w, path:[0], seq:st.seq, jump:1}; }
  else if (c.a === 'share') { const A = MS.alive(st), tot = A.reduce((s, j) => s + Math.max(0, st.p[j].cash), 0), each = Math.round(tot / A.length / 10) * 10; A.forEach(j => { st.p[j].cash = each; }); note = ` ได้คนละ ${msFmt(each)}`; }
  else if (c.a === 'interest') { const t = Math.round(Math.max(0, P.cash) * .1 / 10) * 10; P.cash += t; note = ` ได้ ${msFmt(t)}`; }
  else if (c.a === 'dividend') { const h = Object.values(st.own).filter(o => o.o === w).reduce((s, o) => s + o.lv, 0); P.cash += h * 300; note = ` ได้ ${msFmt(h * 300)}`; }
  else if (c.a === 'bday') R.forEach(j => MS.pay(st, j, c.v, w));
  else if (c.a === 'treat') R.forEach(j => MS.pay(st, w, c.v, j));
  else if (c.a === 'repair') { const h = Object.values(st.own).filter(o => o.o === w).reduce((s, o) => s + o.lv, 0); if (h) MS.pay(st, w, h * c.v); }
  else if (c.a === 'fest') { const L = msOwnBy(st, w).filter(i => MS_T[i].t === 'city').sort((a, b) => msCityVal(st, b) - msCityVal(st, a)); if (L.length) { st.fest = {i:L[0], end:st.round + 2, seq:st.seq}; note = ` ที่ ${MS_T[L[0]].n}`; } else note = ' แต่ยังไม่มีเมือง'; }
  else if (c.a === 'tour') { P.tour = 1; return {stop:1, note}; }
  else if (c.a === 'jail') { MS.toJail(st, w); return {stop:1, note}; }
  else if (c.a === 'back') { MS.moveTo(st, w, c.v, 'back'); return {land:1, note}; }
  else if (c.a === 'air') { let q = P.pos; do { q = (q + 1) % MS_N; } while (MS_T[q].t !== 'air'); MS.moveTo(st, w, q); return {land:1, note}; }
  return {note}; }
const msLand0 = MS.land;
MS.land = function(st, w, names){ const T = MS_T[st.p[w].pos];
  if (T.t !== 'chance') return msLand0.call(MS, st, w, names);
  st.pend = null; const k = Math.floor(Math.random() * MS_FORT.length), c = MS_FORT[k], nm = MS.name(st, w, names);
  st.card = {k:'chance', f:k, d:c.d, w, seq:st.seq}; const r = msFortDo(st, w, c, names); st.card.note = r.note || '';
  MS.log(st, `${nm} เปิดการ์ด "${c.n}"${r.note || ''}`);
  if (r.land) return MS.land(st, w, names);
  return MS.after(st, w, !!r.stop); };
MS.endNow = function(st0){ const st = JSON.parse(JSON.stringify(st0)); st.seq++; st.mv = null; st.fx = null; st.card = null; st.wheel = null; MS.finish(st); MS.log(st, 'จบเกม นับทรัพย์สินรวม'); return st; };
/* ---------- ภาพการ์ด ---------- */
function msFortArt(c, big){ const C = MS_FCAT[c.c], u = 'fa' + Math.random().toString(36).slice(2, 7), w = big ? 220 : 90;
  const I = {
    bomb:`<circle cx="100" cy="112" r="40" fill="#2A2430"/><circle cx="86" cy="98" r="10" fill="#fff" opacity=".35"/><rect x="92" y="62" width="16" height="14" rx="3" fill="#5A5470"/><path d="M100 62q10-20 26-14" stroke="#C9A060" stroke-width="4" fill="none"/><g class="ms-fspark"><path d="M128 44l4 8l9 2l-7 6l2 9l-8-5l-8 5l2-9l-7-6l9-2z" fill="#FFD23F"/></g>`,
    thief:`<circle cx="100" cy="90" r="30" fill="#FFE0C8"/><path d="M70 86h60v12H70z" fill="#2A2430"/><circle cx="88" cy="92" r="4" fill="#fff"/><circle cx="112" cy="92" r="4" fill="#fff"/><path d="M70 72q30-26 60 0z" fill="#2A2430"/><rect x="118" y="112" width="44" height="34" rx="4" fill="#FFF6D8" stroke="#8A6010" stroke-width="3"/><path d="M126 124h28M126 134h20" stroke="#8A6010" stroke-width="3"/><path d="M70 150q30-30 60 0" fill="#3B3550"/>`,
    cone:`<path d="M100 50l30 90H70z" fill="#FF8A1F"/><path d="M88 86h24l4 14H84zM80 112h40l4 14H76z" fill="#fff"/><rect x="58" y="140" width="84" height="10" rx="3" fill="#3B3550"/>`,
    police:`<circle cx="100" cy="96" r="30" fill="#FFE0C8"/><path d="M66 78q34-30 68 0l-6 8H72z" fill="#1E3A8A"/><circle cx="100" cy="70" r="6" fill="#FFD23F"/><circle cx="89" cy="98" r="3.5" fill="#2A1830"/><circle cx="111" cy="98" r="3.5" fill="#2A1830"/><path d="M92 110q8 5 16 0" stroke="#7A2340" stroke-width="3" fill="none"/><path d="M70 150q30-28 60 0" fill="#1E3A8A"/><rect x="140" y="80" width="24" height="60" rx="4" fill="#5A5470"/><path d="M146 80v60M152 80v60M158 80v60" stroke="#2A2430" stroke-width="2"/>`,
    gate:`<rect x="50" y="70" width="14" height="80" fill="#5A5470"/><rect x="64" y="82" width="90" height="12" rx="6" fill="#E5484D"/><path d="M76 82v12M100 82v12M124 82v12" stroke="#fff" stroke-width="6"/><circle cx="130" cy="126" r="18" fill="#FFD23F" stroke="#B8860B" stroke-width="3"/><text x="130" y="133" text-anchor="middle" font-size="20" font-weight="900" fill="#8A5A00">฿</text>`,
    gavel:`<rect x="70" y="70" width="60" height="26" rx="6" fill="#8C5A2E" transform="rotate(-25 100 83)"/><rect x="104" y="90" width="12" height="60" rx="5" fill="#A8774E" transform="rotate(-25 110 120)"/><rect x="56" y="138" width="88" height="12" rx="4" fill="#5A3A1E"/>`,
    quake:`<path d="M40 120l30-6l14 14l20-24l16 18l24-12l16 10" stroke="#5A3A1E" stroke-width="8" fill="none"/><rect x="66" y="62" width="30" height="46" fill="#C9C2D8" transform="rotate(-10 81 85)"/><rect x="104" y="56" width="30" height="52" fill="#B0A8C8" transform="rotate(8 119 82)"/>`,
    shield:`<path d="M100 48l44 16v34c0 30-20 46-44 56c-24-10-44-26-44-56V64z" fill="#3E7CC9" stroke="#fff" stroke-width="5"/><path d="M84 100l12 12l22-24" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    coupon:`<rect x="50" y="70" width="100" height="60" rx="8" fill="#FFF6D8" stroke="#E5484D" stroke-width="4" stroke-dasharray="8 4"/><text x="100" y="110" text-anchor="middle" font-size="30" font-weight="900" fill="#E5484D">-50%</text>`,
    pass:`<rect x="62" y="56" width="76" height="96" rx="8" fill="#2E9663"/><rect x="74" y="70" width="52" height="34" rx="4" fill="#fff"/><path d="M80 118h40M80 130h30" stroke="#fff" stroke-width="5"/>`,
    hammer:`<rect x="70" y="64" width="58" height="24" rx="5" fill="#8A93A8" transform="rotate(-30 99 76)"/><rect x="98" y="80" width="12" height="70" rx="5" fill="#A8774E" transform="rotate(-30 104 115)"/><path d="M130 130h24v20h-24zM134 118h16l4 12h-24z" fill="#E86FB0"/>`,
    coins:`${[0, 1, 2, 3].map(i => `<ellipse cx="100" cy="${140 - i * 14}" rx="34" ry="10" fill="#FFD23F" stroke="#B8860B" stroke-width="3"/>`).join('')}<circle cx="140" cy="76" r="20" fill="#FFD23F" stroke="#B8860B" stroke-width="3"/><text x="140" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="#8A5A00">฿</text>`,
    swap:`<path d="M60 84h70l-14-14M140 116H70l14 14" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="84" r="14" fill="#FF8FB8"/><circle cx="146" cy="116" r="14" fill="#9ED8FF"/>`,
    swapdeed:`<rect x="44" y="66" width="50" height="64" rx="4" fill="#FFF6D8" stroke="#8A6010" stroke-width="3" transform="rotate(-10 69 98)"/><rect x="106" y="70" width="50" height="64" rx="4" fill="#FFF6D8" stroke="#8A6010" stroke-width="3" transform="rotate(10 131 102)"/><path d="M84 52q16-14 32 0M116 150q-16 14-32 0" stroke="#fff" stroke-width="6" fill="none"/>`,
    snap:`<path d="M80 150V98l-10-30c-2-8 10-12 14-4l10 26V60c0-9 14-9 14 0v34l4-30c2-9 15-7 14 2l-4 36l8-18c4-8 16-4 13 5l-15 41v20z" fill="#FFE0C8" stroke="#C98A6A" stroke-width="3"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${130 + i * 6} ${50 + i * 8}l${10 + i * 2} -${6 - i}" stroke="#FFD23F" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
    home:`<path d="M54 104l46-40l46 40v46H54z" fill="#FFF6D8" stroke="#8A6010" stroke-width="4"/><path d="M46 108l54-48l54 48" stroke="#E5484D" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="88" y="116" width="24" height="34" fill="#8C5A2E"/>`,
    scale:`<path d="M100 54v90M60 150h80" stroke="#FFD23F" stroke-width="7"/><path d="M56 76h88" stroke="#FFD23F" stroke-width="6"/><path d="M56 76l-16 36h32zM144 76l-16 36h32z" fill="#FFD23F" opacity=".85"/>`,
    map:`<path d="M48 64l34-10l36 12l34-10v86l-34 10l-36-12l-34 10z" fill="#FFF6D8" stroke="#8A6010" stroke-width="3"/><path d="M70 110q20-30 40-6t30-20" stroke="#E5484D" stroke-width="4" stroke-dasharray="6 5" fill="none"/><text x="130" y="96" font-size="28" font-weight="900" fill="#E5484D">?</text>`,
    plane:`<path d="M40 110l120-40l6 10l-50 26l-6 34l-12 4l-4-28l-34 14l-6 14l-8 2l2-22z" fill="#fff" stroke="#3E7CC9" stroke-width="3"/>`,
    passport:`<rect x="64" y="54" width="72" height="96" rx="8" fill="#1E3A8A"/><circle cx="100" cy="94" r="18" fill="none" stroke="#FFD23F" stroke-width="4"/><text x="100" y="138" text-anchor="middle" font-size="12" font-weight="900" fill="#FFD23F">PASSPORT</text><path d="M140 60l20 20M160 60l-20 20" stroke="#E5484D" stroke-width="7" stroke-linecap="round"/>`,
    ticket:`<rect x="46" y="74" width="108" height="56" rx="8" fill="#FFD23F" stroke="#B8860B" stroke-width="3"/><path d="M76 74v56" stroke="#B8860B" stroke-width="3" stroke-dasharray="5 4"/><text x="116" y="110" text-anchor="middle" font-size="22" font-weight="900" fill="#8A5A00">777</text>`,
    jackpot:`<rect x="56" y="58" width="88" height="92" rx="10" fill="#E5484D" stroke="#FFD23F" stroke-width="4"/>${[0, 1, 2].map(i => `<rect x="${66 + i * 24}" y="78" width="20" height="30" rx="3" fill="#fff"/><text x="${76 + i * 24}" y="100" text-anchor="middle" font-size="18" font-weight="900" fill="#E5484D">7</text>`).join('')}<circle cx="100" cy="128" r="9" fill="#FFD23F"/>`,
    bank:`<path d="M50 82l50-26l50 26z" fill="#C9C2D8"/>${[0, 1, 2, 3].map(i => `<rect x="${60 + i * 22}" y="88" width="10" height="44" fill="#E8E4F0"/>`).join('')}<rect x="50" y="134" width="100" height="12" fill="#C9C2D8"/><text x="100" y="78" text-anchor="middle" font-size="14" font-weight="900" fill="#5A5470">%</text>`,
    building:`<rect x="58" y="80" width="34" height="70" fill="#9ED8FF" stroke="#3E7CC9" stroke-width="3"/><rect x="100" y="56" width="42" height="94" fill="#FF8FB8" stroke="#C94C84" stroke-width="3"/>${[0, 1, 2, 3].map(i => `<rect x="${108 + (i % 2) * 16}" y="${66 + Math.floor(i / 2) * 18}" width="10" height="10" fill="#fff"/>`).join('')}`,
    cake:`<rect x="58" y="100" width="84" height="46" rx="6" fill="#FF8FB8"/><rect x="58" y="96" width="84" height="12" rx="6" fill="#fff"/>${[0, 1, 2].map(i => `<rect x="${76 + i * 22}" y="74" width="6" height="22" fill="#9ED8FF"/><path d="M${79 + i * 22} 64q-5 6 0 10q5-4 0-10z" fill="#FFD23F"/>`).join('')}`,
    party:`<path d="M60 150l30-90l40 70z" fill="#FFD23F"/><path d="M70 120l40 10M80 92l30 14" stroke="#E5484D" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${120 + (i % 3) * 14}" y="${56 + Math.floor(i / 3) * 18}" width="7" height="12" fill="${['#FF8FB8', '#8FE0B0', '#9ED8FF'][i % 3]}" transform="rotate(${i * 30} ${123 + (i % 3) * 14} ${62 + Math.floor(i / 3) * 18})"/>`).join('')}`,
    globe:`<circle cx="100" cy="100" r="46" fill="#3FA9F5"/><path d="M74 72q20 10 14 30t20 30M120 62q-8 20 10 30" stroke="#8FE0B0" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="100" cy="100" rx="60" ry="14" fill="none" stroke="#fff" stroke-width="3" transform="rotate(-20 100 100)"/>`,
    wrench:`<path d="M70 140l50-50" stroke="#8A93A8" stroke-width="16" stroke-linecap="round"/><circle cx="128" cy="80" r="20" fill="none" stroke="#8A93A8" stroke-width="12"/><rect x="126" y="56" width="16" height="16" fill="${C.c}"/>`,
    food:`<ellipse cx="100" cy="128" rx="54" ry="14" fill="#fff"/><path d="M58 124q42-50 84 0z" fill="#FFB547"/><path d="M80 96q6-10 0-20M100 92q6-10 0-20M120 96q6-10 0-20" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`,
  }[c.ic] || '';
  return `<svg viewBox="0 0 200 200" width="${w}" height="${w}" class="ms-fart"><defs><radialGradient id="${u}"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".45" stop-color="${C.c}"/><stop offset="1" stop-color="${C.d}"/></radialGradient></defs>
    <rect width="200" height="200" rx="18" fill="url(#${u})"/>${Array.from({length:16}, (_, i) => `<path d="M100 100L${(100 + Math.cos(i * .393) * 150).toFixed(0)} ${(100 + Math.sin(i * .393) * 150).toFixed(0)}L${(100 + Math.cos(i * .393 + .1) * 150).toFixed(0)} ${(100 + Math.sin(i * .393 + .1) * 150).toFixed(0)}z" fill="#fff" opacity=".1"/>`).join('')}${I}</svg>`; }
/* การ์ดเด้งเต็มจอ */
const msFortSeen = () => { try { return JSON.parse(localStorage.getItem('dutyMsFort') || '[]'); } catch(e) { return []; } };
function msCardPop(c){
  if (c.f == null) { const b = document.createElement('div'), who0 = S.names[S.st.mv ? S.st.mv.w : S.st.turn] || ''; b.className = 'ms-cardpop ' + c.k;
    b.innerHTML = `<div class="ms-cpc"><span>${MS_IC[c.k]}</span><small>${gEsc(who0)} เปิด${c.k === 'chance' ? 'การ์ดโชค' : 'กล่องสมบัติ'}</small><b>${gEsc(c.d)}</b><em>แตะเพื่อปิด</em></div>`;
    gRoot.appendChild(b); gSfx('pop'); setTimeout(() => b.classList.add('bye'), 2200); setTimeout(() => b.remove(), 2600); b.onclick = () => b.remove(); return; }
  const F = MS_FORT[c.f], C = MS_FCAT[F.c], who = S.names[c.w != null ? c.w : S.st.turn] || '';
  if (c.w === S.me) { const L = msFortSeen(); if (!L.includes(c.f)) { L.push(c.f); try { localStorage.setItem('dutyMsFort', JSON.stringify(L)); } catch(e){} } }
  const b = document.createElement('div'); b.className = 'ms-fpop'; b.style.setProperty('--fc', C.c); b.style.setProperty('--fd', C.d);
  b.innerHTML = `<div class="ms-fcard"><div class="ms-fhd"><span>#${String(c.f + 1).padStart(2, '0')}</span><b>${gEsc(F.n)}</b></div><em class="ms-fcat">${C.n}</em><div class="ms-fimg">${msFortArt(F, 1)}</div><p class="ms-fd">${gEsc(F.d)}</p>${c.note ? `<p class="ms-fnote">${gEsc(c.note.trim())}</p>` : ''}<small>${gEsc(who)} เปิดการ์ดดวง แตะเพื่อปิด</small></div>`;
  gRoot.appendChild(b); gSfx('win'); setTimeout(() => b.classList.add('bye'), 3600); setTimeout(() => b.remove(), 4000); b.onclick = () => b.remove(); }
/* สมุดรวมการ์ด */
function msFortIndex(){ const seen = msFortSeen(); let cat = 'all';
  const b = document.createElement('div'); b.className = 'ms-fidx';
  const draw = () => { b.innerHTML = `<div class="ms-fbox"><div class="ms-fbh"><b>สมุดการ์ดดวง</b><button type="button" data-x aria-label="ปิด">✕</button></div>
    <div class="ms-ftabs">${[['all', 'ทั้งหมด']].concat(Object.entries(MS_FCAT).map(([k, v]) => [k, v.n])).map(([k, n]) => `<button type="button" data-c="${k}" class="${cat === k ? 'on' : ''}" style="--fc:${k === 'all' ? '#E86FB0' : MS_FCAT[k].c}">${n}</button>`).join('')}</div>
    <p class="ms-fcnt">เคยเปิดแล้ว ${seen.length}/${MS_FORT.length} ใบ</p>
    <div class="ms-fgrid">${MS_FORT.map((F, i) => cat !== 'all' && F.c !== cat ? '' : `<button type="button" data-i="${i}" class="${seen.includes(i) ? '' : 'lock'}" style="--fc:${MS_FCAT[F.c].c}">${msFortArt(F)}<b>${gEsc(F.n)}</b><small>${MS_FCAT[F.c].n}</small></button>`).join('')}</div></div>`;
    b.querySelector('[data-x]').onclick = () => b.remove(); b.querySelectorAll('[data-c]').forEach(x => x.onclick = () => { cat = x.dataset.c; draw(); });
    b.querySelectorAll('[data-i]').forEach(x => x.onclick = () => { const i = +x.dataset.i, F = MS_FORT[i], C = MS_FCAT[F.c]; const p = document.createElement('div'); p.className = 'ms-fpop'; p.style.setProperty('--fc', C.c); p.style.setProperty('--fd', C.d);
      p.innerHTML = `<div class="ms-fcard"><div class="ms-fhd"><span>#${String(i + 1).padStart(2, '0')}</span><b>${gEsc(F.n)}</b></div><em class="ms-fcat">${C.n}</em><div class="ms-fimg">${msFortArt(F, 1)}</div><p class="ms-fd">${gEsc(F.d)}</p><small>แตะเพื่อปิด</small></div>`; document.body.appendChild(p); p.onclick = () => p.remove(); }); };
  draw(); document.body.appendChild(b); }
/* ป้ายข่าวด้านบน */
function msBanner(st_){ let t = '', c = '#E86FB0', nm = w => S.names[w] || 'ผู้เล่น ' + (w + 1);
  if (st_.bk != null) { t = `${nm(st_.bk)} ล้มละลาย!`; c = '#E5484D'; }
  else if (st_.card && st_.card.f != null) { t = `${nm(st_.card.w)} เปิดการ์ด ${MS_FORT[st_.card.f].n}!`; c = MS_FCAT[MS_FORT[st_.card.f].c].c; }
  else if (st_.fx && st_.fx.k === 'build') { t = `${nm(st_.fx.w)} สร้าง${['', 'บ้าน', 'บ้าน 2 หลัง', 'โรงแรม', 'แลนด์มาร์ก'][st_.fx.lv] || 'ตึก'}ที่ ${MS_T[st_.fx.i].n}!`; c = '#E2A400'; }
  else if (st_.fx && st_.fx.k === 'buy') { t = `${nm(st_.fx.w)} ซื้อ ${MS_T[st_.fx.i].n}`; c = MS_PC[st_.fx.w].d; }
  else if (st_.fx && st_.fx.k === 'nuke') { t = `${MS_T[st_.fx.i].n} โดนถล่ม!`; c = '#E5484D'; }
  if (!t || !gRoot) return; const o = gRoot.querySelector('.ms-news'); if (o) o.remove(); const b = document.createElement('div'); b.className = 'ms-news'; b.style.setProperty('--nc', c); b.innerHTML = `<small>ข่าวด่วน</small><b>${gEsc(t)}</b>`; gRoot.appendChild(b); setTimeout(() => b.remove(), 3200); }
/* อันดับบนป้ายผู้เล่น */
function msRankTags(body, st_){ const A = st_.p.map((p, w) => w).filter(w => !st_.p[w].out).sort((a, b) => MS.worth(st_, b) - MS.worth(st_, a));
  body.querySelectorAll('.ms-pl[data-pw]').forEach(el => { const w = +el.dataset.pw, r = A.indexOf(w); let t = el.querySelector('.ms-rk'); if (!t) { t = document.createElement('i'); t.className = 'ms-rk'; el.appendChild(t); } t.textContent = r < 0 ? '' : 'ที่ ' + (r + 1); t.className = 'ms-rk r' + (r + 1);
    let nw = el.querySelector('.ms-nw'); if (!nw) { nw = document.createElement('small'); nw.className = 'ms-nw'; const pn = el.querySelector('.ms-pn'); if (pn) pn.appendChild(nw); } nw.textContent = st_.p[w].out ? '' : (el.closest('.ms-tall') ? 'รวม ' : 'ทรัพย์สินรวม ') + msFmt(MS.worth(st_, w)); }); }
const msBot0 = MS.bot; MS.bot = function(st, w){ const r = msBot0.call(MS, st, w); if (r && r.a === 'fly' && r.i === st.p[w].pos) return {a:'roll'}; return r; };
/* จอแนวตั้ง: กระดานยืดเต็มจอ ป้ายผู้เล่นเรียงแถวเดียว */
const msIsTall = () => innerHeight / innerWidth > 1.25;
function msTall(body){ const W = body.querySelector('.ms-wrap'); if (!W) return false; const t = msIsTall(); if (W.classList.contains('ms-tall') !== t) { W.classList.toggle('ms-tall', t); msRelayout(600); } return t; }
let msTallRz = null; window.addEventListener('resize', () => { clearTimeout(msTallRz); msTallRz = setTimeout(() => { if (typeof S !== 'undefined' && S && S.k === 'ms' && gRoot && gRoot.querySelector('.ms-wrap')) { const W = gRoot.querySelector('.ms-wrap'); if (W.classList.contains('ms-tall') !== msIsTall()) play(); } }, 200); });
function msLmLayout(){
  const St = gRoot && gRoot.querySelector('#msStage'); if (!St) return; const d3 = St.classList.contains('d3'), tall = !!St.closest('.ms-tall');
  St.querySelectorAll('.ms-lm').forEach(e => { const i = +e.dataset.ti, P = msPt(i, d3 ? (tall ? .5 : .58) : .62); if (!P) return; let w = P.w * (d3 ? .86 : .62);
    if (tall) { const t = gRoot.querySelector(`#msCam .ms-tile[data-ti="${i}"]`), C = gRoot.querySelector('#msCam'); let z = 1; try { const tf = getComputedStyle(C).transform; if (tf && tf !== 'none') z = new DOMMatrix(tf).a || 1; } catch(x){}
      const h = t ? t.getBoundingClientRect().height / z : P.w; w = Math.min(w, h * (d3 ? .5 : .42)); e.classList.toggle('sm', h < P.w * 1.3); }
    e.style.left = P.x + 'px'; e.style.top = P.y + 'px'; e.style.width = w + 'px'; e.style.height = w * 1.3 + 'px'; e.style.zIndex = P.row * 10 + 3; }); }
/* ===== เศรษฐี 3D จริง: กระดานลอยกลางทะเล ตึกโต แลนด์มาร์ก รถไฟ ===== */
let ms3Mode = (() => { try { return localStorage.getItem('dutyMsReal') !== '0'; } catch(e) { return true; } })();
const M3 = {S:null, ok:null};
const m3C = c => new THREE.Color(c).convertSRGBToLinear();
const M3MAT = {};
function m3m(c, o){ o = o || {}; const k = c + JSON.stringify(o); if (M3MAT[k]) return M3MAT[k];
  const m = new THREE.MeshStandardMaterial({color:m3C(c), roughness:o.r != null ? o.r : .62, metalness:o.m || 0, flatShading:!!o.f, transparent:!!o.op, opacity:o.op || 1});
  if (o.e) { m.emissive = m3C(o.e); m.emissiveIntensity = o.ei || 1; }
  return M3MAT[k] = m; }
function m3Mesh(g, mat, x, y, z){ const m = new THREE.Mesh(g, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; return m; }
const B3 = (w, h, d, c, x, y, z, o) => m3Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'string' ? m3m(c, o) : c, x, (y || 0) + h / 2, z);
const C3 = (rt, rb, h, c, x, y, z, seg, o) => m3Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 16), typeof c === 'string' ? m3m(c, o) : c, x, (y || 0) + h / 2, z);
const S3 = (r, c, x, y, z, sy, o) => { const m = m3Mesh(new THREE.SphereGeometry(r, 18, 12), typeof c === 'string' ? m3m(c, o) : c, x, y, z); if (sy) m.scale.y = sy; return m; };
const L3 = (pts, c, seg, o) => m3Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg || 20), typeof c === 'string' ? m3m(c, o) : c);
const A3 = (g, m) => { g.add(m); return m; };
const G3 = (...a) => { const g = new THREE.Group(); a.forEach(x => x && g.add(x)); return g; };
function m3Roof(w, h, d, c, y){ const m = m3Mesh(new THREE.ConeGeometry(Math.SQRT1_2, 1, 4), m3m(c, {f:1}), 0, y + h / 2); m.rotation.y = Math.PI / 4; m.scale.set(w, h, d); return m; }
/* ---------- แลนด์มาร์กของแต่ละเมือง (สูงราว 1 หน่วย) ---------- */
const M3WIN = () => m3m('#FFF3B8', {e:'#FFD25E', ei:.25});
const M3LM = {
  1:() => { const g = G3(); [[.62, .2], [.48, .18], [.34, .16]].forEach(([w, h], k) => { const y = k * .27; g.add(B3(w * .8, h, w * .8, '#F6E6C8', 0, y)); g.add(m3Roof(w * 1.25, .12, w * 1.25, '#C9302C', y + h)); }); g.add(C3(.02, .02, .2, '#FFD25E', 0, .9)); return g; },
  3:() => G3(B3(.62, .36, .42, '#F2E2C4'), m3Roof(.7, .22, .5, '#B45A3C', .36), B3(.2, .62, .2, '#EBD7B0', .26, 0, -.02), m3Roof(.26, .2, .26, '#B45A3C', .62), B3(.12, .2, .02, '#7A4A2E', 0, 0, .22)),
  5:() => { const g = G3(B3(.7, .14, .7, '#F4EEE2')); g.add(L3([[0, 1.05], [.03, .98], [.06, .85], [.12, .7], [.1, .62], [.16, .55], [.14, .46], [.22, .38], [.2, .3], [.28, .22], [.3, .14], [0, .14]], '#F1D27A', 12, {m:.5, r:.35})); [-.26, .26].forEach(x => A3(g, L3([[0, .5], [.05, .4], [.09, .28], [.1, .14], [0, .14]], '#F1D27A', 10, {m:.5, r:.35})).position.set(x, 0, .22)); return g; },
  7:() => { const g = G3(); [-.24, 0, .24].forEach(x => g.add(B3(.15, .78, .2, '#DDE7F0', x, 0, 0, {m:.3, r:.2}))); const t = B3(.8, .06, .26, '#C9D6E2', 0, .78); t.scale.y = 1; g.add(t); g.add(S3(.07, '#7EC8F0', .36, .82, 0, .5)); return g; },
  9:() => { const g = G3(B3(.36, .14, .36, '#4E8F8A')); for (let k = 0; k < 7; k++) A3(g, C3(.15, .11, .12, '#6FB7AE', 0, .14 + k * .115, 0, 4, {m:.4, r:.3, f:1})).rotation.y = Math.PI / 4; g.add(C3(.012, .02, .22, '#DDE', 0, .95)); return g; },
  11:() => G3(S3(.36, '#4FAA5A', 0, 0, 0, .45), C3(.035, .05, .62, '#F4F4F8', 0, .1), C3(.12, .09, .08, '#E5484D', 0, .62), C3(.1, .12, .05, '#F4F4F8', 0, .7), C3(.008, .012, .22, '#C9C9D6', 0, .75)),
  13:() => G3(B3(.2, .92, .2, '#5C8FD6', -.16, 0, -.08, {m:.4, r:.2}), B3(.18, .68, .18, '#8CC3F2', .14, 0, -.12, {m:.4, r:.2}), B3(.16, .5, .16, '#B9DCF7', .08, 0, .16, {m:.4, r:.2}), C3(.008, .01, .16, '#ddd', -.16, .92)),
  15:() => { const g = G3(L3([[.32, 0], [.2, .22], [.13, .42], [.08, .62], [.04, .85], [.012, 1.05], [0, 1.05]], '#E8462E', 4, {f:1})); g.children[0].rotation.y = Math.PI / 4; [.22, .5].forEach(y => A3(g, C3(.2 - y * .26, .2 - y * .26, .05, '#F6F6F6', 0, y, 0, 4)).rotation.y = Math.PI / 4); return g; },
  17:() => { const g = G3(); [[.2, .3], [.16, .28], [.12, .26], [.08, .24], [.05, .2]].reduce((y, [r, h]) => { g.add(C3(r * .8, r, h, '#D9E2EC', 0, y, 0, 6, {m:.6, r:.25})); return y + h; }, 0); g.add(C3(.005, .02, .3, '#E8EEF4', 0, 1.28, 0, 6, {m:.6})); return g; },
  19:() => { const g = G3(B3(.6, .26, .5, '#EDE3D0'), S3(.22, '#7FA6C9', 0, .26, 0, .9, {r:.4}), C3(.01, .01, .14, '#FFD25E', 0, .45)); [[-.36, -.28], [.36, -.28], [-.36, .28], [.36, .28]].forEach(([x, z]) => { g.add(C3(.035, .04, .7, '#F4EEE2', x, 0, z)); g.add(m3Mesh(new THREE.ConeGeometry(.05, .16, 10), m3m('#7FA6C9'), x, .78, z)); }); return g; },
  21:() => { const g = G3(); const r = m3m('#D9B98C', {r:.8}); r.side = THREE.DoubleSide; g.add(C3(.4, .42, .32, r, 0, 0, 0, 22)); g.children[0].geometry = new THREE.CylinderGeometry(.4, .42, .32, 22, 1, true); g.add(C3(.36, .4, .46, r, 0, 0, 0, 22)); g.children[1].geometry = new THREE.CylinderGeometry(.36, .36, .46, 22, 1, true, 0, Math.PI * 1.4); g.add(m3Mesh(new THREE.CircleGeometry(.4, 22).rotateX(-Math.PI / 2), m3m('#E8D2A8'), 0, .02)); return g; },
  23:() => G3(B3(.62, .36, .36, '#E9DDC8'), m3Roof(.66, .18, .4, '#6C4A3A', .36), B3(.14, .72, .14, '#D8C8AE', -.22, 0, 0), B3(.14, .72, .14, '#D8C8AE', .22, 0, 0), m3Mesh(new THREE.ConeGeometry(.11, .34, 8), m3m('#3E3A46'), -.22, .89, 0), m3Mesh(new THREE.ConeGeometry(.11, .34, 8), m3m('#3E3A46'), .22, .89, 0)),
  25:() => { const g = G3(L3([[.42, 0], [.3, .08], [.22, .2], [.16, .34], [.12, .5], [.08, .68], [.05, .85], [.02, 1.02], [.005, 1.12], [0, 1.12]], '#8B6A4E', 4, {f:1, r:.7}), C3(.24, .24, .035, '#7A5C42', 0, .34, 0, 4)); g.children.forEach(c => c.rotation.y = Math.PI / 4); return g; },
  27:() => { const g = G3(B3(.26, .9, .26, '#D8B77E'), m3Roof(.3, .3, .3, '#3E4A5E', .9), C3(.006, .01, .12, '#FFD25E', 0, 1.2)); [[0, .132, 0], [0, -.132, Math.PI], [.132, 0, Math.PI / 2], [-.132, 0, -Math.PI / 2]].forEach(([x, z, r]) => { const f = m3Mesh(new THREE.CircleGeometry(.08, 18), m3m('#FFF8E0', {e:'#FFF0B0', ei:.2}), x, .72, z); f.rotation.y = r; g.add(f); }); g.add(B3(.5, .3, .3, '#CDAA70', .22, 0, .05)); return g; },
  29:() => G3(B3(.36, .3, .36, '#B6A48C'), C3(.07, .11, .42, '#5FB7A0', 0, .3), S3(.06, '#5FB7A0', 0, .78, 0), m3Mesh(new THREE.ConeGeometry(.085, .05, 7), m3m('#5FB7A0', {f:1}), 0, .83), C3(.02, .02, .26, '#5FB7A0', .08, .62), S3(.035, '#FFD25E', .08, .92, 0, 1.2, {e:'#FFB020', ei:.8})),
  31:() => { const g = G3(B3(.86, .1, .52, '#EFE3CC')); [[-.24, .36], [0, .44], [.24, .32]].forEach(([x, s]) => { const m = m3Mesh(new THREE.SphereGeometry(s, 16, 8, 0, Math.PI, 0, Math.PI / 2), m3m('#FAFAF6', {r:.3})); m.material.side = THREE.DoubleSide; m.position.set(x, .1, 0); m.rotation.y = -Math.PI / 2; m.scale.set(.55, 1.1, 1); g.add(m); }); return g; },
};
const M3AIR = () => { const g = G3(C3(.07, .09, .6, '#E8ECF2'), C3(.16, .12, .14, '#7EC8F0', 0, .6, 0, 10, {m:.3, r:.2}), C3(.17, .17, .03, '#3E4A5E', 0, .74, 0, 10));
  const p = G3(C3(.04, .04, .46, '#FFFFFF'), B3(.5, .02, .1, '#FFFFFF', 0, .2), B3(.18, .02, .06, '#FFFFFF', 0, .02)); p.children[0].rotation.x = 0; p.rotation.x = Math.PI / 2; p.position.set(.28, .1, .2); p.rotation.z = .3; g.add(p); return g; };
const M3UTIL = {10:() => G3(L3([[.26, 0], [.2, .2], [.17, .38], [.19, .55], [0, .55]], '#D9DEE6', 20), B3(.3, .3, .3, '#A8B2C0', .26, 0, .1), C3(.03, .03, .5, '#8A93A8', .36, 0, .1), S3(.1, '#FFFFFF', 0, .7, 0, .7, {op:.7}), S3(.08, '#FFFFFF', .05, .82, 0, .7, {op:.5})),
  26:() => { const g = G3(S3(.22, '#7EC8F0', 0, .62, 0, .85, {m:.3, r:.3})); [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]].forEach(([x, z]) => g.add(C3(.02, .02, .5, '#8A93A8', x, 0, z, 6))); return g; }};
const m3House = (c, x, z) => G3(B3(.24, .18, .24, '#FFF6EA', x, 0, z), m3Roof(.3, .16, .3, c, .18).translateX(x).translateZ(z));
function m3Hotel(c){ const g = G3(B3(.46, .58, .4, c), B3(.5, .04, .44, '#FFFFFF', 0, .58)); const W = M3WIN();
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) g.add(B3(.08, .08, .01, W, -.14 + x * .14, .1 + y * .15, .205)); return g; }
/* ---------- ป้ายบนช่อง (วาดด้วย canvas) ---------- */
const M3IMG = {};
function m3Img(svg, done){ if (M3IMG[svg]) return M3IMG[svg].ok ? M3IMG[svg].im : null; const im = new Image(); M3IMG[svg] = {im, ok:0};
  im.onload = () => { M3IMG[svg].ok = 1; done && done(); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ')); return null; }
function m3Fit(x, t, max, w, wt){ let s = max; do { x.font = `${wt || 800} ${s}px Mali,'IBM Plex Sans Thai',system-ui,sans-serif`; s -= 2; } while (x.measureText(t).width > w && s > 10); }
function m3RR(x, a, b, w, h, r){ x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function m3TileTex(t, i, st){ const T = MS_T[i], o = st.own[i], cv = t.cv, x = cv.getContext('2d'), W = cv.width, H = cv.height, redo = () => { t.key = ''; };
  const night = M3.S && M3.S.tod === 'night', own = o ? MS_PC[o.o] : null, full = o && T.t === 'city' && MS_T.every((q, j) => q.g !== T.g || (st.own[j] && st.own[j].o === o.o));
  x.clearRect(0, 0, W, H); m3RR(x, 4, 4, W - 8, H - 8, 22); x.fillStyle = own ? own.b : night ? '#E9E4F4' : '#FFFDF7'; x.fill();
  if (own) { x.save(); x.clip(); x.fillStyle = '#ffffff88'; x.fillRect(0, H * .62, W, H); x.restore(); }
  x.lineWidth = 6; x.strokeStyle = full ? '#FFC93C' : own ? own.d : '#E6D9E2'; m3RR(x, 4, 4, W - 8, H - 8, 22); x.stroke();
  if (T.g != null) { x.save(); m3RR(x, 4, 4, W - 8, H - 8, 22); x.clip(); x.fillStyle = MS_GRP[T.g].c; x.fillRect(0, 0, W, H * .13); x.restore(); }
  if (T.fl) { const im = m3Img(msFlag(T.fl), redo); if (im) x.drawImage(im, 14, H * .16, W * .3, W * .2); }
  const prop = T.t === 'city' || T.t === 'air' || T.t === 'util';
  if (!prop) { const ic = MS_IC[T.t === 'tour' ? 'air' : T.t === 'wheel' ? 'chance' : T.t] || MS_IC.chance, im = m3Img(T.t === 'wheel' ? msWheelIc() : ic, redo); const s = Math.min(W, H) * .58; if (im) x.drawImage(im, (W - s) / 2, H * .38 - s / 2, s, s); }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#3B2340';
  const nm = T.s || T.n, u0 = Math.min(W, H), pf = Math.min(u0 * .17, 40), nf = Math.min(u0 * .24, 58), py = H - 10 - pf * .62;
  m3Fit(x, nm, nf, W * .9); const nfa = parseFloat(x.font.split(' ')[1]); x.fillText(nm, W / 2, py - pf * .55 - nfa * .58);
  let sub = ''; if (T.p && T.t !== 'tax') sub = o ? (full ? 'ครบชุด x2' : o.lv ? MS_LV[o.lv] : S.names[o.o] || 'เจ้าของ') : msFmt(T.p); else if (T.t === 'tax') sub = '-' + msFmt(T.p);
  if (st.fest && st.fest.i === i) sub = 'เทศกาล x2';
  if (sub) { m3Fit(x, sub, pf, W * .88, 700); x.fillStyle = st.fest && st.fest.i === i ? '#D9480F' : own ? '#3B2340' : '#8A7590'; x.fillText(sub, W / 2, py); }
  t.tex.needsUpdate = true; }
const msWheelIc = () => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="#FFD25E" stroke="#E86FB0" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M20 20L${20 + 15 * Math.cos(k * 1.047)} ${20 + 15 * Math.sin(k * 1.047)}" stroke="#E86FB0" stroke-width="2"/>`).join('')}<circle cx="20" cy="20" r="4" fill="#E86FB0"/></svg>`;
/* ---------- ขนาดกระดาน ---------- */
function m3Grid(asp){ const BW = 11, ec = 1.35, u = BW / (2 * ec + 7), tall = asp > 1.2, BH = tall ? BW * Math.min(1.9, asp * 1.2) : BW, er = 1.45, v = tall ? BH / (2 * er + 7) : u, erw = tall ? er : ec;
  const cw = [ec, 1, 1, 1, 1, 1, 1, 1, ec].map(k => k * u), rh = [erw, 1, 1, 1, 1, 1, 1, 1, erw].map(k => k * v);
  const cx = [], rz = []; cw.reduce((a, w, k) => { cx[k] = a + w / 2 - BW / 2; return a + w; }, 0); rh.reduce((a, h, k) => { rz[k] = a + h / 2 - BH / 2; return a + h; }, 0);
  return {BW, BH, tall, cell:i => { const [r, c] = msRC(i); return {x:cx[c], z:rz[r], w:cw[c], d:rh[r]}; }}; }
/* ---------- สร้างฉาก ---------- */
function m3Build(Stg){ const T = THREE, W = Stg.clientWidth, H = Stg.clientHeight; if (W < 50 || H < 50) return null;
  const cv = document.createElement('canvas'); cv.className = 'ms-3d'; const rd = new T.WebGLRenderer({canvas:cv, antialias:true, alpha:false});
  rd.setPixelRatio(Math.min(innerWidth < 700 ? 1.7 : 2, devicePixelRatio || 1)); rd.setSize(W, H, false); rd.outputEncoding = T.sRGBEncoding; rd.toneMapping = T.ACESFilmicToneMapping; rd.toneMappingExposure = 1.05; rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFSoftShadowMap;
  const sc = new T.Scene(), cam = new T.PerspectiveCamera(38, W / H, .1, 400), G = m3Grid(H / W);
  const S = {rd, sc, cam, cv, G, tiles:[], tk:[], fx:[], yaw:0, pitch:G.tall ? 1.1 : .92, zoom:1, tgt:new T.Vector3(), ctgt:new T.Vector3(), cdist:30, asp:H / W, t0:performance.now(), clouds:[], boats:[], tod:''};
  S.hemi = new T.HemisphereLight(0xffffff, 0x88aacc, .75); sc.add(S.hemi);
  const sun = new T.DirectionalLight(0xfff2dd, 1.25); sun.position.set(-9, 16, 8); sun.castShadow = true; sun.shadow.mapSize.set(innerWidth < 700 ? 1024 : 2048, innerWidth < 700 ? 1024 : 2048); const sh = sun.shadow.camera; sh.left = -12; sh.right = 12; sh.top = 14; sh.bottom = -14; sh.near = 1; sh.far = 50; sun.shadow.bias = -.0006; sc.add(sun); S.sun = sun;
  /* ทะเล */
  const sg = new T.PlaneGeometry(220, 220, 70, 70); sg.rotateX(-Math.PI / 2); S.seaG = sg; S.seaB = Float32Array.from(sg.attributes.position.array);
  S.seaM = new T.MeshStandardMaterial({color:m3C('#2FA4E7'), roughness:.28, metalness:.15, flatShading:true}); const sea = new T.Mesh(sg, S.seaM); sea.position.y = -.75; sea.receiveShadow = true; sc.add(sea);
  /* ตัวกระดาน (เกาะ) */
  const slab = (w, d, h, r, mat, y) => { const s = new T.Shape(), x0 = -w / 2, z0 = -d / 2; s.moveTo(x0 + r, z0); s.lineTo(x0 + w - r, z0); s.quadraticCurveTo(x0 + w, z0, x0 + w, z0 + r); s.lineTo(x0 + w, z0 + d - r); s.quadraticCurveTo(x0 + w, z0 + d, x0 + w - r, z0 + d); s.lineTo(x0 + r, z0 + d); s.quadraticCurveTo(x0, z0 + d, x0, z0 + d - r); s.lineTo(x0, z0 + r); s.quadraticCurveTo(x0, z0, x0 + r, z0);
    const g = new T.ExtrudeGeometry(s, {depth:h, bevelEnabled:true, bevelThickness:.08, bevelSize:.1, bevelSegments:3, curveSegments:8}); g.rotateX(Math.PI / 2); const m = m3Mesh(g, mat, 0, y, 0); sc.add(m); return m; };
  slab(G.BW + 1.6, G.BH + 1.6, .55, 1.1, m3m('#F2D7A0', {r:.9}), -.2);
  slab(G.BW + .5, G.BH + .5, .35, .6, m3m('#FFFFFF', {r:.5}), .12);
  const foam = new T.Mesh(new T.RingGeometry(1, 1.12, 64), new T.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:.55})); foam.rotation.x = -Math.PI / 2; foam.scale.set((G.BW + 2.2) / 2, (G.BH + 2.2) / 2, 1); foam.position.y = -.6; sc.add(foam); S.foam = foam;
  /* กลางกระดาน */
  const midW = G.BW - G.cell(1).w * 0 - (G.cell(8).w + G.cell(24).w) - .1, midD = G.BH - (G.cell(16).d + G.cell(8).d) - .1, mc = document.createElement('canvas'); mc.width = 1024; mc.height = Math.round(1024 * midD / midW);
  S.midCv = mc; S.midTex = new T.CanvasTexture(mc); S.midTex.encoding = T.sRGBEncoding; S.midTex.anisotropy = 4; const mid = new T.Mesh(new T.PlaneGeometry(midW, midD), new T.MeshStandardMaterial({map:S.midTex, roughness:.8})); mid.rotation.x = -Math.PI / 2; mid.position.y = .48; mid.receiveShadow = true; sc.add(mid); m3Mid(S);
  /* ช่อง */
  G.ppu = 150; MS_T.forEach((_, i) => { const c = G.cell(i), cvT = document.createElement('canvas'); cvT.width = Math.round(Math.min(360, c.w * G.ppu)); cvT.height = Math.round(Math.min(480, c.d * G.ppu));
    const tex = new T.CanvasTexture(cvT); tex.encoding = T.sRGBEncoding; tex.anisotropy = 4; const side = m3m('#FFFFFF', {r:.5}), top = new T.MeshStandardMaterial({map:tex, emissiveMap:tex, emissive:new T.Color(.42, .42, .42), roughness:.85, toneMapped:false});
    const m = new T.Mesh(new T.BoxGeometry(c.w - .08, .16, c.d - .08), [side, side, top, side, side, side]); m.position.set(c.x, .55, c.z); m.receiveShadow = true; m.castShadow = true; m.userData.i = i; sc.add(m);
    const bg = new T.Group(); bg.position.set(c.x, .63, c.z - c.d * .1); sc.add(bg); S.tiles[i] = {m, cv:cvT, tex, top, c, bg, key:'', bk:'', pk:0}; });
  /* เกาะรอบๆ ต้นมะพร้าว ประภาคาร */
  const palm = (x, z, s, k) => { const g = new T.Group(); let y = 0; for (let j = 0; j < 5; j++) { const p = C3(.07 - j * .008, .08 - j * .008, .3, '#9C6B3E', Math.sin(j * .5 + k) * .05 * j, y, 0, 7); g.add(p); y += .28; }
    for (let j = 0; j < 6; j++) { const l = m3Mesh(new T.ConeGeometry(.12, .9, 4), m3m('#3DB46D', {f:1}), 0, y, 0); l.rotation.z = Math.PI / 2.4; l.rotation.y = j * 1.05; l.translateY(.38); g.add(l); } g.add(S3(.07, '#7A4A2E', .05, y - .05, .04)); g.position.set(x, 0, z); g.scale.setScalar(s); return g; };
  const isl = (x, z, r, n, lh) => { const g = new T.Group(); g.add(C3(r, r * 1.25, .55, '#F2D7A0', 0, -.75, 0, 14, {f:1})); g.add(S3(r * .78, '#5DC26A', 0, -.2, 0, .35, {f:1}));
    for (let j = 0; j < n; j++) g.add(palm(Math.cos(j * 2.3) * r * .45, Math.sin(j * 2.3) * r * .45, .9 + (j % 2) * .25, j));
    if (lh) { let y = -.25; for (let j = 0; j < 5; j++) { g.add(C3(.3 - j * .03, .32 - j * .03, .36, j % 2 ? '#FFFFFF' : '#E5484D', r * .3, y, 0, 14)); y += .36; } g.add(C3(.2, .2, .26, m3m('#FFF6C8', {e:'#FFE36E', ei:1}), r * .3, y, 0)); g.add(m3Mesh(new T.ConeGeometry(.26, .3, 12), m3m('#3E4A5E'), r * .3, y + .41, 0));
      const beam = new T.Mesh(new T.ConeGeometry(1.1, 9, 18, 1, true), new T.MeshBasicMaterial({color:0xFFF3B0, transparent:true, opacity:0, depthWrite:false, side:T.DoubleSide, blending:T.AdditiveBlending})); beam.geometry.translate(0, -4.5, 0); beam.rotation.z = Math.PI / 2; const piv = new T.Group(); piv.position.set(r * .3, y + .13, 0); piv.add(beam); g.add(piv); S.beam = {piv, m:beam.material}; }
    g.position.set(x, 0, z); sc.add(g); return g; };
  const ex = G.BW / 2 + 2.6, ez = G.BH / 2 + 2.6; isl(-ex - 1, -ez + 1.5, 2, 3, 1); isl(ex + 1.6, -ez - .5, 1.6, 2); isl(ex + .5, ez + .6, 2.2, 3); isl(-ex - .4, ez + 1.4, 1.4, 2); isl(-ex - 6, 0, 2.6, 4); isl(ex + 6.5, 1, 2.4, 3); isl(0, -ez - 5, 2.8, 4);
  /* เรือ เมฆ เครื่องบิน */
  for (let j = 0; j < 3; j++) { const b = G3(B3(.9, .3, .36, '#FFFFFF', 0, -.2), B3(.5, .25, .3, '#E86FB0', 0, .1)); const sail = m3Mesh(new T.ConeGeometry(.35, 1, 3), m3m(j % 2 ? '#FFD25E' : '#9CCBF5', {f:1}), .1, .75, 0); sail.scale.z = .15; b.add(sail); sc.add(b); S.boats.push({b, r:Math.max(G.BW, G.BH) / 2 + 4.2 + j * 1.6, a:j * 2.1, s:.05 + j * .02}); }
  for (let j = 0; j < 7; j++) { const c = new T.Group(); for (let k = 0; k < 4; k++) c.add(S3(.7 + Math.random() * .5, m3m('#FFFFFF', {r:1}), k * .8 - 1.2, Math.random() * .3, Math.random() * .4, .7)); c.children.forEach(m => { m.castShadow = false; }); const a = j * .9; c.position.set(Math.cos(a) * (G.BW + 8), 8 + (j % 3), Math.sin(a) * (G.BH + 8)); sc.add(c); S.clouds.push(c); }
  { const p = new T.Group(), fu = C3(.12, .1, 1.2, '#FFFFFF'); fu.rotation.x = Math.PI / 2; fu.position.set(0, 0, 0); p.add(fu, B3(1.4, .05, .26, '#FFFFFF', 0, -.02, .05), B3(.5, .04, .14, '#FFFFFF', 0, -.02, -.5), B3(.04, .3, .16, '#E86FB0', 0, 0, -.52));
    const pv = new T.Group(); pv.add(p); p.position.set(G.BW * .75, 6.5, 0); sc.add(pv); S.plane = pv; }
  /* อินพุต */
  m3Input(S); m3Fitcam(S); Stg.appendChild(cv); return S; }
function m3Mid(S){ const c = S.midCv, x = c.getContext('2d'), W = c.width, H = c.height, night = S.tod === 'night';
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, night ? '#3A3F86' : '#BFE6FF'); g.addColorStop(1, night ? '#2A2D66' : '#8ED0F5'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = night ? '#ffffff10' : '#ffffff40'; for (let k = 0; k < 140; k++) { x.beginPath(); x.arc((k * 97) % W, (k * 61 % H), 3, 0, 7); x.fill(); }
  const im = m3Img(MS_MAP.replace('<g class="ms-land"', `<g fill="${night ? '#4B3C8A' : '#C8F0B8'}" stroke="#fff"`).replace(/<g class="ms-plane">[\s\S]*?<\/g>\s*<\/svg>/, '</svg>'), () => m3Mid(S)); if (im) { x.globalAlpha = night ? .5 : .85; const s = Math.max(W, H) * 1.02; x.drawImage(im, (W - s) / 2, (H - s) / 2, s, s); x.globalAlpha = 1; }
  x.save(); x.translate(W / 2, H * .5); x.fillStyle = night ? '#ffffff22' : '#ffffffb0'; x.beginPath(); x.ellipse(0, 0, W * .3, W * .15, 0, 0, 7); x.fill();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `900 ${W * .13}px Mali,'IBM Plex Sans Thai',sans-serif`; x.lineWidth = W * .018; x.strokeStyle = '#fff'; x.strokeText('เศรษฐี', 0, -W * .02); x.fillStyle = '#E0699B'; x.fillText('เศรษฐี', 0, -W * .02);
  x.font = `800 ${W * .05}px Mali,'IBM Plex Sans Thai',sans-serif`; x.fillStyle = '#3E7CC9'; x.fillText('รอบโลก', 0, W * .075); x.restore(); if (S.midTex) S.midTex.needsUpdate = true; }
/* ---------- กล้อง ---------- */
function m3CamPos(S, dist, tgt){ const p = new THREE.Vector3(Math.sin(S.yaw) * Math.cos(S.pitch), Math.sin(S.pitch), Math.cos(S.yaw) * Math.cos(S.pitch)).multiplyScalar(dist).add(tgt); S.cam.position.copy(p); S.cam.lookAt(tgt); S.cam.updateMatrixWorld(true); }
function m3Fitcam(S){ const G = S.G, pts = []; [-1, 1].forEach(a => [-1, 1].forEach(b => [0, 1.4].forEach(y => pts.push(new THREE.Vector3(a * (G.BW / 2 + .3), y, b * (G.BH / 2 + .3))))));
  const tg = new THREE.Vector3(0, .5, G.tall ? .25 : .15); let lo = 4, hi = 120; for (let k = 0; k < 26; k++) { const d = (lo + hi) / 2; m3CamPos(S, d, tg); const ok = pts.every(p => { const v = p.clone().project(S.cam); return Math.abs(v.x) < .97 && v.y < .9 && v.y > -.98; }); if (ok) hi = d; else lo = d; }
  S.fitD = hi; S.home = tg; if (!S.cdist || S.cdist === 30) { S.cdist = hi; S.ctgt.copy(tg); } }
function m3Input(S){ const cv = S.cv, P = new Map(); let st = null, moved = 0, pinch = 0;
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); P.set(e.pointerId, {x:e.clientX, y:e.clientY}); moved = 0; if (P.size === 2) { const [a, b] = [...P.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); } st = {x:e.clientX, y:e.clientY, yaw:S.yaw, pitch:S.pitch}; });
  cv.addEventListener('pointermove', e => { if (!P.has(e.pointerId)) return; P.set(e.pointerId, {x:e.clientX, y:e.clientY});
    if (P.size === 2) { const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) S.zoom = Math.min(1.6, Math.max(.4, S.zoom * pinch / d)); pinch = d; moved = 9; S.user = performance.now(); return; }
    const dx = e.clientX - st.x, dy = e.clientY - st.y; if (Math.abs(dx) + Math.abs(dy) > 7) moved = Math.max(moved, 8);
    if (moved > 7) { S.yaw = st.yaw - dx * .008; S.pitch = Math.min(1.5, Math.max(.55, st.pitch + dy * .006)); S.user = performance.now(); } });
  const up = e => { const was = P.has(e.pointerId); P.delete(e.pointerId); if (P.size < 2) pinch = 0; if (!was || moved > 7 || P.size) return; const r = cv.getBoundingClientRect(), v = new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), rc = new THREE.Raycaster(); rc.setFromCamera(v, S.cam);
    const hit = rc.intersectObjects(S.tiles.map(t => t.m).concat(S.tiles.map(t => t.bg)), true)[0]; if (!hit) return; let o = hit.object; while (o && o.userData.i == null && o.parent) o = o.parent; const i = o && o.userData.i != null ? o.userData.i : S.tiles.findIndex(t => t.bg === o || (hit.object.parent && t.bg === hit.object.parent));
    if (i >= 0) { gSfx('tap'); msTileTap(i); } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', e => { P.delete(e.pointerId); });
  cv.addEventListener('wheel', e => { e.preventDefault(); S.zoom = Math.min(1.6, Math.max(.4, S.zoom * (e.deltaY > 0 ? 1.08 : .93))); S.user = performance.now(); }, {passive:false});
  cv.addEventListener('dblclick', () => { S.yaw = 0; S.pitch = S.G.tall ? 1.1 : .92; S.zoom = 1; }); }
/* ---------- รถไฟ (ตัวเดิน) ---------- */
function m3Train(w){ const c = MS_PC[w], g = new THREE.Group(), body = new THREE.Group(); g.add(body);
  body.add(B3(.42, .26, .62, c.b, 0, .1, 0, {r:.35}), B3(.44, .06, .64, c.d, 0, .1), B3(.36, .14, .4, '#FFFFFF', 0, .36, -.06, {r:.3}), B3(.38, .04, .44, c.d, 0, .5, -.06));
  const nose = m3Mesh(new THREE.SphereGeometry(.21, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), m3m(c.b, {r:.35}), 0, .23, .31); nose.rotation.x = Math.PI / 2; nose.scale.set(1, .9, .62); body.add(nose);
  const fc = document.createElement('canvas'); fc.width = 128; fc.height = 64; const x = fc.getContext('2d'); x.fillStyle = '#2A1830'; [[40, 30], [88, 30]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 9, 12, 0, 0, 7); x.fill(); }); x.fillStyle = '#fff'; [[43, 25], [91, 25]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 3.5, 0, 7); x.fill(); }); x.fillStyle = '#FF8FB8aa'; [[22, 44], [106, 44]].forEach(([a, b]) => { x.beginPath(); x.ellipse(a, b, 9, 5, 0, 0, 7); x.fill(); }); x.strokeStyle = '#2A1830'; x.lineWidth = 3.5; x.beginPath(); x.arc(64, 40, 7, .2, Math.PI - .2); x.stroke();
  const ft = new THREE.CanvasTexture(fc); ft.encoding = THREE.sRGBEncoding; const face = new THREE.Mesh(new THREE.PlaneGeometry(.34, .17), new THREE.MeshBasicMaterial({map:ft, transparent:true})); face.position.set(0, .26, .445); body.add(face);
  [-.12, .12].forEach(z => body.add(B3(.37, .1, .12, m3m('#BFE6FF', {m:.2, r:.15, e:'#7EC8F0', ei:.15}), 0, .34, z - .06)));
  const wh = []; [[-.22, -.18], [.22, -.18], [-.22, .18], [.22, .18]].forEach(([x0, z]) => { const wg = new THREE.Group(); wg.position.set(x0, .1, z); const t = m3Mesh(new THREE.CylinderGeometry(.09, .09, .06, 16), m3m('#2E2838')); t.rotation.z = Math.PI / 2; wg.add(t); const hub = m3Mesh(new THREE.BoxGeometry(.07, .15, .03), m3m('#D9DEE6', {m:.6})); hub.position.x = x0 > 0 ? .02 : -.02; wg.add(hub); body.add(wg); wh.push(wg); });
  const mk = m3Mesh(new THREE.OctahedronGeometry(.13), m3m(c.d, {e:c.b, ei:.5, f:1}), 0, 1.05, 0); mk.scale.y = 1.4; g.add(mk);
  g.scale.setScalar(1.15); return {g, body, wh, mk, w, at:-1, from:new THREE.Vector3(), to:new THREE.Vector3(), t:1, dur:.25, arc:.5, yaw:0}; }
function m3Slot(S, i, w){ const c = S.G.cell(i), n = S.st ? S.st.n : 4, k = [[-.24, -.2], [.24, -.2], [-.24, .22], [.24, .22]][w]; const s = Math.min(c.w, c.d);
  return new THREE.Vector3(c.x + k[0] * s * (n > 1 ? 1 : 0), .64, c.z + c.d * .06 + k[1] * s * (n > 1 ? 1 : 0)); }
/* ---------- อัปเดตตามสถานะเกม ---------- */
function m3Sync(S, st){ S.st = st; const night = S.tod === 'night';
  S.tiles.forEach((t, i) => { const o = st.own[i], T = MS_T[i], full = o && T.t === 'city' && MS_T.every((q, j) => q.g !== T.g || (st.own[j] && st.own[j].o === o.o));
    const k = [o ? o.o : -1, o ? o.lv : -1, full ? 1 : 0, st.fest && st.fest.i === i ? 1 : 0, night ? 1 : 0, (S.names || []).join()].join('|'); if (k !== t.key) { t.key = k; m3TileTex(t, i, st); }
    const bk = T.t === 'city' ? (o ? o.o + ':' + o.lv : 'x') : T.t; if (bk !== t.bk) { t.bk = bk; m3Bld(S, t, i, o); } });
  S.names = S.names || []; }
function m3Bld(S, t, i, o){ const T = MS_T[i], g = t.bg; while (g.children.length) g.remove(g.children[0]); const s = Math.min(t.c.w, t.c.d * .8) * 1.02; let b = null;
  if (T.t === 'air') b = M3AIR(); else if (T.t === 'util' && M3UTIL[i]) b = M3UTIL[i]();
  else if (T.t === 'city' && o) { const c = MS_PC[o.o].d; if (o.lv >= 4) b = M3LM[i] ? M3LM[i]() : m3Hotel(c); else if (o.lv === 3) b = m3Hotel(c); else if (o.lv > 0) b = o.lv === 1 ? m3House(c, 0, 0) : G3(m3House(c, -.17, .02), m3House(c, .17, -.02));
    else { const f = G3(C3(.012, .012, .5, '#8A93A8'), B3(.2, .12, .01, c, .1, .36)); b = f; } }
  if (!b) return; b.traverse(m => { m.userData.i = i; }); b.userData.i = i; b.scale.setScalar(s * (o && o.lv >= 4 ? 1.08 : 1)); g.add(b); g.userData.i = i; t.b = b; }
/* ---------- เอฟเฟกต์ ---------- */
function m3Flash(i, col, big){ const S = M3.S; if (!S || !S.tiles[i]) return; const t = S.tiles[i]; S.fx.push({k:'fl', t, c:new THREE.Color(col), a:0});
  if (big) for (let k = 0; k < 12; k++) { const m = m3Mesh(new THREE.CylinderGeometry(.09, .09, .025, 14), m3m('#FFD25E', {m:.7, r:.25, e:'#B8860B', ei:.2}), t.c.x, .8, t.c.z); S.sc.add(m); const a = k / 12 * Math.PI * 2; S.fx.push({k:'coin', m, v:new THREE.Vector3(Math.cos(a) * 1.6, 4 + Math.random() * 2, Math.sin(a) * 1.6), a:0}); } }
function m3Pop(i){ const S = M3.S; if (!S || !S.tiles[i] || !S.tiles[i].b) return; S.fx.push({k:'pop', b:S.tiles[i].b, s:S.tiles[i].b.scale.x, a:0}); }
/* ---------- ลูป ---------- */
function m3Loop(){ const S = M3.S; if (!S) return; if (!S.cv.isConnected) { m3Kill(); return; } requestAnimationFrame(m3Loop); if (document.hidden) return;
  const now = performance.now(), dt = Math.min(.05, (now - (S.last || now)) / 1000), t = (now - S.t0) / 1000; S.last = now;
  const Stg = S.cv.parentElement, tod = Stg.classList.contains('tod-night') ? 'night' : Stg.classList.contains('tod-eve') ? 'eve' : 'day';
  if (tod !== S.tod) { S.tod = tod; const bg = {day:'#AEE2FF', eve:'#FFC9A8', night:'#151A44'}[tod]; S.sc.background = m3C(bg); S.sc.fog = new THREE.Fog(m3C(bg), 40, 120); S.sun.intensity = {day:1.25, eve:.95, night:.35}[tod]; S.sun.color = new THREE.Color({day:0xfff2dd, eve:0xffb98a, night:0x9fb4ff}[tod]); S.hemi.intensity = {day:.75, eve:.6, night:.35}[tod];
    S.seaM.color = m3C({day:'#2FA4E7', eve:'#3C8FD0', night:'#1C3C7A'}[tod]); M3WIN().emissiveIntensity = tod === 'night' ? 1.4 : tod === 'eve' ? .7 : .25; if (S.beam) S.beam.m.opacity = tod === 'night' ? .22 : tod === 'eve' ? .08 : 0; m3Mid(S); S.tiles.forEach(x => { x.key = ''; }); if (S.st) m3Sync(S, S.st); }
  /* คลื่น */
  const pa = S.seaG.attributes.position.array, b0 = S.seaB; for (let k = 0; k < pa.length; k += 3) { const x = b0[k], z = b0[k + 2]; pa[k + 1] = Math.sin(x * .35 + t * 1.3) * .14 + Math.cos(z * .3 + t * 1.1) * .12; } S.seaG.attributes.position.needsUpdate = true; S.seaG.computeVertexNormals();
  S.foam.material.opacity = .4 + Math.sin(t * 1.6) * .15; S.foam.scale.x = (S.G.BW + 2.2) / 2 * (1 + Math.sin(t * 1.6) * .012);
  S.boats.forEach(o => { o.a += o.s * dt; o.b.position.set(Math.cos(o.a) * o.r, -.55 + Math.sin(t * 2 + o.r) * .06, Math.sin(o.a) * o.r * (S.G.BH / S.G.BW)); o.b.rotation.y = -o.a; o.b.rotation.z = Math.sin(t * 1.7 + o.r) * .06; });
  S.clouds.forEach((c, k) => { c.position.x += dt * .25; if (c.position.x > 40) c.position.x = -40; });
  S.plane.rotation.y = t * .25; if (S.beam) S.beam.piv.rotation.y = t * 1.2;
  /* ตัวเดิน: ตามตำแหน่งจาก DOM */
  const TK = gRoot && gRoot.querySelectorAll('.ms-tk[data-w]'); let mover = null;
  if (TK) TK.forEach(el => { const w = +el.dataset.w, at = el.dataset.at != null ? +el.dataset.at : -1; let r = S.tk[w]; if (!r) { r = S.tk[w] = m3Train(w); S.sc.add(r.g); }
    r.g.visible = !el.classList.contains('out') && at >= 0; if (at < 0) return; const fly = el.classList.contains('flying'), jump = el.classList.contains('jump');
    if (r.at !== at) { const tgt = m3Slot(S, at, w); if (r.at < 0) { r.g.position.copy(tgt); r.t = 1; } else { r.from.copy(r.g.position); r.to.copy(tgt); r.t = 0; r.dur = fly ? 1.05 : jump ? .5 : .2; r.arc = fly ? 3.2 : jump ? 1 : .45; const d = r.to.clone().sub(r.from); if (d.lengthSq() > .001) r.yaw = Math.atan2(d.x, d.z); } r.at = at; }
    if (r.t < 1) { r.t = Math.min(1, r.t + dt / r.dur); const e = r.t, p = r.from.clone().lerp(r.to, e); p.y += Math.sin(e * Math.PI) * r.arc; r.g.position.copy(p); r.wh.forEach(q => { q.rotation.x += dt * 22; }); mover = r; }
    let dy = r.yaw - r.body.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); r.body.rotation.y += dy * Math.min(1, dt * 12);
    const turn = el.classList.contains('turn'); r.mk.visible = turn; if (turn) { r.mk.position.y = 1.05 + Math.sin(t * 4) * .08; r.mk.rotation.y = t * 2; }
    r.body.position.y = turn && r.t >= 1 ? Math.abs(Math.sin(t * 3.2)) * .04 : 0; });
  if (S.st && S.fr % 20 === 5 && S.tiles.some(x => !x.key)) m3Sync(S, S.st);
  /* ช่องที่เลือกได้ (ทัวร์/แผ่นดินไหว) */
  if (!(S.fr = (S.fr || 0) + 1) || S.fr % 8 === 0) S.tiles.forEach((x, i) => { const d = gRoot && gRoot.querySelector(`#msB .ms-tile[data-ti="${i}"]`); x.pk = d && d.classList.contains('pk') ? 1 : 0; const h = d && d.classList.contains('here'); x.here = h; });
  S.tiles.forEach(x => { const e = x.top.emissive; const b0 = S.tod === 'night' ? .3 : .42; if (x.pk) e.setRGB(b0 + .3 + Math.sin(t * 6) * .25, b0 + .2, b0 - .1); else if (x.here) { const q = .12 + Math.sin(t * 3) * .08; e.setRGB(b0 + q, b0 + q, b0 + q); } else if (!x.fl) e.setRGB(b0, b0, b0); });
  /* เอฟเฟกต์ */
  S.fx = S.fx.filter(f => { f.a += dt;
    if (f.k === 'fl') { const k = Math.max(0, 1 - f.a / 1.1), p = Math.abs(Math.sin(f.a * 9)) * k; f.t.fl = k > 0; f.t.top.emissive.setRGB(.42 + f.c.r * p * .7, .42 + f.c.g * p * .7, .42 + f.c.b * p * .7); if (k <= 0) f.t.fl = false; return k > 0; }
    if (f.k === 'coin') { f.v.y -= 12 * dt; f.m.position.addScaledVector(f.v, dt); f.m.rotation.x += dt * 9; if (f.a > 1.3) { S.sc.remove(f.m); f.m.geometry.dispose(); return false; } return true; }
    if (f.k === 'pop') { const e = Math.min(1, f.a / .7), s = e < 1 ? f.s * (1 + Math.sin(e * Math.PI) * .35) * (.4 + e * .6) : f.s; f.b.scale.setScalar(s); return e < 1; }
    return false; });
  /* กล้อง: ตามตัวที่กำลังเดิน */
  const follow = mover && msCamOn() && (!S.user || now - S.user > 4000); if (follow) { S.fUntil = now + 1400; S.fp = mover.g.position.clone(); }
  const want = S.fUntil > now && S.fp ? S.fp.clone().setY(.5) : S.home, wd = (S.fUntil > now ? S.fitD * .62 : S.fitD) * S.zoom;
  S.ctgt.lerp(want, Math.min(1, dt * 3)); S.cdist += (wd - S.cdist) * Math.min(1, dt * 3); m3CamPos(S, S.cdist, S.ctgt);
  S.rd.render(S.sc, S.cam); }
function m3Kill(){ const S = M3.S; if (!S) return; M3.S = null; try { S.sc.traverse(o => { if (o.geometry) o.geometry.dispose(); }); S.tiles.forEach(t => t.tex.dispose()); S.rd.dispose(); S.rd.forceContextLoss && S.rd.forceContextLoss(); } catch(e){} if (S.cv.parentElement) S.cv.remove(); }
/* ---------- เชื่อมกับหน้าจอเดิม ---------- */
function ms3Sync(){ if (!gRoot || !S || S.k !== 'ms') return; const Stg = gRoot.querySelector('#msStage'), btn = gRoot.querySelector('#msVw'); if (!Stg) return;
  if (btn) { btn.textContent = ms3Mode && M3.ok !== false ? '2D' : '3D'; btn.onclick = e => { e.stopPropagation(); ms3Mode = !(ms3Mode && M3.ok !== false); if (ms3Mode) M3.ok = null; try { localStorage.setItem('dutyMsReal', ms3Mode ? '1' : '0'); localStorage.setItem('dutyMs2d', '1'); } catch(x){} msView3d = false; Stg.classList.remove('d3'); gSfx('tap'); ms3Sync(); msRelayout(600); }; }
  if (!ms3Mode || M3.ok === false) { Stg.classList.remove('real'); m3Kill(); return; }
  msView3d = false; Stg.classList.remove('d3');
  if (!window.THREE) { dc3Load().then(() => ms3Sync()).catch(() => { M3.ok = false; ms3Sync(); }); return; }
  const asp = Stg.clientHeight / Math.max(1, Stg.clientWidth);
  if (M3.S && (M3.S.cv.parentElement !== Stg || (asp > 1.2) !== M3.S.G.tall)) m3Kill();
  if (!M3.S) { try { M3.S = m3Build(Stg); } catch(e) { console.error(e); M3.ok = false; m3Kill(); ms3Sync(); return; } if (!M3.S) { setTimeout(ms3Sync, 200); return; } M3.ok = true; requestAnimationFrame(m3Loop);
    try { const ro = new ResizeObserver(() => { const s = M3.S; if (!s) return; const w = Stg.clientWidth, h = Stg.clientHeight; if (w < 50 || h < 50) return; if ((h / w > 1.2) !== s.G.tall) { m3Kill(); ms3Sync(); return; } s.rd.setSize(w, h, false); s.cam.aspect = w / h; s.cam.updateProjectionMatrix(); s.cdist = 30; m3Fitcam(s); }); ro.observe(Stg); } catch(e){}
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (M3.S) { M3.S.tiles.forEach(t => { t.key = ''; }); m3Mid(M3.S); m3Sync(M3.S, S.st); } }); }
  Stg.classList.add('real'); M3.S.names = S.names.slice(); m3Sync(M3.S, S.st); }
const msView0 = msView; msView = function(){ msView0(); try { ms3Sync(); } catch(e) { console.error(e); } };
const msFlash0 = msFlash; msFlash = function(i, col, big){ if (M3.S) m3Flash(i, col, big); else msFlash0(i, col, big); };
const msLmFx0 = msLmFx; msLmFx = function(i, k){ if (M3.S) setTimeout(() => m3Pop(i), 60); msLmFx0(i, k); };
const msRollAnim0 = msRollAnim; msRollAnim = function(body, d){ msRollAnim0(body, d); if (d && d[0] && d[0] === d[1]) setTimeout(() => { const o = body.querySelector('.ms-ovl'); if (!o) return; const b = document.createElement('div'); b.className = 'ms-dbl'; b.textContent = 'เบิ้ล!'; o.appendChild(b); gSfx('win'); setTimeout(() => b.remove(), 1500); }, 900); };
/* ---------- หน้าจอขบวนป่วน ---------- */
function bmView(){
  const s = S.st, me = S.me;
  let body = gRoot && gRoot.querySelector('.bm-table') ? gRoot.querySelector('.gm-body') : null;
  if (!body) {
    body = gShell('ขบวนป่วน', S.mode === 'online' ? 'ห้อง ' + S.room : 'เล่นกับบอท', () => { if (S && S.st.winner == null && !confirm('ออกจากเกมนี้ใช่ไหม')) return; hub(); });
    body.innerHTML = `<div class="bm-table"><div class="pc-opps" id="bmOpp"></div>
      <div class="bm-mid"><div class="bm-deck" id="bmDeck"><span class="bm-stack">${svgBm(null)}</span><b id="bmN"></b><small id="bmRisk"></small></div><div class="pc-pile" id="bmPile"></div></div>
      <p class="bm-ev" id="bmEv"></p><p class="pc-msg" id="bmMsg"></p>
      <div class="bm-me" data-seat="${me}"><div class="pc-hand bm-hand" id="bmHand"></div></div>
      <div class="bm-acts" id="bmActs"></div></div>`;
  }
  const alive = s.alive, nm = i => S.names[i] || 'ผู้เล่น ' + (i + 1);
  const order = []; for (let k = 1; k < s.n; k++) order.push((me + k) % s.n);
  body.querySelector('#bmOpp').innerHTML = order.map(i => `<div class="pc-op${s.turn === i && s.winner == null ? ' turn' : ''}${alive[i] ? '' : ' out'}" data-seat="${i}"><span class="pc-oc">${svgBm(null)}<b>${s.hands[i].length}</b></span><small>${gEsc(nm(i))}</small>${!alive[i] ? '<em class="x">ตกรอบ</em>' : s.turn === i && s.left > 1 ? `<em>x${s.left}</em>` : ''}</div>`).join('');
  body.querySelector('#bmN').textContent = s.deck.length + ' ใบ';
  const risk = s.deck.length ? Math.round(BM.bombs(s) / s.deck.length * 100) : 0;
  const rk = body.querySelector('#bmRisk'); rk.textContent = `โอกาสเจอขบวนป่วน ${risk}%`; rk.className = risk >= 30 ? 'hot' : risk >= 15 ? 'warm' : '';
  const pile = body.querySelector('#bmPile');
  if (pile.dataset.seq !== String(s.seq) && s.pile.length) { pile.dataset.seq = s.seq; const top = s.pile[s.pile.length - 1]; const el = document.createElement('div'); el.className = 'pc-top'; el.style.setProperty('--r', ((s.seq * 37) % 20 - 10) + 'deg'); el.innerHTML = svgBm(top); pile.appendChild(el); while (pile.children.length > 3) pile.firstElementChild.remove(); }
  // เหตุการณ์ล่าสุด
  const L = s.last || {}, ev = body.querySelector('#bmEv'), who = L.who != null ? (L.who === me ? 'คุณ' : nm(L.who)) : '';
  ev.textContent = {start:'เริ่มเกม ระวังขบวนป่วนในกองไพ่!', draw:`${who} จั่วไพ่ รอดไป`, see:`${who} แอบดู CCTV`, shuf:`${who} สับรางใหม่ กองไพ่เปลี่ยนหมด`, skip:`${who} พักเบรก ไม่จั่ว`, atk:`${who} ส่งต่อให้ ${L.to === me ? 'คุณ' : nm(L.to)} เล่น 2 ตา`, fav:`${who} ยืมไพ่จาก ${L.to === me ? 'คุณ' : nm(L.to)}`, steal:`${who} จับคู่ขโมยไพ่จาก ${L.to === me ? 'คุณ' : nm(L.to)}`, fixed:`${who} จั่วได้ขบวนป่วน แต่แก้เหตุทัน!`, put:`${who} แอบซ่อนขบวนป่วนกลับเข้ากอง`, out:`${who} จั่วได้ขบวนป่วน ตกรอบ!`}[L.t] || '';
  if (S.bmSeq !== s.seq) { const fresh = S.bmSeq != null; S.bmSeq = s.seq;
    if (fresh) { if (L.t === 'out' || L.t === 'fixed') bmBoom(L.t === 'fixed', L.who === me); else if (L.t === 'shuf') gSfx('tap'); else gSfx('pop'); }
    if (fresh && S.mode === 'bot') botReact(L);
    if (L.t === 'see' && L.who === me && fresh) bmPeek(s.deck.slice(0, 3));
  }
  // มือเรา
  const myTurn = s.turn === me && s.winner == null && !s.place && alive[me];
  const hand = s.hands[me] || [], sel = S.bmSel || (S.bmSel = []);
  S.bmSel = sel.filter(id => hand.some(c => c.id === id));
  const had = S.handIds || new Set(); let ni = 0;
  const hd = body.querySelector('#bmHand');
  hd.innerHTML = hand.map(c => { const nw = !had.has(c.id); return `<button type="button" class="pc-c bm-c${S.bmSel.includes(c.id) ? ' sel' : ''}${nw ? ' new' : ''}" data-bid="${c.id}" style="--i:${nw ? ni++ : 0};--n:${hand.length}" aria-label="${c.k === 'chr' ? BM_CHAR[c.c].n : BM_KIND[c.k].t}">${svgBm(c)}</button>`; }).join('');
  S.handIds = new Set(hand.map(c => c.id));
  hd.querySelectorAll('[data-bid]').forEach(b => b.onclick = () => { const id = +b.dataset.bid, c = hand.find(x => x.id === id);
    if (!myTurn) { bmInfo(c); return; }
    if (c.k === 'fix' || c.k === 'boom') { bmInfo(c); return; }
    if (c.k === 'chr') { const i = S.bmSel.indexOf(id); if (i >= 0) S.bmSel.splice(i, 1); else { S.bmSel = S.bmSel.filter(x => { const y = hand.find(z => z.id === x); return y && y.k === 'chr' && y.c === c.c; }).slice(-1); S.bmSel.push(id); } }
    else S.bmSel = S.bmSel[0] === id ? [] : [id];
    gSfx('tap'); bmView(); });
  // ปุ่ม
  const acts = body.querySelector('#bmActs'), selC = S.bmSel.map(id => hand.find(c => c.id === id));
  let btn = '';
  if (s.place && s.place.who === me) btn = '';
  else if (myTurn) {
    if (selC.length === 1 && selC[0].k !== 'chr') btn += `<button type="button" class="gm-btn main" data-use>ใช้การ์ด ${BM_KIND[selC[0].k].t}</button>`;
    else if (selC.length === 2) btn += `<button type="button" class="gm-btn main" data-use>จับคู่ ${BM_CHAR[selC[0].c].n} ขโมยไพ่</button>`;
    else if (selC.length === 1) btn += `<p class="bm-tip">เลือก ${BM_CHAR[selC[0].c].n} อีก 1 ใบ เพื่อจับคู่</p>`;
    btn += `<button type="button" class="gm-btn bm-draw" data-draw>จั่วไพ่ จบตา${s.left > 1 ? ` (เหลือ ${s.left} ตา)` : ''}</button>`;
  }
  btn += `<div class="bm-row"><button type="button" class="bm-say" data-hp>วิธีเล่น</button><button type="button" class="bm-say" data-say aria-label="ส่งคำชมหรือคำแซว"><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z" fill="currentColor"/></svg>แซว</button></div>`;
  acts.innerHTML = btn; acts.querySelector('[data-hp]').onclick = () => openHelp('bm');
  const use = acts.querySelector('[data-use]'); if (use) use.onclick = () => {
    const ids = S.bmSel.slice(), c0 = selC[0], needT = ids.length === 2 || c0.k === 'fav';
    const go = t => { const ns = BM.play(S.st, me, ids, t); S.bmSel = []; if (ns) commit(ns); else gToast('ใช้การ์ดนี้ไม่ได้'); };
    if (needT) pickTarget(go); else go();
  };
  const dr = acts.querySelector('[data-draw]'); if (dr) dr.onclick = () => { S.bmSel = []; const ns = BM.draw(S.st, me); if (ns) commit(ns); };
  acts.querySelector('[data-say]').onclick = sayMenu;
  if (s.place && s.place.who === me && !gRoot.querySelector('.bm-put')) setTimeout(bmPut, 1300);
  body.querySelector('#bmMsg').textContent = s.winner != null ? '' : !alive[me] ? 'คุณตกรอบแล้ว ดูเพื่อนเล่นต่อได้' : s.place ? (s.place.who === me ? 'เลือกที่ซ่อนขบวนป่วน' : `${nm(s.place.who)} กำลังซ่อนขบวนป่วน`) : myTurn ? 'ตาของคุณ ใช้การ์ดก่อนก็ได้ แล้วจั่ว 1 ใบเพื่อจบตา' : `ตาของ ${nm(s.turn)}`;
  if (s.winner != null) endPop(); else scheduleBot();
}
function bmInfo(c){ const t = c.k === 'chr' ? BM_CHAR[c.c].n + ' จับคู่ 2 ใบเหมือนกันเพื่อขโมยไพ่เพื่อน' : BM_KIND[c.k].t + ': ' + BM_KIND[c.k].s + (c.k === 'fix' ? ' ใช้เองอัตโนมัติตอนจั่วได้ขบวนป่วน' : ''); gToast(t); }
function bmBoom(saved, mine){
  const b = document.createElement('div'); b.className = 'bm-boom' + (saved ? ' ok' : '');
  b.innerHTML = `<div class="bm-bc">${svgBm({k:saved ? 'fix' : 'boom'})}</div><b>${saved ? 'แก้เหตุทัน!' : 'ขบวนป่วน!'}</b>`;
  document.body.appendChild(b); gVib(saved ? [40, 40, 40] : [200, 80, 200]); gSfx(saved ? 'win' : 'pop');
  if (!saved && gRoot) { gRoot.classList.add('bm-shake'); setTimeout(() => gRoot && gRoot.classList.remove('bm-shake'), 600); }
  setTimeout(() => b.remove(), 1700);
}
function bmPeek(cards){
  const b = document.createElement('div'); b.className = 'gm-end';
  b.innerHTML = `<div class="gm-endc"><b>ภาพจาก CCTV</b><small>ไพ่ 3 ใบบนกอง ใบซ้ายคือใบที่จะจั่วต่อไป</small><div class="bm-peek">${cards.length ? cards.map((c, i) => `<i style="--i:${i}">${svgBm(c)}</i>`).join('') : '<p>กองไพ่หมดแล้ว</p>'}</div><button type="button" class="gm-btn main" data-ok>จำไว้แล้ว</button></div>`;
  gRoot.appendChild(b); b.querySelector('[data-ok]').onclick = () => b.remove();
}
function bmPut(){
  if (!S || !S.st.place || S.st.place.who !== S.me) return;
  const n = S.st.deck.length, b = document.createElement('div'); b.className = 'gm-end bm-put';
  const opts = [['0', 'บนสุด (คนถัดไปจั่วเลย)'], ['1', 'ใบที่ 2'], ['2', 'ใบที่ 3'], ['bottom', 'ล่างสุด'], ['rand', 'สุ่มที่ไหนก็ได้']].filter(([v]) => !/^\d$/.test(v) || +v <= n);
  b.innerHTML = `<div class="gm-endc">${svgBm({k:'boom'})}<b>ซ่อนขบวนป่วนกลับเข้ากอง</b><small>คนอื่นไม่เห็นว่าคุณซ่อนไว้ตรงไหน</small><div class="bm-opts">${opts.map(([v, t]) => `<button type="button" class="gm-btn" data-pos="${v}">${t}</button>`).join('')}</div></div>`;
  gRoot.appendChild(b);
  b.querySelectorAll('[data-pos]').forEach(x => x.onclick = () => { b.remove(); const ns = BM.putBack(S.st, S.me, x.dataset.pos); if (ns) commit(ns); });
}
function pickTarget(cb){
  const s = S.st, ok = s.alive.map((a, i) => a && i !== S.me && s.hands[i].length ? i : -1).filter(i => i >= 0);
  if (!ok.length) { gToast('ไม่มีใครมีไพ่ให้เอา'); return; }
  const b = document.createElement('div'); b.className = 'gm-end';
  b.innerHTML = `<div class="gm-endc"><b>เลือกเพื่อน</b><div class="bm-opts">${ok.map(i => `<button type="button" class="gm-btn" data-t="${i}">${gEsc(S.names[i] || 'ผู้เล่น ' + (i + 1))} (${s.hands[i].length} ใบ)</button>`).join('')}<button type="button" class="gm-btn" data-x>ยกเลิก</button></div></div>`;
  gRoot.appendChild(b);
  b.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { b.remove(); cb(+x.dataset.t); });
  b.querySelector('[data-x]').onclick = () => b.remove();
}
/* ---------- ประโยคชม แซว ---------- */
function sayMenu(){
  if (!gRoot || gRoot.querySelector('.say-sheet')) return;
  const b = document.createElement('div'); b.className = 'gm-end say-sheet';
  b.innerHTML = `<div class="gm-endc say-c"><b>ส่งคำพูด</b>${Object.entries(SAYS).map(([g, L]) => `<h4>${g}</h4><div class="say-chips">${L.map(t => `<button type="button" data-st="${gEsc(t)}">${gEsc(t)}</button>`).join('')}</div>`).join('')}<button type="button" class="gm-btn" data-x>ปิด</button></div>`;
  gRoot.appendChild(b);
  b.onclick = e => { if (e.target === b) b.remove(); };
  b.querySelector('[data-x]').onclick = () => b.remove();
  b.querySelectorAll('[data-st]').forEach(x => x.onclick = () => { b.remove(); doSay(x.dataset.st); });
}
let sayAt = 0;
function doSay(t){
  if (Date.now() - sayAt < 1500) { gToast('รอแป๊บนึงค่อยส่งใหม่นะ'); return; } sayAt = Date.now();
  showSay(S.me, t);
  if (S.mode === 'online' && fb) { S.saySeq = Date.now(); fb.X.updateDoc(S.ref, {say:{seq:S.saySeq, i:S.me, t}}).catch(() => {}); }
  else if (S.mode === 'bot' && /^stk:/.test(t)) { const n = S.names.length, w = 1 + Math.floor(Math.random() * (n - 1)), K = Object.keys(PC_STK), back = {laugh:['laugh', 'cool'], cry:['laugh', 'sorry'], angry:['sorry', 'laugh'], sorry:['cool', 'laugh'], cool:['wow', 'angry'], wow:['cool', 'laugh']}[t.slice(4)] || K; setTimeout(() => showSay(w, 'stk:' + back[Math.floor(Math.random() * back.length)]), 1100); }
  else if (S.mode === 'bot' && Math.random() < .6) { const n = S.names.length, w = 1 + Math.floor(Math.random() * (n - 1)), pool = /เก่ง|เทพ|คารวะ|สวย|ฉลาด|ดีมาก/.test(t) ? ['ขอบคุณจ้า','เขินเลย','ก็แค่โชค'] : /สวัสดี|บาย|ขอบคุณที่เล่น/.test(t) ? ['สวัสดีจ้า','เล่นกันต่อ!'] : ['เดี๋ยวเจอดี','ใจเย็นๆ','ฮึ่ยยย','ไม่กลัวหรอก']; setTimeout(() => showSay(w, pool[Math.floor(Math.random() * pool.length)]), 1200); }
}
function showSay(seat, t){
  if (!gRoot) return;
  let host = gRoot.querySelector(`[data-seat="${seat}"]`);
  if (!host) host = gRoot.querySelector('.gm-body');
  const r = host.getBoundingClientRect(), b = document.createElement('div'); b.className = 'say-bub';
  if (/^stk:/.test(t) && typeof pcStkSvg === 'function') { b.classList.add('stk'); b.innerHTML = pcStkSvg(t.slice(4), CARD_COL[seat % 4]) + `<span>${gEsc((PC_STK[t.slice(4)] || {}).n || '')}</span>`; } else
  b.textContent = t; b.style.left = Math.max(70, Math.min(window.innerWidth - 70, r.left + r.width / 2)) + 'px'; b.style.top = Math.max(70, r.top) + 'px';
  document.body.appendChild(b); gSfx('tap'); setTimeout(() => b.remove(), 2800);
}
function botReact(L){
  if (!S || S.mode !== 'bot' || Math.random() > .55) return;
  const n = S.names.length, pick = a => a[Math.floor(Math.random() * a.length)];
  let w = null, t = null;
  if (L.t === 'out' && L.who !== 0) { w = L.who; t = pick(BOT_SAY.out); }
  else if (L.t === 'fixed' && L.who !== 0) { w = L.who; t = pick(BOT_SAY.fixed); }
  else if ((L.t === 'atk' || L.t === 'steal' || L.t === 'fav') && L.to != null && L.to !== 0) { w = L.to; t = pick(L.t === 'atk' ? BOT_SAY.atk : BOT_SAY.steal); }
  else if (L.t === 'out' && L.who === 0) { w = 1 + Math.floor(Math.random() * (n - 1)); t = pick(BOT_SAY.lose); }
  if (w != null && t) setTimeout(() => showSay(w, t), 900);
}
/* ---------- ออนไลน์ด้วย Firebase ---------- */
const FB_CONFIG = {apiKey:'AIzaSyD8S3pdhGmhB2PrT7kZKeXIdxoNbMKG0YE', authDomain:'duty-games.firebaseapp.com', projectId:'duty-games', storageBucket:'duty-games.firebasestorage.app', messagingSenderId:'121839324257', appId:'1:121839324257:web:5550b8c708d92322316e20'};
const APP_URL = 'https://adesan1978-ctrl.github.io/Duty/';
let fb = null, fbLoading = null;
function fbReady(){
  if (fb) return Promise.resolve(fb);
  if (!fbLoading) fbLoading = new Promise((ok, no) => {
    const go = () => { try {
      const X = window.FBX, app = X.initializeApp(FB_CONFIG, (() => { try { return sessionStorage.getItem('gmApp') || 'duty-games'; } catch(e) { return 'duty-games'; } })()), auth = X.getAuth(app), db = X.getFirestore(app);
      X.onAuthStateChanged(auth, u => { if (u) { fb = {X, auth, db, uid:u.uid}; ok(fb); } });
      X.signInAnonymously(auth).catch(no);
    } catch(e) { no(e); } };
    if (window.FBX) go(); else { const s = document.createElement('script'); s.src = 'games-fb.js?v=2'; s.onload = go; s.onerror = no; document.head.appendChild(s); }
  });
  return fbLoading.catch(e => { fbLoading = null; throw e; });
}
const CODE_CH = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const newCode = () => Array.from({length:5}, () => CODE_CH[Math.floor(Math.random() * CODE_CH.length)]).join('');
function busy(body, t){ body.innerHTML = `<div class="gm-busy"><span class="gm-spin"></span><p>${gEsc(t)}</p></div>`; }
function netErr(e){ console.warn(e); gToast('ต่ออินเทอร์เน็ตไม่ได้ ลองใหม่อีกครั้ง'); }
/* ถามยืนยันชื่อก่อนเข้าห้องออนไลน์ (เปิดลิงก์จาก LINE อาจจำรหัสคนอื่นไว้) */
function askName(go){
  const b = document.createElement('div'); b.className = 'gm-end gm-nm';
  const draw = edit => { b.innerHTML = `<div class="gm-endc"><b>เข้าเล่นในชื่อนี้ใช่ไหม</b>${edit ? `<input class="gm-nmin" maxlength="20" value="${gEsc(myName())}" aria-label="ชื่อในเกม"><p>ชื่อนี้ใช้เฉพาะในเกม แอปจะจำไว้ในเครื่องนี้</p><button type="button" class="gm-btn main" data-save>ใช้ชื่อนี้ เข้าห้องเลย</button>` : `<p class="gm-nmb">${gEsc(myName())}</p><button type="button" class="gm-btn main" data-ok>ใช่ เข้าห้องเลย</button><button type="button" class="gm-btn" data-edit>ไม่ใช่ เปลี่ยนชื่อ</button>`}</div>`;
    const ok = b.querySelector('[data-ok]'); if (ok) ok.onclick = () => { b.remove(); go(); };
    const ed = b.querySelector('[data-edit]'); if (ed) ed.onclick = () => { draw(true); const i = b.querySelector('input'); i.focus(); i.select(); };
    const sv = b.querySelector('[data-save]'); if (sv) sv.onclick = () => { const v = b.querySelector('input').value.trim(); if (!v) { gToast('ใส่ชื่อก่อนนะ'); return; } try { localStorage.setItem('dutyGameName', v.slice(0, 20)); } catch(e){} b.remove(); go(); };
  };
  draw(false); (gRoot || document.body).appendChild(b);
}
async function hostRoom(k, ok){
  if (!ok) return askName(() => hostRoom(k, true));
  const body = gShell(GAMES[k].t, 'สร้างห้องออนไลน์', () => menu(k)); busy(body, 'กำลังสร้างห้อง...');
  try {
    const {X, db, uid} = await fbReady(); let code, ref;
    for (let t = 0; t < 5; t++) { code = newCode(); ref = X.doc(db, 'rooms', code); const s = await X.getDoc(ref); if (!s.exists()) break; }
    await X.setDoc(ref, {type:k, host:uid, uids:[uid], names:[myName()], status:'wait', max:GAMES[k].n, st:'', ver:0, created:X.serverTimestamp()});
    enterRoom(code);
  } catch(e) { netErr(e); menu(k); }
}
function joinForm(pref){
  const body = gShell('เข้าห้องเพื่อน', 'ใส่รหัสห้อง 5 ตัวที่เพื่อนส่งมา', hub);
  body.innerHTML = `<div class="gm-joinf"><input id="gmCode" maxlength="5" autocomplete="off" autocapitalize="characters" inputmode="text" placeholder="เช่น K7PQ2" value="${gEsc(pref || '')}" aria-label="รหัสห้อง"><button type="button" class="gm-btn main" id="gmGo">เข้าห้อง</button></div>`;
  const inp = body.querySelector('#gmCode'); inp.focus();
  inp.oninput = () => { inp.value = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); };
  body.querySelector('#gmGo').onclick = () => { const c = inp.value.trim(); if (c.length !== 5) { gToast('รหัสห้องมี 5 ตัว'); return; } joinRoom(c); };
}
async function joinRoom(code, ok){
  if (!ok) { if (!gRoot) hub(); return askName(() => joinRoom(code, true)); }
  const body = gShell('เข้าห้องเพื่อน', 'ห้อง ' + code, hub); busy(body, 'กำลังเข้าห้อง...');
  try {
    const {X, db, uid} = await fbReady(), ref = X.doc(db, 'rooms', code);
    await X.runTransaction(db, async tx => {
      const s = await tx.get(ref); if (!s.exists()) throw new Error('nf');
      const d = s.data(); if (d.uids.includes(uid)) return;
      if (d.status !== 'wait') throw new Error('started'); if (d.uids.length >= d.max) throw new Error('full');
      tx.update(ref, {uids:d.uids.concat(uid), names:d.names.concat(myName())});
    });
    enterRoom(code);
  } catch(e) {
    const m = {nf:'ไม่เจอห้องนี้ ลองเช็ครหัสอีกที', started:'ห้องนี้เริ่มเล่นไปแล้ว', full:'ห้องนี้เต็มแล้ว'}[e.message];
    if (m) { gToast(m); joinForm(code); } else { netErr(e); joinForm(code); }
  }
}
function enterRoom(code){
  if (unsub) { unsub(); unsub = null; }
  const {X, db, uid} = fb, ref = X.doc(db, 'rooms', code);
  S = {mode:'online', room:code, ref, me:-1, names:[], host:false, st:null, k:null, ver:0, saySeq:undefined};
  unsub = X.onSnapshot(ref, snap => {
    if (!S || S.room !== code) return;
    if (!snap.exists()) { gToast('เจ้าของห้องปิดห้องแล้ว'); hub(); return; }
    const d = snap.data(); S.k = d.type; S.names = d.names; S.me = d.uids.indexOf(uid); S.host = d.host === uid; S.ver = d.ver; S.uids = d.uids;
    if (S.me < 0) { gToast('ไม่ได้อยู่ในห้องนี้'); hub(); return; }
    if (S.saySeq === undefined) S.saySeq = d.say ? d.say.seq : null;
    else if (d.say && d.say.seq !== S.saySeq) { S.saySeq = d.say.seq; if (d.say.i !== S.me) setTimeout(() => showSay(d.say.i, d.say.t), 50); }
    if (d.status === 'wait' || !d.st) { S.st = null; waitRoom(d); return; }
    const ns = JSON.parse(d.st);
    if (S.st && S.st.winner != null && ns.winner == null) { const e = gRoot && gRoot.querySelector('.gm-end'); if (e) e.remove(); if (gRoot) { const P = gRoot.querySelector('#gbP'); if (P) P.innerHTML = ''; } S.animSeq = null; }
    if (S.st && JSON.stringify(S.st) === d.st) return;
    S.st = ns; S.sel = null; play();
  }, e => { netErr(e); });
}
function waitRoom(d){
  const k = d.type, g = GAMES[k], body = gShell(g.t, 'ห้องรอเพื่อน', () => leaveRoom());
  const link = APP_URL + '?room=' + S.room, txt = `มา${k === 'dc' && typeof dcTradeMode !== 'undefined' && dcTradeMode ? 'แลกการ์ด' : 'เล่น' + g.t}กับ ${myName()} ในแอป Duty กันเถอะ รหัสห้อง ${S.room}\n${link}`;
  const enough = d.uids.length >= 2;
  body.innerHTML = `<div class="gw-code"><small>รหัสห้อง</small><b>${S.room}</b><span>ส่งรหัสหรือลิงก์นี้ให้เพื่อน</span></div>
    <div class="gw-share"><a class="gm-btn line" href="https://line.me/R/share?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">ส่งทาง LINE</a><button type="button" class="gm-btn" data-copy>คัดลอกลิงก์</button></div>
    <h3 class="gw-h">ผู้เล่นในห้อง ${d.uids.length}/${d.max}</h3>
    <div class="gw-seats">${Array.from({length:d.max}, (_, i) => `<div class="gw-seat${d.names[i] ? ' on' : ''}"><span>${d.names[i] ? (k === 'ms' ? msToken(i) : k === 'pc' ? svgCard({c:i % 4, v:i + 1}) : k === 'dc' ? dcBack() : k === 'bm' ? svgBm({k:['fix','see','atk','skip','shuf'][i]}) : k === 'ck' ? svgChecker(i, false) : svgMakruk('K', i)) : ''}</span><b>${d.names[i] ? gEsc(d.names[i]) + (i === 0 ? ' (เจ้าของห้อง)' : '') : 'ว่าง'}</b></div>`).join('')}</div>
    ${S.host ? `<button type="button" class="gm-btn main" data-start${enough ? '' : ' disabled'}>${enough ? 'เริ่มเกม' : 'รอเพื่อนเข้าห้อง...'}</button>` : '<p class="gm-note">รอเจ้าของห้องกดเริ่มเกม</p>'}`;
  body.querySelector('[data-copy]').onclick = async () => { try { await navigator.clipboard.writeText(link); gToast('คัดลอกลิงก์แล้ว'); } catch(e) { prompt('คัดลอกลิงก์นี้', link); } };
  const sb = body.querySelector('[data-start]'); if (sb) sb.onclick = async () => {
    if (d.uids.length < 2) return; sb.disabled = true;
    const st0 = newState(k, d.uids.length);
    try { await fb.X.updateDoc(S.ref, {status:'play', st:JSON.stringify(st0), ver:(d.ver || 0) + 1}); } catch(e) { netErr(e); sb.disabled = false; }
  };
}
async function leaveRoom(){
  const R = S; if (unsub) { unsub(); unsub = null; }
  try { if (R && R.host && fb) await fb.X.deleteDoc(R.ref); } catch(e){}
  hub();
}
async function pushState(ns){
  const {X, db} = fb, ref = S.ref, v = S.ver;
  S.st = ns; S.sel = null; play();   // แสดงทันที แล้วค่อยส่งขึ้นเซิร์ฟเวอร์
  try {
    await X.runTransaction(db, async tx => { const s = await tx.get(ref); if (!s.exists()) throw new Error('gone'); if (s.data().ver !== v) throw new Error('stale'); tx.update(ref, {st:JSON.stringify(ns), ver:v + 1}); });
  } catch(e) { if (e.message === 'stale') gToast('ตานี้มีคนเดินไปก่อนแล้ว'); else netErr(e); }
}
async function restartOnline(){
  const st0 = newState(S.k, S.names.length);
  try { await fb.X.updateDoc(S.ref, {st:JSON.stringify(st0), ver:S.ver + 1}); } catch(e) { netErr(e); }
}
window.openGames = function(join){ if (join) joinRoom(String(join).toUpperCase()); else hub(); };
})();
(function(){
  const css = `
html.gm-lock,html.gm-lock body{overflow:hidden}
.gm-root{position:fixed;inset:0;z-index:9000;overflow-y:auto;background:radial-gradient(120% 60% at 50% 0%,#FFE9F2,#FFF7EE 55%,#F3F7FF);color:#3B2340;padding-bottom:calc(24px + env(safe-area-inset-bottom));animation:gmIn .3s ease both}
@keyframes gmIn{from{opacity:0;transform:translateY(12px)}}
.gm-top{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:12px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:#FFF4F8f0;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 1px 0 #F3C7D9}
.gm-top b{display:block;font:700 19px var(--head,inherit);color:#7A1F48}.gm-top small{font-size:13px;color:#7B6475}
.gm-x{width:44px;height:44px;border-radius:14px;border:1.5px solid #F3C7D9;background:#fff;color:#B0296F;display:grid;place-items:center;cursor:pointer}.gm-x svg{width:22px;height:22px}
.gm-body{max-width:520px;margin:0 auto;padding:12px 16px}
.gm-note{text-align:center;font-size:13px;color:#7B6475;margin:16px 4px 0;line-height:1.55}
.gm-btn{display:block;width:100%;margin-top:10px;padding:13px 16px;border-radius:16px;border:1.5px solid #F3C7D9;background:#fff;color:#7A1F48;font:700 15.5px var(--head,inherit);cursor:pointer;text-align:center;text-decoration:none;box-shadow:0 3px 0 #F3C7D9}
.gm-btn:active{transform:translateY(2px);box-shadow:0 1px 0 #F3C7D9}
.gm-btn.main{background:linear-gradient(135deg,#F48BB4,#E0699B);color:#fff;border-color:#C94C84;box-shadow:0 4px 0 #B03C72}
.gm-btn.line{background:#06C755;color:#fff;border-color:#05A847;box-shadow:0 4px 0 #04913D}
.gm-btn.sm{display:inline-block;width:auto;padding:9px 18px;font-size:14px}
.gm-btn[disabled]{opacity:.55}
.gh-list{display:grid;gap:12px}
.gh-card{display:flex;align-items:center;gap:14px;text-align:left;padding:14px;border-radius:22px;border:1.5px solid #F3C7D9;background:#fff;cursor:pointer;color:#3B2340;box-shadow:0 4px 0 #F3C7D9;transition:transform .15s}
.gh-card:active{transform:scale(.98)}
.gh-card b{display:block;font:700 18px var(--head,inherit);color:#7A1F48}.gh-card small{font-size:13.5px;color:#6B5566}
.gh-art{width:76px;height:76px;flex:0 0 auto;display:grid;place-items:center;border-radius:18px;background:#FFF1F6;animation:gmBob 3s ease-in-out infinite}
.gh-mk .gh-art{background:#EAF4FF}.gh-pc .gh-art{background:#FFF7DC}
.gh-art .gp-svg{width:62px;height:62px}
.gh-fan{position:relative;width:62px;height:66px}.gh-fan i{position:absolute;left:14px;top:2px;width:36px;transform-origin:50% 110%;transform:rotate(calc((var(--i) - 1) * 16deg))}.gh-fan .gc-svg{width:100%;display:block;filter:drop-shadow(0 2px 3px #0002)}
@keyframes gmBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.gm-join{display:block;margin:16px auto 0;padding:10px 16px;border-radius:14px;border:1.5px dashed #E0699B;background:none;color:#B0296F;font:600 14.5px var(--head,inherit);cursor:pointer}
.gm-hero{display:grid;place-items:center;margin:2px 0 6px}.gm-hero .gp-svg{width:110px;height:110px;animation:gmBob 3s ease-in-out infinite}.gm-hero .gh-fan{transform:scale(1.6);margin:20px 0}
.gm-mode{background:#fff;border:1.5px solid #F3C7D9;border-radius:20px;padding:14px;margin-top:12px}
.gm-mode.on{background:linear-gradient(135deg,#fff,#FFF1F6)}
.gm-mode h3{margin:0;font:700 16.5px var(--head,inherit);color:#7A1F48}.gm-mode p{margin:4px 0 0;font-size:13.5px;color:#6B5566}
.gm-lv{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}.gm-lv button{flex:1;min-width:64px;padding:9px 6px;border-radius:12px;border:1.5px solid #F3C7D9;background:#fff;color:#7A1F48;font:600 14px var(--head,inherit);cursor:pointer}
.gm-lv button.on{background:#E0699B;color:#fff;border-color:#C94C84}
.gm-busy{display:grid;place-items:center;gap:10px;padding:60px 0;color:#7A1F48}
.gm-spin{width:42px;height:42px;border-radius:50%;border:4px solid #F3C7D9;border-top-color:#E0699B;animation:gmSpin 1s linear infinite}
@keyframes gmSpin{to{transform:rotate(360deg)}}
.gm-joinf{display:grid;gap:8px;margin-top:20px}
.gm-joinf input{text-align:center;font:800 34px Georgia,var(--head,inherit);letter-spacing:8px;padding:14px;border-radius:18px;border:2px solid #F3C7D9;background:#fff;color:#7A1F48;text-transform:uppercase}
.gw-code{text-align:center;background:#fff;border:2px dashed #E0699B;border-radius:22px;padding:16px;margin-top:6px}
.gw-code small{display:block;color:#6B5566;font-size:13px}.gw-code b{display:block;font:900 44px Georgia,var(--head,inherit);letter-spacing:8px;color:#B0296F}.gw-code span{font-size:13px;color:#6B5566}
.gw-share{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.gw-h{font:700 16px var(--head,inherit);color:#7A1F48;margin:18px 2px 8px}
.gw-seats{display:grid;gap:8px}
.gw-seat{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:16px;background:#ffffffaa;border:1.5px dashed #E8C8D6;color:#9B8794}
.gw-seat.on{background:#fff;border-style:solid;color:#3B2340;animation:gmPop .4s cubic-bezier(.3,1.5,.5,1)}
.gw-seat span{width:42px;height:42px;display:grid;place-items:center}.gw-seat .gp-svg{width:42px;height:42px}.gw-seat .gc-svg{width:28px}
.gw-seat b{font:600 15px var(--head,inherit)}
@keyframes gmPop{from{transform:scale(.85);opacity:0}}
/* กระดาน */
.gb-bar{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:16px;background:#fff;border:1.5px solid #F0DCE5;transition:all .3s}
.gb-bar.turn{border-color:#E0699B;box-shadow:0 0 0 3px #F9C6DC}
.gb-bar b{display:block;font:700 15px var(--head,inherit);color:#3B2340}.gb-bar small{font-size:12.5px;color:#6B5566}
.gb-bar em{margin-left:auto;font-style:normal;font:700 12px var(--head,inherit);color:#fff;background:#E0699B;border-radius:99px;padding:4px 10px;animation:gmBob 1.4s ease-in-out infinite}
.gb-av{width:40px;height:40px}.gb-av .gp-svg{width:40px;height:40px}
.gb-wrap{margin:10px 0}
.gb-board{position:relative;display:grid;grid-template-columns:repeat(8,1fr);aspect-ratio:1;border-radius:14px;overflow:hidden;border:5px solid #C98A5A;box-shadow:0 8px 0 #A86C40,0 14px 24px #0002;background:#F6E1C3}
.gb-board.mk{background:#F7E7CC;border-color:#B07A4E}
.gb-sq{position:relative;cursor:pointer}
.gb-board.ck .gb-sq{background:#FCEBD5}.gb-board.ck .gb-sq.dk{background:#D9A877}
.gb-board.mk .gb-sq{box-shadow:inset 0 0 0 .5px #B07A4E88}
.gb-sq.last::before{content:'';position:absolute;inset:0;background:#FFE36E66}
.gb-sq.can::after{content:'';position:absolute;inset:8%;border-radius:50%;box-shadow:0 0 0 3px #FF7FA8;animation:gmPulse 1s ease-in-out infinite}
.gb-sq.tgt::after{content:'';position:absolute;left:36%;top:36%;width:28%;height:28%;border-radius:50%;background:#E0699B;opacity:.75;animation:gmPulse 1s ease-in-out infinite}
.gb-sq.tcap::after{left:8%;top:8%;width:84%;height:84%;background:none;box-shadow:inset 0 0 0 4px #FF4F8B;opacity:1}
@keyframes gmPulse{0%,100%{transform:scale(.9)}50%{transform:scale(1.06)}}
.gb-pcs{position:absolute;inset:0;pointer-events:none}
.gb-pc{position:absolute;left:0;top:0;width:12.5%;height:12.5%;transition:transform .32s cubic-bezier(.3,1.2,.5,1),opacity .4s;pointer-events:none}
.gb-in{width:100%;height:100%;padding:4%;box-sizing:border-box;animation:gmIdle 3.4s ease-in-out infinite;animation-delay:calc(var(--d,0) * 1s)}
.gb-pc .gp-svg{width:100%;height:100%;display:block}
.gb-pc.mine .gb-in{animation:gmIdle 1.8s ease-in-out infinite}
.gb-pc.sel .gb-in{animation:gmHop .5s ease-in-out infinite;filter:drop-shadow(0 0 6px #FF7FA8)}
.gb-pc.chk .gb-in{filter:drop-shadow(0 0 7px #FF2E63);animation:gmShake .4s ease-in-out infinite}
.gb-pc.gone{opacity:0;transform-origin:center}.gb-pc.gone .gb-in{animation:gmPoof .45s ease-in forwards}
.gb-pc.no .gb-in{animation:gmShake .35s}
.gb-pc.promo .gb-in{animation:gmPromo .9s ease}
@keyframes gmIdle{0%,100%{transform:translateY(0)}50%{transform:translateY(-3%)}}
@keyframes gmHop{0%,100%{transform:translateY(0) scale(1.06)}50%{transform:translateY(-14%) scale(1.1)}}
@keyframes gmShake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6%)}75%{transform:translateX(6%)}}
@keyframes gmPoof{to{transform:scale(1.6) rotate(20deg);opacity:0}}
@keyframes gmPromo{0%{transform:scale(1)}40%{transform:scale(1.4) rotate(-10deg)}100%{transform:scale(1)}}
.gp-twk{animation:gmTw 1.6s ease-in-out infinite}@keyframes gmTw{0%,100%{opacity:.3}50%{opacity:1}}
.gb-msg{text-align:center;font:600 15px var(--head,inherit);color:#7A1F48;min-height:22px;margin:10px 0 0}
.gb-acts{text-align:center}
.gm-end{position:absolute;inset:0;z-index:8;display:grid;place-items:center;background:#3B234055;padding:20px;animation:gmIn .3s ease both}
.gm-endc{width:100%;max-width:320px;background:#fff;border-radius:26px;padding:20px;text-align:center;box-shadow:0 20px 50px #0004;animation:gmPop .45s cubic-bezier(.3,1.5,.5,1)}
.gm-endc .gp-svg{width:110px;height:110px}.gm-endc .gc-svg{width:80px}
.gm-endc b{display:block;font:800 22px var(--head,inherit);color:#7A1F48;margin:6px 0}.gm-endc small{color:#6B5566}
/* ไพ่ */
.pc-table{display:flex;flex-direction:column;gap:10px;min-height:calc(100vh - 110px)}
.pc-opps{display:flex;justify-content:center;gap:8px;flex-wrap:wrap}
.pc-op{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 10px;border-radius:16px;background:#fff;border:1.5px solid #F0DCE5;min-width:64px;transition:all .3s}
.pc-op.turn{border-color:#E0699B;box-shadow:0 0 0 3px #F9C6DC;transform:translateY(-3px)}
.pc-oc{position:relative;width:30px}.pc-oc .gc-svg{width:100%;display:block}
.pc-oc b{position:absolute;right:-12px;bottom:-4px;background:#7A1F48;color:#fff;border-radius:99px;font:700 12px var(--head,inherit);padding:2px 7px}
.pc-op small{font:600 12.5px var(--head,inherit);color:#3B2340;max-width:76px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pc-op em{position:absolute;top:-10px;right:-6px;font-style:normal;font:800 11px var(--head,inherit);color:#fff;background:#FF4F8B;border-radius:99px;padding:2px 7px;animation:gmBob 1s infinite}
.pc-mid{display:flex;align-items:center;justify-content:center;gap:22px;padding:14px 0;margin:4px 0;border-radius:24px;background:radial-gradient(#ffffff,#FDEFF5)}
.pc-deck{position:relative;width:76px;border:0;background:none;padding:0;cursor:pointer;filter:drop-shadow(3px 3px 0 #E8B5CB) drop-shadow(6px 6px 0 #F3D2E0)}
.pc-deck .gc-svg{width:100%;display:block}
.pc-deck.ok{animation:gmBob 1.2s ease-in-out infinite}
.pc-deck span{position:absolute;left:50%;bottom:-20px;transform:translateX(-50%);font:600 11.5px var(--head,inherit);color:#6B5566}
.pc-pile{position:relative;width:92px;aspect-ratio:100/146}
.pc-top{position:absolute;inset:0;transform:rotate(var(--r));animation:pcLand .4s cubic-bezier(.3,1.4,.5,1)}
.pc-top .gc-svg{width:100%;display:block;filter:drop-shadow(0 4px 8px #0003)}
@keyframes pcLand{from{transform:translateY(120px) rotate(0) scale(.8);opacity:0}}
.pc-dir{display:flex;flex-direction:column;align-items:center;gap:4px}.pc-dir small{font:600 12px var(--head,inherit);color:#3B2340}
.pc-ring{width:44px;height:44px;border-radius:50%;background:var(--c);display:grid;place-items:center;box-shadow:inset 0 0 0 4px #fff,0 2px 6px #0002}
.pc-ring i{font-style:normal;font-size:24px;color:#fff;animation:gmSpin 3s linear infinite}.pc-ring i.ccw{animation-direction:reverse}
.pc-msg{text-align:center;font:600 14.5px var(--head,inherit);color:#7A1F48;min-height:22px;margin:0}
.pc-hand{display:flex;justify-content:center;padding:26px 8px 10px;min-height:130px;overflow-x:auto}
.pc-c{flex:0 0 auto;width:74px;margin-left:calc(min(-18px, (100vw - 120px) / var(--n) - 74px));border:0;background:none;padding:0;cursor:pointer;transition:transform .2s}
.pc-c.new{animation:pcDeal .35s ease both;animation-delay:calc(var(--i) * 60ms)}
.pc-c:first-child{margin-left:0}
.pc-c .gc-svg{width:100%;display:block;filter:drop-shadow(0 3px 5px #0003)}
.pc-c.ok{transform:translateY(-16px)}.pc-c.ok .gc-svg{filter:drop-shadow(0 0 6px #FFD25E) drop-shadow(0 3px 5px #0003)}
.pc-c.no{animation:gmShake .35s}
@keyframes pcDeal{from{transform:translateY(60px);opacity:0}}
.pc-acts{text-align:center}
.pc-shout{position:fixed;left:50%;top:40%;z-index:9700;transform:translate(-50%,-50%);text-align:center;pointer-events:none;animation:pcShout 1.6s ease both}
.pc-shout b{display:block;font:900 64px var(--head,inherit);color:#FF4F8B;-webkit-text-stroke:3px #fff;text-shadow:0 6px 0 #B03C72,0 10px 30px #0004}
.pc-shout small{display:inline-block;margin-top:6px;font:700 15px var(--head,inherit);background:#fff;color:#7A1F48;border-radius:99px;padding:4px 12px}
@keyframes pcShout{0%{transform:translate(-50%,-50%) scale(.2) rotate(-20deg);opacity:0}25%{transform:translate(-50%,-50%) scale(1.15) rotate(4deg);opacity:1}80%{opacity:1}100%{transform:translate(-50%,-60%) scale(1);opacity:0}}
.pc-cols{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.pc-cols button{padding:18px 6px;border-radius:16px;border:3px solid #fff;box-shadow:0 0 0 1.5px #E8C8D6;font:800 16px var(--head,inherit);cursor:pointer}

/* ขบวนป่วน */
.bm-table{display:flex;flex-direction:column;gap:8px;min-height:calc(100vh - 110px)}
.pc-op.out{opacity:.45;filter:grayscale(.8)}.pc-op em.x{background:#6B5566}
.bm-mid{display:flex;align-items:center;justify-content:center;gap:26px;padding:14px 0 26px;border-radius:24px;background:radial-gradient(#fff,#F4EEFA)}
.bm-deck{position:relative;width:82px;text-align:center}
.bm-stack{display:block;filter:drop-shadow(3px 3px 0 #C9B5D9) drop-shadow(6px 6px 0 #E3D7EC)}.bm-stack .gc-svg{width:100%;display:block}
.bm-deck b{display:block;margin-top:6px;font:700 13px var(--head,inherit);color:#3B2340}
.bm-deck small{position:absolute;left:50%;transform:translateX(-50%);bottom:-24px;white-space:nowrap;font:700 11.5px var(--head,inherit);color:#2E7A55;background:#E1F7EA;border-radius:99px;padding:2px 8px}
.bm-deck small.warm{color:#7A5200;background:#FFF1C9}.bm-deck small.hot{color:#fff;background:#E0475F;animation:gmBob 1s ease-in-out infinite}
.bm-ev{text-align:center;font:600 14px var(--head,inherit);color:#3B2340;background:#fff;border:1.5px solid #F0DCE5;border-radius:14px;padding:8px 10px;margin:0}
.bm-hand{padding-top:30px;justify-content:flex-start;overflow-x:auto;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.bm-hand .bm-c{width:86px;margin-left:-22px;scroll-snap-align:start}.bm-hand .bm-c:first-child{margin-left:auto}.bm-hand .bm-c:last-child{margin-right:auto}
.bm-c.sel{transform:translateY(-24px)!important}.bm-c.sel .gc-svg{filter:drop-shadow(0 0 0 3px #E0699B) drop-shadow(0 0 8px #FF7FA8)!important}
.bm-acts{display:grid;gap:8px;position:sticky;bottom:calc(8px + env(safe-area-inset-bottom))}
.bm-acts .gm-btn{margin:0}.bm-draw{font-size:17px!important;padding:16px!important;background:#3B2340!important;color:#FFE36E!important;border-color:#1E1222!important;box-shadow:0 4px 0 #1E1222!important}
.bm-tip{text-align:center;margin:0;font:600 13.5px var(--head,inherit);color:#7A1F48}
.bm-say{justify-self:end;display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:99px;border:1.5px solid #F3C7D9;background:#fff;color:#B0296F;font:700 14px var(--head,inherit);cursor:pointer;box-shadow:0 3px 0 #F3C7D9}
.bm-say svg{width:18px;height:18px}
.gb-acts .bm-say,.pc-acts .bm-say{margin:8px 6px 0}
.bm-boom{position:fixed;inset:0;z-index:9700;display:grid;place-items:center;align-content:center;gap:10px;pointer-events:none;background:radial-gradient(#FFE36E99,#E0475F55 40%,transparent 70%);animation:bmBoom 1.7s ease both}
.bm-boom.ok{background:radial-gradient(#A9E5C299,#2E966344 40%,transparent 70%)}
.bm-bc{width:150px;animation:bmCard 1.7s cubic-bezier(.3,1.5,.5,1) both}.bm-bc .gc-svg{width:100%;display:block;filter:drop-shadow(0 10px 20px #0005)}
.bm-boom b{font:900 40px var(--head,inherit);color:#fff;-webkit-text-stroke:2px #3B2340;text-shadow:0 5px 0 #3B2340}
@keyframes bmBoom{0%{opacity:0}10%{opacity:1}80%{opacity:1}100%{opacity:0}}
@keyframes bmCard{0%{transform:scale(.2) rotate(-30deg)}30%{transform:scale(1.15) rotate(6deg)}45%{transform:scale(1) rotate(-3deg)}100%{transform:scale(1)}}
.gm-root.bm-shake{animation:bmShake .6s}
@keyframes bmShake{0%,100%{transform:none}20%{transform:translate(-8px,4px)}40%{transform:translate(8px,-4px)}60%{transform:translate(-6px,2px)}80%{transform:translate(4px,-2px)}}
.bm-smk{animation:gmBob 1.2s ease-in-out infinite}.bm-eye{animation:bmLook 2.4s ease-in-out infinite}@keyframes bmLook{0%,100%{transform:translateX(0)}50%{transform:translateX(2px)}}
.bm-peek{display:flex;justify-content:center;gap:6px;margin:12px 0}.bm-peek i{width:30%;animation:pcLand .4s ease both;animation-delay:calc(var(--i) * 120ms)}.bm-peek .gc-svg{width:100%;display:block}
.bm-opts{display:grid;gap:6px;margin-top:10px}.bm-opts .gm-btn{margin:0}
.gm-endc .gc-svg{max-width:90px}
.say-c{max-height:80vh;overflow-y:auto;text-align:left}.say-c b{text-align:center}.say-c h4{margin:12px 0 6px;font:700 13px var(--head,inherit);color:#7B6475}
.say-chips{display:flex;flex-wrap:wrap;gap:6px}.say-chips button{padding:9px 13px;border-radius:99px;border:1.5px solid #F3C7D9;background:#FFF4F8;color:#7A1F48;font:600 14px var(--head,inherit);cursor:pointer}
.say-bub{position:fixed;z-index:9800;transform:translate(-50%,-100%);max-width:200px;background:#fff;color:#3B2340;font:700 14.5px var(--head,inherit);padding:8px 14px;border-radius:18px;border:2px solid #E0699B;box-shadow:0 6px 16px #0003;pointer-events:none;animation:sayIn 2.8s ease both;white-space:nowrap}
.say-bub::after{content:'';position:absolute;left:50%;bottom:-9px;margin-left:-8px;border:8px solid transparent;border-top-color:#E0699B;border-bottom:0}
@keyframes sayIn{0%{opacity:0;transform:translate(-50%,-80%) scale(.6)}12%{opacity:1;transform:translate(-50%,-105%) scale(1.05)}20%{transform:translate(-50%,-100%) scale(1)}85%{opacity:1}100%{opacity:0;transform:translate(-50%,-115%)}}

.gm-help{display:block;margin:0 auto 4px;padding:9px 20px;border-radius:99px;border:1.5px solid #E0699B;background:#fff;color:#B0296F;font:700 15px var(--head,inherit);cursor:pointer;box-shadow:0 3px 0 #F3C7D9}
.bm-row{display:flex;justify-content:flex-end;gap:8px}
.hp-c{max-height:86vh;overflow-y:auto;text-align:left}.hp-c>b{text-align:center}
.hp-goal{text-align:center;margin:2px 0 10px;font:700 14.5px var(--head,inherit);color:#B0296F}
.hp-steps{margin:0;padding-left:22px;display:grid;gap:7px}.hp-steps li{font-size:14px;line-height:1.55;color:#3B2340}
.hp-c h4{margin:14px 0 8px;font:700 14px var(--head,inherit);color:#7A1F48}
.hp-cards{display:grid;gap:8px}.hp-card{display:flex;align-items:center;gap:10px;background:#FFF7FA;border-radius:14px;padding:6px 10px}
.hp-card .gc-svg{width:44px!important;max-width:44px!important;flex:0 0 auto}.hp-card b{display:block;margin:0!important;font:700 14px var(--head,inherit)!important;color:#3B2340!important;text-align:left}.hp-card small{font-size:12.5px;color:#5E4A5A}
.hp-tip{font-size:13.5px;line-height:1.55;color:#3B2340;background:#FFF4DA;border-radius:12px;padding:8px 10px;margin:10px 0 0}.hp-tip b{display:inline!important;font-size:13.5px!important;color:#7A5200!important;margin:0 4px 0 0!important}
.gc-svg .cm-bob{animation:cmBob 2.6s ease-in-out infinite}
.gc-svg .cm-blink{transform-box:fill-box;transform-origin:center;animation:cmBlink 4.2s infinite}
.gc-svg .cm-spin{transform-box:view-box;animation:cmSpin 9s linear infinite}
.gc-svg .cm-spin2{transform-box:fill-box;transform-origin:center;animation:cmSpin 1.4s linear infinite}
.gc-svg .cm-wig{transform-box:view-box;animation:cmWig 1.6s ease-in-out infinite}
.gc-svg .cm-wig2{transform-box:view-box;animation:cmWig 1.6s ease-in-out infinite reverse}
.gc-svg .cm-spark{animation:cmSpark 2.2s ease-in-out infinite}
.gc-svg .cm-smoke{transform-box:fill-box;transform-origin:center;animation:cmSmoke 2.4s ease-out infinite}
.gc-svg .cm-shk{animation:cmShk .5s ease-in-out infinite}
.gc-svg .cm-zz{animation:cmZz 2.4s ease-out infinite}
.gc-svg .cm-breath{transform-box:fill-box;transform-origin:50% 100%;animation:cmBreath 3s ease-in-out infinite}
.gc-svg .cm-push{animation:cmPush 1s ease-in-out infinite}
.gc-svg .cm-pulse{transform-box:view-box;animation:cmPulse 1.6s ease-in-out infinite}
.gc-svg .cm-beat{transform-box:view-box;animation:gmBeat 1.2s ease-in-out infinite}
.gc-svg .cm-look{animation:cmLook 3s ease-in-out infinite}
.gc-svg .cm-flash{animation:cmFlash 1.2s ease-in-out infinite}
@keyframes cmBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}
@keyframes cmBlink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.1)}}
@keyframes cmSpin{to{transform:rotate(360deg)}}
@keyframes cmWig{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg)}}
@keyframes cmSpark{0%,100%{opacity:.35;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}
@keyframes cmSmoke{0%{transform:translateY(6px) scale(.6);opacity:.9}100%{transform:translateY(-10px) scale(1.4);opacity:0}}
@keyframes cmShk{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.6px) rotate(-1deg)}75%{transform:translateX(1.6px) rotate(1deg)}}
@keyframes cmZz{0%{transform:translate(0,4px);opacity:0}30%{opacity:1}100%{transform:translate(6px,-12px);opacity:0}}
@keyframes cmBreath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.03,.97)}}
@keyframes cmPush{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}
@keyframes cmPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.1)}}
@keyframes gmBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.18)}30%{transform:scale(.96)}}
@keyframes cmLook{0%,40%,100%{transform:translateX(0)}50%,80%{transform:translateX(3px)}}
@keyframes cmFlash{0%,100%{opacity:.6}50%{opacity:1}}
.pc-oc .gc-svg *,.bm-stack .gc-svg *,.pc-deck .gc-svg *,.gw-seat .gc-svg *{animation:none!important}
.gh-rpg{position:relative;display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:22px;padding:14px;margin-bottom:12px;text-align:left;color:#fff;background:linear-gradient(135deg,#FF8FB8,#B79CF2 55%,#7FB4FF);box-shadow:0 8px 20px #B23F7840;overflow:hidden;cursor:pointer;font:inherit}
.gh-rpg:before{content:"";position:absolute;inset:0;background:radial-gradient(circle,#fff 0 1.2px,transparent 2px);background-size:30px 26px;opacity:.5}
.gh-rpg>span:last-child{position:relative;display:flex;flex-direction:column;gap:2px}.gh-rpg b{font:900 21px var(--head,inherit);text-shadow:0 2px 0 #B23F78}.gh-rpg small{font-size:13px;opacity:.95}
.gh-rpg em{align-self:flex-start;font-style:normal;font-size:11px;font-weight:900;background:#FFE36E;color:#7A1F48;padding:1px 8px;border-radius:99px}.gh-rpg u{text-decoration:none;align-self:flex-start;margin-top:3px;font-size:12px;font-weight:800;background:#ffffff33;padding:2px 9px;border-radius:99px;animation:gmPulse 1.4s infinite}
.gh-rpgart{position:relative;flex:none;width:70px;height:70px}.gh-rpgart i{position:absolute;width:34px;height:44px;border-radius:9px;border:2px solid #fff;box-shadow:0 3px 8px #0003}
.gh-rpgart i:nth-child(1){left:2px;top:14px;background:linear-gradient(#EAF4FF,#7AB8F5);transform:rotate(-14deg)}.gh-rpgart i:nth-child(2){left:34px;top:14px;background:linear-gradient(#F3ECFF,#B48BF0);transform:rotate(14deg)}.gh-rpgart i:nth-child(3){left:17px;top:4px;background:linear-gradient(#FFF6D6,#FFC94A);animation:gmFloat 2.4s ease-in-out infinite}
@keyframes gmPulse{50%{opacity:.6}}@keyframes gmFloat{50%{transform:translateY(-4px)}}
.pc-log{min-height:30px;display:flex;flex-direction:column;align-items:center;gap:3px;margin:6px 0 0}.pc-log span{display:inline-block;background:#ffffffb3;border-radius:99px;padding:3px 11px;font-size:12px;font-weight:600;color:#9B8096}.pc-log span.new{background:#fff;padding:5px 12px;font-size:13px;font-weight:800;color:#7A1F48;box-shadow:0 2px 6px #C94C841f;animation:gmPopIn .35s cubic-bezier(.2,1.4,.4,1) both}.pc-log span.hot.new{background:linear-gradient(90deg,#FFE3EF,#FFF1C2);color:#B23F78}.pc-log span.me{color:#D2335C}.pc-log span.me.new{background:#FFE0E8;color:#C21F4A}
@keyframes gmPopIn{from{transform:scale(.6);opacity:0}}
.pc-info{min-height:54px;margin:4px 0 6px}.pc-ih{margin:0;text-align:center;font-size:12.5px;color:#7B6475}
.pc-ic{display:flex;align-items:center;gap:10px;background:#fff;border-radius:16px;padding:8px 10px;box-shadow:0 3px 10px #C94C841f;animation:gmPopIn .25s both}.pc-im{width:40px;flex:none}.pc-im svg{width:100%;display:block}
.pc-ic>div{flex:1;min-width:0}.pc-ic b{display:block;font-size:14.5px;color:#7A1F48}.pc-ic small{display:block;font-size:12.5px;color:#5B4A58;line-height:1.35}.pc-ic em{display:block;font-style:normal;font-size:12px;font-weight:700;margin-top:2px}.pc-ic em.no{color:#D2335C}
.pc-ic .gm-btn{flex:none;white-space:nowrap}
.pc-c.sel{transform:translateY(-26px) scale(1.06)!important;z-index:5;filter:drop-shadow(0 6px 10px #E5508C66)}
.pc-pile{cursor:pointer}
.pc-coach ol{list-style:none;padding:0;margin:8px 0 12px;text-align:left;display:flex;flex-direction:column;gap:8px}.pc-coach li{display:flex;gap:8px;font-size:14px;line-height:1.45}.pc-coach li p{margin:0;flex:1}.pc-coach li span{flex:none;width:24px;height:24px;border-radius:50%;background:#E5508C;color:#fff;font-weight:900;display:grid;place-items:center;font-size:13px}.pc-coach u{text-decoration:none;background:#FFE3EF;padding:0 4px;border-radius:5px;font-weight:800;color:#B23F78}
.gb-fx{position:absolute;inset:0;pointer-events:none;z-index:5;overflow:visible}
.gbf{position:absolute;transform:translate(-50%,-50%);pointer-events:none}
.gbpt{width:7px;height:7px;border-radius:50%;background:var(--c);box-shadow:0 0 6px var(--c);animation:gbPt .7s ease-out forwards}
@keyframes gbPt{to{transform:translate(-50%,-50%) rotate(var(--a)) translateX(var(--d)) scale(.2);opacity:0}}
.gbring{width:12.5%;aspect-ratio:1;border-radius:50%;border:3px solid #fff;animation:gbRing .6s ease-out forwards}@keyframes gbRing{from{transform:translate(-50%,-50%) scale(.3);opacity:1}to{transform:translate(-50%,-50%) scale(2.2);opacity:0}}
.gbstar{width:9%;animation:gbStar .8s ease-out forwards}.gbstar svg{width:100%;display:block}@keyframes gbStar{0%{transform:translate(-50%,-50%) scale(.2) rotate(0)}40%{transform:translate(-50%,-90%) scale(1.3) rotate(90deg);opacity:1}100%{transform:translate(-50%,-160%) scale(.6) rotate(200deg);opacity:0}}
.gbword{z-index:6}.gbword b{display:block;white-space:nowrap;font:900 20px var(--head,inherit);color:#fff;-webkit-text-stroke:5px #E0699B;paint-order:stroke fill;animation:gbWord 1.1s cubic-bezier(.2,1.6,.4,1) forwards}.gbword.big b{font-size:30px;-webkit-text-stroke-color:#B23F78}.gbword.gold b{-webkit-text-stroke-color:#C78A10;color:#FFF3B0}
@keyframes gbWord{0%{transform:translateY(0) scale(.3) rotate(-10deg);opacity:0}25%{transform:translateY(-24px) scale(1.2) rotate(-5deg);opacity:1}75%{transform:translateY(-34px) scale(1) rotate(-5deg);opacity:1}100%{transform:translateY(-50px);opacity:0}}
.gbcrown{width:10%;animation:gbCrown 1s cubic-bezier(.3,1.5,.5,1) forwards;filter:drop-shadow(0 0 8px #FFD23F)}.gbcrown svg{width:100%;display:block}@keyframes gbCrown{0%{transform:translate(-50%,-400%) rotate(-20deg);opacity:0}50%{transform:translate(-50%,-90%) rotate(0);opacity:1}80%{opacity:1}100%{transform:translate(-50%,-90%);opacity:0}}
.gb-board.gbshk{animation:gbShk .45s}@keyframes gbShk{20%{transform:translate(-5px,2px) rotate(-.6deg)}40%{transform:translate(5px,-2px) rotate(.6deg)}60%{transform:translate(-3px,1px)}80%{transform:translate(2px,0)}}
.gb-board.ck.th-marble{background:#EEE;border-color:#7E7690;box-shadow:0 8px 0 #5C5470,0 14px 24px #0003}.gb-board.ck.th-marble .gb-sq{background:linear-gradient(135deg,#FBFAFD,#ECE9F2)}.gb-board.ck.th-marble .gb-sq.dk{background:radial-gradient(circle at 30% 20%,#ffffff33,transparent 40%),linear-gradient(135deg,#9E97B4,#6E6788)}
.gb-board.ck.th-pink{border-color:#E0699B;box-shadow:0 8px 0 #B23F78,0 0 0 3px #FFD23F inset,0 14px 24px #0002}.gb-board.ck.th-pink .gb-sq{background:#FFF1F6}.gb-board.ck.th-pink .gb-sq.dk{background:repeating-linear-gradient(45deg,#F9A8C9 0 8px,#F49CC0 8px 16px)}
.gb-board.ck.th-night{border-color:#5A4E9E;box-shadow:0 8px 0 #2E2640,0 0 24px #7A5CD666,0 14px 24px #0004}.gb-board.ck.th-night .gb-sq{background:#3A3268}.gb-board.ck.th-night .gb-sq.dk{background:radial-gradient(circle at 25% 30%,#fff 0 1px,transparent 1.5px),radial-gradient(circle at 70% 65%,#FFF3B0 0 1px,transparent 1.5px),#17123A}.gb-board.ck.th-night .gb-pc .gp-svg{filter:drop-shadow(0 0 6px #ffffff66)}
.gb-board.ck.th-candy{border-color:#F29AC0;box-shadow:0 8px 0 #D9558E,0 14px 24px #0002}.gb-board.ck.th-candy .gb-sq{background:#FFF8E1}.gb-board.ck.th-candy .gb-sq.dk{background:radial-gradient(circle at 30% 30%,#fff8 0 2px,transparent 3px),#C9B7F2}
.ck-hero{display:flex;justify-content:center;gap:8px;padding:12px;border-radius:20px;background:#F6E1C3}.ck-hero svg{width:72px;height:72px}.ck-hero.th-marble{background:#ECE9F2}.ck-hero.th-pink{background:#FFE3EF}.ck-hero.th-night{background:#2A2450}.ck-hero.th-candy{background:#FFF1C2}
.ck-look h4{margin:12px 0 6px;font-size:14px;color:#7A1F48;text-align:left}.ck-ths{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.ck-sets{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ck-ths button,.ck-sets button{border:2px solid transparent;background:#fff;border-radius:14px;padding:6px 4px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;box-shadow:0 2px 6px #C94C841f}.ck-ths button.on,.ck-sets button.on{border-color:#E0699B;background:#FFF1F6}
.ck-ths small,.ck-sets small{font-size:10px;line-height:1.2;font-weight:700;color:#7A1F48;text-align:center}
.ck-sw{display:grid;grid-template-columns:1fr 1fr;width:40px;height:40px;border-radius:8px;overflow:hidden}.ck-sw i:nth-child(1),.ck-sw i:nth-child(4){background:#FCEBD5}.ck-sw i:nth-child(2),.ck-sw i:nth-child(3){background:#D9A877}
.ck-sw.th-marble i:nth-child(1),.ck-sw.th-marble i:nth-child(4){background:#F4F2F8}.ck-sw.th-marble i:nth-child(2),.ck-sw.th-marble i:nth-child(3){background:#857E9E}
.ck-sw.th-pink i:nth-child(1),.ck-sw.th-pink i:nth-child(4){background:#FFF1F6}.ck-sw.th-pink i:nth-child(2),.ck-sw.th-pink i:nth-child(3){background:#F9A8C9}
.ck-sw.th-night i:nth-child(1),.ck-sw.th-night i:nth-child(4){background:#3A3268}.ck-sw.th-night i:nth-child(2),.ck-sw.th-night i:nth-child(3){background:#17123A}
.ck-sw.th-candy i:nth-child(1),.ck-sw.th-candy i:nth-child(4){background:#FFF8E1}.ck-sw.th-candy i:nth-child(2),.ck-sw.th-candy i:nth-child(3){background:#C9B7F2}
.ck-sets span{display:flex}.ck-look .ck-sets span svg{width:36px!important;height:36px!important}.ck-look .ck-ths span{flex:none}
.ck-look .gm-endc{max-height:88vh;overflow-y:auto}.ck-look .gm-btn{width:100%;margin-top:12px}
@media (prefers-reduced-motion: reduce){.gm-root *,.pc-shout{animation-duration:.01ms!important;animation-iteration-count:1!important}}
.gm-nm .gm-endc{text-align:center}.gm-nm .gm-endc .gm-nmb{font-size:26px!important;font-weight:900;color:#C94C84!important;margin:8px 0 14px!important}.gm-nmin{width:100%;box-sizing:border-box;margin:10px 0 6px;padding:12px 14px;border-radius:14px;border:2px solid #F3C7D9;font:700 18px inherit;text-align:center}.gm-nm p{font-size:12.5px;color:#8A7590;margin:4px 0 10px}.gm-nm .gm-btn{width:100%;margin-top:8px}
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
(function(){
  const css = `
.gh-ms .gh-art{background:linear-gradient(160deg,#DFF3FF,#FFF3D6)}
.ms-icon{width:100%;height:100%;display:block}
.gm-hero .ms-icon{width:180px;height:135px;margin:0 auto}
.ms-wrap{display:flex;flex-direction:column;gap:10px;padding-bottom:10px}
.ms-pls{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.ms-pl{position:relative;display:flex;align-items:center;gap:8px;min-width:0;padding:6px 10px 6px 6px;border-radius:16px;border:2px solid #fff;background:#fff;box-shadow:0 2px 8px #3B234014;text-align:left;font:inherit;color:inherit;cursor:pointer;transition:transform .25s,box-shadow .25s,border-color .25s}
.ms-pl.on{border-color:var(--pd);box-shadow:0 0 0 3px color-mix(in srgb,var(--pb,var(--pc)) 45%,transparent),0 6px 16px #3B234024;transform:translateY(-2px)}
.ms-pl.out{filter:grayscale(1);opacity:.5}
.ms-av{flex:none;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#fff,var(--pc));display:grid;place-items:center;overflow:hidden}
.ms-av .ms-tk-svg{width:46px;height:46px;margin-top:6px}
.ms-pn{display:flex;flex-direction:column;min-width:0;line-height:1.2}
.ms-pn b{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ms-pn em{font-style:normal;font-weight:800;font-size:15px;color:var(--pd);font-variant-numeric:tabular-nums}
.ms-pn small{font-size:11px;color:#8A7590}
.ms-float{position:absolute;right:10px;top:4px;font-weight:900;font-size:15px;pointer-events:none;animation:msUp 1.4s ease-out forwards;text-shadow:0 1px 0 #fff,0 0 6px #fff}
.ms-float.g{color:#1F9A55}.ms-float.r{color:#D63A44}
@keyframes msUp{0%{opacity:0;transform:translateY(8px) scale(.7)}15%{opacity:1;transform:translateY(0) scale(1.15)}30%{transform:scale(1)}100%{opacity:0;transform:translateY(-26px)}}
.ms-hud{display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:700;color:#7A1F48}
.ms-vw{border:1.5px solid #F3C7D9;background:#fff;color:#7A1F48;border-radius:999px;padding:5px 12px;font:700 12.5px inherit;cursor:pointer}
.ms-stage{position:relative;margin:0 -10px;perspective:1000px;perspective-origin:50% 0%}
.ms-board{position:relative;display:grid;grid-template-columns:repeat(9,minmax(0,1fr));grid-template-rows:repeat(9,minmax(0,1fr));gap:2px;aspect-ratio:1;padding:5px;border-radius:20px;
  background:linear-gradient(145deg,#BFE6FB,#D7F0FF 40%,#C6EBD9);box-shadow:inset 0 0 0 3px #fff,0 4px 0 #9DCDE6;transform-origin:50% 55%;transition:transform .7s cubic-bezier(.3,1.2,.4,1),box-shadow .7s}
.ms-stage.d3{padding-bottom:2px;margin-top:-10px;margin-bottom:0}
.ms-stage.d3 .ms-board{transform:rotateX(30deg) scale(.95);box-shadow:inset 0 0 0 3px #fff,0 10px 0 #8CBFD9,0 26px 30px #3B234030}
.ms-mid{grid-row:2/9;grid-column:2/9;position:relative;border-radius:14px;overflow:hidden;display:grid;place-items:center;
  background:radial-gradient(circle at 50% 50%,#FFFFFFcc 0 28%,transparent 29%),radial-gradient(#ffffff70 1.2px,transparent 1.6px) 0 0/12px 12px,linear-gradient(160deg,#8FD3FF,#B9E8C9)}
.ms-mid::before{content:'';position:absolute;width:62%;aspect-ratio:1;border-radius:50%;border:2px dashed #ffffffb0;animation:msSpin 40s linear infinite}
@keyframes msSpin{to{transform:rotate(360deg)}}
.ms-logo{position:relative;text-align:center;line-height:1;transform:translateY(-34%)}
.ms-logo b{display:block;font:900 clamp(20px,7vw,34px) var(--head,inherit);color:#E0699B;-webkit-text-stroke:1.5px #fff;paint-order:stroke;text-shadow:0 3px 0 #B03C72}
.ms-logo span{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:999px;background:#3E5FD6;color:#fff;font:800 clamp(11px,3.2vw,14px) inherit;letter-spacing:.06em}
.ms-tile{position:relative;min-width:0;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:2px 1px;border-radius:7px;background:#fff;overflow:hidden;cursor:pointer;line-height:1.05;text-align:center;box-shadow:0 1.5px 0 #0000001a}
.ms-tile b{display:block;width:100%;font-weight:800;font-size:clamp(6.2px,1.75vw,10px);color:#3B2340;white-space:nowrap;overflow:hidden;text-overflow:clip;letter-spacing:-.02em}
.ms-tile small{font-size:clamp(5.6px,1.45vw,8.5px);color:#8A7590;font-weight:700;white-space:nowrap}
.ms-fl{width:52%;height:auto;flex:none;margin-top:3px;filter:drop-shadow(0 1px 0 #0002)}
.ms-fl.cn{position:absolute;width:30%;margin:0;top:5%;left:5%;z-index:1}.ms-tile.s-b .ms-fl.cn{top:21%}.ms-tile.s-r .ms-fl.cn{left:21%}
.ms-tx{display:flex;flex-direction:column;align-items:center;width:100%;gap:1px}
.ms-tile.t-city,.ms-tile.t-air,.ms-tile.t-util{justify-content:flex-end;padding-bottom:2px}.ms-tile.s-t.t-city{padding-bottom:18%}
.ms-tile.t-chance .ms-ic,.ms-tile.t-chest .ms-ic{animation:msBob 2.4s ease-in-out infinite}
@keyframes msBob{50%{transform:translateY(-12%) rotate(-6deg)}}
.ms-tile.set{box-shadow:inset 0 0 0 2px var(--od),0 0 0 1.5px #FFD25E,0 0 8px #FFD25E99}
.ms-tile.set small{color:#B07A00!important;font-weight:900}
.ms-tile.here{box-shadow:inset 0 0 0 2.5px var(--hc),0 0 10px var(--hc);z-index:1}
.ms-ic{width:54%;display:block}.ms-ic svg{width:100%;height:auto;display:block}
.ms-band{position:absolute;background:var(--gc)}
.ms-tile.s-b .ms-band{left:0;right:0;top:0;height:17%}.ms-tile.s-t .ms-band{left:0;right:0;bottom:0;height:17%}
.ms-tile.s-l .ms-band{top:0;bottom:0;right:0;width:17%}.ms-tile.s-r .ms-band{top:0;bottom:0;left:0;width:17%}
.ms-tile.owned{background:color-mix(in srgb,var(--oc) 34%,#fff);box-shadow:inset 0 0 0 2px var(--od),0 1.5px 0 #0000001a}
.ms-tile.owned small{color:var(--od)}
.ms-flag{position:absolute;top:2px;left:2px;width:7px;height:7px;border-radius:50%;background:var(--od);box-shadow:0 0 0 1.5px #fff}
.ms-tile.s-b .ms-flag{top:auto;bottom:2px}
.ms-bds{position:absolute;right:1px;bottom:1px;display:flex;gap:0;align-items:flex-end}
.ms-tile.s-t .ms-bds{bottom:auto;top:1px}
.ms-bd{width:clamp(8px,2.6vw,13px);height:auto;filter:drop-shadow(0 1px 0 #0003)}.ms-bd.sm{width:clamp(6px,2vw,10px)}
.ms-bd.lm{width:clamp(10px,3.2vw,16px);animation:msGlow 2s ease-in-out infinite}
@keyframes msGlow{50%{filter:drop-shadow(0 0 3px #FFE36E) drop-shadow(0 1px 0 #0003)}}
.ms-tile.t-start{background:linear-gradient(135deg,#FFE3EE,#fff)}.ms-tile.t-start b{color:#D63A44;font-size:clamp(8px,2.3vw,12px)}
.ms-tile.t-jail{background:linear-gradient(135deg,#ECE8F3,#fff)}.ms-tile.t-free{background:linear-gradient(135deg,#E2F7EB,#fff)}.ms-tile.t-gojail{background:linear-gradient(135deg,#E1E8FF,#fff)}
.ms-tile.t-chance{background:#F5EEFF}.ms-tile.t-chest{background:#FFF4E6}
.ms-tile.flash{animation:msFlash .9s ease-out}
@keyframes msFlash{0%{box-shadow:inset 0 0 0 0 var(--fl)}25%{box-shadow:inset 0 0 0 4px var(--fl),0 0 14px var(--fl);transform:scale(1.12);z-index:3}100%{transform:none}}
.ms-tks,.ms-lms{position:absolute;inset:0;pointer-events:none}
.ms-lm{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;cursor:pointer}
.ms-tk{position:absolute;aspect-ratio:1;transform:translate(calc(-50% + (var(--k,0) - (var(--nk,1) - 1) / 2) * 6px),calc(-88% + (var(--k,0) - (var(--nk,1) - 1) / 2) * 2px));transition:left .16s ease-out,top .16s ease-out,width .3s}
.ms-tki{width:100%;height:100%;transform-origin:50% 100%;transition:transform .7s}
.ms-tk-svg{width:100%;height:100%;display:block;overflow:visible}
.ms-tk.turn::before{content:'';position:absolute;left:18%;right:18%;bottom:2%;height:14%;border-radius:50%;background:#FFE36E;box-shadow:0 0 10px 3px #FFE36Eaa;animation:msPulse 1s ease-in-out infinite}
@keyframes msPulse{50%{transform:scale(1.3);opacity:.6}}
.ms-tk.turn{z-index:4}
.ms-tk.hop .ms-tk-svg{animation:msHop .17s ease-out}
@keyframes msHop{50%{transform:translateY(-22%) scale(1.05,.95)}}
.ms-tk.jump .ms-tk-svg{animation:msJump .6s ease-in-out}
@keyframes msJump{0%{transform:none}40%{transform:translateY(-120%) rotate(200deg) scale(.7);opacity:.4}60%{opacity:.4}100%{transform:none}}
.ms-tk.out{opacity:0}
.ms-ovl{z-index:100;position:absolute;left:0;right:0;top:55%;display:flex;flex-direction:column;align-items:center;gap:6px;pointer-events:none;transform:translateY(-4%)}
.ms-stage.d3 .ms-ovl{transform:translateY(-12%)}
.ms-dice{display:flex;gap:10px;align-items:center;min-height:46px;position:relative}
.ms-die{width:42px;height:42px;filter:drop-shadow(0 4px 0 #0002)}
.ms-dice.roll .ms-die{animation:msRoll .6s cubic-bezier(.2,1.4,.4,1)}
.ms-dice.roll .ms-die:nth-child(2){animation-delay:.06s}
@keyframes msRoll{0%{transform:translateY(-60px) rotate(-260deg) scale(.4);opacity:0}60%{transform:translateY(4px) rotate(10deg) scale(1.1);opacity:1}100%{transform:none}}
.ms-dbl{position:absolute;left:50%;top:-18px;transform:translateX(-50%);white-space:nowrap;padding:2px 8px;border-radius:999px;background:#FFD25E;color:#7A4A00;font-size:11px;font-weight:900;animation:gmPop .5s .4s both}
.ms-bub{max-width:78%;min-height:28px;text-align:center}
.ms-bub span{display:inline-block;padding:6px 12px;border-radius:14px;background:#fffffff2;color:#3B2340;font-size:12px;font-weight:700;line-height:1.35;box-shadow:0 4px 12px #3B234022}
.ms-bub.ms-bpop span{animation:gmPop .4s cubic-bezier(.3,1.5,.5,1)}
.ms-fx{z-index:101;position:absolute;inset:0;pointer-events:none;overflow:visible}
.ms-coin{position:absolute;width:10px;height:10px;margin:-5px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#FFF6B0,#F2B705);box-shadow:0 0 0 1px #C78A10;animation:msCoin .9s ease-out forwards}
@keyframes msCoin{0%{transform:rotate(var(--a)) translateY(0) scale(.3)}60%{opacity:1}100%{transform:rotate(var(--a)) translateY(-46px) scale(1);opacity:0}}
.ms-act{min-height:56px;display:flex;flex-direction:column;gap:8px;align-items:stretch}
.ms-roll{display:flex;align-items:center;justify-content:center;gap:12px;width:100%;padding:12px 16px;border-radius:20px;border:none;cursor:pointer;color:#fff;font:800 18px var(--head,inherit);
  background:linear-gradient(135deg,#F48BB4,#E0699B);box-shadow:0 5px 0 #B03C72,0 10px 22px #E0699B55;animation:msBreath 1.6s ease-in-out infinite}
.ms-roll .ms-die{width:34px;height:34px;animation:msWob 1.6s ease-in-out infinite}
.ms-roll:active{transform:translateY(3px);box-shadow:0 2px 0 #B03C72}
@keyframes msBreath{50%{box-shadow:0 5px 0 #B03C72,0 10px 30px #E0699B99}}
@keyframes msWob{50%{transform:rotate(-14deg)}}
.ms-act .gm-btn{margin-top:0}
.ms-wait{margin:0;text-align:center;padding:14px;border-radius:16px;background:#ffffffb0;color:#8A7590;font-weight:700;font-size:14px}
.ms-offer{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:stretch;animation:gmPop .4s cubic-bezier(.3,1.5,.5,1)}
.ms-ob{display:flex;flex-direction:column;gap:8px;justify-content:center}
.ms-ob p{margin:0;font-size:12.5px;line-height:1.4}
.ms-ob small{text-align:center;color:#D63A44;font-weight:700}
.ms-ob .gm-btn[disabled]{opacity:.45;pointer-events:none}
.ms-deed{background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 3px 12px #3B23401f;text-align:left;font-size:12px}
.ms-deed header{background:var(--gc);color:#fff;padding:8px 10px;text-shadow:0 1px 0 #0003}
.ms-deed header small{display:block;font-size:11px;color:#fff!important;font-weight:700}
.ms-deed header b{display:flex;align-items:center;gap:6px;font-size:16px;font-weight:900;margin:0;color:#fff}
.ms-deed header .ms-fl{width:24px;margin:0}
.ms-deed table{width:100%;border-collapse:collapse}
.ms-deed td{padding:3px 10px;border-top:1px solid #F3E6EC}
.ms-deed td:last-child{text-align:right;font-weight:800;font-variant-numeric:tabular-nums}
.ms-deed tr.cur td{background:#FFF4C6}
.ms-deed td.nt{font-size:10.5px;color:#8A7590;text-align:left!important;font-weight:400!important}
.ms-deed p{margin:0;padding:8px 10px;line-height:1.45}
.ms-deed .ow{border-top:1px solid #F3E6EC;font-weight:700}
.ms-pop .gm-endc{text-align:left}.ms-pop .gm-endc>b{text-align:center}.ms-pop .gm-endc>p{text-align:center;margin:4px 0 10px;font-size:13px}
.ms-al{display:flex;flex-wrap:wrap;gap:6px}
.ms-al span{display:flex;flex-direction:column;padding:5px 9px;border-radius:10px;background:#fff;border-left:5px solid var(--gc);box-shadow:0 1px 4px #0001}
.ms-al span b{font-size:13px;margin:0;color:#3B2340;display:block}.ms-al small{font-size:10.5px;color:#8A7590}
.ms-log{display:flex;flex-direction:column;gap:3px;font-size:12px;color:#8A7590}
.ms-log span{padding:4px 10px;border-radius:10px;background:#ffffff90}
.ms-log span.new{color:#3B2340;background:#fff;font-weight:600}
.ms-cardpop{position:absolute;inset:0;z-index:9;display:grid;place-items:center;background:#3B234040;cursor:pointer;animation:gmIn .25s both;transition:opacity .4s}
.ms-cardpop.bye{opacity:0}
.ms-cpc{width:min(240px,70vw);padding:20px 16px;border-radius:22px;text-align:center;background:linear-gradient(160deg,#F3EAFF,#fff);border:4px solid #B48BF0;box-shadow:0 20px 40px #0004;animation:msFlip .6s cubic-bezier(.3,1.3,.5,1) both}
.ms-cardpop.chest .ms-cpc{background:linear-gradient(160deg,#FFF0DC,#fff);border-color:#E0A870}
.ms-cpc span{display:block;width:64px;margin:0 auto 6px}.ms-cpc span svg{width:100%;display:block}
.ms-cpc small{display:block;font-weight:800;color:#8A63D2;font-size:12px}.ms-cardpop.chest .ms-cpc small{color:#B9733D}
.ms-cpc em{display:block;margin-top:10px;font-style:normal;font-size:11px;color:#A898AE}
.ms-cpc b{display:block;margin-top:6px;font-size:16px;line-height:1.45;color:#3B2340}
@keyframes msFlip{0%{transform:perspective(600px) rotateY(180deg) scale(.4);opacity:0}100%{transform:none;opacity:1}}
.ms-endtk{display:block;width:96px;height:96px;margin:0 auto;border-radius:50%;background:radial-gradient(circle at 50% 35%,#fff,#FFE3EE);overflow:hidden}
.ms-endtk .ms-tk-svg{width:110px;height:110px;margin:0 -7px}
.ms-rank{list-style:none;padding:0;margin:8px 0 4px;display:flex;flex-direction:column;gap:5px;text-align:left}
.ms-rank li{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:12px;background:#FAF5F8;font-size:13px}
.ms-rank li.ms-top{background:linear-gradient(90deg,#FFF4C6,#fff);box-shadow:inset 0 0 0 1.5px #F2CC2E}
.ms-rank li span{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--pc);font-weight:900;font-size:12px;flex:none}
.ms-rank li b{flex:1;font-size:13px!important;margin:0!important;color:#3B2340!important;font-family:inherit!important;text-align:left}
.ms-rank li em{font-style:normal;font-weight:800;font-variant-numeric:tabular-nums}
.ms-rk{display:block;color:#8A7590;font-size:12px}
.ms-hpic{display:block;width:44px;height:44px;flex:none}.ms-hpic svg{width:100%;height:100%}
.gw-seat .ms-tk-svg{width:44px;height:44px}
@media (min-width:480px){.ms-stage{margin:0}}

.ms-mid{z-index:0}
.ms-map{position:absolute;inset:0;width:100%;height:100%}
.ms-cloud{animation:msCloud 18s ease-in-out infinite alternate}
@keyframes msCloud{to{transform:translateX(14px)}}
.ms-mid::before{z-index:1}.ms-logo{z-index:2}
.ms-lmi{position:relative;width:100%;height:100%;transform-origin:50% 100%;transform:scale(var(--s,1));transition:transform .7s cubic-bezier(.3,1.3,.5,1)}
.ms-lm[data-lv="1"]{--s:1.06}.ms-lm[data-lv="2"]{--s:1.12}.ms-lm[data-lv="3"]{--s:1.18}.ms-lm[data-lv="4"]{--s:1.26}
.ms-lmsvg{position:relative;width:100%;height:100%;display:block;overflow:visible;transform-origin:50% 100%;filter:drop-shadow(0 1px 0 #0003)}
.ms-plinth{position:absolute;left:4%;right:4%;bottom:-6%;height:16%;border-radius:50%;background:#ffffff70;transition:background .4s}
.ms-lm.owned .ms-plinth{background:var(--oc);box-shadow:0 0 0 1.5px var(--od),0 2px 0 var(--od)}
.ms-lm[data-lv="4"] .ms-lmsvg{filter:drop-shadow(0 0 2px #FFE36E) drop-shadow(0 0 5px #FFC93C) drop-shadow(0 1px 0 #0003);animation:msLmGlow 2.2s ease-in-out infinite}
@keyframes msLmGlow{50%{filter:drop-shadow(0 0 4px #FFF3A0) drop-shadow(0 0 9px #FFC93C) drop-shadow(0 1px 0 #0003)}}
.ms-spk{position:absolute;inset:-10% -15% 30%;pointer-events:none;opacity:0}
.ms-lm[data-lv="4"] .ms-spk,.ms-lm.want .ms-spk{opacity:1;background:radial-gradient(circle,#fff 0 1.2px,transparent 1.8px) 10% 20%/40% 40%,radial-gradient(circle,#FFE36E 0 1.4px,transparent 2px) 70% 60%/45% 45%;animation:msSpk 1.4s linear infinite}
@keyframes msSpk{50%{opacity:.3;transform:translateY(-6%)}}
.ms-lm.want .ms-lmsvg{animation:msWant .9s ease-in-out infinite}
@keyframes msWant{50%{transform:translateY(-14%) scale(1.08)}}
.ms-lm.rise .ms-lmsvg{animation:msRise 1.1s cubic-bezier(.3,1.6,.5,1)}
@keyframes msRise{0%{transform:scale(.15,.05);opacity:.2}55%{transform:scale(1.15,1.25)}75%{transform:scale(.95,.9)}100%{transform:none}}
.ms-lm.grow .ms-lmsvg{animation:msGrow 1s cubic-bezier(.3,1.6,.5,1)}
@keyframes msGrow{30%{transform:scale(1.35,1.4)}60%{transform:scale(.92,.9)}100%{transform:none}}

.ms-deed header{position:relative;padding-right:74px;min-height:56px}
.ms-dlm{position:absolute;right:10px;bottom:4px;width:46px;height:62px;filter:drop-shadow(0 3px 4px #0003)}.ms-dlm svg{width:100%;height:100%}
.ms-offer .ms-dlm{animation:msWant 1.4s ease-in-out infinite;transform-origin:50% 100%}
@media (prefers-reduced-motion: reduce){.ms-lm .ms-lmsvg,.ms-cloud,.ms-tile .ms-ic{animation:none!important}}

/* ===== โหมดเต็มจอ ===== */
.gm-root.ms-fs{overflow:hidden;padding-bottom:0}
.gm-root.ms-fs .gm-top{display:none}
.gm-root.ms-fs .gm-body{max-width:none;padding:0;margin:0;height:100%}
.ms-fs .ms-wrap{height:100%;height:100dvh;display:flex;flex-direction:column;gap:0;padding:calc(6px + env(safe-area-inset-top)) 8px calc(8px + env(safe-area-inset-bottom));box-sizing:border-box;max-width:760px;margin:0 auto}
.ms-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;height:44px;flex:none}
.ms-ib{min-width:40px;height:40px;padding:0 10px;border-radius:14px;border:none;background:#fff;color:#7A1F48;box-shadow:0 2px 8px #3B234018;display:grid;place-items:center;font:800 14px inherit;cursor:pointer}
.ms-ib svg{width:20px;height:20px}
.ms-ib:active{transform:scale(.94)}
.ms-bbtn{display:flex;gap:6px}
.ms-rd{text-align:center;line-height:1.1;min-width:0}
.ms-rd b{display:inline-block;padding:6px 14px;border-radius:999px;background:#fff;color:#7A1F48;font-size:14px;box-shadow:0 2px 8px #3B234018;white-space:nowrap}
.ms-rd small{display:block;font-size:11px;color:#8A7590;margin-top:2px}
.ms-prow{display:flex;justify-content:space-between;gap:8px;flex:none;margin:6px 0 0}
.ms-prow .ms-pl{width:calc(50% - 4px);max-width:230px;padding:4px 10px 4px 4px;border-radius:18px}
.ms-prow .ms-pl:last-child{flex-direction:row-reverse;text-align:right;padding:4px 4px 4px 10px}
.ms-prow .ms-pl:last-child .ms-pn{align-items:flex-end}
.ms-pl.ghost{visibility:hidden}
.ms-prow .ms-av{width:38px;height:38px}
.ms-prow .ms-pn b{font-size:12px}.ms-prow .ms-pn em{font-size:15px}.ms-prow .ms-pn small{font-size:10.5px}
.ms-prow .ms-float{right:auto;left:50%;top:-6px}
.ms-fs .ms-stage{isolation:isolate;flex:1;min-height:0;margin:0!important;padding:0!important;position:relative;container-type:size;perspective:none}
.ms-cam{position:absolute;inset:0;display:grid;place-items:center;transform-origin:0 0;transition:transform .45s cubic-bezier(.3,.8,.3,1);perspective:1000px;perspective-origin:50% 0%;will-change:transform}
.ms-fs .ms-board{width:min(96vw,52vh);width:min(100cqw - 4px,100cqh - 4px)}
.ms-fs .ms-stage.d3 .ms-board{width:min(96vw,60vh);width:min(100cqw - 4px,(100cqh - 30px) * 1.16)}
.ms-fs .ms-ovl{top:52%}
.ms-fs .ms-act{flex:none;min-height:60px;margin-top:6px;justify-content:center}
.ms-fs .ms-roll{padding:10px 16px}
.ms-wait.me{color:#C94C84;background:#FFF0F6}
/* ป้ายชื่อเมืองลอยใต้แลนด์มาร์ก */
.ms-lbl{position:absolute;left:50%;top:100%;transform:translate(-50%,1px);display:none;flex-direction:column;align-items:center;padding:1px 5px 2px;border-radius:7px;background:#fffffff2;border-bottom:2.5px solid var(--gc);box-shadow:0 1px 3px #0002;white-space:nowrap;line-height:1.05;pointer-events:none}
.ms-stage.d3 .ms-lbl{display:flex}
.ms-lbl b{font-size:clamp(7px,2.1vw,10.5px);font-weight:800;color:#3B2340}
.ms-lbl small{font-size:clamp(6px,1.75vw,9px);font-weight:700;color:#8A7590}
.ms-lm.owned .ms-lbl{background:var(--oc)}.ms-lm.owned .ms-lbl small{color:#3B2340}
.ms-lm.set .ms-lbl{box-shadow:0 0 0 1.5px #FFD25E,0 0 6px #FFD25E}
.ms-stage.d3 .ms-tile.t-city .ms-tx,.ms-stage.d3 .ms-tile.t-air .ms-tx,.ms-stage.d3 .ms-tile.t-util .ms-tx{visibility:hidden}

/* ขนาดกระดานคำนวณจากจอ ให้กระดานกับป้ายผู้เล่นอยู่ชิดกันตรงกลาง */
.ms-fs .ms-wrap{position:relative;--bw:min(calc(100vw - 16px),740px,calc((100dvh - 250px) / .95 - 30px))}
.ms-fs #msPT{margin-top:auto}.ms-fs .ms-act{margin-top:auto}
.ms-fs #msPB{margin-bottom:4px}
.ms-fs .ms-stage{flex:none;overflow:hidden;height:calc(var(--bw) + 8px);margin:6px auto 0!important;width:100%}
.ms-fs .ms-stage.d3{height:calc(var(--bw) * .95 + 34px)}
.ms-fs .ms-board,.ms-fs .ms-stage.d3 .ms-board{width:var(--bw)}
.ms-fs .ms-stage.d3 .ms-cam{place-items:end center;padding-bottom:4px;box-sizing:border-box}
@media (min-aspect-ratio:6/5){
  .ms-fs .ms-wrap{max-width:none;--pw:clamp(150px,22vw,260px);--bw:min(calc((100dvh - 66px - env(safe-area-inset-bottom)) / .95 - 34px),calc(100vw - var(--pw) * 2 - 70px))}
  .ms-fs .ms-prow{position:absolute;flex-direction:column;gap:8px;width:var(--pw);margin:0!important;top:calc(58px + env(safe-area-inset-top))}
  .ms-fs #msPT{left:calc(8px + env(safe-area-inset-left))}.ms-fs #msPB{right:calc(8px + env(safe-area-inset-right))}
  .ms-fs .ms-prow .ms-pl,.ms-fs .ms-prow .ms-pl:last-child{width:100%;flex-direction:row;text-align:left;padding:4px 10px 4px 4px}
  .ms-fs .ms-prow .ms-pl:last-child .ms-pn{align-items:flex-start}
  .ms-fs .ms-stage{margin:0 auto!important;width:calc(var(--bw) + 40px)}
  .ms-fs .ms-act{position:absolute;right:calc(8px + env(safe-area-inset-right));bottom:calc(8px + env(safe-area-inset-bottom));width:var(--pw);margin:0}
}

/* ลูกเต๋า 3D */
.ms-dice{gap:16px;perspective:600px}
.ms-cw{position:relative;width:44px;height:44px;--hz:22px}
.ms-cube{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .95s cubic-bezier(.2,.9,.25,1)}
.ms-face{position:absolute;inset:0;border-radius:10px;background:linear-gradient(145deg,#fff,#F3EDF2);box-shadow:inset 0 0 0 2px #E6D3DC,inset 0 -3px 6px #0000000d;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.ms-face i{position:absolute;width:18%;height:18%;margin:-9% 0 0 -9%;border-radius:50%;background:#3B2340;box-shadow:inset 0 1px 1px #0005}
.ms-face i.r{width:24%;height:24%;margin:-12% 0 0 -12%;background:#E5484D}
.ms-csh{position:absolute;left:4px;right:4px;bottom:-8px;height:8px;border-radius:50%;background:#0000002a;filter:blur(2px)}
.ms-dice.roll .ms-cw{animation:msToss .95s cubic-bezier(.3,.7,.4,1)}
.ms-dice.roll .ms-cw:nth-child(2){animation-delay:.05s}
.ms-dice.roll .ms-csh{animation:msTossSh .95s cubic-bezier(.3,.7,.4,1)}
@keyframes msToss{0%{transform:translate(-40px,-70px) scale(.6);opacity:0}15%{opacity:1}45%{transform:translate(0,-26px)}62%{transform:translate(0,0)}74%{transform:translate(0,-8px)}86%,100%{transform:none}}
@keyframes msTossSh{0%{opacity:0;transform:scale(.4)}62%{opacity:1;transform:scale(1)}74%{transform:scale(.8)}100%{transform:none}}
.ms-dice.roll .ms-die{animation:none}
.ms-burst{position:absolute;left:50%;top:50%;width:0;height:0;pointer-events:none}
.ms-burst i{position:absolute;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:var(--c);animation:msBurst .9s ease-out forwards}
@keyframes msBurst{0%{transform:rotate(var(--a)) translateY(0) scale(.4)}70%{opacity:1}100%{transform:rotate(var(--a)) translateY(-70px) scale(1);opacity:0}}
/* เหรียญบิน */
.ms-flycoin{position:absolute;z-index:400;width:16px;height:16px;margin:-8px;border-radius:50%;pointer-events:none;background:radial-gradient(circle at 35% 35%,#FFF6B0,#F2B705 60%,#C78A10);box-shadow:0 0 0 1.5px #C78A10,0 2px 4px #0003;opacity:0;animation:msFlyX .85s cubic-bezier(.4,0,.6,1) forwards,msFlyY .85s cubic-bezier(.2,.8,.4,1) forwards}
.ms-flycoin::after{content:'฿';position:absolute;inset:0;display:grid;place-items:center;font:900 9px/1 sans-serif;color:#9A6A10}
@keyframes msFlyX{0%{opacity:1;translate:0 0}100%{opacity:1;translate:var(--dx) var(--dy)}}
@keyframes msFlyY{0%{transform:translateY(0) scale(.6)}40%{transform:translateY(var(--arc)) scale(1.15)}100%{transform:translateY(0) scale(.7)}}
[data-cash].up{color:#1F9A55!important;text-shadow:0 0 8px #8FE0B0}
[data-cash].dn{color:#D63A44!important}
/* กลางวันกลางคืน */
.ms-rd b{display:inline-flex;align-items:center;gap:6px}
.ms-todic{display:inline-block;width:18px;height:18px}.ms-todic svg{width:100%;height:100%;display:block}
.ms-sky{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:0;transition:opacity 2.5s,background 2.5s;background:linear-gradient(180deg,#1A2260cc,#3B2C7Aaa)}
.ms-sky b{position:absolute;width:3px;height:3px;border-radius:50%;background:#FFF6C8;box-shadow:0 0 4px #FFF6C8;opacity:0;animation:msTw 2.4s ease-in-out infinite}
.ms-moon{position:absolute;right:16%;top:12%;width:14%;aspect-ratio:1;border-radius:50%;box-shadow:inset -7px -2px 0 0 #FFE07A;transform:rotate(-20deg);opacity:0;transition:opacity 2.5s}
@keyframes msTw{50%{opacity:.25}}
.tod-eve .ms-sky{opacity:1;background:linear-gradient(180deg,#FF9A5A70,#E86FB040)}
.tod-night .ms-sky{opacity:1}
.tod-night .ms-sky b{opacity:1}.tod-night .ms-moon{opacity:1}
.ms-board{transition:transform .7s cubic-bezier(.3,1.2,.4,1),box-shadow .7s,filter 2.5s}
.ms-lm .ms-lmsvg{transition:filter 2.5s}
.tod-eve .ms-board{filter:sepia(.18) saturate(1.1) brightness(.96)}
.tod-night .ms-board{filter:brightness(.72) saturate(.85) hue-rotate(-8deg)}
.tod-night .ms-lm .ms-lmsvg{filter:brightness(.78) saturate(.85)}
.tod-night .ms-lm.owned .ms-lmsvg{filter:brightness(1.05) drop-shadow(0 0 3px #FFD86B) drop-shadow(0 0 7px #FFB84D)}
.tod-night .ms-lm[data-lv="4"] .ms-lmsvg{filter:brightness(1.15) drop-shadow(0 0 5px #FFF0A0) drop-shadow(0 0 12px #FFC93C)}
.tod-night .ms-lbl{background:#2B2550f0}.tod-night .ms-lbl b{color:#F4ECFF}.tod-night .ms-lbl small{color:#C9BDF0}
.tod-night .ms-lm.owned .ms-lbl{background:var(--oc)}.tod-night .ms-lm.owned .ms-lbl b{color:#3B2340}.tod-night .ms-lm.owned .ms-lbl small{color:#3B2340}
/* ธีม: ทุ่งดอกไม้ชมพู */
.ms-land{fill:#B9E8C9;stroke:#fff}
.th-pink .ms-board{background:linear-gradient(145deg,#FFD6E8,#FFEAF3 45%,#F4DCFF);box-shadow:inset 0 0 0 3px #fff,0 4px 0 #E8A9C6}
.ms-stage.d3 .th-pink .ms-board,.th-pink .ms-stage.d3 .ms-board{box-shadow:inset 0 0 0 3px #fff,0 10px 0 #E39CBE,0 26px 30px #3B234030}
.th-pink .ms-mid{background:radial-gradient(circle at 50% 50%,#FFFFFFcc 0 28%,transparent 29%),radial-gradient(#FF8FB880 2px,transparent 2.6px) 0 0/18px 18px,radial-gradient(#FFE36E90 1.6px,transparent 2.2px) 9px 9px/18px 18px,linear-gradient(160deg,#FFC2DC,#FFE6C9)}
.th-pink .ms-land{fill:#C8F0B8;stroke:#fff}
.th-pink.ms-wrap{background:radial-gradient(120% 60% at 50% 0%,#FFE0EE,#FFF4F8 60%,#FFF0F6)}
/* ธีม: เมืองหิมะ */
.th-snow .ms-board{background:linear-gradient(145deg,#E3F1FF,#FFFFFF 45%,#DCEBFA);box-shadow:inset 0 0 0 3px #fff,0 4px 0 #B9D4EE}
.th-snow .ms-stage.d3 .ms-board{box-shadow:inset 0 0 0 3px #fff,0 10px 0 #A9C8E6,0 26px 30px #1B3A6030}
.th-snow .ms-mid{background:radial-gradient(circle at 50% 50%,#FFFFFFdd 0 28%,transparent 29%),linear-gradient(160deg,#BFDDF7,#EEF6FF)}
.th-snow .ms-land{fill:#FFFFFF;stroke:#A9C8E6}
.th-snow .ms-mid::after{content:'';position:absolute;inset:-20% 0 0;z-index:1;pointer-events:none;background:radial-gradient(#fff 1.6px,transparent 2.2px) 0 0/22px 22px,radial-gradient(#ffffffcc 1.2px,transparent 1.8px) 11px 7px/17px 17px;animation:msSnow 6s linear infinite}
@keyframes msSnow{to{transform:translateY(20%)}}
.th-snow.ms-wrap{background:linear-gradient(180deg,#E8F2FC,#F7FBFF)}
/* ธีม: นีออนกลางคืน */
.gm-root.ms-dark{background:radial-gradient(120% 70% at 50% 0%,#2B1E5C,#15112A 70%)}
.th-neon.ms-wrap{color:#F4ECFF}
.th-neon .ms-board{background:linear-gradient(145deg,#241C45,#1A1436);box-shadow:inset 0 0 0 2px #FF6FD8,0 0 14px #FF6FD8aa,0 4px 0 #4A2F9E}
.th-neon .ms-stage.d3 .ms-board{box-shadow:inset 0 0 0 2px #FF6FD8,0 0 18px #FF6FD8aa,0 10px 0 #3A237E,0 26px 30px #0008}
.th-neon .ms-mid{background:radial-gradient(circle at 50% 50%,#3A2C78cc 0 28%,transparent 29%),radial-gradient(#7EE8FF40 1.2px,transparent 1.6px) 0 0/12px 12px,linear-gradient(160deg,#1D1640,#2B1E5C)}
.th-neon .ms-land{fill:#3A2C78;stroke:#7EE8FF}
.th-neon .ms-mid::before{border-color:#FF6FD880}
.th-neon .ms-tile{background:#2C2352;box-shadow:0 0 0 1px #6E4BD8,0 1.5px 0 #0006}
.th-neon .ms-tile b{color:#F4ECFF}.th-neon .ms-tile small{color:#B9A8E8}
.th-neon .ms-tile.t-start,.th-neon .ms-tile.t-jail,.th-neon .ms-tile.t-free,.th-neon .ms-tile.t-gojail,.th-neon .ms-tile.t-chance,.th-neon .ms-tile.t-chest{background:#34295F}
.th-neon .ms-tile.owned{background:color-mix(in srgb,var(--oc) 40%,#2C2352)}
.th-neon .ms-band{box-shadow:0 0 6px var(--gc)}
.th-neon .ms-lbl{background:#2C2352f0;box-shadow:0 0 6px var(--gc)}.th-neon .ms-lbl b{color:#fff}.th-neon .ms-lbl small{color:#C9BDF0}
.th-neon .ms-pl{background:#2C2352;border-color:#2C2352;color:#F4ECFF;box-shadow:0 2px 10px #0006}
.th-neon .ms-pn small{color:#B9A8E8}
.th-neon .ms-ib,.th-neon .ms-rd b{background:#2C2352;color:#FFB3EC;box-shadow:0 0 0 1px #6E4BD8}
.th-neon .ms-wait{background:#2C2352;color:#C9BDF0}
.th-neon .ms-bub span{background:#2C2352f2;color:#F4ECFF;box-shadow:0 0 10px #FF6FD866}
.th-neon .ms-lm .ms-lmsvg{filter:drop-shadow(0 0 3px #7EE8FF88)}
/* หน้าต่างแต่งเกม */
.ms-sty .ms-sh{display:block;text-align:left;margin:10px 0 6px;font-size:12px;font-weight:700;color:#8A7590}
.ms-ths{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ms-ths button,.ms-tks2 button{border:2px solid #F3E6EC;background:#fff;border-radius:14px;padding:6px;cursor:pointer;font:inherit;color:#3B2340;display:flex;flex-direction:column;align-items:center;gap:4px}
.ms-ths button.on,.ms-tks2 button.on{border-color:#E0699B;box-shadow:0 0 0 3px #F9A8C955}
.ms-ths i{display:block;width:100%;height:38px;border-radius:9px}
.ms-ths span,.ms-tks2 span{font-size:12px;font-weight:700}
.ms-tks2{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.ms-tks2 button{padding:4px 2px}.ms-tks2 .ms-tk-svg{width:46px;height:46px}
.ms-tks2 span{font-size:10px;line-height:1.2;text-align:center}
.ms-note{margin:8px 0 0;font-size:11.5px;color:#8A7590}
.ms-sty .gm-btn{width:100%;margin-top:12px}

/* ===== ลูกเล่นใหม่ ===== */
.ms-tile.t-wheel{background:linear-gradient(135deg,#FFF3C4,#fff)}.ms-tile.t-tour{background:linear-gradient(135deg,#DDF2FF,#fff)}
.ms-tile.t-wheel .ms-ic{animation:msSpin 6s linear infinite}
.th-neon .ms-tile.t-wheel,.th-neon .ms-tile.t-tour{background:#34295F}
/* โหมดแตะเลือก */
.ms-stage.pick .ms-tile:not(.pk){filter:grayscale(.5) brightness(.85)}
.ms-stage.pick .ms-tile.pk{box-shadow:inset 0 0 0 2.5px #FFC93C,0 0 10px #FFC93C;animation:msPk 1.2s ease-in-out infinite;cursor:pointer}
.ms-stage[data-pick="quake"] .ms-tile.pk{box-shadow:inset 0 0 0 2.5px #E5484D,0 0 10px #E5484D}
.ms-stage.pick .ms-lm.pk .ms-lmsvg{filter:drop-shadow(0 0 4px #FFC93C) drop-shadow(0 0 8px #FFC93C)}
.ms-stage[data-pick="quake"] .ms-lm.pk .ms-lmsvg{filter:drop-shadow(0 0 4px #E5484D) drop-shadow(0 0 8px #FF8080)}
.ms-stage.pick .ms-lm:not(.pk){opacity:.6}
@keyframes msPk{50%{filter:brightness(1.08)}}
.ms-pickbn{position:absolute;z-index:120;left:50%;top:6px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:7px 8px 7px 14px;border-radius:999px;background:#3B2340e8;color:#fff;font-size:12.5px;white-space:nowrap;box-shadow:0 6px 16px #0004;animation:gmPop .35s cubic-bezier(.3,1.5,.5,1)}
.ms-pickbn b{color:#FFD25E}.ms-pickbn button{border:none;border-radius:999px;padding:4px 10px;background:#fff;color:#3B2340;font:700 12px inherit;cursor:pointer}
.ms-pickbn:not(:has(button)){padding-right:14px}
.ms-tk.flying{transition:left 1s cubic-bezier(.45,0,.55,1),top 1s cubic-bezier(.45,0,.55,1)!important}
.ms-tk.flying .ms-tk-svg{animation:msFlyTk 1s ease-in-out}
@keyframes msFlyTk{0%{transform:none}40%{transform:translateY(-90%) scale(1.5) rotate(-8deg)}70%{transform:translateY(-70%) scale(1.4) rotate(6deg)}100%{transform:none}}
/* แถบภารกิจ + การ์ดในมือ */
.ms-sub{display:flex;gap:6px;align-items:stretch;margin-bottom:6px;min-width:0}
.ms-mis{flex:1;min-width:0;display:flex;align-items:center;gap:6px;padding:5px 9px;border-radius:12px;border:1.5px dashed #D9B8F5;background:#FBF6FF;color:#5E3E8A;font:600 11.5px inherit;text-align:left;cursor:pointer;line-height:1.25}
.ms-mis i{flex:none;width:18px;height:18px;color:#B48BF0}.ms-mis i svg{width:100%;height:100%}
.ms-mis span{min-width:0;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.ms-mis small{display:block;font-size:10px;color:#9A7CC4;font-weight:700}
.ms-mis.ms-done{border-style:solid;border-color:#8FE0B0;background:#EFFBF3;color:#2E7A50}.ms-mis.ms-done i{color:#2E9663}
.ms-hand{display:flex;gap:4px;flex:none}
.ms-hc{width:52px;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 2px;border-radius:12px;border:none;background:#fff;box-shadow:0 2px 6px #3B23401f;cursor:pointer;font:inherit;color:#3B2340;animation:gmPop .4s cubic-bezier(.3,1.5,.5,1)}
.ms-hc svg{width:24px;height:24px}.ms-hc b{font-size:9.5px;line-height:1.1;font-weight:800;text-align:center}
.ms-hc.k-quake{background:linear-gradient(160deg,#FFF0E0,#fff)}.ms-hc.k-quake.on{box-shadow:0 0 0 2.5px #E5484D,0 0 12px #E5484D88}
.th-neon .ms-mis{background:#2C2352;border-color:#6E4BD8;color:#E5D9FF}.th-neon .ms-mis small{color:#B9A8E8}.th-neon .ms-hc{background:#2C2352;color:#F4ECFF}
.ms-roll.alt{background:linear-gradient(135deg,#B9C3D6,#8E9AAE);box-shadow:0 5px 0 #6E7A8E;animation:none;font-size:15px}
/* วงล้อ */
.ms-whl{position:absolute;inset:0;z-index:35;display:grid;place-items:center;background:#2A163250;animation:gmIn .25s both;transition:opacity .4s}
.ms-whl.bye{opacity:0}
.ms-whc{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 18px 18px;border-radius:28px;background:#fff;box-shadow:0 24px 60px #0005;animation:msCardIn .45s cubic-bezier(.3,1.4,.5,1) both}
.ms-whc>small{font-weight:700;color:#8A7590;font-size:13px}
.ms-wwrap{position:relative;width:min(250px,66vw);aspect-ratio:1}
.ms-wsvg{width:100%;height:100%;display:block;filter:drop-shadow(0 6px 10px #0003)}
.ms-wrot{transform-origin:100px 100px;transition:transform 2.1s cubic-bezier(.12,.85,.25,1)}
.ms-wpin{position:absolute;left:50%;top:-8px;width:26px;height:30px;margin-left:-13px;background:#E5484D;clip-path:polygon(50% 100%,0 0,100% 0);filter:drop-shadow(0 2px 2px #0004)}
.ms-wres{min-height:28px;font-size:20px;font-weight:900;color:#C94C84;opacity:0;transform:scale(.6);transition:all .35s cubic-bezier(.3,1.6,.5,1)}
.ms-wres.on{opacity:1;transform:none}
/* ป้ายประกาศกลางจอ */
.ms-ban{position:absolute;inset:0;z-index:36;display:grid;place-items:center;pointer-events:auto;transition:opacity .4s}
.ms-ban.bye{opacity:0}
.ms-banc{position:relative;min-width:min(300px,84vw);padding:22px 20px 18px;border-radius:24px;text-align:center;background:linear-gradient(160deg,#B48BF0,#E86FB0);color:#fff;box-shadow:0 20px 50px #0005;animation:msCardIn .5s cubic-bezier(.3,1.5,.5,1) both}
.ms-ban.ms-fest .ms-banc{background:linear-gradient(160deg,#F49A3C,#E5484D)}
.ms-banc b{display:block;font-size:24px;font-weight:900;text-shadow:0 2px 0 #0002}
.ms-banc span{display:block;margin-top:4px;font-size:14px;font-weight:600}
.ms-banc em{display:inline-block;margin-top:10px;padding:4px 14px;border-radius:999px;background:#FFD25E;color:#7A4A00;font:900 18px inherit;font-style:normal;animation:gmPop .5s .3s both}
.ms-banrib{position:absolute;left:50%;top:-16px;width:44px;height:44px;margin-left:-22px;border-radius:50%;background:#FFD25E radial-gradient(circle,#FFF3A0 0 30%,transparent 32%);box-shadow:0 0 0 4px #fff}
/* แผ่นดินไหว */
.ms-stage.shake{animation:msShake .6s cubic-bezier(.36,.07,.19,.97)}
@keyframes msShake{10%,90%{transform:translate(-2px,1px)}20%,80%{transform:translate(4px,-2px)}30%,50%,70%{transform:translate(-6px,2px)}40%,60%{transform:translate(6px,-1px)}}
.ms-lm.crack .ms-lmsvg{animation:msCrack 1.2s ease-out}
@keyframes msCrack{0%,40%{filter:sepia(1) hue-rotate(-40deg) saturate(3)}10%,30%{transform:rotate(-8deg)}20%{transform:rotate(8deg)}50%{transform:scale(.8,.7)}100%{transform:none}}
.ms-lm.shielded .ms-lmi::after{content:'';position:absolute;inset:-20% -30% -5%;border-radius:50% 50% 45% 45%;background:radial-gradient(circle,#9ED8FF00 50%,#9ED8FFaa 70%,#7EC8F0 72%,transparent 75%);animation:msShield 1.3s ease-out forwards}
@keyframes msShield{0%{transform:scale(.3);opacity:0}30%{transform:scale(1.05);opacity:1}100%{opacity:0}}
/* เทศกาล */
.ms-lm.ms-fest .ms-lbl{background:linear-gradient(90deg,#FFE36E,#FFC2DC)!important;box-shadow:0 0 0 1.5px #F49A3C,0 0 10px #FFC93C}
.ms-lm.ms-fest .ms-lbl small{color:#B0431A!important;font-weight:900}
.ms-lm.ms-fest .ms-lmi::before{content:'';position:absolute;left:-25%;right:-25%;top:-30%;height:60%;pointer-events:none;background:radial-gradient(circle,#FF6FA8 0 2px,transparent 2.5px) 10% 30%/30% 50%,radial-gradient(circle,#FFD25E 0 2px,transparent 2.5px) 60% 10%/35% 45%,radial-gradient(circle,#7EC8F0 0 2px,transparent 2.5px) 80% 60%/30% 50%;animation:msFw 1.4s ease-out infinite}
@keyframes msFw{0%{transform:scale(.4);opacity:0}30%{opacity:1}100%{transform:scale(1.3);opacity:0}}
.ms-lm.ms-fest .ms-plinth{background:repeating-linear-gradient(90deg,#F48BB4 0 6px,#FFD25E 6px 12px,#7EC8F0 12px 18px)!important}
/* หน้าจบ สถิติ อันดับ */
.ms-winby{margin:4px 0 2px;color:#E5484D;font-weight:900;font-size:16px}
.ms-pts{margin:2px 0 6px;font-size:12.5px;color:#2E9663;font-weight:700}
.ms-newb{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:4px 0 8px;padding:8px;border-radius:14px;background:#FFF8E1}
.ms-newb>small{width:100%;font-weight:800;color:#B07A00}
.ms-newb span{display:flex;flex-direction:column;align-items:center;width:84px}.ms-newb .ms-bdg{width:40px;height:46px;animation:gmPop .6s cubic-bezier(.3,1.5,.5,1) both}.ms-newb b{font-size:11px;text-align:center;margin:0!important;color:#3B2340!important}
.ms-sgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}
.ms-sgrid span{display:flex;flex-direction:column;align-items:center;padding:8px 4px;border-radius:12px;background:#FAF5F8}
.ms-sgrid b{font-size:17px!important;margin:0!important;color:#C94C84!important;font-variant-numeric:tabular-nums}.ms-sgrid small{font-size:10.5px;color:#8A7590}
.ms-bgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;max-height:42vh;overflow:auto;text-align:left}
.ms-bgrid span{display:grid;grid-template-columns:38px 1fr;grid-template-rows:auto auto;column-gap:6px;align-items:center;padding:6px;border-radius:12px;background:#F7F4F9;opacity:.75}
.ms-bgrid span.on{background:#FFF8E1;opacity:1}
.ms-bgrid .ms-bdg{grid-row:1/3;width:36px;height:42px}
.ms-bgrid b{font-size:12px!important;margin:0!important;color:#3B2340!important;font-family:inherit!important}.ms-bgrid small{font-size:10px;color:#8A7590;line-height:1.25}
.ms-stat .gm-btn,.ms-rkw .gm-btn{width:100%;margin-top:10px}
.ms-rkme{margin:4px 0 8px;font-size:14px}.ms-rkme b{font-size:20px!important;color:#C94C84!important;margin:0 4px!important}
.ms-rkl{display:flex;flex-direction:column;gap:4px;max-height:44vh;overflow:auto;text-align:left}
.ms-rkr{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:12px;background:#FAF5F8;font-size:13px}
.ms-rkr.me{background:#FFF0F6;box-shadow:inset 0 0 0 1.5px #F48BB4}
.ms-rkr span{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#E8E3EC;font-weight:900;font-size:12px;flex:none}
.ms-rkr span.p1{background:#FFD25E}.ms-rkr span.p2{background:#D6DCE6}.ms-rkr span.p3{background:#E8B98A}
.ms-rkr b{flex:1;font-size:13px!important;margin:0!important;color:#3B2340!important;font-family:inherit!important}.ms-rkr em{font-style:normal;font-weight:800;color:#C94C84}
.ms-cq{margin:10px 0 0;font-size:14px;line-height:1.5}
.ms-pre .gm-lv{margin-bottom:6px}
.ms-prebtn{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.ms-prebtn .gm-btn{margin:0;font-size:13px}

/* ข่าวโลก ติดหนี้ บอทเล่นแทน */
.ms-ban.ms-news .ms-banc{background:linear-gradient(160deg,#3E5FD6,#7E5BC9)}
.ms-evp{display:block;margin-top:3px;padding:2px 9px;border-radius:999px;background:#3E5FD6;color:#fff!important;font-size:10.5px!important;font-weight:700;white-space:nowrap;animation:gmPop .4s both}
.ms-sale{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:999px;background:#E5484D;color:#fff;font-style:normal;font-size:12px;font-weight:800}
.ms-dbc header{padding-bottom:14px}.ms-dbc header b{font-size:24px}
.ms-dsub{margin:10px 14px 8px;font-size:12.5px;color:#6A5A70;line-height:1.5}
.ms-dlist{display:flex;flex-direction:column;gap:6px;padding:0 12px;max-height:46vh;overflow:auto}
.ms-dlist button{display:flex;align-items:center;gap:8px;padding:6px 10px 6px 6px;border-radius:14px;border:none;border-left:5px solid var(--gc);background:#FAF5F8;cursor:pointer;font:inherit;color:#3B2340;text-align:left}
.ms-dlist button:active{transform:scale(.98)}
.ms-dlm2{width:30px;height:40px;flex:none}.ms-dlm2 svg{width:100%;height:100%}
.ms-dtx{flex:1;min-width:0;display:flex;flex-direction:column}.ms-dtx b{font-size:14px}.ms-dtx small{font-size:11.5px;color:#8A7590}
.ms-dlist em{font-style:normal;font-weight:900;color:#1F9A55;font-size:14px}
.ms-autob{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;border-radius:16px;background:#FFF4C6;color:#7A4A00;font-weight:700;font-size:13px}
.ms-autob button{border:none;border-radius:12px;padding:8px 12px;background:#E0699B;color:#fff;font:800 13px inherit;cursor:pointer}
/* การ์ดซื้อเมืองใบใหญ่ */
.ms-buy{position:absolute;inset:0;z-index:30;display:grid;place-items:center;padding:14px;background:#2A163245;animation:gmIn .25s both}
.ms-buy.bye{opacity:0;transition:opacity .2s}
.ms-bc{width:min(350px,94vw);max-height:94%;overflow-y:auto;background:#fff;border-radius:28px;box-shadow:0 24px 60px #0005;animation:msCardIn .5s cubic-bezier(.3,1.4,.5,1) both;text-align:center;padding-bottom:14px}
@keyframes msCardIn{0%{transform:translateY(50px) scale(.8);opacity:0}100%{transform:none;opacity:1}}
.ms-bc header{background:linear-gradient(160deg,var(--gc),color-mix(in srgb,var(--gc) 65%,#fff));color:#fff;padding:14px 16px 50px;text-shadow:0 1px 2px #0003}
.ms-bc header small{display:block;font-size:12px;font-weight:700}
.ms-bc header b{display:flex;align-items:center;justify-content:center;gap:8px;font-size:26px;font-weight:900;color:#fff;margin:2px 0 0}
.ms-bc header .ms-fl{width:34px;margin:0}
.ms-bstage{position:relative;height:150px;margin-top:-46px;display:grid;place-items:end center}
.ms-ray{position:absolute;left:50%;top:46%;width:240px;height:240px;margin:-120px;border-radius:50%;background:repeating-conic-gradient(from 0deg,#FFE9A8 0 10deg,transparent 10deg 20deg);-webkit-mask:radial-gradient(circle,#000 25%,transparent 68%);mask:radial-gradient(circle,#000 25%,transparent 68%);animation:msSpin 16s linear infinite;opacity:.85}
.ms-blm{position:relative;width:108px;height:144px;display:block;transform-origin:50% 100%;animation:msRise 1s cubic-bezier(.3,1.6,.5,1) both,msBlm 2.4s 1s ease-in-out infinite}
.ms-blm svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 6px 6px #0003)}
.ms-blm.lv4 svg{filter:drop-shadow(0 0 6px #FFE36E) drop-shadow(0 0 14px #FFC93C)}
@keyframes msBlm{50%{transform:translateY(-6px)}}
.ms-bpl{position:absolute;bottom:-6px;left:50%;width:140px;height:24px;margin-left:-70px;border-radius:50%;background:radial-gradient(#0000002a,transparent 70%)}
.ms-bup{margin:8px 0 0;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px;color:#8A7590}
.ms-bup svg{width:18px;height:18px;color:var(--gc)}.ms-bup b{color:#3B2340}
.ms-bprice{margin-top:8px}.ms-bprice small{display:block;font-size:12px;color:#8A7590}
.ms-bprice b{font-size:32px;font-weight:900;color:#C94C84;font-variant-numeric:tabular-nums;line-height:1.1}
.ms-bsub{margin:2px 14px 8px;font-size:12.5px;color:#8A7590}.ms-bsub b{color:#C94C84}
.ms-ladder{display:flex;gap:4px;padding:0 10px;justify-content:center}
.ms-ladder span{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 2px;border-radius:12px;background:#FAF5F8}
.ms-ladder span.hi{background:#FFF4C6;box-shadow:inset 0 0 0 1.5px #F2CC2E}
.ms-ladder i{height:16px;display:flex;align-items:flex-end;justify-content:center}.ms-ladder i .ms-bd{width:12px}.ms-ladder i .ms-bd.sm{width:10px}.ms-ladder i .ms-bd.lm{width:13px}
.ms-ladder small{font-size:10px;color:#8A7590;white-space:nowrap}
.ms-ladder b{font-size:11.5px;font-weight:800;font-variant-numeric:tabular-nums;color:#3B2340}
.ms-grp{margin:10px 12px 0;padding:8px;border-radius:14px;background:#F7F3FA;display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
.ms-grp>small{width:100%;font-size:11px;color:#8A7590}
.ms-grp span{display:flex;align-items:center;gap:5px;padding:4px 8px;border-radius:10px;background:var(--oc,#fff);font-size:12.5px;font-weight:700;color:#3B2340;box-shadow:inset 0 0 0 1.5px var(--od,#E6D3DC)}
.ms-grp span.me{box-shadow:inset 0 0 0 2px var(--gc)}
.ms-grp .ms-fl{width:18px;margin:0}.ms-grp em{font-style:normal;font-size:10.5px;color:#6A5A70;font-weight:600}
.ms-bleft{margin:10px 0 0;font-size:13px;color:#6A5A70}.ms-bleft .no{color:#D63A44}
.ms-bbt{display:grid;grid-template-columns:1fr 1.4fr;gap:8px;padding:12px 14px 0}
.ms-bbt .gm-btn{margin:0}.ms-bbt .gm-btn[disabled]{opacity:.45;pointer-events:none}
/* เมนูเกม */
.ms-more .ms-hist{display:flex;flex-direction:column;gap:4px;text-align:left;margin:8px 0 10px;max-height:38vh;overflow:auto}
.ms-more .ms-hist small{font-size:11px;color:#8A7590}
.ms-more .ms-hist span{font-size:12.5px;padding:5px 9px;border-radius:9px;background:#FAF5F8;line-height:1.4}
.ms-more .ms-hist span.new{background:#FFF0F6;font-weight:700}
.ms-sw{display:flex;align-items:center;gap:8px;justify-content:center;font-size:14px;margin:4px 0 8px;cursor:pointer}
.ms-sw input{width:20px;height:20px;accent-color:#E0699B}
.ms-more .gm-btn{width:100%;margin-top:6px}
@media (prefers-reduced-motion: reduce){.ms-blm,.ms-ray,.ms-mid::before,.ms-roll,.ms-roll .ms-die,.ms-tk.turn::before,.ms-bd.lm{animation:none}}

/* การ์ดดวงเต็มจอ */
.ms-fpop{position:fixed;inset:0;z-index:9800;display:grid;place-items:center;background:radial-gradient(circle,color-mix(in srgb,var(--fc) 40%,#000c),#000d);animation:gmIn .2s both;transition:opacity .35s;cursor:pointer}.ms-fpop.bye{opacity:0}
.ms-fcard{width:min(84vw,340px);padding:12px;border-radius:22px;background:linear-gradient(180deg,#FFFDF6,#FFF2E0);border:5px solid var(--fc);box-shadow:0 0 0 4px #fff,0 0 40px var(--fc),0 20px 40px #000a;display:flex;flex-direction:column;gap:8px;align-items:center;animation:msFIn .7s cubic-bezier(.2,1.4,.4,1) both}
@keyframes msFIn{0%{transform:rotateY(180deg) scale(.3);opacity:0}60%{transform:rotateY(0) scale(1.06);opacity:1}100%{transform:none}}
.ms-fhd{width:100%;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;background:linear-gradient(180deg,var(--fc),var(--fd));color:#fff}
.ms-fhd span{font:900 13px system-ui;background:#0004;border-radius:999px;padding:2px 8px}.ms-fhd b{flex:1;text-align:center;font:900 20px var(--head,inherit);text-shadow:0 2px 0 #0005}
.ms-fcat{font-style:normal;font:900 12px system-ui;color:#fff;background:var(--fc);border-radius:999px;padding:2px 12px;align-self:flex-start}
.ms-fimg{width:100%;border-radius:14px;overflow:hidden;border:3px solid #fff;box-shadow:0 4px 10px #0003}.ms-fimg svg{display:block;width:100%;height:auto}
.ms-fspark{animation:msFsp .3s steps(2) infinite}@keyframes msFsp{50%{opacity:.3}}
.ms-fd{margin:0;padding:8px 10px;border-radius:12px;background:#EAF4FF;border:2px solid #9ED8FF;font-weight:700;font-size:14px;color:#2A3A5A;text-align:center}
.ms-fnote{margin:0;padding:6px 10px;border-radius:12px;background:#FFF3C8;border:2px solid #FFD23F;font-weight:800;font-size:13px;color:#7A5000;text-align:center}
.ms-fcard small{color:#9A8AB0;font-size:11px}
/* สมุดการ์ด */
.ms-fidx{position:fixed;inset:0;z-index:9700;background:#1A1040e6;display:grid;place-items:center;padding:14px;animation:gmIn .2s both}
.ms-fbox{width:min(96vw,560px);max-height:88vh;display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:22px;background:#FFFDF6;border:4px solid #E86FB0}
.ms-fbh{display:flex;align-items:center;justify-content:space-between}.ms-fbh b{font:900 20px var(--head,inherit);color:#C94C84}.ms-fbh button{border:none;background:#E5484D;color:#fff;font-weight:900;width:34px;height:34px;border-radius:10px}
.ms-ftabs{display:flex;gap:6px;flex-wrap:wrap}.ms-ftabs button{border:2px solid var(--fc);background:#fff;color:var(--fc);font-weight:900;border-radius:999px;padding:4px 12px}.ms-ftabs button.on{background:var(--fc);color:#fff}
.ms-fcnt{margin:0;font-size:12px;color:#7E6A9A}
.ms-fgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;overflow:auto;padding:2px}
.ms-fgrid button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px;border-radius:14px;border:2px solid var(--fc);background:#fff;font:inherit}.ms-fgrid svg{width:100%;height:auto;border-radius:10px}
.ms-fgrid b{font-size:12px;color:#3B2350;line-height:1.2}.ms-fgrid small{font-size:10px;color:var(--fc);font-weight:800}
.ms-fgrid button.lock svg{filter:grayscale(1) brightness(.5)}.ms-fgrid button.lock{opacity:.8}
/* ป้ายข่าว */
.ms-news{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 64px);transform:translateX(-50%);z-index:9600;display:flex;flex-direction:column;align-items:center;padding:6px 18px;border-radius:14px;background:linear-gradient(180deg,#2A1650,#1A0B33);border:3px solid var(--nc);box-shadow:0 0 18px var(--nc),0 6px 16px #0006;color:#fff;pointer-events:none;animation:msNews 3.2s both;max-width:92vw;text-align:center}
.ms-news small{font:900 10px system-ui;color:var(--nc);background:#fff;border-radius:999px;padding:0 8px;margin-bottom:2px}.ms-news b{font:900 15px var(--head,inherit)}
@keyframes msNews{0%{transform:translate(-50%,-60px);opacity:0}10%{transform:translate(-50%,0);opacity:1}85%{opacity:1}100%{transform:translate(-50%,-20px);opacity:0}}
/* อันดับ */
.ms-pl{position:relative}.ms-rk{position:absolute;top:-8px;left:-6px;font-style:normal;font:900 11px system-ui;color:#fff;background:#8E88A0;border-radius:999px;padding:1px 7px;border:2px solid #fff;box-shadow:0 2px 4px #0003}
.ms-rk.r1{background:linear-gradient(180deg,#FFE36E,#E2A400);color:#5A3A00}.ms-rk.r2{background:linear-gradient(180deg,#E8ECF4,#9AA4B8);color:#2A3040}.ms-rk.r3{background:linear-gradient(180deg,#FFC08A,#C9702A)}
.ms-nw{display:block;font-size:10px!important;opacity:.85}
.ms-endnow{margin-top:6px;width:100%}

/* ===== จอแนวตั้ง: กระดานใหญ่เต็มจอ ===== */
.ms-fs .ms-wrap.ms-tall{--bw:auto;padding:calc(4px + env(safe-area-inset-top)) 4px calc(6px + env(safe-area-inset-bottom))}
.ms-fs .ms-tall .ms-bar{height:40px}
.ms-fs .ms-tall .ms-prow{position:static;flex-direction:row;width:auto;gap:4px;margin:2px 0 0!important}
.ms-fs .ms-tall #msPB{display:none}
.ms-fs .ms-tall #msPT{margin-top:2px}
.ms-fs .ms-tall .ms-prow .ms-pl,.ms-fs .ms-tall .ms-prow .ms-pl:last-child{flex:1 1 0;width:auto;max-width:none;flex-direction:column;align-items:center;text-align:center;gap:1px;padding:6px 2px 4px;border-radius:14px}
.ms-fs .ms-tall .ms-prow .ms-pl .ms-pn,.ms-fs .ms-tall .ms-prow .ms-pl:last-child .ms-pn{align-items:center;width:100%}
.ms-fs .ms-tall .ms-prow .ms-av{width:30px;height:30px}
.ms-fs .ms-tall .ms-prow .ms-pn b{font-size:11px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ms-fs .ms-tall .ms-prow .ms-pn em{font-size:13px}
.ms-fs .ms-tall .ms-prow .ms-pn small{display:none}
.ms-fs .ms-tall .ms-prow .ms-pn small.ms-nw{display:block;font-size:9px!important;white-space:nowrap}
.ms-fs .ms-tall .ms-rk{top:-6px;left:50%;transform:translateX(-50%);font-size:9.5px;padding:0 6px}
.ms-fs .ms-tall .ms-stage,.ms-fs .ms-tall .ms-stage.d3{flex:1 1 0;height:auto;min-height:0;width:100%;margin:6px 0 0!important}
.ms-fs .ms-tall .ms-cam,.ms-fs .ms-tall .ms-stage.d3 .ms-cam{place-items:center;padding:0}
.ms-fs .ms-tall .ms-board,.ms-fs .ms-tall .ms-stage.d3 .ms-board{width:100%;height:100%;aspect-ratio:auto;box-sizing:border-box;gap:2.5px;padding:4px;
  grid-template-columns:1.32fr repeat(7,minmax(0,1fr)) 1.32fr;grid-template-rows:1.55fr repeat(7,minmax(0,1fr)) 1.55fr}
.ms-fs .ms-tall .ms-stage.d3 .ms-board{transform:rotateX(14deg) scale(.97);transform-origin:50% 60%}
.ms-fs .ms-tall .ms-act{position:static;width:auto;margin-top:6px}
.ms-fs .ms-tall .ms-ovl{top:50%}
.ms-fs .ms-tall .ms-tile{border-radius:9px}
.ms-fs .ms-tall .ms-tx b{font-size:10.5px}
.ms-fs .ms-tall .ms-tx small{font-size:9.5px}
.ms-fs .ms-tall .ms-lbl b{font-size:11px}
.ms-fs .ms-tall .ms-lbl small{font-size:9.5px}
.ms-fs .ms-tall .ms-die{width:58px;height:58px}
.ms-fs .ms-tall .ms-news{top:calc(env(safe-area-inset-top) + 150px)}
.ms-fs .ms-tall .ms-stage.d3 .ms-lm.sm .ms-lbl{padding:0 3px 1px}
.ms-fs .ms-tall .ms-stage.d3 .ms-lm.sm .ms-lbl b{font-size:9.5px}
.ms-fs .ms-tall .ms-stage.d3 .ms-lm.sm .ms-lbl small{font-size:8.5px}

/* จอกว้าง (คอม/แท็บเล็ตแนวนอน): ป้ายผู้เล่นซ้ายขวา ปุ่มอยู่ขวาล่าง */
@media (min-aspect-ratio:6/5) and (min-height:621px){
  .ms-fs .ms-prow .ms-av{width:52px;height:52px}
  .ms-fs .ms-prow .ms-pn b{font-size:15px}.ms-fs .ms-prow .ms-pn em{font-size:20px}.ms-fs .ms-prow .ms-pn small{font-size:12px}
  .ms-fs .ms-prow{gap:12px;top:calc(70px + env(safe-area-inset-top))}
  .ms-fs .ms-prow .ms-pl,.ms-fs .ms-prow .ms-pl:last-child{padding:8px 12px 8px 8px}
  .ms-fs .ms-act{gap:10px}
  .ms-fs .ms-roll{padding:16px;font-size:20px}
  .ms-fs .ms-bar{height:52px}
  .ms-fs .ms-cw{width:60px;height:60px;--hz:30px}
}
/* แนวตั้ง: ปุ่มกระชับ */
.ms-fs .ms-tall .ms-roll{padding:9px 14px;font-size:17px;border-radius:18px}
.ms-fs .ms-tall .ms-roll .ms-die{width:30px;height:30px}
.ms-fs .ms-tall .ms-act{gap:6px;min-height:0}
.ms-fs .ms-tall .ms-mis{padding:4px 9px}
.ms-fs .ms-tall .ms-endnow{margin:0;padding:7px;font-size:13px}
.ms-fs .ms-tall .ms-cw{width:52px;height:52px;--hz:26px}
.ms-fs .ms-tall .ms-stage.d3 .ms-board{transform:rotateX(14deg) scale(.98);transform-origin:50% 100%}
@media (min-width:640px){.ms-fs .ms-tall .ms-prow .ms-av{width:42px;height:42px}.ms-fs .ms-tall .ms-prow .ms-pn b{font-size:14px}.ms-fs .ms-tall .ms-prow .ms-pn em{font-size:18px}.ms-fs .ms-tall .ms-prow .ms-pn small.ms-nw{font-size:11px!important}
  .ms-fs .ms-tall .ms-tx b,.ms-fs .ms-tall .ms-lbl b{font-size:14px}.ms-fs .ms-tall .ms-tx small,.ms-fs .ms-tall .ms-lbl small{font-size:12px}.ms-fs .ms-tall .ms-cw{width:72px;height:72px;--hz:36px}.ms-fs .ms-tall .ms-roll{padding:14px;font-size:20px}}

@media (min-aspect-ratio:6/5){
  .ms-fs .ms-wrap{--bw:min(calc(100dvh - 92px - env(safe-area-inset-bottom)),calc(100vw - var(--pw) * 2 - 70px))}
  .ms-fs .ms-stage,.ms-fs .ms-stage.d3{height:calc(100dvh - 60px - env(safe-area-inset-top) - env(safe-area-inset-bottom));width:calc(var(--bw) + 40px)}
  .ms-fs .ms-stage .ms-cam,.ms-fs .ms-stage.d3 .ms-cam{place-items:center;padding:0}
  .ms-fs .ms-stage.d3 .ms-board{transform:rotateX(24deg);transform-origin:50% 100%}
}

@media (min-aspect-ratio:6/5) and (max-height:500px){
  .ms-fs .ms-act .ms-mis{display:none}
  .ms-fs .ms-prow{gap:5px}
  .ms-fs .ms-prow .ms-pn small:not(.ms-nw){display:none}
  .ms-fs .ms-wrap{--bw:min(calc(100dvh - 60px - env(safe-area-inset-bottom)),calc(100vw - var(--pw) * 2 - 60px))}
  .ms-fs .ms-stage.d3 .ms-lbl small{display:none}
  .ms-fs .ms-stage.d3 .ms-lbl{padding:0 3px}
  .ms-fs .ms-stage.d3 .ms-lbl b{font-size:8.5px}
  .ms-fs .ms-stage,.ms-fs .ms-stage.d3{height:calc(100dvh - 48px - env(safe-area-inset-top) - env(safe-area-inset-bottom))}
  .ms-fs .ms-endnow{padding:5px;font-size:12px}
}
@media (min-width:640px){.ms-fs .ms-tall .ms-stage.d3 .ms-lm.sm .ms-lbl b{font-size:12.5px}.ms-fs .ms-tall .ms-stage.d3 .ms-lm.sm .ms-lbl small{font-size:11px}}

/* 3D จริง */
.ms-stage.real .ms-cam{visibility:hidden}
.ms-stage.real .ms-cam *{pointer-events:none!important}
.ms-3d{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;border-radius:18px;z-index:1}
.ms-stage.real .ms-ovl{z-index:5}
.ms-stage.real{border-radius:18px;overflow:hidden}
.ms-fs .ms-wrap:not(.ms-tall) .ms-stage.real{width:calc(100vw - var(--pw,0px) * 2 - 40px);max-width:calc(100vw - 16px)}
.ms-dbl{font:900 44px var(--head,inherit);color:#FFD23F;-webkit-text-stroke:3px #C94C84;paint-order:stroke;text-shadow:0 4px 0 #C94C84,0 0 20px #fff;animation:msDbl 1.5s cubic-bezier(.2,1.5,.4,1) both}
@keyframes msDbl{0%{transform:scale(.2) rotate(-20deg);opacity:0}25%{transform:scale(1.25) rotate(4deg);opacity:1}40%{transform:scale(1)}85%{opacity:1}100%{transform:translateY(-30px);opacity:0}}
.ms-fs .ms-tall .ms-prow .ms-av .ms-tk-svg{width:118%;height:118%;margin-top:16%}
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
(function(){
  const css = `
.pcx{position:relative;display:flex;flex-direction:column;gap:8px;padding:10px 8px 6px;border-radius:24px;overflow:hidden;transition:background .4s;user-select:none;-webkit-user-select:none}
.pcx.th-dot{background:radial-gradient(#ffffff90 2px,transparent 2.6px) 0 0/18px 18px,linear-gradient(160deg,#FFE3EE,#FFF4F8)}
.pcx.th-line{background:linear-gradient(0deg,transparent 46%,#E86FB022 46% 54%,transparent 54%) 0 0/100% 64px,linear-gradient(160deg,#F7E7F1,#FFF4FA)}
.pcx.th-sea{background:radial-gradient(#ffffff80 1.5px,transparent 2px) 0 0/16px 16px,linear-gradient(160deg,#D2EEFF,#BFE6F7)}
.pcx.th-night{background:radial-gradient(#ffffff40 1px,transparent 1.6px) 0 0/16px 16px,linear-gradient(160deg,#2B1E5C,#1A1436);color:#F4ECFF}
.pcx.th-gold{background:radial-gradient(#ffffffa0 2px,transparent 2.6px) 0 0/20px 20px,linear-gradient(160deg,#FFF6DC,#FFE6A0)}
.pcx-opps{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
.pcx-op{position:relative;display:flex;flex-direction:column;align-items:center;min-width:82px;padding:4px 8px 6px;border-radius:18px;background:#ffffffd9;box-shadow:0 2px 8px #3B23401a;transition:transform .25s,box-shadow .25s}
.th-night .pcx-op,.th-night .pcx-me{background:#2C2352e6;color:#F4ECFF}
.pcx-op.turn{box-shadow:0 0 0 3px var(--sd),0 0 16px var(--sc);transform:translateY(-3px)}
.pcx-op.one,.pcx-me.one{animation:pcxRed 1s ease-in-out infinite}
@keyframes pcxRed{50%{box-shadow:0 0 0 3px #E5484D,0 0 16px #E5484D99}}
.pcx-op>b{font-size:12px;line-height:1.2;max-width:84px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pcx-op>small,.pcx-me small{font-size:10.5px;color:#8A7590}.th-night .pcx-op>small,.th-night .pcx-me small{color:#C9BDF0}
.pcx-mas{display:block;overflow:visible}
.pcx-cnt{position:relative;width:52px;height:28px;margin-top:2px}
.pcx-fan{position:absolute;left:50%;top:2px}
.pcx-fan i{position:absolute;left:-8px;width:16px;height:23px;transform:rotate(var(--r));transform-origin:50% 130%}
.pcx-fan svg{width:100%;height:100%;display:block}
.pcx-cnt em{position:absolute;right:-8px;top:-6px;min-width:20px;height:20px;padding:0 4px;box-sizing:border-box;border-radius:10px;background:#E0699B;color:#fff;font:800 12px/20px inherit;font-style:normal;text-align:center;box-shadow:0 0 0 2px #fff}
.pcx-pk{position:absolute;top:-8px;left:-6px;padding:2px 8px;border-radius:999px;background:#E5484D;color:#fff;font:900 11px inherit;font-style:normal;transform:rotate(-10deg);animation:gmPop .4s both}
.pcx-mid{position:relative;display:flex;align-items:center;justify-content:center;gap:14px;padding:6px 0;min-height:160px}
.pcx-deck{position:relative;width:78px;padding:0;border:none;background:none;cursor:pointer;filter:drop-shadow(0 4px 0 #0000001a)}
.pcx-deck svg{width:100%;display:block}
.pcx-deck span{position:absolute;bottom:-8px;left:50%;transform:translateX(-50%);padding:1px 8px;border-radius:999px;background:#fff;color:#7A1F48;font:800 11px inherit;box-shadow:0 1px 4px #0002}
.pcx-deck.ok{animation:pcxWig 1.6s ease-in-out infinite}.pcx-deck.ok::after{content:'จั่ว';position:absolute;top:-10px;right:-10px;padding:2px 7px;border-radius:999px;background:#FFD25E;color:#7A4A00;font:800 11px inherit}
@keyframes pcxWig{50%{transform:rotate(-5deg) translateY(-3px)}}
.pcx-pile{position:relative;width:106px;height:155px;cursor:pointer}
.pcx-top{position:absolute;inset:0;transform:rotate(var(--r));transition:opacity .2s;filter:drop-shadow(0 3px 4px #0002)}
.pcx-top svg{width:100%;height:100%;display:block}
.pcx-top.drop{animation:pcxDrop .35s cubic-bezier(.3,1.5,.5,1)}
@keyframes pcxDrop{0%{transform:rotate(var(--r)) scale(1.35)}100%{transform:rotate(var(--r))}}
.pcx-side{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:54px}
.pcx-ring{display:flex;flex-direction:column;align-items:center;gap:2px}
.pcx-rg{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--c);color:#fff;box-shadow:0 0 0 3px #fff,0 0 0 5px var(--d)}
.pcx-rg svg{width:30px;height:30px;animation:pcxRot 4s linear infinite}.pcx-rg.ccw svg{animation-direction:reverse}
.pcx-rg.spin{animation:pcxSpin .8s cubic-bezier(.3,1.3,.5,1)}
@keyframes pcxRot{to{transform:rotate(360deg)}}@keyframes pcxSpin{0%{transform:scale(1.5) rotate(-200deg)}100%{transform:none}}
.pcx-ring small{font-size:11px;font-weight:700}
.pcx-pend{display:flex;flex-direction:column;align-items:center;line-height:1}
.pcx-pend b{font-size:26px;font-weight:900;color:#E5484D;text-shadow:0 2px 0 #fff;animation:pcxPulse .8s ease-in-out infinite}.pcx-pend small{font-size:10.5px;color:#E5484D;font-weight:800}
@keyframes pcxPulse{50%{transform:scale(1.15)}}
.pcx-msg{margin:0;text-align:center;font-weight:800;font-size:14px;color:#7A1F48;min-height:20px}.th-night .pcx-msg{color:#FFB3EC}
.pcx-log{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:18px}
.pcx-log span{font-size:11.5px;color:#8A7590;text-align:center}.pcx-log span.pnew{color:#3B2340;font-weight:700}.pcx-log span.hot.pnew{color:#C94C84}
.th-night .pcx-log span{color:#B9A8E8}.th-night .pcx-log span.pnew{color:#fff}
.pcx-info:empty{display:none}
.pcx-ih{margin:0;text-align:center;font-size:12px;color:#8A7590}
.pcx-ic{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:16px;background:#fff;box-shadow:0 2px 10px #3B23401a;color:#3B2340;animation:gmPop .3s both}
.pcx-im{width:76px;flex:none}.pcx-im svg{width:100%;display:block}
.pcx-ic>div{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.pcx-ic b{font-size:15px}.pcx-ic small{font-size:13px;color:#6A5A70;line-height:1.35}
.pcx-ic em{font-style:normal;font-size:12.5px;font-weight:700}.pcx-ic em.pno{color:#D63A44}.pcx-ic em.pyes{color:#1F9A55}
.pcx-acts{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.pcx-acts:empty{display:none}
.pcx-acts .gm-btn{margin:0}
.pcx-call{border:none;border-radius:999px;padding:10px 26px;background:radial-gradient(circle at 30% 30%,#FF8FB8,#E5484D);color:#fff;font:900 22px var(--head,inherit);box-shadow:0 5px 0 #A3243C,0 0 20px #E5484D88;cursor:pointer;animation:pcxCall .9s ease-in-out infinite}
@keyframes pcxCall{50%{transform:scale(1.08) rotate(-2deg)}}
.pcx-call:active{transform:translateY(3px);box-shadow:0 2px 0 #A3243C}
.pcx-catch{border:none;border-radius:16px;padding:10px 16px;background:linear-gradient(135deg,#FFB547,#F47B20);color:#fff;font:900 15px inherit;box-shadow:0 4px 0 #B8560E;cursor:pointer;animation:pcxCall .7s ease-in-out infinite}
.pcx-chal{border:none;border-radius:16px;padding:10px 14px;background:linear-gradient(135deg,#B48BF0,#7E5BC9);color:#fff;font:800 14px inherit;box-shadow:0 4px 0 #5A3E99;cursor:pointer}
.pcx-called{padding:6px 12px;border-radius:999px;background:#E8F8EE;color:#1F9A55;font-weight:800;font-size:12.5px}
.pcx-me{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;padding:4px 12px;border-radius:16px;background:#ffffffb0;align-self:center}
.pcx-me b{font-size:13px}.pcx-myturn{padding:2px 9px;border-radius:999px;background:#E0699B;color:#fff;font:800 11px inherit;font-style:normal;animation:pcxPulse 1.2s ease-in-out infinite}
.pcx-hand{position:relative;width:100%;touch-action:none;margin-top:-4px}
.pcx-c{position:absolute;bottom:4px;padding:0;border:none;background:none;cursor:pointer;transform-origin:50% 140%;--lift:0px;transform:translateY(calc(var(--cy,0px) + var(--lift) + var(--dy,0px))) rotate(var(--rot,0deg));transition:transform .2s ease,left .25s ease,filter .2s;filter:drop-shadow(0 3px 3px #0000002a)}
.pcx-c svg{width:100%;display:block;pointer-events:none}
.pcx-c.ok,.pcx-c.jump{--lift:-16px}
.pcx-c.ok{filter:drop-shadow(0 0 5px #FFE36E) drop-shadow(0 3px 3px #0000002a)}
.pcx-c.jump{filter:drop-shadow(0 0 6px #8FE0B0) drop-shadow(0 3px 3px #0000002a)}
.pcx-c.sel{--lift:-30px;z-index:60!important}
.pcx-c.drawn{--lift:-24px}.pcx-c.drawn::after{content:'เพิ่งจั่ว';position:absolute;top:-16px;left:50%;transform:translateX(-50%);padding:1px 6px;border-radius:999px;background:#FFD25E;color:#7A4A00;font:800 10px inherit;white-space:nowrap}
.pcx-c.drag{transition:none;z-index:70!important}
.pcx-c.arm{filter:drop-shadow(0 0 10px #3DB46D) drop-shadow(0 0 4px #8FE0B0)}
.pcx-c.pno{animation:pcxNo .35s}
@keyframes pcxNo{25%{margin-left:-6px}75%{margin-left:6px}}
.pcx-c.pnew{animation:pcxIn .45s var(--d,0ms) cubic-bezier(.3,1.3,.5,1) both}
@keyframes pcxIn{0%{opacity:0;transform:translateY(-220px) rotate(200deg) scale(.4)}100%{opacity:1}}
.pcx-hand.swirl{animation:pcxSwirl .8s ease-in-out}
@keyframes pcxSwirl{50%{transform:rotate(-8deg) scale(.9);opacity:.5}}
.pcx-tools{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-top:4px}
.pcx-tools button{border:1.5px solid #F3C7D9;background:#fff;color:#7A1F48;border-radius:999px;padding:6px 12px;font:700 12.5px inherit;cursor:pointer}
.th-night .pcx-tools button{background:#2C2352;border-color:#6E4BD8;color:#FFB3EC}
.pcx.quake{animation:pcxQuake .6s}
@keyframes pcxQuake{10%,90%{transform:translate(-2px,1px)}20%,80%{transform:translate(4px,-2px)}30%,50%,70%{transform:translate(-6px,2px)}40%,60%{transform:translate(6px,-1px)}}
.pcx-bolt{position:absolute;inset:0;z-index:40;pointer-events:none;background:radial-gradient(circle at 50% 35%,#FFF6B0cc,transparent 60%);animation:pcxFlash .9s ease-out forwards}
.pcx-bolt::after{content:'';position:absolute;left:46%;top:6%;width:60px;height:120px;background:#FFE36E;clip-path:polygon(55% 0,20% 52%,45% 52%,30% 100%,80% 40%,55% 40%,75% 0);filter:drop-shadow(0 0 8px #FFC93C)}
@keyframes pcxFlash{0%,30%{opacity:1}15%{opacity:.3}100%{opacity:0}}
.pcx-ripple{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;border:6px solid var(--c);pointer-events:none;animation:pcxRip 1.1s ease-out forwards;z-index:5}
@keyframes pcxRip{to{transform:scale(28);opacity:0;border-width:1px}}
.pcx-stamp{position:absolute;left:50%;top:40%;z-index:30;padding:4px 10px;border-radius:12px;font:900 20px var(--head,inherit);font-style:normal;color:#fff;white-space:nowrap;pointer-events:none;transform:translate(-50%,-50%) rotate(-12deg);animation:pcxStamp 1.5s cubic-bezier(.3,1.6,.5,1) forwards;box-shadow:0 4px 10px #0003}
.pcx-stamp.stop{background:#E5484D}.pcx-stamp.plus{background:#7E5BC9}.pcx-stamp.catch{background:#F47B20}.pcx-stamp.jump{background:#2E9663}
@keyframes pcxStamp{0%{transform:translate(-50%,-50%) rotate(-12deg) scale(2.4);opacity:0}20%{transform:translate(-50%,-50%) rotate(-12deg) scale(1);opacity:1}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-80%) rotate(-12deg)}}
.pcx-fly{position:absolute;z-index:80;width:44px;height:64px;pointer-events:none;animation:pcxDeal .6s cubic-bezier(.3,.8,.4,1) both}
.pcx-fly svg,.pcx-fly2 svg{width:100%;height:100%;display:block}
@keyframes pcxDeal{0%{transform:none;opacity:1}90%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) rotate(340deg) scale(.6);opacity:0}}
.pcx-fly2{position:absolute;z-index:80;width:60px;height:88px;pointer-events:none;animation:pcxPlay .4s cubic-bezier(.3,.8,.4,1) forwards;filter:drop-shadow(0 6px 8px #0003)}
@keyframes pcxPlay{to{transform:translate(var(--dx),var(--dy)) rotate(15deg) scale(1.2)}}
.pcx-dance{animation:pcxDance .6s ease-in-out infinite}
@keyframes pcxDance{25%{transform:rotate(-10deg) translateY(-4px)}75%{transform:rotate(10deg) translateY(-4px)}}
.pcx-tear{animation:pcxTear 1s ease-in infinite}@keyframes pcxTear{0%{opacity:0;transform:translateY(-4px)}50%{opacity:1}100%{opacity:0;transform:translateY(6px)}}
.pcx-sweat{animation:pcxTear 1.4s ease-in infinite}
.pcx-sc{display:flex;flex-direction:column;gap:5px;margin:8px 0}
.pcx-sc>div{display:grid;grid-template-columns:30px 1fr 70px auto;align-items:center;gap:6px;padding:4px 8px;border-radius:12px;background:#FAF5F8;text-align:left}
.pcx-sc>div.w{background:#FFF4C6}
.pcx-sc b{font-size:13px!important;margin:0!important;color:#3B2340!important;font-family:inherit!important;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pcx-sc i{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--c) var(--p),#EDE6EE var(--p))}
.pcx-sc em{font-style:normal;font-weight:900;color:#C94C84;font-size:14px}.pcx-sc em small{color:#1F9A55;font-size:11px}
.pcx-rmas{display:block;width:84px;margin:0 auto}
.pcx-rpop p,.pcx-endp{font-size:12.5px;color:#6A5A70;margin:4px 0}
.pcx-tg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.pcx-tg button{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border-radius:14px;border:2px solid var(--sc);background:#fff;cursor:pointer;font:inherit}
.pcx-tg b{font-size:12px!important;margin:0!important}.pcx-tg small{font-size:11px;color:#8A7590}
.pcx-sty p{font-size:12.5px;color:#6A5A70;margin:4px 0 10px}
.pcx-bks{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.pcx-bks button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px;border-radius:14px;border:2px solid #F3E6EC;background:#fff;cursor:pointer;font:inherit;color:#3B2340}
.pcx-bks button.on{border-color:#E0699B;box-shadow:0 0 0 3px #F9A8C955}
.pcx-bks button.plock svg{filter:grayscale(1) brightness(1.1);opacity:.5}
.pcx-bks svg{width:54px}.pcx-bks span{font-size:11.5px;font-weight:700}.pcx-bks small{font-size:10px;color:#C94C84}
.pcx-sty .gm-btn{width:100%;margin-top:12px}
.pcx-stkg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
.pcx-stkg button{display:flex;flex-direction:column;align-items:center;padding:6px;border-radius:14px;border:none;background:#FAF5F8;cursor:pointer;font:700 12px inherit;color:#3B2340}
.pcx-stk{width:64px;height:68px;overflow:visible}
.say-bub.stk{display:flex;flex-direction:column;align-items:center;padding:4px 10px 6px}.say-bub.stk .pcx-stk{width:72px;height:76px}.say-bub.stk span{font-size:12px}
.pcx-pre .pcx-rules{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0}
.pcx-rules button{border:1.5px solid #F3C7D9;background:#fff;color:#8A7590;border-radius:999px;padding:6px 12px;font:700 12.5px inherit;cursor:pointer}
.pcx-rules button.on{background:#E0699B;border-color:#E0699B;color:#fff}
.pcx-rules button.on::before{content:'✓ '}
.pcx-rev{position:absolute;inset:0;z-index:90;display:grid;place-items:center;background:#2A163240;animation:gmIn .2s both;transition:opacity .3s;cursor:pointer}
.pcx-rev.bye{opacity:0}
.pcx-revc{display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px 18px 12px;border-radius:26px;background:#fff;box-shadow:0 20px 50px #0004;max-width:92vw}
.pcx-revc>b{font-size:17px;color:#7A1F48}.pcx-revc>small{font-size:11.5px;color:#A898AE}
.pcx-revs{position:relative;display:flex;justify-content:center;padding:6px 0}
.pcx-revs span{display:block;width:calc(min(150px, 78vw / max(var(--n), 1.6)));margin:0 calc(var(--n) > 1 ? -8px : 0px);filter:drop-shadow(0 8px 10px #0003);animation:pcxRev .5s calc(var(--i) * .12s) cubic-bezier(.3,1.4,.5,1) both;transform:rotate(calc(var(--k) * 6deg))}
.pcx-revs span svg{width:100%;display:block}
@keyframes pcxRev{0%{opacity:0;transform:translateY(-120px) rotateY(180deg) scale(.5)}100%{opacity:1;transform:rotate(calc(var(--k) * 6deg))}}
/* แอนิเมชันเต็มจอ ไพ่พิเศษ */
.pcx-bfx{position:fixed;inset:0;z-index:9500;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;overflow:hidden;background:radial-gradient(circle at 50% 46%,#2A163255,#2A163218 70%);animation:gmIn .2s both;transition:opacity .3s}
.pcx-bfx.bye{opacity:0}.pcx-bfx.me{pointer-events:auto;cursor:pointer;background:#2A163288}
.pcx-btx{font:900 30px var(--head,inherit);color:#fff;padding:8px 22px;border-radius:999px;background:var(--c);box-shadow:0 6px 0 #0002,0 0 0 4px #fff;white-space:nowrap;max-width:94vw;overflow:hidden;text-overflow:ellipsis;animation:pcxBtx .5s .25s cubic-bezier(.3,1.7,.5,1) both}
@keyframes pcxBtx{0%{opacity:0;transform:scale(.3) rotate(-8deg)}100%{opacity:1;transform:rotate(-3deg)}}
.pcx-btr{width:100%;display:flex}.pcx-btr svg{height:110px;filter:drop-shadow(0 8px 6px #0003);animation:pcxRun 1.5s cubic-bezier(.5,0,.6,1) both}
@keyframes pcxRun{0%{transform:translateX(-105%)}45%,60%{transform:translateX(calc(50vw - 50%))}100%{transform:translateX(105vw)}}
.k-W4 .pcx-btr svg{animation-duration:1.6s}.k-W4{animation:gmIn .2s both,pcxBshake .5s .6s}
@keyframes pcxBshake{25%{transform:translate(-6px,3px)}50%{transform:translate(6px,-3px)}75%{transform:translate(-3px,2px)}}
.pcx-bstop svg{width:170px;filter:drop-shadow(0 10px 8px #0004);animation:pcxStopIn .7s cubic-bezier(.3,1.6,.5,1) both;transform-origin:50% 100%}
@keyframes pcxStopIn{0%{transform:translateY(-70vh) rotate(-30deg)}60%{transform:translateY(0) rotate(8deg)}80%{transform:rotate(-5deg)}100%{transform:none}}
.pcx-brev svg{width:190px;filter:drop-shadow(0 8px 8px #0003)}.pcx-bspin{transform-origin:50px 50px;animation:pcxBspin 1.2s cubic-bezier(.4,0,.2,1) both}
@keyframes pcxBspin{0%{transform:rotate(0) scale(.4)}100%{transform:rotate(540deg) scale(1)}}
.pcx-bwh svg{width:220px;filter:drop-shadow(0 10px 10px #0004)}.pcx-bwhs{animation:pcxWh 1.5s cubic-bezier(.15,.6,.25,1) both}
@keyframes pcxWh{0%{transform:rotate(0)}100%{transform:rotate(var(--to))}}
.k-R .pcx-btx{animation-delay:1.45s}
.pcx-bsw{position:relative;width:200px;height:200px;animation:pcxBspin 1.3s cubic-bezier(.4,0,.2,1) both}
.pcx-bsw i{position:absolute;left:50%;top:50%;width:64px;margin:-46px 0 0 -32px;transform:rotate(var(--a)) translateY(-64px);filter:drop-shadow(0 6px 6px #0003)}.pcx-bsw svg{width:100%;display:block}
.pcx-bmag svg{width:170px;filter:drop-shadow(0 8px 8px #0003);animation:pcxMag 1.4s ease-in-out both}
@keyframes pcxMag{0%{transform:translateX(-40vw) scale(.6)}35%{transform:translateX(16vw) rotate(10deg)}70%{transform:translateX(-10vw) rotate(-8deg)}100%{transform:none}}
.pcx-peek{position:relative;display:flex;flex-direction:column;gap:8px;width:min(94vw,440px);max-height:86vh;overflow:auto;padding:14px 12px 16px;border-radius:24px;background:#fff;box-shadow:0 20px 50px #0005;animation:gmPop .35s both}
.pcx-peek>b{text-align:center;font-size:18px;color:#7A1F48}.pcx-peek>small{text-align:center;font-size:11.5px;color:#A898AE}
.pcx-pkr{display:flex;align-items:center;gap:8px;padding:6px;border-radius:14px;background:#FFF4F8}
.pcx-pkr>span{display:flex;flex-direction:column;align-items:center;width:58px;flex:none}.pcx-pkr>span b{font-size:11px;color:#3B2340;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:58px}
.pcx-pkr>div{display:flex;flex-wrap:wrap;gap:3px}.pcx-pkr i{width:48px;animation:gmPop .3s both}.pcx-pkr i svg{width:100%;display:block}
.pcx-pkbar{position:absolute;left:14px;right:14px;bottom:6px;height:5px;border-radius:3px;background:#E0699B;transform-origin:left;animation:pcxBar 3.5s linear both}
@keyframes pcxBar{to{transform:scaleX(0)}}
.pcx-ang{animation:pcxAng .5s ease-in-out infinite}@keyframes pcxAng{50%{transform:translateY(-1.5px)}}
/* ตัวละครมีชีวิต */
.pcmz .pcm-body,.pcmz .pcm-react,.pcmz .pcm-blink,.pcmz .pcm-sh{transform-box:fill-box}
.pcmz .pcm-body{transform-origin:50% 100%;animation:pcmBreath 3.2s ease-in-out infinite;animation-delay:var(--bd)}
@keyframes pcmBreath{50%{transform:scale(1.035,.965)}}
.pcmz .pcm-sh{transform-origin:50% 50%;animation:pcmShadow 3.2s ease-in-out infinite;animation-delay:var(--bd)}
@keyframes pcmShadow{50%{transform:scaleX(1.06)}}
.pcmz .pcm-blink{transform-origin:50% 50%;animation:pcmBlink var(--bl) infinite;animation-delay:var(--bd)}
@keyframes pcmBlink{0%,92%,100%{transform:none}95%{transform:scaleY(.08)}}
.pcmz .pcm-look{transition:transform .5s ease}
.pcmz .pcm-react{transform-origin:50% 100%}
.pcmz .pcm-glint{animation:pcmGlint 5s ease-in-out infinite;animation-delay:var(--bd)}
@keyframes pcmGlint{0%,70%{transform:translateX(-24px);opacity:0}80%{opacity:.6}100%{transform:translateX(34px);opacity:0}}
.pcmz.r-turn .pcm-react{animation:pcmTurn 1.2s ease-in-out infinite}
@keyframes pcmTurn{0%,100%{transform:none}30%{transform:translateY(-3px) rotate(-4deg)}65%{transform:rotate(3deg)}}
.pcmz.r-cry .pcm-react{animation:pcmCry .45s 3 ease-in-out}
@keyframes pcmCry{0%,100%{transform:none}25%{transform:translateX(-3px) scaleY(.94)}75%{transform:translateX(3px) scaleY(.94)}}
.pcmz.r-ang .pcm-react{animation:pcmAng .1s 12 linear}
@keyframes pcmAng{0%,100%{transform:none}50%{transform:translateX(1.6px) rotate(1deg)}}
.pcmz.r-shock .pcm-react{animation:pcmShock .7s cubic-bezier(.3,1.6,.5,1)}
@keyframes pcmShock{0%{transform:none}30%{transform:translateY(-12px) scale(1.12,.92)}60%{transform:translateY(0) scale(.92,1.08)}100%{transform:none}}
.pcmz.r-hop .pcm-react{animation:pcmHop .5s 3 ease-out}
@keyframes pcmHop{0%,100%{transform:none}10%{transform:scale(1.1,.88)}40%{transform:translateY(-8px) scale(.94,1.06)}70%{transform:scale(1.04,.96)}}
.pcmz.r-nerv .pcm-react{animation:pcmNerv .28s infinite linear}
@keyframes pcmNerv{0%,100%{transform:none}50%{transform:translateX(.8px)}}
/* ฉากรถไฟ สถานี */
.pcx-scene{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.pcx-beam{position:absolute;left:-10px;right:-10px;top:34%;height:9px;background:linear-gradient(#E9DCE3,#CDBBC6);border-radius:3px;opacity:.55;box-shadow:0 6px 0 -3px #0000000d}
.pcx-beam::before{content:'';position:absolute;left:0;right:0;top:9px;height:120px;background:repeating-linear-gradient(90deg,transparent 0 70px,#D9C8D2 70px 82px,transparent 82px 150px);opacity:.45;-webkit-mask:linear-gradient(#000,transparent);mask:linear-gradient(#000,transparent)}
.pcx-strain{position:absolute;top:calc(34% - 25px);left:-210px;width:190px;opacity:.6;animation:pcxPass 19s linear infinite}
.pcx-strain svg{width:100%;display:block}
@keyframes pcxPass{0%{left:-210px}55%,100%{left:105%}}
.th-night .pcx-beam{opacity:.3}.th-night .pcx-strain{opacity:.45}
.pcx-opps,.pcx-msg,.pcx-log,.pcx-info,.pcx-acts,.pcx-tools,.pcx-stn,.pcx-tmr{position:relative;z-index:1}
.pcx-mid,.pcx-me,.pcx-hand{z-index:1}
.pcx-stn{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap;font-size:12.5px;font-weight:700;color:#7A1F48;margin-bottom:-2px}
.pcx-stn span{padding:1px 7px;border-radius:6px;background:#C94C84;color:#fff;font-size:11px;font-weight:800}
.pcx-stn small{color:#A0849A;font-weight:600}.pcx-stn em{font-style:normal;font-size:10.5px;padding:1px 7px;border-radius:999px;background:#FFE7A3;color:#8A5A00}
.th-night .pcx-stn{color:#FFB3EC}
.pcx-arr{width:min(80vw,340px);animation:pcxArr 1.1s cubic-bezier(.2,.8,.3,1) both}.pcx-arr svg{width:100%;display:block;filter:drop-shadow(0 8px 8px #0003)}
@keyframes pcxArr{0%{transform:translateX(-110vw)}100%{transform:none}}
.pcx-arrc{color:#fff;font-weight:800;font-size:13px;text-shadow:0 1px 4px #0006;animation:gmIn .4s .6s both}
/* นิสัยบอท คอมโบ */
.pcx-per{position:absolute;top:4px;left:4px;padding:1px 6px;border-radius:999px;font:800 9.5px inherit;font-style:normal;color:#fff;background:#A898AE;z-index:2}
.pcx-per.p-kind{background:#5DBB8A}.pcx-per.p-tease{background:#E0699B}.pcx-per.p-pro{background:#7E5BC9}
.pcx-cmb{position:absolute;top:-9px;right:-6px;display:flex;align-items:center;gap:1px;padding:1px 6px 1px 3px;border-radius:999px;background:#FFF1DA;color:#D9590B;font:900 11px inherit;font-style:normal;box-shadow:0 0 0 1.5px #FFB47A;z-index:2;animation:pcxCmb .8s ease-in-out infinite}
.pcx-cmb svg{width:11px;height:13px}.pcx-cmb.hot{background:#FF8A3D;color:#fff}
.pcx-me .pcx-cmb{position:static}
@keyframes pcxCmb{50%{transform:scale(1.12)}}
.pcx-stamp.combo{background:linear-gradient(135deg,#FFB547,#F4511E);font-size:16px}
.pcx.fire .pcx-c.ok svg{animation:pcxFire 1s ease-in-out infinite}
@keyframes pcxFire{0%,100%{filter:drop-shadow(0 0 4px #FF8A3D)}50%{filter:drop-shadow(0 0 12px #FF5A1F) drop-shadow(0 -4px 8px #FFD23F)}}
/* โหมดสายฟ้า */
.pcx-tmr:empty{display:none}
.pcx-tmr{position:relative;height:18px;margin:0 18px;border-radius:999px;background:#F3E1EA;overflow:hidden}
.pcx-tmr i{position:absolute;inset:0;transform-origin:left;background:linear-gradient(90deg,#E5484D,#FFB547,#5DBB8A);animation:pcxTmr linear both}
@keyframes pcxTmr{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.pcx-tmr span{position:relative;display:block;text-align:center;font:800 11px/18px inherit;color:#3B2340}
/* ภารกิจ ตัวละคร */
.pcq-pop .gm-endc{max-height:88vh;overflow:auto}
.pcq,.pcme{display:flex;flex-direction:column;gap:8px;width:min(92vw,400px)}
.pcq>b,.pcme>b{font-size:18px;color:#7A1F48;text-align:center}
.pcq-coin{display:flex;align-items:center;justify-content:center;gap:5px;margin:0;font-weight:700;color:#8A5A00}.pcq-coin span{font-size:20px;font-weight:900}
.pcq-c{width:18px;height:18px;flex:none;vertical-align:-4px}
.pcq-r{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:14px;background:#FFF4F8;text-align:left}
.pcq-r>div{flex:1;min-width:0}.pcq-r b{display:block;font-size:13.5px;color:#3B2340}
.pcq-r>div i{display:block;height:6px;margin-top:5px;border-radius:3px;background:linear-gradient(90deg,#E0699B var(--p),#F3D9E5 var(--p))}
.pcq-r em{font-style:normal;font-weight:800;font-size:12.5px;color:#C94C84}.pcq-r small{display:flex;align-items:center;gap:2px;font-weight:800;color:#8A5A00}
.pcq-r.ok{background:#E8F8EE}.pcq-r.ok em{color:#1F9A55}
.pcq-note{margin:0;font-size:11.5px;color:#8A7590;line-height:1.5;text-align:center}
.pcme h4{margin:4px 0 0;font-size:13px;color:#7A1F48;text-align:left}
.pcme-hero{display:grid;place-items:center;padding:6px 0;background:radial-gradient(circle,#FFE7F1,transparent 70%)}
.pcme-cols{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.pcme-cols button{width:34px;height:34px;border-radius:50%;border:3px solid #fff;background:radial-gradient(circle at 35% 30%,#fff,var(--c) 45%,var(--d));box-shadow:0 0 0 1.5px #E8D5DF;cursor:pointer}
.pcme-cols button.on{box-shadow:0 0 0 3px #E0699B}
.pcme-fits{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:6px}
.pcme-fits button{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 2px 5px;border-radius:14px;border:1.5px solid #F3C7D9;background:#fff;cursor:pointer;font:inherit}
.pcme-fits button span{font-size:11px;font-weight:700;color:#3B2340;line-height:1.2}
.pcme-fits button em{display:flex;align-items:center;gap:2px;font-style:normal;font-size:10.5px;font-weight:800;color:#8A5A00}.pcme-fits .pcq-c{width:13px;height:13px}
.pcme-fits button.on{border-color:#E0699B;background:#FFF0F6;box-shadow:0 0 0 2px #E0699B}.pcme-fits button.on em{color:#C94C84}
.pcme-fits button.buy{background:#FAF6F8}.pcme-fits button.lk{opacity:.6}
/* ฉากชนะ */
.pcx-ehero{position:relative;display:grid;place-items:center;padding:4px 0}
.pcx-espot{position:absolute;inset:-10px 15%;z-index:-1;border-radius:50%;background:radial-gradient(circle,#FFF3B0,transparent 65%);animation:pcxSpot 2s ease-in-out infinite}
@keyframes pcxSpot{50%{transform:scale(1.15);opacity:.7}}
.pcx-ehl{display:flex;flex-direction:column;gap:4px;width:100%;margin:2px 0 4px}
.gm-endc .pcx-ehl small{font-size:11.5px;white-space:nowrap;flex:none}.gm-endc .pcx-ehl b{font-size:13px;text-align:right;line-height:1.3}
.pcx-ehl p{display:flex;justify-content:space-between;gap:8px;margin:0;padding:6px 10px;border-radius:10px;background:#FFF4F8;font-size:12.5px}.pcx-ehl small{color:#8A7590}.pcx-ehl b{color:#7A1F48}
.pcx-conf{position:fixed;inset:0;z-index:9700;pointer-events:none;overflow:hidden}
.pcx-conf i{position:absolute;top:-20px;width:9px;height:14px;animation:pcxConf linear both}
@keyframes pcxConf{0%{transform:translate(0,0) rotate(0)}100%{transform:translate(var(--x),110vh) rotate(var(--r))}}
.pcx-halo{animation:pcxHalo 2s ease-in-out infinite}@keyframes pcxHalo{50%{transform:translateY(-2px)}}
@media (prefers-reduced-motion: reduce){.pcx-call,.pcx-catch,.pcx-deck.ok,.pcx-rg svg,.pcx-dance,.pcmz *,.pcx-strain,.pcx-conf i{animation:none!important}}
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
(function(){
  const css = `
.gm-root.dc-fs{background:radial-gradient(120% 70% at 50% 30%,#2B1B5A,#120A2A 70%);color:#fff;padding-bottom:0}
.dc-fs .gm-top{background:#120A2Ae6;box-shadow:0 1px 0 #4E2C94;color:#fff}.dc-fs .gm-top b{color:#fff}.dc-fs .gm-top small{color:#C9B2F5}.dc-fs .gm-x{background:#2B1B5A;color:#fff;border-color:#4E2C94}
.dc-fs .gm-body{max-width:560px;padding:4px 6px calc(6px + env(safe-area-inset-bottom))}
.dc{--cw:min(23vw,9.2vh,88px);--tw:calc(var(--cw) * .56);position:relative;display:flex;flex-direction:column;min-height:calc(100dvh - 70px);user-select:none;-webkit-user-select:none}
.dc.shake{animation:dcShake .45s}
@keyframes dcShake{20%{transform:translate(-5px,3px)}40%{transform:translate(5px,-3px)}60%{transform:translate(-3px,2px)}80%{transform:translate(2px,-1px)}}
.dc-board{position:relative;display:flex;flex-direction:column;gap:5px;padding:6px 4px;border-radius:20px;background:linear-gradient(180deg,#1E1046 0%,#2A1F6E 50%,#1E1046 100%);box-shadow:inset 0 0 0 1.5px #4E3FA0,inset 0 0 40px #5C7CFA33;overflow:hidden}
.dc-board::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#7EA2FF14 1px,transparent 1px) 0 0/26px 26px,linear-gradient(#7EA2FF14 1px,transparent 1px) 0 0/26px 26px;pointer-events:none}
.dc-svg{width:100%;display:block;overflow:visible}
.dc-ct.sm{font-size:5.7px!important;line-height:1.2!important}.dc-ct{font:700 6.6px/1.25 system-ui,sans-serif;color:#3B2340;background:#ffffffe8;border-radius:4px;padding:2px 3px;height:100%;box-sizing:border-box;overflow:hidden}.dc-ct.dim{color:#6A5A70;text-align:center;display:flex;align-items:center;justify-content:center}
.dc-holo{animation:dcHolo 3s linear infinite}
@keyframes dcHolo{0%{filter:hue-rotate(0)}100%{filter:hue-rotate(360deg)}}
.dc-shine{animation:dcShine 3.4s ease-in-out infinite}
@keyframes dcShine{0%,60%{transform:translateX(0) rotate(25deg)}100%{transform:translateX(190px) rotate(25deg)}}
.dc-eye{animation:dcEye 2.4s ease-in-out infinite}@keyframes dcEye{50%{opacity:.6}}
/* แถบผู้เล่น */
.dc-bar{position:relative;display:flex;align-items:center;gap:6px;padding:4px 8px;border-radius:14px;background:#ffffff14;box-shadow:inset 0 0 0 1px #ffffff1f;z-index:1}
.dc-bar.turn{box-shadow:inset 0 0 0 2px #FFD23F,0 0 14px #FFD23F55}
.dc-av{width:36px;height:38px;display:grid;place-items:center;flex:none}.dc-av svg{width:34px!important;height:auto!important}
.dc-avc{width:28px;display:block;transform:rotate(-6deg)}
.dc-who{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}.dc-who b{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dc-lp{position:relative;height:14px;border-radius:8px;background:#0006;overflow:hidden}
.dc-lp i{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#5DDB9A,#B8F28A);border-radius:8px;transition:width .6s ease}
.dc-lp.low i{background:linear-gradient(90deg,#E5484D,#FF9A6B)}
.dc-lp b{position:relative;display:block;text-align:center;font:900 10.5px/14px system-ui,sans-serif;color:#fff;text-shadow:0 1px 2px #000a}
.dc-cnt{display:flex;align-items:center;gap:2px;font-size:11px;font-weight:700;color:#E3D6FF;white-space:nowrap}.dc-ic{width:11px;display:block}
.dc-gy{border:none;border-radius:999px;padding:3px 8px;background:#ffffff1f;color:#fff;font:700 10.5px inherit;cursor:pointer;white-space:nowrap}
.dc-bar.hurt{animation:dcHurt .6s}.dc-bar.healed{animation:dcHeal .6s}
@keyframes dcHurt{0%,100%{background:#ffffff14}30%{background:#E5484D88}}@keyframes dcHeal{0%,100%{background:#ffffff14}30%{background:#5DDB9A66}}
/* ช่องบนสนาม */
.dc-row{position:relative;display:flex;justify-content:center;gap:6px;z-index:1}
.dc-z{position:relative;display:grid;place-items:center;border:1.5px dashed #8C7BD066;border-radius:10px;background:#ffffff08;padding:0;cursor:pointer;color:#fff}
.dc-z.mon{width:calc(var(--cw) + 14px);height:calc(var(--cw) * 1.46 + 8px)}
.dc-z.trp{width:calc(var(--tw) + 10px);height:calc(var(--tw) * 1.46 + 6px)}
.dc-zl{font-style:normal;font-size:9.5px;color:#8C7BD0aa}
.dc-z.has{border-style:solid;border-color:#ffffff22}
.dc-zc{display:block;width:var(--cw);transition:transform .3s;filter:drop-shadow(0 4px 6px #0008)}
.dc-z.trp .dc-zc{width:var(--tw);position:relative}.dc-z.trp .dc-zc em{position:absolute;left:-2px;right:-2px;bottom:2px;font:800 7px/1.15 system-ui,sans-serif;font-style:normal;background:#000a;border-radius:4px;padding:1px 2px;text-align:center}
.dc-zc.def{transform:rotate(90deg) scale(.82)}
.dc-zc.hit{filter:drop-shadow(0 4px 6px #0008) grayscale(.35) brightness(.85)}
.dc-z.can .dc-zc{animation:dcCan 1.4s ease-in-out infinite}
@keyframes dcCan{50%{filter:drop-shadow(0 0 10px #FFD23F) drop-shadow(0 4px 6px #0008)}}
.dc-z.sel{border-color:#FFD23F;box-shadow:0 0 0 2px #FFD23F}
.dc-z.pick{border-color:#FF6B8B;animation:dcPick .8s ease-in-out infinite}.dc-z.picked{box-shadow:0 0 0 3px #FF6B8B;background:#FF6B8B33}
@keyframes dcPick{50%{box-shadow:0 0 0 3px #FF6B8B,0 0 18px #FF6B8B}}
.dc-z.sum::after{content:'';position:absolute;inset:-30px 10%;background:linear-gradient(0deg,transparent,#FFF3B0cc,transparent);border-radius:50%;animation:dcPillar .8s ease-out forwards;pointer-events:none}
.dc-z.sum .dc-zc{animation:dcSum .6s cubic-bezier(.3,1.5,.5,1)}
@keyframes dcPillar{0%{opacity:0;transform:scaleY(.2)}30%{opacity:1}100%{opacity:0;transform:scaleY(1.4)}}
@keyframes dcSum{0%{transform:scale(1.6) translateY(-30px);opacity:0}100%{opacity:1}}
.dc-zc.fade{transition:opacity .35s,transform .35s;opacity:0;transform:scale(.6) rotate(-10deg)}
.dc-zc.shatter{animation:dcShat .45s forwards}@keyframes dcShat{0%{filter:brightness(3)}100%{opacity:0;transform:scale(1.2);filter:brightness(4) blur(3px)}}
.dc-zc.lunge{animation:dcLunge .7s cubic-bezier(.5,0,.3,1);z-index:20;position:relative}
@keyframes dcLunge{0%{transform:none}35%{transform:translate(calc(var(--dx) * -.08),calc(var(--dy) * -.08)) scale(1.1)}55%{transform:translate(var(--dx),var(--dy)) scale(1.15)}100%{transform:none}}
.dc-shard{position:fixed;z-index:9600;width:10px;height:10px;background:linear-gradient(135deg,#fff,#C9B2F5);clip-path:polygon(50% 0,100% 60%,30% 100%);pointer-events:none;animation:dcShard .7s ease-out forwards}
@keyframes dcShard{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
.dc-boom{position:fixed;z-index:9600;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:radial-gradient(circle,#fff,#FFD23F 40%,#FF6B3D 70%,transparent 72%);pointer-events:none;animation:dcBoom .55s ease-out forwards}
@keyframes dcBoom{0%{transform:scale(.3)}60%{opacity:1}100%{transform:scale(7);opacity:0}}
/* ตัวละครบนสนาม */
.dc-row.mon{perspective:520px}
.dc-fig{position:relative;display:block;width:calc(var(--cw) + 10px);height:calc(var(--cw) * 1.42);filter:none}
.dc-pad{position:absolute;left:4%;right:4%;bottom:15%;height:24%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--ec) 70%,#fff) 0%,var(--ec) 45%,transparent 100%);opacity:.75;transform:rotateX(55deg)}
.dc-pad::after{content:'';position:absolute;inset:-6%;border-radius:50%;border:2px dashed #ffffffaa;animation:dcPadSpin 6s linear infinite}
@keyframes dcPadSpin{to{transform:rotate(360deg)}}
.dc-aura{position:absolute;left:10%;right:10%;bottom:22%;top:6%;border-radius:50% 50% 40% 40%;background:radial-gradient(closest-side,var(--ec),transparent);opacity:.35;animation:dcAura 2.4s ease-in-out infinite}
.dc-fig.boss .dc-aura{opacity:.6;left:0;right:0;top:-4%}
@keyframes dcAura{50%{opacity:.15;transform:scale(1.08)}}
.dc-fart{position:absolute;left:4%;right:4%;bottom:24%;display:flex;justify-content:center;align-items:flex-end;transform-origin:50% 100%;animation:dcIdle 2.2s ease-in-out infinite;filter:drop-shadow(0 6px 4px #0007)}
.dc-fart>svg{width:100%!important;height:auto!important;max-height:calc(var(--cw) * 1.05);overflow:visible}
.dc-fig.foe .dc-fart{animation-delay:-1.1s}
@keyframes dcIdle{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
.dc-fig.def .dc-fart{transform:scale(.82) translateY(4px);animation:none;filter:drop-shadow(0 6px 4px #0007) saturate(.8) brightness(.95)}
.dc-shield{position:absolute;left:50%;bottom:22%;width:46%;height:52%;margin-left:-23%;border-radius:40% 40% 50% 50%;background:linear-gradient(180deg,#9ED8FF66,#3FA9F555);box-shadow:inset 0 0 0 2px #CDEBFFcc,0 0 10px #3FA9F5;pointer-events:none}
.dc-fig.hit .dc-fart{filter:drop-shadow(0 6px 4px #0007) saturate(.6) brightness(.92)}
.dc-fst{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:center;gap:2px}
.dc-fst em{font:900 10px/1 system-ui,sans-serif;font-style:normal;padding:3px 5px;border-radius:6px;background:#000a;color:#C9B2F5}
.dc-fst em.on.a{background:#E5484D;color:#fff}.dc-fst em.on.d{background:#3F7FD0;color:#fff}.dc-fst em.up{box-shadow:0 0 0 1.5px #FFD23F}
.dc-fnm{position:absolute;left:-4px;right:-4px;top:-2px;font:800 8.4px/1.1 system-ui,sans-serif;color:#fff;text-align:center;text-shadow:0 1px 2px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dc-z.sum .dc-fart{animation:dcRise .9s cubic-bezier(.3,1.4,.5,1) .35s both}
@keyframes dcRise{0%{transform:scaleY(0) scaleX(.4);filter:brightness(6)}60%{transform:scaleY(1.15) scaleX(.95);filter:brightness(2)}100%{transform:none;filter:drop-shadow(0 6px 4px #0007)}}
.dc-sumcard{position:absolute;left:8%;right:8%;top:0;pointer-events:none;animation:dcSumCard .6s ease-in forwards}
@keyframes dcSumCard{0%{transform:scale(1.2);opacity:1}50%{transform:scale(1) rotateX(70deg);opacity:1;filter:brightness(3)}100%{transform:scale(.6) rotateX(90deg);opacity:0;filter:brightness(6)}}
.dc-z.sum .dc-pad{animation:dcPadIn .8s ease-out}@keyframes dcPadIn{0%{transform:rotateX(55deg) scale(.2);opacity:0}50%{transform:rotateX(55deg) scale(1.5);opacity:1}100%{transform:rotateX(55deg)}}
.dc-fig.lunge{animation:none}
.dc-fig.lunge .dc-fart{animation:dcJump .9s cubic-bezier(.5,0,.4,1);z-index:30}
@keyframes dcJump{0%{transform:none}18%{transform:scale(1.1,.85) translateY(4px)}50%{transform:translate(var(--dx),calc(var(--dy) - 30px)) scale(1.35)}62%{transform:translate(var(--dx),var(--dy)) scale(1.3) rotate(-8deg)}100%{transform:none}}
.dc-zc.lunge.dc-fig{z-index:30}
.dc-fig.ouch .dc-fart{animation:dcOuch .5s}
@keyframes dcOuch{0%{filter:brightness(4) sepia(1) hue-rotate(-50deg)}25%{transform:translateX(-7px) rotate(-8deg)}50%{transform:translateX(6px) rotate(6deg)}100%{transform:none}}
.dc-zc.dc-fig.shatter{animation:dcShat .45s forwards}
.dc-zc.dc-fig.def{transform:none}
/* ท่าโจมตีตามธาตุ */
.dc-hfx{position:fixed;z-index:9650;width:0;height:0;pointer-events:none}
.dc-hfx i,.dc-hfx b{position:absolute;display:block}
.dc-hfx.el-fire i{width:26px;height:34px;margin:-17px -13px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 70%,#FFF3B0,#FFB547 40%,#FF4A1F 75%,transparent 80%);animation:dcFlame .7s ease-out forwards}
.dc-hfx.el-fire i:nth-child(1){--a:0deg}.dc-hfx.el-fire i:nth-child(2){--a:60deg}.dc-hfx.el-fire i:nth-child(3){--a:120deg}.dc-hfx.el-fire i:nth-child(4){--a:180deg}.dc-hfx.el-fire i:nth-child(5){--a:240deg}.dc-hfx.el-fire i:nth-child(6){--a:300deg}
@keyframes dcFlame{0%{transform:rotate(var(--a)) translateY(0) scale(.4)}100%{transform:rotate(var(--a)) translateY(-46px) scale(1.4);opacity:0}}
.dc-hfx.el-water i{width:20px;height:20px;margin:-10px;border-radius:50%;border:4px solid #9ED8FF;animation:dcRingW .7s ease-out forwards}.dc-hfx.el-water i:nth-child(2){animation-delay:.12s}.dc-hfx.el-water i:nth-child(3){animation-delay:.24s}
@keyframes dcRingW{to{transform:scale(6);opacity:0}}
.dc-hfx.el-water b{width:8px;height:12px;margin:-6px -4px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#5CC2FF;animation:dcDrop .7s ease-out forwards}
.dc-hfx.el-water b:nth-of-type(1){--x:-40px;--y:-36px}.dc-hfx.el-water b:nth-of-type(2){--x:38px;--y:-40px}.dc-hfx.el-water b:nth-of-type(3){--x:-30px;--y:30px}.dc-hfx.el-water b:nth-of-type(4){--x:34px;--y:28px}
@keyframes dcDrop{to{transform:translate(var(--x),var(--y));opacity:0}}
.dc-hfx.el-wind i{width:110px;height:5px;margin:-2px -55px;border-radius:3px;background:linear-gradient(90deg,transparent,#fff,#7CF2A8,transparent);animation:dcSlash .45s ease-out both}
.dc-hfx.el-wind i:nth-child(1){--r:-35deg}.dc-hfx.el-wind i:nth-child(2){--r:-35deg;top:-14px;animation-delay:.08s}.dc-hfx.el-wind i:nth-child(3){--r:35deg;animation-delay:.16s}
@keyframes dcSlash{0%{transform:rotate(var(--r)) scaleX(0)}60%{transform:rotate(var(--r)) scaleX(1.2)}100%{transform:rotate(var(--r)) scaleX(1.4);opacity:0}}
.dc-hfx.el-light i{width:44px;height:300px;margin:-300px -22px 0;background:linear-gradient(0deg,#FFF3B0,#FFE36Ecc 40%,transparent);border-radius:20px;animation:dcBeam .7s ease-out forwards}
.dc-hfx.el-light b{width:30px;height:30px;margin:-15px;border-radius:50%;background:#fff;box-shadow:0 0 30px 14px #FFE36E;animation:dcRingW .7s ease-out forwards}
@keyframes dcBeam{0%{transform:scaleX(.2);opacity:0}25%{transform:scaleX(1.2);opacity:1}100%{transform:scaleX(0);opacity:0}}
.dc-hfx.el-dark i{width:60px;height:60px;margin:-30px;border-radius:50%;background:radial-gradient(circle,#120826 30%,#8A5CD8 60%,transparent 70%);animation:dcVoid .8s ease-in-out forwards}
.dc-hfx.el-dark b{width:120px;height:4px;margin:-2px -60px;background:#C9A2FF;border-radius:2px;animation:dcSlash .5s .15s ease-out both}.dc-hfx.el-dark b:nth-of-type(1){--r:45deg}.dc-hfx.el-dark b:nth-of-type(2){--r:-45deg}
@keyframes dcVoid{0%{transform:scale(.2)}50%{transform:scale(1.6)}100%{transform:scale(0);opacity:0}}
/* ===== สนามประลอง ===== */
.dc-stage{position:relative;border-radius:22px;isolation:isolate}
.dc-stage .dc-board{background:transparent;box-shadow:none}.dc-stage .dc-board::before{display:none}
.dc-arena{position:absolute;inset:0;z-index:-1;border-radius:22px;overflow:hidden;pointer-events:none}
.dc-sky{position:absolute;inset:0;background:radial-gradient(60% 40% at 20% 15%,#E0307F55,transparent 70%),radial-gradient(50% 40% at 85% 30%,#5C7CFA55,transparent 70%),radial-gradient(70% 50% at 50% 90%,#8A5CD866,transparent 70%),linear-gradient(180deg,#140A30,#22124E 50%,#140A30)}
.dc-sky i{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;animation:dcTwk 2.6s ease-in-out infinite;animation-delay:var(--d)}
@keyframes dcTwk{50%{opacity:.2;transform:scale(.6)}}
.dc-floor{position:absolute;left:3%;right:3%;top:2%;bottom:2%;border-radius:18px;overflow:hidden;background:linear-gradient(180deg,#2A1A5Ecc,#1A1040ee 48%,#1A1040ee 52%,#2A1A5Ecc);box-shadow:inset 0 0 30px #000a}
.dc-hexg{position:absolute;inset:0;width:100%;height:100%;opacity:.35;animation:dcHexP 4s ease-in-out infinite}
@keyframes dcHexP{50%{opacity:.18}}
.dc-half{position:absolute;left:0;right:0;height:50%}.dc-half.op{top:0;background:linear-gradient(180deg,#E5484D33,#8A5CD822 70%,transparent)}.dc-half.me{bottom:0;background:linear-gradient(0deg,#FF8FB833,#3FA9F522 70%,transparent)}
.dc-mcirc{position:absolute;left:50%;top:50%;width:min(70%,300px);margin-left:calc(min(70%,300px) / -2);transform:translateY(-50%) rotateX(62deg);opacity:.55;filter:drop-shadow(0 0 6px #FF8FB8)}
.dc-mcirc g{animation:dcSpin 30s linear infinite;transform-origin:0 0}
@keyframes dcSpin{to{transform:rotate(360deg)}}
.dc-line{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:linear-gradient(90deg,transparent,#FFD9F0,transparent);box-shadow:0 0 12px #FF8FB8;overflow:hidden}
.dc-line::after{content:'';position:absolute;top:-2px;width:30%;height:6px;background:linear-gradient(90deg,transparent,#fff,transparent);animation:dcSweep 3s linear infinite}
@keyframes dcSweep{from{left:-30%}to{left:100%}}
.dc-pil{position:absolute;top:34%;bottom:34%;width:10px}.dc-pil.l{left:1%}.dc-pil.r{right:1%}
.dc-pil span{position:absolute;inset:14px 0 0;border-radius:4px;background:linear-gradient(90deg,#8C7BD0,#E3D6FF 50%,#6A58B8);box-shadow:0 0 10px #B48BF0}
.dc-flame{position:absolute;left:50%;top:-10px;width:14px;height:22px;margin-left:-7px}
.dc-flame b{position:absolute;inset:0;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:radial-gradient(circle at 50% 70%,#fff,#FF8FB8 45%,#E0307F 75%,transparent 80%);animation:dcTorch .5s ease-in-out infinite alternate;transform-origin:50% 100%}
.dc-flame b+b{inset:4px 3px 0;background:radial-gradient(circle at 50% 70%,#fff,#FFE36E 60%,transparent 70%);animation-delay:-.25s}
@keyframes dcTorch{from{transform:scaleY(1) rotate(-4deg)}to{transform:scaleY(1.25) rotate(4deg)}}
.dc-motes{position:absolute;inset:0}
.dc-motes i{position:absolute;bottom:-6px;width:var(--s);height:var(--s);border-radius:50%;background:#FFD9F0;box-shadow:0 0 8px #FF8FB8;opacity:0;animation:dcMote var(--t) linear infinite;animation-delay:var(--d)}
@keyframes dcMote{0%{transform:translateY(0);opacity:0}15%{opacity:.9}100%{transform:translateY(-520px) translateX(20px);opacity:0}}
.dc-frame{position:absolute;inset:0;border-radius:22px;box-shadow:inset 0 0 0 2px #8C7BD0,inset 0 0 18px #8A5CD866;transition:box-shadow .5s}
.dc-stage.t-me .dc-frame{box-shadow:inset 0 0 0 2.5px #FF8FB8,inset 0 0 26px #E0307F88}
.dc-stage.t-op .dc-frame{box-shadow:inset 0 0 0 2.5px #B48BF0,inset 0 0 26px #5C2A9A99}
.dc-stage .dc-z{border:none;background:transparent}
.dc-stage .dc-z::before{content:'';position:absolute;left:2%;right:2%;bottom:6%;height:34%;clip-path:polygon(22% 0,78% 0,100% 50%,78% 100%,22% 100%,0 50%);background:linear-gradient(180deg,#B48BF055,#5C7CFA33);box-shadow:inset 0 0 0 1px #fff;opacity:.85}
.dc-stage .dc-row.me .dc-z::before{background:linear-gradient(180deg,#FF8FB855,#3FA9F533)}
.dc-stage .dc-z.trp::before{bottom:10%;height:70%;clip-path:none;border-radius:6px;background:repeating-linear-gradient(45deg,#ffffff14 0 3px,transparent 3px 7px),#2A1A5E88;border:1px solid #8C7BD0aa}
.dc-stage .dc-zl{position:relative;font-size:9px;color:#C9B2F599;margin-top:40%}
.dc-stage .dc-z.trp .dc-zl{margin-top:0}
.dc-stage .dc-bar{background:#140A30cc;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
/* ===== ตัวละครตำนานสูงสุด ===== */
.dc-wl{animation:dcFlapL 1.6s ease-in-out infinite}.dc-wr{animation:dcFlapR 1.6s ease-in-out infinite}
@keyframes dcFlapL{50%{transform:rotate(-9deg) scaleY(1.05)}}@keyframes dcFlapR{50%{transform:rotate(9deg) scaleY(1.05)}}
.dc-flk{animation:dcFlk .45s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}
@keyframes dcFlk{from{transform:scaleY(1)}to{transform:scaleY(1.07) scaleX(.97)}}
.dc-cape{animation:dcCape 2.6s ease-in-out infinite}@keyframes dcCape{50%{transform:skewX(3deg) scaleX(1.03)}}
.dc-orb g{animation:dcOrb 2.4s ease-in-out infinite}@keyframes dcOrb{50%{transform:translateY(-3px)}}
.dc-pulse{animation:dcPls 2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes dcPls{50%{opacity:.6;transform:scale(1.06)}}
.dc-tw{animation:dcTwk 1.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.dc-emb circle{animation:dcEmb 2s ease-in infinite}@keyframes dcEmb{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-14px);opacity:0}}
.dc-rays{animation:dcSpin 12s linear infinite}
.dc-tail{animation:dcTail 2s ease-in-out infinite}@keyframes dcTail{50%{transform:rotate(6deg)}}
.dc-glint2{animation:dcGl 2.4s ease-in-out infinite}@keyframes dcGl{0%,70%{opacity:0}85%{opacity:.8}100%{opacity:0}}
.dc-lrsp path{animation:dcTwk 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.dc-lrb{animation:dcDash 1.2s linear infinite}@keyframes dcDash{to{stroke-dashoffset:-8}}
.dc-svg.r-LR{filter:drop-shadow(0 0 4px #FFD23F)}
.dc-svg.r-LR .dc-holo{animation-duration:2s}
.dc-fig .dc-epicf{width:118%!important;margin:0 -9%;filter:drop-shadow(0 0 8px var(--ec))}
.dc-fig.boss.lr .dc-aura{opacity:.75}
/* ===== ฉากอัญเชิญอลังการ ===== */
.dc-bdark{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#2A1650,#000 70%);animation:gmIn .3s both}
.dc-mc{position:absolute;left:50%;top:45%;width:min(110vw,520px);height:min(110vw,520px);transform:translate(-50%,-50%) rotateX(0);filter:drop-shadow(0 0 8px var(--bc,#FFD23F))}
.dc-mc .dr{stroke-dasharray:400;stroke-dashoffset:400;animation:dcDraw 1s ease-out forwards}
.dc-mc g{transform-origin:0 0;animation:dcSpin 8s linear infinite}
@keyframes dcDraw{to{stroke-dashoffset:0}}
.dc-boss .dc-bray{animation-delay:.6s}.dc-boss.lr .dc-bray{background:repeating-conic-gradient(#FF8FB8 0 5deg,#FFE36E 5deg 10deg,#8FE0B0 10deg 15deg,transparent 15deg 22deg);opacity:.4;animation-delay:1s}
.dc-boss .dc-bring{animation-delay:.9s}.dc-boss .dc-bring.r2{animation-delay:1.15s}.dc-boss.lr .dc-bring{animation-delay:1.3s}.dc-boss.lr .dc-bring.r2{animation-delay:1.55s}
.dc-bolt{position:absolute;top:-5%;width:60px;height:60vh;opacity:0;filter:drop-shadow(0 0 14px #fff)}.dc-bolt.b1{left:24%;animation:dcBolt .5s .55s}.dc-bolt.b2{right:22%;animation:dcBolt .5s .8s;transform:scaleX(-1)}
@keyframes dcBolt{0%,100%{opacity:0}10%,40%{opacity:1}25%{opacity:.3}}
.dc-boss .dc-bossc{position:absolute;left:50%;top:45%;width:min(44vw,180px);margin:-33% 0 0 calc(min(44vw,180px) / -2);animation:dcCardSpin 1.1s ease-in-out .2s both}
.dc-boss.lr .dc-bossc{animation:dcCardSpin 1.4s ease-in-out .3s both}
@keyframes dcCardSpin{0%{transform:translateY(-60vh) rotateY(0) scale(.5);opacity:0}40%{transform:translateY(0) rotateY(540deg) scale(1);opacity:1}75%{transform:rotateY(720deg) scale(1.05);filter:brightness(1)}100%{transform:rotateY(720deg) scale(1.4);opacity:0;filter:brightness(6)}}
.dc-bossf{position:absolute;left:50%;top:45%;width:min(86vw,400px);transform:translate(-50%,-55%);animation:dcFigIn .9s cubic-bezier(.2,1.3,.4,1) 1.05s both;filter:drop-shadow(0 0 24px var(--bc,#FFD23F))}
.dc-boss.lr .dc-bossf{animation-delay:1.55s}
.dc-bossf svg{width:100%!important;height:auto!important;display:block;overflow:visible}
@keyframes dcFigIn{0%{transform:translate(-50%,-20%) scale(.2);opacity:0;filter:brightness(8)}60%{opacity:1;filter:brightness(1.6) drop-shadow(0 0 30px #fff)}100%{transform:translate(-50%,-55%)}}
.dc-btxt{position:absolute;left:0;right:0;bottom:12%;display:flex;flex-direction:column;align-items:center;gap:4px;animation:dcUp2 .6s cubic-bezier(.3,1.5,.5,1) 1.3s both}
.dc-boss.lr .dc-btxt{animation-delay:1.8s}
@keyframes dcUp2{from{transform:translateY(40px) scale(.6);opacity:0}}
.dc-btxt b{font:900 28px var(--head,inherit);color:#fff;-webkit-text-stroke:1px #7A4A00;text-shadow:0 0 16px var(--bc,#FFD23F),0 3px 0 #000;text-align:center;padding:0 12px}
.dc-boss.lr .dc-btxt b{background:linear-gradient(180deg,#FFF6C8,#FFD23F 50%,#F28C1E);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:0;filter:drop-shadow(0 2px 0 #7A4A00) drop-shadow(0 0 10px #FFD23F)}
.dc-btxt small{color:#fff;font-weight:800;font-size:14px;text-shadow:0 1px 4px #000}
.dc-brar{font-style:normal;font:900 12px system-ui,sans-serif;padding:3px 14px;border-radius:999px;background:linear-gradient(90deg,#FF8FB8,#FFE36E,#8FE0B0,#8EC5F2,#C9B2F5);color:#3B2340;animation:dcHolo 2s linear infinite}.dc-brar.ur{background:#E0699B;color:#fff;animation:none}
.dc-bpt i{position:absolute;bottom:-10px;left:var(--x);width:var(--s);height:var(--s);border-radius:50%;background:var(--bc,#FFD23F);box-shadow:0 0 10px var(--bc,#FFD23F);animation:dcRiseP 2.2s ease-out var(--d) both}
@keyframes dcRiseP{from{transform:translateY(0);opacity:1}to{transform:translateY(-90vh);opacity:0}}
/* ===== VS ===== */
.dc-vs{position:fixed;inset:0;z-index:9580;overflow:hidden;pointer-events:none;transition:opacity .4s}.dc-vs.bye{opacity:0}
.dc-vsl,.dc-vsr{position:absolute;left:0;right:0;height:52%;display:flex;align-items:center;gap:12px;padding:0 8%}
.dc-vsl{top:0;background:linear-gradient(135deg,#FF8FB8,#E0307F 60%,#7A1F48);clip-path:polygon(0 0,100% 0,100% 80%,0 100%);animation:dcVsL .5s cubic-bezier(.3,1.2,.5,1) both}
.dc-vsr{bottom:0;justify-content:flex-end;flex-direction:row-reverse;background:linear-gradient(315deg,#B48BF0,#4E2C94 60%,#1A0B33);clip-path:polygon(0 20%,100% 0,100% 100%,0 100%);animation:dcVsR .5s cubic-bezier(.3,1.2,.5,1) .1s both}
@keyframes dcVsL{from{transform:translateX(-100%)}}@keyframes dcVsR{from{transform:translateX(100%)}}
.dc-vsa{width:34%;max-width:150px;filter:drop-shadow(0 8px 14px #0006);animation:dcIdle 1.4s ease-in-out infinite}.dc-vsa svg{width:100%!important;height:auto!important}.dc-vsc{display:block;width:100%;transform:rotate(-6deg)}
.dc-vsl b,.dc-vsr b{font:900 26px var(--head,inherit);color:#fff;text-shadow:0 3px 0 #0005;max-width:50%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dc-vsx{position:absolute;left:50%;top:50%;font:900 76px/1 system-ui,sans-serif;font-style:italic;color:#FFE36E;-webkit-text-stroke:3px #7A1F48;text-shadow:0 0 30px #FFD23F;transform:translate(-50%,-50%);animation:dcVsX .5s cubic-bezier(.3,1.8,.5,1) .55s both}
@keyframes dcVsX{from{transform:translate(-50%,-50%) scale(4) rotate(-20deg);opacity:0}}
.dc-vsflash{position:absolute;inset:0;background:#fff;opacity:0;animation:dcFlash .4s .6s}
@keyframes dcFlash{0%,100%{opacity:0}20%{opacity:.85}}
.dc-vsgo{position:absolute;left:50%;top:50%;font:900 90px/1 var(--head,inherit);color:#fff;-webkit-text-stroke:3px #E0307F;text-shadow:0 0 40px #FF8FB8;transform:translate(-50%,-50%);opacity:0;animation:dcVsGo .6s cubic-bezier(.3,1.6,.5,1) 1.3s both}
@keyframes dcVsGo{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}100%{transform:translate(-50%,-50%) scale(1);opacity:1}}
.dc-vs .dc-vsx{animation:dcVsX .5s cubic-bezier(.3,1.8,.5,1) .55s both,dcVsOut .3s 1.25s forwards}@keyframes dcVsOut{to{opacity:0;transform:translate(-50%,-50%) scale(2)}}
/* ===== ตีแรง / พลัง ===== */
.dc-crit{position:fixed;inset:0;z-index:9620;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none}
.dc-crit i{position:absolute;inset:0;background:#fff;animation:dcFlash .5s}
.dc-crit b{position:relative;font:900 40px var(--head,inherit);color:#FFE36E;-webkit-text-stroke:2px #A8160A;text-shadow:0 0 24px #FF4A1F;animation:dcCritT 1.2s cubic-bezier(.3,1.6,.5,1) both}
.dc-crit em{position:relative;font:900 48px system-ui,sans-serif;font-style:normal;color:#FF5A5F;-webkit-text-stroke:2px #fff;animation:dcCritT 1.2s cubic-bezier(.3,1.6,.5,1) .1s both}
@keyframes dcCritT{0%{transform:scale(3) rotate(-10deg);opacity:0}25%{transform:scale(1) rotate(-4deg);opacity:1}80%{opacity:1}100%{transform:scale(1.1) rotate(-4deg);opacity:0}}
.dc-purge{position:fixed;left:0;right:0;top:0;height:50%;z-index:9600;pointer-events:none;background:linear-gradient(180deg,transparent,#FFF6C8 50%,transparent);animation:dcPurge 1s ease-in forwards}
@keyframes dcPurge{0%{transform:translateY(100%);opacity:0}30%{opacity:1}100%{transform:translateY(-60%);opacity:0}}
.dc-smoke{position:fixed;z-index:9590;width:40px;height:40px;margin:-20px;border-radius:50%;background:radial-gradient(circle,#ffffffaa,#8C7BD055 60%,transparent 70%);pointer-events:none;animation:dcSmoke .9s ease-out forwards}
@keyframes dcSmoke{to{transform:scale(4);opacity:0}}
.dc-ban.lr b{font-size:40px;background:linear-gradient(90deg,transparent,#FF8FB8ee 15%,#FFD23Fee 50%,#8EC5F2ee 85%,transparent);color:#fff;-webkit-text-stroke:1.5px #7A4A00}
/* ===== ท่าต่อสู้ธรรมชาติ ===== */
.dc-spk{position:fixed;z-index:9640;width:5px;height:5px;border-radius:50%;pointer-events:none;box-shadow:0 0 6px currentColor}
.dc-ghost{position:fixed;z-index:9610;pointer-events:none;filter:drop-shadow(0 0 6px var(--gc)) brightness(1.6) saturate(.5);mix-blend-mode:screen}.dc-ghost svg{width:100%!important;height:auto!important}
.dc-speed{position:fixed;z-index:9605;width:170px;height:60px;pointer-events:none}
.dc-speed i{position:absolute;left:0;height:2px;border-radius:1px;background:linear-gradient(90deg,transparent,#fff);animation:dcSpd .4s ease-out forwards}
.dc-speed i:nth-child(1){top:8px;width:70%}.dc-speed i:nth-child(2){top:20px;width:95%;animation-delay:.03s}.dc-speed i:nth-child(3){top:30px;width:80%;animation-delay:.06s}.dc-speed i:nth-child(4){top:40px;width:100%;animation-delay:.02s}.dc-speed i:nth-child(5){top:52px;width:65%;animation-delay:.05s}
@keyframes dcSpd{from{transform:translateX(-40px);opacity:1}to{transform:translateX(60px);opacity:0}}
.dc-flashs{position:fixed;inset:0;z-index:9630;pointer-events:none}
.dc-dim{position:fixed;inset:0;z-index:9500;background:#000a;pointer-events:none;animation:gmIn .3s both}
.dc-guard{position:fixed;z-index:9620;width:90px;height:100px;margin:-50px 0 0 -45px;border-radius:45% 45% 50% 50%;border:3px solid #CDEBFF;background:radial-gradient(circle,#9ED8FF55,transparent 70%);box-shadow:0 0 20px #3FA9F5;pointer-events:none;animation:dcGuard .55s ease-out forwards}
@keyframes dcGuard{0%{transform:scale(.6);opacity:0}30%{transform:scale(1.1);opacity:1}100%{transform:scale(1.3);opacity:0}}
.dc-proj{position:fixed;left:0;top:0;z-index:9615;width:34px;height:34px;pointer-events:none}
.dc-proj.big{width:52px;height:52px}
.dc-proj i,.dc-proj b{position:absolute;inset:0;border-radius:50%}
.dc-proj.el-fire i{background:radial-gradient(circle at 60% 50%,#fff,#FFE36E 30%,#FF6B3D 60%,transparent 72%);box-shadow:0 0 24px #FF6B3D}
.dc-proj.el-fire b{inset:10% 40% 10% -50%;border-radius:50% 10% 10% 50%;background:linear-gradient(90deg,transparent,#FF8A3D99)}
.dc-proj.el-water i{background:radial-gradient(circle at 40% 35%,#fff,#9ED8FF 35%,#3FA9F5 65%,transparent 72%);box-shadow:0 0 20px #3FA9F5}
.dc-proj.el-wind i{border-radius:0;background:none;border-right:6px solid #D8FFE8;border-radius:0 50% 50% 0;box-shadow:6px 0 14px #4FC487;transform:scaleY(1.6)}
.dc-proj.el-dark i{background:radial-gradient(circle,#120826 30%,#8A5CD8 55%,transparent 70%);box-shadow:0 0 24px #8A5CD8;animation:dcSpin .4s linear infinite}
.dc-proj.el-dark b{inset:-20%;border:2px dashed #C9A2FF;animation:dcSpin .6s linear infinite reverse}
.dc-proj.el-light i{background:radial-gradient(circle,#fff,#FFE36E 45%,transparent 70%);box-shadow:0 0 26px #FFE36E}
.dc-ptrail{position:fixed;z-index:9612;width:16px;height:16px;margin:-8px;border-radius:50%;pointer-events:none;animation:dcPtr .42s ease-out forwards}
.dc-ptrail.el-fire{background:#FF8A3D}.dc-ptrail.el-water{background:#9ED8FF}.dc-ptrail.el-wind{background:#BFF5D6}.dc-ptrail.el-dark{background:#8A5CD8}.dc-ptrail.el-light{background:#FFF3B0}
@keyframes dcPtr{from{transform:scale(1);opacity:.7}to{transform:scale(.1);opacity:0}}
.dc-beam{position:fixed;z-index:9615;height:34px;transform-origin:0 50%;pointer-events:none}
.dc-beam i{position:absolute;inset:0;border-radius:17px;background:linear-gradient(0deg,transparent,var(--bc2,#FFE36E) 30%,var(--bc2,#FFE36E) 70%,transparent);filter:blur(2px);box-shadow:0 0 30px var(--bc2,#FFE36E)}
.dc-beam b{position:absolute;left:0;right:0;top:35%;bottom:35%;border-radius:6px;background:#fff;box-shadow:0 0 12px #fff}
.dc-beam.el-fire{--bc2:#FF6B3D}.dc-beam.el-water{--bc2:#3FA9F5}.dc-beam.el-wind{--bc2:#4FC487}.dc-beam.el-light{--bc2:#FFE36E}.dc-beam.el-dark{--bc2:#8A5CD8}
.dc-charge{position:fixed;z-index:9612;width:0;height:0;pointer-events:none}
.dc-charge i{position:absolute;width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--cc);box-shadow:0 0 8px var(--cc);transform:rotate(var(--a)) translateX(70px);animation:dcChg .6s ease-in var(--d) forwards}
@keyframes dcChg{to{transform:rotate(var(--a)) translateX(0);opacity:0}}
.dc-puff{position:fixed;z-index:9590;width:16px;height:16px;border-radius:50%;background:radial-gradient(circle,#F3ECFFcc,#C9B2F555 60%,transparent 72%);pointer-events:none}
.dc-land{position:fixed;z-index:9590;width:20px;height:8px;margin-left:-10px;border-radius:50%;border:2px solid #fff;pointer-events:none;animation:dcLandR .55s ease-out forwards}
@keyframes dcLandR{to{transform:scale(6,4);opacity:0}}
/* อัญเชิญ: ตกลงมากระแทกพื้น */
.dc-z.sum .dc-fart{animation:dcLand .75s cubic-bezier(.5,0,.5,1) .3s both}
@keyframes dcLand{0%{transform:translateY(-130px) scale(.6);opacity:0;filter:brightness(5)}45%{opacity:1;filter:brightness(2)}62%{transform:translateY(0) scale(1.22,.74)}78%{transform:translateY(-6px) scale(.94,1.08)}100%{transform:none;filter:none}}
/* ท่ายืนตามแบบตัว */
.dc-fig.k-bat .dc-fart{animation:dcBat .5s ease-in-out infinite alternate}@keyframes dcBat{from{transform:translateY(0) scaleX(1)}to{transform:translateY(-7px) scaleX(.9)}}
.dc-fig.k-ghost .dc-fart,.dc-fig.k-jelly .dc-fart,.dc-fig.k-wisp .dc-fart{animation:dcFloat2 2.8s ease-in-out infinite}@keyframes dcFloat2{0%,100%{transform:translate(0,0) rotate(0)}25%{transform:translate(3px,-6px) rotate(3deg)}75%{transform:translate(-3px,-3px) rotate(-3deg)}}
.dc-fig.k-slime .dc-fart{animation:dcSquish 1.1s ease-in-out infinite;transform-origin:50% 100%}@keyframes dcSquish{0%,100%{transform:scale(1,1)}50%{transform:scale(1.1,.88)}}
.dc-fig.k-dragon .dc-fart,.dc-fig.k-pdragon .dc-fart,.dc-fig.k-demon .dc-fart,.dc-fig.k-eagle .dc-fart,.dc-fig.k-phoenix .dc-fart{animation:dcBreath 2.6s ease-in-out infinite;transform-origin:50% 100%}@keyframes dcBreath{0%,100%{transform:scale(1)}40%{transform:scale(1.05,1.03) translateY(-3px)}}
.dc-fig.k-golem .dc-fart,.dc-fig.k-knight .dc-fart,.dc-fig.k-crab .dc-fart,.dc-fig.k-wolf .dc-fart,.dc-fig.k-mask .dc-fart,.dc-fig.k-mage .dc-fart{animation:dcSway 2.4s ease-in-out infinite;transform-origin:50% 100%}@keyframes dcSway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg) translateY(-2px)}}
.dc-fig.k-train .dc-fart,.dc-fig.k-emperor .dc-fart{animation:dcHop 1.8s ease-in-out infinite;transform-origin:50% 100%}@keyframes dcHop{0%,100%{transform:none}15%{transform:scale(1.04,.96)}35%{transform:translateY(-5px) scale(.98,1.03)}55%{transform:none}}
.dc-fig.def .dc-fart{animation:none!important}
/* ===== คัตอิน ท่าปิดฉาก ออกจากการ์ด ===== */
.dc-cut{position:fixed;inset:0;z-index:9590;pointer-events:none;display:flex;align-items:center;overflow:hidden;transition:opacity .25s}.dc-cut.bye{opacity:0}
.dc-cutb{position:relative;width:100%;height:150px;background:linear-gradient(100deg,var(--ed),var(--ec) 45%,#fff 46%,var(--ec) 47%,var(--ed));transform:skewY(-8deg);box-shadow:0 0 0 3px #fff,0 0 40px var(--ec);animation:dcCutIn .32s cubic-bezier(.2,1.2,.4,1) both;overflow:hidden}
.dc-cut.op .dc-cutb{transform:skewY(8deg);animation-name:dcCutIn2}
@keyframes dcCutIn{from{transform:skewY(-8deg) translateX(-110%)}}@keyframes dcCutIn2{from{transform:skewY(8deg) translateX(110%)}}
.dc-cutl{position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 30px,#ffffff22 30px 34px);animation:dcCutL .5s linear infinite}
@keyframes dcCutL{to{background-position:-68px 0}}
.dc-cuta{position:absolute;left:2%;bottom:-30px;width:46%;max-width:220px;transform:skewY(8deg);animation:dcCutA .5s cubic-bezier(.2,1.2,.4,1) .08s both;filter:drop-shadow(0 6px 12px #0008)}
.dc-cut.op .dc-cuta{left:auto;right:2%;transform:skewY(-8deg)}
.dc-cuta svg{width:100%!important;height:auto!important;overflow:visible}
@keyframes dcCutA{from{transform:translateX(-60px) scale(.7);opacity:0}}
.dc-cutt{position:absolute;right:4%;top:50%;width:52%;transform:translateY(-50%) skewY(8deg);display:flex;flex-direction:column;gap:2px;text-align:right}
.dc-cut.op .dc-cutt{right:auto;left:4%;text-align:left;transform:translateY(-50%) skewY(-8deg)}
.dc-cutt small{font:900 13px var(--head,inherit);color:#fff;letter-spacing:.5px;text-shadow:0 2px 0 #0005}
.dc-cutt b{font:900 26px/1.1 var(--head,inherit);color:#fff;-webkit-text-stroke:1.2px #2A1040;paint-order:stroke fill;text-shadow:0 3px 0 #000a,0 0 12px #000c;animation:dcCutT .4s cubic-bezier(.3,1.6,.5,1) .15s both}
.dc-cutt em{font-style:normal;font-size:11px;font-weight:800;color:#ffffffdd}
@keyframes dcCutT{from{transform:scale(1.8);opacity:0}}
.dc-cut.big .dc-cutb{height:190px}.dc-cut.big .dc-cutt b{font-size:32px;color:#FFE36E}
.dc-cut.lr .dc-cutb{background:linear-gradient(100deg,#4A3290,#FF8FB8 30%,#FFE36E 46%,#fff 47%,#8EC5F2 60%,#4A3290)}
.dc-ko{position:fixed;inset:0;z-index:9650;display:grid;place-items:center;pointer-events:none}
.dc-ko i{position:absolute;inset:0;background:radial-gradient(circle,#fff,#FFE36E55 40%,transparent 70%);animation:dcFlash .6s}
.dc-ko b{font:900 110px/1 system-ui,sans-serif;font-style:italic;color:#FFE36E;-webkit-text-stroke:4px #A8160A;text-shadow:0 0 40px #FF4A1F,0 8px 0 #7A1020;animation:dcKO 1.4s cubic-bezier(.3,1.8,.5,1) both}
@keyframes dcKO{0%{transform:scale(4) rotate(-15deg);opacity:0}25%{transform:scale(1) rotate(-6deg);opacity:1}85%{opacity:1}100%{transform:scale(1.15) rotate(-6deg);opacity:0}}
.dc-skybolt{position:fixed;z-index:9620;width:40px;height:70vh;margin-left:-20px;transform:translateY(-100%);pointer-events:none;background:linear-gradient(0deg,#fff,#FFE36E 40%,transparent);clip-path:polygon(40% 0,60% 0,52% 40%,75% 40%,35% 100%,46% 55%,25% 55%);filter:drop-shadow(0 0 16px #FFE36E);animation:dcSkyB .5s ease-out}
@keyframes dcSkyB{0%{opacity:0;transform:translateY(-100%) scaleY(.2)}20%{opacity:1;transform:translateY(-100%) scaleY(1)}60%{opacity:1}100%{opacity:0}}
.dc-purge.h{top:0;bottom:0;left:0;right:auto;width:50%;height:auto;background:linear-gradient(90deg,transparent,#BFF5D6 50%,transparent);animation:dcPurgeH 1s ease-in forwards}
@keyframes dcPurgeH{0%{transform:translateX(-100%);opacity:0}30%{opacity:1}100%{transform:translateX(220%);opacity:0}}
/* ออกจากการ์ด: การ์ดตั้งเรืองแสง แล้วตัวละครพุ่งออกมา */
.dc-sumcard{left:14%;right:14%;top:-6%;transform-origin:50% 100%;animation:dcCardPortal .75s ease-in forwards}
@keyframes dcCardPortal{0%{transform:perspective(300px) rotateX(70deg) scale(.6);opacity:0}25%{transform:perspective(300px) rotateX(0) scale(1);opacity:1;filter:drop-shadow(0 0 0 #fff)}55%{filter:brightness(2.4) drop-shadow(0 0 16px #fff)}80%{transform:scale(1.15);opacity:.7;filter:brightness(5)}100%{transform:scale(1.4);opacity:0;filter:brightness(6)}}
.dc-z.sum .dc-fart{animation:dcEmerge .85s cubic-bezier(.3,1.3,.5,1) .5s both}
@keyframes dcEmerge{0%{transform:translateY(-40px) scale(.25);opacity:0;filter:brightness(7)}35%{transform:translateY(-34px) scale(1.3);opacity:1;filter:brightness(2.2)}65%{transform:translateY(0) scale(1.18,.82)}82%{transform:translateY(-4px) scale(.95,1.06)}100%{transform:none;filter:none}}
.dc-z.sum::after{animation-delay:.45s}
/* ===== ฉากปะทะเต็มจอ ===== */
.dc-bt{position:fixed;inset:0;z-index:9560;overflow:hidden;cursor:pointer;animation:gmIn .18s both;transition:opacity .25s}.dc-bt.bye{opacity:0}
.dc-btbg{position:absolute;inset:0;background:#0A0518}
.dc-btha{position:absolute;inset:0;background:radial-gradient(70% 60% at 25% 75%,var(--ea),transparent 70%),linear-gradient(160deg,transparent 48%,var(--ead) 50%);opacity:.85;clip-path:polygon(0 38%,100% 62%,100% 100%,0 100%);animation:dcBtH .35s cubic-bezier(.2,1,.4,1) both}
.dc-bthb{position:absolute;inset:0;background:radial-gradient(70% 60% at 75% 25%,var(--eb),transparent 70%),linear-gradient(340deg,transparent 48%,var(--ebd) 50%);opacity:.85;clip-path:polygon(0 0,100% 0,100% 62%,0 38%);animation:dcBtH2 .35s cubic-bezier(.2,1,.4,1) both}
@keyframes dcBtH{from{transform:translateX(-100%)}}@keyframes dcBtH2{from{transform:translateX(100%)}}
.dc-btsl{position:absolute;left:-10%;right:-10%;top:50%;height:6px;margin-top:-3px;background:#fff;transform:rotate(13deg);box-shadow:0 0 24px #fff,0 0 60px var(--ea)}
.dc-btsl::after{content:'';position:absolute;inset:-60px 0;background:repeating-linear-gradient(90deg,transparent 0 40px,#ffffff10 40px 44px);animation:dcCutL .4s linear infinite}
.dc-btA,.dc-btT{position:absolute;display:flex;flex-direction:column;align-items:center;gap:4px}
.dc-btA{left:4%;bottom:12%;width:min(48vw,250px);animation:dcBtIn .4s cubic-bezier(.2,1.3,.4,1) both}
.dc-btT{right:4%;top:14%;width:min(42vw,220px);animation:dcBtIn2 .4s cubic-bezier(.2,1.3,.4,1) .05s both}
@keyframes dcBtIn{from{transform:translateX(-120%)}}@keyframes dcBtIn2{from{transform:translateX(120%)}}
.dc-btf{display:block;width:100%;filter:drop-shadow(0 10px 14px #000a);position:relative;z-index:2}
.dc-btf svg{width:100%!important;height:auto!important;overflow:visible}
.dc-btf.duel .dc-btcard{display:block;width:62%;margin:0 auto;transform:rotate(-6deg)}
.dc-btchip{font:900 15px system-ui,sans-serif;padding:4px 12px;border-radius:999px;background:#000b;color:#fff;box-shadow:0 0 0 2px #fff4}.dc-btchip.a{background:#E5484D}.dc-btchip.d{background:#3F7FD0}.dc-btchip.lp{background:#2E9663}.dc-btchip.up{box-shadow:0 0 0 2px #FFD23F,0 0 14px #FFD23F}
.dc-btn2{font-size:12px;font-weight:800;color:#fff;text-shadow:0 1px 3px #000}
.dc-btsh{position:absolute;left:8%;right:8%;top:4%;bottom:26%;border-radius:45% 45% 50% 50%;border:3px solid #CDEBFFcc;background:radial-gradient(circle,#9ED8FF33,transparent 70%);box-shadow:0 0 18px #3FA9F5;z-index:3;animation:dcPls 1.4s ease-in-out infinite}
.dc-btsk{position:absolute;left:0;right:0;top:46%;text-align:center;font:900 30px var(--head,inherit);color:#fff;-webkit-text-stroke:1.4px #2A1040;paint-order:stroke fill;text-shadow:0 4px 0 #000a,0 0 20px var(--ea);transform:rotate(-6deg);animation:dcBtSk .5s cubic-bezier(.3,1.6,.5,1) .3s both;z-index:4;pointer-events:none}
.dc-bt.ko .dc-btsk{color:#FFE36E;font-size:34px}
@keyframes dcBtSk{from{transform:rotate(-6deg) scale(2.4);opacity:0}}
.dc-btskip{position:absolute;bottom:calc(10px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;font-size:11px;color:#ffffff88}
.dc-btdmg{position:fixed;z-index:9660;transform:translate(-50%,-50%);font:900 46px system-ui,sans-serif;color:#FF5A5F;-webkit-text-stroke:2.5px #fff;paint-order:stroke fill;text-shadow:0 6px 0 #0008;pointer-events:none;animation:dcDmgBig 1.3s cubic-bezier(.3,1.6,.5,1) forwards}
.dc-btdmg.crit{font-size:62px;color:#FFE36E;-webkit-text-stroke-color:#A8160A}
@keyframes dcDmgBig{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}20%{transform:translate(-50%,-60%) scale(1.2);opacity:1}75%{opacity:1}100%{transform:translate(-50%,-140%) scale(1);opacity:0}}
/* ฉากหลังตามธาตุตอนท่าไม้ตาย */
.dc-btenv{position:absolute;inset:0;opacity:0;transition:opacity .4s .3s}.dc-bt.ult .dc-btenv{opacity:.85}
.env-fire .dc-btenv{background:radial-gradient(120% 40% at 50% 110%,#FF6B3D,transparent 60%),repeating-linear-gradient(0deg,#3A0A04 0 6px,#5A1206 6px 12px)}
.env-water .dc-btenv{background:radial-gradient(100% 50% at 50% 100%,#3FA9F5aa,transparent),repeating-linear-gradient(170deg,#0A2A5A 0 14px,#123E7A 14px 28px);animation:dcWave 2s linear infinite}
.env-wind .dc-btenv{background:repeating-linear-gradient(110deg,#0E3A28 0 10px,#1F6A48 10px 13px,#0E3A28 13px 30px);animation:dcWave 1s linear infinite}
.env-light .dc-btenv{background:repeating-conic-gradient(from 0deg at 50% 40%,#FFF3B0 0 8deg,#C98A14 8deg 20deg);animation:dcSpinBg 6s linear infinite}
.env-dark .dc-btenv{background:radial-gradient(circle at 50% 40%,#000 10%,#2A1650 40%,#0A0418 70%)}
@keyframes dcWave{to{background-position:0 60px}}@keyframes dcSpinBg{to{filter:hue-rotate(20deg)}}
/* สีหน้า */
.md-atk .dc-eye{filter:brightness(1.8) drop-shadow(0 0 3px #FF3B4A)}
.md-hurt{animation:dcHurtF .5s}@keyframes dcHurtF{0%,100%{filter:none}30%{filter:brightness(2.5) saturate(0)}}
/* ท่าไม้ตายเฉพาะตัว */
.dc-crys{position:fixed;z-index:9615;width:12px;height:18px;background:linear-gradient(135deg,#fff,#FF8FB8 50%,#C9B2F5);clip-path:polygon(50% 0,100% 40%,50% 100%,0 40%);filter:drop-shadow(0 0 6px #FF8FB8);pointer-events:none}
.dc-xslash{position:fixed;z-index:9620;width:min(80vw,360px);height:10px;border-radius:5px;background:linear-gradient(90deg,transparent,#FFF6C8,#FFD23F,#FFF6C8,transparent);box-shadow:0 0 30px #FFD23F;pointer-events:none;animation:dcXs .6s ease-out forwards}
@keyframes dcXs{0%{clip-path:inset(0 100% 0 0)}30%{clip-path:inset(0 0 0 0)}100%{clip-path:inset(0 0 0 0);opacity:0;height:3px}}
.dc-pillar{position:fixed;z-index:9612;width:90px;height:100vh;margin-left:-45px;transform:translateY(-70%);background:linear-gradient(0deg,transparent,#FFF3B0cc 30%,#FFD23F88 70%,transparent);pointer-events:none;animation:dcPil .8s ease-out forwards}
@keyframes dcPil{0%{transform:translateY(-70%) scaleX(.1)}30%{transform:translateY(-70%) scaleX(1)}100%{transform:translateY(-70%) scaleX(1.6);opacity:0}}
.dc-dive{position:fixed;z-index:9620;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle at 50% 60%,#fff,#FFE36E 25%,#FF6B3D 55%,transparent 70%);box-shadow:0 0 40px #FF6B3D;pointer-events:none}
.dc-exring{position:fixed;z-index:9618;width:40px;height:40px;margin:-20px;border-radius:50%;border:6px solid #FFB547;box-shadow:0 0 30px #FF6B3D;pointer-events:none;animation:dcRingW .7s ease-out forwards}
.dc-abyss{position:fixed;z-index:9612;width:220px;height:60px;margin:-30px 0 0 -110px;border-radius:50%;background:radial-gradient(closest-side,#000,#2A1650 60%,#8A5CD8 85%,transparent);pointer-events:none;animation:dcAby .9s ease-out both}
@keyframes dcAby{0%{transform:scale(.1)}40%{transform:scale(1.1)}100%{transform:scale(1)}}
.dc-abyss i{position:absolute;left:50%;bottom:50%;width:10px;height:120px;margin-left:-5px;border-radius:5px;background:linear-gradient(0deg,#8A5CD8,#120826);transform-origin:50% 100%;transform:rotate(var(--a)) scaleY(0);animation:dcTen .6s ease-out var(--d) forwards}
@keyframes dcTen{to{transform:rotate(var(--a)) scaleY(1)}}
.dc-redeye{position:fixed;inset:0;z-index:9625;pointer-events:none;background:radial-gradient(ellipse 18% 6% at 38% 45%,#FF3B4A,transparent),radial-gradient(ellipse 18% 6% at 62% 45%,#FF3B4A,transparent),#000c;animation:dcFlash .6s}
.dc-feather{position:fixed;z-index:9615;width:10px;height:26px;border-radius:50% 50% 50% 50%/80% 80% 20% 20%;background:linear-gradient(90deg,#FFE36E,#FFF6C8 50%,#F2B21E);box-shadow:0 0 8px #FFD23F;pointer-events:none}
.dc-zap{position:fixed;inset:0;z-index:9620;pointer-events:none;filter:drop-shadow(0 0 8px #C9A2FF)}
/* รุมโจมตี */
.dc-team{position:fixed;inset:0;z-index:9580;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:radial-gradient(circle,#E0307F88,#000c 70%);pointer-events:none;transition:opacity .3s}.dc-team.bye{opacity:0}
.dc-teamb{display:flex;justify-content:center;align-items:flex-end;gap:2px}
.dc-teamb span{width:min(30vw,130px);animation:dcTeamIn .45s cubic-bezier(.2,1.4,.4,1) calc(var(--i) * .12s) both;filter:drop-shadow(0 0 14px #FFD23F)}.dc-teamb span:nth-child(2){width:min(36vw,160px)}
.dc-teamb svg{width:100%!important;height:auto!important}
@keyframes dcTeamIn{from{transform:translateY(80px) scale(.4);opacity:0}}
.dc-team b{font:900 38px var(--head,inherit);color:#FFE36E;-webkit-text-stroke:1.6px #7A1F48;paint-order:stroke fill;text-shadow:0 4px 0 #0008;animation:dcCritT 1.5s cubic-bezier(.3,1.6,.5,1) .3s both}
.dc-team small{color:#fff;font-weight:800;font-size:14px}
/* รวมร่าง */
.dc-fuse{position:fixed;inset:0;z-index:9585;overflow:hidden;background:#05020Df2;pointer-events:none;transition:opacity .3s}.dc-fuse.bye{opacity:0}
.dc-fvort{position:absolute;left:50%;top:42%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;background:conic-gradient(#FF8FB8,#FFE36E,#8FE0B0,#8EC5F2,#C9B2F5,#FF8FB8);border-radius:50%;-webkit-mask:radial-gradient(circle,#000 0 6%,transparent 6.5% 9%,#000 9.5% 14%,transparent 14.5% 20%,#000 20.5% 28%,transparent 28.5%);mask:radial-gradient(circle,#000 0 6%,transparent 6.5% 9%,#000 9.5% 14%,transparent 14.5% 20%,#000 20.5% 28%,transparent 28.5%);opacity:.75;animation:dcVort 3s linear both}
@keyframes dcVort{0%{transform:scale(.2) rotate(0);opacity:0}20%{opacity:.8}100%{transform:scale(1) rotate(900deg);opacity:.5}}
.dc-fm{position:absolute;top:30%;width:min(38vw,170px);filter:drop-shadow(0 0 14px #fff)}.dc-fm svg{width:100%!important;height:auto!important}
.dc-fm.l{left:6%;animation:dcFmL 1.3s ease-in .2s both}.dc-fm.r{right:6%;animation:dcFmR 1.3s ease-in .2s both}
@keyframes dcFmL{0%{transform:none}60%{transform:translate(20vw,0) rotate(200deg) scale(.7)}100%{transform:translate(33vw,0) rotate(540deg) scale(0);opacity:0}}
@keyframes dcFmR{0%{transform:none}60%{transform:translate(-20vw,0) rotate(-200deg) scale(.7)}100%{transform:translate(-33vw,0) rotate(-540deg) scale(0);opacity:0}}
.dc-fflash{position:absolute;inset:0;background:#fff;opacity:0;animation:dcFlash .6s 1.4s}
.dc-fres{position:absolute;left:50%;top:42%;width:min(80vw,360px);transform:translate(-50%,-50%);animation:dcFigIn2 .9s cubic-bezier(.2,1.3,.4,1) 1.55s both;filter:drop-shadow(0 0 26px #fff)}.dc-fres svg{width:100%!important;height:auto!important}
@keyframes dcFigIn2{0%{transform:translate(-50%,-50%) scale(.2);opacity:0;filter:brightness(8)}100%{transform:translate(-50%,-50%)}}
.dc-fuse .dc-btxt{animation-delay:1.9s}
/* ถามเปิดกับดัก */
.dc-ask{position:fixed;inset:0;z-index:9570;display:flex;align-items:center;justify-content:center;padding:16px}
.dc-askbg{position:absolute;inset:0;background:radial-gradient(circle,#D9589A55,#000d 70%);animation:gmIn .25s both}
.dc-askc{position:relative;width:min(92vw,380px);display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px 14px;border-radius:24px;background:linear-gradient(180deg,#2A1650,#140A30);box-shadow:0 0 0 2px #D9589A,0 0 40px #D9589A88;color:#fff;animation:gmPop .35s cubic-bezier(.3,1.5,.5,1)}
.dc-askt{font:900 22px var(--head,inherit);color:#FF8FC8;text-align:center}
.dc-askm{width:120px;animation:dcPls 1s ease-in-out infinite}.dc-askm svg{width:100%!important;height:auto!important}
.dc-askc small{font-size:12.5px;color:#E3D6FF;text-align:center}.dc-askc p{margin:4px 0;font-weight:800}
.dc-askl{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.dc-askl button{display:flex;flex-direction:column;align-items:center;gap:6px;border:none;background:none;cursor:pointer;color:#fff;font:inherit}
.dc-askl span{width:96px;animation:dcAskG 1.2s ease-in-out infinite}.dc-askl b{padding:7px 14px;border-radius:999px;background:linear-gradient(135deg,#FF8FC8,#D9589A);font-size:14px;box-shadow:0 3px 0 #7A1F5E}
@keyframes dcAskG{50%{filter:drop-shadow(0 0 12px #FF8FC8)}}
/* ===== ท่ายืนเฉพาะตัว (ชิ้นส่วนที่ขยับได้) ===== */
.dc-bwl{animation:dcBwl .5s ease-in-out infinite alternate}.dc-bwr{animation:dcBwr .5s ease-in-out infinite alternate}
@keyframes dcBwl{to{transform:rotate(-14deg) scaleY(.92)}}@keyframes dcBwr{to{transform:rotate(14deg) scaleY(.92)}}
.dc-fig.k-dragon .dc-bwl,.dc-fig.k-dragon .dc-bwr,.dc-fig.k-eagle .dc-bwl,.dc-fig.k-eagle .dc-bwr{animation-duration:1.2s}
.dc-ghw{animation:dcGhw 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes dcGhw{50%{transform:skewX(-6deg) scaleY(1.04)}}
.dc-swirl{animation:dcSwirl 3s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes dcSwirl{50%{transform:translateX(4px);opacity:.5}}
.dc-glint{animation:dcGlintW 2.6s ease-in-out infinite}@keyframes dcGlintW{0%,80%,100%{filter:none}88%{filter:brightness(2) drop-shadow(0 0 4px #fff)}}
.dc-plume{animation:dcPlume 1.4s ease-in-out infinite;transform-box:fill-box;transform-origin:0 100%}@keyframes dcPlume{50%{transform:rotate(10deg)}}
.dc-pump{animation:dcPump 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes dcPump{50%{transform:translateY(-3px) scale(1.05)}}
.dc-tent path{animation:dcTent 1.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes dcTent{50%{transform:skewX(8deg)}}
.dc-clawl{animation:dcClawL 1.8s ease-in-out infinite}.dc-clawr{animation:dcClawR 1.8s ease-in-out infinite .3s}@keyframes dcClawL{0%,70%,100%{transform:none}80%{transform:rotate(-12deg)}}@keyframes dcClawR{0%,70%,100%{transform:none}80%{transform:rotate(12deg)}}
.dc-orbr{animation:dcSpin 4s linear infinite}
.dc-smoke2 circle{animation:dcEmb 1.6s ease-in infinite}.dc-drip{animation:dcDripA 2s ease-in infinite;transform-box:fill-box;transform-origin:50% 0}@keyframes dcDripA{50%{transform:scaleY(1.3)}}
.dc-zapb{animation:dcZapB 1.4s steps(2) infinite}@keyframes dcZapB{50%{opacity:.3}}
.dc-spinp{animation:dcSpin .4s linear infinite}
.dc-flagw{animation:dcFlag .8s ease-in-out infinite;transform-box:fill-box;transform-origin:0 50%}@keyframes dcFlag{50%{transform:scaleX(.8) skewY(6deg)}}
.dc-steam circle{animation:dcSteam 1.8s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes dcSteam{0%{transform:translateY(0) scale(.6);opacity:.8}100%{transform:translateY(-10px) scale(1.4);opacity:0}}
.dc-tails{animation:dcTails 2.2s ease-in-out infinite;transform-origin:42px 48px}@keyframes dcTails{50%{transform:rotate(4deg) scale(1.03)}}
.dc-swing{animation:dcSwing 1.6s ease-in-out infinite}@keyframes dcSwing{0%,100%{transform:rotate(0)}50%{transform:rotate(-10deg)}}
.dc-bowp{animation:dcPump 1.6s ease-in-out infinite;transform-box:fill-box}
.dc-pony{animation:dcPony 1.4s ease-in-out infinite}@keyframes dcPony{50%{transform:rotate(-8deg)}}
.dc-band{animation:dcFlag .6s ease-in-out infinite;transform-box:fill-box;transform-origin:0 50%}
.dc-fig .dc-trf{width:112%!important;margin:0 -6%}
/* ===== การ์ดลายพิเศษ ===== */
.dc-svg.alt{filter:drop-shadow(0 0 5px #FFD23F)}
.dc-lore{display:block;margin-top:4px;font-style:normal;color:#7E5BC9;font-size:12px;line-height:1.5}
/* ===== ดูการ์ด 3 มิติ ===== */
.dc-insp{position:fixed;inset:0;z-index:9700;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:16px;animation:gmIn .25s both}
.dc-inbg{position:absolute;inset:0;background:radial-gradient(circle at 50% 35%,#4A3290,#0A0418 75%)}
.dc-instage{position:relative;width:min(62vw,250px);aspect-ratio:100/146;perspective:900px;touch-action:none}
.dc-in3d{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .45s cubic-bezier(.2,.8,.3,1)}
.dc-inf,.dc-inb{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:12px;overflow:hidden;filter:drop-shadow(0 20px 30px #000a)}
.dc-inb{transform:rotateY(180deg)}
.dc-glare{position:absolute;inset:0;mix-blend-mode:screen;pointer-events:none;border-radius:12px}
.dc-inpop{position:absolute;left:-30%;right:-30%;bottom:40%;height:120%;pointer-events:none;display:flex;justify-content:center;align-items:flex-end}
.dc-inpop.on .dc-inchar{animation:dcInChar 1s cubic-bezier(.2,1.4,.4,1) both}
.dc-inchar{width:80%;filter:drop-shadow(0 0 20px #fff8)}.dc-inchar svg{width:100%!important;height:auto!important;overflow:visible}
@keyframes dcInChar{0%{transform:translateY(60%) scale(.2);opacity:0;filter:brightness(6)}60%{transform:translateY(-6%) scale(1.08);opacity:1}100%{transform:none}}
.dc-inpil{position:absolute;bottom:0;width:60%;height:100%;background:linear-gradient(0deg,#FFF3B0cc,transparent);border-radius:50%;opacity:0}
.dc-inpop.on .dc-inpil{animation:dcPil2 1s ease-out}@keyframes dcPil2{0%{opacity:0;transform:scaleY(.2)}30%{opacity:1}100%{opacity:0;transform:scaleY(1.2)}}
.dc-inpanel{position:relative;width:min(92vw,400px);display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;color:#fff}
.dc-inpanel>b{font:900 22px var(--head,inherit)}.dc-inpanel>small{color:#C9B2F5;font-weight:700}
.dc-inlore{margin:4px 0;font-size:13.5px;line-height:1.55;color:#F3ECFF}.dc-insk{margin:0;font-weight:900;color:#FFE36E}
.dc-inhint{color:#ffffff77;font-size:11px}
.dc-btn.evo{background:linear-gradient(135deg,#FFE36E,#FF8FB8,#B48BF0);color:#3B2340;box-shadow:0 3px 0 #7A1F48}
/* ===== วิวัฒนาการ ===== */
.dc-evo{position:fixed;inset:0;z-index:9720;display:flex;align-items:center;justify-content:center;background:#05020D;overflow:hidden}.dc-evo .dc-btxt{left:6%;right:6%;padding:10px;border-radius:18px;background:#000b}
.dc-evo .dc-bray{animation-delay:1.2s}
.dc-evf,.dc-evt{position:absolute;left:50%;top:40%;width:min(70vw,300px);transform:translate(-50%,-50%)}.dc-evf svg,.dc-evt svg{width:100%!important;height:auto!important;overflow:visible}
.dc-evf{animation:dcEvF 1.5s ease-in both}@keyframes dcEvF{0%{filter:none}40%{filter:brightness(0) drop-shadow(0 0 10px #fff)}70%{transform:translate(-50%,-50%) scale(1.1);filter:brightness(0) invert(1) drop-shadow(0 0 30px #fff)}100%{transform:translate(-50%,-50%) scale(1.3);opacity:0;filter:brightness(0) invert(1)}}
.dc-evt{animation:dcEvT .9s cubic-bezier(.2,1.4,.4,1) 1.5s both;filter:drop-shadow(0 0 24px #FFE36E)}@keyframes dcEvT{0%{transform:translate(-50%,-50%) scale(.3);opacity:0;filter:brightness(6)}100%{transform:translate(-50%,-50%)}}
.dc-evo .dc-fflash{animation-delay:1.45s}.dc-evo .dc-btxt{bottom:20%;animation-delay:1.9s}
.dc-evo [data-ok]{position:absolute;bottom:calc(30px + env(safe-area-inset-bottom));animation:gmIn .4s 2.3s both}
/* ===== ท่าเปิดตัวเฉพาะแบบ ===== */
.dc-z.sum:not(.ent-warp) .dc-sumcard{display:none}
.dc-z.sum.ent-rail .dc-fart{animation:dcEntRail 1.05s cubic-bezier(.2,.7,.3,1) both}
@keyframes dcEntRail{0%{transform:translateX(calc(var(--dir) * 190px)) skewX(calc(var(--dir) * -14deg));opacity:0;filter:blur(3px)}15%{opacity:1}70%{transform:translateX(calc(var(--dir) * -6px)) skewX(calc(var(--dir) * 8deg));filter:none}85%{transform:translateX(calc(var(--dir) * 3px)) skewX(calc(var(--dir) * -3deg))}100%{transform:none}}
.dc-z.sum.ent-rail .dc-whl{animation:dcSpin .18s linear 4}
.dc-z.sum.ent-ground .dc-fart{animation:dcEntGround .95s cubic-bezier(.3,1.4,.5,1) .15s both}
@keyframes dcEntGround{0%{transform:translateY(34px) scale(.7,0);opacity:0;filter:brightness(.3)}45%{transform:translateY(-16px) scale(1.12,1.2);opacity:1;filter:brightness(1.4)}70%{transform:translateY(2px) scale(1.05,.92)}100%{transform:none;filter:none}}
.dc-z.sum.ent-warp .dc-fart{animation:dcEntWarp 1s ease-out .35s both}
@keyframes dcEntWarp{0%{clip-path:inset(0 0 100% 0);filter:brightness(6) drop-shadow(0 0 12px #fff);transform:scale(1.05)}60%{clip-path:inset(0 0 0 0);filter:brightness(2)}100%{clip-path:inset(0 0 0 0);filter:none;transform:none}}
.dc-z.sum.ent-leap .dc-fart{animation:dcEntLeap .95s cubic-bezier(.3,.6,.4,1) both}
@keyframes dcEntLeap{0%{transform:translate(calc(var(--dir) * 150px),-90px) rotate(calc(var(--dir) * 360deg)) scale(.5);opacity:0}25%{opacity:1}70%{transform:translate(0,4px) rotate(0) scale(1.15,.82)}85%{transform:translateY(-8px) scale(.95,1.06)}100%{transform:none}}
.dc-z.sum.ent-sky .dc-fart{animation:dcEntSky 1s cubic-bezier(.5,0,.6,1) both}
@keyframes dcEntSky{0%{transform:translateY(-260px) scale(1.5);opacity:0}25%{opacity:1}75%{transform:translateY(4px) scale(1.1,.86)}88%{transform:translateY(-6px) scale(.96,1.05)}100%{transform:none}}
.dc-rail{position:fixed;z-index:9580;width:min(100vw,460px);height:10px;transform:translate(-50%,-50%);pointer-events:none;background:linear-gradient(#C9C2D8 0 3px,transparent 3px 7px,#C9C2D8 7px),repeating-linear-gradient(90deg,#8C6A3E 0 5px,transparent 5px 14px);animation:dcRailA 1.5s ease both}
@keyframes dcRailA{0%{clip-path:inset(0 50% 0 50%)}20%{clip-path:inset(0 0 0 0)}80%{opacity:1}100%{opacity:0}}
.dc-crack{position:fixed;z-index:9585;width:90px;height:16px;transform:translate(-50%,-50%);pointer-events:none;background:radial-gradient(closest-side,#000,#4E2C94 60%,transparent);clip-path:polygon(0 50%,12% 30%,22% 60%,35% 20%,48% 70%,60% 25%,72% 65%,85% 30%,100% 50%,85% 70%,72% 90%,60% 55%,48% 95%,35% 55%,22% 85%,12% 65%);animation:dcCrackA 1.3s ease both}
@keyframes dcCrackA{0%{transform:translate(-50%,-50%) scaleX(.1)}20%{transform:translate(-50%,-50%) scaleX(1)}80%{opacity:1}100%{opacity:0}}
.dc-rock{position:fixed;z-index:9590;width:7px;height:6px;background:#7A6A5A;border-radius:2px;pointer-events:none}
.dc-warpc{position:fixed;z-index:9580;width:96px;height:28px;transform:translate(-50%,-50%);pointer-events:none}
.dc-warpc i{position:absolute;inset:0;border-radius:50%;border:2px solid #9ED8FF;box-shadow:0 0 14px #9ED8FF,inset 0 0 10px #9ED8FF;animation:dcWarp 1.4s ease both}
.dc-warpc b{position:absolute;left:20%;right:20%;bottom:50%;height:150px;background:linear-gradient(0deg,#CDEBFFcc,transparent);animation:dcWarpB 1.2s ease .2s both}
@keyframes dcWarp{0%{transform:scale(0) rotate(0)}30%{transform:scale(1.1) rotate(90deg)}80%{opacity:1}100%{transform:scale(1) rotate(180deg);opacity:0}}
@keyframes dcWarpB{0%{transform:scaleY(0);opacity:0}30%{transform:scaleY(1);opacity:1}100%{opacity:0}}
.dc-skysh{position:fixed;z-index:9580;width:70px;height:14px;border-radius:50%;background:#000;transform:translate(-50%,-50%);pointer-events:none;animation:dcSkySh 1.2s ease-in both}
@keyframes dcSkySh{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}70%{transform:translate(-50%,-50%) scale(1);opacity:.45}100%{opacity:0}}
/* แขนน้องรถไฟ */
.dc-armw{animation:dcArmW 2.2s ease-in-out infinite}@keyframes dcArmW{0%,60%,100%{transform:none}70%{transform:rotate(-24deg)}80%{transform:rotate(-6deg)}90%{transform:rotate(-22deg)}}
.dc-armpunch{animation:dcArmP .5s ease-in-out infinite alternate}@keyframes dcArmP{to{transform:translate(3px,-2px)}}
.dc-armup{animation:dcArmU .45s ease-in-out infinite alternate}.dc-armup.r{animation-delay:-.22s}@keyframes dcArmU{to{transform:translateY(-3px) rotate(-6deg)}}
.dc-roar{position:fixed;z-index:9615;width:40px;height:40px;margin:-20px;border-radius:50%;border:5px solid #FFD23F;box-shadow:0 0 14px #FFD23F;pointer-events:none;animation:dcRoar .65s ease-out forwards}
@keyframes dcRoar{to{transform:translate(var(--dx),var(--dy)) scale(3);opacity:0}}
.dc-tailf{animation:dcTailF 1.2s ease-in-out infinite}@keyframes dcTailF{50%{transform:rotate(8deg)}}
/* กลางสนาม */
.dc-mid{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:8px;min-height:36px;padding:2px 4px}
.dc-mid p{margin:0;flex:1;min-width:0;font-size:11.5px;font-weight:700;color:#fff;text-align:center;line-height:1.35;padding:5px 10px;border-radius:12px;background:#140A30d9;box-shadow:0 0 0 1px #8C7BD066}.dc-mid p:empty{display:none}
.dc-btn{border:none;border-radius:999px;padding:9px 16px;background:#fff;color:#3B2340;font:800 13.5px inherit;cursor:pointer;box-shadow:0 3px 0 #0003}
.dc-btn.main{background:linear-gradient(135deg,#FF8FB8,#E0307F);color:#fff;box-shadow:0 3px 0 #9A1F55}
.dc-btn.end{background:linear-gradient(135deg,#FFD23F,#F28C1E);color:#4A2A00;box-shadow:0 3px 0 #A85A00;flex:none}
.dc-btn.ghost{background:#ffffff22;color:#fff;box-shadow:none}
.dc-btn:disabled{opacity:.45}
/* มือ */
.dc-hand{position:relative;margin-top:6px;min-height:60px}
.dc-hc{position:absolute;bottom:4px;padding:0;border:none;background:none;cursor:pointer;transform:rotate(var(--rot));transform-origin:50% 120%;transition:transform .2s,left .25s;filter:drop-shadow(0 4px 6px #0009)}
.dc-hc.ok{transform:rotate(var(--rot)) translateY(-8px)}.dc-hc.ok .dc-svg{filter:drop-shadow(0 0 6px #FFD23F)}
.dc-hc.sel{transform:rotate(0) translateY(-22px) scale(1.08);z-index:50!important}
.dc-fly{position:fixed;z-index:9600;width:40px;pointer-events:none;animation:dcFly .45s ease-in forwards}
@keyframes dcFly{to{transform:translate(var(--dx),var(--dy)) rotate(10deg) scale(1.2);opacity:.2}}
/* แผ่นรายละเอียด */
.dc-sheet{position:fixed;inset:0;z-index:9300;display:none;align-items:flex-end;justify-content:center;background:#0006}
.dc-sheet.on{display:flex;animation:gmIn .2s both}
.dc-shc{position:relative;width:min(100vw,520px);padding:16px 14px calc(16px + env(safe-area-inset-bottom));border-radius:24px 24px 0 0;background:#fff;color:#3B2340;animation:dcUp .3s cubic-bezier(.3,1.3,.5,1)}
@keyframes dcUp{from{transform:translateY(60%)}}
.dc-shx{position:absolute;top:10px;right:12px;border:none;background:#F3E8EF;color:#7A1F48;border-radius:999px;padding:4px 12px;font:700 12px inherit;cursor:pointer}
.dc-shrow{display:flex;gap:12px;align-items:flex-start}
.dc-big{width:132px;flex:none;filter:drop-shadow(0 8px 12px #0004)}
.dc-shtx{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;padding-top:18px}.dc-shtx.c{text-align:center;align-items:center;padding-top:4px}
.dc-shtx b{font-size:17px;color:#2A1650}.dc-shtx small{font-size:12.5px;line-height:1.5;color:#5A4A60}.dc-shtx em{font-style:normal;font-size:12.5px;font-weight:800;color:#D63A44}
.dc-shb{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px;justify-content:center}
.dc-gyl{display:flex;flex-wrap:wrap;gap:6px;max-height:50vh;overflow:auto;margin-top:8px;justify-content:center}.dc-gyl span{width:70px}
/* ป้ายกลางจอ */
.dc-ban{position:fixed;left:0;right:0;top:42%;z-index:9500;display:flex;justify-content:center;pointer-events:none;animation:dcBan .9s both}
.dc-ban b{padding:10px 34px;font:900 30px var(--head,inherit);color:#fff;background:linear-gradient(90deg,transparent,#E0307Fee 15%,#8A5CD8ee 85%,transparent);text-shadow:0 2px 0 #0005;white-space:nowrap}
.dc-ban.op b{background:linear-gradient(90deg,transparent,#3B2A6Eee 15%,#1E1046ee 85%,transparent)}
.dc-ban.duel b{font-size:56px;padding:12px 60px;background:radial-gradient(closest-side,#FFD23Fcc,#E0307F99 60%,transparent);color:#fff;-webkit-text-stroke:2px #7A1F48}
.dc-ban.bye{opacity:0;transition:opacity .3s}
@keyframes dcBan{0%{transform:scaleY(0) translateX(-30px)}30%{transform:scaleY(1)}100%{transform:none}}
.dc-float{position:fixed;z-index:9600;transform:translate(-50%,-50%);font:900 24px system-ui,sans-serif;pointer-events:none;text-shadow:0 2px 0 #0008,0 0 10px #000a;animation:dcFloat 1.2s ease-out forwards}
.dc-float.dmg{color:#FF5A5F}.dc-float.heal{color:#7CF2A8}.dc-float.buf{color:#FFD23F}.dc-float.blk{color:#9ED8FF;font-size:18px}.dc-float.sr{color:#FFD23F;font-size:20px}.dc-float.ur{color:#FF8FB8;font-size:22px}
@keyframes dcFloat{0%{transform:translate(-50%,-30%) scale(.5);opacity:0}20%{transform:translate(-50%,-60%) scale(1.25);opacity:1}100%{transform:translate(-50%,-160%);opacity:0}}
.dc-bigc{position:fixed;inset:0;z-index:9500;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:radial-gradient(circle,#3FBF9A55,#0009 70%);pointer-events:none;animation:gmIn .2s both;transition:opacity .28s}
.dc-bigc.k-trap{background:radial-gradient(circle,#D9589A66,#0009 70%)}
.dc-bigc.bye{opacity:0}
.dc-bigcc{width:min(46vw,190px);animation:dcFlipIn .55s cubic-bezier(.3,1.4,.5,1) both;filter:drop-shadow(0 0 24px #fff8)}
@keyframes dcFlipIn{0%{transform:perspective(600px) rotateY(180deg) scale(.4)}100%{transform:none}}
.dc-bigc b{font:900 34px var(--head,inherit);color:#fff;text-shadow:0 3px 0 #0006;animation:gmPop .4s .2s both}.dc-bigc.k-trap b{color:#FF8FC8}.dc-bigc small{color:#fff;font-weight:700;text-shadow:0 1px 3px #000}
/* ฉากอัญเชิญบอส */
.dc-boss{position:fixed;inset:0;z-index:9550;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#000d;overflow:hidden;pointer-events:none;transition:opacity .3s}
.dc-boss.bye{opacity:0}
.dc-bray{position:absolute;left:50%;top:45%;width:200vmax;height:200vmax;margin:-100vmax 0 0 -100vmax;background:repeating-conic-gradient(var(--bc,#FFD23F) 0 6deg,transparent 6deg 18deg);opacity:.35;animation:dcRay 2s linear both}
.dc-boss.el-fire{--bc:#FF6B3D}.dc-boss.el-dark{--bc:#8A5CD8}.dc-boss.el-light{--bc:#FFE36E}.dc-boss.el-water{--bc:#3FA9F5}.dc-boss.el-wind{--bc:#4FC487}
@keyframes dcRay{0%{transform:scale(.2) rotate(0);opacity:0}30%{opacity:.4}100%{transform:scale(1) rotate(60deg)}}
.dc-bring{position:absolute;left:50%;top:45%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;border:4px solid var(--bc,#FFD23F);animation:dcRing 1.2s ease-out both}
@keyframes dcRing{0%{transform:scale(.2);opacity:1}100%{transform:scale(9);opacity:0}}
.dc-bossc{position:relative;width:min(56vw,230px);animation:dcBossIn 1s cubic-bezier(.2,1.4,.4,1) .2s both;filter:drop-shadow(0 0 30px var(--bc,#FFD23F))}
@keyframes dcBossIn{0%{transform:scale(3) rotate(-20deg);opacity:0;filter:brightness(5)}60%{opacity:1}100%{transform:none}}
.dc-boss b{position:relative;font:900 26px var(--head,inherit);color:#fff;text-shadow:0 0 12px var(--bc,#FFD23F),0 3px 0 #000;animation:gmPop .5s .9s both;text-align:center;padding:0 12px}
.dc-boss small{position:relative;color:#fff;font-weight:800;animation:gmIn .4s 1.1s both}
/* จบเกม และป๊อปอัป */
.dc-end .gm-endc,.dc-pop .gm-endc{text-align:center;max-width:380px;color:#3B2340}
.dc-endt{display:block;font:900 28px var(--head,inherit);color:#E0307F;margin-bottom:4px}.dc-endc.lose .dc-endt{color:#6A5A70}
.dc-say{display:flex;align-items:center;gap:10px;margin:10px 0;text-align:left}.dc-say span{width:56px;flex:none}.dc-say p{flex:1;margin:0;padding:10px 12px;border-radius:14px;background:#F6F0FF;font-size:13.5px;font-weight:700;color:#2A1650;position:relative}
.dc-endre{display:flex;flex-direction:column;align-items:center;gap:4px;margin:6px 0}.dc-endre span{width:110px;animation:dcFlipIn .7s both}.dc-endre small{font-weight:800;color:#C94C84}
.dc-coin,.dc-coinl{display:flex;align-items:center;justify-content:center;gap:5px;font-weight:800;color:#8A5A00}.dc-coinl{justify-content:flex-start;margin:0 0 6px}
.dc-fin{font-weight:800;color:#E0307F}
.dc-note{font-size:12px;color:#8A7590;line-height:1.5;margin:6px 0}
.dc-pt{display:block;font:900 19px var(--head,inherit);color:#2A1650;margin-bottom:6px}.dc-pst{display:block;font-weight:800;color:#C94C84}
.dc-h4{margin:10px 0 4px;font-size:13px;color:#7A1F48;text-align:left}
.dc-introc{display:block;width:150px;margin:6px auto;filter:drop-shadow(0 10px 14px #0004);animation:dcFlipIn .6s both}
.dc-map{position:relative;display:flex;flex-direction:column;gap:8px;margin:8px 0;padding-left:16px;max-height:62vh;overflow:auto}
.dc-map::before{content:'';position:absolute;left:24px;top:10px;bottom:10px;width:5px;border-radius:3px;background:linear-gradient(#E0307F,#8A5CD8)}
.dc-node{position:relative;display:flex;align-items:center;gap:10px;padding:8px 10px 8px 26px;border:none;border-radius:16px;background:#FFF4F8;cursor:pointer;text-align:left;font:inherit}
.dc-node>i{position:absolute;left:2px;top:50%;width:14px;height:14px;margin-top:-7px;border-radius:50%;background:#fff;border:3px solid #E0307F}
.dc-node.done>i{background:#E0307F}.dc-node.now{box-shadow:0 0 0 2px #E0307F;animation:dcPick 1.4s infinite}.dc-node.lock{opacity:.55;cursor:default}
.dc-nav{width:44px;flex:none}.dc-ntx{display:flex;flex-direction:column}.dc-ntx small{font-size:11px;color:#C94C84;font-weight:800}.dc-ntx b{font-size:14.5px;color:#2A1650}.dc-ntx em{font-style:normal;font-size:11.5px;color:#8A7590}
.dc-pack{width:140px;margin:6px auto;animation:dcFloatPk 2s ease-in-out infinite}.dc-packs{width:100%;display:block;filter:drop-shadow(0 12px 14px #0005)}
@keyframes dcFloatPk{50%{transform:translateY(-6px) rotate(2deg)}}
.dc-open{width:120px;margin:0 auto;animation:dcShakePk .9s ease-in-out}.dc-openp.torn .dc-open{animation:dcTear .5s forwards}
@keyframes dcShakePk{20%,60%{transform:rotate(-6deg)}40%,80%{transform:rotate(6deg)}}@keyframes dcTear{to{transform:translateY(-40px) scale(1.3);opacity:0;height:0}}
.dc-got{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin:8px 0}
.dc-gc{position:relative;width:min(29vw,100px);aspect-ratio:100/146;border:none;background:none;padding:0;cursor:pointer;perspective:700px;animation:dcDeal .5s calc(var(--i) * .12s + .9s) both}
@keyframes dcDeal{from{transform:translateY(-90px) scale(.4);opacity:0}}
.dc-gc>span{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;transition:transform .5s}
.dc-gc .fr{transform:rotateY(180deg)}.dc-gc.flip .bk{transform:rotateY(180deg)}.dc-gc.flip .fr{transform:none}
.dc-gc.r-SR.flip{filter:drop-shadow(0 0 12px #FFD23F)}.dc-gc.r-UR.flip{filter:drop-shadow(0 0 16px #FF8FB8);animation:dcUr 1s ease-in-out}
.dc-gc.r-SR:not(.flip) .bk,.dc-gc.r-UR:not(.flip) .bk{animation:dcWig 1.2s ease-in-out infinite}
@keyframes dcWig{50%{transform:rotate(3deg) scale(1.03)}}@keyframes dcUr{30%{transform:scale(1.15)}}
.dc-book{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:6px;max-height:48vh;overflow:auto;padding:2px}
.dc-book button{position:relative;border:none;background:none;padding:0;cursor:pointer}.dc-book button.no{opacity:.4}
.dc-book em{position:absolute;right:2px;bottom:2px;font-style:normal;font-size:10px;font-weight:900;color:#fff;background:#2A1650cc;border-radius:999px;padding:0 5px}
.dc-dk{display:flex;flex-wrap:wrap;gap:3px;max-height:26vh;overflow:auto;justify-content:center;padding:6px;border-radius:12px;background:#F6F0FF}
.dc-dk button{width:44px;border:none;background:none;padding:0;cursor:pointer}
.dc-wait{display:flex;flex-direction:column;align-items:center;gap:10px;padding:60px 20px;text-align:center}.dc-wait span{width:90px;animation:dcFloatPk 1.6s ease-in-out infinite}.dc-wait small{color:#C9B2F5}
.gh-fan .dc-svg{width:100%}

/* ===== ฉากสนามต่อสู้เต็มรูปแบบ ===== */
.dc-sg{position:absolute;inset:0;overflow:hidden}
.dc-sgsky{position:absolute;inset:0}
.dc-sgfar{position:absolute;left:0;right:0;bottom:44%;width:100%;height:46%;animation:dcSgPan 9s ease-in-out infinite alternate;will-change:transform}
@keyframes dcSgPan{to{transform:translateX(-3%) scale(1.04)}}
.dc-scw{animation:dcScW 2.4s linear infinite}@keyframes dcScW{to{transform:translateX(-50px)}}
.dc-scc{animation:dcScC 14s linear infinite}@keyframes dcScC{to{transform:translateX(60px)}}
.dc-scr{animation:dcSpinBg 30s linear infinite}
.dc-sgfl{position:absolute;left:-40%;right:-40%;bottom:-6%;height:52%;perspective:320px;perspective-origin:50% 0}
.dc-sgfl i{position:absolute;inset:-48px 0 0 0;transform:rotateX(62deg);transform-origin:50% 0;background:
 linear-gradient(0deg,#000a,transparent 70%),
 repeating-linear-gradient(90deg,transparent 0 46px,color-mix(in srgb,var(--g1) 70%,transparent) 46px 48px),
 repeating-linear-gradient(0deg,transparent 0 46px,color-mix(in srgb,var(--g1) 55%,transparent) 46px 48px),
 radial-gradient(60% 80% at 50% 20%,color-mix(in srgb,var(--g1) 45%,#0A0518),#0A0518);
 animation:dcFlR 1.6s linear infinite;will-change:transform}
@keyframes dcFlR{from{transform:rotateX(62deg) translateY(-48px)}to{transform:rotateX(62deg) translateY(0)}}
.dc-sgfog{position:absolute;left:0;right:0;bottom:40%;height:16%;background:linear-gradient(0deg,transparent,color-mix(in srgb,var(--g1) 50%,transparent),transparent);filter:blur(6px);opacity:.7}
.dc-sgvig{position:absolute;inset:0;background:radial-gradient(90% 75% at 50% 52%,transparent 55%,#000c);pointer-events:none}
.dc-sgult{position:absolute;inset:0;background:repeating-conic-gradient(from 0deg at 50% 50%,color-mix(in srgb,var(--g1) 30%,transparent) 0 6deg,transparent 6deg 18deg);animation:dcSpinBg 5s linear infinite;opacity:.6;will-change:transform}
.dc-sgpt{position:absolute;inset:0;pointer-events:none}
.dc-sgpt i{position:absolute;width:7px;height:7px;border-radius:50%;transform:scale(var(--s));animation:dcPtUp 3.2s linear var(--d) infinite;opacity:0;will-change:transform,opacity}
.pt-ember i{background:#FFD23F;box-shadow:0 0 8px #FF6B3D,0 0 2px #fff}
.pt-bubble i{background:transparent;border:1.5px solid #CDEBFFcc;width:10px;height:10px}
.pt-leaf i{background:#8FE0B0;border-radius:0 80% 0 80%;width:9px;height:6px;animation-name:dcPtLeaf;animation-duration:2.6s}
.pt-spark i{background:#fff;box-shadow:0 0 10px #FFE36E;border-radius:1px;transform:rotate(45deg) scale(var(--s))}
.pt-mote i{background:#C9A2FF;box-shadow:0 0 10px #8A5CD8}
@keyframes dcPtUp{0%{opacity:0;translate:0 30px}20%{opacity:1}100%{opacity:0;translate:12px -140px}}
@keyframes dcPtLeaf{0%{opacity:0;translate:-40px 0;rotate:0deg}20%{opacity:1}100%{opacity:0;translate:160px 60px;rotate:540deg}}
.dc-lbx{position:absolute;left:0;right:0;height:7vh;background:#000;z-index:6;animation:dcLbx .35s cubic-bezier(.2,1,.3,1) both}
.dc-lbx.t{top:0}.dc-lbx.b{bottom:0;--y:100%}@keyframes dcLbx{from{transform:translateY(var(--y,-100%))}}
.dc-hud{position:absolute;top:calc(7vh + 6px);left:8px;right:8px;z-index:7;display:flex;align-items:center;gap:6px;animation:dcHudIn .45s cubic-bezier(.2,1.3,.4,1) .15s both}
@keyframes dcHudIn{from{transform:translateY(-60px);opacity:0}}
.dc-hb{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.dc-hb b{font:900 13px system-ui,sans-serif;color:#fff;text-shadow:0 1px 3px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dc-hb small{font:800 11px system-ui,sans-serif;color:#FFE9A8;text-shadow:0 1px 2px #000}
.dc-hb.t{align-items:flex-end;text-align:right}
.dc-hbar{position:relative;display:block;width:100%;height:12px;border-radius:3px;background:#0009;border:2px solid #fff;box-shadow:0 2px 0 #0006;overflow:hidden;transform:skewX(-18deg)}
.dc-hb.t .dc-hbar{transform:skewX(18deg)}
.dc-hbar i{position:absolute;top:0;bottom:0;left:0;background:linear-gradient(180deg,#FFF3A0,#FFC93C 45%,#E2861E);transition:width .5s cubic-bezier(.3,1,.4,1) .15s}
.dc-hb.t .dc-hbar i{left:auto;right:0;background:linear-gradient(180deg,#B8F0FF,#3FA9F5 45%,#1F6FB0)}
.dc-hbar::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#fff6,transparent 50%)}
.dc-hbar.hit{animation:dcHbHit .4s}@keyframes dcHbHit{30%{background:#E5484D;border-color:#FFE36E}}
.dc-hvs{flex:none;font:900 26px var(--head,inherit);color:#FFE36E;-webkit-text-stroke:1.5px #A8160A;paint-order:stroke fill;text-shadow:0 0 14px #FF6B3D,0 3px 0 #000;animation:dcVsP .6s cubic-bezier(.3,1.8,.5,1) .3s both}
@keyframes dcVsP{from{transform:scale(3) rotate(-20deg);opacity:0}}
.dc-btA{left:3%;bottom:calc(7vh + 4%);width:min(50vw,260px);animation:none}
.dc-btT{right:4%;top:calc(7vh + 13%);width:min(46vw,240px);animation:dcBtT .5s ease-out both}
@keyframes dcBtT{from{opacity:0;transform:scale(.8)}}
.dc-plat{position:absolute;left:50%;bottom:-8%;width:118%;aspect-ratio:1;transform:translateX(-50%) perspective(260px) rotateX(70deg);color:var(--pc);z-index:0;pointer-events:none;filter:drop-shadow(0 0 8px var(--pc))}
.dc-btT .dc-plat{bottom:-14%}
.dc-plat svg{position:absolute;inset:0;width:100%;height:100%;animation:dcSpinBg 7s linear infinite}
.dc-platc{position:absolute;left:50%;top:50%;width:34%;transform:translate(-50%,-50%);opacity:.95;filter:brightness(1.15) drop-shadow(0 0 6px var(--pc))}
.dc-platc .dc-card,.dc-platc svg{width:100%!important;height:auto!important}
.dc-platb{position:absolute;left:24%;right:24%;top:50%;height:300%;transform-origin:50% 0;transform:rotateX(-90deg);background:linear-gradient(0deg,transparent,color-mix(in srgb,var(--pc) 55%,transparent));filter:blur(4px);animation:dcPlB .9s ease-out both}
@keyframes dcPlB{0%{opacity:0;transform:rotateX(-90deg) scaleY(.2)}40%{opacity:1}100%{opacity:.35}}
.dc-plat.duel{width:90%}
.dc-btf.rise{animation:dcRise .6s cubic-bezier(.2,1.4,.4,1) .12s both}
@keyframes dcRise{0%{transform:translateY(45%) scale(.15,.05);opacity:0;filter:brightness(5) drop-shadow(0 0 20px #fff)}55%{opacity:1;transform:translateY(-8%) scale(1.08,1.12);filter:brightness(2.2)}100%{transform:none;filter:drop-shadow(0 10px 14px #000a)}}
.dc-btsk{top:44%;z-index:8}
.dc-btskip{z-index:8;bottom:calc(7vh - 18px)}
.dc-shock{position:fixed;z-index:9640;width:30px;height:30px;margin:-15px;border-radius:50%;border:6px solid var(--sc);box-shadow:0 0 20px var(--sc),inset 0 0 20px var(--sc);pointer-events:none;animation:dcShock .6s ease-out forwards}
.dc-shock.big{border-width:10px;animation-duration:.75s}
@keyframes dcShock{to{transform:scale(9);opacity:0;border-width:1px}}
.dc-crack{position:fixed;inset:0;z-index:9645;pointer-events:none;animation:dcCrk 1.1s ease-in forwards}
@keyframes dcCrk{0%{opacity:0}8%{opacity:1}75%{opacity:1}100%{opacity:0}}

/* ===== ปลดปล่อยวิญญาณ ===== */
.dc-spdark{position:fixed;inset:0;z-index:9565;pointer-events:none;background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--sc) 22%,#000a),#000e 75%);animation:gmIn .25s both;transition:opacity .35s}.dc-spdark.bye{opacity:0}
.dc-spirit{position:fixed;left:0;top:0;z-index:9620;pointer-events:none;opacity:0;filter:drop-shadow(0 0 14px var(--sc));will-change:transform}
.dc-spirit svg{display:block;width:100%;height:auto;overflow:visible}
.dc-spghost{opacity:.3!important;filter:none;animation:dcSpG .3s linear forwards}@keyframes dcSpG{to{opacity:0!important}}
.dc-spseg{animation:dcSpSeg .9s ease-in-out calc(var(--i) * -.08s) infinite alternate}@keyframes dcSpSeg{from{transform:translateY(-5px)}to{transform:translateY(5px)}}
.dc-sphead{transform-origin:240px 56px;animation:dcSpHd .9s ease-in-out infinite alternate}@keyframes dcSpHd{to{transform:rotate(-5deg) translateY(-3px)}}
.dc-spjaw{transform-origin:236px 62px;transition:transform .15s}.roar .dc-spjaw{transform:rotate(14deg)}
.k-lion .dc-spjaw{transform-origin:100px 124px}.k-lion.roar .dc-spjaw{transform:scaleY(1.5)}
.dc-spwh{animation:dcSpWh .5s ease-in-out infinite alternate}@keyframes dcSpWh{to{transform:translateY(4px)}}
.dc-spwing{animation:dcSpWg .32s ease-in-out infinite alternate}.dc-spwing.l{transform-origin:150px 64px}.dc-spwing.r{transform-origin:150px 64px;animation-direction:alternate-reverse}
@keyframes dcSpWg{from{transform:scaleY(1)}to{transform:scaleY(.55)}}
.dc-sptail{transform-origin:150px 90px;animation:dcSpTl .4s ease-in-out infinite alternate}@keyframes dcSpTl{to{transform:skewX(10deg)}}
.dc-spmane{transform-origin:100px 100px;animation:dcSpinBg 4s linear infinite}.roar .dc-spmane{animation-duration:.8s}
.dc-splab{position:fixed;left:0;right:0;top:24%;z-index:9625;text-align:center;pointer-events:none;animation:dcSpL .5s cubic-bezier(.3,1.6,.5,1) .25s both;transition:opacity .25s}.dc-splab.bye{opacity:0}
.dc-splab small{display:block;font:900 14px system-ui,sans-serif;color:#fff;letter-spacing:2px;text-shadow:0 0 8px var(--sc),0 2px 0 #000}
.dc-splab b{display:block;font:900 38px var(--head,inherit);color:#fff;-webkit-text-stroke:2px var(--sc);paint-order:stroke fill;text-shadow:0 0 20px var(--sc),0 4px 0 #000a}
@keyframes dcSpL{from{transform:scale(2.6);opacity:0;letter-spacing:20px}}
.dc-spexp{position:fixed;z-index:9630;width:0;height:0;pointer-events:none}
.dc-spexp::before{content:'';position:absolute;left:-110px;top:-110px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,#fff,var(--sa) 30%,var(--sc) 55%,transparent 70%);animation:dcSpX .8s ease-out forwards}
.dc-spexp i{position:absolute;left:0;top:-6px;width:150px;height:12px;border-radius:6px;background:linear-gradient(90deg,#fff,var(--sc),transparent);transform-origin:0 50%;transform:rotate(var(--a)) scaleX(0);animation:dcSpR .55s ease-out forwards}
@keyframes dcSpX{0%{transform:scale(.2);opacity:1}60%{opacity:1}100%{transform:scale(2.4);opacity:0}}
@keyframes dcSpR{50%{transform:rotate(var(--a)) scaleX(1.4);opacity:1}100%{transform:rotate(var(--a)) translateX(80px) scaleX(.2);opacity:0}}

/* ===== ท่าไม้ตายเทพ ===== */
.dc-sprays{animation:dcSpinBg 6s linear infinite}.dc-sphalo{animation:dcPls 1s ease-in-out infinite}
.roar .dc-spspear{animation:dcSpSp .5s ease-out both}@keyframes dcSpSp{from{transform:translateY(20px)}to{transform:translateY(-6px)}}
.dc-gspear{position:fixed;left:0;top:0;z-index:9628;width:180px;height:18px;margin:-9px 0 0 -160px;pointer-events:none;border-radius:0 50% 50% 0;background:linear-gradient(90deg,transparent,var(--sc) 40%,#fff);box-shadow:0 0 24px var(--sc),0 0 60px #fff;clip-path:polygon(0 35%,82% 35%,82% 0,100% 50%,82% 100%,82% 65%,0 65%)}
.dc-gpil{position:fixed;z-index:9632;width:46px;height:0;margin-left:-23px;pointer-events:none;transform:translateY(-100%);background:linear-gradient(90deg,transparent,var(--sc),#fff,var(--sc),transparent);box-shadow:0 0 30px var(--sc);animation:dcGpil .6s cubic-bezier(.2,1,.4,1) forwards}
@keyframes dcGpil{0%{height:0}25%{height:120vh;opacity:1}100%{height:120vh;opacity:0;width:6px;margin-left:-3px}}
.dc-godc{position:fixed;inset:0;z-index:9700;overflow:hidden;cursor:pointer;animation:gmIn .15s both;transition:opacity .25s}.dc-godc.bye{opacity:0}
.dc-godbg{position:absolute;inset:0;background:radial-gradient(circle at 60% 45%,var(--sl),var(--sc) 35%,var(--sd) 70%,#05020D)}
.dc-godbg::after{content:'';position:absolute;inset:-50%;background:repeating-conic-gradient(from 0deg,#fff3 0 5deg,transparent 5deg 15deg);animation:dcSpinBg 4s linear infinite}
.dc-godsl{position:absolute;inset:0;background:repeating-linear-gradient(100deg,transparent 0 30px,#fff6 30px 32px,transparent 32px 80px);animation:dcGodSl .3s linear infinite;mix-blend-mode:overlay}
@keyframes dcGodSl{to{background-position:-160px 0}}
.dc-godf{position:absolute;left:50%;top:42%;width:min(115vw,560px);transform:translate(-50%,-50%);filter:drop-shadow(0 0 30px #fff) drop-shadow(0 0 60px var(--sc));animation:dcGodF 1.5s cubic-bezier(.2,1,.3,1) both}
.dc-godf svg{width:100%!important;height:auto!important;overflow:visible}
@keyframes dcGodF{0%{transform:translate(30%,-50%) scale(2.2);opacity:0;filter:brightness(4)}18%{transform:translate(-50%,-50%) scale(1.05);opacity:1}100%{transform:translate(-56%,-50%) scale(1.15)}}
.dc-godt{position:absolute;left:0;right:0;bottom:12%;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px;animation:dcGodT .5s cubic-bezier(.3,1.6,.5,1) .3s both}
@keyframes dcGodT{from{transform:scale(2.5);opacity:0}}
.dc-godt small{color:#FFE36E;font-size:18px;letter-spacing:2px;text-shadow:0 0 10px #FFD23F,0 2px 0 #000}
.dc-godt em{font-style:normal;font:900 15px system-ui,sans-serif;letter-spacing:4px;color:#fff;background:#000a;padding:3px 14px;border-radius:999px}
.dc-godt b{font:900 40px var(--head,inherit);line-height:1.15;padding:0 10px;background:linear-gradient(180deg,#fff,#FFF3B0 40%,#FFC93C 60%,#F28C1E);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #5A2A00) drop-shadow(0 0 14px var(--sc))}
.dc-godt span{font:800 14px system-ui,sans-serif;color:#fff;text-shadow:0 1px 4px #000}

/* ===== อัปดาว นักดวล หอคอย แลกการ์ด ===== */
.dc-fstar{font-style:normal;color:#FFD23F;font-size:8px;letter-spacing:-1px;margin-right:2px;text-shadow:0 0 3px #000}
.dc-bst{color:#FFD23F;font-size:9px;letter-spacing:-1px}
.dc-btn.star{background:linear-gradient(135deg,#FFF3A0,#FFC93C);color:#5A3A00;box-shadow:0 3px 0 #A87A00}
.dc-starup,.dc-trcine{position:fixed;inset:0;z-index:9720;display:flex;align-items:center;justify-content:center;background:#05020D;overflow:hidden;animation:gmIn .2s both;transition:opacity .3s}.dc-trcine.bye{opacity:0}
.dc-starup .dc-btxt,.dc-trcine .dc-btxt{left:6%;right:6%;bottom:16%;padding:10px;border-radius:18px;background:#000b;animation-delay:1.2s}
.dc-sucard{position:absolute;left:50%;top:36%;width:min(46vw,200px);transform:translate(-50%,-50%);animation:dcSuC 1.2s cubic-bezier(.2,1.3,.4,1) both;filter:drop-shadow(0 0 24px #FFE36E)}
@keyframes dcSuC{0%{transform:translate(-50%,-50%) rotateY(720deg) scale(.3);opacity:0}100%{transform:translate(-50%,-50%)}}
.dc-sustars{position:absolute;left:0;right:0;top:calc(36% + min(36vw,160px));display:flex;justify-content:center;gap:6px}
.dc-sustars i{font-style:normal;font-size:34px;color:#ffffff30;text-shadow:0 2px 0 #000}.dc-sustars i.on{color:#FFD23F;text-shadow:0 0 14px #FFD23F,0 2px 0 #7A4A00}
.dc-sustars i.new{animation:dcSuS .7s cubic-bezier(.3,1.8,.5,1) 1s both}@keyframes dcSuS{from{transform:scale(4) rotate(180deg);opacity:0}}
.dc-starup [data-ok]{position:absolute;bottom:7%;left:50%;transform:translateX(-50%);animation:gmIn .3s 1.6s both}
.dc-duel{position:fixed;left:0;right:0;bottom:16%;height:190px;z-index:9555;pointer-events:auto;cursor:pointer;animation:dcDuelIn .3s cubic-bezier(.2,1.3,.4,1) both;transition:opacity .2s}.dc-duel.bye{opacity:0}
.dc-duel.op{bottom:auto;top:14%}
@keyframes dcDuelIn{from{transform:translateX(-100%)}}.dc-duel.op{animation-name:dcDuelIn2}@keyframes dcDuelIn2{from{transform:translateX(100%)}}
.dc-duelsl{position:absolute;inset:20px 0;background:linear-gradient(90deg,var(--sc),color-mix(in srgb,var(--sc) 40%,#120A2A) 60%,transparent);transform:skewY(-4deg);box-shadow:0 0 30px var(--sc)}
.dc-duel.op .dc-duelsl{background:linear-gradient(270deg,var(--sc),color-mix(in srgb,var(--sc) 40%,#120A2A) 60%,transparent)}
.dc-duelsl::after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 30px,#fff3 30px 33px);animation:dcCutL .3s linear infinite}
.dc-duelf{position:absolute;left:4%;bottom:0;width:150px;filter:drop-shadow(0 6px 10px #000a)}.dc-duelf svg{width:100%!important;height:auto!important;overflow:visible}
.dc-duel.op .dc-duelf{left:auto;right:4%;transform:scaleX(-1)}
.dc-duelhand{position:absolute!important;right:-46px;top:46%;width:70px!important;animation:dcHand .35s cubic-bezier(.3,1.8,.5,1) .15s both}@keyframes dcHand{from{transform:translateX(-30px) scale(.5);opacity:0}}
.dc-duelb{position:absolute;left:calc(4% + 200px);right:4%;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:2px;animation:dcVsP .4s cubic-bezier(.3,1.8,.5,1) .1s both}
.dc-duel.op .dc-duelb{left:4%;right:calc(4% + 200px);text-align:right}
.dc-duelb small{font:800 12px system-ui,sans-serif;color:#fff;opacity:.85}
.dc-duelb b{font:900 22px var(--head,inherit);line-height:1.2;color:#fff;-webkit-text-stroke:1px #2A1040;paint-order:stroke fill;text-shadow:0 3px 0 #000a}
.dc-spirit.mini{filter:drop-shadow(0 0 10px var(--sc))}
.dc-spexp.mini::before{transform:scale(.6)}.dc-spexp.mini i{width:90px}
.dc-tower{display:flex;flex-direction:column;gap:6px;max-height:56vh;overflow:auto;margin:8px 0;padding:4px 10px;border-left:4px solid #E3D6FF}
.dc-tfl{display:flex;align-items:center;gap:8px;padding:8px 12px;border:none;border-radius:14px;background:#F6F0FF;font:inherit;cursor:pointer;text-align:left}
.dc-tfl b{min-width:58px;color:#4E2C94}.dc-tfl em{font-style:normal;font-size:12px;color:#7E6A9A;flex:1}.dc-tfl small{color:#E2A400;font-size:10px}
.dc-tfl.boss{background:linear-gradient(135deg,#2A1650,#5A1F6A);color:#fff}.dc-tfl.boss b{color:#FFE36E}.dc-tfl.boss em{color:#FFD6EA}
.dc-tbs{width:44px;flex:none}.dc-tbs svg{width:100%!important;height:auto!important}
.dc-tfl.now{box-shadow:0 0 0 3px #FF8FB8,0 0 16px #FF8FB8}.dc-tfl.done{opacity:.7}.dc-tfl.lock{opacity:.45;cursor:default}
.dc-trade{display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px 12px;text-align:center}
.dc-trt{font:900 20px var(--head,inherit);color:#fff}
.dc-trrow{display:flex;align-items:center;gap:8px;width:100%;justify-content:center}
.dc-trs{flex:1;max-width:170px;display:flex;flex-direction:column;align-items:center;gap:6px}.dc-trs small{color:#C9B2F5;font-size:12px}
.dc-trs button{border:none;background:none;padding:0;width:100%;cursor:pointer}.dc-trs em{font-style:normal;font-size:12px;font-weight:900;color:#7CF2A8}
.dc-trc{display:block;width:100%}.dc-trc svg{width:100%!important;height:auto!important}
.dc-tre{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;aspect-ratio:5/7;width:100%;border-radius:12px;border:2px dashed #C9B2F5;color:#C9B2F5}
.dc-tre i{font-style:normal;font-size:34px;font-weight:900}.dc-tre b{font-size:12px}
.dc-trar{font-style:normal;font-size:30px;color:#FFD23F;animation:dcPls 1.2s ease-in-out infinite}
.dc-trok{font-weight:900;color:#7CF2A8;font-size:18px}.dc-trn{color:#C9B2F5;font-size:11px}
.dc-trg,.dc-trn2{position:absolute;top:36%;width:min(38vw,170px);transform:translate(-50%,-50%)}.dc-trg{left:30%;animation:dcTrG 1.4s ease-in-out both}.dc-trn2{left:70%;animation:dcTrN 1.4s ease-in-out both}
@keyframes dcTrG{50%{transform:translate(-50%,-90%) scale(.9)}100%{left:70%;transform:translate(-50%,-50%) scale(.6);opacity:0}}
@keyframes dcTrN{50%{transform:translate(-50%,-10%) scale(.9)}100%{left:50%;transform:translate(-50%,-50%) scale(1.25);filter:drop-shadow(0 0 24px #FFE36E)}}

/* ===== ออร่าตัวละคร ===== */
.dc-orb{transform-origin:42px 34px;animation:dcOrb 3.2s linear var(--d) infinite;opacity:.85}
@keyframes dcOrb{from{transform:scaleY(.45) rotate(var(--r))}to{transform:scaleY(.45) rotate(calc(var(--r) + 360deg))}}
.dc-raur{transform-origin:42px 36px;animation:dcSpinBg 9s linear infinite}.dc-raur2{transform-origin:42px 36px;animation:dcSpinBg 14s linear infinite reverse}
.dc-rau.lr .dc-raur{animation-duration:6s}
.dc-rasp{transform-box:fill-box;transform-origin:center;animation:dcRasp 1.8s ease-in-out infinite}@keyframes dcRasp{0%,100%{transform:scale(.2);opacity:0}50%{transform:scale(1.2);opacity:1}}
.dc-tail{animation:dcTailW 1.1s ease-in-out infinite alternate}@keyframes dcTailW{to{transform:rotate(12deg)}}

.dc-flip{animation:dcFlip .5s ease-in-out infinite alternate}.dc-flip.r{animation-direction:alternate-reverse}@keyframes dcFlip{to{transform:rotate(-14deg)}}
.dc-shu{animation:dcSpinBg .8s linear infinite}
.dc-ear{animation:dcEar 2.4s ease-in-out infinite}.dc-ear.r{animation-delay:-1.2s}@keyframes dcEar{50%{transform:rotate(-8deg)}}
.dc-ftail{transform:rotate(0);animation:dcFt 1.6s ease-in-out var(--d) infinite alternate}@keyframes dcFt{to{transform:rotate(6deg)}}
.dc-dash{animation:dcDash 1.4s linear infinite}@keyframes dcDash{to{stroke-dashoffset:-10}}
.dc-bookb{animation:dcBob 2s ease-in-out infinite}@keyframes dcBob{50%{transform:translateY(-3px) rotate(-4deg)}}

.dc-pcv{position:fixed;inset:0;width:100vw;height:100vh;z-index:9636;pointer-events:none}
.dc-bt.dc-ifr{filter:invert(1) contrast(1.6) saturate(0)}.dc-bt.dc-ifr2{filter:grayscale(1) contrast(3) brightness(1.3)}
.dc-inchar>svg{filter:url(#dc3dF)}

/* ===== ตัวละครมีชีวิต: แสงเงา หายใจ กะพริบตา มองคู่ต่อสู้ ===== */
.dc-fart::before{content:'';position:absolute;left:18%;right:18%;bottom:-3%;height:12%;border-radius:50%;background:radial-gradient(closest-side,#000a,#0004 60%,transparent);z-index:-1;animation:dcAO 2.2s ease-in-out infinite}
.dc-fig.foe .dc-fart::before{animation-delay:-1.1s}
@keyframes dcAO{50%{transform:scaleX(.9);opacity:.8}}
.dc-eye{animation:dcBlink 4.6s infinite;transform-box:fill-box;transform-origin:50% 55%}
@keyframes dcBlink{0%,90%,100%{transform:scaleY(1)}93%{transform:scaleY(.08)}96%{transform:scaleY(1)}}
.dc-zc:nth-child(2) .dc-eye,.dc-btT .dc-eye{animation-delay:-1.7s}.dc-zc:nth-child(3) .dc-eye{animation-delay:-3.1s}
.dc-fig.mine .dc-eye,.dc-btA .dc-eye{translate:.7px -.7px}.dc-fig.foe .dc-eye,.dc-btT .dc-eye{translate:-.7px .6px}
@keyframes dcBreath{50%{transform:scale(.985,1.03)}}
.dc-btA .dc-btf>svg{filter:drop-shadow(-2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g1,#fff))}
.dc-btT .dc-btf>svg{filter:drop-shadow(2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g2,#fff))}

.dc-nagah{animation:dcNaga 2.2s ease-in-out var(--d) infinite alternate}@keyframes dcNaga{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
/* ท่าโดนตีเฉพาะแบบ */
.dc-fig.ouch.k-slime .dc-fart,.dc-fig.ouch.k-jelly .dc-fart{animation:dcOuchSl .6s}@keyframes dcOuchSl{0%{filter:brightness(2.5)}20%{transform:scale(1.35,.55)}45%{transform:scale(.8,1.3)}70%{transform:scale(1.1,.92)}100%{transform:none}}
.dc-fig.ouch.k-ghost .dc-fart{animation:dcOuchGh .7s}@keyframes dcOuchGh{0%{opacity:1;filter:brightness(3)}30%{opacity:0;transform:translateX(-14px) scale(.8)}60%{opacity:0;transform:translateX(12px)}100%{opacity:1;transform:none}}
.dc-fig.ouch.k-robot .dc-fart,.dc-fig.ouch.k-golem .dc-fart,.dc-fig.ouch.k-knight .dc-fart,.dc-fig.ouch.k-train .dc-fart{animation:dcOuchMt .55s steps(1,end)}
@keyframes dcOuchMt{0%{filter:brightness(3) saturate(0)}15%{transform:translate(-4px,1px) rotate(-3deg)}30%{transform:translate(4px,-1px) rotate(3deg);filter:brightness(1.6)}45%{transform:translate(-3px,0)}60%{transform:translate(2px,0);filter:none}100%{transform:none}}
.dc-fig.ouch.k-bat .dc-fart,.dc-fig.ouch.k-eagle .dc-fart,.dc-fig.ouch.k-garuda .dc-fart,.dc-fig.ouch.k-wisp .dc-fart{animation:dcOuchFl .6s}@keyframes dcOuchFl{0%{filter:brightness(3)}30%{transform:translateY(-16px) rotate(-12deg)}60%{transform:translateY(4px) rotate(6deg)}100%{transform:none}}

.dc-inchar>svg.mat-fur{filter:url(#dcFurF)}
.dc-inchar>svg.mat-met{filter:url(#dcMetF)}
.dc-inchar>svg.mat-sto{filter:url(#dcStoF)}
.dc-btA .dc-btf>svg{filter:drop-shadow(-2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g1,#fff))}.dc-btT .dc-btf>svg{filter:drop-shadow(2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g2,#fff))}
.dc-btA .dc-btf>svg{filter:drop-shadow(-2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g1,#fff))}.dc-btT .dc-btf>svg{filter:drop-shadow(2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g2,#fff))}
.dc-btA .dc-btf>svg{filter:drop-shadow(-2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g1,#fff))}.dc-btT .dc-btf>svg{filter:drop-shadow(2px -2px 0 #ffffff50) drop-shadow(0 0 8px var(--g2,#fff))}

/* ท่าประจำตัวตอนยืนในสนาม */
.dc-fig.k-slime .dc-fart,.dc-fig.k-jelly .dc-fart{animation:dcIdSl 1.4s ease-in-out infinite}@keyframes dcIdSl{0%,100%{transform:scale(1,1)}50%{transform:scale(1.08,.9)}75%{transform:scale(.95,1.06) translateY(-3px)}}
.dc-fig.k-ghost .dc-fart,.dc-fig.k-wisp .dc-fart,.dc-fig.k-mage .dc-fart{animation:dcIdFl 2.8s ease-in-out infinite}@keyframes dcIdFl{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.dc-fig.k-bat .dc-fart,.dc-fig.k-eagle .dc-fart,.dc-fig.k-garuda .dc-fart{animation:dcIdHv 1s ease-in-out infinite}@keyframes dcIdHv{0%,100%{transform:translateY(-2px)}50%{transform:translateY(-9px)}}
.dc-fig.k-penguin .dc-fart{animation:dcIdWd 1.1s ease-in-out infinite}@keyframes dcIdWd{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
.dc-fig.k-robot .dc-fart,.dc-fig.k-golem .dc-fart,.dc-fig.k-knight .dc-fart{animation:dcIdMc 2.4s steps(4,end) infinite}@keyframes dcIdMc{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
.dc-fig.k-train .dc-fart{animation:dcIdTr .35s linear infinite}@keyframes dcIdTr{0%,100%{transform:translate(0,0)}25%{transform:translate(.6px,-.6px)}75%{transform:translate(-.6px,.4px)}}
.dc-fig.k-owl .dc-fart{animation:dcIdOw 3.2s ease-in-out infinite}@keyframes dcIdOw{0%,40%,100%{transform:rotate(0)}50%,60%{transform:rotate(-9deg)}70%,80%{transform:rotate(7deg)}}
.dc-fig.k-unicorn .dc-fart{animation:dcIdPr 1.6s ease-in-out infinite}@keyframes dcIdPr{0%,60%,100%{transform:translateY(0)}75%{transform:translateY(-7px) rotate(-3deg)}}
.dc-fig.k-dragon .dc-fart,.dc-fig.k-naga .dc-fart{animation:dcIdDr 3s ease-in-out infinite}@keyframes dcIdDr{0%,100%{transform:rotate(-2deg) translateY(0)}50%{transform:rotate(2deg) translateY(-4px)}}
.dc-fig.k-hero .dc-fart{animation:dcIdHe 2.2s ease-in-out infinite}@keyframes dcIdHe{0%,100%{transform:scale(1,1)}50%{transform:scale(.98,1.03)}}
.dc-fig.def .dc-fart{animation:none}
/* ฉลองชัยและทรุดลงตอนจบเกม */
.dc-fig.cheer .dc-fart{animation:dcCheer .7s cubic-bezier(.3,1.6,.5,1) var(--cd) 3 both!important}
@keyframes dcCheer{0%{transform:none}40%{transform:translateY(-22px) rotate(-8deg) scale(1.08)}60%{transform:translateY(-22px) rotate(8deg) scale(1.08)}100%{transform:none}}
.dc-fig.cheer.k-train .dc-fart,.dc-fig.cheer.k-robot .dc-fart{animation-name:dcCheerSp!important}@keyframes dcCheerSp{0%{transform:none}50%{transform:translateY(-20px) rotateY(180deg)}100%{transform:rotateY(360deg)}}
.dc-fig.sad .dc-fart{animation:dcSad 1.2s ease-in var(--cd) forwards!important}@keyframes dcSad{to{transform:translateY(6px) scale(.92,.86) rotate(6deg);filter:saturate(.3) brightness(.7)}}

/* ฉากต่อสู้ 3 มิติ */
.dc-in3d{display:block;margin:0 auto;touch-action:none}
.dc-bt3d{position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none}
.dc-bt.d3on .dc-btf.d3h>svg,.dc-bt.d3on .dc-btf.d3h>*{opacity:0!important}
.dc-bt.d3on .dc-btA .dc-plat,.dc-bt.d3on .dc-btT .dc-plat:not(.duel){opacity:0}
.dc-bt.d3on .dc-btA,.dc-bt.d3on .dc-btT{z-index:2}

/* สนาม 3 มิติ */
.dc-pre h3{margin-top:26px!important;padding-top:14px;border-top:1px dashed #F2C6DA}.dc-pre h3:first-child{margin-top:0!important;padding-top:0;border-top:none}
.dc-pre>.gm-btn,.dc-pre .ms-prebtn,.dc-pre .dc-arsel{margin-bottom:6px}.dc-pre .ms-prebtn{display:flex;flex-wrap:wrap;gap:10px}.dc-pre .ms-prebtn .gm-btn{flex:1 1 40%}
.dc-arsel{display:flex;flex-wrap:wrap;gap:10px}.dc-arsel .gm-btn{flex:1 1 40%}
.dc-f3d{position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;border-radius:22px}
#dcStg.f3on .dc-fart>svg{opacity:0}
#dcStg.f3on .dc-fart{filter:none}
#dcStg.f3on .dc-fart::before,#dcStg.f3on .dc-pad,#dcStg.f3on .dc-aura{opacity:0}
#dcStg.f3on #dcB{position:relative;z-index:1}
#dcStg.f3on .dc-floor{opacity:0}
@media (prefers-reduced-motion: reduce){.dc-shine,.dc-eye,.dc-holo{animation:none!important}}
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
