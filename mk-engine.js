/* เครื่องคิดหมากรุกไทย ใช้ได้ทั้งใน Worker หน้าเว็บ และ node
   กระดาน 64 ช่อง แถว 0 อยู่บน ฝั่ง 0 (บวก) เดินขึ้น  1 เบี้ย 2 เม็ด 3 โคน 4 ม้า 5 เรือ 6 ขุน */
(function(root){
'use strict';
const VAL = [0, 100, 175, 285, 315, 590, 0], KN = [], KG = [], DG = [], RAY = [];
for (let s = 0; s < 64; s++) { const r = s >> 3, c = s & 7, on = (a, b) => a >= 0 && a < 8 && b >= 0 && b < 8 ? a * 8 + b : -1;
  KN.push([[-2, -1], [-2, 1], [2, -1], [2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2]].map(d => on(r + d[0], c + d[1])).filter(x => x >= 0));
  DG.push([[-1, -1], [-1, 1], [1, -1], [1, 1]].map(d => on(r + d[0], c + d[1])).filter(x => x >= 0));
  KG.push([[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]].map(d => on(r + d[0], c + d[1])).filter(x => x >= 0));
  RAY.push([[-1, 0], [1, 0], [0, -1], [0, 1]].map(d => { const L = []; let a = r + d[0], b = c + d[1]; while (on(a, b) >= 0) { L.push(a * 8 + b); a += d[0]; b += d[1]; } return L; })); }
let sd = 20260831; const rnd = () => { sd ^= sd << 13; sd ^= sd >>> 17; sd ^= sd << 5; return sd | 0; };
const Z1 = new Int32Array(13 * 64), Z2 = new Int32Array(13 * 64); for (let i = 0; i < 832; i++) { Z1[i] = rnd(); Z2[i] = rnd(); } const S1 = rnd(), S2 = rnd();
/* คะแนนตำแหน่ง มองจากฝั่ง 0 */
const PST = Array.from({length: 7}, () => new Int16Array(64)); for (let s = 0; s < 64; s++) { const r = s >> 3, c = s & 7, cen = 3.5 - Math.abs(3.5 - c), cr = 3.5 - Math.abs(3.5 - r);
  PST[1][s] = (5 - r) * 9 + cen * 3; PST[2][s] = cen * 5 + cr * 5 + (7 - r) * 1.5; PST[3][s] = cen * 6 + cr * 6 + (r < 6 ? 6 : 0); PST[4][s] = cen * 7 + cr * 7; PST[5][s] = (r < 3 ? 14 : 0) + cen * 2; PST[6][s] = (r >= 6 ? 16 : r === 5 ? 4 : -12) - Math.abs(2.5 - Math.min(c, 7 - c)) * 2; }
const N = 1 << 18, TK = new Int32Array(N), TV = new Int16Array(N), TM = new Int32Array(N), TD = new Int8Array(N), TF = new Int8Array(N);
let b = new Int8Array(64), turn = 0, h1 = 0, h2 = 0, mat = 0, kp = [0, 0], np = [0, 0], nodes = 0, stop = 0, tEnd = 0, path = [], hist = new Int32Array(4096), kill = [], big = 0;
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
const zi = (p, s) => (p + 6) * 64 + s, mir = s => s ^ 56;
function load(B, t){ b = Int8Array.from(B); turn = t; h1 = t ? S1 : 0; h2 = t ? S2 : 0; mat = 0; np = [0, 0]; big = 0;
  for (let s = 0; s < 64; s++) { const p = b[s]; if (!p) continue; h1 ^= Z1[zi(p, s)]; h2 ^= Z2[zi(p, s)]; const a = Math.abs(p); if (a === 6) kp[p > 0 ? 0 : 1] = s; else { np[p > 0 ? 0 : 1]++; big += VAL[a]; mat += p > 0 ? VAL[a] + PST[a][s] : -VAL[a] - PST[a][mir(s)]; } } }
function att(s, by){ const g = by ? -1 : 1, r = s >> 3, c = s & 7, br = r + (by ? -1 : 1);
  if (br >= 0 && br < 8) { if (c > 0 && b[br * 8 + c - 1] === g) return 1; if (c < 7 && b[br * 8 + c + 1] === g) return 1; if (b[br * 8 + c] === 3 * g) return 1; }
  let L = DG[s]; for (let i = 0; i < L.length; i++) { const p = b[L[i]] * g; if (p === 2 || p === 3) return 1; }
  L = KN[s]; for (let i = 0; i < L.length; i++) if (b[L[i]] === 4 * g) return 1; L = KG[s]; for (let i = 0; i < L.length; i++) if (b[L[i]] === 6 * g) return 1;
  for (let d = 0; d < 4; d++) { const R = RAY[s][d]; for (let i = 0; i < R.length; i++) { const p = b[R[i]]; if (p) { if (p === 5 * g) return 1; break; } } } return 0; }
/* ตาเดิน f | t<<6 | ตัวที่กิน<<12 | หงาย<<15 */
function gen(capOnly){ const out = [], me = turn, g = me ? -1 : 1, fw = me ? 8 : -8, pr = me ? 5 : 2;
  const put = (f, t, a) => { const q = b[t] * g; if (q > 0) return; if (!q && capOnly && !(a === 1 && (t >> 3) === pr)) return; out.push(f | t << 6 | -q << 12 | (a === 1 && (t >> 3) === pr ? 1 << 15 : 0)); };
  for (let s = 0; s < 64; s++) { const p = b[s] * g; if (p <= 0) continue;
    if (p === 1) { const t = s + fw; if (t < 0 || t > 63) continue; if (!b[t]) put(s, t, 1); const c = s & 7; if (c > 0 && b[t - 1] * g < 0) put(s, t - 1, 1); if (c < 7 && b[t + 1] * g < 0) put(s, t + 1, 1); }
    else if (p === 5) { for (let d = 0; d < 4; d++) { const R = RAY[s][d]; for (let i = 0; i < R.length; i++) { put(s, R[i], 5); if (b[R[i]]) break; } } }
    else { const L = p === 4 ? KN[s] : p === 6 ? KG[s] : DG[s]; for (let i = 0; i < L.length; i++) put(s, L[i], p); if (p === 3) { const t = s + fw; if (t >= 0 && t < 64) put(s, t, 3); } } }
  return out; }
function make(m){ const f = m & 63, t = m >> 6 & 63, cp = m >> 12 & 7, g = turn ? -1 : 1, p = b[f], a = Math.abs(p), na = m >> 15 & 1 ? 2 : a; path.push(h1, h2, mat, kp[turn]);
  const v = (x, s) => VAL[x] + PST[x][turn ? mir(s) : s];
  h1 ^= Z1[zi(p, f)] ^ Z1[zi(na * g, t)] ^ S1; h2 ^= Z2[zi(p, f)] ^ Z2[zi(na * g, t)] ^ S2; if (cp) { h1 ^= Z1[zi(-cp * g, t)]; h2 ^= Z2[zi(-cp * g, t)]; mat += g * (VAL[cp] + PST[cp][turn ? t : mir(t)]); np[1 - turn]--; big -= VAL[cp]; }
  if (a === 6) kp[turn] = t; else mat += g * (v(na, t) - v(a, f)); if (na !== a) big += VAL[2] - VAL[1]; b[f] = 0; b[t] = na * g; turn = 1 - turn; }
function undo(m){ const f = m & 63, t = m >> 6 & 63, cp = m >> 12 & 7; turn = 1 - turn; const g = turn ? -1 : 1; const pm = m >> 15 & 1; b[f] = pm ? g : b[t]; b[t] = cp ? -cp * g : 0; if (cp) { np[1 - turn]++; big += VAL[cp]; } if (pm) big -= VAL[2] - VAL[1]; const n = path.length; kp[turn] = path[n - 1]; mat = path[n - 2]; h2 = path[n - 3]; h1 = path[n - 4]; path.length = n - 4; }
function evalu(){ let v = mat; const eg = big < 1900;
  if (!eg) { v += PST[6][kp[0]] - PST[6][mir(kp[1])]; for (const w of [0, 1]) { const g = w ? -1 : 1, k = kp[w], r = k >> 3, c = k & 7, u = r + (w ? 1 : -1); let sh = 0; if (u >= 0 && u < 8) for (let d = -1; d < 2; d++) if (c + d >= 0 && c + d < 8 && b[u * 8 + c + d] * g > 0) sh += 7; v += g * sh; } }
  else { const c = s => { const r = s >> 3, q = s & 7; return Math.max(Math.abs(r - 3.5), Math.abs(q - 3.5)) * 10 + (Math.abs(r - 3.5) + Math.abs(q - 3.5)) * 6; };
    const dist = Math.max(Math.abs((kp[0] >> 3) - (kp[1] >> 3)), Math.abs((kp[0] & 7) - (kp[1] & 7))); v += (c(kp[1]) - c(kp[0])) * .5; if (!np[1] && np[0]) v += c(kp[1]) * 2 + (14 - dist) * 8 + 120; else if (!np[0] && np[1]) v -= c(kp[0]) * 2 + (14 - dist) * 8 + 120; }
  for (let f = 0; f < 8; f++) { let a = 0, d = 0, ra = 0, rd = 0; for (let r = f; r < 64; r += 8) { const p = b[r]; if (p === 1) a++; else if (p === -1) d++; else if (p === 5) ra++; else if (p === -5) rd++; } if (ra && !a) v += 14 + (d ? 0 : 8); if (rd && !d) v -= 14 + (a ? 0 : 8); if (a > 1) v -= 14 * (a - 1); if (d > 1) v += 14 * (d - 1); }
  if (!np[0] && !np[1]) return 0; return (turn ? -v : v) | 0; }
function ord(L, tm, ply){ const K = kill[ply] || 0, S = L.map(m => { if (m === tm) return 1e9; const cp = m >> 12 & 7; if (cp) return 1e6 + VAL[cp] * 10 - VAL[Math.abs(b[m & 63])]; if (m >> 15 & 1) return 9e5; if (m === K) return 8e5; return hist[m & 4095]; }); const I = L.map((_, i) => i).sort((x, y) => S[y] - S[x]); return I.map(i => L[i]); }
function qs(al, be, d){ nodes++; const chk = att(kp[turn], 1 - turn); let sp = -30000; if (!chk) { sp = evalu(); if (sp >= be || d <= 0) return sp; if (sp > al) al = sp; } else if (d <= -4) return evalu(); const L = ord(gen(!chk), 0, 99); let n = 0, best = sp;
  for (const m of L) { if (!chk && sp + VAL[m >> 12 & 7] + 200 < al) continue; make(m); if (att(kp[1 - turn], turn)) { undo(m); continue; } n++; const v = -qs(-be, -al, d - 1); undo(m); if (v > best) best = v; if (v > al) al = v; if (al >= be) break; } return chk && !n ? -29000 + (40 - d) : best; }
function rep(){ for (let i = path.length - 8; i >= 0; i -= 8) if (path[i] === h1 && path[i + 1] === h2) return 1; return 0; }
function ab(d, al, be, ply, nul){ if (stop) return 0; if ((++nodes & 2047) === 0 && now() > tEnd) { stop = 1; return 0; } if (ply && rep()) return 0;
  const chk = att(kp[turn], 1 - turn); if (chk) d++; if (d <= 0) return qs(al, be, 6); const i = h1 & N - 1; let tm = 0;
  if (TK[i] === h2) { tm = TM[i]; if (ply && TD[i] >= d) { let v = TV[i]; if (v > 28000) v -= ply; else if (v < -28000) v += ply; if (TF[i] === 0 || TF[i] === 1 && v >= be || TF[i] === 2 && v <= al) return v; } }
  if (nul && !chk && d >= 3 && big > 1500 && evalu() >= be) { turn = 1 - turn; h1 ^= S1; h2 ^= S2; const v = -ab(d - 3, -be, -be + 1, ply + 1, 0); turn = 1 - turn; h1 ^= S1; h2 ^= S2; if (stop) return 0; if (v >= be) return v > 28000 ? be : v; }
  const L = ord(gen(0), tm, ply); let best = -30000, bm = 0, n = 0; const a0 = al;
  for (const m of L) { make(m); if (att(kp[1 - turn], turn)) { undo(m); continue; } n++; let v;
    if (n === 1) v = -ab(d - 1, -be, -al, ply + 1, 1); else { const R = d >= 3 && n > 4 && !(m >> 12) && !chk ? (n > 14 ? 2 : 1) : 0; v = -ab(d - 1 - R, -al - 1, -al, ply + 1, 1); if (v > al && (R || v < be)) v = -ab(d - 1, -be, -al, ply + 1, 1); }
    undo(m); if (stop) return 0; if (v > best) { best = v; bm = m; } if (v > al) al = v; if (al >= be) { if (!(m >> 12)) { kill[ply] = m; hist[m & 4095] += d * d; } break; } }
  if (!n) return chk ? -29000 + ply : 0; let sv = best; if (sv > 28000) sv += ply; else if (sv < -28000) sv -= ply; TK[i] = h2; TV[i] = sv; TM[i] = bm; TD[i] = d; TF[i] = best >= be ? 1 : best <= a0 ? 2 : 0; return best; }
const legal = () => gen(0).filter(m => { make(m); const ok = !att(kp[1 - turn], turn); undo(m); return ok; });
function pvOf(m, n){ const L = [m]; make(m); while (L.length < n) { const i = h1 & N - 1, k = TK[i] === h2 ? TM[i] : 0; if (!k || !legal().includes(k)) break; L.push(k); make(k); } for (let j = L.length - 1; j >= 0; j--) undo(L[j]); return L.map(x => [x & 63, x >> 6 & 63]); }
/* o: b กระดาน, turn, ms เวลา, depth ลึกสุด, multi กี่ทาง */
function think(o){ load(o.b, o.turn); path = []; nodes = 0; stop = 0; hist.fill(0); kill = []; const t0 = now(), mu = o.multi || 1; let R = legal().map(m => ({m, v: -30000})), done = 0, last = []; if (!R.length) return {lines: [], depth: 0, mate: !!att(kp[turn], 1 - turn)};
  for (let d = 1; d <= (o.depth || 30); d++) { tEnd = d === 1 ? 1e15 : t0 + (o.ms || 1000); const V = []; let ok = 1;
    for (const x of R) { const K = V.slice().sort((p, q) => q.v - p.v), al = K.length >= mu ? K[mu - 1].v : -30000; make(x.m); let v = al > -30000 ? -ab(d - 1, -al - 1, -al, 1, 1) : -ab(d - 1, -30000, 30000, 1, 1); if (!stop && al > -30000 && v > al) v = -ab(d - 1, -30000, -al, 1, 1); undo(x.m); if (stop) { ok = 0; break; } V.push({m: x.m, v}); }
    if (!ok) break; V.sort((p, q) => q.v - p.v); R = V; done = d; last = V.slice(0, mu).map(x => ({f: x.m & 63, t: x.m >> 6 & 63, v: x.v, pv: pvOf(x.m, 5)})); if (Math.abs(V[0].v) > 28900 - 2 - d && Math.abs(V[0].v) >= 29000 - d) break; if (R.length === 1 && d > 3) break; if (now() - t0 > (o.ms || 1000) * .55) break; }
  return {lines: last, depth: done, nodes, ms: Math.round(now() - t0), mv: R.map(x => [x.m & 63, x.m >> 6 & 63, x.v])}; }
/* ระดับบอท 0 ถึง 5 : [ลึก, เวลา, โอกาสเดินพลาด, ความคลาด] */
const LV = [[1, 200, .45, 220], [2, 300, .2, 110], [3, 500, .08, 55], [4, 900, .02, 25], [6, 1400, 0, 10], [30, 2600, 0, 0]];
function bot(o){ const L = LV[o.lv] || LV[2], r = think({b: o.b, turn: o.turn, depth: L[0], ms: L[1], multi: L[3] ? 8 : 1}); if (!r.lines.length) return null; if (r.lines[0].v > 28000 && o.lv > 0) return r.lines[0]; load(o.b, o.turn); const A = legal(); if (Math.random() < L[2]) { const m = A[Math.floor(Math.random() * A.length)]; return {f: m & 63, t: m >> 6 & 63}; } let best = r.lines[0], bv = -1e9; r.lines.forEach(x => { const v = x.v + Math.random() * L[3]; if (v > bv) { bv = v; best = x; } }); return best; }
const API = {think, bot, legal: (B, t) => { load(B, t); return legal().map(m => [m & 63, m >> 6 & 63]); }, inCheck: (B, t) => { load(B, t); return !!att(kp[t], 1 - t); }, stat: (B, t) => { load(B, t); return evalu() * (t ? -1 : 1); }};
root.MKE = API; if (typeof module !== 'undefined' && module.exports) module.exports = API;
if (typeof importScripts === 'function') onmessage = e => { const d = e.data; let r = null; try { r = d.op === 'bot' ? API.bot(d) : API.think(d); } catch(x){ r = {err: String(x)}; } postMessage({id: d.id, r}); };
})(typeof self !== 'undefined' ? self : globalThis);
