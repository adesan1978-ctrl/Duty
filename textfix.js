/* iPhone บางรุ่นไม่สนคำสั่งจัดกลาง/ชิดขวาของตัวหนังสือบนภาพ เลยวัดความกว้างแล้ววางตำแหน่งเอง ใช้กับทุกภาพแชร์และทุกเกม */
(function(){
'use strict';
const P = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype; if (!P) return;
const d = Object.getOwnPropertyDescriptor(P, 'textAlign'); if (!d || !d.get || !d.set) return;
const get = d.get, set = d.set, want = new WeakMap(); let deaf = false;
try { const t = document.createElement('canvas').getContext('2d'); set.call(t, 'center'); deaf = get.call(t) !== 'center'; } catch(e){}
/* เครื่องที่จำค่าไม่ได้เลย ให้จำแทน */
if (deaf) { const sv = P.save, rs = P.restore, S = new WeakMap(); Object.defineProperty(P, 'textAlign', {configurable: true, enumerable: true, get(){ return want.get(this) || 'start'; }, set(v){ want.set(this, v); }}); P.save = function(){ const a = S.get(this) || []; a.push(want.get(this)); S.set(this, a); return sv.call(this); }; P.restore = function(){ const a = S.get(this); if (a && a.length) want.set(this, a.pop()); return rs.call(this); }; }
for (const k of ['fillText', 'strokeText']) { const f = P[k]; P[k] = function(s, x, y, m){ const a = deaf ? want.get(this) || 'start' : get.call(this); if (a !== 'center' && a !== 'right' && a !== 'end') return m === undefined ? f.call(this, s, x, y) : f.call(this, s, x, y, m); let w = this.measureText(s).width; set.call(this, 'left'); w = this.measureText(s).width || w; if (m !== undefined && w > m) w = m; const X = a === 'center' ? x - w / 2 : x - w; try { m === undefined ? f.call(this, s, X, y) : f.call(this, s, X, y, m); } finally { set.call(this, a); } }; }
})();
