/* ห้องเรียนโปร: หน้าแรก 4 แท็บ บทเรียนวันนี้แบบกดปุ่มเดียวพาเรียนจนจบ และหน้าผลของฉัน (เก็บในเครื่องอย่างเดียว) */
(function(){
const O = window.ECO; if (!O) return;
const C = O.C; C.pro = C.pro || {dp:{}, days:{}}; const G = C.pro; G.dp = G.dp || {}; G.days = G.days || {};
const app = () => document.getElementById('app'), q = s => document.querySelector(s), qa = s => [...document.querySelectorAll(s)];
const buzz = n => { try { navigator.vibrate && navigator.vibrate(n); } catch(e){} };
const MS = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const dTh = t => { const d = new Date(t); return `${d.getDate()} ${MS[d.getMonth()]} ${String(d.getFullYear() + 543).slice(2)}`; };
const dk = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
const IX = {
  today:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>', path:'<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4"/><path d="M8.4 18H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.6" />',
  prac:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', me:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
  recall:'<path d="M4 12a8 8 0 1 0 3-6.2L4 8M4 3v5h5"/>', ear:'<path d="M7 9a5 5 0 0 1 10 0c0 4-4 4.500-4 8a3 3 0 0 1-5.500 1.600M10 10a2 2 0 0 1 4 0"/>', learn:'<path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-5a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h5z"/>',
  build:'<rect x="3" y="5" width="8" height="6" rx="2"/><rect x="13" y="5" width="8" height="6" rx="2"/><rect x="7" y="13" width="10" height="6" rx="2"/>', fast:'<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', check:'<path d="M5 12l5 5 9-10"/>'
};
const ix = (k, s) => `<svg viewBox="0 0 24 24" width="${s || 22}" height="${s || 22}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IX[k]}</svg>`;

/* ---------- แตะคำไหนก็ฟังและดูคำแปลได้ และไฮไลต์ตามเสียง ---------- */
let WM = null;
const wordTh = w => { if (!WM) { WM = {}; (window.ENG || []).forEach(u => u.v.forEach(v => { const k = String(v[0]).toLowerCase(); if (!WM[k]) WM[k] = v[1]; })); }
  w = w.toLowerCase().replace(/[^a-z']/g, ''); return WM[w] || WM[w.replace(/s$/, '')] || WM[w.replace(/(ed|ing)$/, '')] || ''; };
const kHtml = t => `<span class="k-s">${t.split(' ').map(w => `<span class="k-w" data-kw="${esc(w)}">${esc(w)}</span>`).join(' ')}</span>`;
let kTok = 0;
function kSay(el, t, o = {}){ const tok = ++kTok; return new Promise(res => {
  const W = el ? [...el.querySelectorAll('.k-w')] : [], on = i => { if (tok !== kTok) return; W.forEach((w, j) => w.classList.toggle('on', j === i)); };
  let done = false, tm = []; const end = () => { if (done) return; done = true; tm.forEach(clearTimeout); W.forEach(w => w.classList.remove('on')); res(); };
  if (!('speechSynthesis' in window)) return end();
  try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t), v = o.v || voice(); u.lang = v ? v.lang : 'en-US'; if (v) u.voice = v; u.rate = o.slow ? .7 : .92;
    let bd = false; const st = []; let n = 0; t.split(' ').forEach(w => { st.push(n); n += w.length + 1; });
    u.onboundary = e => { if (e.name && e.name !== 'word') return; if (!bd) { bd = true; tm.forEach(clearTimeout); tm = []; } let i = 0; while (i + 1 < st.length && st[i + 1] <= e.charIndex) i++; on(i); };
    u.onstart = () => { const ms = 68 / u.rate; st.forEach((s, i) => tm.push(setTimeout(() => { if (!bd) on(i); }, 60 + s * ms))); };
    u.onend = u.onerror = end; speechSynthesis.speak(u); setTimeout(end, 2500 + t.length * 130); } catch(e){ end(); } }); }
document.addEventListener('click', e => { const w = e.target.closest('.k-w'); qa('.k-tip').forEach(x => x.remove()); if (!w || w.closest('button')) return;
  const t = w.dataset.kw.replace(/[^A-Za-z'0-9]/g, ''); if (!t) return; say(t, {slow:1}); const th = wordTh(t), d = document.createElement('span'); d.className = 'k-tip'; d.innerHTML = `<b>${esc(t)}</b>${th ? ' ' + esc(th) : ''}`; w.appendChild(d);
  const r = d.getBoundingClientRect(); if (r.left < 8) d.style.marginLeft = (8 - r.left) + 'px'; else if (r.right > innerWidth - 8) d.style.marginLeft = (innerWidth - 8 - r.right) + 'px'; setTimeout(() => d.remove(), 2600); });

/* ---------- คลังบทเรียนประจำวัน: 8 ฉากก่อน แล้วต่อด้วยบทสนทนาในแต่ละบทตามระดับ ---------- */
function packOfScene(S){ return {id:S.id, t:S.t, pic:S.pic, who:S.who, sit:S.sit, brief:S.brief, k:'ta',
  L:S.s.map((s, j) => { const tr = S.turns.filter(t => t.a === j), p = tr.length ? O.pick(O.pick(tr).p) : null; return {en:s[0], th:s[1], note:s[2], alt:s[3] || [], pen:p && p[0], pth:p && p[1]}; })}; }
function packOfUnit(u){ const L = []; for (let i = 0; i < u.d.length - 1 && L.length < 3; i++) if (u.d[i][0] !== 'T' && u.d[i + 1][0] === 'T') L.push({en:u.d[i + 1][1], th:u.d[i + 1][2], alt:[], pen:u.d[i][1], pth:u.d[i][2]});
  u.p.forEach(p => { if (L.length < 3 && !L.some(x => x.en === p[0])) L.push({en:p[0], th:p[1], alt:[]}); });
  L.forEach((x, j) => { const ws = u.v.filter(v => (' ' + norm(x.en) + ' ').includes(' ' + norm(v[0]) + ' ')).slice(0, 3).map(v => `${v[0]} แปลว่า ${v[1]}`); x.note = (j === 0 && u.g ? `${u.g.t} ${u.g.th}` : '') || ws.join(' / ') || 'ฟังให้ชัดก่อน 2 รอบ แล้วพูดตามทั้งประโยค ไม่ต้องหยุดทีละคำ'; });
  return {id:u.id, t:u.t, who:(u.who && u.who.P) || 'คู่สนทนา', sit:'บทสนทนา ' + u.e, L}; }
function packIds(){ const st = (P.pl || {})[TR.id] || 0, lv = [...TR.lv.slice(st), ...TR.lv.slice(0, st)]; return (TR.id === 'ta' ? (window.ENG_SCENES || []).map(s => s.id) : []).concat(lv.flatMap(l => l.u)); }
function packBy(id){ const S = (window.ENG_SCENES || []).find(s => s.id === id); if (S) return packOfScene(S); const u = byId(id); return u && u.d.length ? packOfUnit(u) : null; }
function nextPack(){ const ids = packIds().filter(id => (window.ENG_SCENES || []).some(s => s.id === id) || (byId(id) && byId(id).d.length)); const f = ids.find(id => !G.dp[id]); if (f) return packBy(f);
  return packBy(ids.slice().sort((a, b) => G.dp[a].t - G.dp[b].t)[0]); }

/* ---------- ตัวเล่นบทเรียน ---------- */
const PH = [['recall','ทวนของเก่า'],['ear','ฟังก่อน'],['learn','เรียนประโยค'],['build','เรียงคำ'],['fast','ตอบไว'],['prac','พูดเอง']];
function ding(ok){ try { let w = window; try { if (window.top.__lessonAC) w = window.top; } catch(e){} const A = w.__lessonAC || (window.__pac = window.__pac || new (window.AudioContext || window.webkitAudioContext)()); (ok ? [660, 880] : [300, 240]).forEach((f, i) => { const o = A.createOscillator(), g = A.createGain(), t = A.currentTime + i * .09; o.frequency.value = f; o.type = 'sine'; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .015); g.gain.exponentialRampToValueAtTime(.0006, t + .2); o.connect(g); g.connect(A.destination); o.start(t); o.stop(t + .22); }); } catch(e){} }
function lesson(pk){
  const T0 = Date.now(), L = pk.L, V = O.accVoices(), pv = V.length ? O.pick(V).v : null, steps = [], score = {ok:0, tot:0}, said = new Set(), missed = []; let i = -1, combo = 0, dead = false;
  const others = shuf((window.ENG || []).flatMap(u => u.d.map(d => [d[1], d[2]]))).filter(x => x[0] && !L.some(l => l.en === x[0] || l.pen === x[0]));
  const due = O.spDue().filter(x => !L.some(l => l.en === x[0])).slice(0, 3);
  due.forEach(x => steps.push(['recall', () => recall(x)]));
  const D = L.filter(l => l.pen); if (D.length) steps.push(['ear', () => dialog(D)]);
  L.forEach(l => steps.push(['learn', () => learn(l)]));
  const bl = L.filter(l => l.en.split(' ').length <= 10); (bl.length ? bl.slice(0, 2) : L.slice().sort((a, b) => a.en.length - b.en.length).slice(0, 1)).forEach(l => steps.push(['build', () => build(l)]));
  shuf(D).forEach(l => steps.push(['fast', () => fast(l)]));
  L.forEach(l => steps.push(['prac', () => speakQ(l)]));
  const quit = () => { dead = true; kTok++; stopSay(); clearInterval(quit.t); qa('.p-sheet').forEach(x => x.remove()); document.body.classList.remove('in-pro'); };
  const shell = (body, cls) => { stopSay(); qa('.p-sheet').forEach(x => x.remove()); const ph = steps[i][0], have = PH.filter(p => steps.some(s => s[0] === p[0])), pi = have.findIndex(p => p[0] === ph);
    app().innerHTML = `<div class="p-top"><button type="button" class="p-x" id="px" aria-label="ออกจากบทเรียน">${ix('x', 20)}</button><div class="p-seg">${have.map((p, j) => { const A = steps.map((s, n) => s[0] === p[0] ? n : -1).filter(n => n >= 0), d = A.filter(n => n < i).length; return `<i style="flex:${A.length}"><s style="width:${j < pi && !A.some(n => n >= i) ? 100 : d / A.length * 100}%"></s></i>`; }).join('')}</div>${combo >= 3 ? `<span class="p-combo">ถูก ${combo} ติด</span>` : ''}</div>
      <div class="p-stage ${cls || ''}"><div class="p-lab">${ix(ph, 16)}${have[pi][1]}${steps[i][2] ? ' อีกครั้ง' : ''}</div>${body}</div>`;
    q('#px').onclick = () => { if (i < 2 || confirmQuit()) { quit(); home(); } }; window.scrollTo(0, 0); };
  const confirmQuit = () => { const b = q('#px'); if (b.dataset.a) return true; b.dataset.a = 1; const d = document.createElement('div'); d.className = 'p-ask'; d.textContent = 'กดอีกครั้งเพื่อออก บทนี้จะเริ่มใหม่ครั้งหน้า'; q('.p-top').after(d); setTimeout(() => { d.remove(); if (b) delete b.dataset.a; }, 3000); return false; };
  const next = () => { if (dead) return; i++; if (i >= steps.length) return finishL(); steps[i][1](); };
  const mark = (ok, l, kind, sk) => { score.tot++; if (ok) { score.ok++; combo++; } else { combo = 0; const re = {build, fast, prac:speakQ}[kind]; if (re && !steps[i][2]) { missed.push(l); let at = steps.length; for (let n = steps.length - 1; n > i; n--) if (steps[n][0] === kind) { at = n + 1; break; } if (at === steps.length && kind !== 'prac') { const f = steps.findIndex((s, n) => n > i && PH.findIndex(p => p[0] === s[0]) > PH.findIndex(p => p[0] === kind)); if (f > 0) at = f; } steps.splice(at, 0, [kind, () => re(l), 1]); } }
    O.note(ok, l.en, sk); ding(ok); buzz(ok ? 18 : [30, 40, 30]); };
  const sheet = (ok, head, html) => { qa('.p-sheet').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'p-sheet ' + (ok ? 'ok' : 'no'); d.innerHTML = `<div class="p-sin"><span class="p-m">${O.chomp(ok ? (combo >= 3 ? 'proud' : 'happy') : 'love', 58)}</span><div class="p-sb"><b>${head}</b>${html || ''}</div><button type="button" class="big" id="pn">ต่อไป</button></div>`; document.body.appendChild(d); d.querySelector('#pn').onclick = next; };

  function recall(x){ const l = {en:x[0], th:x[1]}; let open = false;
    shell(`<h2>ยังจำได้ไหม</h2><p class="sub">นึกเป็นภาษาอังกฤษในใจก่อน แล้วแตะการ์ดดูเฉลย</p><div class="p-card" id="cd"><div class="p-th">${esc(l.th)}</div><div class="p-en hid">${kHtml(l.en)}</div><small class="p-hint">แตะเพื่อเปิด</small><span class="p-st y">จำได้</span><span class="p-st n">ยังไม่ได้</span></div><div class="row p-two"><button type="button" class="pill g" id="r0" disabled>ยังไม่ได้</button><button type="button" class="pill" id="r1" disabled>จำได้</button></div>`);
    const c = q('#cd'); const show = () => { if (open) return; open = true; q('.p-en').classList.remove('hid'); q('.p-hint').textContent = 'ปัดขวาถ้าจำได้ ปัดซ้ายถ้ายัง'; q('#r0').disabled = q('#r1').disabled = false; kSay(c, l.en); };
    let go = false; const fin = ok => { if (go || !open) return; go = true; O.spMark(l.en, ok); if (ok) said.add(l.en); score.tot++; if (ok) score.ok++; ding(ok); c.classList.add(ok ? 'fr' : 'fl'); setTimeout(next, 280); };
    let x0 = null, dx = 0; c.onpointerdown = e => { x0 = e.clientX; dx = 0; try { c.setPointerCapture(e.pointerId); } catch(_){} };
    c.onpointermove = e => { if (x0 == null || !open) return; dx = e.clientX - x0; c.style.transition = 'none'; c.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`; c.classList.toggle('gy', dx > 40); c.classList.toggle('gn', dx < -40); };
    c.onpointerup = c.onpointercancel = () => { if (x0 == null) return; x0 = null; c.style.transition = ''; c.style.transform = ''; c.classList.remove('gy', 'gn'); if (!open) return show(); if (Math.abs(dx) > 90) fin(dx > 0); };
    q('#r0').onclick = () => fin(false); q('#r1').onclick = () => fin(true); }

  function dialog(D){
    shell(`<h2>${esc(pk.t)}</h2><p class="sub">${esc(pk.sit)}</p><div class="p-chat">${D.map((l, j) => `<div class="p-b l" data-b="${j * 2}"><small>${esc(pk.who)}</small>${kHtml(l.pen)}<em>${esc(l.pth || '')}</em></div><div class="p-b r" data-b="${j * 2 + 1}"><small>เธอ</small>${kHtml(l.en)}<em>${esc(l.th)}</em></div>`).join('')}</div><div class="p-ctl"><button type="button" class="pill g" id="tt">ซ่อนคำแปล</button><button type="button" class="pill" id="rp">${IC.play}ฟังใหม่</button></div><button type="button" class="big" id="pn2">ฟังแล้ว ไปต่อ</button>`);
    const B = qa('.p-b'); let run = 0; const play = async () => { const r = ++run; B.forEach(b => b.classList.remove('in')); for (let n = 0; n < B.length; n++) { if (dead || r !== run || !document.contains(B[0])) return; B[n].classList.add('in'); B[n].scrollIntoView({block:'nearest', behavior:'smooth'}); const l = D[n >> 1]; await kSay(B[n], n % 2 ? l.en : l.pen, n % 2 ? {} : {v:pv}); } };
    q('#rp').onclick = play; q('#tt').onclick = e => { const h = q('.p-chat').classList.toggle('noth'); e.target.textContent = h ? 'ดูคำแปล' : 'ซ่อนคำแปล'; }; q('#pn2').onclick = () => { run++; next(); }; setTimeout(play, 350); }

  function learn(l){
    shell(`<div class="p-big">${kHtml(l.en)}</div><div class="p-th2">${esc(l.th)}</div><div class="row"><button type="button" class="pill" id="a1">${IC.play}ฟัง</button><button type="button" class="pill b" id="a2">${IC.play}ช้าๆ</button></div><small class="p-hint2">แตะที่คำ ฟังทีละคำและดูคำแปลได้</small><div class="cex"><b>ทำไมพูดแบบนี้</b><div>${esc(l.note || '')}</div></div>${l.alt && l.alt.length ? `<div class="p-alt"><small>พูดแบบนี้ก็ได้</small>${l.alt.slice(0, 2).map(a => `<div>${kHtml(a)}</div>`).join('')}</div>` : ''}<button type="button" class="big" id="pn2">พูดตามแล้ว ไปต่อ</button>`);
    const el = q('.p-big'); q('#a1').onclick = () => kSay(el, l.en); q('#a2').onclick = () => kSay(el, l.en, {slow:1}); q('#pn2').onclick = next; meet(l.en); save(); setTimeout(() => kSay(el, l.en), 300); }

  function build(l){ const W = l.en.split(' '), pool = shuf(W.map((w, n) => ({w, n}))); if (W.length > 2 && pool.every((p, n) => p.n === n)) pool.reverse(); const put = [];
    shell(`<h2>เรียงให้เป็นประโยค</h2><div class="p-th2">${esc(l.th)}</div><div class="p-line" id="ln"></div><div class="p-pool" id="pl"></div><button type="button" class="big" id="ck" disabled>ตรวจ</button>`);
    const clean = w => w.replace(/[.,!?]$/, ''); let lock = false;
    const draw = () => { q('#ln').innerHTML = put.map((n, j) => `<button type="button" data-o="${j}">${esc(clean(pool[n].w))}</button>`).join(''); q('#pl').innerHTML = pool.map((p, n) => `<button type="button" data-i="${n}" ${put.includes(n) ? 'class="u" disabled' : ''}>${esc(clean(p.w))}</button>`).join(''); q('#ck').disabled = put.length !== W.length;
      qa('#pl button').forEach(b => b.onclick = () => { if (lock) return; put.push(+b.dataset.i); buzz(8); say(clean(pool[+b.dataset.i].w)); draw(); }); qa('#ln button').forEach(b => b.onclick = () => { if (lock) return; put.splice(+b.dataset.o, 1); draw(); }); }; draw();
    q('#ck').onclick = () => { if (lock) return; lock = true; const u = put.map(n => pool[n].w), ok = u.map(clean).join(' ').toLowerCase() === W.map(clean).join(' ').toLowerCase(); qa('#ln button').forEach((b, j) => b.classList.add(clean(u[j]).toLowerCase() === clean(W[j]).toLowerCase() ? 'ok' : 'no')); q('#ck').remove(); mark(ok, l, 'build', 'w');
      sheet(ok, ok ? 'เรียงถูกแล้ว' : 'ลำดับยังไม่ตรง', `<div class="p-ans">${kHtml(l.en)}</div>${ok ? '' : '<small>เดี๋ยวได้ลองข้อนี้อีกครั้ง</small>'}`); kSay(q('.p-sheet .p-ans'), l.en); }; }

  function fast(l){ const wr = shuf(L.filter(x => x !== l).map(x => x.en).concat(others.slice(0, 2).map(x => x[0]))).filter(x => !(l.alt || []).includes(x)).slice(0, 2), op = shuf([l.en, ...wr]); let done = false;
    shell(`<h2>ตอบให้ทัน</h2><div class="p-b l in solo"><small>${esc(pk.who)}</small>${kHtml(l.pen)}</div><div class="p-time"><i></i></div><div class="opts">${op.map((o, n) => `<button type="button" data-o="${n}">${esc(o)}</button>`).join('')}</div>`);
    const fin = n => { if (done || dead) return; done = true; clearTimeout(tm); const ok = n != null && op[n] === l.en; qa('.opts button').forEach((b, j) => { b.disabled = true; if (op[j] === l.en) b.classList.add('ok'); else if (j === n) b.classList.add('no'); }); const t = q('.p-time i'); if (t) t.style.animationPlayState = 'paused'; mark(ok, l, 'fast', 'l');
      sheet(ok, ok ? 'ตอบทัน เยี่ยม' : n == null ? 'หมดเวลา ไม่เป็นไร' : 'ยังไม่ใช่ประโยคนี้', `<div class="p-ans">${esc(l.pth || '')}<br><b>${esc(l.en)}</b></div>`); };
    let tm = 0; qa('.opts button').forEach(b => b.onclick = () => fin(+b.dataset.o)); const here = i;
    kSay(q('.solo'), l.pen, {v:pv}).then(() => { if (done || dead || here !== i || !q('.p-time i')) return; q('.p-time i').classList.add('go'); tm = setTimeout(() => fin(null), 10000); }); }

  function speakQ(l){ let hl = 0, tries = 0, done = false;
    shell(`<h2>ถึงตาเธอพูด</h2>${l.pen ? `<div class="p-b l in solo"><small>${esc(pk.who)}</small>${kHtml(l.pen)}</div>` : ''}<p class="sub">ตอบเป็นภาษาอังกฤษว่า</p><div class="spth">${esc(l.th)}</div><div class="sph" id="hn"></div><div id="mc"></div><div class="p-wave" aria-hidden="true">${'<i></i>'.repeat(17)}</div><div class="row"><button type="button" class="pill g" id="ht">ขอคำใบ้</button><button type="button" class="pill g" id="sk">ดูเฉลย</button></div>`);
    if (l.pen) setTimeout(() => { if (!done && q('.solo')) kSay(q('.solo'), l.pen, {v:pv}); }, 300);
    const fin = (ok, r) => { if (done) return; done = true; clearInterval(quit.t); mark(ok, l, 'prac', 's'); O.spMark(l.en, ok); if (ok) said.add(l.en); meet(l.en); save();
      ['#mc', '.p-wave'].forEach(s => { const e = q(s); if (e) e.remove(); }); const rr = q('#ht') && q('#ht').parentElement; if (rr) rr.remove(); if (q('#rt')) q('#rt').remove();
      sheet(ok, ok ? 'พูดได้แล้ว' : 'ฟังเฉลยแล้วพูดตามอีกครั้ง', `<div class="p-ans">${kHtml(l.en)}</div>${r ? O.wordsHtml(r) + O.tipsHtml(r.tips || []) : ''}`); kSay(q('.p-sheet .p-ans'), l.en, {slow:!ok}); };
    q('#ht').onclick = () => { hl++; q('#hn').innerHTML = `<small>คำใบ้ขั้น ${hl}</small><div>${esc(O.hintOf(l.en, hl))}</div>`; if (hl >= 3) q('#ht').remove(); }; q('#sk').onclick = () => fin(false);
    const run = () => O.micCheck(q('#mc'), [l.en, ...(l.alt || [])], .72, r => { if (done) return; tries++; if (r.self) return fin(r.ok && hl < 3, r); if (r.ok && hl < 3) return fin(true, r); if (tries >= 2) return fin(false, r);
      if (q('#rt')) q('#rt').remove(); q('#mc').insertAdjacentHTML('afterend', `<div class="cex" id="rt"><b>${r.ok ? 'พูดได้แล้ว ลองอีกครั้งโดยไม่ดูเฉลย' : 'เกือบแล้ว ลองอีกครั้ง'}</b><div>แอปได้ยินว่า "${esc(r.heard || '')}"</div>${(r.tips || []).map(t => `<div>${esc(t)}</div>`).join('')}</div>`); if (r.ok && q('#hn')) { q('#hn').innerHTML = ''; hl = 0; } run(); });
    run(); wave(); }
  function wave(){ clearInterval(quit.t); let an = null, buf = null, st0 = null; quit.t = setInterval(() => { const w = q('.p-wave'); if (!w) { clearInterval(quit.t); return; } const rec = !!q('#mc .mic.rec'); w.classList.toggle('on', rec); if (!rec) { an = null; return; }
    if (REC && REC.st !== st0) { try { let W = window; try { if (window.top.__lessonAC) W = window.top; } catch(e){} const A = W.__lessonAC || (window.__pac = window.__pac || new (window.AudioContext || window.webkitAudioContext)()); an = A.createAnalyser(); an.fftSize = 64; A.createMediaStreamSource(REC.st).connect(an); buf = new Uint8Array(an.frequencyBinCount); st0 = REC.st; } catch(e){ an = null; } }
    if (an) an.getByteFrequencyData(buf); [...w.children].forEach((b, n) => { const m = Math.abs(n - 8); b.style.height = (an ? 5 + buf[m + 1] / 255 * 34 : 6 + Math.random() * (26 - m * 2)) + 'px'; }); }, 90); }

  function finishL(){ quit(); const min = Math.max(1, Math.min(30, Math.round((Date.now() - T0) / 6e4))), t = dk(new Date()), d = G.days[t] = G.days[t] || {m:0, ok:0, tot:0, n:0}; d.m += min; d.ok += score.ok; d.tot += score.tot; d.n++;
    Object.keys(G.days).slice(0, -120).forEach(k => delete G.days[k]); const pc = score.tot ? Math.round(score.ok / score.tot * 100) : 100; const o = G.dp[pk.id] || {b:0}; G.dp[pk.id] = {t:Date.now(), b:Math.max(o.b, pc)}; O.csave(); const c = finish('pro.' + today()); practiced(); save();
    const can = L.filter(l => said.has(l.en)), not = L.filter(l => !said.has(l.en));
    app().innerHTML = `<div class="p-end">${O.chomp(pc >= 70 ? 'proud' : 'love', 120)}<h1>${can.length === L.length ? 'วันนี้พูดได้ครบทุกประโยค' : can.length ? `วันนี้พูดเองได้ ${can.length} ประโยค` : 'จบบทแล้ว วันนี้ได้ฟังเยอะขึ้น'}</h1>
      <div class="p-3"><div><b>${min}</b><small>นาที</small></div><div><b>${pc}%</b><small>ตอบถูก</small></div><div><b>${streak()}</b><small>วันติดกัน</small></div></div>
      ${can.length ? `<div class="p-can"><small>ใช้หน้างานได้เลย</small>${can.map(l => `<div>${ix('check', 18)}<span><b>${esc(l.en)}</b>${esc(l.th)}</span></div>`).join('')}</div>` : ''}${not.length ? `<div class="p-can no"><small>พรุ่งนี้ครูชมพูจะถามอีกครั้ง</small>${not.map(l => `<div>${ix('recall', 18)}<span><b>${esc(l.en)}</b>${esc(l.th)}</span></div>`).join('')}</div>` : ''}
      ${c ? '<p class="p-coin">ได้ 10 เหรียญเกมการ์ด</p>' : ''}<button type="button" class="big" id="bk">เสร็จแล้ว</button><button type="button" class="big g" id="ag">เรียนต่ออีกบท</button></div>`;
    if (pc >= 70) party(); O.hideDock(); q('#bk').onclick = () => { setTab('today'); home(); }; q('#ag').onclick = () => lesson(nextPack()); window.scrollTo(0, 0); }
  document.body.classList.add('in-pro'); O.hideDock(); next();
}
function party(){ if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; const c = document.createElement('div'); c.className = 'p-cf'; c.innerHTML = Array.from({length:30}, (_, i) => `<i style="left:${Math.random() * 100}%;--d:${(1.4 + Math.random() * 1.3).toFixed(2)}s;background:${['#E0558F','#8CC8F2','#F2C14E','#9ED7B5'][i % 4]}"></i>`).join(''); document.body.appendChild(c); setTimeout(() => c.remove(), 3000); }

/* ---------- สมุดเสียง: เทียบเสียงวันแรกกับล่าสุด (IndexedDB ในเครื่อง) ---------- */
const VT = 'Hello. Please take the train going to Min Buri. It takes about ten minutes. Have a nice day.';
const idb = () => new Promise((ok, no) => { const r = indexedDB.open('dutyEngVoice', 1); r.onupgradeneeded = () => r.result.createObjectStore('v'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const vdb = (m, f) => idb().then(d => new Promise((ok, no) => { const r = f(d.transaction('v', m).objectStore('v')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const vGet = k => vdb('readonly', s => s.get(k)).catch(() => null), vPut = (k, v) => vdb('readwrite', s => s.put(v, k)), vDel = k => vdb('readwrite', s => s.delete(k));
async function voiceBox(el){ const a = await vGet('first'), b = await vGet('last'); if (!document.contains(el)) return; const src = x => URL.createObjectURL(new Blob([x.buf], {type:x.type}));
  el.innerHTML = `<div class="m-h"><h3>สมุดเสียงของฉัน</h3><small>ฟังเองว่าเก่งขึ้นไหม</small></div><p class="sub">อ่านข้อความเดิมทุกสัปดาห์ แล้วเทียบกับวันแรก เสียงเก็บในเครื่องนี้ ไม่ส่งไปไหน</p><div class="m-read">${kHtml(VT)}</div>
    ${a ? `<div class="m-v"><small>วันแรก ${dTh(a.t)}</small><audio controls src="${src(a)}"></audio></div>` : ''}${b ? `<div class="m-v"><small>ล่าสุด ${dTh(b.t)}</small><audio controls src="${src(b)}"></audio></div>` : ''}
    ${canRec ? `<button type="button" class="big b" id="vr">${a ? 'อัดเสียงวันนี้' : 'อัดเสียงวันแรกของฉัน'}</button>` : '<p class="sub">เครื่องนี้อัดเสียงไม่ได้ ลองเปิดแอปผ่าน Safari หรือ Chrome</p>'}<div class="row">${`<button type="button" class="pill" id="vh">${IC.play}ฟังตัวอย่าง</button>`}${a ? '<button type="button" class="pill g" id="vx">ลบแล้วเริ่มใหม่</button>' : ''}</div><p class="sub" id="ve"></p>`;
  el.querySelector('#vh').onclick = () => kSay(el.querySelector('.m-read'), VT); const x = el.querySelector('#vx'); if (x) x.onclick = async () => { if (!x.dataset.a) { x.dataset.a = 1; x.textContent = 'กดอีกครั้งเพื่อลบเสียงทั้งหมด'; return; } await vDel('first'); await vDel('last'); voiceBox(el); };
  const r = el.querySelector('#vr'); if (!r) return; let on = false, wait = false;
  r.onclick = async () => { if (wait) return; wait = true; try { if (!on) { await recStart(); on = true; r.classList.add('rec'); r.textContent = 'กำลังอัด อ่านจบแล้วกดหยุด'; } else { const u = await recStop(); on = false; const bl = await (await fetch(u)).blob(), v = {buf:await bl.arrayBuffer(), type:bl.type, t:Date.now()}; await vPut(a ? 'last' : 'first', v); voiceBox(el); } } catch(e) { on = false; r.classList.remove('rec'); r.textContent = 'ลองอัดอีกครั้ง'; el.querySelector('#ve').textContent = `อัดเสียงไม่ได้ ลองอนุญาตไมค์ก่อน (${(e && e.name) || 'ไม่ทราบสาเหตุ'})`; } wait = false; }; }

/* ---------- หน้าแรก 4 แท็บ ---------- */
const TABS = [['today','วันนี้'],['path','เส้นทาง'],['prac','ฝึกเพิ่ม'],['me','ผลของฉัน']];
let tab = 'today'; try { tab = sessionStorage.getItem('dutyEngTab') || 'today'; } catch(e){}
const setTab = t => { tab = t; try { sessionStorage.setItem('dutyEngTab', t); } catch(e){} };
function week(){ const d = new Date(), w = ['อา','จ','อ','พ','พฤ','ศ','ส']; return `<div class="t-wk">${Array.from({length:7}, (_, j) => { const x = new Date(d); x.setDate(d.getDate() - 6 + j); const on = P.days.includes(dk(x)); return `<span class="${on ? 'on' : ''}${j === 6 ? ' td' : ''}"><i>${on ? ix('check', 15) : ''}</i><small>${w[x.getDay()]}</small></span>`; }).join('')}</div>`; }
function todayHtml(){ const pk = nextPack(), t = G.days[dk(new Date())], due = Math.min(3, O.spDue().length), n = Object.keys(G.dp).length + 1;
  return `<div class="t-hi"><span>${O.chomp(streak() >= 3 ? 'proud' : 'hi', 78)}</span><div><h1 data-cd="1">${t ? 'วันนี้เรียนแล้ว เก่งมาก' : 'พร้อมเรียนกันหรือยัง'}</h1><p class="sub">${O.greet()}</p></div></div>${week()}
    ${pk ? `<section class="t-les">${pk.pic ? `<span class="t-pic">${pic(pk.pic)}</span>` : ''}<small>${t ? 'บทต่อไป' : 'บทเรียนวันนี้'} บทที่ ${n}${pk.brief ? ` จาก Brief ${esc(pk.brief)}` : ''}</small><h2>${esc(pk.t)}</h2><p>เรียนจบแล้วจะพูดได้ว่า</p><ul>${pk.L.map(l => `<li>${esc(l.th)}</li>`).join('')}</ul><div class="t-st">${PH.filter(p => p[0] !== 'recall' || due).map(p => `<span>${ix(p[0], 18)}<em>${p[1]}</em></span>`).join('')}</div><button type="button" class="big" id="tgo">${t ? 'เรียนต่ออีกบท' : 'เริ่มเรียน ประมาณ 8 นาที'}</button></section>` : ''}
    <button type="button" class="t-place" id="tpl">${(P.pl || {})[TR.id] != null ? `ระดับของเธอตอนนี้ ระดับ ${(P.pl[TR.id] || 0) + 1}` : 'ยังไม่รู้ระดับตัวเอง วัดระดับ 5 นาที'}</button>`; }
function meHtml(){ const d = new Date(), D = Array.from({length:7}, (_, j) => { const x = new Date(d); x.setDate(d.getDate() - 6 + j); return {l:['อา','จ','อ','พ','พฤ','ศ','ส'][x.getDay()], m:(G.days[dk(x)] || {}).m || 0}; }), mx = Math.max(10, ...D.map(x => x.m)), tot = D.reduce((s, x) => s + x.m, 0);
  const sc = (window.ENG_SCENES || []), ok = s => (G.dp[s.id] && G.dp[s.id].b >= 70) || O.scBest(s.id) >= 80;
  return `<section class="m-c m-top"><div><b>${O.spGot()}</b><small>ประโยคที่พูดเองได้<br>ผ่านการทวน 3 รอบ</small></div><div><b>${Object.keys(G.dp).length}</b><small>บทที่เรียนจบ</small></div><div><b>${streak()}</b><small>วันติดกัน</small></div></section>
    <section class="m-c"><div class="m-h"><h3>เวลาเรียน 7 วัน</h3><small>รวม ${tot} นาที</small></div><div class="m-bar">${D.map(x => `<div><em>${x.m || ''}</em><i style="height:${x.m ? Math.max(6, x.m / mx * 70) : 3}px" class="${x.m ? 'on' : ''}"></i><small>${x.l}</small></div>`).join('')}</div></section>
    <section class="m-c"><div class="m-h"><h3>เจอเรื่องนี้หน้างาน ฉันพูดได้</h3><small>${sc.filter(ok).length}/${sc.length}</small></div><div class="m-can">${sc.map(s => `<div class="${ok(s) ? 'on' : ''}"><i>${ok(s) ? ix('check', 14) : ''}</i>${esc(s.t)}</div>`).join('')}</div></section><section class="m-c" id="vbx"></section>`; }
function layout(){ const A = app(); if (!A.querySelector('.tabs2')) return; const kids = [...A.children], pane = {}; TABS.forEach(([k]) => { pane[k] = document.createElement('div'); pane[k].className = 'pane'; pane[k].dataset.p = k; });
  let sec = 'prac', lvd = null; const vb = A.querySelector('#vSel'), cur = {};
  kids.forEach(e => { const c = e.classList;
    if (c.contains('chero') || c.contains('stats') || e.tagName === 'H1' || (c.contains('sub') && !lvd && sec === 'prac' && !pane.prac.children.length)) { e.remove(); return; }
    if (c.contains('spcard') || c.contains('scwrap')) return pane.prac.append(e); if (c.contains('plan')) { cur.plan = e; return; } if (c.contains('cweak')) { cur.weak = e; return; } if (c.contains('mis')) return pane.today.append(e); if (c.contains('tabs2') || c.contains('place')) return pane.path.append(e); if (c.contains('foot')) { cur.foot = e; return; }
    if (c.contains('lvh')) { const isLv = /^ระดับ/.test(e.textContent); if (isLv) { sec = 'path'; lvd = document.createElement('details'); lvd.className = 'lvd'; const s = document.createElement('summary'); s.append(e); lvd.append(s); pane.path.append(lvd); if (e.querySelector('.rec')) lvd.open = true; return; } sec = 'prac'; lvd = null; }
    if (sec === 'path' && lvd) { if (c.contains('lvbar')) return lvd.firstElementChild.append(e); if (c.contains('tip') && !lvd.contains(e) && lvd.querySelector('.lvt')) return pane.path.append(e); return lvd.append(e); } pane[sec].append(e); });
  if (!pane.path.querySelector('.lvd[open]')) { const f = pane.path.querySelector('.lvd'); if (f) f.open = true; }
  pane.today.insertAdjacentHTML('afterbegin', todayHtml()); const h = document.createElement('div'); h.innerHTML = '<h1 data-cd="1" class="pt">ฝึกเพิ่มตามที่อยากได้</h1>'; pane.prac.prepend(h.firstChild); if (cur.plan) pane.prac.append(cur.plan);
  pane.path.insertAdjacentHTML('afterbegin', '<h1 data-cd="1" class="pt">เส้นทางจากศูนย์ถึงโปร</h1>'); pane.me.innerHTML = '<h1 data-cd="1" class="pt">ผลของฉัน</h1>' + meHtml(); if (cur.weak) pane.me.insertBefore(cur.weak, pane.me.querySelector('#vbx')); if (vb) { const p = document.createElement('p'); p.style.textAlign = 'center'; p.append(vb); pane.me.append(p); } if (cur.foot) pane.me.append(cur.foot);
  A.replaceChildren(...TABS.map(([k]) => pane[k])); const nav = document.createElement('nav'); nav.className = 'p-nav'; nav.innerHTML = TABS.map(([k, n]) => `<button type="button" data-tb="${k}">${ix(k)}<span>${n}</span></button>`).join(''); A.append(nav);
  const show = k => { setTab(k); TABS.forEach(([x]) => pane[x].hidden = x !== k); nav.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.tb === k ? 'page' : 'false')); if (k === 'me' && !pane.me.dataset.v) { pane.me.dataset.v = 1; voiceBox(pane.me.querySelector('#vbx')); } };
  nav.querySelectorAll('button').forEach(b => b.onclick = () => { stopSay(); show(b.dataset.tb); window.scrollTo(0, 0); }); show(tab);
  const g = q('#tgo'); if (g) g.onclick = () => lesson(nextPack()); const tp = q('#tpl'); if (tp) tp.onclick = place; }
const css = document.createElement('style'); css.textContent = `
.pane[hidden]{display:none}.pt{font-size:23px!important;margin:6px 2px 12px!important}
.p-nav{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;justify-content:center;gap:2px;padding:7px 8px calc(7px + env(safe-area-inset-bottom,0px));background:rgba(255,255,255,.94);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:1px solid var(--line)}
.p-nav button{flex:1;max-width:140px;min-height:50px;border:0;background:none;border-radius:16px;display:grid;place-items:center;gap:1px;color:var(--ink2);font-size:12px;font-weight:600;padding:5px 2px}.p-nav button[aria-current=page]{background:var(--pink2);color:var(--pinkd)}
.t-hi{display:flex;align-items:center;gap:10px;margin:4px 0 8px}.t-hi>span{flex:none}.t-hi h1{font-size:22px;margin:0 0 2px;line-height:1.35}
.t-wk{display:flex;justify-content:space-between;margin:4px 4px 14px}.t-wk span{display:grid;justify-items:center;gap:3px}.t-wk i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:#F3EAE2;color:#fff}.t-wk .on i{background:var(--ok)}.t-wk .td i{box-shadow:0 0 0 2px var(--bg),0 0 0 4px var(--pink)}.t-wk small{font-size:12px;color:var(--ink2)}
.t-les{position:relative;overflow:hidden;border-radius:26px;padding:20px 18px 16px;color:#fff;background:linear-gradient(150deg,#C93F7B,#8E3F9E 58%,#3F78BD);box-shadow:0 12px 28px rgba(142,63,158,.25)}
.t-les>small{font-size:13px;font-weight:600;color:#FFE3EF}.t-les h2{font-size:25px;line-height:1.35;margin:2px 84px 10px 0}.t-les p{margin:0 0 4px;font-size:13.5px;color:#FFE3EF}.t-les ul{margin:0 0 14px;padding:0;list-style:none;display:grid;gap:5px}.t-les li{font-size:15px;font-weight:600;line-height:1.45;padding-left:14px;position:relative}.t-les li:before{content:'';position:absolute;left:0;top:.6em;width:6px;height:6px;border-radius:50%;background:#FFD66B}
.t-pic{position:absolute;right:14px;top:16px;background:#fff;border-radius:22px;padding:7px}.t-pic .pic{width:58px;height:58px;margin:0;background:none;border:0}.t-pic svg{width:100%;height:100%}
.t-st{display:flex;gap:4px;margin-bottom:14px}.t-st span{flex:1;display:grid;justify-items:center;gap:4px;background:rgba(255,255,255,.14);border-radius:14px;padding:8px 2px}.t-st em{font-style:normal;font-size:11px;white-space:nowrap}
.t-les .big{background:#fff;color:#8A2560;box-shadow:0 4px 0 rgba(40,0,50,.25);margin:0;font-size:18px}
.t-place{width:100%;border:1.5px solid var(--line);background:var(--card);border-radius:16px;padding:12px;margin:12px 0 0;font-size:14.5px;font-weight:600;color:var(--blued)}
.lvd{border:1.5px solid var(--line);background:var(--card);border-radius:20px;margin:10px 0;padding:0 12px}.lvd summary{list-style:none;cursor:pointer;padding:13px 0}.lvd summary::-webkit-details-marker{display:none}.lvd .lvh{margin:0 0 8px}.lvd .lvbar{margin:0}.lvd[open]{padding-bottom:10px}.lvd .unit{border-color:transparent;background:var(--bg)}
.in-pro .p-nav{display:none}
.p-top{display:flex;align-items:center;gap:10px;padding:2px 0 10px}.p-x{width:42px;height:42px;flex:none;border:0;border-radius:14px;background:#F1ECE6;display:grid;place-items:center}.p-seg{flex:1;display:flex;gap:4px}.p-seg i{height:9px;border-radius:9px;background:#EFE3D9;overflow:hidden}.p-seg s{display:block;height:100%;background:linear-gradient(90deg,var(--pink),#F07FAF);border-radius:9px;transition:width .35s}
.p-combo{font-size:12px;font-weight:700;color:#8A5A00;background:#FFE7A8;border-radius:99px;padding:4px 10px;white-space:nowrap;animation:ppop .35s}@keyframes ppop{0%{transform:scale(.6)}70%{transform:scale(1.1)}}
.p-ask{background:#FFF3E2;color:#8A4B08;border-radius:12px;padding:8px 12px;font-size:13.5px;text-align:center;margin-bottom:8px}
.p-stage{text-align:center;animation:pin .28s ease;padding-bottom:210px}@keyframes pin{from{opacity:0;transform:translateX(22px)}}
.p-stage h2{font-size:23px;margin:6px 0 4px;line-height:1.35}.p-lab{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:var(--blued);background:var(--blue2);border-radius:99px;padding:5px 13px}
.p-card{position:relative;margin:18px auto 8px;max-width:360px;min-height:220px;border-radius:28px;background:var(--card);border:1.5px solid var(--line);box-shadow:0 14px 34px rgba(90,40,80,.13);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:26px 20px;touch-action:pan-y;cursor:grab;transition:transform .28s,opacity .28s;user-select:none;-webkit-user-select:none}.p-card.fr{transform:translateX(120%) rotate(14deg)!important;opacity:0}.p-card.fl{transform:translateX(-120%) rotate(-14deg)!important;opacity:0}.p-card .hid{display:none}
.p-th{font-size:22px;font-weight:700;color:var(--pinkd);line-height:1.45}.p-en{font-size:22px;font-weight:700;line-height:1.45}.p-hint,.p-hint2{font-size:13px;color:var(--ink2);display:block}.p-hint2{margin-top:8px}
.p-st{position:absolute;top:14px;font-weight:700;font-size:15px;border-radius:10px;padding:3px 12px;opacity:0;transition:opacity .15s}.p-st.y{left:14px;color:var(--ok);border:2px solid var(--ok)}.p-st.n{right:14px;color:#A3500E;border:2px solid #E09A4A}.gy .p-st.y,.gn .p-st.n{opacity:1}.p-two .pill{flex:1;max-width:170px;justify-content:center;min-height:48px}.p-two .pill:disabled{opacity:.4}
.k-w{position:relative;border-radius:7px;padding:0 1px;transition:background .12s;cursor:pointer}.k-w.on{background:#FFE08A;box-shadow:0 0 0 2px #FFE08A}.k-tip{position:absolute;left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);background:#3A3340;color:#fff;font-size:13.5px;font-weight:500;line-height:1.4;border-radius:10px;padding:5px 11px;white-space:nowrap;z-index:60}
.p-chat{display:grid;gap:9px;margin:14px 0 6px}.p-b{max-width:86%;border-radius:20px;padding:10px 14px;text-align:left;font-size:17px;font-weight:600;line-height:1.5;opacity:.22;transition:opacity .3s}.p-b.in{opacity:1}.p-b small{display:block;font-size:12px;font-weight:600;opacity:.75}.p-b em{display:block;font-style:normal;font-weight:400;font-size:13.5px;opacity:.85}.p-b.l{justify-self:start;background:#EEE9F8;color:#3B2F57;border-bottom-left-radius:6px}.p-b.r{justify-self:end;background:var(--pink2);color:#7E1A46;border-bottom-right-radius:6px}.noth em{display:none}.p-b.solo{max-width:none;margin:12px 0}
.p-ctl{display:flex;gap:8px;justify-content:center;margin:10px 0}.p-big{font-size:30px;font-weight:700;line-height:1.45;margin:22px 0 6px}.p-th2{font-size:18px;color:var(--pinkd);font-weight:600;line-height:1.5}.p-stage .cex{margin:14px 0;font-size:14.5px}.p-alt{text-align:left;font-size:15.5px;margin:0 0 14px;padding:0 4px}.p-alt small{color:var(--ink2)}
.p-line{min-height:112px;margin:16px 0 14px;padding:10px;border-radius:20px;border:2px dashed #DCCBE0;background:#fff;display:flex;flex-wrap:wrap;gap:8px;align-content:flex-start}.p-pool{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:16px}.p-line button,.p-pool button{border:1.5px solid #DAD0E4;background:#fff;border-radius:13px;padding:10px 14px;font-size:18px;font-weight:600;box-shadow:0 3px 0 #E4DAEC;min-height:46px}.p-pool .u{opacity:.18}.p-line .ok{background:var(--ok2);border-color:var(--ok);box-shadow:none}.p-line .no{background:#FFE9D6;border-color:#E09A4A;box-shadow:none}
.p-time{height:8px;border-radius:8px;background:#EFE3D9;overflow:hidden;margin:4px 0 0}.p-time i{display:block;height:100%;background:var(--blue);border-radius:8px}.p-time i.go{animation:ptm 10s linear forwards}@keyframes ptm{to{width:0;background:#E08A3C}}.p-time i{width:100%}
.p-stage .opts button:disabled{color:inherit;opacity:1}
.p-wave{display:flex;align-items:center;justify-content:center;gap:4px;height:42px;opacity:0;transition:opacity .2s}.p-wave.on{opacity:1}.p-wave i{width:5px;height:6px;border-radius:5px;background:var(--pink);transition:height .09s}
.p-sheet{position:fixed;left:0;right:0;bottom:0;z-index:70;border-radius:26px 26px 0 0;padding:14px 16px calc(14px + env(safe-area-inset-bottom,0px));animation:pup .26s cubic-bezier(.2,.9,.3,1.1);box-shadow:0 -10px 30px rgba(60,20,60,.14);max-height:72vh;overflow:auto}@keyframes pup{from{transform:translateY(100%)}}.p-sheet.ok{background:#E2F6EA}.p-sheet.no{background:#FFF1DE}
.p-sin{max-width:592px;margin:0 auto;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center}.p-sb>b{font-size:19px}.ok .p-sb>b{color:#1B6F43}.no .p-sb>b{color:#94500D}.p-sb small{font-size:13px;color:#6E6170}.p-ans{font-size:17px;font-weight:600;line-height:1.5}.p-sin .big{grid-column:1/-1;margin:10px 0 0}.p-sheet.ok .big{background:var(--ok);box-shadow:0 3px 0 #1F7547}.p-sheet.no .big{background:#C9731F;box-shadow:0 3px 0 #96530F}
.p-end{text-align:center;padding:10px 0 20px}.p-end h1{font-size:25px;line-height:1.4;margin:8px 0 14px}.p-3{display:flex;gap:8px;margin-bottom:14px}.p-3 div{flex:1;background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:12px 4px}.p-3 b{display:block;font-size:25px;color:var(--pinkd)}.p-3 small{color:var(--ink2);font-size:13px}
.p-can{background:#E9F7EF;border-radius:20px;padding:14px;text-align:left;margin-bottom:10px}.p-can.no{background:#FFF4E4}.p-can>small{font-weight:700;color:#1B6F43}.p-can.no>small{color:#94500D}.p-can div{display:flex;gap:10px;margin-top:9px;font-size:14px;color:var(--ink2)}.p-can svg{flex:none;margin-top:3px;color:var(--ok)}.p-can.no svg{color:#C9731F}.p-can b{display:block;color:var(--ink);font-size:16px}.p-coin{color:var(--ok);font-weight:700}
.m-c{background:var(--card);border:1.5px solid var(--line);border-radius:22px;padding:15px;margin:0 0 12px}.m-top{display:flex;gap:6px;text-align:center}.m-top div{flex:1}.m-top b{display:block;font-size:30px;color:var(--pinkd);line-height:1.25}.m-top small{font-size:12.5px;color:var(--ink2);display:block;line-height:1.45}.m-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:8px}.m-h h3{margin:0;font-size:17px}.m-h small{color:var(--ink2);font-size:13px;white-space:nowrap}
.m-bar{display:flex;align-items:flex-end;gap:8px;height:112px}.m-bar div{flex:1;display:grid;justify-items:center;gap:3px;align-content:end}.m-bar i{width:100%;max-width:34px;border-radius:9px;background:#EFE3D9}.m-bar i.on{background:linear-gradient(180deg,#F07FAF,var(--pink))}.m-bar em{font-style:normal;font-size:12px;font-weight:700}.m-bar small{font-size:12px;color:var(--ink2)}
.m-can{display:grid;gap:9px}.m-can div{display:flex;align-items:center;gap:10px;font-size:15px;color:var(--ink2)}.m-can i{width:23px;height:23px;flex:none;border-radius:50%;background:#EFE3D9;display:grid;place-items:center;color:#fff}.m-can .on{color:var(--ink);font-weight:600}.m-can .on i{background:var(--ok)}
.m-read{font-size:17px;font-weight:600;line-height:1.6;background:var(--blue2);color:#1F4D7A;border-radius:14px;padding:11px 13px;margin:10px 0}.m-v{margin:8px 0}.m-v small{font-size:13px;color:var(--ink2)}.m-v audio{width:100%;display:block}#vr.rec{background:var(--bad);box-shadow:none;animation:pulse 1.2s infinite}.cweak{margin:0 0 12px!important}
.p-cf{position:fixed;inset:0;pointer-events:none;z-index:90;overflow:hidden}.p-cf i{position:absolute;top:-14px;width:8px;height:13px;border-radius:2px;animation:pcf var(--d) ease-in forwards}@keyframes pcf{to{transform:translateY(105vh) rotate(540deg)}}
@media (prefers-reduced-motion: reduce){.p-stage,.p-sheet,.p-combo{animation:none}}
`; document.head.appendChild(css);
O.packs = () => packIds().map(packBy); O.lesson = lesson;
const h0 = home; home = function(){ document.body.classList.remove('in-pro'); qa('.p-sheet').forEach(x => x.remove()); const r = h0.apply(this, arguments); layout(); O.hideDock(); return r; };
if (!q('.cwel')) home();
})();
