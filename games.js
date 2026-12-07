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
function cardLabel(v){ return v === 'S' ? 'ข้าม' : v === 'T' ? 'Turnback' : v === 'D2' ? '+2' : v === 'W' ? 'เปลี่ยนสี' : v === 'W4' ? '+4' : String(v); }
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
/* ---------- ไพ่ชมพู ---------- */
const PC = {
  deck(){
    const d = []; let id = 0;
    for (let c = 0; c < 4; c++) { d.push({id:id++, c, v:0}); for (let v = 1; v <= 9; v++) for (let k = 0; k < 2; k++) d.push({id:id++, c, v});
      for (const v of ['S','T','D2']) for (let k = 0; k < 2; k++) d.push({id:id++, c, v}); }
    for (let k = 0; k < 4; k++) { d.push({id:id++, c:-1, v:'W'}); d.push({id:id++, c:-1, v:'W4'}); }
    for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; }
    return d;
  },
  init(n){
    const deck = PC.deck(), hands = Array.from({length:n}, () => deck.splice(0, 7));
    let top; do { top = deck.shift(); if (typeof top.v !== 'number') deck.push(top); else break; } while (true);
    return {n, deck, pile:[top], hands, color:top.c, turn:0, dir:1, drew:false, winner:null, msg:'เริ่มเกม', shout:null, seq:0};
  },
  canPlay(st, card){ const top = st.pile[st.pile.length - 1]; return card.c === -1 || card.c === st.color || card.v === top.v; },
  nextOf(st, k){ return ((st.turn + st.dir * (k || 1)) % st.n + st.n) % st.n; },
  draw(st, who, k){ for (let i = 0; i < k; i++) { if (!st.deck.length) { const top = st.pile.pop(); st.deck = st.pile.map(c => ({id:c.id, c:c.v === 'W' || c.v === 'W4' ? -1 : c.c, v:c.v})); st.pile = [top]; for (let x = st.deck.length - 1; x > 0; x--) { const j = Math.floor(Math.random() * (x + 1)); [st.deck[x], st.deck[j]] = [st.deck[j], st.deck[x]]; } } if (st.deck.length) st.hands[who].push(st.deck.shift()); } },
  play(st0, who, cardId, color){
    const st = JSON.parse(JSON.stringify(st0)); if (st.winner != null || st.turn !== who) return null;
    const h = st.hands[who], i = h.findIndex(c => c.id === cardId); if (i < 0) return null;
    const card = h[i]; if (!PC.canPlay(st, card)) return null;
    h.splice(i, 1); const placed = Object.assign({}, card); if (card.c === -1) placed.c = color;
    st.pile.push(placed); st.color = card.c === -1 ? color : card.c; st.drew = false; st.seq++;
    st.shout = h.length === 1 ? who : null;
    if (!h.length) { st.winner = who; st.msg = 'win'; return st; }
    let skip = 1;
    if (card.v === 'T') { if (st.n === 2) skip = 2; else st.dir = -st.dir; }
    if (card.v === 'S') skip = 2;
    const vic = PC.nextOf(st, 1);
    if (card.v === 'D2' || card.v === 'W4') { PC.draw(st, vic, card.v === 'D2' ? 2 : 4); skip = 2; }
    st.turn = PC.nextOf(st, skip); st.last = {who, card:placed}; st.ev = {k:'play', who, card:placed, vic:card.v === 'S' || card.v === 'D2' || card.v === 'W4' ? vic : null, seq:st.seq};
    return st;
  },
  drawOne(st0, who){
    const st = JSON.parse(JSON.stringify(st0)); if (st.winner != null || st.turn !== who || st.drew) return null;
    PC.draw(st, who, 1); st.drew = true; st.seq++; st.shout = null;
    const got = st.hands[who][st.hands[who].length - 1];
    if (!got || !PC.canPlay(st, got)) { st.drew = false; st.turn = PC.nextOf(st, 1); st.ev = {k:'draw', who, seq:st.seq}; }
    else st.ev = {k:'drawok', who, seq:st.seq};
    return st;
  },
  pass(st0, who){ const st = JSON.parse(JSON.stringify(st0)); if (st.turn !== who || !st.drew) return null; st.drew = false; st.turn = PC.nextOf(st, 1); st.seq++; st.ev = {k:'pass', who, seq:st.seq}; return st; },
  bot(st, who){
    const h = st.hands[who], ok = h.filter(c => PC.canPlay(st, c));
    if (!ok.length) return st.drew ? {a:'pass'} : {a:'draw'};
    const nx = st.hands[PC.nextOf(st, 1)].length, cnt = [0,0,0,0]; h.forEach(c => { if (c.c >= 0) cnt[c.c]++; });
    const best = cnt.indexOf(Math.max(...cnt));
    const rank = c => (c.c === -1 ? (h.length <= 2 ? 1 : 9) : 0) + (nx <= 2 && typeof c.v !== 'number' ? -5 : 0) + (typeof c.v === 'number' ? 2 : 1);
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
/* ---------- วิธีเล่น ไพ่ชมพู กับ ขบวนป่วน ---------- */
const HELP = {
  pc:{t:'วิธีเล่นไพ่ชมพู', goal:'ลงไพ่ในมือให้หมดก่อนคนอื่น', steps:[
      'ทุกคนได้ไพ่ 7 ใบ กลางโต๊ะเปิดไว้ 1 ใบ',
      'ตาของเรา ลงไพ่ 1 ใบที่สีเดียวกัน หรือเลข/สัญลักษณ์เดียวกับใบกลางโต๊ะ ไพ่ที่ลงได้จะยกขึ้นมาให้เห็น',
      'ถ้าไม่มีไพ่ลงได้ แตะกองไพ่เพื่อจั่ว 1 ใบ จั่วได้ใบที่ลงได้จะลงเลยหรือกดผ่านก็ได้',
      'เหลือไพ่ใบเดียว แอปตะโกน "ชมพู!" ให้ทุกคนรู้',
      'คนแรกที่ไพ่หมดมือชนะ'],
    cards:[[{c:0, v:7}, 'ไพ่เลข', 'ลงทับสีเดียวกันหรือเลขเดียวกัน'], [{c:1, v:'S'}, 'ข้าม', 'คนถัดไปโดนข้าม 1 ตา'], [{c:2, v:'T'}, 'Turnback', 'กลับทางเล่น เล่น 2 คนจะเหมือนข้าม'], [{c:3, v:'D2'}, '+2', 'คนถัดไปจั่ว 2 ใบ และโดนข้าม'], [{c:-1, v:'W'}, 'เปลี่ยนสี', 'ลงได้ทุกเมื่อ แล้วเลือกสีต่อไป'], [{c:-1, v:'W4'}, '+4', 'เลือกสี และคนถัดไปจั่ว 4 ใบ โดนข้าม']],
    tip:'เก็บการ์ดเปลี่ยนสีกับ +4 ไว้ใช้ตอนท้าย ตอนไม่มีสีที่ลงได้'},
  bm:{t:'วิธีเล่นขบวนป่วน', goal:'เป็นคนสุดท้ายที่ไม่ตกรอบ', steps:[
      'ในกองไพ่ซ่อนการ์ด "ขบวนป่วน" ไว้ น้อยกว่าคนเล่น 1 ใบ ทุกคนได้ไพ่ 7 ใบ มีการ์ดแก้เหตุคนละ 1 ใบ',
      'ตาของเรา จะใช้การ์ดช่วยกี่ใบก็ได้ แตะการ์ดแล้วกดปุ่ม "ใช้การ์ด"',
      'จบตาด้วยการกด "จั่วไพ่ จบตา" 1 ใบ',
      'จั่วได้ขบวนป่วน ถ้ามีการ์ดแก้เหตุ แอปใช้ให้เอง แล้วเราได้ซ่อนขบวนป่วนกลับเข้ากองตรงไหนก็ได้ ถ้าไม่มี ตกรอบ',
      'ดูตัวเลข "โอกาสเจอขบวนป่วน" ใต้กองไพ่ ขึ้นสีแดงเมื่อไหร่ ระวังให้ดี'],
    cards:[[{k:'boom'}, 'ขบวนป่วน', 'จั่วโดนต้องแก้เหตุ ไม่งั้นตกรอบ'], [{k:'fix'}, 'แก้เหตุ', 'ชีวิตสำรอง ใช้อัตโนมัติตอนจั่วโดน'], [{k:'see'}, 'ดู CCTV', 'แอบดูไพ่ 3 ใบบนกอง'], [{k:'skip'}, 'พักเบรก', 'จบตาไม่ต้องจั่ว'], [{k:'atk'}, 'ส่งต่อ', 'จบตาไม่ต้องจั่ว คนถัดไปเล่น 2 ตา'], [{k:'shuf'}, 'สับราง', 'สับกองไพ่ใหม่'], [{k:'fav'}, 'ยืมไพ่', 'สุ่มเอาไพ่เพื่อน 1 ใบ'], [{k:'chr', c:0}, 'การ์ดตัวละคร', 'จับคู่ 2 ใบตัวเดียวกัน ขโมยไพ่เพื่อน 1 ใบ']],
    tip:'รู้จาก CCTV ว่าใบบนคือขบวนป่วน ให้ใช้พักเบรก ส่งต่อ หรือสับราง หนีไป'},
};
function openHelp(k){
  const H = HELP[k]; if (!H || !gRoot) return;
  const art = c => k === 'pc' ? svgCard(c) : svgBm(c);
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
function myName(){ try { const p = ALL[st.id]; return String(p ? p[1] : 'ฉัน').replace(/\s*\(TAS\)$/, '').trim().split(/\s+/)[0] || 'ฉัน'; } catch(e) { return 'ฉัน'; } }
const GAMES = {
  ck:{t:'หมากฮอส', s:'กติกาไทย กินได้ต้องกิน', n:2, icon:() => svgChecker(0, true)},
  mk:{t:'หมากรุกไทย', s:'ตัวหมากน่ารักทุกตัว', n:2, icon:() => svgMakruk('K', 1)},
  bm:{t:'ขบวนป่วน', s:'2 ถึง 5 คน จั่วให้รอด อย่าเจอขบวนป่วน!', n:5, icon:() => `<div class="gh-fan">${[{k:'fix'},{k:'boom'},{k:'see'}].map((c, i) => `<i style="--i:${i}">${svgBm(c)}</i>`).join('')}</div>`},
  pc:{t:'ไพ่ชมพู', s:'2 ถึง 5 คน เหลือใบเดียวตะโกนชมพู!', n:5, icon:() => `<div class="gh-fan">${[{c:0,v:7},{c:1,v:'T'},{c:-1,v:'W'}].map((c, i) => `<i style="--i:${i}">${svgCard(c)}</i>`).join('')}</div>`},
};
let G = null, gRoot = null, S = null, botTimer = null, unsub = null;
function gClose(){ clearTimeout(botTimer); if (unsub) { unsub(); unsub = null; } if (gRoot) { gRoot.remove(); gRoot = null; } document.documentElement.classList.remove('gm-lock'); S = null; }
function gShell(title, sub, back){
  if (!gRoot) { gRoot = document.createElement('div'); gRoot.className = 'gm-root'; gRoot.setAttribute('role', 'dialog'); gRoot.setAttribute('aria-modal', 'true'); document.body.appendChild(gRoot); document.documentElement.classList.add('gm-lock'); }
  gRoot.setAttribute('aria-label', title);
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
  const multi = k === 'pc' || k === 'bm';
  const lv = multi ? '' : `<div class="gm-lv" role="group" aria-label="ความเก่งของบอท">${['ง่าย','กลาง','เก่ง'].map((t, i) => `<button type="button" data-lv="${i}" class="${i === 1 ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const bots = multi ? `<div class="gm-lv" role="group" aria-label="จำนวนบอท">${[1,2,3,4].map(n => `<button type="button" data-nb="${n}" class="${n === 3 ? 'on' : ''}">${n} บอท</button>`).join('')}</div>` : '';
  body.innerHTML = `<div class="gm-hero">${k === 'ck' ? `<div class="ck-hero th-${ckPref().th}">${svgCheckerSet(0, false, ckPref().set)}${svgCheckerSet(1, true, ckPref().set)}</div>` : g.icon()}</div>${HELP[k] ? '<button type="button" class="gm-help" data-help>วิธีเล่น</button>' : ''}${k === 'ck' ? '<button type="button" class="gm-help" data-lk>แต่งกระดานและตัวหมาก</button>' : ''}
    <section class="gm-mode"><h3>เล่นกับบอท</h3>${lv}${bots}<button type="button" class="gm-btn main" data-m="bot">เริ่มเล่น</button></section>
    ${!multi ? '<section class="gm-mode"><h3>2 คนในเครื่องเดียว</h3><p>ผลัดกันเดินบนมือถือเครื่องนี้</p><button type="button" class="gm-btn" data-m="local">เริ่มเล่น</button></section>' : ''}
    <section class="gm-mode on"><h3>ออนไลน์กับเพื่อน</h3><p>${multi ? 'สร้างห้องแล้วส่งรหัสให้เพื่อน เล่นได้ถึง 5 คน' : 'สร้างห้องแล้วส่งรหัสให้เพื่อน 1 คน'} เล่นคนละเครื่องได้เลย</p><button type="button" class="gm-btn main" data-m="host">สร้างห้อง</button><button type="button" class="gm-btn" data-m="join">เข้าห้องเพื่อน</button></section>`;
  const hb = body.querySelector('[data-help]'); if (hb) hb.onclick = () => openHelp(k);
  const lk = body.querySelector('[data-lk]'); if (lk) lk.onclick = () => { gSfx('tap'); lookPicker(() => menu(k)); };
  let level = 1, nb = 3;
  body.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { level = +b.dataset.lv; body.querySelectorAll('[data-lv]').forEach(x => x.classList.toggle('on', x === b)); gSfx('tap'); });
  body.querySelectorAll('[data-nb]').forEach(b => b.onclick = () => { nb = +b.dataset.nb; body.querySelectorAll('[data-nb]').forEach(x => x.classList.toggle('on', x === b)); gSfx('tap'); });
  body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { gSfx('tap'); const m = b.dataset.m;
    if (m === 'bot') startLocal(k, 'bot', {level, nb});
    else if (m === 'local') startLocal(k, 'local', {});
    else if (m === 'host') hostRoom(k);
    else joinForm(); });
}
function startLocal(k, mode, o){
  const names = (k === 'pc' || k === 'bm') ? [myName()].concat(['น้องชมพู','น้องฟ้า','น้องเหลือง','น้องเขียว'].slice(0, o.nb)) : mode === 'bot' ? [myName(), 'บอท' + ['ง่าย','กลาง','เก่ง'][o.level]] : ['ฝั่งชมพู', 'ฝั่งฟ้า'];
  S = {k, mode, me:0, names, level:o.level || 0, st:newState(k, names.length), sel:null};
  play();
}
function newState(k, n){ return k === 'ck' ? CK.init() : k === 'mk' ? MK.init() : k === 'bm' ? BM.init(n) : PC.init(n); }
function play(){ if (!S) return; if (S.k === 'pc') cardsView(); else if (S.k === 'bm') bmView(); else boardView(); }
function actor(){ const s = S.st; return S.k === 'bm' && s.place ? s.place.who : s.turn; }
function isBotTurn(){ return S && S.mode === 'bot' && S.st.winner == null && ((S.k === 'pc' || S.k === 'bm') ? actor() !== 0 : S.st.turn === 1); }
function scheduleBot(){
  clearTimeout(botTimer); if (!isBotTurn()) return;
  botTimer = setTimeout(() => {
    if (!isBotTurn()) return;
    if (S.k === 'bm') { const w = actor(), b = BM.bot(S.st, w); let ns = b.a === 'put' ? BM.putBack(S.st, w, b.pos) : b.a === 'play' ? BM.play(S.st, w, b.ids, b.target) : BM.draw(S.st, w); if (!ns) ns = BM.draw(S.st, w); if (ns) commit(ns); return; }
    if (S.k === 'pc') { const w = S.st.turn, b = PC.bot(S.st, w); const ns = b.a === 'play' ? PC.play(S.st, w, b.id, b.color) : b.a === 'draw' ? PC.drawOne(S.st, w) : PC.pass(S.st, w); if (ns) commit(ns); return; }
    const E = S.k === 'ck' ? CK : MK, d = S.k === 'ck' ? [3, 5, 7][S.level] : [1, 2, 3][S.level];
    let m = botPick(E, S.st, d); if (S.level === 0 && Math.random() < .35) { const ms = E.moves(S.st); m = ms[Math.floor(Math.random() * ms.length)]; }
    commit(E.apply(S.st, m));
  }, S.k === 'pc' || S.k === 'bm' ? 1000 : 550);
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
  const w = S.st.winner, iWin = S.mode === 'local' ? null : ((S.k === 'pc' || S.k === 'bm') ? w === S.me : w === (S.mode === 'online' ? S.me : 0));
  const title = w === 'draw' ? 'เสมอกัน' : S.mode === 'local' ? `ฝั่ง${w ? 'ฟ้า' : 'ชมพู'}ชนะ!` : iWin ? 'ชนะแล้ว เก่งมาก!' : `${S.names[w] || 'เพื่อน'} ชนะ`;
  if (iWin || S.mode === 'local') { try { confettiBurst(); } catch(e){} gSfx('win'); } else gSfx('pop');
  if (iWin) { try { const d = new Date(), k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'), w = JSON.parse(localStorage.getItem('dutyRpgWin') || 'null'); localStorage.setItem('dutyRpgWin', JSON.stringify({d:k, n:(w && w.d === k ? w.n : 0) + 1})); } catch(e){} }
  const box = document.createElement('div'); box.className = 'gm-end';
  box.innerHTML = `<div class="gm-endc">${S.k === 'pc' ? svgCard({c:-1, v:'W'}) : S.k === 'bm' ? svgBm({k:'fix'}) : S.k === 'ck' ? svgChecker(w === 1 ? 1 : 0, true) : svgMakruk('K', w === 1 ? 1 : 0)}<b>${gEsc(title)}</b>${S.st.resign ? '<small>อีกฝ่ายยอมแพ้</small>' : ''}
    <button type="button" class="gm-btn main" data-again>${S.mode === 'online' ? (S.host ? 'เล่นอีกตา' : 'รอเจ้าของห้องเริ่มตาใหม่') : 'เล่นอีกตา'}</button><button type="button" class="gm-btn" data-out>กลับหน้าเกม</button></div>`;
  setTimeout(() => { if (gRoot) gRoot.appendChild(box); }, 700);
  box.querySelector('[data-out]').onclick = () => hub();
  box.querySelector('[data-again]').onclick = () => {
    if (S.mode === 'online') { if (S.host) restartOnline(); return; }
    box.remove(); S.st = newState(S.k, S.names.length); S.sel = null; S.bmSeq = null; S.animSeq = null; const P = gRoot.querySelector('#gbP'); if (P) P.innerHTML = ''; play(); };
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
  else if (S.mode === 'bot' && Math.random() < .6) { const n = S.names.length, w = 1 + Math.floor(Math.random() * (n - 1)), pool = /เก่ง|เทพ|คารวะ|สวย|ฉลาด|ดีมาก/.test(t) ? ['ขอบคุณจ้า','เขินเลย','ก็แค่โชค'] : /สวัสดี|บาย|ขอบคุณที่เล่น/.test(t) ? ['สวัสดีจ้า','เล่นกันต่อ!'] : ['เดี๋ยวเจอดี','ใจเย็นๆ','ฮึ่ยยย','ไม่กลัวหรอก']; setTimeout(() => showSay(w, pool[Math.floor(Math.random() * pool.length)]), 1200); }
}
function showSay(seat, t){
  if (!gRoot) return;
  let host = gRoot.querySelector(`[data-seat="${seat}"]`);
  if (!host) host = gRoot.querySelector('.gm-body');
  const r = host.getBoundingClientRect(), b = document.createElement('div'); b.className = 'say-bub';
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
async function hostRoom(k){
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
async function joinRoom(code){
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
  const link = APP_URL + '?room=' + S.room, txt = `มาเล่น${g.t}กับ ${myName()} ในแอป Duty กันเถอะ รหัสห้อง ${S.room}\n${link}`;
  const enough = d.uids.length >= 2;
  body.innerHTML = `<div class="gw-code"><small>รหัสห้อง</small><b>${S.room}</b><span>ส่งรหัสหรือลิงก์นี้ให้เพื่อน</span></div>
    <div class="gw-share"><a class="gm-btn line" href="https://line.me/R/share?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">ส่งทาง LINE</a><button type="button" class="gm-btn" data-copy>คัดลอกลิงก์</button></div>
    <h3 class="gw-h">ผู้เล่นในห้อง ${d.uids.length}/${d.max}</h3>
    <div class="gw-seats">${Array.from({length:d.max}, (_, i) => `<div class="gw-seat${d.names[i] ? ' on' : ''}"><span>${d.names[i] ? (k === 'pc' ? svgCard({c:i % 4, v:i + 1}) : k === 'bm' ? svgBm({k:['fix','see','atk','skip','shuf'][i]}) : k === 'ck' ? svgChecker(i, false) : svgMakruk('K', i)) : ''}</span><b>${d.names[i] ? gEsc(d.names[i]) + (i === 0 ? ' (เจ้าของห้อง)' : '') : 'ว่าง'}</b></div>`).join('')}</div>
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
`;
  const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
})();
