/* ภาพใหญ่ของสัตว์เลี้ยงแบบมีลมหายใจ: หายใจ กะพริบตา หันหัวตามนิ้ว หูกระดิก หางขยับ ขนยุบตามมือที่ลูบ
   ใช้การ์ดจอบิดภาพนิ่งหนึ่งภาพ ถ้าเครื่องไหนไม่รองรับก็กลับไปใช้ภาพเดิมเอง (โหลดก่อน petcare.js) */
(function(){
'use strict';
const VS = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
/* พิกัด v 0-1 ของภาพ y ลงล่าง A = สัดส่วนกว้างต่อสูง */
const FS = `precision highp float;varying vec2 v;uniform sampler2D a,b;uniform float A,br,bl,tw,e1,e2,sq,hr;uniform vec4 bx,hd,ta,pr;uniform vec2 hm,nk,pd,cr;
float g(vec2 d,float r){return exp(-dot(d,d)/(r*r));}
void main(){vec2 q=v;q.x*=A;
 float hw=smoothstep(nk.y+hd.z*.55,nk.y-hd.z*.35,q.y)*smoothstep(hd.z*2.3,hd.z*1.35,length(q-hd.xy));
 vec2 n=nk;float an=hr*hw;vec2 r=q-n;float c=cos(an),s=sin(an);q=n+vec2(c*r.x+s*r.y,-s*r.x+c*r.y);q-=hm*hw;
 float bw=smoothstep(bx.w,bx.w-.10,q.y)*(1.-hw*.75);
 q.x-=(q.x-cr.x)*br*g((q-cr)*vec2(1.,.8),(bx.w-bx.y)*.48)*bw;
 q.y+=(bx.w-q.y)*br*.42*bw;
 float el=smoothstep(hd.y-hd.z*.55,hd.y-hd.z*1.15,q.y)*hw;
 q.x+=el*(e1*step(q.x,hd.x)+e2*step(hd.x,q.x))*hd.z*.16;
 q.y-=el*(abs(e1)*step(q.x,hd.x)+abs(e2)*step(hd.x,q.x))*hd.z*.05;
 float tl=g((q-ta.xy)*vec2(1.,1.25),ta.z);q.y+=tl*tw*ta.w;q.x+=tl*tw*ta.w*.35;
 vec2 d=q-pr.xy;float pg=g(d,pr.w);q-=pd*pg*pr.z;q-=d*pg*pr.z*.10;
 q.y+=(bx.w-q.y)*sq;
 vec2 u=vec2(q.x/A,q.y);vec4 o=mix(texture2D(a,u),texture2D(b,u),bl);
 float f=pg*pr.z;float ld=dot(d,pd)/(pr.w*(length(pd)+.004));o.rgb*=1.+f*(.07-.20*smoothstep(-.1,.9,ld));
 gl_FragColor=u.x<0.||u.x>1.||u.y<0.||u.y>1.?vec4(0.):o;}`;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* หาหัว ตัว หาง จากขอบภาพจริง ใช้ได้กับทุกพันธุ์ */
function read(src){ const w = 99, h = Math.round(99 * src.height / src.width), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', {willReadFrequently: true}); g.drawImage(src, 0, 0, w, h); const D = g.getImageData(0, 0, w, h).data, at = (x, y) => D[(y * w + x) * 4 + 3] > 90; let x0 = w, x1 = 0, y0 = h, y1 = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (at(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 <= x0) return null;
  const H = y1 - y0 + 1, row = y => { let a = -1, b = -1; for (let x = 0; x < w; x++) if (at(x, y)) { if (a < 0) a = x; b = x; } return [a, b]; };
  /* คอคือแถวที่แคบสุดใต้หัว ถ้าไม่มีคอชัดใช้สัดส่วนกลาง */
  let hx = 0, hn = 0, wm = 0; for (let y = y0 + Math.round(H * .12); y < y0 + H * .34; y++) { const [a, b] = row(y); if (a < 0) continue; hx += (a + b) / 2; hn++; wm = Math.max(wm, b - a); } hx /= hn || 1; const hw = Math.min(wm, H * .52), hy = y0 + H * .23; let ny = y0 + H * .40, bw = 1e9; for (let y = Math.round(y0 + H * .34); y < y0 + H * .5; y++) { const [a, b] = row(y), k = b - a; if (k < bw) { bw = k; ny = y; } }
  let bx = 0, bn = 0; for (let y = Math.round(y0 + H * .55); y < y0 + H * .86; y++) for (let x = 0; x < w; x++) if (at(x, y)) { bx += x; bn++; } bx /= bn || 1; const A = w / h, X = v => v / h, Y = v => v / h, [ta] = row(Math.round(y1 - H * .06));
  return {A, box: [X(x0), Y(y0), X(x1 + 1), Y(y1 + 1)], head: [X(hx), Y(hy), Math.max(.06, X(hw / 2))], neck: [X(hx * .85 + bx * .15), Y(ny)], body: [X(bx), Y(y0 + H * .68)], tail: [X(ta + H * .10), Y(y1 - H * .07), H / h * .16]}; }
/* el กล่องที่จะใส่ภาพ open/shut เป็น canvas หรือ img ขนาดเท่ากัน คืนตัวควบคุม หรือ null ถ้าเครื่องไม่รองรับ */
function mount(el, open, shut, o = {}){ const M = read(open); if (!M) return null; const cv = document.createElement('canvas'), W = Math.min(792, open.width), H = Math.round(W * open.height / open.width); cv.width = W; cv.height = H; cv.className = 'plv'; let gl = null; try { gl = cv.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power'}); } catch(e){} if (!gl) return null;
  const mk = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x; }, P = gl.createProgram(); gl.attachShader(P, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(P, mk(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { if (window.console) console.warn('petlive', gl.getProgramInfoLog(P)); return null; } gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const lp = gl.getAttribLocation(P, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const U = {}, u = n => U[n] || (U[n] = gl.getUniformLocation(P, n)), tex = (i, s) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v)); return t; };
  tex(0, open); tex(1, shut || open); gl.uniform1i(u('a'), 0); gl.uniform1i(u('b'), 1); gl.uniform1f(u('A'), M.A); gl.uniform4f(u('bx'), ...M.box); gl.uniform4f(u('hd'), ...M.head, 0); gl.uniform2f(u('nk'), ...M.neck); gl.uniform2f(u('cr'), ...M.body); gl.viewport(0, 0, W, H); gl.disable(gl.BLEND);
  const K = o.kind || 'cat', T = {hx: 0, hy: 0, r: 0, bl: 0, pr: 0, sq: 0, tw: 0, e1: 0, e2: 0}, G = {hx: 0, hy: 0, r: 0, pr: 0, close: 0, joy: .4, mad: 0}, pt = {x: 0, y: 0, dx: 0, dy: 0}; let on = true, raf = 0, last = 0, t0 = performance.now(), nb = 900, bs = -1, nl = 1600, ne = 2200, es = -1, ew = 0, ph = 0, held = 0, n = 0, sm = 0, low = 0;
  const L = M.head[2], ez = (k, v, s, dt) => { T[k] += (v - T[k]) * (1 - Math.exp(-dt * s)); }, br = t => { const p = t % 1; return p < .42 ? .5 - .5 * Math.cos(p / .42 * Math.PI) : .5 + .5 * Math.cos((p - .42) / .58 * Math.PI); };
  function frame(now){ if (!on) return; raf = requestAnimationFrame(frame); if (!cv.isConnected) { if (now - t0 > 4000) stop(); return; } if (document.hidden) { last = now; return; } const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; const t = now - t0;
    /* กะพริบตา และหรี่ตาช้าๆ ตอนมีความสุข */
    let lid = G.close; if (bs < 0 && t > nb) bs = t; if (bs >= 0) { const q = (t - bs) / (G.joy > .7 ? 620 : 210); lid = Math.max(lid, q < 1 ? Math.sin(Math.PI * Math.min(1, q)) * 1.35 : 0); if (q >= 1) { bs = -1; nb = t + 1500 + Math.random() * 3600; } } ez('bl', Math.min(1, lid), G.close ? 9 : 34, dt);
    /* มองไปรอบๆ เองเวลาไม่มีมือ */
    if (!held && t > nl) { const c = Math.random(); G.hx = c < .4 ? 0 : (Math.random() - .5) * L * .34; G.hy = c < .4 ? 0 : (Math.random() - .5) * L * .16; G.r = c < .4 ? 0 : (Math.random() - .5) * (Math.random() < .3 ? .22 : .09); nl = t + 1100 + Math.random() * 2600; }
    ez('hx', G.hx, held ? 7 : 3.4, dt); ez('hy', G.hy, held ? 7 : 3.4, dt); ez('r', G.r, held ? 6 : 3, dt); ez('pr', G.pr, G.pr ? 12 : 4, dt); G.mad *= Math.exp(-dt * 1.6);
    if (es < 0 && t > ne) { es = t; ew = Math.random() < .5 ? 1 : 2; } let a1 = 0, a2 = 0; if (es >= 0) { const q = (t - es) / 330; if (q > 1) { es = -1; ne = t + 1300 + Math.random() * 4200; } else { const z = Math.sin(q * Math.PI * 3) * (1 - q); if (ew === 1) a1 = z; else a2 = z; } } a1 -= G.mad * .9; a2 += G.mad * .9;
    ph += dt * (K === 'dog' ? 2 + G.joy * 15 : K === 'bun' ? 9 : 1.3 + G.mad * 9); const wag = Math.sin(ph) * (K === 'dog' ? .35 + G.joy * .75 : K === 'bun' ? (Math.sin(t / 900) > .7 ? .7 : 0) : .55 + G.mad * .6);
    const bt = t / (K === 'bun' || K === 'ham' ? 900 : 2900 - (K === 'dog' ? 700 : 0)), B = br(bt) * (K === 'bun' ? .014 : .020), purr = G.joy > .72 && K !== 'dog' ? Math.sin(t * .15) * .0012 : 0;
    pt.dx *= Math.exp(-dt * 7); pt.dy *= Math.exp(-dt * 7);
    gl.uniform1f(u('br'), B + purr); gl.uniform1f(u('bl'), T.bl); gl.uniform1f(u('tw'), wag); gl.uniform1f(u('e1'), a1); gl.uniform1f(u('e2'), a2); gl.uniform1f(u('sq'), T.sq); gl.uniform1f(u('hr'), T.r + Math.sin(t / 1700) * .006); gl.uniform2f(u('hm'), T.hx, T.hy + (br(bt - .08) - .5) * -.004); gl.uniform4f(u('ta'), ...M.tail, (K === 'dog' ? .05 : .026)); gl.uniform4f(u('pr'), pt.x, pt.y, T.pr, .085); gl.uniform2f(u('pd'), pt.dx, pt.dy); gl.drawArrays(gl.TRIANGLES, 0, 3); n++; /* เครื่องช้า ลดความละเอียดลงเอง */ sm += dt; if (n % 45 === 0) { if (sm / 45 > .031 && low < 2) { low++; cv.width = Math.round(W * [1, .66, .45][low]); cv.height = Math.round(H * [1, .66, .45][low]); gl.viewport(0, 0, cv.width, cv.height); } sm = 0; } }
  function stop(){ if (!on) return; on = false; cancelAnimationFrame(raf); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); cv.remove(); }
  /* x y เป็น 0-1 ของกล่องภาพ dx dy ระยะที่นิ้วเลื่อน ในหน่วยเดียวกัน */
  const touch = (x, y, dx, dy, good) => { held = 1; pt.x = x * M.A; pt.y = y; const k = 2.2; pt.dx = Math.max(-.022, Math.min(.022, pt.dx * .6 + dx * M.A * k * .4)); pt.dy = Math.max(-.022, Math.min(.022, pt.dy * .6 + dy * k * .4)); G.pr = 1; const vx = pt.x - M.head[0], vy = pt.y - M.head[1], d = Math.hypot(vx, vy) || 1, s = good ? 1 : -.8, near = d < L * 1.3; G.hx = vx / d * L * (near ? .10 : .20) * s; G.hy = Math.max(-L * .10, Math.min(L * .16, vy / d * L * .14 * s)); G.r = Math.max(-.16, Math.min(.16, vx / L * .07 * s + (near ? pt.dx * 5 : 0))); };
  const free = () => { held = 0; G.pr = 0; nl = 0; };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (on) { on = false; cancelAnimationFrame(raf); cv.remove(); if (o.lost) o.lost(); } });
  if (calm()) { /* ผู้ที่ปิดการเคลื่อนไหว วาดภาพนิ่งครั้งเดียว */ }
  el.appendChild(cv); raf = requestAnimationFrame(frame); return {el: cv, map: M, touch, free, stop, close: v => { G.close = v ? 1 : 0; }, joy: v => { G.joy = v; }, mad: () => { G.mad = 1; }, get n(){ return n; }, _T: T, _G: G}; }
window.PETLIVE = {mount, ok: () => !calm()};
const css = document.createElement('style'); css.textContent = '.plv{display:block;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}'; document.head.appendChild(css);
})();
