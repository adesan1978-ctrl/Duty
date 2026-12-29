/* ศึกรถไฟน้อย เกมกาชาตัวละครรถไฟ โหลดเมื่อเปิดจากห้องเกม */
(function(){
/* ---------- ข้อมูลตัวละคร 25 ตัว ----------
   r = ดาว, cls = สาย, shape = รูปร่างรถ, c = สี (b ตัวรถ, s แถบ, a เส้นรอง, d เส้นขอบ, w กระจกหน้า, e ตา, m ปาก)
   u = ท่าไม้ตาย {n ชื่อ, t แบบ, v ความแรง}
   เพิ่มตัวใหม่ในอนาคต: ต่อท้ายรายการนี้ แล้วใส่ id ลงใน BANNERS */
const HEROES = [
  /* 5 ดาว */
  {id:'shin', n:'น้องหัวกระสุน', from:'JP', r:5, cls:'atk', shape:'bullet', c:{b:'#FFFFFF', s:'#2C5FD6', a:'#7FB4FF', d:'#5C6B9E', e:'sharp', m:'smug'}, u:{n:'พุ่งทะลุอุโมงค์', t:'nuke', v:3.4}, acc:`<g class="rg-speed">${[36, 48, 60].map((y, i) => `<path d="M${9 - i * 2} ${y} h-7" stroke="#7FB4FF" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`, q:'ตรงเวลาเป๊ะ ไม่เคยสายสักวินาที!'},
  {id:'mag', n:'น้องแม็กเลฟ', from:'CN', r:5, cls:'mag', shape:'maglev', c:{b:'#F4FBFF', s:'#16B3C9', a:'#7CE3F2', d:'#3E7C96', e:'big', m:'grin'}, u:{n:'สนามแม่เหล็กวิบวับ', t:'aoeStun', v:1.9}, acc:`<path class="cm-spark" d="M20 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#7CE3F2"/><path class="cm-spark" style="animation-delay:-1s" d="M104 24 l1.5 3.6 3.6 1.4 -3.6 1.4 -1.5 3.6 -1.5 -3.6 -3.6 -1.4 3.6 -1.4z" fill="#FFE36E"/>`, q:'ลอยเหนือราง ไม่มีใครตามทัน'},
  {id:'pink', n:'น้องโมโนเรลชมพู', from:'TH', r:5, cls:'heal', shape:'mono', c:{b:'#FF9CC6', s:'#FFE36E', a:'#C94C84', d:'#B23F78', e:'happy', m:'open'}, u:{n:'สายสีชมพูรักทุกคน', t:'revive', v:.35}, acc:`<path class="cm-beat" style="transform-origin:58px 12px" d="M58 20 c-9 -6 -10 -14 -4 -16 c2 -1 4 0 4 2 c0 -2 2 -3 4 -2 c6 2 5 10 -4 16z" fill="#FF5C9A"/><path class="cm-spark" d="M40 10 l1.4 3 3 1.4 -3 1.4 -1.4 3 -1.4 -3 -3 -1.4 3 -1.4z" fill="#FFE36E"/>`, q:'ทุกคนต้องถึงบ้านปลอดภัยนะ'},
  /* 4 ดาว */
  {id:'paris', n:'น้องหัวแหลมปารีส', from:'FR', r:4, cls:'atk', shape:'bullet', c:{b:'#E9EDF6', s:'#2B4C9B', a:'#E8475F', d:'#4B5A82', e:'open', m:'smug'}, u:{n:'ห้าหมัดรวดเร็ว', t:'multi', v:5}, q:'เร็วแต่สวย ต้องแบบนี้'},
  {id:'berlin', n:'น้องหัวขาวเบอร์ลิน', from:'DE', r:4, cls:'tank', shape:'box', c:{b:'#FFFFFF', s:'#E5323F', a:'#9AA3B5', d:'#6B7488', e:'open', m:'smile', p:1}, u:{n:'เกราะวิศวกรรม', t:'shieldAll', v:.22}, q:'ทุกอย่างต้องเป๊ะตามแบบ'},
  {id:'seoul', n:'น้องโซลเร็วจี๋', from:'KR', r:4, cls:'mag', shape:'bullet', c:{b:'#F2F6FF', s:'#3D63D9', a:'#5DC6E8', d:'#5263A0', e:'big', m:'open'}, u:{n:'คลื่นพลังเกาหลี', t:'aoe', v:1.7}, q:'ไฟท์ติ้ง! ลุยกันเลย'},
  {id:'steam', n:'น้องไอน้ำโบราณ', from:'TH', r:4, cls:'atk', shape:'steam', c:{b:'#3A3346', s:'#7A2E2E', a:'#D4A23C', d:'#221C2C', f:'#D9D3E3', wh:'#B53232', e:'sharp', m:'grin'}, u:{n:'พ่นไอน้ำร้อน', t:'burnAll', v:1.2}, q:'ปู่ยังไหว หวู้ดดด!'},
  {id:'tube', n:'น้องใต้ดินลอนดอน', from:'GB', r:4, cls:'tank', shape:'box', c:{b:'#E8EAF0', s:'#D2232A', a:'#1E3D8F', d:'#5C6478', e:'open', m:'smug'}, u:{n:'ระวังช่องว่าง', t:'taunt', v:2}, q:'ยืนห่างขอบชานชาลานะ'},
  {id:'swiss', n:'น้องฟันเฟืองสวิส', from:'CH', r:4, cls:'heal', shape:'cog', c:{b:'#E5323F', s:'#FFFFFF', d:'#8E1E28', e:'happy', m:'smile'}, u:{n:'อากาศภูเขาสดชื่น', t:'healAll', v:.32}, q:'ขึ้นเขาช้าๆ แต่ไม่เคยถอย'},
  {id:'gond', n:'น้องกระเช้าลอยฟ้า', from:'AT', r:4, cls:'mag', shape:'gondola', c:{b:'#FF7A59', s:'#FFFFFF', a:'#FFD23F', d:'#B4462E', e:'big', m:'o'}, u:{n:'วิวสวยจนตะลึง', t:'stun', v:2}, q:'สูงแค่ไหนก็ไม่กลัว'},
  {id:'lis', n:'น้องรถรางลิสบอน', from:'PT', r:4, cls:'heal', shape:'tram', c:{b:'#FFD23F', s:'#FFF4CC', a:'#2F9E6E', d:'#B08A12', e:'happy', m:'open'}, u:{n:'แดดอุ่นริมทะเล', t:'healLow', v:.6}, q:'ขึ้นเนินลงเนิน สบายมาก'},
  /* 3 ดาว */
  {id:'sf', n:'น้องรถรางเนินเขา', from:'US', r:3, cls:'atk', shape:'tram', c:{b:'#C8462E', s:'#7A4A2B', a:'#F2C14E', d:'#6E2A1C', open:1, e:'sharp', m:'grin'}, u:{n:'ไถลลงเนิน', t:'nuke', v:2.6}, q:'กริ๊งๆ หลบหน่อยจ้า'},
  {id:'nyc', n:'น้องใต้ดินนิวยอร์ก', from:'US', r:3, cls:'atk', shape:'box', c:{b:'#C9CED8', s:'#E8752F', a:'#5C6478', d:'#5C6478', e:'sharp', m:'smug'}, u:{n:'ด่วนพิเศษข้ามสถานี', t:'nuke', v:2.5}, q:'เมืองนี้ไม่เคยหลับ'},
  {id:'outb', n:'น้องข้ามทะเลทราย', from:'AU', r:3, cls:'atk', shape:'loco', c:{b:'#D9DDE5', s:'#C8462E', a:'#F2A93B', d:'#6B7488', e:'open', m:'grin'}, u:{n:'พายุฝุ่นแดง', t:'multi', v:4}, q:'วิ่งไกลแค่ไหนก็สบาย'},
  {id:'sky', n:'น้องยกระดับ', from:'TH', r:3, cls:'atk', shape:'box', c:{b:'#F4FAF7', s:'#3CB371', a:'#2B6CB0', d:'#5B7A6C', e:'open', m:'open', p:1}, u:{n:'วิ่งเหนือรถติด', t:'nuke', v:2.5}, q:'รถติดข้างล่าง ไม่ใช่ปัญหา'},
  {id:'bkk', n:'น้องรถรางบางกอก', from:'TH', r:3, cls:'mag', shape:'tram', c:{b:'#A8693C', s:'#F2E2C4', a:'#6E3F1E', d:'#5E3519', e:'happy', m:'smile'}, u:{n:'มนต์เมืองเก่า', t:'aoe', v:1.4}, q:'เคยวิ่งเยาวราชมาก่อนนะ'},
  {id:'darj', n:'น้องของเล่นภูเขา', from:'IN', r:3, cls:'mag', shape:'steam', c:{b:'#2F5DA8', s:'#1E3D73', a:'#E8B04A', d:'#152A52', f:'#8FB3E8', wh:'#C8462E', e:'big', m:'open'}, u:{n:'ม่านหมอกชา', t:'aoeSlow', v:1.3}, q:'ตัวเล็กแต่ขึ้นเขาเก่ง'},
  {id:'toy', n:'น้องสวนสนุก', from:'WD', r:3, cls:'mag', shape:'steam', c:{b:'#5CC98A', s:'#FF7AA8', a:'#FFD23F', d:'#2E7D55', f:'#FFE9A8', wh:'#3E82C9', e:'happy', m:'open'}, u:{n:'ขบวนลูกโป่ง', t:'aoe', v:1.4}, q:'สนุกกันเถอะ!'},
  {id:'dmu', n:'น้องดีเซลราง', from:'TH', r:3, cls:'heal', shape:'box', c:{b:'#F2E6CC', s:'#B3302E', a:'#B3302E', d:'#7A5E3A', e:'happy', m:'smile'}, u:{n:'ข้าวกล่องอุ่นๆ', t:'healAll', v:.24}, q:'ทุกสถานีจอดแวะทักทาย'},
  {id:'mklong', n:'น้องตลาดร่มหุบ', from:'TH', r:3, cls:'heal', shape:'box', c:{b:'#F4D35E', s:'#2F7D5B', a:'#E8475F', d:'#8A7420', e:'open', m:'open'}, u:{n:'ร่มหุบหลบภัย', t:'healLow', v:.5}, q:'แม่ค้าหุบร่มให้แป๊บนึงนะ'},
  {id:'mtn', n:'น้องรถซ่อมบำรุง', from:'TH', r:3, cls:'heal', shape:'loco', c:{b:'#FFC93C', s:'#3B3346', a:'#3B3346', d:'#8A6A10', crane:1, e:'happy', m:'grin'}, u:{n:'ซ่อมด่วนกลางดึก', t:'healAll', v:.22}, q:'พังตรงไหน เดี๋ยวซ่อมให้'},
  {id:'hood', n:'น้องหน้าตัด', from:'TH', r:3, cls:'tank', shape:'loco', c:{b:'#F28C38', s:'#F4E3C4', a:'#6E3F1E', d:'#8A4A16', e:'open', m:'smile'}, u:{n:'ลากขบวนยาว', t:'taunt', v:2}, q:'ลากได้ทั้งขบวน ไม่หวั่น'},
  {id:'sib', n:'น้องไซบีเรีย', from:'RU', r:3, cls:'tank', shape:'loco', c:{b:'#2F7D5B', s:'#C8462E', a:'#F4E3C4', d:'#1F4F3A', e:'closed', m:'smile'}, u:{n:'หิมะหนาเตอะ', t:'shieldAll', v:.18}, q:'หนาวแค่ไหนก็วิ่งได้'},
  {id:'mrt', n:'น้องใต้ดินกรุงเทพ', from:'TH', r:3, cls:'tank', shape:'box', c:{b:'#F0F2F8', s:'#2B4C9B', a:'#7FA3E0', d:'#5263A0', e:'open', m:'smile'}, u:{n:'กำแพงอุโมงค์', t:'taunt', v:2}, q:'ใต้ดินเย็นสบาย'},
  {id:'apt', n:'น้องเชื่อมสนามบิน', from:'TH', r:3, cls:'tank', shape:'box', c:{b:'#FFFFFF', s:'#C8462E', a:'#2B4C9B', d:'#6B7488', e:'big', m:'open', p:1}, u:{n:'กระเป๋าใบยักษ์', t:'shieldAll', v:.18}, q:'ขึ้นเครื่องทันแน่นอน'},
];

/* แบบตัวละคร: kid คนตัวจิ๋ว, bot รถไฟมีแขนขา, pet สัตว์ขับรถไฟ (5 ดาวเป็น kid แบบพิเศษ) */
const LOOK = {
  shin:{type:'kid', k:{hair:'spiky', hc:'#2B3A6B', item:'sword', ic:'#2C5FD6', aura:'#7FB4FF', cape:'#2C5FD6', fx:['bolt']}},
  mag:{type:'kid', k:{hair:'long', hc:'#2FB7C9', item:'wand', ic:'#16B3C9', cap:'clip', aura:'#7CE3F2', cape:'#6C5AC8', fx:['rings']}},
  pink:{type:'kid', k:{hair:'twin', hc:'#FF7AB0', item:'staff', ic:'#FF5C9A', aura:'#FFB3D4', cape:'#FFE36E', fx:['wings', 'hearts']}},
  paris:{type:'kid', k:{hair:'bob', hc:'#F2C14E', item:'rapier', ic:'#E8475F'}},
  berlin:{type:'bot', k:{item:'shield', ic:'#E5323F'}},
  seoul:{type:'kid', k:{hair:'bob', hc:'#2B2340', item:'fan', ic:'#5DC6E8', cap:'clip'}},
  steam:{type:'bot', k:{item:'hammer', ic:'#7A2E2E', chim:1, must:1}},
  tube:{type:'pet', k:{pet:{t:'dog', c:'#E8D2B4', in:'#C9A57E', muz:'#F7EEE2', e:'sharp', m:'smug', spot:'#C9A57E'}, item:'shield', ic:'#1E3D8F'}},
  swiss:{type:'pet', k:{pet:{t:'dog', c:'#F7F3EC', in:'#B5793F', spot:'#B5793F', e:'happy', m:'open'}, item:'barrel', ic:'#E5323F', px:46, py:36}},
  gond:{type:'kid', k:{hair:'bun', hc:'#7A4A2B', item:'umbrella', ic:'#FF7A59', cap:'clip'}},
  lis:{type:'pet', k:{pet:{t:'cat', c:'#F5A04A', in:'#FFC2A0', muz:'#FFF1E0', e:'happy', m:'open'}}},
  sf:{type:'bot', k:{item:'bell', ic:'#C8462E'}},
  nyc:{type:'kid', k:{hair:'short', hc:'#5A3A2B', item:'mic', ic:'#E8752F'}},
  outb:{type:'pet', k:{pet:{t:'roo', c:'#D9935A', in:'#F2C6A0', muz:'#F4DCC4'}, px:92, py:36}},
  sky:{type:'bot', k:{item:'sword', ic:'#3CB371'}},
  bkk:{type:'kid', k:{hair:'bun', hc:'#2B2340', item:'fan', ic:'#A8693C', cap:'clip'}},
  darj:{type:'pet', k:{pet:{t:'tiger', c:'#F29A3A', in:'#FFD6A8', muz:'#FFF3E0', e:'big', m:'open'}, px:30, py:32}},
  toy:{type:'pet', k:{pet:{t:'bunny', c:'#FFFFFF', in:'#FFB3CC', d:'#D8CCE0', e:'happy', m:'open'}, px:30, py:32}},
  dmu:{type:'kid', k:{hair:'bob', hc:'#3B2A20', item:'ladle', ic:'#B3302E'}},
  mklong:{type:'pet', k:{pet:{t:'cat', c:'#F4EBDD', in:'#8A6A50', d:'#8A6A50', e:'big', m:'open'}, item:'umbrella', ic:'#E8475F'}},
  mtn:{type:'bot', k:{item:'wrench', ic:'#3B3346'}},
  hood:{type:'bot', k:{item:'shield', ic:'#8A4A16'}},
  sib:{type:'pet', k:{pet:{t:'bear', c:'#9A6A44', in:'#D9AE88', muz:'#E8CDB0', e:'closed'}, px:92, py:36}},
  mrt:{type:'kid', k:{hair:'short', hc:'#22203A', item:'shield', ic:'#2B4C9B'}},
  apt:{type:'bot', k:{item:'case', ic:'#C8462E'}},
};
HEROES.forEach(h => Object.assign(h, LOOK[h.id]));

/* สกิล 2 ประจำตัว ไม่ซ้ำกันเลย
   hit [กี่ที, แรง]  all ตีทุกตัว  burn ติดไฟ  slow ช้า  brk เกราะบาง  stun โอกาสมึน
   heal ฮีลทั้งทีม  low ฮีลตัวเจ็บสุด  sh เกราะตัวเอง  shA เกราะทั้งทีม  g เกจทีม  up ทีมแรงขึ้น  me ตัวเองแรงขึ้น  tau ล่อศัตรู  cl ล้างอาการ */
const SK2 = {
  shin:{n:'พุ่งสองราง', d:'ตี 2 ทีติด และทำให้เกราะบาง', hit:[2, .82], brk:1}, mag:{n:'ขั้วเดียวกันผลักกัน', d:'ตีทุกตัว และทำให้ช้าลง', all:.72, slow:1}, pink:{n:'ดอกไม้ริมทางวิ่ง', d:'ฮีลทั้งทีม 14% ล้างอาการ เกจ +8', heal:.14, cl:1, g:8},
  paris:{n:'เพลงดาบครัวซองต์', d:'แทงรัว 3 ที', hit:[3, .6]}, berlin:{n:'ตรวจตามคู่มือครบทุกข้อ', d:'ทั้งทีมได้เกราะ และล่อศัตรู 1 ตา', shA:.12, tau:2}, seoul:{n:'ไฟสปอตไลต์', d:'ตีทุกตัว และทั้งทีมแรงขึ้น 1 ตา', all:.55, up:2}, steam:{n:'โยนถ่านแดง', d:'ตีแรง 1 ตัว ติดไฟแน่นอน', hit:[1, 1.450], burn:1},
  tube:{n:'ยืนหลังเส้นเหลือง', d:'ล่อศัตรู และได้เกราะ 24%', tau:2, sh:.24}, swiss:{n:'ช็อกโกแลตร้อน', d:'ฮีลตัวเจ็บสุด 32% และทั้งทีมได้เกราะนิดหน่อย', low:.32, shA:.04}, gond:{n:'เหวี่ยงกระเช้า', d:'ตีแรง 1 ตัว มีโอกาสมึน', hit:[1, 1.400], stun:.4}, lis:{n:'ทาร์ตไข่อบใหม่', d:'ฮีลทั้งทีม 11% และแรงขึ้น 1 ตา', heal:.11, up:2},
  sf:{n:'กริ่งไล่หลัง', d:'ตี 2 ที เกจทีม +8', hit:[2, .76], g:8}, nyc:{n:'แซงเลนด่วน', d:'ตีแรงมาก 1 ตัว', hit:[1, 1.700]}, outb:{n:'ถีบฝุ่นใส่', d:'ตีทุกตัว และทำให้เกราะบาง', all:.56, brk:1}, sky:{n:'ข้ามแยกไฟแดง', d:'ตี 2 ที แล้วตัวเองแรงขึ้น 1 ตา', hit:[2, .76], me:1},
  bkk:{n:'ยันต์เยาวราช', d:'ตี 1 ตัว ทั้งช้าและเกราะบาง', hit:[1, 1.150], slow:1, brk:1}, darj:{n:'ชาร้อนสาดหมอก', d:'ตีทุกตัว และติดไฟ', all:.5, burn:1}, toy:{n:'ม้าหมุนเวียนหัว', d:'ตีทุกตัว มีโอกาสมึน', all:.55, stun:.22}, dmu:{n:'ข้าวต้มรอบดึก', d:'ฮีลทั้งทีม 14% และล้างอาการ', heal:.14, cl:1},
  mklong:{n:'เก็บแผงไวมาก', d:'ฮีลทั้งทีม 10% พร้อมเกราะ', heal:.1, shA:.06}, mtn:{n:'ขันน็อตให้แน่น', d:'ฮีลตัวเจ็บสุด 28% และทั้งทีมแรงขึ้น 1 ตา', low:.28, up:2}, hood:{n:'ลากตู้สินค้าชน', d:'ตี 1 ตัว ได้เกราะ 15% และล่อศัตรู', hit:[1, 1], sh:.15, tau:2}, sib:{n:'กอดหมีอุ่นๆ', d:'ทั้งทีมได้เกราะ และฮีล 6%', shA:.09, heal:.06},
  mrt:{n:'ปิดประตูกั้นชานชาลา', d:'ล่อศัตรู เกราะ 20% เกจทีม +6', tau:2, sh:.2, g:6}, apt:{n:'โหลดกระเป๋าด่วน', d:'ตี 1 ตัวให้ช้าลง และได้เกราะ 15%', hit:[1, .95], slow:1, sh:.15, tau:2},
};
/* ความชำนาญท่าไม้ตาย ใช้บ่อยยิ่งเก่ง แรงขึ้นขั้นละ 6% และเอฟเฟกต์ใหญ่ขึ้น */
const ULV = [0, 8, 25, 60, 120], ulOf = id => { const n = (R && R.own[id] && R.own[id].ul) || 0; let l = 1; ULV.forEach((v, i) => { if (n >= v) l = i + 1; }); return l; }, ulNext = id => { const l = ulOf(id); return l >= 5 ? 0 : ULV[l] - ((R.own[id] && R.own[id].ul) || 0); };
const S1 = {atk:{n:'ตีธรรมดา', d:'ตีศัตรู 1 ตัว'}, mag:{n:'ยิงดาว', d:'ตีเป้าหลัก และกระเด็นโดนตัวอื่นนิดหน่อย'}, heal:{n:'ตีพลางฮีล', d:'ตีเบาๆ และฮีลเพื่อนที่เจ็บสุด'}, tank:{n:'ชนแล้วตั้งการ์ด', d:'ตีศัตรู และได้เกราะเล็กน้อย'}};
/* ความสามารถติดตัว ของใครของมัน */
const PASSIVE = {
  shin:{t:'teamSpd', v:.2, d:'ทั้งทีมเร็วขึ้น 20%'},
  mag:{t:'gaugeStart', v:30, d:'เริ่มสู้ เกจท่าไม้ตายทั้งทีม +30'},
  pink:{t:'healOnBasic', v:.1, d:'ตีธรรมดาแล้ว ฮีลเพื่อนที่เจ็บสุด 10%'},
  paris:{t:'crit', v:.2, d:'โอกาสคริติคอล +20%'},
  berlin:{t:'teamDef', v:.15, d:'ทั้งทีมป้องกัน +15%'},
  seoul:{t:'teamAtk', v:.1, d:'ทั้งทีมโจมตี +10%'},
  steam:{t:'burnChance', v:.3, d:'ตีธรรมดามีโอกาส 30% ทำให้ศัตรูติดไฟ'},
  tube:{t:'thorns', v:.2, d:'โดนตีแล้วสะท้อนดาเมจกลับ 20%'},
  swiss:{t:'startShield', v:.15, d:'เริ่มสู้ ทั้งทีมได้เกราะ 15%'},
  gond:{t:'cdr', v:1, d:'สกิลพิเศษรอน้อยลง 1 ตา'},
  lis:{t:'teamRegen', v:.04, d:'ถึงตาตัวเอง ฮีลทั้งทีม 4%'},
  sf:{t:'killGauge', v:40, d:'ล้มศัตรูได้ เกจท่าไม้ตาย +40'},
  nyc:{t:'selfAtk', v:.15, d:'โจมตีตัวเอง +15%'},
  outb:{t:'lifesteal', v:.2, d:'ดูดเลือด 20% ของดาเมจที่ตี'},
  sky:{t:'teamSpd', v:.1, d:'ทั้งทีมเร็วขึ้น 10%'},
  bkk:{t:'enemySlow', v:.1, d:'ศัตรูทุกตัวช้าลง 10%'},
  darj:{t:'gaugeRate', v:.25, d:'เกจท่าไม้ตายขึ้นเร็วขึ้น 25%'},
  toy:{t:'gaugeStart', v:15, d:'เริ่มสู้ เกจท่าไม้ตายทั้งทีม +15'},
  dmu:{t:'healPow', v:.3, d:'พลังฮีลแรงขึ้น 30%'},
  mklong:{t:'dodge', v:.15, d:'หลบการโจมตีได้ 15%'},
  mtn:{t:'regen', v:.05, d:'ถึงตาตัวเอง ฟื้นเลือดตัวเอง 5%'},
  hood:{t:'selfDef', v:.25, d:'ป้องกันตัวเอง +25%'},
  sib:{t:'selfHp', v:.2, d:'เลือดตัวเอง +20%'},
  mrt:{t:'teamDef', v:.1, d:'ทั้งทีมป้องกัน +10%'},
  apt:{t:'startShield', v:.1, d:'เริ่มสู้ ทั้งทีมได้เกราะ 10%'},
};
const HMAP = Object.fromEntries(HEROES.map(h => [h.id, h]));
/* สถานะพื้นฐานตามสาย คูณตามดาวและเลเวล */
const BASE = {atk:{hp:860, at:128, df:48, sp:106}, mag:{hp:780, at:112, df:44, sp:100}, heal:{hp:920, at:86, df:58, sp:98}, tank:{hp:1380, at:74, df:92, sp:90}};
const RMUL = {3:1, 4:1.16, 5:1.36};
const LVCAP = {3:30, 4:40, 5:50}, MAXLV = 50;
/* เลื่อนดาว: ใช้เศษดาวตามนี้ และเลเวลต้องตันก่อน */
const PROMO = {3:60, 4:200};
const DUPE_SH = {3:5, 4:15, 5:40};
/* ตู้กาชา ทุก 3 เดือนเพิ่มตู้พิเศษตรงนี้ เช่น {id:'lim2', t:'...', up:'ตัวใหม่', from:'2027-03-01', to:'2027-03-31'} */
const BANNERS = [{id:'std', t:'ตู้รถไฟรอบโลก', sub:'ตู้ถาวร มีทุกตัว'}];
const RATE = {5:.008, 4:.07, soft:70, hard:90, pity4:10};
/* ศัตรู: ตัวป่วนที่ชอบมาก่อเรื่องบนราง  el = ธาตุ  q = คำพูดบอสตอนปล่อยท่า */
const FOES = {
  leaf:{n:'ใบไม้ปลิว', el:'leaf', cls:'mag', hp:.55, at:.6, df:.5, sp:110},
  pigeon:{n:'นกพิราบดื้อ', el:'light', cls:'atk', hp:.6, at:.9, df:.5, sp:118},
  rat:{n:'หนูกัดสายไฟ', el:'dark', cls:'atk', hp:.7, at:1, df:.6, sp:112},
  rock:{n:'ก้อนหินร่วง', el:'fire', cls:'tank', hp:1.3, at:.6, df:1.3, sp:80},
  cloud:{n:'เมฆฝนขี้แย', el:'water', cls:'mag', hp:.8, at:.85, df:.7, sp:98},
  bolt:{n:'ฟ้าผ่าจอมซน', el:'light', cls:'mag', hp:.75, at:1.1, df:.6, sp:115},
  drop:{n:'หยดน้ำจอมซน', el:'water', cls:'mag', hp:.75, at:.9, df:.6, sp:108},
  fish:{n:'ปลาหลงทาง', el:'fire', cls:'atk', hp:.8, at:1, df:.65, sp:112},
  frog:{n:'กบร้องเรียกฝน', el:'leaf', cls:'heal', hp:.9, at:.8, df:.8, sp:100},
  note:{n:'โน้ตเสียงเพี้ยน', el:'light', cls:'mag', hp:.75, at:1, df:.6, sp:112},
  can:{n:'กระป๋องกลิ้ง', el:'fire', cls:'atk', hp:.8, at:1, df:.9, sp:106},
  weed:{n:'เถาวัลย์เลื้อย', el:'leaf', cls:'heal', hp:.95, at:.8, df:.8, sp:96},
  bee:{n:'ผึ้งหวงรัง', el:'light', cls:'atk', hp:.65, at:1.15, df:.5, sp:122},
  nut:{n:'น็อตหลุด', el:'fire', cls:'tank', hp:.95, at:.85, df:.9, sp:92},
  brush:{n:'แปรงล้างรถหลุด', el:'water', cls:'mag', hp:.85, at:.95, df:.7, sp:106},
  snow:{n:'ก้อนหิมะกลิ้ง', el:'water', cls:'tank', hp:1, at:.85, df:.85, sp:90},
  pen:{n:'เพนกวินลื่นไถล', el:'dark', cls:'atk', hp:.8, at:1.05, df:.7, sp:114},
  jack:{n:'กล่องเซอร์ไพรส์', el:'light', cls:'mag', hp:.8, at:1.05, df:.7, sp:110},
  teddy:{n:'ตุ๊กตาด้ายหลุด', el:'dark', cls:'tank', hp:1, at:.9, df:.85, sp:94},
  clock:{n:'นาฬิกาเดินถอยหลัง', el:'dark', cls:'mag', hp:.85, at:1.05, df:.75, sp:112},
  ticket:{n:'ตั๋วที่หายไป', el:'light', cls:'atk', hp:.8, at:1.1, df:.7, sp:118},
  rust:{n:'สนิมยักษ์', el:'fire', cls:'tank', hp:1.6, at:.8, df:1.2, sp:85, boss:1, u:'สนิมกัดกร่อน', q:'ขึ้นสนิมให้หมดเลย!', d:'ท่าใหญ่ทำให้เกราะทีมเราบางลง 2 ตา'},
  storm:{n:'ราชาพายุ', el:'water', cls:'mag', hp:2.2, at:1.1, df:1, sp:100, boss:1, u:'พายุโหมกระหน่ำ', q:'ฝนตก รถก็ต้องติดสิ!', d:'ท่าใหญ่ทำให้ทั้งทีมช้าลง'},
  dark:{n:'ไฟดับทั้งเมือง', el:'dark', cls:'atk', hp:2.6, at:1.25, df:1.1, sp:104, boss:1, u:'มืดมิดทั้งเมือง', q:'ปิดไฟนอนกันได้แล้ว', d:'ท่าใหญ่ลดเกจท่าไม้ตายของทีมเรา'},
  croc:{n:'จระเข้น้ำหลาก', el:'water', cls:'atk', hp:2.7, at:1.2, df:1.1, sp:102, boss:1, u:'งับทีเดียวหมดคำ', q:'ขอชิมคำนึงนะ', d:'ท่าใหญ่งับตัวเดียวแรงมาก แล้วฟื้นเลือดตัวเอง'},
  speaker:{n:'ลำโพงเสียงหลง', el:'fire', cls:'mag', hp:2.6, at:1.15, df:1.1, sp:106, boss:1, u:'เสียงแตกสนั่นเมือง', q:'ขอเสียงหน่อยยย!', d:'ท่าใหญ่โดนทั้งทีม มีโอกาสมึนข้ามตา'},
  flower:{n:'ดอกไม้ยักษ์จอมหิว', el:'leaf', cls:'heal', hp:2.8, at:1.3, df:1.1, sp:100, boss:1, u:'ละอองเกสรพิษ', q:'หอมไหมจ๊ะ', d:'ท่าใหญ่ทำให้ติดพิษ 3 ตา ล้างได้ด้วยสกิลรักษา'},
  robot:{n:'หุ่นล้างรถคลั่ง', el:'light', cls:'tank', hp:1.45, at:1.45, df:.75, sp:98, boss:1, u:'โหมดล้างด่วนพิเศษ', q:'ต ร ว จ พ บ ค ร า บ', d:'ท่าใหญ่ใส่เกราะให้ตัวเอง แล้วตีรัว'},
  yeti:{n:'ยักษ์หิมะขี้เหงา', el:'water', cls:'tank', hp:1.5, at:1.6, df:.7, sp:94, boss:1, u:'พายุหิมะแช่แข็ง', q:'มาเล่นหิมะกันเถอะ', d:'ท่าใหญ่ทำให้ช้าทั้งทีม และแช่แข็ง 1 ตัว'},
  windup:{n:'ราชาหุ่นไขลาน', el:'fire', cls:'atk', hp:2.3, at:1.2, df:1, sp:104, boss:1, u:'ไขลานเรียกพวก', q:'ทหาร ลุกขึ้น!', d:'ท่าใหญ่ปลุกลูกน้องที่ล้มแล้วให้ลุกขึ้นมา'},
  delay:{n:'ราชาดีเลย์', el:'dark', cls:'mag', hp:3.3, at:1.3, df:1.1, sp:110, boss:1, u:'หยุดเวลาทั้งสาย', q:'ช้าอีกนิด จะเป็นไรไป', d:'ท่าใหญ่เลื่อนคิวทีมเราออกไป และฟื้นเลือดตัวเอง'},
};
/* ================= โลกของเกม: ธาตุ ตัวป่วน บอส ฉาก เนื้อเรื่อง ================= */
const EL = {
  fire:{t:'ไฟ', c:'#F2703A', w:'leaf', i:'<path d="M8 1.500c3 3 4.500 4.500 4.500 7.500A4.500 4.500 0 0 1 8 14 4.500 4.500 0 0 1 3.500 9c0-2 1.300-3 1.800-4.500C6.500 5.500 7.500 4 8 1.500z" fill="#fff"/>'},
  leaf:{t:'ใบไม้', c:'#4BA85A', w:'water', i:'<path d="M2.500 13.500C1.500 6 6 2 13.500 2.500 14 10 10 14.500 4.500 12z" fill="#fff"/><path d="M3 13l6-6" stroke="#4BA85A" stroke-width="1.300"/>'},
  water:{t:'น้ำ', c:'#3E93DE', w:'fire', i:'<path d="M8 1.500c3 4 4.800 6 4.800 8.300a4.800 4.800 0 0 1-9.600 0C3.200 7.500 5 5.500 8 1.500z" fill="#fff"/>'},
  light:{t:'แสง', c:'#E0A21C', w:'dark', i:'<path d="M8 .8l1.700 4.300 4.500.4-3.400 3 1 4.500L8 10.600 4.200 13l1-4.500-3.400-3 4.500-.4z" fill="#fff"/>'},
  dark:{t:'มืด', c:'#7A5CC8', w:'light', i:'<path d="M10.500 2A6.500 6.500 0 1 0 14 10.500 5.500 5.500 0 0 1 10.500 2z" fill="#fff"/>'},
};
const HEL = {shin:'light', mag:'dark', pink:'leaf', paris:'fire', berlin:'light', seoul:'water', steam:'fire', tube:'dark', swiss:'leaf', gond:'water', lis:'fire', sf:'fire', nyc:'dark', outb:'fire', sky:'leaf', bkk:'light', darj:'leaf', toy:'light', dmu:'fire', mklong:'leaf', mtn:'light', hood:'fire', sib:'water', mrt:'dark', apt:'water'};
const eIc = (k, z) => `<i class="rg-el" style="--c:${EL[k].c}${z ? `;width:${z}px;height:${z}px` : ''}" title="ธาตุ${EL[k].t}"><svg viewBox="0 0 16 16">${EL[k].i}</svg></i>`;
/* แสงเงากลาง ใช้ร่วมทุกตัว ทำให้ดูนูนมีมิติ */
function rgDefs(){ if (document.getElementById('rgDefs')) return; const d = document.createElement('div'); d.id = 'rgDefs'; d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; d.innerHTML = `<svg width="0" height="0"><defs>
  <radialGradient id="rgV" cx=".34" cy=".22" r=".95"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset=".32" stop-color="#fff" stop-opacity=".1"/><stop offset=".62" stop-color="#2A1240" stop-opacity=".04"/><stop offset="1" stop-color="#2A1240" stop-opacity=".42"/></radialGradient>
  <linearGradient id="rgM" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".7"/><stop offset=".25" stop-color="#fff" stop-opacity=".05"/><stop offset=".7" stop-color="#1A1030" stop-opacity=".12"/><stop offset="1" stop-color="#1A1030" stop-opacity=".45"/></linearGradient>
  <radialGradient id="rgG"><stop stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="rgSk" cx=".36" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#C0603A" stop-opacity=".3"/></radialGradient></defs></svg>`; document.body.appendChild(d); }
const V = (d, f, l, w) => `<path d="${d}" fill="${f}"/><path d="${d}" fill="url(#rgV)" stroke="${l || '#0000'}" stroke-width="${w || 1.8}" stroke-linejoin="round"/>`;
const VE = (x, y, a, b, f, l, w) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"/><ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="url(#rgV)" stroke="${l || '#0000'}" stroke-width="${w || 1.8}"/>`;
const VR = (x, y, w, h, r, f, l) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#rgM)" stroke="${l || '#0000'}" stroke-width="1.600"/>`;
const S = (d, c, w, o) => `<path d="${d}" stroke="${c}" stroke-width="${w || 2}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${o || ''}/>`;
const rr = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
/* หน้าตัวป่วน ตาโตแวว คิ้วกวน  rg = โกรธ */
function ff(x, y, s, m, rg, col){ if (FFM === 'yell') m = 'big'; const c = rg ? '#E5283C' : col || '#4A2F6E', eye = k => FFM === 'hurt' ? S(k < 0 ? 'M-13-4L-4 1L-13 6' : 'M13-4L4 1L13 6', INK, 3) : FFM === 'blink' ? S(`M${k * 8 - 5} 1q5 4 10 0`, INK, 2.600) : `<g class="cm-blink"><ellipse cx="${k * 8}" cy="0" rx="5.200" ry="6.400" fill="#fff"/><ellipse cx="${k * 7.200}" cy=".6" rx="4" ry="5.200" fill="${INK}"/><ellipse cx="${k * 7.200}" cy="2" rx="3" ry="3.200" fill="${c}"/><circle cx="${k * 7.200 - 1.200}" cy="-2" r="1.700" fill="#fff"/><circle cx="${k * 7.200 + 1.400}" cy="2.800" r=".8" fill="#fff"/></g>`;
  const br = m === 'sad' ? S('M-13-7q4-4 8-4M13-7q-4-4-8-4', INK, 2.200) : S(rg ? 'M-14-11L-3-6M14-11L3-6' : 'M-13-9.500L-4-7.500M13-9.500L4-7.500', INK, rg ? 3 : 2.300);
  const mo = {grin:`<path d="M-7 8Q0 17 7 8Q0 10-7 8z" fill="#7A2340"/><path d="M-4.500 9l2 3 1.800-2.400z" fill="#fff"/>`, smug:S('M-4 10q5 2.500 8-2', INK, 2), o:'<ellipse cx="0" cy="11" rx="2.800" ry="3.200" fill="#7A2340"/>', sad:S('M-4 12q4-4 8 0', INK, 2), big:`<path d="M-11 7Q0 25 11 7Q0 11-11 7z" fill="#7A2340"/><path d="M-9 8.500l2.500 4.500 2.500-3.500 2.500 4 2.500-4 2.500 4 2.500-4.500Q0 10.500-9 8.500z" fill="#fff"/><path d="M-4 16q4-3 8 0q-4 4-8 0z" fill="#FF8FA8"/>`}[FFM === 'hurt' ? 'o' : rg ? 'big' : m] || '';
  return `<g transform="translate(${x} ${y}) scale(${s})">${eye(-1)}${eye(1)}${br}<ellipse cx="-14" cy="7" rx="3.600" ry="2.200" fill="#FF7FA5" opacity=".65"/><ellipse cx="14" cy="7" rx="3.600" ry="2.200" fill="#FF7FA5" opacity=".65"/>${mo}</g>`; }
const crn = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${V('M-16 8L-20-9L-9-1L0-15L9-1L20-9L16 8Q0 12-16 8z', '#FFC93C', '#B9770E')}<circle cx="0" cy="-15" r="2.800" fill="#F0567F"/><circle cx="-20" cy="-9" r="2.300" fill="#6FB3E8"/><circle cx="20" cy="-9" r="2.300" fill="#6FB3E8"/></g>`;
const FA = {
 leaf:r => `<g class="rg-sway" style="transform-origin:60px 14px">${V('M60 10Q102 26 90 66Q74 92 46 82Q18 66 30 36Q40 14 60 10z', '#7CCB62', '#3E8A3A')}${S('M60 14Q60 50 50 82M58 36L78 28M57 52L82 48M42 40L57 48', '#4E9A44', 1.800)}${ff(60, 52, 1, 'smug', r, '#3E8A3A')}</g>${S('M50 82q-4 6-10 6', '#3E8A3A', 3)}`,
 pigeon:r => `${S('M52 80v9M66 80v9M48 90h8M62 90h8', '#E5708A', 3)}${V('M14 56L36 46L34 66z', '#7E86A2', '#4E566E')}${VE(58, 58, 32, 26, '#AAB2CC', '#5C6478')}<g class="rg-flap" style="transform-origin:40px 52px">${V('M34 50Q56 40 68 56Q58 74 34 68z', '#8A92B0', '#5C6478')}${S('M42 62h20M44 56h20', '#5C6478', 1.500)}</g>${VE(80, 36, 19, 18, '#BAC2DA', '#5C6478')}${S('M66 50q14 8 27 0', '#4FC09A', 4.500)}${S('M68 54q12 6 23 0', '#B07BD8', 3)}${V('M78 42l10 3-10 5-5-4z', '#F2A93B', '#B9770E', 1.200)}${ff(80, 34, .78, '', r, '#D8622E')}`,
 rat:r => `${S('M22 70Q0 74 6 52Q10 40 2 36', '#D99AAE', 3.500, 'class="rg-tail"')}${VE(60, 64, 38, 25, '#A596A8', '#5E4E5E')}${[40, 82].map(x => VE(x, 36, 14, 14, '#A596A8', '#5E4E5E') + `<circle cx="${x}" cy="37" r="8" fill="#F7B6C8"/>`).join('')}${ff(61, 58, 1.050, 'grin', r, '#8A3A5E')}<circle cx="61" cy="65" r="2.600" fill="#E5708A"/>${S('M40 66h-12M40 70l-11 4M82 66h12M82 70l11 4', '#5E4E5E', 1.200)}${S('M86 80q14 2 18-10', '#3B2A4A', 3.500)}<path d="M104 72l5-7 1 8 6 1-8 5z" fill="#FFE36E" class="cm-spark"/>`,
 rock:r => `${V('M16 84Q10 54 32 36Q56 14 86 28Q110 44 104 74Q102 90 60 90Q22 92 16 84z', '#A9A2B8', '#5C5470', 2.200)}${S('M34 40l10 9-3 9M88 34l-6 12 6 6', '#6E667E', 2)}${V('M20 62q4-14 14-18q-2 12-14 18z', '#8FC47A', '#5E8E50', 1)}${ff(60, 60, 1.100, 'smug', r, '#5C5470')}`,
 cloud:r => `<g class="rg-hover">${V('M26 68a17 17 0 0 1 5-33a24 24 0 0 1 44-9a20 20 0 0 1 24 27a13 13 0 0 1-5 15z', '#C6D0E6', '#6E7A9A')}${ff(60, 50, 1.050, 'sad', r, '#3E82C9')}<circle cx="46" cy="58" r="2" fill="#8FD3F5"/></g>${S('M38 76l-3 9M54 78l-3 10M70 76l-3 9M86 76l-3 8', '#6FB3F2', 3.200, 'class="rg-rain"')}`,
 bolt:r => `<circle cx="60" cy="50" r="44" fill="url(#rgG)" opacity=".7"/>${V('M70 2L26 54H54L42 94L98 38H68L84 2z', '#FFD93C', '#C78A10', 2.200)}${ff(61, 45, .82, 'grin', r, '#C7650E')}${S('M18 30l8 4M100 66l8 4M14 70l9-3', '#FFE36E', 3, 'class="cm-spark"')}`,
 drop:r => `<g class="rg-breath">${V('M60 6Q96 48 92 66Q86 90 60 90T28 66Q24 48 60 6z', '#6FC1F2', '#2F7DB8')}<ellipse cx="44" cy="46" rx="6" ry="12" fill="#fff" opacity=".6" transform="rotate(24 44 46)"/>${ff(60, 60, 1.050, 'grin', r, '#2F6FB8')}</g>`,
 fish:r => `<g class="rg-hover">${V('M20 50L2 32Q-2 52 4 72z', '#F2893E', '#A84E14')}${VE(62, 52, 44, 30, '#FF9F56', '#A84E14')}${V('M48 24Q62 4 82 24z', '#F2893E', '#A84E14')}${S('M34 40q8 12 0 26M44 34q9 18 0 36', '#fff', 4, 'opacity=".75"')}${ff(74, 50, .95, 'o', r, '#7A3A1A')}${V('M52 62q-10 10-18 8q6-10 18-8z', '#F2893E', '#A84E14', 1.200)}</g><circle cx="112" cy="30" r="4" fill="#fff" opacity=".7" class="rg-rise"/><circle cx="106" cy="18" r="2.600" fill="#fff" opacity=".7" class="rg-rise"/>`,
 frog:r => `${VE(60, 64, 40, 26, '#7CCB62', '#3E7A36')}${VE(60, 74, 25, 14, '#E8F5C8')}${[38, 82].map(x => VE(x, 34, 14, 14, '#7CCB62', '#3E7A36')).join('')}<g transform="translate(60 34) scale(1.250)">${[-1, 1].map(k => `<g class="cm-blink"><circle cx="${k * 17.600}" cy="0" r="7" fill="#fff"/><circle cx="${k * 16.600}" cy=".6" r="4.800" fill="${INK}"/><circle cx="${k * 16.600 - 1.400}" cy="-1.400" r="1.700" fill="#fff"/></g>`).join('')}</g>${r ? S('M24 18l22 9M96 18l-22 9', INK, 3) : ''}${S('M40 58q20 13 40 0', '#3E5A2E', 2.600)}<ellipse cx="34" cy="60" rx="5" ry="3" fill="#FF8FAE" opacity=".7"/><ellipse cx="86" cy="60" rx="5" ry="3" fill="#FF8FAE" opacity=".7"/>${V('M22 88q-6-12 8-16l8 14zM98 88q6-12-8-16l-8 14z', '#6AB852', '#3E7A36', 1.400)}`,
 note:r => `<g class="rg-hover">${V('M46 14L98 4V60Q98 74 82 74T68 62T82 50Q86 50 88 51V22L56 28V72Q56 88 40 88T26 76T40 62Q44 62 46 63z', '#F27AB0', '#A8326E')}${ff(72, 34, .62, 'o', r, '#A8326E')}</g>${S('M12 30q6-6 12 0M10 40q8-7 16 0', '#fff', 2.400, 'class="cm-spark"')}`,
 can:r => `<g class="rg-sway" style="transform-origin:60px 90px">${VR(30, 18, 60, 68, 8, '#E5485A', '#8E1E34')}<rect x="30" y="38" width="60" height="30" fill="#fff" opacity=".9"/>${VE(60, 18, 30, 8, '#D9DEE8', '#7A8296')}${VE(60, 17, 10, 3, '#AAB2C4')}${ff(60, 50, 1, 'grin', r, '#C0283C')}${S('M38 78q22 8 44 0', '#fff', 1.500, 'opacity=".6"')}</g>`,
 weed:r => `${S('M60 90Q40 72 60 56Q82 40 60 24', '#3E8A4A', 9)}${S('M60 90Q40 72 60 56Q82 40 60 24', '#6FBF5E', 5)}${V('M44 76Q16 78 12 58Q38 56 44 76zM76 48Q104 52 110 30Q84 28 76 48zM72 80Q98 90 106 74Q88 64 72 80z', '#6FC063', '#3A7A3E')}${VE(58, 32, 25, 23, '#86D070', '#3A7A3E')}${ff(58, 32, .95, 'smug', r, '#2E6E3A')}${S('M48 10q-4-8-12-6M66 9q4-8 12-5', '#3E8A4A', 3)}`,
 bee:r => `<g class="rg-hover"><g class="rg-flap" style="transform-origin:58px 34px">${VE(42, 22, 13, 20, '#E4F4FF', '#8EB8D8')}${VE(74, 20, 13, 20, '#E4F4FF', '#8EB8D8')}</g>${V('M96 62l14 5-14 7z', '#4A343C', '#2A1A22', 1)}${VE(60, 58, 38, 27, '#FFC93C', '#8A5A10')}<path d="M74 34Q84 58 74 82L84 79Q95 58 84 37zM56 31.500Q63 58 56 84.500L66 84Q74 58 66 31.500z" fill="#4A343C"/>${ff(40, 55, .92, 'grin', r, '#8A5A10')}${S('M34 34q-4-14-14-14M46 32q0-12-4-18', '#4A343C', 2.500)}</g>`,
 nut:r => `<g class="rg-sway" style="transform-origin:60px 50px">${V('M36 8H84L108 50L84 92H36L12 50z', '#C2C9D8', '#5E667C', 2.200)}<circle cx="60" cy="50" r="27" fill="#8E96AC"/><circle cx="60" cy="50" r="24" fill="#DCE1EC"/><circle cx="60" cy="50" r="24" fill="url(#rgV)"/>${ff(60, 48, 1, 'grin', r, '#5E667C')}${S('M22 48l8 14M92 30l6 12', '#B5703A', 3, 'opacity=".7"')}</g>`,
 brush:r => `${rr(13, i => S(`M60 50L${(60 + Math.cos(i / 13 * 6.283) * 45).toFixed(1)} ${(50 + Math.sin(i / 13 * 6.283) * 41).toFixed(1)}`, i % 2 ? '#4E9FE0' : '#7CC8F5', 9))}${VE(60, 50, 27, 26, '#BFE6FF', '#2F7DB8')}${ff(60, 48, 1, 'o', r, '#2F6FB8')}<circle cx="22" cy="24" r="6" fill="#fff" opacity=".85" class="rg-rise"/><circle cx="100" cy="28" r="4.500" fill="#fff" opacity=".85" class="rg-rise"/>`,
 snow:r => `<g class="rg-sway" style="transform-origin:60px 90px">${VE(60, 56, 37, 34, '#F4FAFF', '#8EB0D0')}${S('M34 46q6-12 16-15M84 72q-8 9-16 10', '#C6DEF2', 3)}${ff(60, 54, 1.100, 'grin', r, '#3E7CC9')}${V('M44 20L50 2L68 14L62 26z', '#5DA9E9', '#2F6FA8')}</g>`,
 pen:r => `${VE(60, 54, 30, 36, '#3E4A6E', '#20283E')}${VE(60, 62, 21, 26, '#fff')}${V('M31 48Q14 60 20 76Q32 70 34 58zM89 48Q106 60 100 76Q88 70 86 58z', '#3E4A6E', '#20283E')}${ff(60, 38, .92, '', r, '#3E5CA8')}${V('M54 44h12l-6 8z', '#FFB03A', '#B9770E', 1)}${V('M40 90q4-8 16-4v4zM80 90q-4-8-16-4v4z', '#FFB03A', '#B9770E', 1)}${S('M34 56q26 12 52 0', '#E5485A', 6)}${V('M72 60l10 16-9 2-6-16z', '#E5485A', '#A82A3E', 1)}`,
 jack:r => `${VR(26, 52, 68, 38, 5, '#8A5CD6', '#4E2E96')}<path d="M60 52v38M26 70h68" stroke="#FFD23F" stroke-width="5"/>${S('M60 52l-9-6 18-5-18-5 18-5', '#C9CED8', 3)}<g class="rg-hover">${VE(60, 22, 23, 21, '#FFE1C8', '#B9805A')}${V('M38 12L30-6L50 2L60-12L70 2L90-6L82 12Q60 2 38 12z', '#F0567F', '#A82A56')}<circle cx="30" cy="-6" r="3.500" fill="#FFD23F"/><circle cx="60" cy="-12" r="3.500" fill="#FFD23F"/><circle cx="90" cy="-6" r="3.500" fill="#FFD23F"/>${ff(60, 22, .85, 'grin', r, '#8A5CD6')}</g>`,
 teddy:r => `${VE(60, 72, 26, 20, '#B88A6A', '#6E4A34')}${[37, 83].map(x => VE(x, 18, 11, 11, '#B88A6A', '#6E4A34') + `<circle cx="${x}" cy="19" r="5.500" fill="#E8C4A8"/>`).join('')}${VE(60, 38, 31, 28, '#C49878', '#6E4A34')}${VE(60, 49, 13, 9, '#F2DCC8')}${ff(60, 35, .95, 'smug', r, '#5A3E9E')}${S('M80 16l9 11M80 25l9-7M85 12l8 9', '#4A2A3A', 1.800)}${V('M42 66l12 5-12 6zM78 66l-12 5 12 6z', '#8A5CD6', '#4E2E96', 1)}${V('M52 76h14v10H52z', '#E8A0B8', '#A85A78', 1)}`,
 clock:r => `<g class="rg-breath">${[30, 90].map(x => VE(x, 14, 12, 10, '#E8B94C', '#8A5E10')).join('')}${S('M40 84l-8 8M80 84l8 8', '#8A5E10', 5)}${VE(60, 52, 37, 37, '#8A5CD6', '#4E2E96')}<circle cx="60" cy="52" r="29" fill="#FFFDF3"/>${rr(12, i => S(`M${(60 + Math.cos(i / 6 * Math.PI) * 27).toFixed(1)} ${(52 + Math.sin(i / 6 * Math.PI) * 27).toFixed(1)}L${(60 + Math.cos(i / 6 * Math.PI) * 24).toFixed(1)} ${(52 + Math.sin(i / 6 * Math.PI) * 24).toFixed(1)}`, '#4E2E96', 2))}${ff(60, 50, .95, 'smug', r, '#7A5CC8')}<g class="cm-spin2">${S('M60 52V30', '#E5486B', 2.500)}</g></g>`,
 ticket:r => `<g class="rg-hover">${V('M10 28Q10 22 16 22H104Q110 22 110 28V42Q102 44 102 50T110 58V74Q110 80 104 80H16Q10 80 10 74V58Q18 56 18 50T10 42z', '#FFD98A', '#B9770E')}${S('M84 26v50', '#B9770E', 2, 'stroke-dasharray="4 4"')}${ff(50, 48, 1.100, 'grin', r, '#C7650E')}${S('M92 38h10M92 46h10M92 54h7', '#B9770E', 2.200)}</g>`,
 /* บอส */
 rust:r => `${V('M8 88Q0 44 32 26Q60 10 90 26Q120 44 112 88Q60 96 8 88z', r ? '#D8562A' : '#C4703E', '#6A2E12', 2.400)}${[[24, 58, 8], [96, 50, 9], [88, 78, 6], [32, 80, 5], [48, 30, 5]].map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="#8E4420"/><circle cx="${a[0] - 1}" cy="${a[1] - 1}" r="${a[2] * .55}" fill="#A85A30"/>`).join('')}${S('M18 70l10-4 6 6M102 66l-8 6 4 8M60 20l-4 9 8 4', '#6A2E12', 2.200)}${V('M108 62q20-6 18-24q-12 2-12 10q-9 0-8 8zM12 62q-20-6-18-24q12 2 12 10q9 0 8 8z', '#A85A30', '#6A2E12')}${crn(60, 16, 1.150)}${ff(60, 56, 1.500, 'grin', r, '#A8421A')}`,
 storm:r => `<g class="rg-hover">${V('M20 78a20 20 0 0 1 2-40a30 30 0 0 1 52-18a26 26 0 0 1 32 34a16 16 0 0 1-6 24z', r ? '#4A3E7E' : '#7C78A8', '#322C56', 2.400)}${S('M24 60q10-8 18 0M80 34q10-4 14 6', '#A9A4D0', 3)}${crn(64, 12, 1.100)}${ff(62, 50, 1.450, 'grin', r, '#5A4AB8')}</g><path d="M36 78l-9 14 8-3-5 10M88 78l-9 14 8-3-5 10M62 82l-7 11 7-2-4 8" stroke="#FFE36E" stroke-width="3.500" fill="none" stroke-linejoin="round" class="cm-spark"/>`,
 dark:r => `<circle cx="60" cy="50" r="54" fill="#1E1636" opacity=".4" class="cm-pulse"/>${V('M22 90Q6 60 16 34Q32 4 60 6Q90 4 104 34Q114 62 98 90l-12-8-12 9-14-9-14 9-12-9z', r ? '#4A1E56' : '#352A5E', '#120C24', 2.400)}${S('M24 40q6-18 20-22', '#7A66B8', 3)}${crn(60, 6, 1.100)}${ff(60, 48, 1.500, 'grin', r, '#B79CF2')}${V('M100 56q18-4 16-20l-7 4-4-6q-2 10-10 12z', '#352A5E', '#120C24')}<g transform="translate(110 30)">${VE(0, 0, 8, 9, '#FFF3C4', '#8A7A4A')}${S('M-3 8h6M-2 11h4', '#8A7A4A', 2)}${S('M-9-6l18 14', '#E5283C', 2.500)}</g>`,
 croc:r => `${V('M100 74Q124 70 118 44Q108 52 98 54z', '#5A9E56', '#2A5A30')}${VE(66, 68, 42, 24, r ? '#4E8A3A' : '#69B05E', '#2A5A30', 2.200)}${VE(64, 78, 28, 12, '#E8F0B8')}${rr(4, i => V(`M${70 + i * 10} ${46 + i * 2}l5-9 6 10z`, '#4A8A48', '#2A5A30', 1.200))}<g class="rg-breath">${V('M4 62Q2 46 20 44Q34 20 56 26Q78 32 74 54Q66 70 40 70Q10 74 4 62z', r ? '#5E9A40' : '#79BF6A', '#2A5A30', 2.200)}${[42, 62].map(x => VE(x, 26, 10, 10, '#79BF6A', '#2A5A30') + `<g class="cm-blink"><circle cx="${x}" cy="26" r="6.500" fill="#FFF3B0"/><ellipse cx="${x}" cy="26.500" rx="${r ? 1.800 : 3.200}" ry="5.500" fill="${r ? '#C0102A' : INK}"/><circle cx="${x - 1.500}" cy="24" r="1.600" fill="#fff"/></g>`).join('')}${r ? S('M32 14l18 6M74 16l-15 5', INK, 3.500) : ''}<path d="M8 62Q36 72 68 58Q50 82 24 78Q10 74 8 62z" fill="#8E2A44"/>${rr(8, i => `<path d="M${11 + i * 7} ${63.500 + Math.sin(i / 7 * 3.100) * 3}l3 6 3.500-6z" fill="#fff"/>`)}<circle cx="13" cy="50" r="2" fill="#2A5A30"/><circle cx="22" cy="48" r="2" fill="#2A5A30"/></g>${V('M40 12Q62-6 84 12L78 18Q62 8 46 18z', '#5DB4E8', '#2F6FA8')}${S('M4 90q10-5 20 0t20 0 20 0 20 0 20 0 14-1', '#8FD3F5', 4)}`,
 speaker:r => `${[-1, 1].map(k => S(`M${60 + k * 36} 60q${k * 14} 2 ${k * 18}-${r ? 22 : 8}`, '#3A3346', 7) + VE(60 + k * 54, r ? 36 : 50, 8, 8, '#F2F4FA', '#5C6478')).join('')}${VR(24, 2, 72, 88, 10, r ? '#5A1E3E' : '#4A3E66', '#1E1630')}<g class="cm-beat">${VE(60, 64, 23, 22, '#2A2240', '#8E82B8')}${VE(60, 64, 14, 13, r ? '#E5283C' : '#F06CA2', '#8A1E4E')}</g>${VR(32, 8, 56, 32, 8, '#2A2240', '#8E82B8')}${ff(60, 21, 1.050, 'grin', r, '#F06CA2')}${V('M20 22Q22-14 60-14T100 22L92 24Q90-5 60-5T28 24z', '#F06CA2', '#8A1E4E')}${VR(12, 14, 15, 24, 6, '#FFD23F', '#A87410')}${VR(93, 14, 15, 24, 6, '#FFD23F', '#A87410')}${S('M6 72q-6-6 0-14M114 72q6-6 0-14M0 78q-10-12 0-26M120 78q10-12 0-26', r ? '#FF6F8A' : '#CDB9F0', 3, 'class="cm-spark"')}`,
 flower:r => `${S('M60 92Q54 76 60 62', '#3A7A3E', 11)}${S('M60 92Q54 76 60 62', '#6FBF5E', 6)}${V('M52 88Q18 96 6 72Q36 64 52 88zM68 88Q102 96 114 72Q84 64 68 88z', '#5DAE5A', '#2E6A36')}<g class="rg-sway" style="transform-origin:60px 80px">${rr(9, i => `<g transform="rotate(${i * 40} 60 38)">${V('M60 34Q42 10 60-10Q78 10 60 34z', r ? '#D82E5E' : i % 2 ? '#F27AA8' : '#FF9CC2', '#A82A5E')}</g>`)}${VE(60, 38, 27, 26, r ? '#B8703A' : '#FFD877', '#A8701E', 2)}${ff(60, 35, 1.200, 'big', r, '#A82A5E')}</g>${S('M20 74q-14-10-8-28q8-4 8 6M100 74q14-10 8-28q-8-4-8 6', '#4E9A4A', 4.500)}`,
 robot:r => `${VR(20, 76, 80, 15, 7, '#3E4660', '#1E2436')}${rr(5, i => `<circle cx="${30 + i * 15}" cy="84" r="4.500" fill="#8E96AC"/>`)}${VR(24, 36, 72, 44, 8, r ? '#E56A3A' : '#5DB4E8', '#1E5A8A')}${VR(34, 60, 52, 14, 4, '#1E2436')}<path d="M38 67h${r ? 44 : 24}" stroke="${r ? '#FF4F5E' : '#7FE0A8'}" stroke-width="5" stroke-linecap="round"/>${VR(28, 2, 64, 38, 14, '#EEF3FA', '#5E7A9A')}${VR(34, 9, 52, 25, 10, '#1E2A44')}<g>${[-1, 1].map(k => `<g class="cm-blink"><rect x="${60 + k * 13 - 6}" y="14" width="12" height="${r ? 7 : 13}" rx="4" fill="${r ? '#FF4F5E' : '#8FF0FF'}"/></g>`).join('')}${S(r ? 'M50 29l4-3 4 3 4-3 4 3 4-3' : 'M54 28q6 4 12 0', r ? '#FF4F5E' : '#8FF0FF', 2.200)}</g>${S('M60 2V-8', '#5E7A9A', 3)}<circle cx="60" cy="-10" r="4.500" fill="${r ? '#FF4F5E' : '#FFD23F'}" class="cm-spark"/>${[-1, 1].map(k => S(`M${60 + k * 36} 50q${k * 14} 0 ${k * 16} 12`, '#5E7A9A', 7) + `<g class="cm-spin2">${rr(8, i => S(`M${60 + k * 54} 68L${(60 + k * 54 + Math.cos(i / 4 * Math.PI) * 14).toFixed(1)} ${(68 + Math.sin(i / 4 * Math.PI) * 14).toFixed(1)}`, i % 2 ? '#FF9CC2' : '#7CC8F5', 6))}<circle cx="${60 + k * 54}" cy="68" r="6" fill="#EEF3FA"/></g>`).join('')}`,
 yeti:r => `${V('M14 90Q2 60 18 40Q22 6 60 4Q98 6 102 40Q118 60 106 90l-10-6-9 7-9-6-9 7-9-6-9 6-9-7-9 6-9-7z', r ? '#C4D4F2' : '#EAF3FF', '#6E8EB8', 2.400)}${rr(5, i => S(`M${26 + i * 17} ${64 + i % 2 * 8}q4 6 8 0`, '#B8D0EC', 2.200))}${V('M94 14q18-2 20-20q-14 2-28 10zM26 14q-18-2-20-20q14 2 28 10z', '#8EB8DE', '#4E7AA8')}${VE(60, 44, 30, 25, '#A9C8EC', '#6E8EB8')}${ff(60, 41, 1.300, 'sad', r, '#2F6FB8')}${S('M26 74q34 18 68 0', '#E5485A', 9)}${V('M82 74l12 22-12 1-8-19z', '#E5485A', '#A82A3E', 1.200)}${VE(16, 76, 11, 10, '#EAF3FF', '#6E8EB8')}${VE(104, 76, 11, 10, '#EAF3FF', '#6E8EB8')}`,
 windup:r => `${S('M98 40h16', '#B9770E', 5)}<g class="cm-spin2">${VE(116, 32, 5, 7, '#FFD23F', '#8A5E10')}${VE(116, 48, 5, 7, '#FFD23F', '#8A5E10')}</g>${VR(40, 74, 14, 18, 4, '#2E3A6E', '#141C3E')}${VR(66, 74, 14, 18, 4, '#2E3A6E', '#141C3E')}${VR(28, 42, 64, 38, 10, r ? '#A81E3E' : '#E5485A', '#7A1426')}${S('M60 44v34M34 50h52M34 62h52', '#FFD23F', 3)}${VE(30, 46, 11, 7, '#FFD23F', '#8A5E10')}${VE(90, 46, 11, 7, '#FFD23F', '#8A5E10')}${VR(32, 8, 56, 40, 14, '#FFE1C8', '#A8704A')}<rect x="54" y="33" width="12" height="13" rx="2" fill="#F7F0E8" stroke="#A8704A" stroke-width="1.200"/>${ff(60, 23, 1.100, '', r, '#3E5CA8')}${S('M50 35q-10 5-14-2M70 35q10 5 14-2', '#5A3A2A', 3.500)}${VR(34, -24, 52, 34, 7, '#2E3A6E', '#141C3E')}<rect x="34" y="2" width="52" height="6" fill="#FFD23F"/>${crn(60, -18, .75)}`,
 delay:r => `<circle cx="60" cy="42" r="60" fill="url(#rgG)" opacity=".3"/><g class="rg-cape">${V('M24 44Q0 80-4 94Q30 86 60 92T124 94Q120 80 96 44z', r ? '#8E1436' : '#5A3EA8', '#2A1656', 2)}</g>${V('M30 88Q24 56 60 54T90 88Q60 96 30 88z', '#3A2A6E', '#1A0E3A')}${S('M60 58v30M46 62l-4 24M74 62l4 24', '#FFD23F', 1.800)}<g class="rg-breath">${VE(60, 34, 37, 36, '#E8B94C', '#7A4E08', 2.200)}<circle cx="60" cy="34" r="30" fill="${r ? '#FFE4E4' : '#FFFBEC'}"/>${rr(12, i => S(`M${(60 + Math.cos(i / 6 * Math.PI) * 28).toFixed(1)} ${(34 + Math.sin(i / 6 * Math.PI) * 28).toFixed(1)}L${(60 + Math.cos(i / 6 * Math.PI) * (i % 3 ? 25.500 : 23)).toFixed(1)} ${(34 + Math.sin(i / 6 * Math.PI) * (i % 3 ? 25.500 : 23)).toFixed(1)}`, '#5A3EA8', i % 3 ? 1.500 : 2.600))}${ff(60, 32, 1.150, 'grin', r, '#7A3EC8')}</g>${crn(60, -6, 1.350)}${[-1, 1].map(k => S(`M${60 + k * 28} 64q${k * 16} 2 ${k * 22}-12`, '#3A2A6E', 8) + VE(60 + k * 51, 50, 7, 7, '#FFFBEC', '#7A4E08')).join('')}<g transform="translate(114 44)">${S('M0 44V-26', '#B9770E', 4)}${V('M-9-40H9L0-28zM0-28L9-16H-9z', '#BDE7F7', '#7A4E08')}<path d="M-5-19h10l-5-6z" fill="#F2A93B"/></g>`,
};
function rFoe(k, r){ return `<g class="${r ? 'rg-idle rgd' : 'rg-idle'}">${(FA[k] || FA.leaf)(r)}</g>`; }
function rFoeBust(k, r){ return `<svg viewBox="0 0 120 96" class="rg-bust">${rFoe(k, r)}</svg>`; }
/* ---------- ฉากของแต่ละบท ---------- */
let SID = 0;
const SKY = [['#6FBDF2', '#DDF1FF'], ['#6D7F9E', '#B9C6D8'], ['#141232', '#3E3670'], ['#8FCBEA', '#FFF0D2'], ['#1C1140', '#7A2E78'], ['#7CCBC0', '#EAF7CF'], ['#1B2138', '#3E4A6E'], ['#A9C4E4', '#F0F6FC'], ['#2A1C52', '#6A4494'], ['#2A1656', '#FF9E7A']];
const DARKC = [2, 4, 6, 8, 9];
const bR = (x, y, w, h, f, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o || ''}/>`;
const cloudS = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o || .9}"><ellipse cx="0" cy="8" rx="34" ry="9" fill="#fff"/><circle cx="-14" cy="0" r="12" fill="#fff"/><circle cx="4" cy="-6" r="16" fill="#fff"/><circle cx="20" cy="2" r="10" fill="#fff"/></g>`;
/* ตึกเรียงสองชั้น หน้าต่างเปิดปิดตามฉาก */
function skyline(base, c1, c2, win, lit, seed){ let k = seed || 5; const R1 = () => { k = (k * 9301 + 49297) % 233280; return k / 233280; }; let o = ''; for (let L = 0; L < 2; L++) { let x = -8 - L * 14; while (x < 392) { const w = 24 + R1() * 26, h = (L ? 36 : 74) + R1() * (L ? 52 : 70); o += `<rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${L ? c2 : c1}"/><rect x="${x.toFixed(0)}" y="${(base - h).toFixed(0)}" width="${(w * .3).toFixed(0)}" height="${h.toFixed(0)}" fill="#fff" opacity=".1"/>`;
    if (R1() > .6) o += `<rect x="${(x + w / 2).toFixed(0)}" y="${(base - h - 12).toFixed(0)}" width="2" height="12" fill="${L ? c2 : c1}"/>`;
    for (let wy = base - h + 7; wy < base - 8; wy += 10) for (let wx = x + 4; wx < x + w - 5; wx += 8) if (R1() < lit) o += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="4" height="5" fill="${win}" opacity="${(.4 + R1() * .5).toFixed(2)}"/>`; x += w + R1() * 5; } } return o; }
const treeS = (x, y, s, c, c2) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-20" width="6" height="22" fill="#8A6244"/><circle cx="0" cy="-34" r="17" fill="${c}"/><circle cx="-12" cy="-24" r="12" fill="${c}"/><circle cx="12" cy="-24" r="12" fill="${c}"/><circle cx="-5" cy="-40" r="8" fill="${c2}" opacity=".8"/></g>`;
const pineS = (x, y, s, sn) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-6" width="6" height="8" fill="#7A5A44"/>${[0, 1, 2].map(i => `<path d="M${-20 + i * 4} ${-4 - i * 15}L0 ${-32 - i * 14}L${20 - i * 4} ${-4 - i * 15}z" fill="#5E9A86"/>${sn ? `<path d="M${-9 + i * 1.500} ${-19 - i * 15}L0 ${-32 - i * 14}L${9 - i * 1.500} ${-19 - i * 15}Q0 ${-13 - i * 15} ${-9 + i * 1.500} ${-19 - i * 15}z" fill="#fff"/>` : ''}`).join('')}</g>`;
const starsS = n => rr(n, i => `<circle cx="${(i * 97 + 13) % 388}" cy="${(i * 53 + 7) % 170}" r="${.8 + i % 3 * .5}" fill="#fff" opacity="${.4 + i % 4 * .15}"/>`);
const BACK = [
 () => cloudS(70, 60, 1) + cloudS(300, 40, 1.200) + `<circle cx="336" cy="70" r="24" fill="#FFF6CE"/>` + skyline(214, '#B9D3EC', '#9FBFDE', '#fff', .55, 5) + treeS(20, 222, 1.100, '#7CC48A', '#A9E0A4') + treeS(372, 222, 1.200, '#6DB87E', '#9ED9A0') + treeS(200, 218, .7, '#8ACB90', '#B4E6AE'),
 () => cloudS(60, 40, 1.900, .5) + cloudS(250, 28, 2.300, .5) + cloudS(360, 70, 1.500, .4) + skyline(214, '#7E90AE', '#67799A', '#FFE9A8', .4, 9) + bR(0, 170, 390, 50, '#B9C6D8', 'opacity=".35"'),
 () => starsS(46) + `<circle cx="312" cy="58" r="25" fill="#FFF3C8"/><circle cx="302" cy="51" r="22" fill="#1C1940"/>` + skyline(214, '#26224E', '#1A1738', '#FFE08A', .05, 7) + `<path d="M40 214L-10 60L60 40z" fill="#FFF3B0" opacity=".12"/><path d="M330 214L250 70L330 50z" fill="#FFF3B0" opacity=".1"/>`,
 () => cloudS(90, 50, 1.100) + cloudS(330, 70, .8) + `<circle cx="60" cy="86" r="26" fill="#FFF3C4"/>` + skyline(170, '#C6DCE6', '#B2CFDC', '#fff', .4, 21) + [[14, '#C98A5E', '#8E4E38'], [150, '#E0B27A', '#A8624A'], [284, '#B97A58', '#7A4436']].map(([x, a, b]) => bR(x, 158, 92, 56, a) + rr(9, i => bR(x + i * 10.500, 158, 1.200, 56, '#0002')) + `<path d="M${x - 14} 162L${x + 20} 124H${x + 72}L${x + 106} 162z" fill="${b}"/><path d="M${x - 14} 162H${x + 106}v5H${x - 14}z" fill="#0002"/>` + bR(x + 14, 174, 20, 22, '#FFE9B8') + bR(x + 58, 174, 20, 22, '#FFE9B8') + bR(x + 23, 174, 2, 22, b) + bR(x + 67, 174, 2, 22, b)).join('') + treeS(134, 216, 1, '#6DB87E', '#9ED9A0') + treeS(270, 216, .9, '#7CC48A', '#A9E0A4'),
 () => starsS(24) + `<path d="M0 26H390M0 46H390" stroke="#8E86B8" stroke-width="4"/>${rr(20, i => `<path d="M${i * 20} 46l10-20 10 20" stroke="#8E86B8" stroke-width="2" fill="none"/>`)}` + [[50, '#FF6FB0', -14], [130, '#7FE0FF', 6], [260, '#FFE36E', -6], [340, '#B79CFF', 14]].map(([x, c, d]) => bR(x - 7, 44, 14, 12, '#2A2240') + `<path d="M${x - 5} 56L${x + d * 5 - 42} 220H${x + d * 5 + 42}L${x + 5} 56z" fill="${c}" opacity=".26"/>`).join('') + bR(110, 84, 170, 92, '#0E0A26', 'rx="6"') + bR(116, 90, 158, 80, '#F06CA2', 'rx="4"') + bR(116, 90, 158, 80, 'url(#rgM)', 'rx="4"') + `<path d="M195 158C150 130 158 100 180 104Q190 106 195 116Q200 106 210 104C232 100 240 130 195 158z" fill="#fff"/>` + [22, 322].map(x => bR(x, 96, 46, 118, '#1E1638', 'rx="4"') + [116, 150, 184].map(y => `<circle cx="${x + 23}" cy="${y}" r="14" fill="#3A2E60"/><circle cx="${x + 23}" cy="${y}" r="6" fill="#8E82B8"/>`).join('')).join(''),
 () => `<path d="M80 0L10 220H70L130 0zM210 0L170 220H240L270 0zM330 0L320 220H380L390 0z" fill="#fff" opacity=".2"/>` + skyline(200, '#A9D6C0', '#8EC6AC', '#E8F8D8', .3, 31) + rr(9, i => treeS(i * 50 - 6, 226 + i % 2 * 6, 1.500 + i % 3 * .3, ['#4E9A5A', '#5DAE66', '#3E8A50'][i % 3], '#8ED08A')) + rr(7, i => `<path d="M${20 + i * 58} 0q${i % 2 ? 14 : -14} 40 0 ${70 + i * 17 % 50}" stroke="#4E9A4A" stroke-width="4" fill="none"/>${rr(4, j => `<ellipse cx="${20 + i * 58 + (j % 2 ? 9 : -9)}" cy="${18 + j * 17}" rx="8" ry="4.500" fill="${j % 2 ? '#7CCB6E' : '#5DB05A'}" transform="rotate(${j % 2 ? 24 : -24} ${20 + i * 58} ${18 + j * 17})"/>`)}`),
 () => bR(0, 0, 390, 220, '#2A3350') + rr(6, i => bR(i * 78 - 6, 0, 10, 220, '#3E4A6E') + bR(i * 78 - 6, 0, 3, 220, '#5E6C94')) + bR(0, 40, 390, 9, '#4E5A80') + bR(0, 49, 390, 3, '#1A2038') + [60, 195, 330].map(x => bR(x - 30, 58, 60, 6, '#FFF6D0') + `<path d="M${x - 28} 64L${x - 70} 220H${x + 70}L${x + 28} 64z" fill="#FFF3C0" opacity=".13"/>`).join('') + [[18, '#F06CA2'], [154, '#FFD23F'], [286, '#F06CA2']].map(([x, c]) => `<g transform="translate(${x} 118)">${bR(0, 0, 88, 96, c, 'rx="20"')}${bR(0, 0, 88, 96, 'url(#rgM)', 'rx="20"')}${bR(10, 14, 68, 34, '#1E2A44', 'rx="10"')}<path d="M16 18h26l-14 26H16z" fill="#fff" opacity=".22"/>${bR(0, 60, 88, 6, '#fff')}<circle cx="16" cy="76" r="5" fill="#FFF6C8"/><circle cx="72" cy="76" r="5" fill="#FFF6C8"/></g>`).join(''),
 () => cloudS(80, 44, 1.500, .7) + cloudS(290, 60, 1.700, .7) + skyline(214, '#C2D4E8', '#A9C0DA', '#FFF3C8', .35, 17) + [24, 84, 316, 372].map((x, i) => pineS(x, 222, 1.300 + i % 2 * .35, 1)).join('') + `<path d="M0 206Q60 192 130 206T270 204T390 200V222H0z" fill="#fff"/>`,
 () => bR(0, 0, 390, 220, '#3A2866') + rr(14, i => bR(i * 28, 0, 14, 220, '#432F74')) + [58, 116, 174].map((y, r) => bR(0, y, 390, 7, '#C98A5E') + bR(0, y + 7, 390, 4, '#0004') + rr(8, i => { const x = 14 + i * 50, k = (i + r * 3) % 5; return `<g transform="translate(${x} ${y})">` + [`<rect x="0" y="-26" width="28" height="26" rx="3" fill="#F06CA2"/><path d="M14-26v26M0-13h28" stroke="#FFE36E" stroke-width="4"/><path d="M14-26q-10-10-10 0M14-26q10-10 10 0" stroke="#FFE36E" stroke-width="3" fill="none"/>`, `<circle cx="14" cy="-13" r="13" fill="#7FB8F2"/><path d="M1-13h26M14-26q8 13 0 26" stroke="#fff" stroke-width="3" fill="none"/>`, `<rect x="0" y="-16" width="34" height="12" rx="5" fill="#7FD0A8"/><circle cx="8" cy="-4" r="4" fill="#2A2240"/><circle cx="26" cy="-4" r="4" fill="#2A2240"/><rect x="5" y="-13" width="22" height="5" rx="2" fill="#fff"/>`, `<circle cx="14" cy="-20" r="9" fill="#C49878"/><circle cx="7" cy="-28" r="4" fill="#C49878"/><circle cx="21" cy="-28" r="4" fill="#C49878"/><ellipse cx="14" cy="-6" rx="11" ry="8" fill="#B88A6A"/>`, `<path d="M2 0L14-30L26 0z" fill="#FFC93C"/><path d="M6-10h16M10-20h8" stroke="#F06CA2" stroke-width="3"/>`][k] + '</g>'; })).join('') + `<path d="M0 14Q98 44 195 16T390 14" stroke="#1E1438" stroke-width="2" fill="none"/>${rr(14, i => `<circle cx="${12 + i * 28}" cy="${28 + Math.sin(i * .9) * 7}" r="4" fill="${['#FFE36E', '#FF8FB8', '#7FE0FF', '#A9F0B8'][i % 4]}"/>`)}` + bR(0, 0, 390, 220, '#1A0E3A', 'opacity=".25"'),
 () => starsS(50) + `<circle cx="195" cy="216" r="120" fill="#FFD27A" opacity=".35"/><circle cx="195" cy="216" r="84" fill="#FFE9B0" opacity=".6"/>` + `<g opacity=".92"><circle cx="195" cy="104" r="72" fill="#FFF6E0" opacity=".16"/><circle cx="195" cy="104" r="66" fill="none" stroke="#FFE08A" stroke-width="5"/>${rr(12, i => `<path d="M${(195 + Math.cos(i / 6 * Math.PI) * 60).toFixed(1)} ${(104 + Math.sin(i / 6 * Math.PI) * 60).toFixed(1)}L${(195 + Math.cos(i / 6 * Math.PI) * 50).toFixed(1)} ${(104 + Math.sin(i / 6 * Math.PI) * 50).toFixed(1)}" stroke="#FFE08A" stroke-width="${i % 3 ? 2 : 5}"/>`)}<path d="M195 104V62M195 104L228 122" stroke="#FFE08A" stroke-width="5" stroke-linecap="round"/></g>` + `<g transform="translate(0 44)">${skyline(214, '#5A2E6E', '#3E1E56', '#FFD98A', .3, 41)}</g>` + `<path d="M-10 150Q100 90 180 40" stroke="#F4EEF8" stroke-width="7" fill="none" opacity=".5"/><path d="M400 130Q320 90 250 20" stroke="#F4EEF8" stroke-width="6" fill="none" opacity=".45"/>`,
];
/* พื้นที่ใต้คาน */
const UNDER = [
 () => bR(0, 256, 390, 80, '#8E9AAA') + bR(0, 256, 390, 14, '#0002') + rr(8, i => bR(i * 54, 296, 30, 4, '#fff', 'opacity=".8"')) + [[30, '#F06CA2'], [190, '#FFC93C'], [310, '#6FB3E8']].map(([x, c]) => `<rect x="${x}" y="272" width="42" height="14" rx="6" fill="${c}"/><path d="M${x + 7} 273l5-9h18l6 9z" fill="#DFF1FC"/><circle cx="${x + 10}" cy="287" r="4.500" fill="#2E2A3A"/><circle cx="${x + 32}" cy="287" r="4.500" fill="#2E2A3A"/>`).join(''),
 () => bR(0, 256, 390, 80, '#4E5A70') + rr(9, i => `<ellipse cx="${20 + i * 45}" cy="${278 + i % 3 * 18}" rx="${18 + i % 3 * 6}" ry="4" fill="#A9C4DE" opacity=".5"/>`) + bR(80, 262, 5, 60, '#FFE9A8', 'opacity=".3"') + bR(250, 262, 7, 60, '#FF8FA8', 'opacity=".25"'),
 () => bR(0, 256, 390, 80, '#16132C') + rr(5, i => `<circle cx="${40 + i * 80}" cy="292" r="26" fill="#FFE08A" opacity=".07"/>`),
 () => bR(0, 256, 390, 80, '#4E9FC4') + bR(0, 256, 390, 80, 'url(#rgM)', 'opacity=".5"') + rr(12, i => `<path d="M${(i * 67) % 380} ${268 + i * 5}q9-4 18 0t18 0" stroke="#fff" stroke-width="1.800" fill="none" opacity=".6"/>`) + `<path d="M50 292q46 18 100 0l-8 16H62z" fill="#A8623E"/><path d="M84 292v-16h34v16" fill="#F6D08A"/><path d="M78 278q23-16 46 0z" fill="#E5708A"/>` + [[250, 296], [320, 282]].map(([x, y]) => `<ellipse cx="${x}" cy="${y + 4}" rx="22" ry="6" fill="#5FAE78"/><path d="M${x} ${y + 2}C${x - 16} ${y - 4} ${x - 12} ${y - 18} ${x - 6} ${y - 20}Q${x} ${y - 28} ${x + 6} ${y - 20}C${x + 12} ${y - 18} ${x + 16} ${y - 4} ${x} ${y + 2}z" fill="#F9A8C4"/>`).join(''),
 () => bR(0, 256, 390, 80, '#1A1036') + rr(24, i => `<circle cx="${i * 17}" cy="${300 + i % 3 * 5}" r="10" fill="#0C0720"/><path d="M${i * 17} 298l${i % 2 ? 6 : -6}-24" stroke="${['#FF6FB0', '#7FE0FF', '#FFE36E'][i % 3]}" stroke-width="3" stroke-linecap="round"/>`) + bR(0, 306, 390, 30, '#0C0720'),
 () => bR(0, 256, 390, 80, '#3E7A4A') + rr(14, i => `<path d="M${i * 30} 336q-14-34 0-62q14 28 0 62z" fill="${['#5DAE66', '#4E9A5A', '#74C478'][i % 3]}"/>`) + rr(6, i => `<circle cx="${28 + i * 66}" cy="${300 + i % 2 * 14}" r="6" fill="${['#FF9CC2', '#FFE36E', '#fff'][i % 3]}"/>`),
 () => bR(0, 256, 390, 80, '#3A4258') + rr(10, i => `<path d="M${i * 44 - 20} 336l24-80h10l-24 80z" fill="#FFC93C" opacity=".3"/>`) + `<rect x="30" y="284" width="50" height="28" rx="4" fill="#E5485A"/><path d="M42 284v-8h26v8" stroke="#8E96AC" stroke-width="4" fill="none"/><rect x="300" y="276" width="56" height="38" rx="3" fill="#5DB4E8"/><path d="M300 288h56M300 301h56" stroke="#2F6FA8" stroke-width="2"/>`,
 () => bR(0, 256, 390, 80, '#E8F2FC') + `<path d="M0 270Q80 256 170 272T390 266V336H0z" fill="#fff"/><path d="M0 306Q120 290 240 308T390 300V336H0z" fill="#D8E6F6"/>` + `<g transform="translate(66 308)"><circle r="16" fill="#fff"/><circle cy="-22" r="11" fill="#fff"/><circle cx="-4" cy="-24" r="1.500" fill="#333"/><circle cx="4" cy="-24" r="1.500" fill="#333"/><path d="M0-21l9 2-9 2z" fill="#F2893E"/><path d="M-10-14q10 5 20 0" stroke="#E5485A" stroke-width="4" fill="none"/></g>`,
 () => bR(0, 256, 390, 80, '#2A1C4A') + rr(7, i => `<g transform="translate(${20 + i * 58} ${302 + i % 2 * 12})"><rect x="-13" y="-22" width="26" height="24" rx="3" fill="${['#FF8FB8', '#7FD0A8', '#FFC93C', '#8FB8F2'][i % 4]}"/><path d="M0-22v24M-13-10h26" stroke="#fff" stroke-width="3"/></g>`),
 () => bR(0, 256, 390, 80, '#4A2260') + rr(6, i => `<ellipse cx="${i * 78}" cy="${290 + i % 2 * 18}" rx="64" ry="16" fill="#FFB89A" opacity=".35"/>`) + rr(10, i => `<circle cx="${20 + i * 39}" cy="${280 + i * 13 % 40}" r="1.800" fill="#FFF3C8"/>`),
];
/* คานคอนกรีต I-beam กับเสา ตามแบบทางวิ่งจริง */
function beam(d, sn, vine){ const a = d ? '#8A84A6' : '#E9E6EE', b = d ? '#6A6488' : '#C9C4D2', c = d ? '#474264' : '#9C96AC'; return `${[76, 314].map(x => bR(x - 17, 262, 34, 74, b) + bR(x - 17, 262, 9, 74, a) + bR(x + 10, 262, 7, 74, c) + `<path d="M${x - 40} 252H${x + 40}L${x + 20} 274H${x - 20}z" fill="${b}"/><path d="M${x - 40} 252H${x + 40}l-3 5H${x - 37}z" fill="${c}"/>`).join('')}
  ${bR(-4, 210, 398, 12, a)}${bR(-4, 210, 398, 3, '#fff', 'opacity=".7"')}${bR(-4, 222, 398, 24, b)}${bR(-4, 246, 398, 10, a)}${bR(-4, 253, 398, 4, c)}${bR(-4, 222, 398, 4, c, 'opacity=".6"')}${bR(-4, 231, 398, 3, '#F0A23A')}${bR(-4, 234, 398, 1.500, '#7A4E10')}${rr(10, i => bR(i * 42 + 4, 229, 4, 8, '#5E586E'))}${[195].map(x => bR(x, 210, 1.500, 46, c)).join('')}
  ${sn ? `<path d="M-4 212Q20 200 60 207T150 205T250 208T340 204T394 209V214Q360 224 330 215T240 217T140 215T60 219T-4 214z" fill="#fff"/>` : ''}${vine ? rr(8, i => `<path d="M${20 + i * 50} 212q${i % 2 ? 8 : -8} 26 ${i % 3 * 4} ${34 + i * 7 % 24}" stroke="#4E9A4A" stroke-width="3.500" fill="none"/><ellipse cx="${26 + i * 50}" cy="${232}" rx="7" ry="4" fill="#74C478"/><ellipse cx="${15 + i * 50}" cy="${244}" rx="7" ry="4" fill="#5DAE5A"/>`) : ''}`; }
/* ชานชาลา กระเบื้อง เส้นเหลืองปุ่มสัมผัส */
function plat(d, sn){ const t = d ? ['#6E688C', '#5E587C', '#4A4568'] : ['#F2EEF2', '#E3DDE6', '#CFC8D6'], L = d ? '#4E486C' : '#CFC6D6'; return `${bR(0, 330, 390, 150, t[1])}${bR(0, 330, 390, 7, '#5E586E')}${bR(0, 330, 390, 2.500, '#fff', 'opacity=".5"')}${bR(0, 337, 390, 7, d ? '#8A84A6' : '#fff')}${bR(0, 344, 390, 15, d ? '#C79A2A' : '#FFCB3A')}${rr(39, i => `<circle cx="${5 + i * 10}" cy="348.500" r="1.900" fill="#fff" opacity=".6"/><circle cx="${5 + i * 10}" cy="354.500" r="1.900" fill="#fff" opacity=".6"/>`)}${rr(12, i => `<path d="M${195 + (i - 5.500) * 36} 359L${195 + (i - 5.500) * 66} 480" stroke="${L}" stroke-width="1.400"/>`)}${[376, 400, 434].map(y => `<path d="M0 ${y}H390" stroke="${L}" stroke-width="1.400"/>`).join('')}<path d="M60 359L20 480H150L160 359z" fill="#fff" opacity="${d ? .05 : .3}"/>${bR(0, 359, 390, 121, 'url(#rgM)', 'opacity=".25"')}${sn ? `<path d="M0 366Q90 352 200 364T390 358V372Q300 384 190 374T0 380z" fill="#fff" opacity=".85"/>` : ''}`; }
function scene(c){ const id = 'sk' + (++SID), d = DARKC.includes(c); return `<svg class="rg-sc" viewBox="0 0 390 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${SKY[c][0]}"/><stop offset="1" stop-color="${SKY[c][1]}"/></linearGradient></defs>${bR(0, -260, 390, 520, `url(#${id})`)}${BACK[c]()}${UNDER[c]()}${beam(d, c === 7, c === 5)}${plat(d, c === 7)}</svg>${{1:'<i class="rg-wx rain"></i>', 7:'<i class="rg-wx snow"></i><i class="rg-wx snow b"></i>', 5:'<i class="rg-wx pol"></i>', 9:'<i class="rg-wx pol"></i>'}[c] || ''}`; }
/* ---------- บททั้งหมด ---------- */
const CHAPTERS = [
  {t:'ชานชาลาบ้านเรา', pool:['leaf', 'pigeon', 'rat'], boss:'rust', lv:1},
  {t:'ฝนถล่มกลางเมือง', pool:['cloud', 'pigeon', 'rock', 'rat'], boss:'storm', lv:9},
  {t:'คืนไฟดับ', pool:['bolt', 'rat', 'rock', 'cloud'], boss:'dark', lv:18},
  {t:'น้ำท่วมสถานีริมคลอง', pool:['drop', 'fish', 'frog', 'cloud'], boss:'croc', lv:26},
  {t:'คอนเสิร์ตคืนวันเสาร์', pool:['note', 'can', 'pigeon', 'bolt'], boss:'speaker', lv:33},
  {t:'ป่าเถาวัลย์บนราง', pool:['weed', 'bee', 'leaf', 'frog'], boss:'flower', lv:40},
  {t:'โรงซ่อมตอนเที่ยงคืน', pool:['nut', 'brush', 'rat', 'rock'], boss:'robot', lv:47},
  {t:'หิมะตกกลางกรุง', pool:['snow', 'pen', 'cloud', 'drop'], boss:'yeti', lv:54},
  {t:'ห้างของเล่นหลังปิดไฟ', pool:['jack', 'teddy', 'can', 'note'], boss:'windup', lv:61},
  {t:'ปลายสายสุดท้าย', pool:['clock', 'ticket', 'jack', 'bolt'], boss:'delay', lv:68},
];
/* เนื้อเรื่อง [ก่อนเข้าบท, ก่อนสู้บอส, หลังชนะบอส]  p = น้องชมพู, x = บอสของบทนั้น, k = ราชาดีเลย์ */
const STORY = [
 [['p', 'เช้านี้รถออกช้าไป 3 นาที ทั้งที่ไม่มีอะไรเสียเลยนะ'], ['k', 'หึหึ เวลา 3 นาทีนั้น ข้าขอเก็บไว้ก่อนละกัน'], ['p', 'ใครน่ะ! มีตัวป่วนเต็มชานชาลาเลย ไปช่วยกันเก็บกวาดเถอะ']],
 [['x', 'ขึ้นสนิม ขึ้นสนิม ทุกอย่างต้องขึ้นสนิม'], ['p', 'ระวังนะ โดนกัดแล้วเกราะเราจะบางลง']],
 [['x', 'โอ๊ย หลุดเป็นแผ่นเลย ราชาดีเลย์สั่งให้มานะ ข้าแค่ทำตาม'], ['p', 'ราชาดีเลย์เหรอ ต้องตามไปดูแล้วล่ะ']],
 [['p', 'ฝนตกหนักมาก คนวิ่งหลบเข้าสถานีกันหมดเลย'], ['p', 'ช่วยกันดูพื้นลื่นด้วยนะ แล้วไล่เมฆพวกนี้ไปที']],
 [['x', 'ข้าคือราชาพายุ ใครกล้าออกรถตอนฝนตก!'], ['p', 'พอเกจของเขาเต็ม เตรียมเกราะหรือฮีลไว้เลย']],
 [['x', 'ฮือ ที่จริงข้าแค่อยากมีเพื่อนตอนฟ้าร้อง'], ['p', 'งั้นมาตกแค่ตอนรดน้ำต้นไม้พอนะ']],
 [['p', 'ไฟดับทั้งเมืองเลย มองไม่เห็นอะไรสักอย่าง'], ['p', 'จับมือกันไว้ เดินตามไฟฉุกเฉินมานะ']],
 [['x', 'มืดแบบนี้ดีจะตาย ได้นอนกันทั้งเมือง'], ['p', 'ตัวธาตุแสงตีเขาแรงเป็นพิเศษนะ ลองพามาด้วย']],
 [['x', 'ปิดไฟนอนไม่ได้เหรอ ก็ได้ ข้าไปนอนเองก็ได้'], ['k', 'ใช้ไม่ได้เรื่องสักตัว งั้นเปิดประตูน้ำเลย!']],
 [['p', 'น้ำขึ้นมาถึงใต้สถานีริมคลองแล้ว'], ['p', 'โชคดีที่เราวิ่งอยู่บนคาน แต่มีตัวอะไรว่ายอยู่ข้างล่างน่ะ'], ['x', 'งับ!']],
 [['x', 'ขอโดยสารด้วยคนสิ ข้าถือแตะมาด้วยนะ เอ๊ย ถือปากมาด้วย'], ['p', 'เขากัดแล้วฟื้นเลือดได้ ต้องรุมให้ไวเลย']],
 [['x', 'ฟันโยกเลย ข้าแค่หิว ไม่ได้ตั้งใจงับรถ'], ['p', 'เดี๋ยวพาไปส่งที่บึงนะ ที่นั่นมีปลาให้กินเยอะเลย']],
 [['p', 'คืนนี้มีคอนเสิร์ต คนขึ้นรถเยอะเป็นพิเศษ'], ['p', 'แต่เสียงลำโพงเพี้ยนจนประกาศสถานีไม่ได้ยินเลย']],
 [['x', 'ดังอีก ดังกว่านี้อีก! ใครขอเบาเสียงข้าไม่ยอม!'], ['p', 'เสียงเขาทำให้มึนข้ามตาได้ ระวังตัวรักษาไว้ดีๆ']],
 [['x', 'เสียงแหบแล้ว... ขอเปิดเพลงช้าก็ได้'], ['p', 'เพราะดีออก คนกลับบ้านยิ้มกันทั้งขบวนเลย']],
 [['p', 'ตื่นมาอีกที เถาวัลย์ขึ้นเต็มรางไปหมด'], ['k', 'ป่านี้โตเร็วกว่ารถเจ้าวิ่งอีก ฮ่าๆ']],
 [['x', 'หิวจัง ขอชิมล้อยางสักเส้นได้ไหมจ๊ะ'], ['p', 'พิษของเธอทำให้เลือดค่อยๆ ลด สกิลรักษาล้างออกได้นะ']],
 [['x', 'อิ่มแดดก็พอแล้วจ้ะ ไม่กินล้อแล้ว'], ['p', 'งั้นย้ายไปอยู่กระถางหน้าสถานีนะ สวยเลย']],
 [['p', 'เที่ยงคืนแล้ว แต่ในโรงซ่อมยังมีเสียงเครื่องทำงานอยู่'], ['p', 'หุ่นล้างรถเดินเครื่องเองไม่ยอมหยุดเลย']],
 [['x', 'ต ร ว จ พ บ ค ร า บ  ล้าง ล้าง ล้าง ล้าง'], ['p', 'เขามีเกราะหนา ตีให้เกราะแตกก่อน แล้วค่อยปล่อยท่าไม้ตาย']],
 [['x', 'ภารกิจเสร็จสิ้น ทุกคนสะอาดแล้ว ขอปิดเครื่อง'], ['p', 'ฝันดีนะ พรุ่งนี้มีรถให้ล้างอีกเพียบเลย']],
 [['p', 'หิมะตกกรุงเทพ! ถ่ายรูปก่อนไหม'], ['p', 'เดี๋ยวๆ รางลื่นหมดแล้ว ไปดูกันว่าใครทำ']],
 [['x', 'ไม่มีใครเล่นปั้นหิมะกับเราเลย'], ['p', 'ตัวเขาใหญ่มาก แต่เหมือนจะเหงานะ ระวังโดนแช่แข็ง']],
 [['x', 'สนุกจัง ครั้งหน้ามาเล่นกันอีกได้ไหม'], ['p', 'ได้สิ แต่ขอวันหยุดนะ วันทำงานรถต้องวิ่ง']],
 [['p', 'ห้างปิดแล้ว แต่ของเล่นเดินกันเองทั้งชั้น'], ['k', 'ทหารของข้า ไขลานให้เต็มที่!']],
 [['x', 'หนึ่ง สอง หนึ่ง สอง ลุกขึ้นมาให้หมด!'], ['p', 'เขาปลุกลูกน้องที่ล้มแล้วให้ลุกได้ จะเก็บลูกน้องก่อนหรือรุมหัวหน้า เลือกเองเลย']],
 [['x', 'ลาน... หมด... แล้ว...'], ['p', 'เหลืออีกคนเดียวแล้วสินะ ไปเอาเวลาคืนกัน']],
 [['p', 'ปลายสายสุดท้าย เวลาที่หายไปทั้งหมดอยู่ที่นี่เอง'], ['k', 'มาจนได้นะ ที่นี่ไม่มีคำว่าตรงเวลา']],
 [['k', 'ขอแค่รถทุกคันช้าอีกนิดเดียว ทุกคนจะได้มีเวลาอยู่ด้วยกันนานขึ้น'], ['p', 'เราเข้าใจนะ แต่ข้างหน้ามีคนรอกลับบ้านอยู่ ขอเวลาคืนเถอะ']],
 [['k', 'ที่แท้คนรอเขาก็รักกันเหมือนกันนี่นา ข้าคืนให้ก็ได้'], ['p', 'ขอบคุณนะ แล้วแวะมานั่งรถเล่นด้วยกันได้ทุกวันเลย'], ['p', 'ทุกคนเก่งมาก รถออกตรงเวลาแล้วจ้า']],
];
const STAGES_PER = 10;
/* ---------- ภาพตัวละคร น้องรถไฟจากทั่วโลก ---------- */
let RUID = 0;
const INK = '#3B2340';
function rFace(x, y, s, eyes, mouth, plate){
  const eye = cx => eyes === 'closed' ? `<path d="M${cx - 3.5} 0 q3.5 3 7 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : eyes === 'happy' ? `<path d="M${cx - 3.5} 1.5 q3.5 -4 7 0" stroke="${INK}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    : eyes === 'sharp' ? `<g class="cm-blink"><path d="M${cx - 4} -2 l8 1.5 l-1 4 q-3 1.6 -6 0z" fill="${INK}"/><circle cx="${cx + 1}" cy="0" r="1" fill="#fff"/></g>`
    : eyes === 'big' ? `<g class="cm-blink"><ellipse cx="${cx}" cy="0" rx="4" ry="4.8" fill="${INK}"/><circle cx="${cx + 1.4}" cy="-1.7" r="1.6" fill="#fff"/><circle cx="${cx - 1.1}" cy="1.8" r=".8" fill="#fff"/></g>`
    : `<g class="cm-blink"><ellipse cx="${cx}" cy="0" rx="3" ry="3.6" fill="${INK}"/><circle cx="${cx + 1}" cy="-1.3" r="1.1" fill="#fff"/></g>`;
  const m = mouth === 'open' ? `<ellipse cx="0" cy="8" rx="3.6" ry="3" fill="#7A2340"/><ellipse cx="0" cy="9.2" rx="2.2" ry="1.2" fill="#FF8FA8"/>`
    : mouth === 'o' ? `<ellipse cx="0" cy="8" rx="2.2" ry="2.6" fill="#7A2340"/>`
    : mouth === 'grin' ? `<path d="M-5.5 6.5 q5.5 6.5 11 0z" fill="#7A2340"/><path d="M-3.8 7 h7.6" stroke="#fff" stroke-width="1.3"/>`
    : mouth === 'smug' ? `<path d="M-4 8 q4 2.4 8 -1.6" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`
    : `<path d="M-4 7 q4 4.6 8 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${plate ? `<ellipse cx="0" cy="3.5" rx="17" ry="13.5" fill="${plate}"/>` : ''}${eye(-7)}${eye(7)}<ellipse cx="-11.5" cy="5.5" rx="3" ry="2" fill="#FF8FB1" opacity=".8"/><ellipse cx="11.5" cy="5.5" rx="3" ry="2" fill="#FF8FB1" opacity=".8"/>${m}</g>`;
}
const rWheel = (x, y, r, c) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="${c || '#4A4060'}"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#B9B3C8"/><circle cx="${x}" cy="${y}" r="${r * .15}" fill="#4A4060"/></g>`;
const rWin = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c || '#BFE6FF'}"/><path d="M${x + 2} ${y + h - 3} l${Math.min(w, h) * .55} -${h * .6}" stroke="#fff" stroke-width="1.6" opacity=".7"/>`;
const SHAPES = {
  bullet(c){ return `<rect x="10" y="74" width="92" height="6" rx="3" fill="#5C5470"/>${[22, 36, 76, 90].map(x => rWheel(x, 80, 5)).join('')}
    <path d="M6 76 V42 Q6 30 18 30 H58 Q96 31 112 62 Q117 76 104 76 Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    <path d="M6 64 H100 Q108 64 112 68 L110 70 H6z" fill="${c.s}"/><path d="M6 69 H108" stroke="${c.a}" stroke-width="2.4"/>
    ${[12, 25, 38, 51].map(x => rWin(x, 38, 10, 10)).join('')}
    <path d="M70 34 Q92 37 104 52 L95 55 Q85 43 68 40Z" fill="${c.w || '#24305A'}"/><path d="M74 37 q10 1 18 8" stroke="#fff" stroke-width="1.6" opacity=".6" fill="none"/>
    ${rFace(92, 57, .9, c.e, c.m, c.pl || '#ffffffe6')}`; },
  maglev(c){ return `<rect x="0" y="84" width="120" height="8" rx="2" fill="#B9B3C8"/><path d="M8 80 h104" stroke="#6FE3FF" stroke-width="2.4" stroke-dasharray="6 5" class="rg-glow"/>
    <g class="rg-hover"><path d="M4 72 Q4 46 28 40 H78 Q106 42 116 66 Q118 74 108 74 H10 Q4 74 4 72Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    <path d="M4 62 H110" stroke="${c.s}" stroke-width="5"/><path d="M28 40 Q16 44 10 54" stroke="${c.a}" stroke-width="3" fill="none"/>
    ${[22, 36, 50].map(x => rWin(x, 46, 10, 9)).join('')}
    <path d="M74 43 Q98 45 108 58 L98 60 Q88 50 72 48Z" fill="${c.w || '#123A4A'}"/>${rFace(93, 59, .86, c.e, c.m, c.pl || '#ffffffe6')}</g>`; },
  box(c){ const p = c.p ? `<path d="M40 26 l10 -12 l10 12 M44 14 h12" stroke="#5C5470" stroke-width="2" fill="none"/>` : '';
    return `${p}<rect x="10" y="74" width="96" height="6" rx="3" fill="#5C5470"/>${[22, 34, 82, 94].map(x => rWheel(x, 80, 5.4)).join('')}
    <path d="M8 74 V38 Q8 26 20 26 H92 Q112 26 112 44 V74 Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    <rect x="8" y="58" width="104" height="7" fill="${c.s}"/>${c.a ? `<rect x="8" y="66" width="104" height="3" fill="${c.a}"/>` : ''}
    ${[14, 30, 46, 62].map(x => rWin(x, 33, 12, 14)).join('')}<path d="M27 32 v40 M60 32 v40" stroke="${c.d}" stroke-width="1" opacity=".35"/>
    <path d="M84 30 H98 Q110 30 110 40 V42 H84z" fill="${c.w || '#24305A'}"/>${rFace(95, 58, .92, c.e, c.m, c.pl || '#ffffffe6')}`; },
  mono(c){ return `<rect x="0" y="78" width="120" height="16" rx="2" fill="#C9C3D4"/><rect x="0" y="78" width="120" height="3" fill="#E5E0EC"/>
    <path d="M8 78 V40 Q8 24 26 24 H92 Q114 24 114 46 V78 Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    <path d="M8 66 H114 V74 H8z" fill="${c.s}"/><rect x="18" y="72" width="88" height="10" rx="4" fill="${c.a}"/>
    ${[16, 32, 48, 64].map(x => rWin(x, 32, 12, 15)).join('')}
    <path d="M84 30 H98 Q110 30 110 40 V42 H84z" fill="${c.w || '#3A2440'}"/>${rFace(96, 57, .92, c.e, c.m, c.pl || '#ffffffe6')}`; },
  steam(c){ const sm = [0, 1, 2].map(i => `<circle class="rg-puff" style="animation-delay:-${i * .7}s" cx="${89 + i * 3}" cy="${12 - i * 4}" r="${5 + i * 2}" fill="#fff" opacity=".9"/>`).join('');
    return `${sm}<rect x="8" y="72" width="100" height="5" rx="2" fill="#5C5470"/>
    <rect x="10" y="24" width="32" height="48" rx="4" fill="${c.s}" stroke="${c.d}" stroke-width="2.2"/><rect x="6" y="20" width="40" height="7" rx="3" fill="${c.d}"/>${rWin(16, 32, 20, 14)}
    <rect x="38" y="40" width="64" height="30" rx="7" fill="${c.b}" stroke="${c.d}" stroke-width="2.2"/><path d="M38 52 h64" stroke="${c.a}" stroke-width="3"/>
    <rect x="84" y="20" width="10" height="21" fill="${c.d}"/><rect x="81" y="17" width="16" height="5" rx="2" fill="${c.d}"/><path d="M58 40 a7 7 0 0 1 14 0z" fill="${c.a}"/>
    <circle cx="101" cy="55" r="20" fill="${c.f || '#E8E4F0'}" stroke="${c.d}" stroke-width="2.4"/>${rFace(101, 53, .9, c.e, c.m)}
    ${rWheel(24, 78, 7, c.wh)}${rWheel(54, 76, 10, c.wh)}${rWheel(78, 76, 10, c.wh)}${rWheel(102, 80, 5.5, c.wh)}<path d="M54 76 H78" stroke="#B9B3C8" stroke-width="2.4"/>
    <path d="M110 70 l8 10 h-14z" fill="${c.d}"/>`; },
  tram(c){ const top = c.open ? `<path d="M30 20 v-10 M90 20 v-10" stroke="#5C5470" stroke-width="2"/><path d="M60 18 l-6 -12 h12z" fill="#E8B04A" class="rg-bell"/>`
      : `<path d="M60 18 L40 2" stroke="#5C5470" stroke-width="2.2"/><circle cx="40" cy="2" r="2" fill="#5C5470"/>`;
    const win = c.open ? [24, 44, 64].map(x => `<rect x="${x}" y="30" width="14" height="22" fill="#FFF8E8"/><path d="M${x + 7} 30 v22" stroke="${c.d}" stroke-width="1.2"/>`).join('') : [22, 40, 58].map(x => rWin(x, 30, 13, 18)).join('');
    return `${top}<rect x="16" y="76" width="86" height="5" rx="2" fill="#5C5470"/>${rWheel(34, 81, 6.5)}${rWheel(84, 81, 6.5)}
    <rect x="18" y="14" width="84" height="8" rx="4" fill="${c.d}"/><path d="M14 76 V30 Q14 20 26 20 H94 Q106 20 106 32 V76Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    <rect x="14" y="56" width="92" height="20" fill="${c.s}"/><path d="M14 58 H106" stroke="${c.a}" stroke-width="2.4"/>
    ${win}<path d="M78 26 H96 Q102 26 102 32 V44 H78z" fill="${c.w || '#24305A'}"/>${rFace(90, 62, .88, c.e, c.m, c.pl || '#ffffffe6')}`; },
  loco(c){ const crane = c.crane ? `<path d="M28 40 L18 14 L50 6" stroke="#E8B04A" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M50 6 v12" stroke="#5C5470" stroke-width="1.6"/><path d="M46 18 q4 6 8 0" stroke="#5C5470" stroke-width="2" fill="none"/><circle cx="72" cy="22" r="3.6" fill="#FF9F3A" class="cm-spark"/>` : '';
    return `${crane}<rect x="8" y="74" width="102" height="6" rx="3" fill="#5C5470"/>${[20, 32, 86, 98].map(x => rWheel(x, 80, 5.4)).join('')}
    <rect x="10" y="42" width="72" height="32" rx="5" fill="${c.b}" stroke="${c.d}" stroke-width="2.2"/>${[18, 32, 46, 60].map(x => `<path d="M${x} 48 v14" stroke="${c.d}" stroke-width="2" opacity=".4"/>`).join('')}
    <path d="M78 74 V30 Q78 22 86 22 H102 Q112 22 112 34 V74Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    <path d="M10 60 H112 V67 H10z" fill="${c.s}"/>${c.a ? `<path d="M10 70 H112" stroke="${c.a}" stroke-width="2.4"/>` : ''}
    <path d="M84 28 H104 Q108 28 108 33 V40 H84z" fill="${c.w || '#24305A'}"/>${rFace(95, 55, .84, c.e, c.m, c.pl || '#ffffffe6')}`; },
  gondola(c){ return `<path d="M0 12 L120 4" stroke="#5C5470" stroke-width="2.4"/><circle cx="60" cy="8" r="4.4" fill="#5C5470"/><path d="M60 8 V24" stroke="#5C5470" stroke-width="3"/>
    <g class="rg-sway" style="transform-origin:60px 8px"><rect x="42" y="20" width="36" height="6" rx="3" fill="${c.d}"/>
    <path d="M26 30 Q26 24 34 24 H86 Q94 24 94 30 V76 Q94 84 86 84 H34 Q26 84 26 76Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    ${rWin(32, 30, 56, 22)}<rect x="26" y="66" width="68" height="7" fill="${c.s}"/>${rFace(60, 46, 1, c.e, c.m)}</g>`; },
  cog(c){ return `<path d="M0 92 L120 72 V96 H0z" fill="#9FD98B"/><path d="M0 88 L120 68" stroke="#5C5470" stroke-width="3"/>
    <g transform="rotate(-9 60 60)">${[24, 92].map(x => `<g class="cm-spin2"><circle cx="${x}" cy="82" r="7" fill="#5C5470"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${x - 1.6}" y="73" width="3.2" height="4" fill="#5C5470" transform="rotate(${i * 60} ${x} 82)"/>`).join('')}<circle cx="${x}" cy="82" r="2.4" fill="#B9B3C8"/></g>`).join('')}
    <path d="M10 76 V36 Q10 26 20 26 H96 Q110 26 110 40 V76Z" fill="${c.b}" stroke="${c.d}" stroke-width="2.4"/>
    <rect x="10" y="60" width="100" height="6" fill="${c.s}"/>${[16, 32, 48, 64].map(x => rWin(x, 32, 12, 16)).join('')}
    <path d="M82 30 H100 Q106 30 106 36 V42 H82z" fill="${c.w || '#24305A'}"/>${rFace(94, 56, .9, c.e, c.m, c.pl || '#ffffffe6')}</g>`; },
};
/* ธงเล็กประจำประเทศ (วาดแบบง่าย) */
const FLAG = {
  TH:`<rect width="18" height="12" fill="#A51931"/><rect y="2" width="18" height="8" fill="#F4F5F8"/><rect y="4" width="18" height="4" fill="#2D2A4A"/>`,
  JP:`<rect width="18" height="12" fill="#fff"/><circle cx="9" cy="6" r="3.4" fill="#BC002D"/>`,
  CN:`<rect width="18" height="12" fill="#DE2910"/><path d="M4 2.4 l.9 2 2.1 .2 -1.6 1.4 .5 2.1 -1.9 -1.1 -1.9 1.1 .5 -2.1 -1.6 -1.4 2.1 -.2z" fill="#FFDE00"/>`,
  FR:`<rect width="6" height="12" fill="#0055A4"/><rect x="6" width="6" height="12" fill="#fff"/><rect x="12" width="6" height="12" fill="#EF4135"/>`,
  DE:`<rect width="18" height="4" fill="#222"/><rect y="4" width="18" height="4" fill="#DD0000"/><rect y="8" width="18" height="4" fill="#FFCE00"/>`,
  KR:`<rect width="18" height="12" fill="#fff"/><path d="M6 6 a3 3 0 0 1 6 0z" fill="#CD2E3A"/><path d="M6 6 a3 3 0 0 0 6 0z" fill="#0047A0"/>`,
  GB:`<rect width="18" height="12" fill="#012169"/><path d="M0 0 L18 12 M18 0 L0 12" stroke="#fff" stroke-width="2.4"/><path d="M9 0 v12 M0 6 h18" stroke="#fff" stroke-width="3.6"/><path d="M9 0 v12 M0 6 h18" stroke="#C8102E" stroke-width="2"/>`,
  CH:`<rect width="18" height="12" fill="#D52B1E"/><path d="M9 3 v6 M6 6 h6" stroke="#fff" stroke-width="2"/>`,
  AT:`<rect width="18" height="12" fill="#ED2939"/><rect y="4" width="18" height="4" fill="#fff"/>`,
  PT:`<rect width="7" height="12" fill="#006600"/><rect x="7" width="11" height="12" fill="#FF0000"/><circle cx="7" cy="6" r="2.4" fill="#FFCC00"/>`,
  US:`<rect width="18" height="12" fill="#fff"/>${[0, 2, 4, 6, 8, 10].map(y => `<rect y="${y}" width="18" height="1" fill="#B22234"/>`).join('')}<rect width="8" height="6.4" fill="#3C3B6E"/>`,
  AU:`<rect width="18" height="12" fill="#00247D"/><circle cx="13" cy="4" r="1" fill="#fff"/><circle cx="15" cy="8" r="1" fill="#fff"/><circle cx="11" cy="9" r="1" fill="#fff"/><circle cx="4.5" cy="8.5" r="1.4" fill="#fff"/>`,
  IN:`<rect width="18" height="4" fill="#FF9933"/><rect y="4" width="18" height="4" fill="#fff"/><rect y="8" width="18" height="4" fill="#138808"/><circle cx="9" cy="6" r="1.4" fill="none" stroke="#000080" stroke-width=".6"/>`,
  RU:`<rect width="18" height="4" fill="#fff"/><rect y="4" width="18" height="4" fill="#0039A6"/><rect y="8" width="18" height="4" fill="#D52B1E"/>`,
  WD:`<rect width="18" height="12" fill="#7AC7FF"/><circle cx="9" cy="6" r="4" fill="#5CC98A"/><path d="M6 4 q3 2 6 0 M5.4 7 q3.6 1.6 7.2 0" stroke="#7AC7FF" stroke-width=".8" fill="none"/>`,
};
const CLS = {
  atk:{t:'โจมตี', c:'#E5486B', i:`<path d="M3 13 L11 5 l2 2 -8 8z M10 4 l4 -2 -2 4z M3 11 l2 2 -2 1z" fill="#fff"/>`},
  mag:{t:'เวท', c:'#8A5CD6', i:`<path d="M8 1.5 l1.8 4.2 4.4.4 -3.4 2.8 1 4.4 -3.8 -2.4 -3.8 2.4 1 -4.4 -3.4 -2.8 4.4 -.4z" fill="#fff"/>`},
  heal:{t:'รักษา', c:'#2EA66B', i:`<path d="M6 2 h4 v4 h4 v4 h-4 v4 h-4 v-4 h-4 v-4 h4z" fill="#fff"/>`},
  tank:{t:'เกราะ', c:'#3E7CC9', i:`<path d="M8 1.5 L14 4 V8 Q14 12.5 8 14.5 Q2 12.5 2 8 V4z" fill="#fff"/>`},
};
const RAR = {3:{n:'#7AB8F5', d:'#3E7CC9', bg:['#EAF4FF', '#C6E0FF']}, 4:{n:'#B48BF0', d:'#7556C9', bg:['#F3ECFF', '#D8C6FF']}, 5:{n:'#FFC94A', d:'#C78A10', bg:['#FFF6D6', '#FFD98A']}};
function rTrain(h, scale){ const c = Object.assign({e:'open', m:'smile'}, h.c);
  return `<g class="rg-idle" ${scale ? `transform="${scale}"` : ''}>${SHAPES[h.shape](c)}${h.acc || ''}</g>`; }
/* การ์ดตัวละครแนวตั้ง */
function rCard(h, o){
  o = o || {}; const rr = o.er || h.r, R = RAR[rr], id = 'rc' + (++RUID), K = CLS[h.cls];
  const stars = Array.from({length:rr}, (_, i) => `<path transform="translate(${50 - rr * 6 + i * 12} 118)" d="M5 0 l1.5 3.2 3.5 .5 -2.5 2.4 .6 3.4 -3.1 -1.6 -3.1 1.6 .6 -3.4 -2.5 -2.4 3.5 -.5z" fill="#FFD23F" stroke="#C78A10" stroke-width=".8"/>`).join('');
  return `<svg viewBox="0 0 100 146" class="rg-card r${rr}${o.dim ? ' dim' : ''}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${R.bg[0]}"/><stop offset="1" stop-color="${R.bg[1]}"/></linearGradient>
    ${rr === 5 ? `<linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE59A"/><stop offset=".5" stop-color="#FFB8D9"/><stop offset="1" stop-color="#A8E3FF"/></linearGradient>` : ''}</defs>
    <rect x="1" y="1" width="98" height="144" rx="11" fill="${rr === 5 ? `url(#${id}h)` : R.n}"/><clipPath id="${id}c"><rect x="4.5" y="4.5" width="91" height="137" rx="8.5"/></clipPath><rect x="4.5" y="4.5" width="91" height="137" rx="8.5" fill="url(#${id})"/><g clip-path="url(#${id}c)">
    ${rr === 5 ? `<g class="rg-rays" style="transform-origin:50px 60px">${Array.from({length:10}, (_, i) => `<path d="M50 60 L${(50 + Math.cos(i * Math.PI / 5) * 70).toFixed(1)} ${(60 + Math.sin(i * Math.PI / 5) * 70).toFixed(1)}" stroke="#fff" stroke-width="7" opacity=".35"/>`).join('')}</g>` : ''}
    <g opacity=".45">${[[16, 30, 3], [84, 22, 2.4], [88, 86, 3], [12, 90, 2.4]].map(([x, y, r], i) => `<circle class="cm-spark" style="animation-delay:-${i * .6}s" cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')}</g>
    <g transform="translate(2 12) scale(.8)">${rChar(wEr(h))}</g>
    </g><g transform="translate(8 9)"><circle cx="8" cy="8" r="8.5" fill="${K.c}" stroke="#fff" stroke-width="1.4"/>${K.i}</g>
    <g transform="translate(74 10)"><rect x="-1" y="-1" width="20" height="14" rx="2.4" fill="#fff"/>${FLAG[h.from]}</g>
    <rect x="9" y="96" width="82" height="18" rx="9" fill="#fff" opacity=".92"/><text x="50" y="109" text-anchor="middle" font-size="${h.n.length > 11 ? 9.6 : 11}" font-weight="900" fill="${R.d}" font-family="system-ui,sans-serif">${h.n}</text>
    ${rr === 5 ? `<rect clip-path="url(#${id}c)" class="rg-shine" x="-60" y="0" width="40" height="146" fill="#fff" opacity=".35" transform="skewX(-20)"/>` : ''}${stars}${o.lv ? `<rect x="30" y="131" width="40" height="11" rx="5.5" fill="${R.d}"/><text x="50" y="139.6" text-anchor="middle" font-size="7.6" font-weight="800" fill="#fff">Lv.${o.lv}${o.cn ? ' ★' + o.cn : ''}</text>` : ''}</svg>`;
}
/* หน้าตัวละครวงกลมเล็ก สำหรับฉากต่อสู้ */
const wEr = h => R && R.own && R.own[h.id] ? Object.assign({}, h, {er:erOf(h.id)}) : h;
function rBust(h, flip){ rgDefs(); h = wEr(h); return `<svg viewBox="0 0 120 110" class="rg-bust${flip ? ' flip' : ''}"><g class="rg-idle">${rChar(h)}</g></svg>`; }
/* ---------- ร่างตัวละคร 3 แบบ: kid คนตัวจิ๋ว, bot รถไฟมีแขนขา, pet สัตว์ขับรถไฟ ---------- */
const SKIN = '#FFE2CC', SKIN_D = '#E9B99A';
/* ของในมือ วาดที่จุดมือ (0,0) */
const ITEM = {
  sword:(c) => `<g transform="rotate(-35)"><rect x="-2.6" y="-36" width="5.2" height="32" rx="2.6" fill="#E9F2FF" stroke="#6C7FB8" stroke-width="1.4"/><path d="M-2.6 -36 l2.6 -6 2.6 6z" fill="#E9F2FF" stroke="#6C7FB8" stroke-width="1.4"/><rect x="-8" y="-5" width="16" height="4" rx="2" fill="${c}"/><rect x="-2" y="-2" width="4" height="9" rx="2" fill="#7A4A2B"/><path d="M0 -32 v22" stroke="#fff" stroke-width="1.2" opacity=".8"/></g>`,
  rapier:(c) => `<g transform="rotate(-30)"><path d="M0 -40 L1.4 -4 H-1.4z" fill="#E9F2FF" stroke="#6C7FB8" stroke-width="1"/><path d="M-7 -4 q7 -6 14 0 q-7 8 -14 0z" fill="${c}"/><rect x="-1.6" y="-1" width="3.2" height="8" rx="1.6" fill="#5C4A2B"/></g>`,
  wand:(c) => `<g transform="rotate(-20)"><rect x="-1.8" y="-30" width="3.6" height="32" rx="1.8" fill="#fff" stroke="${c}" stroke-width="1.2"/><path class="rg-twinkle" d="M0 -44 l3 6.4 7 1 -5 4.8 1.2 7 -6.2 -3.4 -6.2 3.4 1.2 -7 -5 -4.8 7 -1z" fill="#FFE36E" stroke="#C78A10" stroke-width="1"/></g>`,
  staff:(c) => `<g transform="rotate(-12)"><rect x="-2" y="-38" width="4" height="44" rx="2" fill="#F7E3B0" stroke="#B08A3A" stroke-width="1.2"/><path class="cm-beat" style="transform-box:fill-box;transform-origin:center" d="M0 -38 c-10 -6 -11 -15 -4.6 -17 c2.4 -.8 4.6 .4 4.6 2.6 c0 -2.2 2.2 -3.4 4.6 -2.6 c6.4 2 5.4 11 -4.6 17z" fill="${c}" stroke="#fff" stroke-width="1.4"/></g>`,
  shield:(c) => `<g transform="translate(2 -6)"><path d="M0 -16 L14 -11 V0 Q14 11 0 17 Q-14 11 -14 0 V-11z" fill="${c}" stroke="#fff" stroke-width="2"/><path d="M0 -9 l3 5.6 6 .8 -4.4 4.2 1 6 -5.6 -3 -5.6 3 1 -6 -4.4 -4.2 6 -.8z" fill="#fff" opacity=".9"/></g>`,
  hammer:(c) => `<g transform="rotate(-25)"><rect x="-1.8" y="-28" width="3.6" height="32" rx="1.8" fill="#7A4A2B"/><rect x="-11" y="-36" width="22" height="11" rx="3" fill="${c}" stroke="#3B3346" stroke-width="1.4"/></g>`,
  wrench:(c) => `<g transform="rotate(-30)"><rect x="-2.4" y="-26" width="4.8" height="30" rx="2.4" fill="${c}"/><path d="M-7 -30 a7 7 0 1 1 14 0 l-3 -1 v-5 h-8 v5z" fill="${c}"/></g>`,
  fan:(c) => `<g transform="rotate(-20)"><path d="M0 0 L-16 -22 A27 27 0 0 1 16 -22z" fill="${c}" stroke="#fff" stroke-width="1.6"/><path d="M0 0 L-8 -26 M0 0 L0 -27 M0 0 L8 -26" stroke="#fff" stroke-width="1"/></g>`,
  umbrella:(c) => `<g transform="rotate(-10)"><path d="M0 4 V-24" stroke="#5C4A2B" stroke-width="2.4"/><path d="M0 4 q0 5 4 4" stroke="#5C4A2B" stroke-width="2.4" fill="none"/><path d="M-22 -24 Q0 -46 22 -24 q-5.5 -4 -11 0 q-5.5 -4 -11 0 q-5.5 -4 -11 0 q-5.5 -4 -11 0z" fill="${c}" stroke="#fff" stroke-width="1.4"/></g>`,
  bell:(c) => `<g class="rg-bell"><path d="M0 -20 q-11 0 -11 14 v6 h22 v-6 q0 -14 -11 -14z" fill="#F2C14E" stroke="#B08A12" stroke-width="1.4"/><circle cx="0" cy="3" r="3" fill="#B08A12"/><rect x="-2" y="-24" width="4" height="5" rx="2" fill="${c}"/></g>`,
  case:(c) => `<g transform="translate(0 -6)"><rect x="-13" y="-12" width="26" height="20" rx="4" fill="${c}" stroke="#3B3346" stroke-width="1.4"/><path d="M-5 -12 v-4 h10 v4" stroke="#3B3346" stroke-width="2" fill="none"/><path d="M-13 -3 h26" stroke="#fff" stroke-width="1.6" opacity=".6"/></g>`,
  mic:(c) => `<g transform="rotate(-25)"><path d="M-4 -4 L-10 -22 Q-2 -30 8 -26 L4 -6z" fill="${c}" stroke="#3B3346" stroke-width="1.4"/><rect x="-2" y="-6" width="4" height="12" rx="2" fill="#3B3346"/></g>`,
  ladle:(c) => `<g transform="rotate(-20)"><rect x="-1.6" y="-28" width="3.2" height="30" rx="1.6" fill="#C9C3D4"/><ellipse cx="0" cy="-30" rx="8" ry="6" fill="${c}" stroke="#7A6E8E" stroke-width="1.4"/><path class="rg-puff" d="M-3 -40 q-3 -4 0 -8 M3 -40 q3 -4 0 -8" stroke="#fff" stroke-width="1.6" fill="none"/></g>`,
  barrel:(c) => `<g transform="translate(0 -6)"><rect x="-9" y="-12" width="18" height="20" rx="5" fill="#B5793F" stroke="#6E4520" stroke-width="1.4"/><path d="M-9 -5 h18 M-9 2 h18" stroke="${c}" stroke-width="2"/><path d="M-3 -2 h6 M0 -5 v6" stroke="#E5323F" stroke-width="2"/></g>`,
};
/* ---- คนตัวจิ๋ว ---- */
function kidHair(st, hc, back){
  if (back) return st === 'long' ? `<path d="M30 42 Q30 16 60 16 Q90 16 90 42 V92 Q76 98 60 96 Q44 98 30 92z" fill="${hc}"/>`
    : st === 'bob' ? `<path d="M31 44 Q31 16 60 16 Q89 16 89 44 V68 Q60 76 31 68z" fill="${hc}"/>`
    : st === 'twin' ? `<path d="M31 44 Q31 16 60 16 Q89 16 89 44 V62 Q60 70 31 62z" fill="${hc}"/><g class="rg-sway" style="transform-origin:26px 46px"><path d="M30 44 Q12 48 16 76 Q20 90 28 84 Q22 68 34 56z" fill="${hc}"/></g><g class="rg-sway" style="transform-origin:94px 46px;animation-direction:reverse"><path d="M90 44 Q108 48 104 76 Q100 90 92 84 Q98 68 86 56z" fill="${hc}"/></g>`
    : st === 'bun' ? `<circle cx="60" cy="14" r="10" fill="${hc}"/>` : '';
  return st === 'spiky' ? `<path d="M32 46 L30 30 L40 34 L42 18 L52 28 L58 12 L66 26 L76 14 L78 30 L90 28 L88 46 Q76 34 60 36 Q44 34 32 46z" fill="${hc}"/>`
    : `<path d="M33 46 Q32 20 60 19 Q88 20 87 46 Q82 34 72 34 Q70 40 62 38 Q58 32 52 36 Q44 33 33 46z" fill="${hc}"/>`;
}
function kidCap(c, kind){
  if (kind === 'none') return '';
  if (kind === 'clip') return `<path d="M78 26 l5 -5 l3 6z" fill="${c.a}"/><circle cx="82" cy="24" r="2.4" fill="#fff"/>`;
  /* หมวกหน้ารถไฟ */
  return `<path d="M34 30 Q36 10 60 9 Q84 10 86 30z" fill="${c.b}" stroke="${c.d}" stroke-width="2"/><path d="M44 22 Q46 14 60 13 Q74 14 76 22z" fill="${c.w || '#24305A'}"/><path d="M48 19 q6 -4 12 -4" stroke="#fff" stroke-width="1.4" opacity=".7" fill="none"/>
    <rect x="30" y="28" width="60" height="6" rx="3" fill="${c.s}"/><circle cx="40" cy="26" r="2.4" fill="#FFE36E"/><circle cx="80" cy="26" r="2.4" fill="#FFE36E"/>${c.p ? `<path d="M52 9 l8 -8 l8 8" stroke="#5C5470" stroke-width="1.6" fill="none"/>` : ''}`;
}
function kid(h){
  const c = h.c, k = h.k, it = ITEM[k.item] ? ITEM[k.item](k.ic || c.s) : '';
  return `<g class="rg-breath">${kidHair(k.hair, k.hc, true)}
    <path d="M50 96 v8 h-7 q-2 0 -2 -3 v-5z M70 96 v8 h7 q2 0 2 -3 v-5z" fill="#4A4060"/>
    <path d="M40 72 Q40 64 50 64 H70 Q80 64 80 72 L84 98 H36z" fill="${c.b}" stroke="${c.d}" stroke-width="2"/><path d="M36 90 H84" stroke="${c.s}" stroke-width="4"/>
    <path d="M52 64 L60 74 L68 64" fill="#fff"/><path d="M58 70 h4 l2 10 -4 4 -4 -4z" fill="${c.a || c.s}"/>
    <g class="rg-armL"><path d="M41 70 Q30 78 32 88" stroke="${c.b}" stroke-width="8" stroke-linecap="round" fill="none"/><circle cx="32" cy="89" r="4.6" fill="${SKIN}"/></g>
    <g class="rg-armR"><path d="M79 70 Q90 76 90 86" stroke="${c.b}" stroke-width="8" stroke-linecap="round" fill="none"/><g transform="translate(90 88)">${it}<circle cx="0" cy="0" r="4.6" fill="${SKIN}"/></g></g>
    <circle cx="60" cy="44" r="25" fill="${SKIN}"/><ellipse cx="35" cy="47" rx="3.4" ry="5" fill="${SKIN_D}"/><ellipse cx="85" cy="47" rx="3.4" ry="5" fill="${SKIN}"/>
    ${kidHair(k.hair, k.hc)}${rFace(60, 50, 1.05, c.e || 'big', c.m)}${kidCap(c, k.cap || 'train')}</g>`;
}
/* ---- รถไฟมีแขนขา (มองด้านหน้า) ---- */
function bot(h){
  const c = h.c, k = h.k, it = ITEM[k.item] ? ITEM[k.item](k.ic || c.s) : '';
  return `<g class="rg-breath">${c.p ? `<path d="M48 22 l12 -14 l12 14 M52 8 h16" stroke="#5C5470" stroke-width="2.2" fill="none"/>` : ''}${k.chim ? `<rect x="68" y="6" width="10" height="18" fill="${c.d}"/><rect x="65" y="3" width="16" height="5" rx="2" fill="${c.d}"/>${[0, 1].map(i => `<circle class="rg-puff" style="animation-delay:-${i}s" cx="${74 + i * 4}" cy="${-2 - i * 5}" r="${4 + i * 2}" fill="#fff"/>`).join('')}` : ''}
    <g transform="translate(46 98)"><rect x="-4" y="-6" width="8" height="8" fill="#5C5470"/>${rWheel(0, 4, 6.5, c.wh)}</g><g transform="translate(74 98)"><rect x="-4" y="-6" width="8" height="8" fill="#5C5470"/>${rWheel(0, 4, 6.5, c.wh)}</g>
    <g class="rg-armL"><path d="M34 62 Q22 70 24 84" stroke="#8E88A0" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="24" cy="86" r="6" fill="${c.a || c.s}" stroke="${c.d}" stroke-width="1.6"/></g>
    <rect x="32" y="22" width="56" height="74" rx="18" fill="${c.b}" stroke="${c.d}" stroke-width="2.6"/>
    <path d="M38 30 Q60 22 82 30 V48 Q60 44 38 48z" fill="${c.w || '#24305A'}"/><path d="M44 32 q8 -3 16 -3" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>
    <rect x="32" y="78" width="56" height="7" fill="${c.s}"/>${c.a ? `<rect x="32" y="86" width="56" height="2.6" fill="${c.a}"/>` : ''}
    <circle cx="40" cy="91" r="3" fill="#FFE36E" stroke="${c.d}" stroke-width="1"/><circle cx="80" cy="91" r="3" fill="#FFE36E" stroke="${c.d}" stroke-width="1"/>
    ${k.must ? `<path d="M48 70 q6 -6 12 0 q6 -6 12 0 q-6 6 -12 2 q-6 4 -12 -2z" fill="#F4F0F8" stroke="${c.d}" stroke-width="1.2"/>` : ''}
    ${rFace(60, 60, 1.02, c.e, k.must ? 'smile' : c.m, '#ffffffe8')}
    <g class="rg-armR"><path d="M86 62 Q98 68 96 82" stroke="#8E88A0" stroke-width="6" stroke-linecap="round" fill="none"/><g transform="translate(96 86)">${it}<circle cx="0" cy="0" r="6" fill="${c.a || c.s}" stroke="${c.d}" stroke-width="1.6"/></g></g></g>`;
}
/* ---- สัตว์ ---- */
function petHead(a, x, y){
  const ear = {
    cat:(col, in_) => `<path d="M-18 -10 L-16 -28 L-4 -18z M18 -10 L16 -28 L4 -18z" fill="${col}"/><path d="M-15 -14 L-14 -23 L-8 -17z M15 -14 L14 -23 L8 -17z" fill="${in_}"/>`,
    bear:(col, in_) => `<circle cx="-15" cy="-16" r="7" fill="${col}"/><circle cx="15" cy="-16" r="7" fill="${col}"/><circle cx="-15" cy="-16" r="3.6" fill="${in_}"/><circle cx="15" cy="-16" r="3.6" fill="${in_}"/>`,
    bunny:(col, in_) => `<g class="rg-sway" style="transform-origin:0px -16px"><ellipse cx="-8" cy="-32" rx="5.6" ry="15" fill="${col}"/><ellipse cx="8" cy="-32" rx="5.6" ry="15" fill="${col}" transform="rotate(12 8 -20)"/><ellipse cx="-8" cy="-32" rx="2.6" ry="10" fill="${in_}"/></g>`,
    dog:(col, in_) => `<path d="M-20 -14 Q-28 0 -22 10 Q-16 4 -14 -8z M20 -14 Q28 0 22 10 Q16 4 14 -8z" fill="${in_}"/>`,
    roo:(col, in_) => `<path d="M-10 -14 Q-18 -34 -8 -36 Q-2 -26 -4 -16z M10 -14 Q18 -34 8 -36 Q2 -26 4 -16z" fill="${col}"/><path d="M-9 -18 Q-13 -30 -8 -31 Q-5 -25 -6 -18z" fill="${in_}"/>`,
    tiger:(col, in_) => `<circle cx="-15" cy="-16" r="6.4" fill="${col}"/><circle cx="15" cy="-16" r="6.4" fill="${col}"/><circle cx="-15" cy="-16" r="3" fill="${in_}"/><circle cx="15" cy="-16" r="3" fill="${in_}"/>`,
  }[a.t];
  const extra = a.t === 'tiger' ? `<path d="M-4 -20 l2 6 M4 -20 l-2 6 M0 -21 v6 M-20 -2 h6 M20 -2 h-6 M-20 4 h5 M20 4 h-5" stroke="#3B2340" stroke-width="2" stroke-linecap="round"/>`
    : a.t === 'dog' && a.spot ? `<ellipse cx="9" cy="-6" rx="7" ry="6" fill="${a.spot}"/>` : '';
  return `<g transform="translate(${x} ${y})"><g class="rg-peek">${ear(a.c, a.in || '#FFC2D4')}<ellipse cx="0" cy="0" rx="21" ry="19" fill="${a.c}" stroke="${a.d || '#00000030'}" stroke-width="1.6"/>${extra}
    <ellipse cx="0" cy="6" rx="9" ry="6.4" fill="${a.muz || '#fff'}"/><path d="M-2.6 2.6 h5.2 l-2.6 3z" fill="#3B2340"/>${rFace(0, -2, .78, a.e || 'big', a.m || 'smile')}
    ${a.hat ? a.hat : ''}<ellipse cx="-14" cy="20" rx="5" ry="4" fill="${a.c}" stroke="${a.d || '#00000030'}" stroke-width="1.2"/><ellipse cx="14" cy="20" rx="5" ry="4" fill="${a.c}" stroke="${a.d || '#00000030'}" stroke-width="1.2"/></g></g>`;
}
function pet(h){
  const c = Object.assign({e:'closed', m:'smile'}, h.c);
  /* รถไฟด้านข้างย่อลง ตัวสัตว์โผล่จากหลังคา */
  return `<g transform="translate(6 30) scale(.9)">${SHAPES[h.shape](Object.assign({}, c, {e:'open', m:'smile'}))}</g>${petHead(h.k.pet, h.k.px || 48, h.k.py || 40)}
    ${h.k.item ? `<g transform="translate(${(h.k.px || 48) + 22} ${(h.k.py || 40) + 18})">${ITEM[h.k.item](h.k.ic || c.s)}</g>` : ''}`;
}

const FX5 = {
  bolt:`<g class="rg-twinkle" style="animation-duration:1.2s"><path d="M98 8 L88 26 H96 L90 42 L106 20 H98 L104 8z" fill="#FFE36E" stroke="#C78A10" stroke-width="1.4"/></g><g class="rg-speed2">${[40, 52, 64].map((y, i) => `<path d="M${118 - i * 4} ${y} h-12" stroke="#7FB4FF" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`,
  rings:`<g><ellipse class="rg-dash" cx="60" cy="74" rx="48" ry="12" fill="none" stroke="#7CE3F2" stroke-width="2.4" stroke-dasharray="10 6"/><circle class="rg-twinkle" cx="108" cy="74" r="3.6" fill="#fff" stroke="#16B3C9" stroke-width="1.6"/></g><ellipse class="rg-dash" style="animation-direction:reverse" cx="60" cy="20" rx="30" ry="6" fill="none" stroke="#B79CF2" stroke-width="2" stroke-dasharray="4 6"/>`,
  wings:`<g class="rg-wingL" style="transform-origin:44px 66px"><path d="M44 66 Q8 30 2 58 Q4 68 18 68 Q4 80 18 86 Q34 84 44 74z" fill="#fff" stroke="#FFB3D4" stroke-width="2"/></g><g class="rg-wingR" style="transform-origin:76px 66px"><path d="M76 66 Q112 30 118 58 Q116 68 102 68 Q116 80 102 86 Q86 84 76 74z" fill="#fff" stroke="#FFB3D4" stroke-width="2"/></g>`,
  hearts:`${[[16, 40, 0], [104, 48, .8], [96, 14, 1.6]].map(([x, y, d]) => `<path class="rg-rise" style="animation-delay:-${d}s" d="M${x} ${y + 6} c-6 -4 -7 -9 -3 -11 c1.6 -.6 3 .2 3 1.6 c0 -1.4 1.4 -2.2 3 -1.6 c4 2 3 7 -3 11z" fill="#FF5C9A"/>`).join('')}`,
};
/* ---- ตัว 5 ดาว: คนตัวจิ๋วพร้อมรถคู่ใจ ออร่า ผ้าคลุม ---- */
function hero5(h){
  const c = h.c, k = h.k;
  return `<g class="rg-aura" style="transform-origin:60px 56px">${Array.from({length:12}, (_, i) => `<path d="M60 56 L${(60 + Math.cos(i * Math.PI / 6) * 64).toFixed(1)} ${(56 + Math.sin(i * Math.PI / 6) * 64).toFixed(1)}" stroke="${i % 2 ? k.aura : '#fff'}" stroke-width="6" opacity=".35"/>`).join('')}</g>
    <circle cx="60" cy="56" r="40" fill="${k.aura}" opacity=".22" class="cm-pulse" style="transform-box:fill-box;transform-origin:center"/>
    <g class="rg-comp" transform="translate(-2 58) scale(.5)">${SHAPES[h.shape](Object.assign({}, c, {e:'happy', m:'open'}))}</g>
    <g class="rg-cape"><path d="M42 66 Q28 92 24 108 Q60 98 96 108 Q92 92 78 66z" fill="${k.cape}" opacity=".95"/><path d="M42 66 Q34 86 30 100" stroke="#fff" stroke-width="1.4" opacity=".5" fill="none"/></g>
    ${(k.fx || []).filter(f => f === 'wings').map(f => FX5[f]).join('')}<g class="rg-float">${kid(h)}</g>${(k.fx || []).filter(f => f !== 'wings').map(f => FX5[f]).join('')}
    ${[[18, 20, 4, '#FFE36E'], [100, 26, 3.4, '#fff'], [104, 78, 4, k.aura], [14, 74, 3, '#fff']].map(([x, y, r, col], i) => `<path class="rg-twinkle" style="animation-delay:-${i * .5}s" d="M${x} ${y - r * 2} l${r * .5} ${r * 1.5} ${r * 1.5} ${r * .5} -${r * 1.5} ${r * .5} -${r * .5} ${r * 1.5} -${r * .5} -${r * 1.5} -${r * 1.5} -${r * .5} ${r * 1.5} -${r * .5}z" fill="${col}"/>`).join('')}`;
}
/* ---------- ร่างใหม่: น้องจิ๋วแต่งชุด คู่กับน้องรถไฟคู่ใจ ----------
   COS[id] = {hat ชนิดหมวก/ฮู้ด, hc สีผม, eye สีตา, o เสื้อผ้า [สีหลัก, สีรอง]}
   ใช้ id เดิมทั้งหมด เซฟเก่าเปิดได้เหมือนเดิม */
const COS = {
  shin:{hat:'helm', hc:'#5A3420', eye:'#2C5FD6'}, mag:{hat:'witch', hc:'#2FB7C9', eye:'#16B3C9'}, pink:{hat:'bunny', hc:'#FF7AB0', eye:'#E0699B'},
  paris:{hat:'beret', hc:'#C98A4A', eye:'#2B4C9B'}, berlin:{hat:'bear', hc:'#8A5A34', eye:'#5A3A2A'}, seoul:{hat:'cat', hc:'#3A2A4A', eye:'#8A5AE0'},
  steam:{hat:'top', hc:'#7A3E1E', eye:'#B5482E'}, tube:{hat:'pom', hc:'#C9763A', eye:'#C0392B'}, swiss:{hat:'flower', hc:'#E8C07A', eye:'#3FA36A'},
  gond:{hat:'jelly', hc:'#9C6AD0', eye:'#6A4AC8'}, lis:{hat:'mush', hc:'#B5602E', eye:'#C0392B'}, sf:{hat:'cap', hc:'#6A3A1E', eye:'#B5482E'},
  nyc:{hat:'horn', hc:'#3A2A2A', eye:'#D23A3A'}, outb:{hat:'feather', hc:'#B5703A', eye:'#2F7F7A'}, sky:{hat:'frog', hc:'#7A4A2A', eye:'#3FA36A'},
  bkk:{hat:'star', hc:'#5A3A2A', eye:'#4E6BD9'}, darj:{hat:'pump', hc:'#A0582E', eye:'#E07A2E'}, toy:{hat:'ram', hc:'#E8B070', eye:'#C9763A'},
  dmu:{hat:'nurse', hc:'#7A4A2A', eye:'#E0699B'}, mklong:{hat:'ngob', hc:'#4A2A1A', eye:'#8A5A2A'}, mtn:{hat:'hard', hc:'#6A3A1E', eye:'#E0A020'},
  hood:{hat:'viking', hc:'#8A4A16', eye:'#8A4A16'}, sib:{hat:'ushanka', hc:'#E8D0B0', eye:'#4E93D9'}, mrt:{hat:'pirate', hc:'#2A2440', eye:'#2B4C9B'},
  apt:{hat:'pilot', hc:'#7A3E1E', eye:'#C8462E'},
};
/* หมวกและฮู้ด วาดรอบหัว (0,0) รัศมี 26  b = อยู่หลังหัว  f = อยู่หน้า */
const HOOD = (col, ln) => ({b:`<circle cx="0" cy="-3" r="33" fill="${col}" stroke="${ln}" stroke-width="2.4"/>`, rim:`<path d="M-27 -2 q2 -24 27 -25 q25 1 27 25 q-9 -12 -27 -12 q-18 0 -27 12z" fill="${col}" stroke="${ln}" stroke-width="2"/>`});
const HATS = {
  helm:(c) => ({f:`<path d="M-29 -8 q0 -27 29 -28 q29 1 29 28 l-5 2 q-3 -15 -24 -16 q-21 1 -24 16z" fill="#DDE6F5" stroke="#7A86A8" stroke-width="2"/><path d="M-6 -35 q6 -16 22 -12 q-10 2 -14 14z" fill="${c.s}"/><rect x="-30" y="-13" width="60" height="5" rx="2.5" fill="${c.s}"/><circle cx="0" cy="-24" r="3.4" fill="#FFD23F" stroke="#C78A10" stroke-width="1"/><path d="M-18 -26 q8 -6 18 -6" stroke="#fff" stroke-width="2" opacity=".6" fill="none"/>`}),
  witch:(c) => ({f:`<path d="M-20 -14 L4 -58 q6 -3 8 3 q-5 2 -3 8 L22 -14z" fill="#4B2E6E" stroke="#2E1A48" stroke-width="2" stroke-linejoin="round"/><rect x="-20" y="-24" width="42" height="7" fill="${c.s}"/><ellipse cx="0" cy="-14" rx="37" ry="7" fill="#5A3A82" stroke="#2E1A48" stroke-width="2"/><path d="M8 -42 l2 4.4 4.6 .6 -3.4 3.2 .8 4.6 -4 -2.2 -4 2.2 .8 -4.6 -3.4 -3.2 4.6 -.6z" fill="#FFE36E"/>`}),
  bunny:(c) => { const h = HOOD('#FFF0F6', '#F4A9C6'); return {b:h.b, f:h.rim + `<g class="rg-sway" style="transform-origin:0 -24px"><path d="M-18 -24 q-14 -26 -6 -30 q9 -2 14 24z M18 -24 q14 -26 6 -30 q-9 -2 -14 24z" fill="#FFF0F6" stroke="#F4A9C6" stroke-width="2"/><path d="M-17 -30 q-8 -16 -4 -19 q4 0 8 15z M17 -30 q8 -16 4 -19 q-4 0 -8 15z" fill="#FFB3CF"/></g><circle cx="22" cy="-18" r="4.6" fill="${c.s}"/>`}; },
  beret:(c) => ({f:`<ellipse cx="-4" cy="-22" rx="30" ry="11" transform="rotate(-8 -4 -22)" fill="${c.s}" stroke="${c.d}" stroke-width="2"/><circle cx="-6" cy="-33" r="3" fill="${c.s}"/><path d="M-26 -16 q22 6 44 -4" stroke="#fff" stroke-width="1.6" opacity=".4" fill="none"/>`}),
  bear:(c) => { const h = HOOD('#B9824F', '#8E5E33'); return {b:h.b, f:h.rim + `<circle cx="-25" cy="-26" r="9" fill="#B9824F" stroke="#8E5E33" stroke-width="2"/><circle cx="25" cy="-26" r="9" fill="#B9824F" stroke="#8E5E33" stroke-width="2"/><circle cx="-25" cy="-26" r="4.4" fill="#F1C894"/><circle cx="25" cy="-26" r="4.4" fill="#F1C894"/>`}; },
  cat:(c) => { const h = HOOD('#E6D8FF', '#B8A2E8'); return {b:h.b, f:h.rim + `<path d="M-29 -16 l1 -24 l16 12z M29 -16 l-1 -24 l-16 12z" fill="#E6D8FF" stroke="#B8A2E8" stroke-width="2" stroke-linejoin="round"/><path d="M-25 -22 l1 -11 l7 6z M25 -22 l-1 -11 l-7 6z" fill="#FFB3CF"/><path d="M12 -27 q5 -4 9 2 q-5 4 -9 -2z" fill="${c.s}"/>`}; },
  top:(c) => ({f:`<rect x="-17" y="-58" width="34" height="34" rx="3" fill="#2E2A36" stroke="#15121C" stroke-width="2"/><rect x="-17" y="-36" width="34" height="7" fill="${c.s}"/><path d="M17 -33 l9 -5 v11z" fill="${c.a || c.s}"/><ellipse cx="0" cy="-24" rx="28" ry="6.4" fill="#3A3542" stroke="#15121C" stroke-width="2"/>`}),
  pom:(c) => ({f:`<path d="M-27 -14 q0 -28 27 -29 q27 1 27 29z" fill="${c.s}" stroke="${c.d}" stroke-width="2"/>${[-18, -9, 0, 9, 18].map(x => `<path d="M${x} -40 v24" stroke="#ffffff55" stroke-width="2.4"/>`).join('')}<rect x="-29" y="-18" width="58" height="9" rx="4.5" fill="#fff" stroke="${c.d}" stroke-width="1.6"/><circle cx="0" cy="-45" r="8" fill="#fff" stroke="#E0D6E6" stroke-width="1.6"/>`}),
  flower:(c) => ({f:`<path d="M-27 -16 q27 -14 54 0" stroke="#5FA86A" stroke-width="3" fill="none"/>${[[-24, -17, '#FF8FB8'], [-12, -24, '#FFE36E'], [0, -27, '#FFFFFF'], [12, -24, '#C9A8FF'], [24, -17, '#8FE0B0']].map(([x, y, col]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 4).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 4).toFixed(1)}" r="3.6" fill="${col}" stroke="#00000018" stroke-width=".8"/>`).join('')}<circle r="2.4" fill="#FFC93C"/></g>`).join('')}`}),
  jelly:(c) => ({f:`<path d="M-30 -12 q0 -36 30 -36 q30 0 30 36 q-6 -4 -10 2 q-5 -6 -10 0 q-5 -6 -10 0 q-5 -6 -10 0 q-5 -6 -10 0 q-4 -6 -10 -2z" fill="#BFE6FF" stroke="#8EB8E8" stroke-width="2" opacity=".95"/><path d="M-30 -12 q0 -36 30 -36 q30 0 30 36" fill="none" stroke="#FFB3CF" stroke-width="3" opacity=".7"/><circle cx="-10" cy="-34" r="4" fill="#fff" opacity=".8"/>${[-16, 0, 16].map((x, i) => `<path class="rg-sway" style="transform-origin:${x}px -10px;animation-delay:-${i * .4}s" d="M${x} -10 q-4 10 0 18 q4 8 0 16" stroke="#C9A8FF" stroke-width="2.4" fill="none"/>`).join('')}`}),
  mush:(c) => ({f:`<path d="M-36 -12 q2 -38 36 -38 q34 0 36 38 q-36 8 -72 0z" fill="#E5484D" stroke="#A82A30" stroke-width="2"/><circle cx="-18" cy="-30" r="5.6" fill="#fff"/><circle cx="2" cy="-40" r="6.4" fill="#fff"/><circle cx="20" cy="-28" r="5" fill="#fff"/><circle cx="-6" cy="-22" r="3.4" fill="#fff"/><circle cx="12" cy="-18" r="3" fill="#fff"/>`}),
  cap:(c) => ({f:`<path d="M-26 -14 q0 -24 26 -25 q26 1 26 25z" fill="#2C3A6B" stroke="#1A2244" stroke-width="2"/><path d="M-28 -14 q28 9 56 0 v4 q-28 10 -56 0z" fill="#1A2244"/><rect x="-26" y="-20" width="52" height="5" fill="${c.s}"/><circle cx="0" cy="-27" r="5" fill="#FFD23F" stroke="#C78A10" stroke-width="1.2"/><path d="M-3 -27 h6 M0 -30 v6" stroke="#C78A10" stroke-width="1.2"/>`}),
  horn:(c) => { const h = HOOD('#2E2636', '#15121C'); return {b:h.b, f:h.rim + `<path d="M-20 -24 q-12 -16 -4 -30 q2 12 12 20z M20 -24 q12 -16 4 -30 q-2 12 -12 20z" fill="#D23A3A" stroke="#7A1420" stroke-width="2" stroke-linejoin="round"/><path d="M-6 -20 l6 -6 l6 6 l-6 6z" fill="none" stroke="#D23A3A" stroke-width="2"/>`}; },
  feather:(c) => ({f:`<path d="M-24 -16 q2 -22 24 -22 q22 0 24 22z" fill="#C9A86A" stroke="#8A6A3A" stroke-width="2"/><ellipse cx="0" cy="-15" rx="42" ry="8" fill="#D9B87A" stroke="#8A6A3A" stroke-width="2"/><rect x="-24" y="-24" width="48" height="5" fill="${c.s}"/><path d="M10 -28 q20 -22 30 -12 q-13 0 -18 11 q-6 6 -12 1z" fill="#FFFFFF" stroke="#C9C2D6" stroke-width="1.6"/>`}),
  frog:(c) => { const h = HOOD('#8FD47A', '#4E9A4A'); return {b:h.b, f:h.rim + `${[-14, 14].map(x => `<circle cx="${x}" cy="-31" r="9" fill="#8FD47A" stroke="#4E9A4A" stroke-width="2"/><circle cx="${x}" cy="-31" r="5" fill="#fff"/><circle cx="${x + 1}" cy="-31" r="2.6" fill="#2E2A36"/>`).join('')}<path d="M-10 -17 q10 5 20 0" stroke="#4E9A4A" stroke-width="2" fill="none"/>`}; },
  star:(c) => ({f:`<path d="M-22 -14 L2 -56 L22 -14z" fill="#3E5AC8" stroke="#24307A" stroke-width="2" stroke-linejoin="round"/><ellipse cx="0" cy="-14" rx="34" ry="6.4" fill="#4E6BD9" stroke="#24307A" stroke-width="2"/>${[[-6, -30, 3], [6, -40, 2.4], [8, -22, 2]].map(([x, y, r]) => `<path d="M${x} ${y - r * 2} l${r * .5} ${r * 1.5} ${r * 1.5} ${r * .5} -${r * 1.5} ${r * .5} -${r * .5} ${r * 1.5} -${r * .5} -${r * 1.5} -${r * 1.5} -${r * .5} ${r * 1.5} -${r * .5}z" fill="#FFE36E"/>`).join('')}<circle cx="2" cy="-57" r="3.4" fill="#FFE36E"/>`}),
  pump:(c) => ({f:`<path d="M-32 -12 q-2 -32 32 -33 q34 1 32 33 q-32 7 -64 0z" fill="#F0883A" stroke="#B5571A" stroke-width="2"/><path d="M-12 -44 q-6 14 -4 30 M12 -44 q6 14 4 30 M0 -45 v32" stroke="#B5571A" stroke-width="2" fill="none" opacity=".7"/><path d="M0 -45 q2 -10 8 -12" stroke="#4E9A4A" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M6 -52 q8 -6 12 2 q-8 2 -12 -2z" fill="#6FBF5A"/>`}),
  ram:(c) => { const h = HOOD('#FFF4E0', '#E0C89A'); return {b:h.b, f:h.rim + `${[-1, 1].map(s => `<path d="M${s * 22} -22 q${s * 18} -10 ${s * 16} 6 q${s * -2} 12 ${s * -12} 8 q${s * -6} -4 ${s * -2} -8 q${s * 6} 2 ${s * 6} -4 q${s * -2} -8 ${s * -10} -2z" fill="#E8B070" stroke="#B5803A" stroke-width="1.8"/>`).join('')}${[-10, 0, 10].map(x => `<circle cx="${x}" cy="-28" r="6" fill="#FFF8EC" stroke="#E0C89A" stroke-width="1.4"/>`).join('')}`}; },
  nurse:(c) => ({f:`<path d="M-22 -18 q0 -14 22 -15 q22 1 22 15 l-4 4 h-36z" fill="#FFFFFF" stroke="#E0D6E6" stroke-width="2"/><path d="M-3 -30 h6 v5 h5 v6 h-5 v5 h-6 v-5 h-5 v-6 h5z" fill="#FF6FA0"/><path d="M-22 -16 h44" stroke="${c.s}" stroke-width="2.4"/>`}),
  ngob:(c) => ({f:`<path d="M-44 -12 L0 -46 L44 -12 q-44 8 -88 0z" fill="#E8C784" stroke="#A8823A" stroke-width="2" stroke-linejoin="round"/>${[-30, -15, 15, 30].map(x => `<path d="M0 -46 L${x} -9" stroke="#C9A55A" stroke-width="1.4"/>`).join('')}<path d="M-38 -10 q38 7 76 0" stroke="${c.s}" stroke-width="3" fill="none"/><path d="M-18 -6 q-2 18 6 26 M18 -6 q2 18 -6 26" stroke="#A8823A" stroke-width="1.4" fill="none" opacity=".7"/>`}),
  hard:(c) => ({f:`<path d="M-27 -12 q0 -30 27 -31 q27 1 27 31z" fill="#FFD23F" stroke="#C78A10" stroke-width="2"/><path d="M-32 -12 h64 q2 5 -2 6 h-60 q-4 -1 -2 -6z" fill="#F5B820" stroke="#C78A10" stroke-width="1.6"/><rect x="-4" y="-43" width="8" height="30" rx="3" fill="#F5B820"/><circle cx="16" cy="-24" r="5" fill="#fff" stroke="#C78A10" stroke-width="1.2"/><circle cx="16" cy="-24" r="2.6" fill="#FFF3B0"/>`}),
  viking:(c) => ({f:`<path d="M-27 -10 q0 -30 27 -31 q27 1 27 31z" fill="#C9C3D4" stroke="#6E6788" stroke-width="2"/><rect x="-28" y="-14" width="56" height="7" rx="3" fill="#8A6A3A"/><path d="M-3 -40 v30 M3 -40 v30" stroke="#8A6A3A" stroke-width="2"/>${[-1, 1].map(s => `<path d="M${s * 24} -22 q${s * 18} -4 ${s * 20} -24 q${s * -8} 10 ${s * -20} 14z" fill="#FFF4E0" stroke="#C9B08A" stroke-width="1.6"/>`).join('')}`}),
  ushanka:(c) => ({f:`<path d="M-28 -12 q0 -30 28 -31 q28 1 28 31z" fill="#8A5A3A" stroke="#5A3A20" stroke-width="2"/><path d="M-31 -12 q31 -14 62 0 v6 q-31 -12 -62 0z" fill="#F4E8D8" stroke="#D9C4A8" stroke-width="1.6"/>${[-1, 1].map(s => `<path d="M${s * 25} -8 q${s * 8} 2 ${s * 6} 20 q${s * -6} 4 ${s * -10} -2z" fill="#F4E8D8" stroke="#D9C4A8" stroke-width="1.6"/>`).join('')}<path d="M-4 -32 l4 -4 l4 4 l-4 4z" fill="#E5323F" stroke="#FFD23F" stroke-width="1"/>`}),
  pirate:(c) => ({f:`<path d="M-38 -18 q12 -8 38 -8 q26 0 38 8 q-6 -26 -38 -28 q-32 2 -38 28z" fill="#2A2440" stroke="#15121C" stroke-width="2"/><path d="M-38 -18 q38 -10 76 0" stroke="#FFD23F" stroke-width="2.4" fill="none"/><circle cx="0" cy="-34" r="6" fill="#fff"/><circle cx="-2" cy="-35" r="1.4" fill="#2A2440"/><circle cx="2" cy="-35" r="1.4" fill="#2A2440"/><path d="M-6 -27 l12 4 M6 -27 l-12 4" stroke="#fff" stroke-width="1.6"/>`}),
  pilot:(c) => { const h = HOOD('#9A6A44', '#6A4426'); return {b:h.b, f:h.rim + `<path d="M-27 -14 q-6 10 -6 26 M27 -14 q6 10 6 26" stroke="#6A4426" stroke-width="5" fill="none" stroke-linecap="round"/><g transform="translate(0 -24)"><rect x="-22" y="-5" width="44" height="5" rx="2.5" fill="#5A3A20"/>${[-10, 10].map(x => `<circle cx="${x}" cy="-3" r="8" fill="#BFE6FF" stroke="#8A8F9E" stroke-width="2.4"/><path d="M${x - 4} -6 q3 -3 6 -2" stroke="#fff" stroke-width="1.6" fill="none"/>`).join('')}</g>`}; },
};
/* ตาโตแบบอนิเมะ ไล่สีในตา มีขนตาและแวว  hurt = โดนตี */
function aFace(eye, eyes, mouth){
  const one = (cx, flip) => { const s = flip ? -1 : 1; return eyes === 'hurt' ? S(flip ? `M${cx + 5}-4.500L${cx - 4} .5L${cx + 5} 5` : `M${cx - 5}-4.500L${cx + 4} .5L${cx - 5} 5`, INK, 2.800) : eyes === 'happy' || eyes === 'closed' ? `<path d="M${cx - 6.500} 1.500 q6.500 ${eyes === 'happy' ? -8.500 : 5} 13 0" stroke="${INK}" stroke-width="2.600" fill="none" stroke-linecap="round"/>${S(`M${cx - s * 6.500} 1.500l${-s * 2.600}-1.600M${cx - s * 4.500} ${eyes === 'happy' ? -1 : 3.200}l${-s * 2.200} ${eyes === 'happy' ? -1.600 : 1.400}`, INK, 1.500)}`
    : `<ellipse cx="${cx}" cy=".5" rx="6.400" ry="8" fill="#fff"/><path d="M${cx - 6.200} -2.500Q${cx} -9.500 ${cx + 6.200} -2.500Q${cx} -5.500 ${cx - 6.200} -2.500z" fill="#3B2340" opacity=".22"/><ellipse cx="${cx + s * .4}" cy=".9" rx="5.500" ry="7.400" fill="#33203A"/><ellipse cx="${cx + s * .4}" cy="2" rx="4.800" ry="6.100" fill="${eye}"/><path d="M${cx + s * .4 - 4.600} 1Q${cx + s * .4} -6 ${cx + s * .4 + 4.600} 1Q${cx + s * .4} -1.500 ${cx + s * .4 - 4.600} 1z" fill="#1E1226" opacity=".45"/><ellipse cx="${cx + s * .4}" cy="4.900" rx="3.500" ry="2.900" fill="#fff" opacity=".45"/><ellipse cx="${cx + s * .4}" cy=".9" rx="2" ry="2.800" fill="#1E1226"/><circle cx="${cx - 1.600}" cy="-2.700" r="2.400" fill="#fff"/><circle cx="${cx + 2.400}" cy="3.400" r="1.200" fill="#fff"/><circle cx="${cx - 2.600}" cy="4.400" r=".7" fill="#fff"/><path d="M${cx - s * 7.600} -2.200Q${cx - s * 4} -9.800 ${cx + s * 1.500} -8.500Q${cx + s * 5.700} -7.800 ${cx + s * 6.800} -3.400" stroke="${INK}" stroke-width="2.500" fill="none" stroke-linecap="round"/>${S(`M${cx - s * 7.200} -2.600l${-s * 2.500}-1.700M${cx - s * 6.200} -4.600l${-s * 2.200}-2.200`, INK, 1.500)}${S(`M${cx - s * 3.500} -11.500q${s * 4}-1.600 ${s * 7.500} .6`, INK, .9, 'opacity=".45"')}`; };
  const br = eyes === 'sharp' ? S('M-16-13L-5-9.800M16-13L5-9.800', INK, 2.300) : eyes === 'hurt' ? S('M-15-9q5-4 9-4M15-9q-5-4-9-4', INK, 1.700) : S('M-14.500-13.500q4-2.400 8.500-1M14.500-13.500q-4-2.400-8.500-1', '#6A4636', 1.500, 'opacity=".75"');
  const m = mouth === 'open' ? `<path d="M-5.500 9q5.500 11 11 0z" fill="#A8324E"/><path d="M-4.200 9.400h8.400l-.6 1.500h-7.200z" fill="#fff"/><path d="M-2.800 13q2.800-2 5.600 0q-2.800 2.400-5.600 0z" fill="#FF9CB0"/>` : mouth === 'grin' ? `<path d="M-5.500 8.500q5.500 7.500 11 0z" fill="#A8324E"/><path d="M-4.200 9.200h8.400" stroke="#fff" stroke-width="1.500"/>`
    : mouth === 'wav' ? S('M-5 11q1.700-2.500 3.300 0t3.300 0t3.300 0', '#8A3A3A', 1.800) : mouth === 'smug' ? S('M-3 10q3 1.800 7-1.600', '#8A3A3A', 1.700) : mouth === 'o' ? '<ellipse cx="0" cy="11" rx="2.400" ry="3" fill="#A8324E"/>' : S('M-3.400 9.500q3.400 3 6.800 0', '#8A3A3A', 1.700);
  return `${one(-9.500, 0)}${one(9.500, 1)}${br}<ellipse cx="-16.500" cy="8.500" rx="4.800" ry="2.900" fill="#FF7FA5" opacity=".48"/><ellipse cx="16.500" cy="8.500" rx="4.800" ry="2.900" fill="#FF7FA5" opacity=".48"/>${S('M-18.500 7.700l-1 2M-16 7.700l-1 2M-13.500 7.700l-1 2M14.500 7.700l-1 2M17 7.700l-1 2M19.500 7.700l-1 2', '#F0567F', .9, 'opacity=".55"')}<ellipse cx="0" cy="6" rx="1.100" ry=".7" fill="#E0906A"/>${m}`;
}
/* พวงห้อยเข็มขัดประจำตัว ห้อยแล้วแกว่งได้ */
const CHARM = {shin:'star', mag:'star', pink:'heart', paris:'flower', berlin:'gear', seoul:'note', steam:'gear', tube:'sign', swiss:'flower', gond:'sun', lis:'sun', sf:'bell', nyc:'star', outb:'sun', sky:'tea', bkk:'lotus', darj:'tea', toy:'gift', dmu:'lunch', mklong:'umb', mtn:'wrench', hood:'crate', sib:'snow', mrt:'shield', apt:'plane'};
/* แยกตัวละครเป็นชิ้น แต่ละชิ้นมีกรอบ b = [x, y, กว้าง, สูง]  หัววาดรอบจุด (60,42) */
function parts(h){
  const c = h.c, k = h.k || {}, C = COS[h.id] || {hat:'cap', hc:'#7A4A2A', eye:'#B5482E'}, H = (HATS[C.hat] || HATS.cap)(c), hc = C.hc, er = h.er || h.r, gd = er >= 5 ? '#FFC93C' : er >= 4 ? '#E3EAF6' : '#F2D9A0', gl = er >= 5 ? '#A8700E' : er >= 4 ? '#7A86A8' : '#A88A4A', A = c.a || c.s;
  const itk = k.item || {atk:'sword', mag:'wand', heal:'staff', tank:'shield'}[h.cls], it = ITEM[itk] ? ITEM[itk](k.ic || c.s) : '', hood = !!H.b, sk = h.cls === 'mag' || h.cls === 'heal', cape = er >= 4 || h.r === 5, cc = h.r === 5 ? k.cape : c.s;
  const hd = x => `<g transform="translate(60 42)">${x}</g>`, F = (e, m) => hd(`<g transform="translate(0 5)">${aFace(C.eye, e, m)}</g>`);
  const leg = x => `${VR(x - 4, 82, 8, 13, 3, SKIN)}<path d="M${x - 4.500} 87h9v9h-9z" fill="${sk ? '#fff' : c.s}"/><path d="M${x - 4.500} 89.500h9M${x - 4.500} 92h9" stroke="${A}" stroke-width="1.300"/>${V(`M${x - 6} 94.500Q${x - 6} 93 ${x - 4.500} 93H${x + 4.500}Q${x + 6} 93 ${x + 6} 94.500V101Q${x + 9.500} 101.500 ${x + 9.500} 105.500Q${x} 107.500 ${x - 8} 105.500Q${x - 8.500} 102 ${x - 6} 101z`, '#5A4A76', '#2E2444', 1.300)}<path d="M${x - 8} 104.800Q${x} 107 ${x + 9.500} 104.800" stroke="#fff" stroke-width="1.500" fill="none"/>${S(`M${x - 3} 96.500l6 1.500M${x + 3} 96.500l-6 1.500M${x - 3} 99.500l6 1.500M${x + 3} 99.500l-6 1.500`, '#E8DFF6', .9)}<path d="M${x - 6} 94h12" stroke="${gd}" stroke-width="2.200"/>`;
  const slv = l => { const d = l ? 'M46.500 72Q36.500 78 37 87' : 'M73.500 72Q84 76.500 86.500 85', x = l ? 37 : 86.500, y = l ? 88 : 86.500, r = l ? 4 : -12; return `<path d="${d}" stroke="${c.d}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${c.b}" stroke-width="7.800" stroke-linecap="round" fill="none"/><path d="${l ? 'M44.500 72Q35.500 78 35.300 85' : 'M75 71.500Q85 75.500 88 83'}" stroke="#fff" stroke-width="1.500" opacity=".5" fill="none" stroke-linecap="round"/>${VE(l ? 46 : 74, 71.500, 5.600, 4.600, c.b, c.d, 1)}<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 5}" y="${y - 3.500}" width="10" height="4.600" rx="1.800" fill="${c.s}" stroke="${c.d}" stroke-width=".9"/><path d="M${x - 5} ${y - 1.200}h10" stroke="${gd}" stroke-width="1.300"/></g>`; };
  const hand = (x, y, l) => `${VE(x, y, 4.900, 4.700, '#fff', c.d, 1)}${VE(x + (l ? 3 : -3), y - 1.500, 2, 2.600, '#fff', c.d, .8)}${S(`M${x - 1.600} ${y + 1}v2M${x + 1} ${y + 1}v2`, c.d, .7, 'opacity=".6"')}`;
  const body = `${V(sk ? 'M46.500 74Q46.500 66.500 53 66.500H67Q73.500 66.500 73.500 74L82.500 96.500Q71.500 101 60 98.800T37.500 96.500z' : 'M45 74Q45 66.500 53 66.500H67Q75 66.500 75 74L77 91.500Q60 96 43 91.500z', c.b, c.d, 1.800)}
   ${sk ? `${S('M49 84.500l-5 12.500M54.500 86l-2.500 12.500M60 86v12.800M65.500 86l2.500 12.500M71 84.500l5 12.500', c.d, 1, 'opacity=".32"')}<path d="M39.500 93Q50 97.500 60 95.300T80.500 93" stroke="${c.s}" stroke-width="2.800" fill="none"/>${rr(12, i => `<circle cx="${39 + i * 3.820}" cy="${(97 + Math.sin(i / 11 * Math.PI) * 2.200).toFixed(1)}" r="2.100" fill="#fff" stroke="${c.d}" stroke-width=".5"/>`)}` : `<path d="M43.500 89.500Q60 94 76.500 89.500" stroke="${c.s}" stroke-width="2.600" fill="none"/>${[47.500, 65.500].map(x => `<rect x="${x}" y="85.500" width="7" height="4.500" rx="1" fill="${c.b}" stroke="${c.d}" stroke-width=".8"/><circle cx="${x + 3.500}" cy="87.500" r=".7" fill="${gd}"/>`).join('')}`}
   <path d="M53.500 67L58 82M66.500 67L62 82" stroke="${c.d}" stroke-width=".9" opacity=".5"/>${[78, 81.500].map(y => `<circle cx="60" cy="${y}" r="1.200" fill="${gd}" stroke="${gl}" stroke-width=".5"/>`).join('')}
   <path d="M45.600 82.800Q60 87 74.400 82.800" stroke="${c.d}" stroke-width="5.600" fill="none"/><path d="M45.600 82.800Q60 87 74.400 82.800" stroke="${A}" stroke-width="4.200" fill="none"/><rect x="55.500" y="81.300" width="9" height="7" rx="1.800" fill="${gd}" stroke="${gl}" stroke-width="1"/><rect x="57.600" y="83.200" width="4.800" height="3.200" rx=".8" fill="${A}"/>
   <rect x="64" y="76.300" width="7.500" height="3.800" rx=".9" fill="#fff" stroke="#C9B8D0" stroke-width=".5"/><path d="M65 77.700h2.500M65 79h5" stroke="#F06CA2" stroke-width=".7"/>
   <path d="M50.500 67.500L60 78L69.500 67.500L66 65.500H54z" fill="#fff" stroke="${c.d}" stroke-width=".8"/><path d="M52.500 68L60 76.300L67.500 68" stroke="${c.s}" stroke-width="1" fill="none"/>${V('M60 74.500l-9-5v11zM60 74.500l9-5v11z', A, gl, .9)}${S('M53 72l4 2M53 77l4-2M67 72l-4 2M67 77l-4-2', '#fff', .7, 'opacity=".6"')}<circle cx="60" cy="74.500" r="2.600" fill="${gd}" stroke="${gl}" stroke-width=".8"/><circle cx="59.300" cy="73.800" r=".8" fill="#fff"/>
   ${er >= 4 ? [46.500, 73.500].map(x => VE(x, 71, 7, 4.400, gd, gl, 1) + S(`M${x - 4.500} 73.500v3.800M${x - 1.500} 74.500v3.800M${x + 1.500} 74.500v3.800M${x + 4.500} 73.500v3.800`, gd, 1.700)).join('') : ''}`;
  const strand = '#ffffff', back = hood ? '' : `${V('M-27-4Q-37 20-26 36Q-22 32-21 38Q-14 34-13 22L13 22Q14 34 21 38Q22 32 26 36Q37 20 27-4z', hc, '#0003', 1)}${S('M-26 8Q-29 22-22 33M-21 12Q-22 24-17 33M26 8Q29 22 22 33M21 12Q22 24 17 33', '#1A0E1A', 1, 'opacity=".22"')}${S('M-29 10Q-31 20-26 29M29 10Q31 20 26 29', strand, 1.300, 'opacity=".28"')}`;
  const fringe = hood ? `<path d="M-23 -4 q3 -14 12 -11 q5 -9 11 -3 q6 -6 11 3 q9 -3 12 11 q-5 -22 -23 -22 q-18 0 -23 22z" fill="${hc}"/>${S('M-12 -18q9-6 20-1', '#fff', 2.200, 'opacity=".4"')}${S('M-14-14l-3 6M-2-17l-1 4M9-16l3 6', '#1A0E1A', .9, 'opacity=".25"')}`
    : `<path d="M-28 6 Q-32 -29 0 -29 Q32 -29 28 6 Q24 -9 16 -12 Q12 -3 2 -7 Q4 -11 3 -14 Q-6 -4 -14 -8 Q-24 -5 -28 6z" fill="${hc}"/><path d="M-28 6 Q-32 -29 0 -29 Q32 -29 28 6 Q24 -9 16 -12 Q12 -3 2 -7 Q4 -11 3 -14 Q-6 -4 -14 -8 Q-24 -5 -28 6z" fill="url(#rgV)" opacity=".8"/>${S('M-20 -15q13-9 36-3', '#fff', 2.800, 'opacity=".45"')}${S('M-15 -10.500q11-5 25-2.500', '#fff', 1.200, 'opacity=".35"')}${S('M-22-12Q-24-6-25-1M-10-20Q-13-14-14-9M3-22Q6-17 4-10M15-20Q19-15 21-7', '#1A0E1A', 1, 'opacity=".26"')}<path d="M-26 2Q-31 14-26 24Q-23 18-23.500 6zM26 2Q31 14 26 24Q23 18 23.500 6z" fill="${hc}"/>${S('M-27 8Q-28 14-26 20M27 8Q28 14 26 20', '#fff', 1, 'opacity=".35"')}`;
  const P = {
    cape:cape && {b:[14, 60, 92, 52], s:`${V('M45 68Q30 88 25 107Q35 102 42 106.500Q51 102 60 106.500Q69 102 78 106.500Q85 102 95 107Q90 88 75 68z', cc, '#0004', 1.300)}${S('M47 72Q38 88 36 102M55 72Q50 90 50 103M65 72Q70 90 70 103M73 72Q82 88 84 102', '#1A0E2E', 1.100, 'opacity=".25"')}${S('M43 74Q33 90 30 102', '#fff', 1.600, 'opacity=".5"')}<path d="M26 104.500Q35 99.500 42 104Q51 99.500 60 104Q69 99.500 78 104Q85 99.500 94 104.500" stroke="${gd}" stroke-width="2.200" fill="none"/>`},
    tail:!cape && {b:[22, 62, 76, 40], s:V('M56 69Q40 74 28 92L37 90L40 97Q50 82 59 74zM64 69Q80 74 92 92L83 90L80 97Q70 82 61 74z', A, c.d, 1.100) + S('M52 73Q41 80 35 89M68 73Q79 80 85 89', '#fff', 1, 'opacity=".5"')},
    back:back && {b:[18, 30, 84, 56], s:hd(back)}, hoodB:H.b && {b:[18, -4, 84, 86], s:hd(H.b)}, legL:{b:[40, 78, 24, 32], s:leg(52)}, legR:{b:[56, 78, 26, 32], s:leg(68)}, body:{b:[32, 60, 56, 44], s:body},
    armL:{b:[28, 62, 26, 36], s:slv(1) + hand(37.200, 92, 1)}, armR:{b:[62, 62, 34, 36], s:slv(0) + hand(87.500, 90, 0)}, item:{b:[46, 28, 84, 86], s:`<g transform="translate(87.500 90) scale(1.200)">${it}</g>`},
    head:{b:[26, 10, 68, 64], s:hd(`${VE(-26, 5, 4, 5.600, SKIN_D)}${VE(26, 5, 4, 5.600, SKIN)}<path d="M-26.500-2Q-27 25 0 27.500Q27 25 26.500-2Q25-26 0-26T-26.500-2z" fill="${SKIN}"/><path d="M-26.500-2Q-27 25 0 27.500Q27 25 26.500-2Q25-26 0-26T-26.500-2z" fill="url(#rgSk)"/>${hood ? '' : '<path d="M-25-4Q-18-10-13-6Q-5-1 2-5Q12 0 16-9Q22-8 25-3Q24-24 0-24T-25-4z" fill="#8A3A1E" opacity=".16"/>'}`)},
    f0:{b:[30, 28, 60, 40], s:F(c.e, c.m)}, fb:{b:[30, 28, 60, 40], s:F('closed', c.m)}, fj:{b:[30, 28, 60, 40], s:F('happy', 'open')}, fx:{b:[30, 28, 60, 40], s:F('hurt', 'wav')}, fa:{b:[30, 28, 60, 40], s:F('sharp', 'open')}, fo:{b:[30, 28, 60, 40], s:F(c.e === 'closed' || c.e === 'happy' ? 'open' : c.e, 'o')},
    top:{b:[8, -44, 104, 112], s:hd(fringe + H.f) + (er >= 5 && h.r < 5 ? `<g transform="translate(60 -12) scale(.42)">${crn(0, 0, 1)}</g>` : '')},
    charm:{b:[-6, -10, 72, 74], s:IC[CHARM[h.id]] || IC.star}, bud:{b:[-4, 0, 128, 92], s:SHAPES[h.shape](Object.assign({}, c, {e:'happy', m:'open'}))}, wing:(k.fx || []).includes('wings') && {b:[-4, 26, 50, 66], s:FX5.wings.split('</g>')[0].replace(/<g[^>]*>/, '') + S('M36 68Q18 48 8 58M36 72Q20 64 14 72', '#FFB3D4', 1.400)},
  };
  return P;
}
/* ภาพนิ่งสำหรับการ์ดและรูปเล็ก ประกอบจากชิ้นเดียวกัน */
function chibi(h){ const P = parts(h), f = h.fc ? (h.fc[1] === 'open' ? 'fa' : 'f0') : 'f0', g = k => P[k] ? P[k].s : ''; return `<g class="rg-breath">${g('cape')}${g('tail')}${g('back')}${g('hoodB')}${g('legL')}${g('legR')}${g('body')}<g transform="translate(47 86) scale(.17)">${g('charm')}</g><g class="rg-armL">${g('armL')}</g><g class="rg-armR">${g('item')}${g('armR')}</g>${g('head')}<g class="cm-blink">${g(f)}</g>${g('top')}</g>`; }
/* น้องรถไฟคู่ใจ ตัวเล็กข้างเท้า */
const rBuddy = (h, x, y, s) => `<g class="rg-comp" transform="translate(${x} ${y}) scale(${s || .4})">${SHAPES[h.shape](Object.assign({}, h.c, {e:'happy', m:'open'}))}</g>`;
function hero5n(h){
  const c = h.c, k = h.k;
  return `<g class="rg-aura" style="transform-origin:60px 56px">${Array.from({length:12}, (_, i) => `<path d="M60 56 L${(60 + Math.cos(i * Math.PI / 6) * 64).toFixed(1)} ${(56 + Math.sin(i * Math.PI / 6) * 64).toFixed(1)}" stroke="${i % 2 ? k.aura : '#fff'}" stroke-width="6" opacity=".35"/>`).join('')}</g>
    <circle cx="60" cy="56" r="40" fill="${k.aura}" opacity=".22" class="cm-pulse" style="transform-box:fill-box;transform-origin:center"/>
    ${rBuddy(h, -4, 62, .46)}
    <g class="rg-cape"><path d="M46 70 Q32 94 28 108 Q60 98 92 108 Q88 94 74 70z" fill="${k.cape}" opacity=".95"/><path d="M46 70 Q38 88 34 100" stroke="#fff" stroke-width="1.4" opacity=".5" fill="none"/></g>
    ${(k.fx || []).filter(f => f === 'wings').map(f => FX5[f]).join('')}<g class="rg-float">${chibi(h)}</g>${(k.fx || []).filter(f => f !== 'wings').map(f => FX5[f]).join('')}
    ${[[18, 20, 4, '#FFE36E'], [100, 26, 3.4, '#fff'], [104, 78, 4, k.aura], [14, 74, 3, '#fff']].map(([x, y, r, col], i) => `<path class="rg-twinkle" style="animation-delay:-${i * .5}s" d="M${x} ${y - r * 2} l${r * .5} ${r * 1.5} ${r * 1.5} ${r * .5} -${r * 1.5} ${r * .5} -${r * .5} ${r * 1.5} -${r * .5} -${r * 1.5} -${r * 1.5} -${r * .5} ${r * 1.5} -${r * .5}z" fill="${col}"/>`).join('')}`;
}
function rChar(h){ return h.r === 5 ? hero5n(h) : rBuddy(h, -6, 64, .4) + chibi(h); }

/* ---------- ข้อมูลผู้เล่น เก็บในเครื่อง + ซิงก์ Firebase ---------- */
const SKEY = 'dutyRpg', E_MAX = 60, E_COST = 6, E_MIN = 6, PULL_GEM = 160;
const dayKey = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const dayDiff = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
const rSfx = k => { try { sfx(k); } catch(e){} };
const rToast = t => { try { toast(t); } catch(e){} };
const rEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
function newSave(){
  return {v:1, sh:0, tw:0, twd:{d:'', n:0}, gem:0, tik:10, own:{sky:{lv:1, xp:0, cn:0}, dmu:{lv:1, xp:0, cn:0}, hood:{lv:1, xp:0, cn:0}}, team:['hood', 'sky', 'dmu'],
    p5:0, p4:0, pulls:0, clear:{}, en:E_MAX, eTs:Date.now(), last:'', streak:0, mis:{d:'', c:{}, got:{}}, wins:{d:'', n:0}, fri:'', seen:{}, cloud:null, ts:Date.now()};
}
let R = null;
function rLoad(){ try { R = JSON.parse(localStorage.getItem(SKEY)); } catch(e) { R = null; } if (!R || R.v !== 1) R = newSave(); fixSave(); return R; }
function fixSave(){ if (R.sh == null) R.sh = 0; if (R.tw == null) R.tw = 0; if (!R.twd) R.twd = {d:'', n:0}; if (!R.bag) R.bag = {}; if (!R.story) R.story = {}; if (!R.db) R.db = {d:'', n:3, w:0}; if (!R.tr) R.tr = {}; if (!R.stk) R.stk = {}; if (!R.hc) R.hc = {}; if (R.ink == null) R.ink = 0; }
function rSave(){ R.ts = Date.now(); try { localStorage.setItem(SKEY, JSON.stringify(R)); } catch(e){} cloudPushSoon(); }
/* พลังเล่นด่าน ฟื้น 1 แต้มทุก 6 นาที */
function energy(){
  const per = E_MIN * 60000; if (R.en >= E_MAX) { R.eTs = Date.now(); return R.en; }
  const n = Math.floor((Date.now() - R.eTs) / per); if (n > 0) { R.en = Math.min(E_MAX, R.en + n); R.eTs += n * per; if (R.en >= E_MAX) R.eTs = Date.now(); }
  return R.en;
}
function energyNext(){ if (energy() >= E_MAX) return ''; const ms = E_MIN * 60000 - (Date.now() - R.eTs); const m = Math.ceil(ms / 60000); return m + ' นาที'; }
/* สถานะตัวละคร */
const erOf = id => { const o = R.own[id]; return Math.min(5, HMAP[id].r + ((o && o.pr) || 0)); };
const capOf = id => LVCAP[erOf(id)];
function stat(id, lv, cn, pr){
  const h = HMAP[id], B = BASE[h.cls], r = Math.min(5, h.r + (pr || 0)), m = RMUL[r] * (1 + .055 * (lv - 1)) * (1 + .08 * (cn || 0));
  const q = eqOf(id), M = modOf(id), a = 1 + eqv(q, 'b') / 100 + (M.at || 0), p = 1 + eqv(q, 'p') / 100;
  return {hp:Math.round(B.hp * m * (p + (M.hp || 0))), at:Math.round(B.at * m * a), df:Math.round(B.df * m * (p + (M.df || 0))), sp:B.sp + (r - 3) * 3 + (cn || 0) + eqv(q, 'w') + (M.sp || 0)};
}
const power = (id) => { const o = R.own[id]; if (!o) return 0; const s = stat(id, o.lv, o.cn, o.pr); return Math.round(s.hp * .2 + s.at * 3 + s.df * 2 + s.sp); };
const xpNeed = lv => 60 + lv * 30;
function giveXp(id, x){
  const o = R.own[id]; if (!o) return 0; let up = 0; o.xp += x;
  const cap = capOf(id); while (o.lv < cap && o.xp >= xpNeed(o.lv)) { o.xp -= xpNeed(o.lv); o.lv++; up++; }
  if (o.lv >= cap) o.xp = 0; return up;
}
/* ---------- ของสวมใส่ 3 ช่อง 5 ระดับ ---------- */
const GEAR = {b:{n:'กระดิ่ง', st:'โจมตี', v:[6, 12, 19, 27, 36], u:'%'}, p:{n:'กันชน', st:'เลือดและป้องกัน', v:[6, 12, 19, 27, 36], u:'%'}, w:{n:'ล้อ', st:'ความเร็ว', v:[3, 6, 9, 13, 18], u:''}};
const GRD = [['เหล็ก', '#A9B2C4', '#5E667C'], ['ทองแดง', '#E09A62', '#8A4E22'], ['เงิน', '#D6E2F2', '#6E86A8'], ['ทอง', '#FFD04A', '#A8700E'], ['เพชร', '#8FEAF7', '#2F86A8']];
const gName = k => GEAR[k[0]].n + GRD[k[1] - 1][0], gTxt = k => `${GEAR[k[0]].st} +${GEAR[k[0]].v[k[1] - 1]}${GEAR[k[0]].u}`;
const gIc = k => { const c = GRD[k[1] - 1]; return `<svg viewBox="0 0 48 48" class="rg-gi">${{b:`${S('M24 4v6', c[2], 4)}${V('M24 8Q37 9 37 25Q37 33 42 37H6Q11 33 11 25Q11 9 24 8z', c[1], c[2])}${VE(24, 40, 5, 4, c[2])}`, p:`${V('M6 14Q24 6 42 14L40 32Q24 44 8 32z', c[1], c[2])}${S('M12 20q12-5 24 0M12 27q12-4 24 0', c[2], 2.200, 'opacity=".6"')}`, w:`${VE(24, 24, 18, 18, c[1], c[2])}<circle cx="24" cy="24" r="11" fill="${c[2]}" opacity=".35"/>${rr(5, i => S(`M24 24L${(24 + Math.cos(i * 1.257 - 1.570) * 15).toFixed(1)} ${(24 + Math.sin(i * 1.257 - 1.570) * 15).toFixed(1)}`, c[2], 2.600))}${VE(24, 24, 5, 5, '#fff', c[2])}`}[k[0]]}${k[1] >= 4 ? '<path d="M38 6l1.500 4 4 1.500-4 1.500-1.500 4-1.500-4-4-1.500 4-1.500z" fill="#fff" class="cm-spark"/>' : ''}</svg>`; };
const eqOf = id => (R && R.own[id] && R.own[id].eq) || {};
const eqv = (q, s) => q[s] ? GEAR[s].v[q[s] - 1] : 0;
const bagAdd = (k, n) => { R.bag[k] = (R.bag[k] || 0) + (n || 1); if (R.bag[k] <= 0) delete R.bag[k]; };
const bagN = () => Object.values(R.bag).reduce((a, b) => a + b, 0);
/* บทหลังๆ ได้ระดับสูงขึ้น บอสได้ 2 ชิ้น */
function gearDrop(c, boss){ const out = []; for (let i = 0; i < (boss ? 2 : 1); i++) { const r = Math.random(), base = 1 + Math.floor(c / 3), g = Math.min(5, Math.max(1, base + (r < (boss ? .3 : .12) ? 1 : 0) - (r > .7 && !boss ? 1 : 0))), k = 'bpw'[Math.random() * 3 | 0] + g; bagAdd(k); out.push(k); } return out; }
const gearRw = L => L.map(k => gName(k) + ' +1');
function gearBest(id){ let n = 0; const o = R.own[id]; o.eq = o.eq || {}; for (const s of 'bpw') for (let g = 5; g > (o.eq[s] || 0); g--) if (R.bag[s + g]) { if (o.eq[s]) bagAdd(s + o.eq[s]); bagAdd(s + g, -1); o.eq[s] = g; n++; break; } return n; }
function gearMerge(){ let n = 0; for (let g = 1; g < 5; g++) for (const s of 'bpw') while ((R.bag[s + g] || 0) >= 3) { bagAdd(s + g, -3); bagAdd(s + (g + 1)); n++; } return n; }
const gearHtml = id => { const q = eqOf(id); return `<div class="rg-eq">${['b', 'p', 'w'].map(s => `<button type="button" data-eq="${s}" class="${q[s] ? 'on' : ''}">${q[s] ? gIc(s + q[s]) : '<i>+</i>'}<b>${q[s] ? gName(s + q[s]) : GEAR[s].n}</b><small>${q[s] ? gTxt(s + q[s]) : 'ยังไม่ได้ใส่'}</small></button>`).join('')}</div><button type="button" class="rg-btn" data-best>ใส่ของดีที่สุดในกระเป๋า</button>`; };
function gearBind(p, id){ const re = () => { p.remove(); rDetail(id); }, B = p.querySelector('[data-best]'); if (B) B.onclick = () => { const n = gearBest(id); if (n) { rSfx('ok'); rSave(); re(); rToast(`เปลี่ยนให้แล้ว ${n} ช่อง`); } else rToast('ที่ใส่อยู่ดีที่สุดแล้ว'); };
  p.querySelectorAll('[data-eq]').forEach(b => b.onclick = () => { const s = b.dataset.eq, o = R.own[id], has = [5, 4, 3, 2, 1].filter(g => R.bag[s + g]); rSfx('tap'); const q = rPop(`<div class="rg-ss"><h3>เลือก${GEAR[s].n}</h3><div class="rg-bag">${has.map(g => `<button type="button" data-g="${g}">${gIc(s + g)}<b>${gName(s + g)}</b><small>${gTxt(s + g)}</small><em>x${R.bag[s + g]}</em></button>`).join('') || '<p>ในกระเป๋ายังไม่มีช่องนี้ ชนะด่านแล้วจะได้มาเรื่อยๆ</p>'}</div>${(o.eq || {})[s] ? '<button type="button" class="rg-btn" data-offg>ถอดออก</button>' : ''}<button type="button" class="rg-btn ghost" data-close>ปิด</button></div>`);
    const set = g => { o.eq = o.eq || {}; if (o.eq[s]) bagAdd(s + o.eq[s]); if (g) { bagAdd(s + g, -1); o.eq[s] = g; } else delete o.eq[s]; rSfx('ok'); rSave(); q.remove(); re(); };
    q.querySelectorAll('[data-g]').forEach(x => x.onclick = () => set(+x.dataset.g)); const f = q.querySelector('[data-offg]'); if (f) f.onclick = () => set(0); }); }
function rBag(){ const body = rShell('กระเป๋าของ', rHome), ks = Object.keys(R.bag).sort((a, b) => b[1] - a[1] || a.localeCompare(b)), can = ks.some(k => +k[1] < 5 && R.bag[k] >= 3);
  body.innerHTML = `<section class="rg-box"><h3>ของในกระเป๋า ${bagN()} ชิ้น</h3><p class="rg-small">ชนะด่านได้ 1 ชิ้น บอสได้ 2 ชิ้น ของเหมือนกัน 3 ชิ้นรวมเป็นระดับถัดไปได้ ไปใส่ให้ตัวละครที่หน้าตัวละคร</p><div class="rg-bag">${ks.map(k => `<div>${gIc(k)}<b>${gName(k)}</b><small>${gTxt(k)}</small><em>x${R.bag[k]}</em></div>`).join('') || '<p>ยังว่างอยู่ ไปผจญภัยกันก่อน</p>'}</div>
    <div class="rg-row"><button type="button" class="rg-btn${can ? ' main' : ''}" data-mg ${can ? '' : 'disabled'}>รวมทั้งหมด</button><button type="button" class="rg-btn" data-tb>ใส่ให้ทั้งทีม</button></div></section>`;
  body.querySelector('[data-mg]').onclick = () => { const n = gearMerge(); rSave(); rSfx('win'); rToast(`รวมได้ของระดับสูงขึ้น ${n} ชิ้น`); rBag(); };
  body.querySelector('[data-tb]').onclick = () => { const n = R.team.filter(id => R.own[id]).reduce((a, id) => a + gearBest(id), 0); rSave(); rSfx(n ? 'ok' : 'tap'); rToast(n ? `ใส่ให้ทีมแล้ว ${n} ช่อง` : 'ทีมใส่ของดีที่สุดอยู่แล้ว'); rBag(); }; }
/* ---------- เนื้อเรื่อง แตะเพื่อไปต่อ ---------- */
function rStory(c, w, done){ const L = STORY[c * 3 + w], X = CHAPTERS[c].boss; let i = 0; const o = document.createElement('div'); o.className = 'rg-sty'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'เนื้อเรื่อง'); RR.appendChild(o); const end = () => { o.remove(); R.story[c + '' + w] = 1; rSave(); done && done(); };
  const draw = () => { const [k, t] = L[i], p = k === 'p', f = p ? null : k === 'k' ? 'delay' : X; o.innerHTML = `${scene(c)}<button type="button" class="rg-skp">ข้าม</button><div class="rg-sta ${p ? 'l' : 'r'}">${p ? pupH(HMAP.pink) : pupF(f)}</div><div class="rg-say2"><b>${p ? 'น้องโมโนเรลชมพู' : FOES[f].n}</b><p>${rEsc(t)}</p><span>${i < L.length - 1 ? 'แตะเพื่อไปต่อ' : 'ลุยกันเลย'}</span></div>`; };
  o.onclick = e => { rSfx('tap'); if (e.target.closest('.rg-skp') || ++i >= L.length) return end(); draw(); }; draw(); }
const story1 = (c, w, done) => R.story[c + '' + w] ? done() : rStory(c, w, done);
/* ---------- บอสประจำวัน ---------- */
const dbOf = () => { const d = dayKey(); if (R.db.d !== d) R.db = {d, n:3, w:0}; return R.db; };
function dailyInfo(){ let k = 0; CHAPTERS.forEach((_, i) => { if (cleared(i, STAGES_PER - 1)) k = i + 1; }); const n = Math.min(CHAPTERS.length, Math.max(1, k + 1)), day = Math.floor(new Date(dayKey() + 'T00:00').getTime() / 864e5), c = day % n, C = CHAPTERS[c], cap = CHAPTERS[Math.max(0, k - 1)].lv + 8, L = k ? Math.max(C.lv + 9, Math.min(cap, C.lv + 15)) : 6; return {daily:1, c, s:9, L, boss:true, foes:[C.pool[0], C.boss, C.pool[1]], name:'บอสประจำวัน'}; }
function rDaily(){ const D = dbOf(), I = dailyInfo(), F = FOES[CHAPTERS[I.c].boss], p = rPop(`<div class="rg-ss rg-db"><div class="rg-dbs">${scene(I.c)}<div>${pupF(CHAPTERS[I.c].boss)}</div></div><h3>${eIc(F.el)} ${F.n}</h3><p>บอสเปลี่ยนตัวทุกวัน ไม่ใช้พลัง วันนี้ท้าได้อีก <b>${D.n}</b> ครั้ง<br>เลเวล ${I.L} แพ้ธาตุ${EL[weakOf(F.el)].t}</p><p class="rg-rw">${D.w ? 'วันนี้ชนะแล้ว ชนะซ้ำได้ของสวมใส่' : 'ชนะครั้งแรกของวัน ได้ตั๋ว 1 ใบ เพชร 40 และของสวมใส่ 2 ชิ้น'}</p><button type="button" class="rg-btn main" data-go ${D.n ? '' : 'disabled'}>${D.n ? 'ท้าเลย' : 'พรุ่งนี้มาใหม่นะ'}</button><button type="button" class="rg-btn ghost" data-close>ยังก่อน</button></div>`);
  p.querySelector('[data-go]').onclick = () => { if (!R.team.filter(id => R.own[id]).length) { rToast('จัดทีมก่อนนะ'); return; } D.n--; rSave(); p.remove(); rBattle(I); }; }
function dailyEnd(win){ const I = BB.info, D = dbOf(); BB = null; let rw = [], ups = []; if (win) { if (!D.w) { D.w = 1; R.tik++; R.gem += 40; rw.push('ตั๋ว +1', 'เพชร +40'); } rw = rw.concat(gearRw(gearDrop(I.c, true)), lootX(I, 1)); const xp = 30 + I.L * 7; ups = teamXp(xp); rw.push('ค่าประสบการณ์ +' + xp); misAdd('stage'); try { confettiBurst(); } catch(e){} rSfx('win'); } else rSfx('no'); rSave();
  const p = rPop(`<div class="rg-end ${win ? 'win' : 'lose'}"><b>${win ? 'ชนะบอสแล้ว!' : 'บอสยังไม่ยอม'}</b>${win ? '' : `<p>วันนี้ท้าได้อีก ${D.n} ครั้ง ลองพาตัวที่ธาตุชนะทางมาดูนะ</p>`}<div class="rg-rws">${rw.concat(ups).map(t => `<span>${rEsc(t)}</span>`).join('')}</div>${D.n ? '<button type="button" class="rg-btn main" data-r>ท้าอีกครั้ง</button>' : ''}<button type="button" class="rg-btn ghost" data-m>กลับหน้าแรก</button></div>`, 'end'); const r = p.querySelector('[data-r]'); if (r) r.onclick = () => { p.remove(); rHome(); rDaily(); }; p.querySelector('[data-m]').onclick = () => { p.remove(); rHome(); }; }
/* ---------- แพ้ทางธาตุ แถบคิว แถบบอส ---------- */
const weakOf = e => Object.keys(EL).find(k => EL[k].w === e);
const elMul = (a, d) => !a || !d ? 1 : EL[a].w === d ? 1.3 : EL[d].w === a ? .8 : 1;
/* ใครจะได้ตีต่อ คิดจากค่าคิวจริงของระบบ */
function queue(B, n){ const L = B.U.filter(u => u.hp > 0).map(u => ({u, v:u.av, s:1000 / (u.sp * (u.st.slow > 0 ? .7 : 1))})), o = B.pend ? [B.pend] : []; while (L.length && o.length < n) { const m = L.reduce((a, b) => b.v < a.v ? b : a); o.push(m.u); m.v += m.s; } return o; }
function hudDraw(){ const q = RR && RR.querySelector('#rgQ'); if (!q || !BB) return; const Q = queue(BB, 7), key = Q.map(u => BBU.indexOf(u) + (u.rage ? 'r' : '')).join(); if (q._k !== key) { q._k = key; q.innerHTML = Q.map((u, i) => `<i class="s${u.side}${i ? '' : ' now'}">${u.side ? rFoeBust(u.foe, u.rage) : rBust(u.h)}</i>`).join(''); }
  const h = RR.querySelector('#rgHud'), b = BB.U.find(u => u.boss); if (h && b) { h.querySelector('.h b').style.width = b.hp / b.mhp * 100 + '%'; h.querySelector('.h s').style.width = Math.min(100, b.sh / b.mhp * 100) + '%'; h.querySelector('.g b').style.width = b.g + '%'; h.querySelector('em').textContent = Math.ceil(b.hp / b.mhp * 100) + '%'; h.querySelector('small').textContent = b.hp <= 0 ? '' : b.g >= 100 ? 'ตาหน้าปล่อยท่าใหญ่ ระวัง!' : b.g >= 70 ? 'กำลังชาร์จท่าใหญ่' : b.rage ? 'โกรธอยู่ ตีแรงและเร็วขึ้น' : ''; h.classList.toggle('chg', b.g >= 70 && b.hp > 0); } }
/* แผนที่เส้นทาง */
const NX = [26, 60, 78, 50, 22, 40, 74, 72, 38, 50], NY = s => 62 + s * 82;
function mapSvg(c, now){ const p = NX.map((x, s) => [x * 3.6, NY(s)]), d = p.map(([x, y], i) => i ? `C${p[i - 1][0]} ${p[i - 1][1] + 42} ${x} ${y - 42} ${x} ${y}` : `M${x} ${y}`).join(''), k = DARKC.includes(c), G = [['#CDEBC0', '#A9D89E'], ['#BFD0DE', '#9FB4C8'], ['#3E3A66', '#2A2750'], ['#A9DCEC', '#7FC3DE'], ['#4E2A66', '#33184A'], ['#B6E2A8', '#86C985'], ['#59627E', '#3E4660'], ['#F0F6FC', '#D2E2F2'], ['#5E4488', '#3E2A66'], ['#6E3A78', '#3E1E5A']][c], deco = (x, y, i) => ({0:treeS(x, y, .9, '#7CC48A', '#A9E0A4'), 1:i % 2 ? treeS(x, y, .85, '#6E9E8E', '#8EB8A6') : `<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="#E4F0FA" opacity=".7"/>`, 2:bR(x - 2, y - 40, 4, 42, '#7A74A6') + `<circle cx="${x}" cy="${y - 44}" r="17" fill="#FFE9A0" opacity=".25"/><circle cx="${x}" cy="${y - 44}" r="6" fill="#FFF1B8"/>`, 3:`<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="#5FAE78"/><path d="M${x} ${y - 2}C${x - 15} ${y - 8} ${x - 10} ${y - 22} ${x} ${y - 28}C${x + 10} ${y - 22} ${x + 15} ${y - 8} ${x} ${y - 2}z" fill="#F9A8C4"/>`, 4:bR(x - 13, y - 40, 26, 42, '#1E1638', 'rx="4"') + `<circle cx="${x}" cy="${y - 28}" r="7" fill="#8E82B8"/><circle cx="${x}" cy="${y - 10}" r="9" fill="#F06CA2"/>`, 5:`<path d="M${x} ${y}q-26-8-20-34q20 8 20 34zM${x} ${y}q26-8 20-34q-20 8-20 34z" fill="#5DAE66"/><circle cx="${x}" cy="${y - 26}" r="8" fill="${i % 2 ? '#FFE36E' : '#FF9CC2'}"/>`, 6:`<rect x="${x - 18}" y="${y - 22}" width="36" height="24" rx="4" fill="${i % 2 ? '#E5485A' : '#5DB4E8'}"/><path d="M${x - 8} ${y - 22}v-7h16v7" stroke="#C9CED8" stroke-width="3" fill="none"/>`, 7:pineS(x, y, .95, 1), 8:`<rect x="${x - 15}" y="${y - 26}" width="30" height="28" rx="3" fill="${i % 2 ? '#F06CA2' : '#7FD0A8'}"/><path d="M${x} ${y - 26}v28M${x - 15} ${y - 12}h30" stroke="#FFE36E" stroke-width="4"/>`, 9:`<circle cx="${x}" cy="${y - 14}" r="15" fill="none" stroke="#FFE08A" stroke-width="3"/><path d="M${x} ${y - 14}v-9M${x} ${y - 14}l6 4" stroke="#FFE08A" stroke-width="3" stroke-linecap="round"/>`}[c]);
  return `<svg class="rg-ms" viewBox="0 0 360 890" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="mp${c}" x2="0" y2="1"><stop stop-color="${G[0]}"/><stop offset="1" stop-color="${G[1]}"/></linearGradient></defs>${bR(0, 0, 360, 890, `url(#mp${c})`)}${rr(16, i => `<ellipse cx="${(i * 97) % 360}" cy="${i * 58 + 20}" rx="${40 + i % 3 * 20}" ry="14" fill="#fff" opacity="${k ? .05 : .16}"/>`)}${[[312, 80], [40, 176], [170, 236], [318, 330], [170, 372], [300, 436], [60, 540], [190, 600], [40, 700], [310, 742], [60, 850], [306, 860]].map(([x, y], i) => deco(x, y, i)).join('')}
   ${S(d, '#000', 30, 'opacity=".14" transform="translate(0 7)"')}${S(d, k ? '#8A84A6' : '#B9B3C6', 24)}${S(d, k ? '#CFC9E2' : '#F4F1F7', 17)}${S(d, '#F0A23A', 3)}${S(d, '#5E586E', 9, 'stroke-dasharray="2 22" opacity=".55"')}</svg>`; }
/* ภารกิจรายวัน */
const MISSIONS = [{k:'login', t:'เข้าเกมวันนี้', n:1, g:40}, {k:'stage', t:'ชนะด่าน 3 ครั้ง', n:3, g:60}, {k:'ult', t:'ปล่อยท่าไม้ตาย 5 ครั้ง', n:5, g:50}];
function misDay(){ const d = dayKey(); if (R.mis.d !== d) R.mis = {d, c:{login:1}, got:{}}; return R.mis; }
function misAdd(k, n){ const m = misDay(); m.c[k] = (m.c[k] || 0) + (n || 1); }
function misReady(){ const m = misDay(); return MISSIONS.filter(x => (m.c[x.k] || 0) >= x.n && !m.got[x.k]).length + (MISSIONS.every(x => m.got[x.k]) && !m.got.all ? 1 : 0); }
/* รางวัลเข้าเกมรายวัน: วันละ 1 ตั๋ว ครบ 7 วันติดได้อีก 3 ตั๋ว */
function dailyLogin(){
  const d = dayKey(); if (R.last === d) return null;
  R.streak = R.last && dayDiff(R.last, d) === 1 ? R.streak + 1 : 1; R.last = d;
  const day = ((R.streak - 1) % 7) + 1, bonus = day === 7 ? 3 : 0; R.tik += 1 + bonus; misDay();
  return {day, tik:1 + bonus};
}
/* ตั๋วพิเศษวันศุกร์: เช็กเวลาเข้างานครบ */
function fridayBonus(){
  let done = ''; try { done = localStorage.getItem('dutyTimeDone') || ''; } catch(e){}
  if (!done || R.fri === done || dayDiff(done, dayKey()) > 6) return 0;
  R.fri = done; R.tik += 2; return 2;
}
/* เหรียญจากการชนะเกมอื่นในห้องเกม วันละไม่เกิน 3 ครั้ง */
function gameWins(){
  let w = null; try { w = JSON.parse(localStorage.getItem('dutyRpgWin') || 'null'); } catch(e){}
  if (!w || !w.n) return 0; const d = dayKey(); if (R.wins.d !== d) R.wins = {d, n:0};
  const can = w.d === d ? Math.max(0, Math.min(w.n, 3) - R.wins.n) : 0; try { localStorage.removeItem('dutyRpgWin'); } catch(e){}
  if (!can) return 0; R.wins.n += can; R.gem += can * 20; return can * 20;
}
/* ---------- กาชา ---------- */
function pullOne(){
  R.pulls++; R.p5++; R.p4++;
  const soft = R.p5 > RATE.soft ? (R.p5 - RATE.soft) * .06 : 0, r5 = R.p5 >= RATE.hard ? 1 : RATE[5] + soft;
  let r = Math.random(), rar;
  if (r < r5) rar = 5; else if (R.p4 >= RATE.pity4 || r < r5 + RATE[4]) rar = 4; else rar = 3;
  if (rar === 5) R.p5 = 0; if (rar >= 4) R.p4 = 0;
  const pool = HEROES.filter(h => h.r === rar), h = pool[Math.floor(Math.random() * pool.length)];
  const o = R.own[h.id]; let res;
  if (!o) { R.own[h.id] = {lv:1, xp:0, cn:0}; res = {id:h.id, isNew:true}; }
  else if (o.cn < 5) { o.cn++; res = {id:h.id, cn:o.cn}; }
  else { const g = DUPE_SH[rar]; R.sh += g; res = {id:h.id, sh:g}; }
  return res;
}
function canPull(n){ return R.gem >= Math.max(0, n - R.tik) * PULL_GEM; }
function payPull(n){ const t = Math.min(R.tik, n); R.tik -= t; R.gem -= (n - t) * PULL_GEM; }

function canPromote(id){ const o = R.own[id], er = erOf(id); if (er >= 5) return {ok:false, max:true}; const cost = PROMO[er];
  return {ok:o.lv >= LVCAP[er] && R.sh >= cost, cost, needLv:LVCAP[er], lvOk:o.lv >= LVCAP[er], shOk:R.sh >= cost, to:er + 1}; }
function promote(id){ const c = canPromote(id); if (!c.ok) return false; R.sh -= c.cost; R.own[id].pr = (R.own[id].pr || 0) + 1; return true; }
/* หอคอย: ไม่ใช้พลัง แต่แพ้ได้วันละ 5 ครั้ง */
const TW_TRY = 5;
function twLeft(){ const d = dayKey(); if (R.twd.d !== d) R.twd = {d, n:0}; return TW_TRY - R.twd.n; }
function towerInfo(f){
  const boss = f % 10 === 0, L = 2 + Math.round(f * 1.2);
  let seed = f * 131 + 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const pool = Object.keys(FOES).filter(k => !FOES[k].boss).slice(0, f <= 10 ? 6 : f <= 20 ? 12 : 99), bosses = CHAPTERS.map(x => x.boss);
  const foes = boss ? [pool[Math.floor(rnd() * pool.length)], bosses[(f / 10 - 1) % bosses.length], pool[Math.floor(rnd() * pool.length)]] : [0, 1, 2].map(() => pool[Math.floor(rnd() * pool.length)]);
  return {tower:1, f, c:Math.floor((f - 1) / 5) % CHAPTERS.length, s:0, L, boss, foes, name:'หอคอย ชั้น ' + f};
}
function towerReward(f){ return f % 10 === 0 ? {tik:1, sh:10, gem:50} : f % 5 === 0 ? {sh:5, gem:40} : {sh:1, gem:20}; }
/*RGX>*/
/* ================= สายอาชีพ แต้มสกิล ชุดตรา สมุดสติกเกอร์ ทีมเข้าขา =================
   ทุกอย่างรวมเป็น "ค่าเสริม" ก้อนเดียวต่อตัว (modOf) แล้วระบบต่อสู้อ่านจากก้อนนั้น */
const RI = k => `w3/r/${k}.webp`, rPin = (k, z) => `<img src="${RI(k)}" alt="" width="${z || 48}" height="${z || 48}" loading="lazy" decoding="async">`;
const pc = v => Math.round(v * 100) + '%';
/* ชื่อค่าเสริม: [ข้อความ, เป็นเปอร์เซ็นต์ไหม] */
const MT = {at:['โจมตี', 1], hp:['เลือด', 1], df:['ป้องกัน', 1], sp:['ความเร็ว', 0], cr:['โอกาสคริ', 1], cd:['ดาเมจตอนคริ', 1], s1:['ตีธรรมดาแรงขึ้น', 1], s2:['สกิล 2 แรงขึ้น', 1], ult:['ท่าไม้ตายแรงขึ้น', 1], aoe:['ตีหลายตัวแรงขึ้น', 1], low:['ตีตัวที่เลือดเหลือไม่ถึงครึ่งแรงขึ้น', 1], aff:['ตีตัวที่ติดไฟ ช้า มึน หรือเกราะบาง แรงขึ้น', 1], heal:['พลังฮีล', 1], shp:['พลังเกราะ', 1], ls:['ดูดเลือด', 1], th:['สะท้อนดาเมจ', 1], dr:['โดนตีเบาลง', 1], gs:['เริ่มสู้ เกจ', 0], gr:['เกจขึ้นเร็วขึ้น', 1], ss:['เริ่มสู้ได้เกราะ', 1], rg:['ถึงตาตัวเอง ฟื้นเลือด', 1]};
const mTxt = m => Object.entries(m).filter(([k]) => MT[k]).map(([k, v]) => `${MT[k][0]} ${k === 'rg' || k === 'ss' || k === 'ls' || k === 'th' ? '' : '+'}${MT[k][1] ? pc(v) : v}`).join(' ');
/* สายอาชีพ คลาสละ 3 สาย  m = ค่าเสริมตามแต้ม 0 ถึง 10, x = ของแถมตอนแต้มเต็ม */
const BRN = {
  atk:[
    {n:'ด่วนพิเศษ', t:'เน้นคริ ตัวเลขเด้งสะใจ', c:'#E5486B', m:l => ({cr:.08 + l * .012, cd:.1 + l * .03}), d:m => `โอกาสคริ +${pc(m.cr)} และดาเมจตอนคริ +${pc(m.cd)}`, x:{d:'ตีติดคริแล้วเกจ +10', m:{cg:10}}},
    {n:'ปิดเกม', t:'เก็บตัวใกล้ล้มให้จบไว', c:'#8E2F4A', m:l => ({ult:.1 + l * .025, low:.08 + l * .022}), d:m => `ท่าไม้ตาย +${pc(m.ult)} และตีตัวที่เลือดไม่ถึงครึ่งแรงขึ้น ${pc(m.low)}`, x:{d:'ล้มศัตรูในตาตัวเอง ได้เล่นต่ออีกตาทันที', m:{again:1}}},
    {n:'หม้อไอน้ำเดือด', t:'จุดไฟแล้วรุมซ้ำ', c:'#F2703A', m:l => ({bc:.25 + l * .03, aff:.1 + l * .022}), d:m => `ตีธรรมดามีโอกาส ${pc(m.bc)} ทำให้ติดไฟ และตีตัวที่มีอาการแรงขึ้น ${pc(m.aff)}`, x:{d:'ไฟที่เราจุดแรงขึ้นครึ่งเท่า', m:{bd:.5}}}],
  mag:[
    {n:'สายฟ้าแรงสูง', t:'กวาดทั้งแถว', c:'#6A46C8', m:l => ({aoe:.1 + l * .025}), d:m => `ตีหลายตัวแรงขึ้น ${pc(m.aoe)}`, x:{d:'ทะลุป้องกันศัตรู 25%', m:{pen:.25}}},
    {n:'นายเวลา', t:'หน่วงให้ช้า แล้วทำให้มึน', c:'#3E7CC9', m:l => ({sc:.25 + l * .04, aff:.08 + l * .022}), d:m => `ตีธรรมดามีโอกาส ${pc(m.sc)} ทำให้ช้า และตีตัวที่มีอาการแรงขึ้น ${pc(m.aff)}`, x:{d:'ตีธรรมดามีโอกาส 18% ทำให้มึน กับบอสเหลือครึ่งเดียว', m:{tc:.18}}},
    {n:'สถานีส่งพลัง', t:'เติมเกจให้เพื่อนปล่อยท่า', c:'#2E9FB0', m:l => ({gA:6 + l, gr:.05 + l * .01}), d:m => `ใช้สกิล 2 แล้วเกจเพื่อน +${m.gA} และเกจตัวเองขึ้นเร็วขึ้น ${pc(m.gr)}`, x:{d:'ปล่อยท่าไม้ตายแล้ว ทั้งทีมแรงขึ้น 2 ตา', m:{uu:1}}}],
  heal:[
    {n:'หมอประจำขบวน', t:'ฮีลหนักๆ ให้ลุกไหว', c:'#2EA66B', m:l => ({heal:.12 + l * .035}), d:m => `พลังฮีล +${pc(m.heal)}`, x:{d:'ฮีลใครแล้วล้างอาการให้ด้วย', m:{clr:1}}},
    {n:'กองเชียร์ข้างราง', t:'ฮีลไป เชียร์ไป ทีมตีแรงขึ้น', c:'#F29A2E', m:l => ({tat:.03 + l * .006}), d:m => `ทั้งทีมโจมตี +${pc(m.tat)}`, x:{d:'ปล่อยท่าไม้ตายแล้ว ทั้งทีมแรงขึ้น 2 ตา', m:{uu:1}}},
    {n:'เบาะกันกระแทก', t:'ฮีลที่ล้นไม่เสียเปล่า', c:'#F27AA8', m:l => ({over:.3 + l * .05, heal:.04 + l * .008}), d:m => `ฮีลส่วนที่เกินกลายเป็นเกราะ ${pc(m.over)} และพลังฮีล +${pc(m.heal)}`, x:{d:'เพื่อนเลือดเหลือไม่ถึง 30% ฮีลแรงขึ้น 40%', m:{hlow:.4}}}],
  tank:[
    {n:'กำแพงเหล็ก', t:'ยืนนิ่งๆ ก็ไม่ล้ม', c:'#3E7CC9', m:l => ({hp:.08 + l * .02, df:.1 + l * .022}), d:m => `เลือด +${pc(m.hp)} และป้องกัน +${pc(m.df)}`, x:{d:'ตอนล่อศัตรูอยู่ โดนตีเบาลง 20%', m:{tdn:.2}}},
    {n:'หัวลากสายบู๊', t:'เกราะก็ตีเจ็บเป็น', c:'#B8432F', m:l => ({at:.12 + l * .035, th:.06 + l * .008}), d:m => `โจมตี +${pc(m.at)} และสะท้อนดาเมจ ${pc(m.th)}`, x:{d:'ปล่อยท่าไม้ตายแล้ว ชนศัตรูทุกตัวด้วย', m:{ua:.7}}},
    {n:'หัวหน้าขบวน', t:'กันแทนทั้งทีม', c:'#5A6BC8', m:l => ({tdr:.05 + l * .01}), d:m => `ทั้งทีมโดนตีเบาลง ${pc(m.tdr)}`, x:{d:'เริ่มสู้ ทั้งทีมได้เกราะ 10%', m:{tss:.1}}}]};
const BR_LV = 10, NODE = ['s1', 's2', 'ult', 'ps', 'br'];
const NX10 = {s1:['ตีธรรมดาแล้วเกจขึ้นเพิ่มอีก 8', {g1:8}], s2:['สกิล 2 รอน้อยลง 1 ตา', {cdr:1}], ult:['ปล่อยท่าแล้วได้เกจคืน 20', {gb:20}], ps:['เริ่มสู้ได้เกราะ 10%', {ss:.1}]};
const NSTEP = {s1:l => ({s1:l * .04}), s2:l => ({s2:l * .04}), ult:l => ({ult:l * .03}), ps:l => ({hp:l * .01, at:l * .01, df:l * .01})};
/* แต้มสกิล: เลเวลละ 0.8 แต้ม Lv.30 ได้ 24 Lv.50 ได้ 40 เต็มได้ 4 จาก 5 ช่อง */
const ptAll = id => Math.floor(R.own[id].lv * .8), skOf = id => R.own[id].sk || [0, 0, 0, 0, 0], ptUsed = id => skOf(id).reduce((a, b) => a + b, 0), ptLeft = id => ptAll(id) - ptUsed(id);
/* ชุดตรา บทละชุด ชุดละ 6 ช่อง ใส่ครบ 2 4 6 ได้โบนัส */
const TSLOT = ['หน้าขบวน', 'ประตู', 'หน้าต่าง', 'ล้อ', 'ที่นั่ง', 'ท้ายขบวน'];
const TSET = {
  a:{n:'ชานชาลาบ้านเรา', c:'#F27AA8', w:'ตัวรับดาเมจ', b:[{hp:.08}, {df:.15}, {ss:.15}]},
  b:{n:'ฝนกลางเมือง', c:'#4A9FE8', w:'ตัวที่อยากปล่อยท่าไวๆ', b:[{gs:15}, {gr:.2}, {gb:20}], x:'ปล่อยท่าไม้ตายแล้วได้เกจคืน 20'},
  c:{n:'ไฟสำรอง', c:'#4B3FA0', w:'ตัวปิดเกม', b:[{at:.08}, {low:.25}, {kg:50}], x:'ล้มศัตรูได้ เกจ +50'},
  d:{n:'ริมคลอง', c:'#27A39A', w:'ตัวที่ยืนตีนานๆ', b:[{hp:.08}, {ls:.12}, {rg:.05}]},
  e:{n:'คอนเสิร์ต', c:'#E5508C', w:'ตัวที่ใช้สกิล 2 บ่อย', b:[{s2:.12}, {aoe:.15}, {cdr:1}], x:'สกิล 2 รอน้อยลง 1 ตา'},
  f:{n:'ป่าเถาวัลย์', c:'#4BA85A', w:'สายรักษา', b:[{heal:.1}, {rg:.04}, {over:.4}], x:'ฮีลส่วนที่เกินกลายเป็นเกราะ 40%'},
  g:{n:'โรงซ่อม', c:'#6B7A94', w:'ตัวล่อเป้า', b:[{df:.12}, {dr:.06}, {th:.15}]},
  h:{n:'หิมะกลางกรุง', c:'#4FB0DC', w:'ตัวที่ใส่อาการให้ศัตรู', b:[{sp:5}, {sc:.25}, {aff:.3}], x4:'ตีธรรมดามีโอกาส 25% ทำให้ช้า'},
  i:{n:'ห้างของเล่น', c:'#F2893E', w:'สายคริ', b:[{cr:.08}, {cd:.3}, {cg:10}], x:'ตีติดคริแล้วเกจ +10'},
  j:{n:'ปลายสาย', c:'#D6453A', w:'ตัวที่ท่าไม้ตายแรง', b:[{ult:.12}, {sp:9}, {ult:.2, at:.1}]}};
const TPC = {hp:.02, at:.02}, INK_COST = 4;
const setCnt = id => { const n = {}; (R.own[id].tr || []).forEach(k => { if (k) n[k[0]] = (n[k[0]] || 0) + 1; }); return n; };
const setB = (k, i) => i === 2 && TSET[k].x || i === 1 && TSET[k].x4 || mTxt(TSET[k].b[i]);
const trAdd = (k, n) => { R.tr[k] = (R.tr[k] || 0) + (n || 1); if (R.tr[k] <= 0) delete R.tr[k]; };
/* สมุดสติกเกอร์ตัวป่วน สะสมครบขั้น ทุกตัวละครได้โบนัส */
const STK = [[4, {at:.03}], [8, {hp:.04}], [12, {df:.06}], [16, {gs:8}], [20, {at:.04}], [25, {hp:.05}], [Object.keys(FOES).length, {ult:.1}]];
/* ทีมเข้าขา */
const EURO = ['FR', 'DE', 'GB', 'CH', 'AT', 'PT'], cntIn = (T, L) => T.filter(id => L.includes(id)).length;
const SYN = [
  {n:'ครบเครื่อง', d:'สามตัวคนละคลาส', ok:T => new Set(T.map(id => HMAP[id].cls)).size === 3, m:{df:.08}},
  {n:'ครอบครัวรถไฟไทย', d:'ตัวละครจากไทยทั้งสามตัว', ok:T => T.length === 3 && T.every(id => HMAP[id].from === 'TH'), m:{at:.08, hp:.08}},
  {n:'ทัวร์ยุโรป', d:'ตัวละครจากยุโรปทั้งสามตัว', ok:T => T.length === 3 && T.every(id => EURO.includes(HMAP[id].from)), m:{ult:.15}},
  {n:'สามธาตุประสาน', d:'มีไฟ น้ำ และใบไม้', ok:T => ['fire', 'water', 'leaf'].every(e => T.some(id => HEL[id] === e)), m:{at:.08}},
  {n:'แสงกับเงา', d:'มีทั้งแสงและมืด', ok:T => ['light', 'dark'].every(e => T.some(id => HEL[id] === e)), m:{cr:.06}},
  {n:'คู่หูความเร็วสูง', d:'หัวกระสุน แม็กเลฟ ปารีส หรือโซล รวมกัน 2 ตัว', ok:T => cntIn(T, ['shin', 'mag', 'paris', 'seoul']) >= 2, m:{sp:5, at:.04}},
  {n:'แก๊งหม้อไอน้ำ', d:'ไอน้ำโบราณ ของเล่นภูเขา หรือสวนสนุก รวมกัน 2 ตัว', ok:T => cntIn(T, ['steam', 'darj', 'toy']) >= 2, m:{aff:.15}},
  {n:'รถรางสามเมือง', d:'ลิสบอน เนินเขา และบางกอก', ok:T => cntIn(T, ['lis', 'sf', 'bkk']) === 3, m:{s2:.2, gs:10}},
  {n:'ลากหนักไม่หวั่น', d:'หน้าตัด ไซบีเรีย ทะเลทราย หรือรถซ่อมบำรุง รวมกัน 2 ตัว', ok:T => cntIn(T, ['hood', 'sib', 'outb', 'mtn']) >= 2, m:{hp:.08}},
  {n:'สายกรุงเทพ', d:'โมโนเรลชมพู ยกระดับ ใต้ดินกรุงเทพ หรือเชื่อมสนามบิน รวมกัน 3 ตัว', ok:T => cntIn(T, ['pink', 'sky', 'mrt', 'apt']) === 3, m:{sp:6, heal:.1}}];
const synOf = T => SYN.filter(s => T.length && s.ok(T));
/* การ์ดแนะนำ  b สายที่เหมาะ, o ลำดับอัป, set ชุดตรา, g จุดเด่น, w จุดอ่อน, cb คอมโบ, tm เพื่อนร่วมทีม [ตัว, เหตุผล] */
const GD = {
  shin:{t:'เร็วที่สุด และจบเกมในท่าเดียว', b:1, o:['ult', 'br', 's2', 'ps', 's1'], set:[['j', 6]], g:['ทั้งทีมเร็วขึ้น 20% ได้ตีบ่อยกว่า', 'ท่าไม้ตายตีตัวเดียวแรงที่สุดในเกม', 'สกิล 2 ทำให้เกราะศัตรูบาง'], w:['ตัวบาง โดนรุมแล้วล้มง่าย', 'เจอศัตรูเยอะต้องเก็บทีละตัว'], cb:'พุ่งสองรางให้เกราะบางก่อน แล้วค่อยปล่อยท่าไม้ตายใส่ตัวเดิม', tm:[['berlin', 'กางเกราะให้ ไม่ต้องห่วงตัวบาง'], ['pink', 'ฮีลทั้งทีม ใครล้มก็ปลุกได้']]},
  mag:{t:'ลอยอยู่เหนือทุกคน คุมจังหวะทั้งสนาม', b:1, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['h', 6]], g:['เริ่มสู้ เกจทั้งทีม +30', 'สกิล 2 หน่วงศัตรูทุกตัวให้ช้า', 'ท่าไม้ตายมีลุ้นทำให้มึนทั้งแถว'], w:['เลือดน้อย', 'บอสมึนยากกว่าตัวธรรมดา'], cb:'เปิดด้วยสกิล 2 ให้ช้าทั้งแถว พอติดอาการแล้วทุกท่าของเราแรงขึ้น', tm:[['tube', 'ล่อเป้าให้ยืนร่ายสบายๆ'], ['lis', 'ฮีลทุกตา และทำให้ทีมแรงขึ้น']]},
  pink:{t:'มีน้องอยู่ ไม่มีใครถูกทิ้งไว้กลางทาง', b:0, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['f', 6]], g:['ปลุกเพื่อนที่ล้มให้ลุกได้ ตัวเดียวในเกม', 'ฮีลทั้งทีมพร้อมล้างอาการ', 'ตีธรรมดาก็ยังฮีล'], w:['ตีเบา ต้องพึ่งเพื่อน', 'ถ้าล้มก่อนจะไม่มีคนปลุก'], cb:'เก็บเกจให้เต็มไว้ รอจังหวะเพื่อนล้มแล้วค่อยปล่อย', tm:[['shin', 'ตัวจบเกม เร็วทั้งทีม'], ['berlin', 'กันให้ทั้งขบวน']]},
  paris:{t:'ฟันสวย ฟันไว ฟันแล้วเลขเด้ง', b:0, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['i', 6]], g:['โอกาสคริสูงสุดในเกม', 'สกิล 2 แทง 3 ที ลุ้นคริ 3 รอบ', 'เกจเต็มไวเพราะคริบ่อย'], w:['ท่าไม้ตายสุ่มเป้า เลือกตัวไม่ได้', 'ตัวบาง'], cb:'กดสกิล 2 ทุกครั้งที่พร้อม ยิ่งคริยิ่งได้เกจ', tm:[['seoul', 'เพิ่มพลังโจมตีทั้งทีม'], ['swiss', 'เปิดเกมมีเกราะให้']]},
  berlin:{t:'เป๊ะทุกน็อต กันได้ทั้งขบวน', b:2, o:['s2', 'br', 'ps', 'ult', 's1'], set:[['a', 6]], g:['ทั้งทีมป้องกัน +15%', 'กางเกราะให้เพื่อนได้ทั้งสองท่า', 'ล่อศัตรูแทนตัวบาง'], w:['ตีเบามาก', 'ออกตัวช้า'], cb:'ใช้สกิล 2 ก่อนบอสปล่อยท่าใหญ่ เกราะจะรับแทนเลือด', tm:[['shin', 'ให้ตัวตีได้ลุยเต็มที่'], ['pink', 'ฮีลเสริม ทีมนี้ล้มยากสุดๆ']]},
  seoul:{t:'เปิดไฟสปอตไลต์ แล้วทั้งทีมก็ดังไปด้วย', b:0, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['e', 6]], g:['ทั้งทีมโจมตี +10%', 'สกิล 2 ตีทั้งแถว แถมทีมแรงขึ้น', 'เคลียร์ตัวเล็กไว'], w:['ตีบอสตัวเดียวไม่คุ้มเท่าสายโจมตี', 'ไม่มีท่าทำให้ศัตรูติดอาการ'], cb:'กดสกิล 2 ให้ทีมแรงขึ้นก่อน แล้วให้เพื่อนปล่อยท่าไม้ตายตาม', tm:[['paris', 'คู่หูความเร็วสูง ฟันตามตอนทีมแรง'], ['lis', 'ช่วยเติมบัฟอีกแรง']]},
  steam:{t:'ปู่ยังไฟแรง ใครเข้าใกล้มีร้อน', b:2, o:['br', 's2', 'ult', 's1', 'ps'], set:[['h', 6]], g:['จุดไฟได้ทั้งตีธรรมดา สกิล 2 และท่าไม้ตาย', 'ยิ่งศัตรูติดอาการยิ่งตีแรง', 'ไฟกินเลือดบอสเรื่อยๆ'], w:['ช่วงแรกยังไม่แรง ต้องรอไฟติด', 'เจอตัวที่ล้มไวไฟยังไม่ทันทำงาน'], cb:'โยนถ่านแดงให้ติดไฟก่อน แล้วตีซ้ำตัวเดิม', tm:[['darj', 'แก๊งหม้อไอน้ำ ช่วยจุดไฟทั้งแถว'], ['tube', 'ยืนรับแทนระหว่างรอไฟทำงาน']]},
  tube:{t:'ใครตีก็เจ็บเอง ระวังช่องว่างด้วย', b:1, o:['br', 's2', 'ps', 'ult', 's1'], set:[['g', 6]], g:['โดนตีแล้วสะท้อนกลับทุกครั้ง', 'ล่อศัตรูได้ทั้งสองท่า', 'ยิ่งศัตรูเยอะยิ่งคุ้ม'], w:['ช่วยเพื่อนไม่ได้ กันได้แต่ตัวเอง', 'แพ้พิษกับไฟเพราะสะท้อนไม่ได้'], cb:'กดล่อศัตรูแล้วปล่อยให้เขาตี เดี๋ยวเขาก็ล้มเอง', tm:[['swiss', 'เลี้ยงเลือดให้ยืนได้นาน'], ['steam', 'จุดไฟระหว่างที่ศัตรูมารุมเรา']]},
  swiss:{t:'ช็อกโกแลตร้อนหนึ่งแก้ว แล้วลุยต่อ', b:2, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['f', 6]], g:['เริ่มสู้ทั้งทีมมีเกราะ 15%', 'ฮีลตัวที่เจ็บสุดได้หนัก', 'ฮีลเกินก็กลายเป็นเกราะ'], w:['ล้างอาการติดไฟหรือช้าไม่ได้', 'ออกตัวช้า'], cb:'ฮีลก่อนเพื่อนจะเจ็บหนัก ส่วนที่ล้นจะเป็นเกราะรอไว้', tm:[['tube', 'ตัวรับที่ได้เกราะแล้วคุ้มสุด'], ['paris', 'ทัวร์ยุโรปครบสาม ท่าไม้ตายแรงขึ้น']]},
  gond:{t:'วิวสวยจนศัตรูลืมตี', b:1, o:['s2', 'br', 'ult', 's1', 'ps'], set:[['e', 6]], g:['สกิล 2 กลับมาไวที่สุดในเกม', 'ทำให้มึนได้สองท่า', 'หยุดตัวอันตรายไว้ก่อนได้'], w:['บอสมึนยากขึ้นครึ่งหนึ่ง', 'ตีหลายตัวไม่แรง'], cb:'เล็งตัวที่ใกล้ถึงคิวบนแถบด้านบน แล้วเหวี่ยงกระเช้าใส่', tm:[['berlin', 'กันระหว่างที่ศัตรูยังไม่มึน'], ['lis', 'ทัวร์ยุโรปครบสาม ฮีลทุกตาด้วย']]},
  lis:{t:'แดดอุ่น ทาร์ตไข่ และทีมที่แรงขึ้นเรื่อยๆ', b:1, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['b', 6]], g:['ฮีลทั้งทีมทุกครั้งที่ถึงตา', 'สกิล 2 ทั้งฮีลทั้งทำให้แรงขึ้น', 'ท่าไม้ตายฮีลหนักที่สุดในเกม'], w:['ฮีลต่อครั้งไม่เยอะ ถ้าไม่ใช้ท่าไม้ตาย', 'โดนรุมแล้วเอาตัวไม่ค่อยรอด'], cb:'กดสกิล 2 ตอนเพื่อนใกล้ถึงคิว เขาจะได้ตีแรงพอดี', tm:[['sf', 'รถรางสามเมือง ตัวเก็บศัตรู'], ['bkk', 'รถรางสามเมือง ตัวทำให้เกราะบาง']]},
  sf:{t:'ไถลลงเนินแล้วเบรกไม่อยู่', b:1, o:['ult', 'br', 's2', 'ps', 's1'], set:[['c', 6]], g:['ล้มศัตรูแล้วเกจพุ่ง ปล่อยท่าต่อได้เลย', 'สกิล 2 ช่วยเติมเกจเพื่อน', 'เก่งมากในด่านที่ศัตรูเยอะ'], w:['เจอบอสเลือดหนาจะเงียบ', 'ตัวบาง'], cb:'เก็บตัวเลือดน้อยก่อน ล้มได้หนึ่งตัวแล้วจะไหลยาว', tm:[['lis', 'รถรางสามเมือง ฮีลและเพิ่มแรง'], ['bkk', 'รถรางสามเมือง ทำให้เกราะบางรอไว้']]},
  nyc:{t:'ด่วนพิเศษ ไม่จอด ไม่รอใคร', b:0, o:['s2', 'br', 's1', 'ult', 'ps'], set:[['i', 6]], g:['โจมตีตัวเอง +15% ตลอดเวลา', 'สกิล 2 ตีเดียวหนักที่สุดในเกม', 'เล่นง่าย กดตีอย่างเดียวก็แรง'], w:['ไม่มีอะไรช่วยทีมเลย', 'ต้องมีคนคอยกันให้'], cb:'ใช้แซงเลนด่วนใส่ตัวเดิมซ้ำๆ จนกว่าจะล้ม', tm:[['mrt', 'กำแพงอุโมงค์กันให้ และช่วยเติมเกจ'], ['mklong', 'ฮีลพร้อมเกราะ']]},
  outb:{t:'วิ่งข้ามทะเลทราย ตีไปฟื้นไป', b:0, o:['ult', 'br', 's2', 'ps', 's1'], set:[['d', 6]], g:['ดูดเลือดจากทุกครั้งที่ตี', 'สกิล 2 ทำให้เกราะบางทั้งแถว', 'อยู่ได้นานกว่าสายโจมตีตัวอื่น'], w:['โดนทีเดียวหนักๆ ก่อนได้ตี ก็ล้มได้', 'ท่าไม้ตายสุ่มเป้า'], cb:'เปิดด้วยถีบฝุ่นให้เกราะบาง แล้วปล่อยพายุฝุ่นแดงตาม', tm:[['hood', 'ลากหนักไม่หวั่น เลือดเพิ่มทั้งทีม'], ['dmu', 'ฮีลเสริมตอนดูดเลือดไม่ทัน']]},
  sky:{t:'รถติดข้างล่าง ข้างบนวิ่งฉิว', b:0, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['i', 4], ['h', 2]], g:['ทั้งทีมเร็วขึ้น 10%', 'สกิล 2 ทำให้ตัวเองแรงขึ้นต่อ', 'มีตั้งแต่วันแรก ปั้นได้เลย'], w:['ท่าไม้ตายไม่แรงเท่าตัว 5 ดาว', 'ตัวบาง'], cb:'สกิล 2 ก่อน แล้วค่อยท่าไม้ตาย จะได้โบนัสแรงขึ้นพอดี', tm:[['hood', 'ครอบครัวรถไฟไทย ตัวรับประจำบ้าน'], ['dmu', 'ครอบครัวรถไฟไทย ข้าวต้มพร้อมเสิร์ฟ']]},
  bkk:{t:'มนต์เมืองเก่า ทำให้ใครก็เดินช้าลง', b:1, o:['s2', 'br', 's1', 'ult', 'ps'], set:[['h', 6]], g:['ศัตรูทุกตัวช้าลงตั้งแต่เริ่ม', 'สกิล 2 ทั้งช้าทั้งเกราะบาง', 'เปิดทางให้เพื่อนตีแรง'], w:['ตีเองไม่แรงมาก', 'สกิล 2 โดนทีละตัว'], cb:'แปะยันต์ใส่บอสไว้ตลอด อย่าให้หลุด', tm:[['sf', 'รถรางสามเมือง มาเก็บตัวที่เกราะบาง'], ['lis', 'รถรางสามเมือง ฮีลและเพิ่มแรง']]},
  darj:{t:'ตัวเล็กขึ้นเขาเก่ง หมอกมาแล้วระวังร้อน', b:0, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['b', 6]], g:['เกจขึ้นไวกว่าคนอื่น 25%', 'จุดไฟทั้งแถวด้วยสกิล 2', 'ท่าไม้ตายทำให้ช้าทุกตัว'], w:['ดาเมจต่อครั้งเบา ต้องสะสม', 'เลือดน้อย'], cb:'ชาร้อนให้ติดไฟ แล้วม่านหมอกให้ช้า ไฟจะกินได้คุ้ม', tm:[['steam', 'แก๊งหม้อไอน้ำ ตีตัวที่ติดไฟแรงขึ้น'], ['mtn', 'ฮีลและเพิ่มแรงให้ทั้งทีม']]},
  toy:{t:'ม้าหมุนเติมเกจ สนุกกันทั้งขบวน', b:2, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['e', 6]], g:['เริ่มสู้ เกจทั้งทีม +15', 'เติมเกจเพื่อนทุกครั้งที่ใช้สกิล 2', 'มีลุ้นทำให้มึนทั้งแถว'], w:['เป็นตัวช่วย ตีเองไม่แรงมาก', 'ต้องมีเพื่อนที่ท่าไม้ตายแรงถึงจะคุ้ม'], cb:'กดสกิล 2 ทุกครั้งที่พร้อม แล้วดูเพื่อนปล่อยท่ารัวๆ', tm:[['shin', 'ท่าไม้ตายแรงสุด ยิ่งเติมเกจยิ่งคุ้ม'], ['dmu', 'ฮีลหาง่าย มีตั้งแต่วันแรก']]},
  dmu:{t:'ข้าวต้มรอบดึก กินแล้วมีแรงกลับบ้าน', b:0, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['f', 6]], g:['พลังฮีลแรงขึ้น 30%', 'สกิล 2 ฮีลทั้งทีมพร้อมล้างอาการ', 'มีตั้งแต่วันแรก ใช้ได้ยันบทท้ายๆ'], w:['ปลุกคนที่ล้มไม่ได้', 'ตีเบามาก'], cb:'เจอบอสพิษหรือบอสที่ทำให้ช้า เก็บสกิล 2 ไว้ล้างอาการ', tm:[['sky', 'ครอบครัวรถไฟไทย ตัวตี'], ['hood', 'ครอบครัวรถไฟไทย ตัวรับ']]},
  mklong:{t:'หุบร่มทัน เก็บแผงทัน หลบก็ทัน', b:2, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['a', 4], ['f', 2]], g:['หลบการโจมตีได้ 15%', 'สกิล 2 ให้ทั้งเลือดและเกราะ', 'ท่าไม้ตายล้างอาการให้ตัวที่เจ็บสุด'], w:['ฮีลทั้งทีมไม่หนัก', 'บางทีหลบไม่ติดก็เจ็บเหมือนกัน'], cb:'ใช้สกิล 2 ตั้งแต่ตาแรก เกราะช่วยได้เยอะกว่ารอฮีล', tm:[['nyc', 'ตัวตีเดี่ยวที่ต้องการคนดูแล'], ['mrt', 'กำแพงหน้า ช่วยเติมเกจ']]},
  mtn:{t:'พังตรงไหน เดี๋ยวซ่อมให้ แถมจูนให้แรงขึ้น', b:1, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['b', 6]], g:['ฟื้นเลือดตัวเองทุกตา อยู่ทน', 'สกิล 2 ฮีลแล้วทีมแรงขึ้น', 'สายเชียร์ทำให้ทีมตีแรงตลอด'], w:['ท่าไม้ตายฮีลเบากว่าสายรักษาตัวอื่น', 'ล้างอาการไม่ได้'], cb:'ขันน็อตให้แน่นก่อนเพื่อนปล่อยท่าไม้ตาย', tm:[['sib', 'ลากหนักไม่หวั่น เลือดเพิ่มทั้งทีม'], ['darj', 'ตัวตีทั้งแถว ได้แรงเพิ่มคุ้มสุด']]},
  hood:{t:'ลากมาทั้งขบวน ยังไม่บ่นสักคำ', b:0, o:['br', 's2', 'ps', 'ult', 's1'], set:[['g', 6]], g:['ป้องกันตัวเอง +25%', 'สกิล 2 ได้ตี ได้เกราะ และล่อศัตรู', 'มีตั้งแต่วันแรก ปั้นแล้วยืนยาว'], w:['ช่วยเพื่อนได้แค่ล่อเป้า', 'ช้า'], cb:'สลับสกิล 2 กับท่าไม้ตาย ศัตรูจะตีแต่เราตลอด', tm:[['sky', 'ครอบครัวรถไฟไทย ตัวตี'], ['dmu', 'ครอบครัวรถไฟไทย ฮีลให้ยืนนาน']]},
  sib:{t:'กอดหมีหนึ่งที อุ่นทั้งขบวน', b:2, o:['s2', 'br', 'ult', 'ps', 's1'], set:[['a', 6]], g:['เลือดตัวเอง +20%', 'ให้เกราะทั้งทีมได้ทั้งสองท่า', 'กอดหมีแล้วทีมฟื้นเลือดด้วย'], w:['ล่อศัตรูไม่ได้ ตัวบางยังโดนตี', 'ตีเบา'], cb:'กอดหมีทุกครั้งที่พร้อม ไม่ต้องรอใครเจ็บ', tm:[['outb', 'ลากหนักไม่หวั่น ตัวตีที่ดูดเลือดเอง'], ['mtn', 'ฮีลและเพิ่มแรง']]},
  mrt:{t:'ปิดประตูกั้นชานชาลาแล้ว ข้างหลังปลอดภัย', b:0, o:['br', 's2', 'ps', 'ult', 's1'], set:[['g', 6]], g:['ทั้งทีมป้องกัน +10%', 'สกิล 2 ล่อศัตรูและเติมเกจทีม', 'เหมาะกับทีมที่รอปล่อยท่า'], w:['แทบไม่มีดาเมจ', 'กันได้ แต่ฮีลไม่ได้'], cb:'ปิดประตูให้ทันก่อนบอสถึงคิว เกจทีมจะได้ขึ้นด้วย', tm:[['pink', 'สายกรุงเทพ ฮีลและปลุกเพื่อน'], ['sky', 'สายกรุงเทพ เร็วทั้งทีม']]},
  apt:{t:'กระเป๋าใบยักษ์ โหลดใส่หน้าศัตรู', b:1, o:['br', 's2', 'ult', 'ps', 's1'], set:[['d', 6]], g:['เริ่มสู้ทั้งทีมมีเกราะ 10%', 'สกิล 2 ทำให้ช้าและล่อศัตรู', 'สายบู๊แล้วตีเจ็บเกินคลาส'], w:['ป้องกันไม่หนาเท่าตัวรับแท้', 'เจอศัตรูเยอะจะรับไม่ไหวนาน'], cb:'โหลดกระเป๋าใส่ตัวที่เร็วที่สุดก่อน ให้เขาช้าลง', tm:[['sky', 'ครอบครัวรถไฟไทย ตัวตี'], ['dmu', 'ครอบครัวรถไฟไทย ตัวฮีล']]}};
/* รวมค่าเสริมของตัวละคร */
function modAdd(M, m){ for (const k in m) M[k] = (M[k] || 0) + m[k]; return M; }
function modOf(id){
  const o = R && R.own[id], M = {}; if (!o) return M;
  skOf(id).forEach((l, i) => { const k = NODE[i]; if (k === 'br' || !l) return; modAdd(M, NSTEP[k](l)); if (l >= 10) modAdd(M, NX10[k][1]); });
  if (o.br != null) { const b = BRN[HMAP[id].cls][o.br], l = skOf(id)[4]; modAdd(M, b.m(l)); if (l >= 10) modAdd(M, b.x.m); }
  (o.tr || []).forEach(k => { if (k) modAdd(M, TPC); });
  Object.entries(setCnt(id)).forEach(([k, n]) => TSET[k].b.forEach((b, i) => { if (n >= (i + 1) * 2) modAdd(M, b); }));
  const s = stkN(); STK.forEach(([n, m]) => { if (s >= n) modAdd(M, m); });
  return M;
}
const stkN = () => Object.keys((R && R.stk) || {}).length;
/* แผนอัปตามการ์ดแนะนำ */
function planOf(id, pts){ const s = [0, 0, 0, 0, 0]; GD[id].o.forEach(k => { const n = Math.min(10, pts); s[NODE.indexOf(k)] = n; pts -= n; }); return s; }
const wantTr = id => { const L = GD[id].set, o = []; L.forEach(([k, n]) => { for (let i = 0; i < n; i++) o.push(k); }); return o.map((k, i) => k + (i + 1)); };
/* ของรางวัลเพิ่ม: ตรา สติกเกอร์ หมึก */
function lootX(I, win){
  if (!win) return []; if (window.DWIN) DWIN(); const L = [], K = 'abcdefghij'[I.c % 10], n = I.tower ? (I.f % 5 ? 0 : 1) : I.h ? (I.boss ? 3 : 2) : I.boss ? 2 : Math.random() < .6 ? 1 : 0;
  for (let i = 0; i < n; i++) { const k = K + (1 + Math.random() * 6 | 0); trAdd(k); L.push(`ตรา${TSET[K].n} (${TSLOT[k[1] - 1]})`); }
  if (I.h) { R.ink++; L.push('หมึก +1'); }
  const B = I.foes.find(f => FOES[f].boss && !R.stk[f]), nw = [...new Set(I.foes)].filter(f => !R.stk[f]), f = B && Math.random() < .7 ? B : nw[Math.random() * nw.length | 0];
  if (f && (f === B || Math.random() < .45)) { R.stk[f] = 1; const c = stkN(), g = STK.find(x => x[0] === c); L.push(`สติกเกอร์ใหม่ ${FOES[f].n}`); if (g) L.push(`สะสมครบ ${c} แผ่น ทุกตัว${mTxt(g[1])}`); }
  return L;
}
/* ใส่ตรา: ช่องที่ i รับได้เฉพาะตราช่องเดียวกัน */
function trPut(id, i, k){ const o = R.own[id]; o.tr = o.tr || [null, null, null, null, null, null]; if (o.tr[i]) trAdd(o.tr[i]); if (k) { trAdd(k, -1); o.tr[i] = k; } else o.tr[i] = null; }
function trGuide(id){ let n = 0; wantTr(id).forEach((k, i) => { const o = R.own[id]; if ((o.tr || [])[i] !== k && R.tr[k]) { trPut(id, i, k); n++; } }); return n; }
/* เลือกชุดที่ให้โบนัสมากสุดจากของที่มี แล้วเติมช่องว่างด้วยอะไรก็ได้ */
function trBest(id){
  const o = R.own[id], cur = (o.tr || []).slice(), av = k => (R.tr[k] || 0) + (cur.includes(k) ? 1 : 0), old = JSON.stringify(cur), W = GD[id].set.map(x => x[0]), P = [null, null, null, null, null, null];
  const free = () => [0, 1, 2, 3, 4, 5].filter(i => !P[i]);
  for (let r = 0; r < 3; r++) { let b = null; for (const k in TSET) { if (P.some(x => x && x[0] === k)) continue; const s = free().filter(i => av(k + (i + 1))), n = s.length - s.length % 2, v = n * 10 + (W.includes(k) ? 5 : 0); if (n && (!b || v > b.v)) b = {k, s:s.slice(0, n), v}; } if (!b) break; b.s.forEach(i => { P[i] = b.k + (i + 1); }); }
  free().forEach(i => { for (const k of [...W, ...Object.keys(TSET)]) if (av(k + (i + 1))) { P[i] = k + (i + 1); break; } });
  P.forEach((k, i) => { if ((R.own[id].tr || [])[i] && R.own[id].tr[i] !== k) trPut(id, i, null); }); P.forEach((k, i) => { if (k && (R.own[id].tr || [])[i] !== k) trPut(id, i, k); });
  return JSON.stringify(R.own[id].tr) !== old;
}
/* ---------- หน้าจอ ---------- */
const gCol = h => { const c = h.c, L = [c.s, c.a, c.b, c.d].filter(x => /^#/.test(x || '')).map(x => { const [r, g, b] = [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b); return {x, s:mx ? (mx - mn) / mx : 0, l:.3 * r + .59 * g + .11 * b}; }); const G = L.filter(q => q.l < .56 && q.s > .35).sort((a, b) => b.s * (1 - Math.abs(b.l - .38)) - a.s * (1 - Math.abs(a.l - .38))); return (G[0] || {x:'#7A5CC8'}).x; };
const backTo = id => () => { rTeam(); rDetail(id); };
const rgxTabs = id => { const o = R.own[id], p = ptLeft(id), can = p > 0 && ptUsed(id) < 50, n = (o.tr || []).filter(Boolean).length; return `<div class="rx-tabs"><button type="button" data-x="g"><img src="${RI('sa')}" alt=""><b>การ์ดแนะนำ</b><small>เล่นยังไง ใส่อะไร</small></button><button type="button" data-x="p"><img src="${RI(HMAP[id].cls + (o.br == null ? 0 : o.br))}" alt="" ${o.br == null ? 'class="dm"' : ''}><b>สายและสกิล</b><small>${o.lv < BR_LV ? `เลือกสายได้ตอน Lv.${BR_LV}` : o.br == null ? 'ยังไม่ได้เลือกสาย' : BRN[HMAP[id].cls][o.br].n}</small>${can || (o.br == null && o.lv >= BR_LV) ? `<em>${can ? p : '!'}</em>` : ''}</button><button type="button" data-x="t"><img src="${RI('s' + (Object.keys(setCnt(id))[0] || GD[id].set[0][0]))}" alt="" ${n ? '' : 'class="dm"'}><b>ชุดตรา</b><small>ใส่แล้ว ${n} จาก 6</small></button></div>`; };
function rgxBind(p, id){ p.querySelectorAll('[data-x]').forEach(b => b.onclick = () => { rSfx('tap'); p.remove(); ({g:rGuide, p:rPath, t:rStamp})[b.dataset.x](id); }); }
/* สายและสกิล */
function rPath(id){
  const h = HMAP[id], o = R.own[id], body = rShell('สายและสกิล', backTo(id), 'rx'), S = skOf(id), L = ptLeft(id), B = BRN[h.cls], col = gCol(h), ok = o.lv >= BR_LV, plan = planOf(id, ptAll(id));
  const NM = {s1:['สกิล 1', S1[h.cls].n], s2:['สกิล 2', SK2[id].n], ult:['ท่าไม้ตาย', h.u.n], ps:['ร่างกาย', 'เลือด โจมตี ป้องกัน'], br:['สายอาชีพ', o.br == null ? 'เลือกสายก่อน' : B[o.br].n]};
  const eff = (k, l) => k === 'br' ? (o.br == null ? '' : B[o.br].d(B[o.br].m(l))) : l ? mTxt(NSTEP[k](l)) : {s1:'แต้มละ 4%', s2:'แต้มละ 4%', ult:'แต้มละ 3%', ps:'แต้มละ 1% ทั้งสามค่า'}[k], x10 = k => k === 'br' ? (o.br == null ? '' : B[o.br].x.d) : NX10[k][0];
  body.innerHTML = `<div style="--c:${col}"><section class="rx-hd">${pupH(h)}<div><b>${rEsc(h.n)}</b><span>Lv.${o.lv} แต้มทั้งหมด ${ptAll(id)}</span><strong>${L}<small>แต้มเหลือ</small></strong></div></section>
    <h3 class="rx-h">เลือกสายอาชีพ</h3>${ok ? '' : `<p class="rg-small">ถึง Lv.${BR_LV} แล้วค่อยเลือก ดูไว้ก่อนได้</p>`}<div class="rx-brs">${B.map((b, i) => `<button type="button" data-b="${i}" class="${o.br === i ? 'on' : ''}" style="--c:${b.c}" ${ok ? '' : 'disabled'}>${rPin(h.cls + i, 62)}<div><b>${b.n}${GD[id].b === i ? '<i>เหมาะกับน้อง</i>' : ''}</b><span>${b.t}</span><small>${b.d(b.m(o.br === i ? S[4] : 0))}</small></div></button>`).join('')}</div>
    <h3 class="rx-h">อัปสกิล</h3><div class="rx-nodes">${NODE.map((k, i) => { const l = S[i], lock = k === 'br' && o.br == null; return `<div class="${l >= 10 ? 'mx' : ''}"><header><i>${NM[k][0]}</i><b>${rEsc(NM[k][1])}</b><span>${l}/10</span></header><div class="rx-bar">${Array.from({length:10}, (_, q) => `<i class="${q < l ? 'y' : q < plan[i] ? 'p' : ''}"></i>`).join('')}</div><p>${eff(k, l)}</p>${x10(k) ? `<small>ครบ 10 แต้ม: ${x10(k)}</small>` : ''}<div class="rx-pm"><button type="button" data-d="${i}" aria-label="ลดแต้ม${NM[k][0]}" ${l ? '' : 'disabled'}>−</button><button type="button" data-u="${i}" aria-label="เพิ่มแต้ม${NM[k][0]}" ${L > 0 && l < 10 && !lock ? '' : 'disabled'}>+</button></div></div>`; }).join('')}</div>
    <p class="rg-small">ช่องสีจางคือจุดที่การ์ดแนะนำให้อัปถึง ย้ายแต้มและเปลี่ยนสายได้ตลอด ไม่เสียอะไรเลย</p></div>
    <div class="rx-foot"><button type="button" class="rg-btn" data-rs ${ptUsed(id) ? '' : 'disabled'}>ล้างแต้ม</button><button type="button" class="rg-btn main" data-au>จัดให้ตามการ์ด</button></div>`;
  const set = s => { o.sk = s; rSave(); const y = RR.scrollTop; rPath(id); RR.scrollTop = y; };
  body.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { const s = S.slice(); s[b.dataset.u]++; rSfx(s[b.dataset.u] === 10 ? 'win' : 'pop'); if (s[b.dataset.u] === 10) rToast('ครบ 10 แต้ม ปลดของแถมแล้ว'); set(s); });
  body.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const s = S.slice(); s[b.dataset.d]--; rSfx('tap'); set(s); });
  body.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { if (o.br === +b.dataset.b) return; o.br = +b.dataset.b; rSfx('ok'); rToast('เข้าสาย' + B[o.br].n + 'แล้ว'); set(S); });
  body.querySelector('[data-rs]').onclick = () => { rSfx('tap'); set([0, 0, 0, 0, 0]); };
  body.querySelector('[data-au]').onclick = () => { if (ok) o.br = GD[id].b; const s = planOf(id, ptAll(id)); if (o.br == null) { const r = s[4]; s[4] = 0; let q = r; for (const k of GD[id].o) { const i = NODE.indexOf(k); if (i === 4) continue; const a = Math.min(10 - s[i], q); s[i] += a; q -= a; } } rSfx('win'); rToast('จัดให้เรียบร้อย'); set(s); };
}
/* ชุดตรา */
const tSlot = (k, i, o) => `<${o ? 'span' : 'button type="button"'} class="rx-sl${k ? ' on' : ''}" ${o ? '' : `data-i="${i}"`} style="--c:${k ? TSET[k[0]].c : '#D9C3D0'}">${k ? rPin('s' + k[0], 58) : '<u>+</u>'}<small>${TSLOT[i]}</small></${o ? 'span' : 'button'}>`;
const setRows = (C, rec) => Object.entries(C).sort((a, b) => b[1] - a[1]).map(([k, n]) => `<div class="rx-set" style="--c:${TSET[k].c}">${rPin('s' + k, 46)}<div><b>${TSET[k].n} <i>${rec ? `ใส่ ${n} ชิ้น` : `${n}/6`}</i></b>${[0, 1, 2].map(i => `<span class="${n >= (i + 1) * 2 ? 'y' : ''}"><em>${(i + 1) * 2} ชิ้น</em>${setB(k, i)}</span>`).join('')}</div></div>`).join('');
function rStamp(id){
  const h = HMAP[id], o = R.own[id], T = o.tr || [], C = setCnt(id), body = rShell('ชุดตรา', backTo(id), 'rx'), col = gCol(h), want = wantTr(id), hv = want.filter((k, i) => T[i] === k || R.tr[k]).length;
  body.innerHTML = `<div style="--c:${col}"><section class="rx-ring">${[0, 1, 2, 3, 4, 5].map(i => tSlot(T[i], i)).join('')}<div class="rx-mid">${pupH(h)}<b>${rEsc(h.n)}</b></div></section>
    <div class="rx-act"><button type="button" class="rg-btn main" data-gd>ใส่ตามการ์ด</button><button type="button" class="rg-btn" data-bs>จัดชุดดีสุดที่มี</button><button type="button" class="rg-btn ghost" data-of ${T.some(Boolean) ? '' : 'disabled'}>ถอดหมด</button></div>
    <h3 class="rx-h">โบนัสตอนนี้</h3>${Object.keys(C).length ? setRows(C) : '<p class="rg-small">ยังไม่ได้ใส่ ตราทุกชิ้นให้เลือดและโจมตีชิ้นละ 2% ใส่ชุดเดียวกันครบ 2 4 6 ชิ้นได้โบนัสเพิ่ม</p>'}
    <h3 class="rx-h">ชุดที่การ์ดแนะนำ</h3>${setRows(Object.fromEntries(GD[id].set), 1)}<p class="rg-small">มีแล้ว ${hv} จาก 6 ชิ้น หาได้จากผจญภัยบทที่ ${GD[id].set.map(([k]) => 'abcdefghij'.indexOf(k) + 1).join(' กับบทที่ ')}</p></div>`;
  const re = () => { rSave(); const y = RR.scrollTop; rStamp(id); RR.scrollTop = y; };
  body.querySelector('[data-gd]').onclick = () => { const n = trGuide(id); rSfx(n ? 'win' : 'no'); rToast(n ? `ใส่ให้แล้ว ${n} ชิ้น` : hv ? 'ที่มีใส่ครบแล้ว ขาดชิ้นไหนทำเองด้วยหมึกได้' : `ยังไม่มีชุดนี้ ไปเก็บที่บทที่ ${'abcdefghij'.indexOf(GD[id].set[0][0]) + 1}`); re(); };
  body.querySelector('[data-bs]').onclick = () => { const y = trBest(id); rSfx(y ? 'win' : 'tap'); rToast(y ? 'จัดให้แล้ว' : 'ที่ใส่อยู่ดีสุดแล้ว'); re(); };
  body.querySelector('[data-of]').onclick = () => { T.forEach((k, i) => { if (k) trPut(id, i, null); }); rSfx('tap'); re(); };
  body.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { rSfx('tap'); trPick(+b.dataset.i, T[+b.dataset.i], k => { trPut(id, +b.dataset.i, k); re(); }); });
}
function trPick(i, cur, done){
  const p = rPop(`<div class="rg-ss"><h3>ตรา${TSLOT[i]}</h3><p>หมึก ${R.ink} ขวด ทำตราที่ยังไม่มีใช้ ${INK_COST} ขวด</p><div class="rx-pk">${Object.keys(TSET).map(k => { const n = R.tr[k + (i + 1)] || 0, on = cur === k + (i + 1); return `<div class="${n || on ? '' : 'no'}">${rPin('s' + k, 54)}<b>${TSET[k].n}</b><small>${TSET[k].w}</small>${on ? '<button type="button" class="rg-btn" disabled>ใส่อยู่</button>' : n ? `<button type="button" class="rg-btn main" data-k="${k}">ใส่ (มี ${n})</button>` : `<button type="button" class="rg-btn" data-mk="${k}" ${R.ink >= INK_COST ? '' : 'disabled'}>ทำเลย</button>`}</div>`; }).join('')}</div>${cur ? '<button type="button" class="rg-btn" data-un>ถอดออก</button>' : ''}<button type="button" class="rg-btn ghost" data-close>ปิด</button></div>`);
  p.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { rSfx('ok'); p.remove(); done(b.dataset.k + (i + 1)); });
  p.querySelectorAll('[data-mk]').forEach(b => b.onclick = () => { if (R.ink < INK_COST) return; R.ink -= INK_COST; trAdd(b.dataset.mk + (i + 1)); rSfx('win'); p.remove(); done(b.dataset.mk + (i + 1)); });
  const u = p.querySelector('[data-un]'); if (u) u.onclick = () => { rSfx('tap'); p.remove(); done(null); };
}
/* การ์ดแนะนำตัวละคร */
function rGuide(id, back){
  const h = HMAP[id], g = GD[id], own = !!R.own[id], body = rShell('การ์ดแนะนำ', back || (own ? backTo(id) : rTeam), 'rx gd'), col = gCol(h), b = BRN[h.cls][g.b], mx = [24, 32, 40][Math.min(2, h.r - 3)], s = planOf(id, 40), s1 = planOf(id, 24), NM = {s1:S1[h.cls].n, s2:SK2[id].n, ult:h.u.n, ps:'ร่างกาย', br:'สาย' + b.n}, T = [id, ...g.tm.map(x => x[0])], sy = synOf(T);
  const all = HEROES.map(x => x.id), ix = all.indexOf(id);
  body.innerHTML = `<article class="rx-g" style="--c:${col}">
    <header><div class="rx-gt"><small>${CLS[h.cls].t} สาย${b.n}</small><b>${rEsc(h.n)}</b><p>${g.t}</p><span>${eIc(HEL[id], 24)} ธาตุ${EL[HEL[id]].t}<i>${'★'.repeat(h.r)}</i></span></div><div class="rx-ga">${pupH(h)}</div>${rPin(h.cls + g.b, 74)}</header>
    <section><h3><i>1</i>อัปสกิลแบบนี้</h3><div class="rx-pl">${g.o.map((k, i) => { const q = NODE.indexOf(k); return s[q] ? `<div class="${i < 2 ? 'top' : ''}"><em>${i + 1}</em><b>${rEsc(NM[k])}</b><span>${s1[q] ? `Lv.30 ได้ ${s1[q]}` : 'ค่อยอัปหลัง Lv.30'}</span><strong>${s[q]}</strong></div>` : ''; }).join('')}</div><p class="rx-cb"><b>คอมโบ</b>${g.cb}</p><p class="rx-xt"><b>ของแถมสายนี้</b>${b.x.d} เมื่ออัปสายครบ 10</p></section>
    <div class="rx-gw"><section class="y"><h4>จุดเด่น</h4><ul>${g.g.map(x => `<li>${x}</li>`).join('')}</ul></section><section class="n"><h4>จุดอ่อน</h4><ul>${g.w.map(x => `<li>${x}</li>`).join('')}</ul></section></div>
    <section><h3><i>2</i>ชุดตราที่เข้ากับน้อง</h3><div class="rx-6">${wantTr(id).map((k, i) => tSlot(k, i, 1)).join('')}</div>${setRows(Object.fromEntries(g.set), 1)}<p class="rx-xt"><b>หาที่ไหน</b>${g.set.map(([k]) => `บทที่ ${'abcdefghij'.indexOf(k) + 1} ${CHAPTERS['abcdefghij'.indexOf(k)].t}`).join(' และ ')}</p></section>
    <section><h3><i>3</i>ของสวมใส่</h3><div class="rx-eq">${(h.cls === 'tank' ? ['p', 'w', 'b'] : h.cls === 'heal' ? ['w', 'p', 'b'] : ['b', 'w', 'p']).map((k, i) => `<div>${gIc(k + 5)}<b>${GEAR[k].n}</b><small>${['อัปก่อนเลย', 'ชิ้นที่สอง', 'ทำทีหลังได้'][i]}</small></div>`).join('')}</div></section>
    <section><h3><i>4</i>ทีมแนะนำ</h3><div class="rx-tm">${T.map((t, i) => `<button type="button" data-t="${t}" class="${R.own[t] ? '' : 'no'}">${rBust(HMAP[t])}<b>${rEsc(HMAP[t].n)}</b><i class="c-${HMAP[t].cls}">${CLS[HMAP[t].cls].t}</i><small>${i ? g.tm[i - 1][1] : 'ตัวหลักของทีม'}</small>${R.own[t] ? '' : '<u>ยังไม่มี</u>'}</button>`).join('')}</div>${sy.map(x => `<p class="rx-sy"><b>${x.n}</b>${mTxt(x.m)}</p>`).join('')}</section>
    <footer>ทีมสายสีชมพู ศึกรถไฟน้อย</footer></article>
    <div class="rx-nav"><button type="button" class="rg-btn" data-go="${all[(ix + all.length - 1) % all.length]}">ตัวก่อนหน้า</button>${own ? '<button type="button" class="rg-btn main" data-use>ใช้ตามการ์ดนี้</button>' : ''}<button type="button" class="rg-btn" data-go="${all[(ix + 1) % all.length]}">ตัวถัดไป</button></div>`;
  RR.scrollTop = 0;
  body.querySelectorAll('.rx-nav [data-go]').forEach(q => q.onclick = () => { rSfx('tap'); rGuide(q.dataset.go, back || rTeam); });
  body.querySelectorAll('[data-t]').forEach(q => q.onclick = () => { if (q.dataset.t !== id) { rSfx('tap'); rGuide(q.dataset.t, back || rTeam); } });
  const u = body.querySelector('[data-use]'); if (u) u.onclick = () => {
    const o = R.own[id], L = []; if (o.lv >= BR_LV) { o.br = g.b; o.sk = planOf(id, ptAll(id)); L.push('เข้าสาย' + b.n + ' และอัปสกิลให้แล้ว'); } else L.push(`เลือกสายได้ตอน Lv.${BR_LV}`);
    const n = trGuide(id); if (n) L.push(`ใส่ตราให้ ${n} ชิ้น`); const e = gearBest(id); if (e) L.push(`เปลี่ยนของสวมใส่ ${e} ช่อง`);
    const tm = T.every(t => R.own[t]); rSave(); rSfx('win'); const p = rPop(`<div class="rg-ss"><h3>จัดให้แล้ว</h3>${L.map(x => `<p>${x}</p>`).join('')}${tm ? '<button type="button" class="rg-btn main" data-tm>ใช้ทีมนี้ออกรบเลย</button>' : `<p class="rg-small">ทีมแนะนำยังขาด ${T.filter(t => !R.own[t]).map(t => HMAP[t].n).join(' และ ')}</p>`}<button type="button" class="rg-btn ghost" data-close>ปิด</button></div>`);
    const q = p.querySelector('[data-tm]'); if (q) q.onclick = () => { R.team = [...T].sort((a, c) => ['tank', 'atk', 'mag', 'heal'].indexOf(HMAP[a].cls) - ['tank', 'atk', 'mag', 'heal'].indexOf(HMAP[c].cls)); rSave(); rSfx('ok'); p.remove(); rToast('ทีมพร้อมลุย'); }; };
}
/* สมุดสะสม */
let bookT = 's';
function rBook(){
  const body = rShell('สมุดสะสม', rHome, 'rx'), n = stkN(), F = Object.keys(FOES), next = STK.find(x => n < x[0]), T = Object.keys(TSET), sum = Object.values(R.tr).reduce((a, b) => a + b, 0);
  body.innerHTML = `<div class="rg-filt">${[['s', 'สติกเกอร์'], ['t', 'ตรา'], ['c', 'การ์ดแนะนำ']].map(([k, t]) => `<button type="button" data-tb="${k}" class="${bookT === k ? 'on' : ''}">${t}</button>`).join('')}</div>` + (bookT === 's' ? `<section class="rg-box"><h3>สติกเกอร์ตัวป่วน ${n}/${F.length}</h3><p class="rg-small">ชนะแล้วมีโอกาสได้สติกเกอร์ของตัวที่เพิ่งสู้ ${next ? `อีก ${next[0] - n} แผ่น ทุกตัวละครได้${mTxt(next[1])}` : 'ครบทั้งเล่มแล้ว เก่งมาก'}</p><div class="rx-mile">${STK.map(([c, m]) => `<span class="${n >= c ? 'y' : ''}"><b>${c}</b>${mTxt(m)}</span>`).join('')}</div><div class="rx-stk">${F.map((f, i) => `<div class="${R.stk[f] ? 'y' : ''}${FOES[f].boss ? ' bs' : ''}" style="--r:${(i * 37 % 7) - 3}deg">${rFoeBust(f)}<small>${R.stk[f] ? FOES[f].n : '???'}</small></div>`).join('')}</div></section>`
    : bookT === 't' ? `<section class="rg-box"><h3>ตราในสมุด ${sum} ชิ้น หมึก ${R.ink} ขวด</h3><p class="rg-small">บทละชุด บอสได้ 2 ชิ้น โหมดชั่วโมงเร่งด่วนได้ 2 ถึง 3 ชิ้น ตราซ้ำเปลี่ยนเป็นหมึกได้ชิ้นละ 1 ขวด</p><button type="button" class="rg-btn${sum ? ' main' : ''}" data-ex>เปลี่ยนตราที่ซ้ำเป็นหมึก</button></section>${T.map((k, i) => `<div class="rx-set" style="--c:${TSET[k].c}">${rPin('s' + k, 54)}<div><b>${TSET[k].n} <i>บทที่ ${i + 1}</i></b><small>เหมาะกับ${TSET[k].w}</small>${[0, 1, 2].map(q => `<span class="y"><em>${(q + 1) * 2} ชิ้น</em>${setB(k, q)}</span>`).join('')}<div class="rx-own">${TSLOT.map((t, q) => `<u class="${R.tr[k + (q + 1)] ? 'y' : ''}">${t}${R.tr[k + (q + 1)] ? ' ' + R.tr[k + (q + 1)] : ''}</u>`).join('')}</div></div></div>`).join('')}`
    : `<section class="rg-box"><h3>การ์ดแนะนำครบ ${HEROES.length} ตัว</h3><p class="rg-small">แต่ละใบบอกว่าอัปอะไรก่อน ใส่ตราชุดไหน และเข้าทีมกับใคร ตัวที่ยังไม่มีก็ดูได้</p></section><div class="rx-cl">${HEROES.map(h => `<button type="button" data-g="${h.id}" style="--c:${gCol(h)}" class="${R.own[h.id] ? '' : 'no'}">${rBust(h)}<div><b>${rEsc(h.n)}</b><small>${GD[h.id].t}</small></div>${rPin(h.cls + GD[h.id].b, 40)}</button>`).join('')}</div>`);
  body.querySelectorAll('[data-tb]').forEach(b => b.onclick = () => { bookT = b.dataset.tb; rSfx('tap'); rBook(); });
  body.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { rSfx('tap'); rGuide(b.dataset.g, rBook); });
  const x = body.querySelector('[data-ex]'); if (x) x.onclick = () => { let c = 0; Object.keys(R.tr).forEach(k => { const v = R.tr[k]; if (v > 1) { c += v - 1; R.tr[k] = 1; } }); if (!c) { rToast('ยังไม่มีตราซ้ำ เก็บไว้ชิ้นละหนึ่งเสมอ'); rSfx('no'); return; } R.ink += c; rSave(); rSfx('win'); rToast(`ได้หมึก ${c} ขวด`); rBook(); };
}
/* ทีมเข้าขา แสดงในหน้าทีม */
const synHtml = () => { const T = R.team.filter(id => R.own[id]), S = synOf(T); return `<div class="rx-syn">${S.map(s => `<span><b>${s.n}</b>${mTxt(s.m)}</span>`).join('') || '<span class="n">ทีมนี้ยังไม่มีโบนัสเข้าขา</span>'}<button type="button" data-sy>ดูทั้งหมด</button></div>`; };
function rSyn(){ const T = R.team.filter(id => R.own[id]), on = synOf(T); rPop(`<div class="rg-ss"><h3>ทีมเข้าขา</h3><p>จัดทีมตรงเงื่อนไข ทั้งทีมได้โบนัส ได้พร้อมกันหลายข้อ</p>${SYN.map(s => `<p class="rx-sy${on.includes(s) ? ' y' : ''}"><b>${s.n}</b><span>${s.d}</span><em>${mTxt(s.m)}</em></p>`).join('')}<button type="button" class="rg-btn ghost" data-close>ปิด</button></div>`); }
/* ของขวัญเปิดระบบ: ตราครบชุดให้ตัวแรกในทีม */
function gift5(){ if (R.x5) return; R.x5 = 1; const id = R.team.find(i => R.own[i]) || Object.keys(R.own)[0]; wantTr(id).forEach(k => trAdd(k)); R.ink += 8; rSave();
  const p = rPop(`<div class="rg-ss"><h3>ระบบใหม่มาแล้ว</h3><div class="rx-6">${wantTr(id).map((k, i) => tSlot(k, i, 1)).join('')}</div><p>ตอนนี้น้องรถไฟทุกตัวมีสายอาชีพให้เลือก มีแต้มสกิลให้อัป และใส่ชุดตราได้ เลเวลที่เก็บไว้แล้วได้แต้มย้อนหลังครบทุกแต้ม</p><p>รับชุดตราครบ 6 ชิ้นสำหรับ<b>${rEsc(HMAP[id].n)}</b> และหมึก 8 ขวด</p><button type="button" class="rg-btn main" data-gg>เปิดการ์ดแนะนำ</button><button type="button" class="rg-btn ghost" data-close>ดูทีหลัง</button></div>`);
  p.querySelector('[data-gg]').onclick = () => { rSfx('ok'); p.remove(); RR.querySelectorAll('.rg-pop').forEach(x => x.remove()); rGuide(id); }; }
/*<RGX*/
/* ---------- ระบบต่อสู้ 3 ต่อ 3 เดินตามความเร็ว ---------- */
function stageInfo(c, s, h){
  const C = CHAPTERS[c], L = C.lv + s + (h ? HARD(c) : 0), boss = s === STAGES_PER - 1;
  let seed = (c + 1) * 97 + s * 13; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  const foes = boss ? [C.pool[Math.floor(rnd() * C.pool.length)], C.boss, C.pool[Math.floor(rnd() * C.pool.length)]] : [0, 1, 2].map(() => C.pool[Math.floor(rnd() * C.pool.length)]);
  return {c, s, h:h ? 1 : 0, L, boss, foes, name:`${h ? 'เร่งด่วน ' : ''}${c + 1}-${s + 1}`};
}
/* โหมดชั่วโมงเร่งด่วน: ศัตรูเลเวลบวกเพิ่มเท่านี้ */
const HARD = c => 36 + c * 4;
function mkHero(id, i){
  const o = R.own[id], h = HMAP[id], s = stat(id, o.lv, o.cn, o.pr);
  const P = PASSIVE[id] || {}, u = {side:0, i, id, h, P, m:modOf(id), el:HEL[id], ulv:ulOf(id), name:h.n, cls:h.cls, mhp:s.hp, hp:s.hp, at:s.at, df:s.df, sp:s.sp, g:0, sh:0, st:{}, cd:0, lv:o.lv};
  if (P.t === 'selfAtk') u.at = Math.round(u.at * (1 + P.v)); if (P.t === 'selfDef') u.df = Math.round(u.df * (1 + P.v)); if (P.t === 'selfHp') { u.mhp = Math.round(u.mhp * (1 + P.v)); u.hp = u.mhp; }
  return u;
}
function mkFoe(k, i, L){
  const F = FOES[k], B = BASE[F.cls], m = (1 + .095 * (L - 1)) * (.8 + Math.min(.48, (L - 1) * .06));
  const u = {side:1, i, foe:k, F, P:{}, m:{}, el:F.el, name:F.n, cls:F.cls, boss:!!F.boss, mhp:Math.round(B.hp * m * F.hp), at:Math.round(B.at * m * F.at), df:Math.round(B.df * m * F.df), sp:F.sp, g:0, sh:0, st:{}, cd:0, lv:L};
  u.hp = u.mhp; return u;
}
function newBattle(info){
  const H = R.team.filter(id => R.own[id]).map((id, i) => mkHero(id, i)), F = info.foes.map((k, i) => mkFoe(k, i, info.L));
  synOf(H.map(u => u.id)).forEach(s => H.forEach(u => { modAdd(u.m, s.m); if (s.m.hp) u.hp = u.mhp = Math.round(u.mhp * (1 + s.m.hp)); if (s.m.at) u.at = Math.round(u.at * (1 + s.m.at)); if (s.m.df) u.df = Math.round(u.df * (1 + s.m.df)); if (s.m.sp) u.sp += s.m.sp; }));
  const TM = k => H.reduce((a, u) => a + (u.m[k] || 0), 0), tdr = TM('tdr'), tat = TM('tat'), tss = TM('tss'); H.forEach(u => { u.dr = Math.min(.5, tdr + (u.m.dr || 0)); u.at = Math.round(u.at * (1 + tat)); });
  const aura = t => H.filter(u => u.P.t === t).reduce((s, u) => s + u.P.v, 0);
  H.forEach(u => { u.sp = Math.round(u.sp * (1 + aura('teamSpd'))); u.at = Math.round(u.at * (1 + aura('teamAtk'))); u.df = Math.round(u.df * (1 + aura('teamDef'))); u.g = Math.min(99, aura('gaugeStart') + (u.m.gs || 0)); const sh = aura('startShield') + tss + (u.m.ss || 0); if (sh) u.sh = Math.round(u.mhp * sh); });
  const es = aura('enemySlow'); F.forEach(u => { u.sp = Math.round(u.sp * (1 - es)); });
  const U = H.concat(F); U.forEach(u => u.av = 1000 / u.sp);
  return {info, U, t:0, q:[], over:0, ults:0, turn:0, pend:null, tgt:null};
}
/* กันการสู้ยืดเยื้อ: ครบ 70 จังหวะแล้วทุกฝ่ายเริ่มล้า ตีแรงขึ้น ฮีลและเกราะเบาลง */
let bTurn = 0, KD = '', KA = null, KO = 0; /* ท่าที่กำลังใช้ ใครใช้ และตีหลายตัวไหม */
const heat = () => 1 + Math.max(0, bTurn - 70) / 32, tired = () => 1 / heat();
const alive = (B, side) => B.U.filter(u => u.side === side && u.hp > 0);
function pickTarget(B, a, kind){
  const E = alive(B, 1 - a.side); if (!E.length) return null;
  const tz = E.find(u => u.st.taunt > 0); if (tz && kind !== 'any') return tz;
  if (a.side === 0 && B.tgt && B.tgt.hp > 0) return B.tgt;
  if (a.side === 0 && B.lock && B.lock.hp > 0) return B.lock;
  if (a.cls === 'atk' || kind === 'low') return E.reduce((m, u) => u.hp < m.hp ? u : m);
  return E[Math.floor(Math.random() * E.length)];
}
function hit(B, a, d, mult, ev, tag){
  if (!d || d.hp <= 0) return 0;
  if (d.P.t === 'dodge' && tag !== 'burn' && Math.random() < d.P.v) { ev.push({k:'st', d, s:'หลบได้!'}); return 0; }
  const em = tag === 'thorn' ? 1 : elMul(a.el, d.el);
  const m = a.m, sk = a === KA && tag !== 'thorn' && tag !== 'burn'; let k = 1;
  if (sk) { k += (m[KD] || 0) + (KO || tag === 'splash' ? m.aoe || 0 : 0) + (m.low && d.hp < d.mhp / 2 ? m.low : 0) + (m.aff && (d.st.burn || d.st.slow > 0 || d.st.brk > 0 || d.st.stun > 0) ? m.aff : 0); }
  k *= 1 - (d.dr || 0); if (d.m.tdn && d.st.taunt > 0) k *= 1 - d.m.tdn;
  let n = a.at * k * (a.st.up > 0 ? 1.3 : 1) * em * heat() * mult * 100 / (100 + d.df * (d.st.brk > 0 ? .55 : 1) * (1 - (m.pen || 0))) * (.92 + Math.random() * .16);
  const crit = Math.random() < (a.cls === 'atk' ? .22 : .1) + (a.P.t === 'crit' ? a.P.v : 0) + (m.cr || 0); if (crit) { n *= 1.6 + (m.cd || 0); if (sk && m.cg) a.g = Math.min(100, a.g + m.cg); } n = Math.max(1, Math.round(n));
  let s = 0; if (d.sh > 0) { s = Math.min(d.sh, n); d.sh -= s; }
  d.hp = Math.max(0, d.hp - (n - s)); d.g = Math.min(100, d.g + 10 * ((d.P.t === 'gaugeRate' ? 1 + d.P.v : 1) + (d.m.gr || 0)));
  ev.push({k:'hit', a, d, n, crit, tag, em}); if (d.boss && !d.rage && d.hp > 0 && d.hp < d.mhp / 2) { d.rage = 1; d.at = Math.round(d.at * 1.18); d.sp = Math.round(d.sp * 1.1); d.g = Math.min(100, d.g + 35); ev.push({k:'rage', d}); } if (d.hp <= 0) { d.st = {}; d.sh = 0; ev.push({k:'dead', d}); if (a.P.t === 'killGauge') a.g = Math.min(100, a.g + a.P.v); if (m.kg && sk) a.g = Math.min(100, a.g + m.kg); if (m.again && sk && alive(B, 1).length) { a.av = B.t + .001; ev.push({k:'st', d:a, s:'ไปต่อเลย!'}); } }
  const ls = (a.P.t === 'lifesteal' ? a.P.v : 0) + (m.ls || 0), th = (d.P.t === 'thorns' ? d.P.v : 0) + (d.m.th || 0);
  if (ls && a !== d && a.hp > 0) heal(a, n * ls, ev);
  if (th && a !== d && d.hp > 0 && a.hp > 0 && tag !== 'thorn') { const t = Math.max(1, Math.round(n * th)); a.hp = Math.max(0, a.hp - t); ev.push({k:'hit', a:d, d:a, n:t, tag:'thorn'}); if (a.hp <= 0) { a.st = {}; a.sh = 0; ev.push({k:'dead', d:a}); } }
  return n;
}
const heal = (u, n, ev, by) => { if (u.hp <= 0) return; if (by) { if (by.P.t === 'healPow') n *= 1 + by.P.v; n *= 1 + (by.m.heal || 0) + (by === KA ? by.m[KD] || 0 : 0) + (by.m.hlow && u.hp < u.mhp * .3 ? by.m.hlow : 0); if (by.m.clr) ['burn', 'slow', 'brk'].forEach(k => delete u.st[k]); } n = Math.round(n * (u.side ? .4 : 1) * tired()); const g = Math.min(n, u.mhp - u.hp), x = n - g; u.hp += g; if (g || !by) ev.push({k:'heal', d:u, n:g}); if (by && by.m.over && x > 0) { const s = Math.round(Math.min(u.mhp * .5, u.sh + x * by.m.over)), q = s - u.sh; if (q > 0) { u.sh = s; ev.push({k:'shield', d:u, n:q}); } } };
const shield = (u, n, ev) => { if (u.hp <= 0) return; n *= (u.side && !u.boss ? .35 : 1) * tired(); if (KA && !KA.side) n *= 1 + (KA.m[KD] || 0) + (KA.m.shp || 0); u.sh = Math.round(Math.min(u.mhp * .5, u.sh + n)); ev.push({k:'shield', d:u, n:Math.round(n)}); };
function doUlt(B, a, ev){
  const u = a.side === 0 ? a.h.u : {n:a.F.u || 'อาละวาด', t:'b_' + a.foe, v:1.4};
  a.g = 0; ev.push({k:'ult', a, n:u.n}); if (a.side === 0) { B.ults++; }
  const E = alive(B, 1 - a.side), A = alive(B, a.side), um = 1 + ((a.ulv || 1) - 1) * .06, v = ['multi', 'taunt'].includes(u.t) ? u.v : u.v * um;
  switch (u.t) {
    case 'b_rust': E.forEach(d => { hit(B, a, d, .75, ev); if (d.hp > 0) { d.st.brk = 3; ev.push({k:'st', d, s:'เกราะบาง'}); } }); break;
    case 'b_storm': E.forEach(d => { hit(B, a, d, .75, ev); if (d.hp > 0) { d.st.slow = 2; ev.push({k:'st', d, s:'ช้าลง'}); } }); break;
    case 'b_dark': E.forEach(d => { hit(B, a, d, .8, ev); if (d.hp > 0) { d.g = Math.max(0, d.g - 35); ev.push({k:'st', d, s:'เกจลด'}); } }); break;
    case 'b_croc': { const d = pickTarget(B, a); hit(B, a, d, 1.7, ev, 'big'); heal(a, a.mhp * .07, ev); break; }
    case 'b_speaker': E.forEach(d => { hit(B, a, d, .7, ev); if (d.hp > 0 && Math.random() < .3) { d.st.stun = 1; ev.push({k:'st', d, s:'มึน'}); } }); break;
    case 'b_flower': E.forEach(d => { hit(B, a, d, .5, ev); if (d.hp > 0) { d.st.burn = {t:3, d:Math.round(d.mhp * .06), p:1}; ev.push({k:'st', d, s:'ติดพิษ'}); } }); break;
    case 'b_robot': shield(a, a.mhp * .1, ev); for (let k = 0; k < 4; k++) { const t = alive(B, 0); if (t.length) hit(B, a, t[Math.floor(Math.random() * t.length)], .6, ev); } break;
    case 'b_yeti': { E.forEach(d => { hit(B, a, d, .65, ev); if (d.hp > 0) d.st.slow = 2; }); const t = alive(B, 0); if (t.length) { const d = t[Math.floor(Math.random() * t.length)]; d.st.stun = 1; ev.push({k:'st', d, s:'แช่แข็ง'}); } break; }
    case 'b_windup': { const D = B.U.filter(x => x.side === 1 && x.hp <= 0 && !x.up1); if (D.length) D.forEach(x => { x.up1 = 1; x.hp = Math.round(x.mhp * .5); x.st = {}; x.av = Math.max(x.av, B.t + 1000 / x.sp); ev.push({k:'revive', d:x}); }); else E.forEach(d => hit(B, a, d, .8, ev)); break; }
    case 'b_delay': E.forEach(d => { hit(B, a, d, .75, ev); if (d.hp > 0) { d.av += 500 / d.sp; ev.push({k:'st', d, s:'ดีเลย์'}); } }); heal(a, a.mhp * .04, ev); break;
    case 'nuke': hit(B, a, pickTarget(B, a, 'low'), v, ev, 'big'); break;
    case 'multi': for (let k = 0; k < v; k++) { const t = alive(B, 1 - a.side); if (!t.length) break; hit(B, a, t[Math.floor(Math.random() * t.length)], .75 * um, ev); } break;
    case 'aoe': E.forEach(d => hit(B, a, d, v * .55, ev)); break;
    case 'aoeStun': E.forEach(d => { hit(B, a, d, v * .55, ev); if (d.hp > 0 && Math.random() < (d.boss ? .25 : .45)) { d.st.stun = 1; ev.push({k:'st', d, s:'มึน'}); } }); break;
    case 'aoeSlow': E.forEach(d => { hit(B, a, d, v * .55, ev); if (d.hp > 0) { d.st.slow = 2; ev.push({k:'st', d, s:'ช้าลง'}); } }); break;
    case 'burnAll': E.forEach(d => { hit(B, a, d, v * .45, ev); if (d.hp > 0) { d.st.burn = {t:3, d:Math.round(a.at * .35)}; ev.push({k:'st', d, s:'ร้อน!'}); } }); break;
    case 'stun': { const d = pickTarget(B, a); hit(B, a, d, v * .8, ev, 'big'); if (d && d.hp > 0 && Math.random() < (d.boss ? .5 : 1)) { d.st.stun = 1; ev.push({k:'st', d, s:'มึน'}); } break; }
    case 'taunt': a.st.taunt = v; shield(a, a.mhp * .25, ev); ev.push({k:'st', d:a, s:'มาตีนี่!'}); break;
    case 'shieldAll': A.forEach(x => shield(x, a.mhp * v, ev)); break;
    case 'healAll': A.forEach(x => heal(x, x.mhp * v, ev, a)); break;
    case 'healLow': { const x = A.reduce((m, y) => y.hp / y.mhp < m.hp / m.mhp ? y : m); heal(x, x.mhp * v, ev, a); delete x.st.burn; delete x.st.slow; delete x.st.stun; delete x.st.brk; break; }
    case 'revive': B.U.filter(x => x.side === a.side && x.hp <= 0).forEach(x => { x.hp = Math.round(x.mhp * v); x.st = {}; x.av = Math.max(x.av, B.t + 1000 / x.sp); ev.push({k:'revive', d:x}); }); A.forEach(x => heal(x, x.mhp * .25, ev, a)); break;
  }
}
function lowest(B, side){ const A = alive(B, side); return A.length ? A.reduce((m, y) => y.hp / y.mhp < m.hp / m.mhp ? y : m) : null; }
function gainG(a, n){ a.g = Math.min(100, a.g + n * ((a.P.t === 'gaugeRate' ? 1 + a.P.v : 1) + (a.m.gr || 0))); }
function doNormal(B, a, ev){
  const d = pickTarget(B, a); if (!d) return; ev.push({k:'sk', a, n:a.side ? '' : S1[a.cls].n});
  if (a.cls === 'atk') hit(B, a, d, 1, ev);
  else if (a.cls === 'mag') { hit(B, a, d, .8, ev); alive(B, 1 - a.side).filter(x => x !== d).forEach(x => hit(B, a, x, .3, ev, 'splash')); }
  else if (a.cls === 'heal') { hit(B, a, d, .6, ev); const x = lowest(B, a.side); if (x && x.hp < x.mhp) heal(x, a.at * 1.25, ev, a); }
  else { hit(B, a, d, .75, ev); shield(a, a.at * .8, ev); }
  if (a.P.t === 'healOnBasic') { const x = lowest(B, a.side); if (x && x.hp < x.mhp) heal(x, x.mhp * a.P.v, ev, a); }
  if (a.P.t === 'burnChance' && d.hp > 0 && Math.random() < a.P.v) { d.st.burn = {t:2, d:Math.round(a.at * .3)}; ev.push({k:'st', d, s:'ติดไฟ!'}); }
  if (!a.side && d.hp > 0) { const m = a.m, z = d.boss ? .5 : 1; if (m.bc && Math.random() < m.bc) { d.st.burn = {t:2, d:Math.round(a.at * .3)}; ev.push({k:'st', d, s:'ติดไฟ!'}); } if (m.sc && Math.random() < m.sc) { d.st.slow = 2; ev.push({k:'st', d, s:'ช้าลง'}); } if (m.tc && Math.random() < m.tc * z) { d.st.stun = 1; ev.push({k:'st', d, s:'มึน'}); } }
  gainG(a, 28 + (a.m.g1 || 0));
}
function doS2(B, a, ev){
  const K = SK2[a.id], E = () => alive(B, 1 - a.side), A = () => alive(B, a.side), aff = d => { if (!d || d.hp <= 0) return; if (K.burn) { d.st.burn = {t:2, d:Math.round(a.at * (K.all ? .22 : .35))}; ev.push({k:'st', d, s:'ติดไฟ!'}); } if (K.slow) { d.st.slow = 2; ev.push({k:'st', d, s:'ช้าลง'}); } if (K.brk) { d.st.brk = 2; ev.push({k:'st', d, s:'เกราะบาง'}); } if (K.stun && Math.random() < K.stun * (d.boss ? .5 : 1)) { d.st.stun = 1; ev.push({k:'st', d, s:'มึน'}); } };
  ev.push({k:'sk', a, n:K.n, s2:1}); a.cd = Math.max(1, 3 - (a.P.t === 'cdr' ? a.P.v : 0) - (a.m.cdr || 0)) + 1;
  if (K.hit) { const d = pickTarget(B, a); for (let i = 0; i < K.hit[0]; i++) if (d && d.hp > 0) hit(B, a, d, K.hit[1], ev, 's2'); aff(d); }
  if (K.all) E().forEach(d => { hit(B, a, d, K.all, ev, 's2'); aff(d); });
  if (K.heal) A().forEach(x => heal(x, x.mhp * K.heal, ev, a)); if (K.low) { const x = lowest(B, a.side); if (x) heal(x, x.mhp * K.low, ev, a); }
  if (K.cl) A().forEach(x => { delete x.st.burn; delete x.st.slow; delete x.st.brk; });
  if (K.sh) shield(a, a.mhp * K.sh, ev); if (K.shA) A().forEach(x => shield(x, a.mhp * K.shA, ev)); if (K.tau) { a.st.taunt = K.tau; ev.push({k:'st', d:a, s:'มาตีนี่!'}); }
  if (K.g) A().forEach(x => { if (x !== a) gainG(x, K.g); }); if (K.up) { A().forEach(x => { x.st.up = Math.max(x.st.up || 0, K.up); }); ev.push({k:'st', d:a, s:'ทีมแรงขึ้น'}); } if (K.me) { a.st.up = 3; ev.push({k:'st', d:a, s:'แรงขึ้น'}); }
  if (a.m.gA) A().forEach(x => { if (x !== a) gainG(x, a.m.gA); });
  gainG(a, 22);
}
/* บอทเลือกสกิลให้ (โหมดอัตโนมัติ) */
function aiPick(B, a){
  if (a.g >= 100) return 'ult';
  if (a.cd <= 0) { const K = SK2[a.id]; if (K.hit || K.all) return 's2'; if (K.heal || K.low) { const x = lowest(B, a.side); if (x && x.hp / x.mhp < .78) return 's2'; } else if (alive(B, a.side).some(x => x.hp / x.mhp < .75)) return 's2'; }
  return 's1';
}
function runAction(B, a, ch, ev){
  KA = a; KD = ch; KO = ch === 'ult' ? /^(aoe|burnAll)/.test(a.h.u.t) : ch === 's2' ? !!SK2[a.id].all : a.cls === 'mag'; const b0 = a.m.bd ? new Map(alive(B, 1).map(d => [d, d.st.burn])) : null;
  if (ch === 'ult') doUlt(B, a, ev); else if (ch === 's2') doS2(B, a, ev); else doNormal(B, a, ev);
  if (b0) b0.forEach((o, d) => { if (d.st.burn && d.st.burn !== o) d.st.burn.d = Math.round(d.st.burn.d * (1 + a.m.bd)); });
  if (ch === 'ult') { if (a.m.ua) { KO = 1; alive(B, 1).forEach(d => hit(B, a, d, a.m.ua, ev)); } if (a.m.gb && a.hp > 0) a.g = Math.min(100, a.g + a.m.gb); if (a.m.uu) { alive(B, 0).forEach(x => { x.st.up = Math.max(x.st.up || 0, x === a ? 3 : 2); }); ev.push({k:'st', d:a, s:'ทีมแรงขึ้น'}); } }
  KA = null; KD = ''; KO = 0;
  ['taunt', 'slow', 'up', 'brk'].forEach(k => { if (a.st[k] > 0 && --a.st[k] <= 0) delete a.st[k]; });
  B.tgt = null;
}
/* หนึ่งจังหวะ: เลือกตัวที่ถึงคิว ถ้าเป็นทีมเราและเล่นเอง จะหยุดรอให้ผู้เล่นเลือก */
function step(B, auto){
  const ev = [];
  if (B.pend) return ev;
  const L = B.U.filter(u => u.hp > 0); if (!L.length) return finish(B, ev);
  const a = L.reduce((m, u) => u.av < m.av ? u : m); B.t = a.av; a.av += 1000 / (a.sp * (a.st.slow > 0 ? .7 : 1)); B.turn++; bTurn = B.turn; if (B.turn === 71) ev.push({k:'heat', a});
  ev.push({k:'turn', a}); if (a.cd > 0) a.cd--;
  { const rg = (a.P.t === 'regen' ? a.P.v : 0) + (a.m.rg || 0); if (rg && a.hp < a.mhp) heal(a, a.mhp * rg, ev); }
  if (a.P.t === 'teamRegen') alive(B, a.side).forEach(x => { if (x.hp < x.mhp) heal(x, x.mhp * a.P.v, ev, a); });
  if (a.st.burn) { const n = Math.min(a.st.burn.d, a.hp); a.hp -= n; ev.push({k:'hit', a, d:a, n, tag:'burn'}); if (--a.st.burn.t <= 0) delete a.st.burn; if (a.hp <= 0) { ev.push({k:'dead', d:a}); return finish(B, ev); } }
  if (a.st.stun > 0) { a.st.stun--; ev.push({k:'st', d:a, s:'มึนอยู่'}); return finish(B, ev); }
  if (a.side === 0 && !auto) { B.pend = a; ev.push({k:'wait', a}); return ev; }
  if (a.side === 1) { if (a.g >= 100 && a.boss) doUlt(B, a, ev); else doNormal(B, a, ev); ['taunt', 'slow', 'up', 'brk'].forEach(k => { if (a.st[k] > 0 && --a.st[k] <= 0) delete a.st[k]; }); }
  else runAction(B, a, aiPick(B, a), ev);
  return finish(B, ev);
}
/* ผู้เล่นเลือกสกิลแล้ว */
function act(B, ch, tgt){
  const a = B.pend, ev = []; if (!a) return ev; B.pend = null; B.tgt = tgt || null;
  runAction(B, a, ch, ev); return finish(B, ev);
}
function finish(B, ev){
  if (!alive(B, 1).length) B.over = 1; else if (!alive(B, 0).length) B.over = -1;
  return ev;
}
/* ---------- หน้าจอหลัก ทีม ด่าน ภารกิจ ---------- */
let RR = null, rTimer = null;
const ICN = {
  sh:`<svg viewBox="0 0 24 24"><path d="M12 2l2.6 6.2 6.6.5-5 4.3 1.6 6.5L12 16l-5.8 3.5 1.6-6.5-5-4.3 6.6-.5z" fill="#FFE36E" stroke="#C78A10" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 7v6" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  tower:`<svg viewBox="0 0 24 24"><path d="M7 22V8l5-5 5 5v14z" fill="#C9B7F2" stroke="#7556C9" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 12h4M10 16h4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M12 3V1l3 1-3 1" fill="#FF8FB8" stroke="#C94C84" stroke-width="1"/></svg>`,
  sword:`<svg viewBox="0 0 24 24"><path d="M4 20l3-3m-1-2l3 3M7 17L19 5V3h-2L5 15" stroke="#E5508C" stroke-width="2.4" fill="#FFE3EF" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  tik:`<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z" fill="#FF8FB8" stroke="#C94C84" stroke-width="1.4"/><path d="M14 6v12" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 2"/></svg>`,
  gem:`<svg viewBox="0 0 24 24"><path d="M6 4h12l4 5-10 12L2 9z" fill="#7CE3F2" stroke="#2F8FA8" stroke-width="1.4"/><path d="M2 9h20M9 4l3 17 3-17" stroke="#fff" stroke-width="1" opacity=".8"/></svg>`,
  en:`<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z" fill="#FFD23F" stroke="#C78A10" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
};
const ULT_TXT = {nuke:'ตีศัตรูที่เลือดน้อยสุดแรงมาก', multi:'ตีรัวหลายครั้งใส่ศัตรูแบบสุ่ม', aoe:'ตีศัตรูทุกตัว', aoeStun:'ตีศัตรูทุกตัว มีโอกาสทำให้มึนข้ามตา', aoeSlow:'ตีศัตรูทุกตัว และทำให้ช้าลง 2 ตา', burnAll:'ตีศัตรูทุกตัว ติดไฟร้อน 3 ตา',
  stun:'ตีศัตรู 1 ตัว และทำให้มึนข้ามตา', taunt:'ดึงศัตรูมาตีตัวเอง 2 ตา พร้อมเกราะป้องกัน', shieldAll:'ให้เกราะกับเพื่อนทุกตัว', healAll:'ฟื้นเลือดเพื่อนทุกตัว', healLow:'ฟื้นเลือดเพื่อนที่เจ็บสุดเยอะมาก และล้างอาการผิดปกติ', revive:'ชุบเพื่อนที่ล้มให้ลุกขึ้นมา และฟื้นเลือดทุกตัว'};
function rShell(title, back, cls){
  clearTimeout(rTimer);
  if (!RR) { RR = document.createElement('div'); RR.className = 'rg-root'; RR.setAttribute('role', 'dialog'); RR.setAttribute('aria-modal', 'true'); document.body.appendChild(RR); pupWatch(); document.documentElement.classList.add('gm-lock', 'rg-on'); }
  RR.className = 'rg-root' + (cls ? ' ' + cls : ''); RR.setAttribute('aria-label', title);
  RR.innerHTML = `<header class="rg-top"><button type="button" class="rg-x" aria-label="กลับ"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><b>${rEsc(title)}</b>
    <div class="rg-cur"><span title="ตั๋วสุ่ม">${ICN.tik}<i data-c="tik">${R.tik}</i></span><span title="เพชร">${ICN.gem}<i data-c="gem">${R.gem}</i></span><span title="พลังเล่นด่าน">${ICN.en}<i data-c="en">${energy()}/${E_MAX}</i></span></div></header><main class="rg-body"></main>`;
  RR.querySelector('.rg-x').onclick = () => { rSfx('tap'); back ? back() : rClose(); };
  return RR.querySelector('.rg-body');
}
function rCur(){ if (!RR) return; const s = (k, v) => { const e = RR.querySelector(`[data-c="${k}"]`); if (e) e.textContent = v; }; s('tik', R.tik); s('gem', R.gem); s('en', energy() + '/' + E_MAX); }
function rClose(){ clearTimeout(rTimer); rSave(); if (RR) { RR.remove(); RR = null; if (pMO) pMO.disconnect(); } document.documentElement.classList.remove('gm-lock', 'rg-on'); }
function rPop(html, cls){
  const p = document.createElement('div'); p.className = 'rg-pop ' + (cls || ''); p.innerHTML = `<div class="rg-popc">${html}</div>`;
  RR.appendChild(p); p.addEventListener('click', e => { if ((e.target === p && cls !== 'end') || e.target.closest('[data-close]')) { rSfx('tap'); p.remove(); } });
  return p;
}
/* ---- หน้าแรก ---- */
function rHome(){
  const body = rShell('ศึกรถไฟน้อย');
  const DB = dbOf(), DI = dailyInfo(), DF = CHAPTERS[DI.c].boss, own = Object.keys(R.own).length, prog = Object.keys(R.clear).length, ready = misReady();
  body.innerHTML = `<section class="rg-hero sc" data-go="team">${scene(Math.max(0, CHAPTERS.findIndex((_, i) => !cleared(i, STAGES_PER - 1))))}<div class="rg-logo"><b>ศึกรถไฟน้อย</b><small>รวมพลน้องรถไฟจากทั่วโลก</small></div>
      <div class="rg-stage">${R.team.map((id, i) => R.own[id] ? `<div class="rg-hs" style="--i:${i}">${pupH(HMAP[id])}</div>` : '').join('')}</div><span class="rg-hint">แตะเพื่อจัดทีม</span></section>
    <div class="rg-menu">
      <button type="button" class="rg-mb big go" data-go="map"><span>${ICN.sword}</span><b>ผจญภัย</b><small>ผ่านแล้ว ${prog} จาก ${CHAPTERS.length * STAGES_PER} ด่าน</small></button>
      <button type="button" class="rg-mb big rg-gacha" data-go="gacha"><span>${ICN.tik}</span><b>ตู้กาชา</b><small>อีก ${Math.max(1, RATE.hard - R.p5)} ครั้งได้ 5 ดาวแน่นอน</small></button>
      <button type="button" class="rg-mb wide rg-dbb" data-go="daily"><span>${rFoeBust(DF)}</span><div><b>บอสประจำวัน</b><small>${FOES[DF].n} ท้าได้อีก ${DB.n} ครั้ง${DB.w ? ' วันนี้ชนะแล้ว' : ' ชนะได้ตั๋ว 1 ใบ'}</small></div>${DB.n && !DB.w ? '<em class="rg-dot"></em>' : ''}</button>
      <button type="button" class="rg-mb wide tower" data-go="tower"><span>${ICN.tower}</span><div><b>หอคอยท้าทาย</b><small>ปีนแล้ว ${R.tw} ชั้น · ไม่ใช้พลัง แข่งกับเพื่อนว่าใครปีนได้สูงสุด</small></div></button>
      <button type="button" class="rg-mb" data-go="team"><b>ตัวละคร</b><small>มีแล้ว ${own}/${HEROES.length} ตัว · เศษดาว ${R.sh}</small></button>
      <button type="button" class="rg-mb" data-go="mis"><b>ภารกิจรายวัน</b><small>${ready ? `มีรางวัลรอรับ ${ready} อย่าง` : 'ทำครบรับตั๋วเพิ่ม'}</small>${ready ? '<em class="rg-dot"></em>' : ''}</button>
      <button type="button" class="rg-mb wide rx-bk" data-go="book"><span>${['sa', 'se', 'sj'].map(k => rPin(k, 44)).join('')}</span><div><b>สมุดสะสมและการ์ดแนะนำ</b><small>สติกเกอร์ ${stkN()}/${Object.keys(FOES).length} ตรา ${Object.values(R.tr).reduce((a, b) => a + b, 0)} ชิ้น การ์ดครบ ${HEROES.length} ตัว</small></div></button>
      <button type="button" class="rg-mb" data-go="bag"><b>กระเป๋าของ</b><small>ของสวมใส่ ${bagN()} ชิ้น</small></button>
      <button type="button" class="rg-mb" data-go="cloud"><b>เซฟข้ามเครื่อง</b><small>${R.cloud ? 'ผูกเซฟแล้ว' : 'ยังไม่ได้ผูก กันตัวละครหาย'}</small>${R.cloud ? '' : '<em class="rg-dot"></em>'}</button>
      <button type="button" class="rg-mb wide" data-go="help"><b>วิธีเล่น</b><small>อ่าน 1 นาทีเข้าใจ</small></button>
    </div>
    <p class="rg-note">พลังฟื้นเต็มใน 6 ชั่วโมง ด่านละ ${E_COST} พลัง เข้ามาเล่นแป๊บๆ ตอนพักได้ทุกวัน ระหว่างปฏิบัติงานบนขบวน ตั้งใจดูแลผู้โดยสารก่อนนะ</p>`;
  body.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { rSfx('tap'); ({map:rMap, gacha:rGacha, team:rTeam, mis:rMis, cloud:rCloud, help:rHelp, tower:rTower, daily:rDaily, bag:rBag, book:rBook})[b.dataset.go](); });
}
/* ---- ทีมและตัวละคร ---- */
let teamFilter = '';
function rTeam(slot){
  const body = rShell('ตัวละครและทีม', rHome);
  const list = HEROES.filter(h => !teamFilter || h.cls === teamFilter).slice().sort((a, b) => (!!R.own[b.id] - !!R.own[a.id]) || b.r - a.r || power(b.id) - power(a.id));
  body.innerHTML = `<section class="rg-team"><h3>ทีมออกรบ 3 ตัว${slot != null ? ' · เลือกตัวมาใส่ช่องที่ ' + (slot + 1) : ''}</h3><div class="rg-slots">${[0, 1, 2].map(i => { const id = R.team[i];
      return `<button type="button" class="rg-slot${slot === i ? ' on' : ''}" data-slot="${i}">${id && R.own[id] ? `${rBust(HMAP[id])}<small>${rEsc(HMAP[id].n)}</small><i class="c-${HMAP[id].cls}">${CLS[HMAP[id].cls].t}</i>${eIc(HEL[id], 22)}` : '<span>+</span><small>ว่าง</small>'}</button>`; }).join('')}</div>
      <p class="rg-pwt">พลังทีม <b>${R.team.reduce((s, id) => s + power(id), 0).toLocaleString()}</b> · ทีมดีควรมีคลาสรักษาหรือเกราะอย่างน้อย 1 ตัว</p>${synHtml()}</section>
    <div class="rg-filt">${[['', 'ทั้งหมด'], ['atk', 'โจมตี'], ['mag', 'เวท'], ['heal', 'รักษา'], ['tank', 'เกราะ']].map(([k, t]) => `<button type="button" data-f="${k}" class="${teamFilter === k ? 'on' : ''}">${t}</button>`).join('')}</div>
    <div class="rg-grid">${list.map(h => { const o = R.own[h.id]; return `<button type="button" class="rg-gc${o ? '' : ' no'}${R.team.includes(h.id) ? ' in' : ''}" data-h="${h.id}">${o ? eIc(HEL[h.id], 24) : ''}${o ? rCard(h, {lv:o.lv, cn:o.cn, er:erOf(h.id)}) : `<div class="rg-sil">${rCard(h)}</div><span class="rg-q">?</span>`}</button>`; }).join('')}</div>`;
  body.querySelector('[data-sy]').onclick = () => { rSfx('tap'); rSyn(); };
  body.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { teamFilter = b.dataset.f; rSfx('tap'); rTeam(slot); });
  body.querySelectorAll('[data-slot]').forEach(b => b.onclick = () => { rSfx('tap'); rTeam(+b.dataset.slot === slot ? null : +b.dataset.slot); });
  body.querySelectorAll('[data-h]').forEach(b => b.onclick = () => {
    const id = b.dataset.h; rSfx('tap');
    if (!R.own[id]) { const h = HMAP[id], q = rPop(`<div class="rg-ss"><div class="rg-dcard" style="width:46%">${rCard(h)}</div><h3>${rEsc(h.n)}</h3><p>ยังไม่มีตัวนี้ สุ่มได้จากตู้กาชา<br>สกิลประจำตัว ${rEsc(SK2[id].n)}<br>ท่าไม้ตาย ${rEsc(h.u.n)}</p><button type="button" class="rg-btn main" data-see>แอบดูท่าไม้ตาย</button><button type="button" class="rg-btn" data-gc>ดูการ์ดแนะนำ</button><button type="button" class="rg-btn ghost" data-close>ปิด</button></div>`); q.querySelector('[data-see]').onclick = () => seeUlt(id); q.querySelector('[data-gc]').onclick = () => { rSfx('tap'); q.remove(); rGuide(id); }; return; }
    if (slot != null) { setTeam(slot, id); rTeam(); return; }
    rDetail(id);
  });
}
function setTeam(slot, id){
  const j = R.team.indexOf(id); if (j >= 0) R.team[j] = R.team[slot] || null;
  R.team[slot] = id; R.team = R.team.slice(0, 3); rSave();
}
function rDetail(id){
  const h = HMAP[id], o = R.own[id], s = stat(id, o.lv, o.cn, o.pr), K = CLS[h.cls], cap = capOf(id), P = canPromote(id);
  const promo = P.max ? `<p class="rg-small">${h.r < 5 ? 'เลื่อนดาวจนสุดแล้ว เก่งมาก!' : 'ตัว 5 ดาวแท้ เลื่อนดาวไม่ได้แล้ว แต่ยังอัปเลเวลและดาวขั้นได้'}</p>`
    : `<div class="rg-promo"><b>เลื่อนเป็น ${P.to} ดาว</b><span class="${P.lvOk ? 'ok' : ''}">เลเวลตัน ${P.needLv} ${P.lvOk ? '✓' : `(ตอนนี้ ${o.lv})`}</span><span class="${P.shOk ? 'ok' : ''}">${ICN.sh} เศษดาว ${P.cost} ${P.shOk ? '✓' : `(มี ${R.sh})`}</span>
      <button type="button" class="rg-btn${P.ok ? ' main gold' : ''}" data-pro ${P.ok ? '' : 'disabled'}>เลื่อนดาว</button><small>เลื่อนแล้วค่าพลังเพิ่มตามดาวใหม่ และเลเวลตันขยับเป็น ${LVCAP[P.to]}</small></div>`;
  const p = rPop(`<div class="rg-det"><div class="rg-lv2"><div class="rg-dcard">${rCard(h, {lv:o.lv, cn:o.cn, er:erOf(id)})}</div><button type="button" class="rg-live" aria-label="แตะเล่นกับ${rEsc(h.n)}">${scene(0)}${pupH(h)}<i>แตะเล่นได้</i></button></div>
    <p class="rg-elr">${eIc(HEL[id])} ธาตุ${EL[HEL[id]].t} ตีแรงใส่ธาตุ${EL[EL[HEL[id]].w].t}</p><p class="rg-quote">“${rEsc(h.q)}”</p>
    <div class="rg-xp"><span>Lv.${o.lv}/${cap}</span><i><b style="width:${o.lv >= cap ? 100 : Math.round(o.xp / xpNeed(o.lv) * 100)}%"></b></i></div>
    <div class="rg-stats"><span>เลือด<b>${s.hp}</b></span><span>โจมตี<b>${s.at}</b></span><span>ป้องกัน<b>${s.df}</b></span><span>ความเร็ว<b>${s.sp}</b></span></div>
    ${rgxTabs(id)}${gearHtml(id)}
    <div class="rg-skill"><b class="ps">ติดตัว: ${rEsc((PASSIVE[id] || {}).d || '-')}</b>
      <span><i class="t1">สกิล 1</i><b>${rEsc(S1[h.cls].n)}</b><small>${rEsc(S1[h.cls].d)}</small></span>
      <span><i class="t2">สกิล 2</i><b>${rEsc(SK2[id].n)}</b><small>${rEsc(SK2[id].d)} ใช้แล้วรอ ${Math.max(1, 3 - ((PASSIVE[id] || {}).t === 'cdr' ? 1 : 0) - (modOf(id).cdr || 0))} ตา</small></span>
      <span><i class="t3">ท่าไม้ตาย</i><b style="color:${K.c}">${rEsc(h.u.n)}</b><small>${ULT_TXT[h.u.t]} ใช้ได้เมื่อเกจเต็ม</small></span>
      <span class="rg-ulv"><b>ชำนาญท่าไม้ตาย ขั้น ${ulOf(id)}</b>${[1, 2, 3, 4, 5].map(i => `<i class="${i <= ulOf(id) ? 'y' : ''}"></i>`).join('')}<small>${ulNext(id) ? `ปล่อยอีก ${ulNext(id)} ครั้งเลื่อนขั้น แรงขึ้นขั้นละ 6%` : 'ชำนาญสูงสุดแล้ว'}</small></span><button type="button" class="rg-btn main" data-see>ดูท่าไม้ตาย</button>
      <small>ดาวขั้น ★${o.cn}/5 · ได้ตัวซ้ำจากตู้ จะแรงขึ้นขั้นละ 8%</small></div>
    ${promo}
    <div class="rg-row">${[0, 1, 2].map(i => `<button type="button" class="rg-btn${R.team[i] === id ? ' on' : ''}" data-put="${i}">ใส่ช่อง ${i + 1}</button>`).join('')}</div>
    <button type="button" class="rg-btn ghost" data-close>ปิด</button></div>`);
  rgxBind(p, id); gearBind(p, id); p.querySelector('[data-see]').onclick = () => seeUlt(id); { let k = 0; const lv = p.querySelector('.rg-live'); lv.onclick = () => { pupAct(lv, ['joy', 'atk', 'cast', 'hurt'][k++ % 4]); rSfx(k % 4 ? 'pop' : 'no'); }; }
  p.querySelectorAll('[data-put]').forEach(b => b.onclick = () => { setTeam(+b.dataset.put, id); rSfx('ok'); p.remove(); rTeam(); });
  const pb = p.querySelector('[data-pro]'); if (pb) pb.onclick = () => {
    if (!promote(id)) return; rSave(); p.remove(); rSfx('win'); try { confettiBurst(); } catch(e){}
    const er = erOf(id), q = rPop(`<div class="rg-ss rg-proc"><div class="rg-prfx"></div><h3>เลื่อนเป็น ${er} ดาวแล้ว!</h3><div class="rg-dcard rg-zoom">${rCard(h, {lv:o.lv, cn:o.cn, er})}</div><p>${rEsc(h.n)} แรงขึ้นอีกขั้น เลเวลตันใหม่ ${LVCAP[er]}</p><button type="button" class="rg-btn main" data-close>เยี่ยมเลย</button></div>`);
    q.addEventListener('click', e => { if (e.target.closest('[data-close]')) rTeam(); });
  };
}
/* ---- แผนที่ด่าน ---- */
let mapCh = -1;
const cleared = (c, s) => !!R.clear[c + '-' + s];
let mapH = 0; const CL = h => h ? R.hc : R.clear;
const unlocked = (c, s, h) => h == null ? unlocked(c, s, mapH) : s === 0 ? (h && !cleared(c, STAGES_PER - 1) ? false : c === 0 || !!CL(h)[(c - 1) + '-' + (STAGES_PER - 1)]) : !!CL(h)[c + '-' + (s - 1)];
function rMap(){
  if (mapCh < 0) { mapCh = 0; CHAPTERS.forEach((_, i) => { if (unlocked(i, 0)) mapCh = i; }); }
  const RC = CL(mapH), hOk = cleared(0, STAGES_PER - 1);
  const body = rShell('ผจญภัย', rHome), C = CHAPTERS[mapCh], done = c => Array.from({length:STAGES_PER}, (_, s) => RC[c + '-' + s] || 0).reduce((a, b) => a + b, 0); let now = -1; for (let s = 0; s < STAGES_PER; s++) if (unlocked(mapCh, s) && !RC[mapCh + '-' + s]) { now = s; break; }
  body.innerHTML = `<div class="rx-hm"><button type="button" data-hm="0" class="${mapH ? '' : 'on'}">ปกติ</button><button type="button" data-hm="1" class="h${mapH ? ' on' : ''}">ชั่วโมงเร่งด่วน${hOk ? '' : ' (ล็อก)'}</button></div><div class="rg-chs">${CHAPTERS.map((c, i) => `<button type="button" data-ch="${i}" class="${i === mapCh ? 'on' : ''}${unlocked(i, 0) ? '' : ' lock'}"><span>${rFoeBust(c.boss)}</span><b>บท ${i + 1}</b><small>${unlocked(i, 0) ? `★ ${done(i)}/30` : 'ล็อกอยู่'}</small></button>`).join('')}</div>
    <section class="rg-map2"><div class="rg-mhd${mapH ? ' rxh' : ''}">${scene(mapCh)}<div class="rg-mbs">${pupF(C.boss)}</div><div class="rg-mt"><small>บทที่ ${mapCh + 1}</small><b>${rEsc(C.t)}</b><span>${eIc(FOES[C.boss].el, 20)} บอส ${FOES[C.boss].n}</span></div>${R.story[mapCh + '0'] ? '<button type="button" class="rg-btn" data-re>อ่านเรื่องย่อ</button>' : ''}</div>
    <div class="rg-path2">${mapSvg(mapCh)}${Array.from({length:STAGES_PER}, (_, s) => { const st = RC[mapCh + '-' + s] || 0, open = unlocked(mapCh, s), boss = s === STAGES_PER - 1;
      return `<button type="button" class="rg-nd${open ? '' : ' lock'}${boss ? ' boss' : ''}${st ? ' done' : ''}${s === now ? ' now' : ''}" data-s="${s}" style="left:${NX[s]}%;top:${NY(s)}px" aria-label="ด่าน ${s + 1}${boss ? ' บอส' : ''}${st ? ` ได้ ${st} ดาว` : open ? '' : ' ล็อกอยู่'}">${boss ? rFoeBust(C.boss) : `<b>${s + 1}</b>`}<span>${[0, 1, 2].map(i => `<i class="${i < st ? 'y' : ''}">★</i>`).join('')}</span>${s === now ? `<em>${pupH(HMAP[R.team.find(id => R.own[id])] || HMAP.hood)}</em>` : ''}</button>`; }).join('')}</div></section>`;
  body.querySelectorAll('[data-hm]').forEach(b => b.onclick = () => { const n = +b.dataset.hm; if (n === mapH) return; if (n && !hOk) { rToast('ชนะบอสบทที่ 1 แล้วจะเปิดให้เล่น'); rSfx('no'); return; } mapH = n; mapCh = -1; rSfx('tap'); rMap(); if (n) rToast('ศัตรูเก่งขึ้นมาก แต่ได้ตราเยอะกว่า'); });
  body.querySelectorAll('[data-ch]').forEach(b => b.onclick = () => { if (!unlocked(+b.dataset.ch, 0)) { rToast(mapH ? 'ต้องชนะบอสบทนี้ในโหมดปกติ และผ่านบทก่อนหน้าในโหมดนี้ก่อน' : 'ผ่านบทก่อนหน้าให้ครบก่อนนะ'); return; } mapCh = +b.dataset.ch; rSfx('tap'); rMap(); });
  body.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const s = +b.dataset.s; if (!unlocked(mapCh, s)) { rToast('ผ่านด่านก่อนหน้าก่อนนะ'); return; } rSfx('tap'); story1(mapCh, 0, () => stageSheet(mapCh, s)); });
  const rb = body.querySelector('[data-re]'); if (rb) rb.onclick = () => { rSfx('tap'); rStory(mapCh, 0); };
  const on = body.querySelector('.rg-chs .on'); on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.clientWidth / 2 + 40; const nw = body.querySelector('.rg-nd.now'); if (nw && now > 2) RR.scrollTop = nw.getBoundingClientRect().top + RR.scrollTop - RR.clientHeight / 2;
}
function stageSheet(c, s){
  const I = stageInfo(c, s, mapH), foes = I.foes.map((k, i) => mkFoe(k, i, I.L)), fp = foes.reduce((t, u) => t + Math.round(u.mhp * .2 + u.at * 3 + u.df * 2 + u.sp), 0);
  const tp = R.team.reduce((t, id) => t + power(id), 0), st = CL(I.h)[c + '-' + s] || 0;
  const p = rPop(`<div class="rg-ss"><h3>ด่าน ${I.name}${I.boss ? ' บอส' : ''}</h3><div class="rg-foes">${I.foes.map(k => `<div>${eIc(FOES[k].el, 22)}${rFoeBust(k)}<small>${rEsc(FOES[k].n)}</small><small class="wk">แพ้${EL[weakOf(FOES[k].el)].t}</small></div>`).join('')}</div>${I.boss ? `<p class="rg-bd">${FOES[CHAPTERS[c].boss].d}</p>` : ''}
    <p>เลเวลศัตรู ${I.L} พลังราว <b>${fp.toLocaleString()}</b> ทีมเรา <b class="${tp >= fp ? 'ok' : 'bad'}">${tp.toLocaleString()}</b></p>
    <p class="rg-rw">${st ? 'เล่นซ้ำได้ค่าประสบการณ์ ของสวมใส่ และตรา' : `ผ่านครั้งแรกได้ ${I.boss ? `${I.h ? 2 : 1} ตั๋ว + 80` : '30'} เพชร ของสวมใส่ และตรา`} ได้ 3 ดาวถ้าไม่มีใครล้ม</p>
    <button type="button" class="rg-btn main" data-go>${ICN.en} เริ่มสู้ (ใช้ ${E_COST})</button>${st === 3 ? `<button type="button" class="rg-btn" data-qk>เก็บของเลย ไม่ต้องสู้ (ใช้ ${E_COST})</button>` : ''}<button type="button" class="rg-btn ghost" data-close>ยังก่อน</button></div>`);
  p.querySelector('[data-go]').onclick = () => {
    if (!R.team.filter(id => R.own[id]).length) { rToast('จัดทีมก่อนนะ'); return; }
    if (energy() < E_COST) { rToast('พลังไม่พอ รออีก ' + energyNext()); return; }
    R.en -= E_COST; rSave(); p.remove(); I.boss ? story1(c, 1, () => rBattle(I)) : rBattle(I);
  };
  const qk = p.querySelector('[data-qk]'); if (qk) qk.onclick = () => { if (energy() < E_COST) { rToast('พลังไม่พอ รออีก ' + energyNext()); return; } R.en -= E_COST; const xp = 30 + I.L * 9, L = gearRw(gearDrop(c, I.boss)), ups = teamXp(xp); L.push(...lootX(I, 1)); misAdd('stage'); rSave(); rCur(); rSfx('ok'); rToast(`ค่าประสบการณ์ +${xp} ได้ ${L.join(' ')}${ups.length ? ' ' + ups.join(' ') : ''}`); };
}
/* ---- ภารกิจรายวัน ---- */
function rMis(){
  const body = rShell('ภารกิจรายวัน', rHome), m = misDay(), day = R.streak ? ((R.streak - 1) % 7) + 1 : 0;
  body.innerHTML = `<section class="rg-box"><h3>เข้าเกมต่อเนื่อง ${R.streak} วัน</h3><div class="rg-week">${[1, 2, 3, 4, 5, 6, 7].map(d => `<span class="${d <= day ? 'got' : ''}${d === 7 ? ' big' : ''}">${ICN.tik}<b>${d === 7 ? '+4' : '+1'}</b><small>วัน ${d}</small></span>`).join('')}</div><p class="rg-small">เข้าเกมทุกวันได้ตั๋ววันละ 1 ใบ ครบ 7 วันติดได้เพิ่มอีก 3 ใบ ถ้าขาดวันจะเริ่มนับใหม่</p></section>
    <section class="rg-box"><h3>ภารกิจวันนี้</h3>${MISSIONS.map(x => { const c = Math.min(m.c[x.k] || 0, x.n), done = c >= x.n, got = m.got[x.k];
      return `<div class="rg-mis${got ? ' got' : ''}"><div><b>${x.t}</b><i><em style="width:${c / x.n * 100}%"></em></i><small>${c}/${x.n}</small></div><button type="button" class="rg-btn${done && !got ? ' main' : ''}" data-m="${x.k}" ${done && !got ? '' : 'disabled'}>${got ? 'รับแล้ว' : `${ICN.gem}${x.g}`}</button></div>`; }).join('')}
      <div class="rg-mis all${m.got.all ? ' got' : ''}"><div><b>ทำครบทั้ง 3 ภารกิจ</b><small>รางวัลพิเศษ</small></div><button type="button" class="rg-btn${MISSIONS.every(x => m.got[x.k]) && !m.got.all ? ' main' : ''}" data-m="all" ${MISSIONS.every(x => m.got[x.k]) && !m.got.all ? '' : 'disabled'}>${m.got.all ? 'รับแล้ว' : `${ICN.tik}1 ${ICN.sh}5`}</button></div></section>
    <section class="rg-box"><h3>รางวัลพิเศษ</h3><p class="rg-small">ทุกวันศุกร์ เข้าเช็กเวลาเข้างานในแอปให้ครบทุกวัน รับตั๋ว 2 ใบ<br>ชนะเกมไพ่หรือหมากในห้องเกม รับ 20 เพชรต่อครั้ง วันละไม่เกิน 3 ครั้ง</p></section>`;
  body.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
    const k = b.dataset.m; if (k === 'all') { m.got.all = 1; R.tik += 1; R.sh += 5; } else { const x = MISSIONS.find(y => y.k === k); m.got[k] = 1; R.gem += x.g; }
    rSfx('ok'); rSave(); rMis();
  });
}
function rHelp(){
  const body = rShell('วิธีเล่น', rHome);
  body.innerHTML = `<section class="rg-box help">
    <h3>1. สุ่มตัวละครจากตู้กาชา</h3><p>ใช้ตั๋ว 1 ใบหรือเพชร ${PULL_GEM} เม็ดต่อการสุ่ม 1 ครั้ง สุ่ม 10 ครั้งรับรองได้ 4 ดาวอย่างน้อย 1 ตัว ตัว 5 ดาวออกยากมาก แต่ถ้าสุ่มครบ ${RATE.hard} ครั้งยังไม่ได้ ครั้งถัดไปได้แน่นอน</p>
    <h3>2. จัดทีม 3 ตัว</h3><p>มี 4 คลาส โจมตีตีแรง เวทตีโดนหลายตัว รักษาฟื้นเลือดเพื่อน เกราะยืนรับดาเมจแทน ทีมที่ดีควรมีหลายคลาสปนกัน</p>
    <h3>3. ผจญภัย</h3><p>โหมดเล่นเอง ถึงตาตัวไหนให้เลือกสกิล 1 สกิล 2 หรือท่าไม้ตาย แล้วแตะศัตรูที่จะตี สกิล 2 ใช้แล้วต้องรอ 3 ตา ท่าไม้ตายใช้ได้เมื่อเกจเต็ม มีคัตซีนเต็มจอ แตะเพื่อข้ามได้ และเลือกแบบสั้นหรือปิดได้ในฉากสู้ ใช้บ่อยๆ จะชำนาญ แรงขึ้นสูงสุด 24% แตะศัตรูค้างไว้ก่อนเพื่อล็อกเป้า ทีมจะรุมตัวนั้นก่อน ถ้าไม่อยากกดเอง เปลี่ยนเป็นโหมดอัตโนมัติได้ทุกเมื่อ</p><p>ทุกตัวมีความสามารถติดตัว เช่น ทั้งทีมเร็วขึ้น ฮีลเพื่อน สะท้อนดาเมจ ลองจับคู่ให้เข้ากัน ชนะแล้วตัวละครได้ค่าประสบการณ์ เลเวลขึ้นจะแรงขึ้น</p>
    <h3>ธาตุแพ้ทาง</h3><p class="rg-elt">${['fire', 'leaf', 'water'].map(k => `${eIc(k, 24)} ${EL[k].t} ชนะ${EL[EL[k].w].t}`).join('<br>')}<br>${eIc('light', 24)} แสงกับ ${eIc('dark', 24)} มืด ตีกันแรงทั้งคู่</p><p>ชนะทางตีแรงขึ้น 30% แพ้ทางเบาลง 20% แถบบนสุดของฉากสู้บอกว่าใครจะได้ตีต่อ</p>
    <h3>บอส</h3><p>มี 10 ตัว ท่าใหญ่ไม่เหมือนกัน พอเลือดเหลือครึ่งจะโกรธ ตีแรงและเร็วขึ้น ดูแถบเหลืองใต้เลือดบอส ถ้าใกล้เต็มให้เตรียมเกราะหรือฮีลไว้</p>
    <h3>ของสวมใส่</h3><p>ชนะด่านแล้วได้กระดิ่ง (โจมตี) กันชน (เลือดและป้องกัน) หรือล้อ (ความเร็ว) ใส่ได้ตัวละ 3 ช่อง ของเหมือนกัน 3 ชิ้นรวมเป็นระดับถัดไป</p>
    <h3>สายอาชีพและแต้มสกิล</h3><p>ถึง Lv.${BR_LV} เลือกสายได้ 1 ใน 3 เปลี่ยนใจได้ตลอด ได้แต้มเพิ่มตามเลเวล Lv.50 มี 40 แต้ม ช่องละไม่เกิน 10 ครบ 10 แล้วได้ของแถม ไม่อยากคิดเองกด จัดให้ตามการ์ด ได้เลย</p>
    <h3>ชุดตรา</h3><p>ใส่ได้ตัวละ 6 ช่อง ใส่ชุดเดียวกันครบ 2 4 6 ชิ้นได้โบนัส แต่ละบทให้คนละชุด ตราซ้ำเปลี่ยนเป็นหมึกในสมุดสะสม หมึก ${INK_COST} ขวดทำตราที่ขาดได้ 1 ชิ้น</p>
    <h3>ทีมเข้าขา</h3><p>จัดทีมให้ตรงเงื่อนไข เช่น ตัวละครไทยครบสามตัว ทั้งทีมจะเก่งขึ้น ดูทั้งหมดได้ที่หน้าทีม</p>
    <h3>ชั่วโมงเร่งด่วน</h3><p>โหมดยาก เปิดหลังชนะบอสบทที่ 1 ศัตรูเก่งขึ้นมาก แต่ได้ตราครั้งละ 2 ถึง 3 ชิ้นและหมึก</p>
    <h3>เลื่อนดาว</h3><p>ตัว 3 ดาวและ 4 ดาวเลื่อนขึ้นจนถึง 5 ดาวได้ ต้องอัปเลเวลให้ตันก่อน แล้วใช้เศษดาว 3 ไป 4 ใช้ ${PROMO[3]} เม็ด 4 ไป 5 ใช้ ${PROMO[4]} เม็ด เศษดาวได้จากบอส หอคอย ภารกิจรายวันครบ และตัวซ้ำเกินขั้น 5</p>
    <h3>หอคอยท้าทาย</h3><p>ปีนขึ้นทีละชั้น ยิ่งสูงยิ่งยาก ไม่ใช้พลัง แต่แพ้ได้วันละ ${TW_TRY} ครั้ง ผ่านชั้นใหม่ได้เพชรกับเศษดาว ทุก 10 ชั้นได้ตั๋ว ชั้นสูงสุดของเราขึ้นตารางอันดับให้เพื่อนเห็น</p>
    <h3>4. ได้ตั๋วจากไหน</h3><p>เข้าเกมทุกวัน ทำภารกิจรายวัน ผ่านด่านบอส เช็กเวลาเข้างานวันศุกร์ และชนะเกมอื่นในห้องเกม ไม่ต้องใช้เงินจริงเลย</p>
    <h3>5. เซฟข้ามเครื่อง</h3><p>ตั้ง PIN 4 หลักผูกกับชื่อเรา ถ้าเปลี่ยนมือถือหรือล้างแคช ใส่ชื่อกับ PIN เดิมก็ได้ตัวละครคืน</p>
</section>`;
}
/* ---------- ฉากต่อสู้: เล่นเองหรืออัตโนมัติ + ล็อกเป้า ---------- */
let BB = null, bMode = 'manual', bSpeed = 1, bSel = null;
try { bMode = localStorage.getItem('dutyRpgMode') || 'manual'; bSpeed = +(localStorage.getItem('dutyRpgSpd') || 1); } catch(e){}
const NEED_T = (a, ch) => ch === 's1' || (ch === 's2' && SK2[a.id].hit) || (ch === 'ult' && ['nuke', 'stun'].includes(a.h.u.t));
function uHtml(u, k){
  return `<button type="button" class="rg-u s${u.side}${u.boss ? ' boss' : ''}" data-u="${k}">
    <i class="rg-shd"></i><div class="rg-ua">${u.side ? pupF(u.foe) : pupH(u.h)}</div><div class="rg-st"></div><span class="rg-lock" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="#E5486B" stroke-width="2.4"/><path d="M12 1v6M12 17v6M1 12h6M17 12h6" stroke="#E5486B" stroke-width="2.4" stroke-linecap="round"/></svg></span>
    <div class="rg-bars"><i class="hp"><b></b><s></s></i>${u.side ? '' : '<i class="ga"><b></b></i>'}</div><small>${eIc(u.el, 15)}<span>${rEsc(u.name.replace(/^น้อง/, ''))}</span></small></button>`;
}
function rBattle(I){
  const C = CHAPTERS[I.c]; bSel = null;
  const body = rShell(I.tower || I.daily ? I.name : 'ด่าน ' + I.name, () => { if (cineOn) return cineOn.fin(); if (BB && !BB.over && !confirm('ออกตอนนี้ถือว่าแพ้ และไม่ได้พลังคืน ออกไหม?')) return; const t = BB && BB.info; BB = null; t && t.tower ? rTower() : t && t.daily ? rHome() : rMap(); }, 'battle');
  BB = newBattle(I); BBU = BB.U; cineWarm(BB.U.map(u => u.side ? u : Object.assign({}, u, {h:wEr(u.h)}))); BB.lock = null; misDay();
  body.innerHTML = `<section class="rg-field${I.boss ? ' bs' : ''}${DARKC.includes(I.c) ? ' dk' : ''}">${scene(I.c)}<i class="rg-fty" aria-hidden="true"><svg viewBox="0 0 150 34"><rect y="2" width="150" height="25" rx="11" fill="#F06CA2"/><rect y="2" width="150" height="25" rx="11" fill="url(#rgM)"/><rect x="8" y="8" width="134" height="9" rx="4" fill="#E8F7FF"/><path d="M38 2v25M75 2v25M112 2v25" stroke="#D94F88" stroke-width="2"/><rect y="21" width="150" height="3" fill="#fff"/></svg></i><div class="rg-q7" id="rgQ" aria-hidden="true"></div>${I.boss ? (k => `<div class="rg-hud" id="rgHud"><div>${eIc(FOES[k].el, 22)}<b>${FOES[k].n}</b><em>100%</em></div><i class="h"><b></b><s></s></i><i class="g"><b></b></i><small></small></div>`)(I.foes.find(k => FOES[k].boss)) : ''}<div class="rg-row2 foes">${BB.U.map((u, k) => u.side ? uHtml(u, k) : '').join('')}</div>
      <div class="rg-mid"><small class="rg-tip" id="rgTip">แตะศัตรูเพื่อล็อกเป้า</small></div><div class="rg-row2 mine">${BB.U.map((u, k) => u.side ? '' : uHtml(u, k)).join('')}</div><div class="rg-fx"></div></section>
    <div class="rg-bar" id="rgBar"></div>
    <div class="rg-ctl"><div class="rg-seg" role="group" aria-label="โหมดการเล่น"><button type="button" data-mode="manual" class="${bMode === 'manual' ? 'on' : ''}">เล่นเอง</button><button type="button" data-mode="auto" class="${bMode === 'auto' ? 'on' : ''}">อัตโนมัติ</button></div><button type="button" class="rg-btn" data-spd>ความเร็ว x${bSpeed}</button><button type="button" class="rg-btn" data-cin>${CINT[cineM]}</button></div>`;
  body.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { bMode = b.dataset.mode; try { localStorage.setItem('dutyRpgMode', bMode); } catch(x){} body.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('on', x === b)); rSfx('tap');
    if (bMode === 'auto' && BB && BB.pend) { const a = BB.pend; bSel = null; hideBar(); play(act(BB, aiPick(BB, a), BB.lock)); } });
  body.querySelector('[data-spd]').onclick = e => { bSpeed = bSpeed === 1 ? 2 : 1; try { localStorage.setItem('dutyRpgSpd', bSpeed); } catch(x){} e.currentTarget.textContent = 'ความเร็ว x' + bSpeed; rSfx('tap'); };
  body.querySelector('[data-cin]').onclick = e => { cineM = {full:'short', short:'off', off:'full'}[cineM] || 'full'; try { localStorage.setItem('dutyRpgCine', cineM); } catch(x){} e.currentTarget.textContent = CINT[cineM]; rSfx('tap'); };
  body.querySelectorAll('.rg-u.s1').forEach(el => el.onclick = () => { if (!BB || BB.over) return; const u = BB.U[+el.dataset.u]; if (u.hp <= 0) return;
    if (bSel && BB.pend) { const ch = bSel; bSel = null; hideBar(); rSfx('tap'); play(act(BB, ch, u)); return; }
    BB.lock = BB.lock === u ? null : u; rSfx('pop'); bDraw(); tip(BB.lock ? `ล็อกเป้า ${u.name} แล้ว ทีมจะตีตัวนี้ก่อน` : 'ยกเลิกล็อกเป้าแล้ว'); });
  body.querySelectorAll('.rg-u.s0').forEach(el => el.onclick = () => { const u = BB && BB.U[+el.dataset.u]; if (u) tip(`${u.name}: ${(PASSIVE[u.id] || {}).d || ''}`); });
  bDraw(); { const f = body.querySelector('.rg-field'); fxAdd('rg-go', f.clientWidth / 2, f.clientHeight * .5, `<b>${I.boss ? 'บอสมาแล้ว!' : 'ลุย!'}</b>`, 1100); } rTimer = setTimeout(bLoop, 1100);
}
function tip(t){ const e = RR && RR.querySelector('#rgTip'); if (e) { e.textContent = t; e.classList.remove('pulse'); void e.offsetWidth; e.classList.add('pulse'); } }
let BBU = [];
const uEl = u => RR && BBU.indexOf(u) >= 0 ? RR.querySelector(`.rg-u[data-u="${BBU.indexOf(u)}"]`) : null;
function bDraw(){
  if (!BB || !RR) return;
  BB.U.forEach((u, k) => {
    const el = RR.querySelector(`.rg-u[data-u="${k}"]`); if (!el) return;
    el.querySelector('.hp b').style.width = (u.hp / u.mhp * 100) + '%'; el.querySelector('.hp s').style.width = Math.min(100, u.sh / u.mhp * 100) + '%';
    const g = el.querySelector('.ga b'); if (g) g.style.width = u.g + '%';
    el.classList.toggle('dead', u.hp <= 0); el.classList.toggle('full', u.side === 0 && u.hp > 0 && u.g >= 100);
    el.classList.toggle('locked', BB.lock === u && u.hp > 0); el.classList.toggle('turn', BB.pend === u);
    el.classList.toggle('pick', !!bSel && u.side === 1 && u.hp > 0); { const w = el.querySelector('.rg-pw'); if (w && w._p) w._p.base = u.hp <= 0 ? 'down' : BB.pend === u ? 'ready' : ''; }
    el.querySelector('.rg-st').innerHTML = [u.st.stun > 0 && '<i class="stun">มึน</i>', u.st.burn && `<i class="burn${u.st.burn.p ? ' poi' : ''}">${u.st.burn.p ? 'พิษ' : 'ร้อน'}</i>`, u.st.brk > 0 && '<i class="brk">เกราะบาง</i>', u.st.slow > 0 && '<i class="slow">ช้า</i>', u.st.taunt > 0 && '<i class="taunt">ล่อ</i>', u.sh > 0 && '<i class="sh">เกราะ</i>', u.st.up > 0 && '<i class="upx">แรงขึ้น</i>', u.side === 0 && u.cd > 0 && `<i class="cd">สกิล ${u.cd}</i>`].filter(Boolean).join('');
  });
  if (BB.lock && BB.lock.hp <= 0) BB.lock = null; hudDraw();
}
function hideBar(){ const b = RR && RR.querySelector('#rgBar'); if (b) { b.classList.remove('on'); b.innerHTML = ''; } }
function showBar(a){
  const b = RR && RR.querySelector('#rgBar'); if (!b) return; bSel = null;
  const s1 = S1[a.cls], s2 = SK2[a.id], ready = a.g >= 100;
  b.innerHTML = `<div class="rg-bwho"><span>${pupH(a.h)}</span><div><b>ตาของ ${rEsc(a.name)}</b><small>${rEsc((PASSIVE[a.id] || {}).d || '')}</small></div></div>
    <div class="rg-sks"><button type="button" class="rg-sk c-${a.cls}" data-ch="s1"><b>${rEsc(s1.n)}</b><small>${rEsc(s1.d)}</small></button>
    <button type="button" class="rg-sk s2" data-ch="s2" ${a.cd > 0 ? 'disabled' : ''}><b>${rEsc(s2.n)}</b><small>${a.cd > 0 ? `รออีก ${a.cd} ตา` : rEsc(s2.d)}</small></button>
    <button type="button" class="rg-sk ult${ready ? ' rdy' : ''}" data-ch="ult" ${ready ? '' : 'disabled'}><b>${rEsc(a.h.u.n)}</b><small>${ready ? 'ท่าไม้ตายพร้อม!' : `เกจ ${Math.floor(a.g)}%`}</small></button></div>`;
  b.classList.add('on');
  b.querySelectorAll('[data-ch]').forEach(x => x.onclick = () => {
    if (!BB || !BB.pend) return; const ch = x.dataset.ch, E = alive(BB, 1), tz = E.find(u => u.st.taunt > 0); rSfx('tap');
    if (NEED_T(a, ch) && !tz && !(BB.lock && BB.lock.hp > 0) && E.length > 1) { bSel = ch; b.querySelectorAll('[data-ch]').forEach(y => y.classList.toggle('sel', y === x)); tip('แตะศัตรูที่จะตี'); bDraw(); return; }
    hideBar(); play(act(BB, ch, tz || BB.lock));
  });
  tip(BB.lock ? `เป้าที่ล็อกไว้: ${BB.lock.name}` : 'เลือกสกิล แล้วแตะศัตรูที่จะตี');
  bDraw();
}
function bLoop(){
  if (!BB || !RR || !RR.classList.contains('battle')) return;
  if (BB.pend) return;
  play(step(BB, bMode === 'auto'));
}
/* เล่นภาพตามเหตุการณ์ แล้วไปจังหวะถัดไป */
function play(ev){
  if (!BB || !RR) return;
  const ue = ev.find(e => e.k === 'ult'); if (ue && !ue.seen) { const a = ue.a; if (!a.side) { const o = R.own[a.id], l0 = ulOf(a.id); o.ul = (o.ul || 0) + 1; if (ulOf(a.id) > l0) { a.ulv = ulOf(a.id); ue.up = a.ulv; } } ue.seen = 1;
    if (cineM !== 'off') { const B0 = BB, k = ev.indexOf(ue), rest = ev.slice(k), D = [...new Set(rest.filter(e => e.d && ['hit', 'heal', 'shield', 'revive'].includes(e.k) && e.tag !== 'thorn' && e.tag !== 'burn' && (a.side || e.d.side || !rest.some(x => x.k === 'hit' && x.a === a))).map(e => e.d))], dm = rest.filter(e => e.k === 'hit' && e.a === a && e.tag !== 'thorn').reduce((t, e) => t + e.n, 0), hl = rest.filter(e => e.k === 'heal' && !dm).reduce((t, e) => t + e.n, 0); bDrawQ(a); ue.cine = 1;
      cine({id:a.side ? a.foe : a.id, hero:a.side ? null : wEr(a.h), foe:a.foe, rage:a.rage, name:ue.n, q:a.side ? a.F.q || '' : a.h.q, T:(dm ? D.filter(d => d.side !== a.side) : D).slice(0, 3).map(d => d.side ? d : Object.assign({}, d, {h:wEr(d.h)})), good:!dm, total:dm || hl, lv:a.ulv, short:cineM === 'short' || (a.side && a.sawU), done:() => { if (BB === B0) play(ev); }}); a.sawU = 1; return; } }
  let wait = 760 / bSpeed, U = null, S = null, waitA = null;
  ev.forEach(e => { if (e.k === 'ult') U = {a:e.a, ds:new Set()}; else if (e.k === 'sk' && e.s2) S = {a:e.a, ds:new Set()}; else if ((U || S) && e.d && e.k !== 'st') (U || S).ds.add(e.d); if (e.k === 'wait') waitA = e.a; });
  { const act = (u, k, ms) => fxT(() => pupAct(uEl(u), k), ms), A0 = ev.find(e => e.k === 'sk'), hs = new Set(); if (A0) act(A0.a, A0.s2 && !(SK2[A0.a.id] || {}).hit || ['mag', 'heal'].includes(A0.a.cls) ? 'cast' : 'atk', 0); ev.forEach(e => { if (!e.d || hs.has(e.d)) return; if (e.k === 'hit' && e.tag !== 'burn') { hs.add(e.d); act(e.d, 'hurt', ue ? 160 : A0 && A0.s2 ? 560 : 330); } else if ((e.k === 'heal' || e.k === 'revive') && e.d !== (A0 && A0.a)) { hs.add(e.d); act(e.d, 'joy', ue ? 160 : 460); } }); }
  const cin = ue && ue.cine, late = U ? (cin ? 120 : 1250) : S ? 520 : 300;
  ev.forEach(e => {
    if (e.k === 'turn') { const el = uEl(e.a); if (el) { el.classList.remove('rg-act'); void el.offsetWidth; el.classList.add('rg-act'); } }
    else if (e.k === 'ult') { if (!cin) cutIn(e.a, e.n); if (e.up) rToast(`${e.a.name} ชำนาญท่าไม้ตายขั้น ${e.up} แล้ว`); if (e.a.side === 0) misAdd('ult'); if (!cin) rSfx(e.a.side ? 'no' : 'hi'); }
    else if (e.k === 'sk' && e.s2) { const p = fxPos(e.a); if (p) fxAdd('rg-skn', p.x, p.y - 46, `<b>${rEsc(e.n)}</b>`, 1000); rSfx('pop'); }
    else if (e.k === 'hit') {
      if (!U && !S && e.tag !== 'burn' && e.tag !== 'thorn') fxShot(e.a, e.d, e.tag);
      fxT(() => { const el = uEl(e.d); if (el && e.tag !== 'burn') { el.classList.remove('hurt'); void el.offsetWidth; el.classList.add('hurt'); }
        if (e.tag === 'burn') { const q = fxPos(e.d); if (q) fxAdd('rg-flame', q.x, q.y + 18, FXI.flame, 800); }
        fNum(e.d, (e.crit ? 'คริ! ' : '') + '-' + e.n + (e.em > 1 ? ' ชนะทาง' : e.em < 1 ? ' แพ้ทาง' : ''), (e.crit ? 'crit ' : '') + (e.em > 1 ? 'adv ' : e.em < 1 ? 'dis ' : '') + (e.tag === 'burn' ? 'burn' : e.tag === 'thorn' ? 'st' : e.d.side ? 'out' : 'in')); if (e.crit && !U) fxShake(1); }, e.tag === 'burn' ? 0 : late);
    }
    else if (e.k === 'heat') tip('ทุกคนเริ่มล้า ตีแรงขึ้น ฮีลเบาลง');
    else if (e.k === 'rage') { wait += 700 / bSpeed; fxT(() => { const el = uEl(e.d); if (el) { el.querySelector('.rg-ua').innerHTML = pupF(e.d.foe, 1); el.classList.add('rage'); const q = fxPos(e.d); fxShake(2); if (q) { fxBurst(q, '#FF4F5E', 14, true); fxWord(q.x, q.y, 'โกรธแล้วนะ!', '#D8203C'); } } rSfx('no'); }, late + 350); }
    else if (e.k === 'heal') fxT(() => fNum(e.d, '+' + e.n, 'heal'), late);
    else if (e.k === 'shield') fxT(() => fNum(e.d, 'เกราะ +' + e.n, 'sh'), late);
    else if (e.k === 'st') fxT(() => fNum(e.d, e.s, 'st'), late + 100);
    else if (e.k === 'revive') fxT(() => fNum(e.d, 'ฟื้นแล้ว!', 'heal'), late + 100);
  });
  if (U && cin) { fxT(() => { fxShake(2); U.ds.forEach(d => { const q = fxPos(d); if (q) fxBurst(q, U.a.side ? '#B79CFF' : '#FFD23F', 6, true); }); }, 60); wait += 350 / bSpeed; } else if (U) { fxT(() => fxUlt(U), 1000); wait += 1500 / bSpeed; }
  if (S) { fxT(() => fxS2(S), 150); wait += 450 / bSpeed; }
  fxT(bDraw, U ? (cin ? 140 : 1300) : S ? 560 : 340);
  if (BB.over) { BB.U.filter(u => u.hp > 0).forEach(u => { [0, 1100].forEach(ms => setTimeout(() => pupAct(uEl(u), 'joy', 1100 * bSpeed), wait + ms)); }); rTimer = setTimeout(bEnd, wait + 1300 / bSpeed); return; }
  if (waitA) { rTimer = setTimeout(() => showBar(waitA), ev.length > 2 ? wait : 250); return; }
  rTimer = setTimeout(bLoop, wait);
}
const bDrawQ = a => { hideBar(); tip(`${a.name} ปล่อยท่าไม้ตาย!`); };
function fNum(u, txt, cls){
  if (!BB && !RR) return; const el = uEl(u); if (!el) return; const f = document.createElement('span'); f.className = 'rg-num ' + cls; f.textContent = txt;
  f.style.setProperty('--dx', (Math.random() * 30 - 15) + 'px'); el.appendChild(f); setTimeout(() => f.remove(), 1100);
}
function cutIn(a, name){
  const fx = RR && RR.querySelector('.rg-fx'); if (!fx) return;
  const c = document.createElement('div'); c.className = 'rg-cut s' + a.side + (a.side === 0 && a.h.r === 5 ? ' r5' : '');
  c.innerHTML = `<div class="rg-cutbg"></div><div class="rg-cutart">${a.side ? rFoeBust(a.foe, a.rage) : rBust(a.h)}</div><div class="rg-cutt"><b>${rEsc(name)}</b><small>“${rEsc(a.side ? a.F.q || '' : a.h.q)}”</small></div>`;
  fx.appendChild(c); setTimeout(() => c.remove(), 1300 / bSpeed);
}
function bEnd(){
  if (!BB) return; const I = BB.info, win = BB.over > 0;
  if (I.tower) return twEnd(win); if (I.daily) return dailyEnd(win);
  const key = I.c + '-' + I.s;
  const dead = BB.U.filter(u => u.side === 0 && u.hp <= 0).length, stars = win ? (dead === 0 ? 3 : dead === 1 ? 2 : 1) : 0;
  let rw = [], ups = [];
  if (win) {
    const RC = CL(I.h), first = !RC[key]; RC[key] = Math.max(RC[key] || 0, stars); misAdd('stage');
    const xp = 30 + I.L * 9; ups = teamXp(xp); rw.push(`ค่าประสบการณ์ +${xp}`);
    if (first) { if (I.boss) { R.tik += I.h ? 2 : 1; R.gem += 80; R.sh += 10; rw.push(I.h ? 'ตั๋ว +2' : 'ตั๋ว +1', 'เพชร +80', 'เศษดาว +10'); } else { R.gem += 30; rw.push('เพชร +30'); } }
    rw = rw.concat(gearRw(gearDrop(I.c, I.boss)), lootX(I, 1));
    try { confettiBurst(); } catch(e){} rSfx('win');
  } else { R.en = Math.min(E_MAX, R.en + Math.floor(E_COST / 2)); rw.push(`คืนพลัง ${Math.floor(E_COST / 2)}`); rSfx('no'); }
  rSave(); BB = null; const aft = f => win && I.boss ? story1(I.c, 2, f) : f(); aft(() => {
  const next = win && I.s < STAGES_PER - 1 ? [I.c, I.s + 1] : win && CHAPTERS[I.c + 1] && unlocked(I.c + 1, 0, I.h) ? [I.c + 1, 0] : null;
  const p = rPop(`<div class="rg-end ${win ? 'win' : 'lose'}"><b>${win ? 'ชนะแล้ว!' : 'แพ้ซะแล้ว'}</b>${win ? `<div class="rg-stars">${[0, 1, 2].map(i => `<span class="${i < stars ? 'on' : ''}" style="--i:${i}">★</span>`).join('')}</div>` : '<p>ลองอัปเลเวล เลื่อนดาว หรือเปลี่ยนตัวในทีมดูนะ</p>'}
    <div class="rg-rws">${rw.concat(ups).map(t => `<span>${rEsc(t)}</span>`).join('')}</div>
    ${next ? '<button type="button" class="rg-btn main" data-n>ด่านถัดไป</button>' : ''}<button type="button" class="rg-btn${next ? '' : ' main'}" data-r>${win ? 'เล่นด่านนี้อีกครั้ง' : 'ลองอีกครั้ง'}</button><button type="button" class="rg-btn ghost" data-m>กลับแผนที่</button></div>`, 'end');
  const go = (c, s) => { p.remove(); if (energy() < E_COST) { rToast('พลังไม่พอ รออีก ' + energyNext()); rMap(); return; } R.en -= E_COST; rSave(); const N = stageInfo(c, s, I.h); s === 0 ? story1(c, 0, () => rBattle(N)) : N.boss ? story1(c, 1, () => rBattle(N)) : rBattle(N); };
  const nb = p.querySelector('[data-n]'); if (nb) nb.onclick = () => { mapCh = next[0]; go(next[0], next[1]); };
  p.querySelector('[data-r]').onclick = () => go(I.c, I.s);
  p.querySelector('[data-m]').onclick = () => { p.remove(); if (next && next[0] !== I.c) mapCh = next[0]; rMap(); };
  });
}
function teamXp(xp){ const ups = []; R.team.forEach(id => { if (R.own[id]) { const n = giveXp(id, xp); if (n) ups.push(HMAP[id].n + ' เลเวลอัป!'); } }); return ups; }
/* ---------- เอฟเฟกต์ในฉากต่อสู้ ---------- */
const FXI = {
  atk:`<svg viewBox="0 0 40 40"><path d="M4 36 L30 10 l6 -6 -2 8 -6 6 L8 38z" fill="#fff" stroke="#E5486B" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  mag:`<svg viewBox="0 0 40 40"><path d="M20 2l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z" fill="#FFE36E" stroke="#8A5CD6" stroke-width="2"/></svg>`,
  heal:`<svg viewBox="0 0 40 40"><path d="M20 36C6 26 4 16 10 11c4-3 8-1 10 3 2-4 6-6 10-3 6 5 4 15-10 25z" fill="#7FE0A8" stroke="#2EA66B" stroke-width="2"/></svg>`,
  tank:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#8EC5FF" stroke="#3E7CC9" stroke-width="2.6"/><path d="M13 18h14M13 23h14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  foe:`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="12" fill="#7A5CD6" opacity=".85"/><circle cx="20" cy="20" r="6" fill="#2E2640"/></svg>`,
  bolt:`<svg viewBox="0 0 40 80"><path d="M24 0 L6 44 H20 L12 80 L36 30 H22 L32 0z" fill="#FFF36E" stroke="#C78A10" stroke-width="2"/></svg>`,
  flame:`<svg viewBox="0 0 40 56"><path d="M20 2 C28 16 38 22 34 38 C31 50 9 52 6 38 C3 26 14 22 12 10 C18 16 18 8 20 2z" fill="#FF8A3D"/><path d="M20 22 C25 30 30 34 27 42 C24 48 15 48 13 42 C11 36 18 32 20 22z" fill="#FFE36E"/></svg>`,
  heart:`<svg viewBox="0 0 40 40"><path d="M20 36C6 26 4 16 10 11c4-3 8-1 10 3 2-4 6-6 10-3 6 5 4 15-10 25z" fill="#FF6FA0" stroke="#fff" stroke-width="2"/></svg>`,
  plus:`<svg viewBox="0 0 40 40"><path d="M15 4h10v11h11v10H25v11H15V25H4V15h11z" fill="#5FD68E" stroke="#fff" stroke-width="2"/></svg>`,
  star:`<svg viewBox="0 0 40 40"><path d="M20 2l5 12 13 1-10 8 3 13-11-7-11 7 3-13-10-8 13-1z" fill="#FFD23F" stroke="#fff" stroke-width="2"/></svg>`,
  feather:`<svg viewBox="0 0 30 60"><path d="M15 2 C28 14 26 40 15 58 C4 40 2 14 15 2z" fill="#fff" stroke="#FFD9A8" stroke-width="1.6"/><path d="M15 6 V56" stroke="#FFD9A8" stroke-width="1.4"/></svg>`,
  cloud:`<svg viewBox="0 0 80 44"><path d="M14 40 a12 12 0 0 1 2 -24 a16 16 0 0 1 30 -6 a14 14 0 0 1 22 14 a10 10 0 0 1 -2 16z" fill="#E4F4FF" stroke="#9FCFF2" stroke-width="2"/></svg>`,
};
const fxLayer = () => RR && RR.querySelector('.rg-fx');
function fxPos(u){
  const el = uEl(u), F = RR && RR.querySelector('.rg-field'); if (!el || !F) return null;
  const a = el.querySelector('.rg-ua').getBoundingClientRect(), f = F.getBoundingClientRect();
  return {x:a.left - f.left + a.width / 2, y:a.top - f.top + a.height / 2, w:a.width};
}
function fxAdd(cls, x, y, html, life, vars){
  const L = fxLayer(); if (!L) return null; const d = document.createElement('div'); d.className = 'rg-f ' + cls;
  d.style.left = x + 'px'; d.style.top = y + 'px'; if (vars) Object.entries(vars).forEach(([k, v]) => d.style.setProperty(k, v));
  d.innerHTML = html || ''; L.appendChild(d); setTimeout(() => d.remove(), (life || 900) / bSpeed); return d;
}
const fxT = (fn, ms) => setTimeout(fn, ms / bSpeed);
function fxShake(n){ const F = RR && RR.querySelector('.rg-field'); if (!F) return; F.classList.remove('shk1', 'shk2'); void F.offsetWidth; F.classList.add('shk' + (n || 1)); }
function fxWord(x, y, t, col){ fxAdd('rg-word', x, y - 30, `<b style="--c:${col || '#E5508C'}">${t}</b>`, 900); }
function fxBurst(p, col, n, big){
  if (!p) return; n = n || 8;
  fxAdd('rg-ring' + (big ? ' big' : ''), p.x, p.y, '', 600, {'--c':col});
  for (let i = 0; i < n; i++) fxAdd('rg-pt', p.x, p.y, '', 700, {'--a':(i * 360 / n + Math.random() * 20) + 'deg', '--d':(big ? 60 : 34) + Math.random() * 20 + 'px', '--c':col});
}
/* กระสุนตีธรรมดา */
function fxShot(a, d, tag){
  const p = fxPos(a), q = fxPos(d); if (!p || !q || a === d) return;
  const k = a.side ? 'foe' : a.cls;
  if (a.cls === 'tank' && !a.side) { fxT(() => { fxBurst(q, '#8EC5FF', 6); fxWord(q.x, q.y, 'ปัง!', '#3E7CC9'); }, 120); return; }
  fxAdd('rg-pj k-' + k, p.x, p.y, FXI[k], 320, {'--dx':(q.x - p.x) + 'px', '--dy':(q.y - p.y) + 'px', '--r':(Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI + 45) + 'deg'});
  fxT(() => { fxBurst(q, {atk:'#FF8FA8', mag:'#C9A8FF', heal:'#7FE0A8', foe:'#9E8EC8'}[k] || '#FFD23F', tag === 'splash' ? 4 : 7); if (tag !== 'splash' && Math.random() < .35) fxWord(q.x, q.y, a.side ? ['โอ๊ย!', 'เจ็บ!'][Math.random() * 2 | 0] : ['ฉึบ!', 'ปัง!', 'โป๊ก!', 'ฟิ้ว!'][Math.random() * 4 | 0], a.side ? '#7A5CD6' : '#E5508C'); }, 280);
}
/* ================= ท่าไม้ตายเต็มจอ =================
   วาดบนผืนเดียว (canvas) ภาพทุกชิ้นแปลงเป็นรูปนิ่งไว้ก่อน ทุกอย่างคำนวณจากเวลา ไม่สะสมของค้าง
   ถ้าเครื่องวาดไม่ทัน จะลดจำนวนประกายและความละเอียดเอง แล้วจำค่าไว้ใช้ครั้งต่อไป */
let cineQ = 1, cineM = 'full'; try { cineQ = Math.min(1, Math.max(.35, +localStorage.getItem('dutyRpgQ') || ((navigator.deviceMemory || 4) <= 3 || (navigator.hardwareConcurrency || 4) < 4 ? .7 : 1))); cineM = localStorage.getItem('dutyRpgCine') || (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'full'); } catch(e){}
const SPR = {}, TAU = Math.PI * 2, cl1 = v => v < 0 ? 0 : v > 1 ? 1 : v, seg = (p, a, b) => cl1((p - a) / (b - a)), eo = p => 1 - (1 - p) ** 3, ei = p => p * p * p, rd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }, bell = p => Math.sin(cl1(p) * Math.PI);
const mkC = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
/* ภาพจาก SVG วาดลงผืนเล็กครั้งเดียว */
function sprite(k, svg, vb, px){ if (SPR[k]) return SPR[k]; const s = SPR[k] = {c:null, a:vb[3] / vb[2]}, D = document.querySelector('#rgDefs defs'); const w = px, h = Math.round(px * s.a); const u = URL.createObjectURL(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" width="${w}" height="${h}"><defs>${D ? D.innerHTML : ''}</defs>${svg}</svg>`], {type:'image/svg+xml'})), m = new Image(); s.p = new Promise(ok => { m.onload = () => { try { const c = mkC(w, h); c.getContext('2d').drawImage(m, 0, 0, w, h); s.c = c; } catch(e){} URL.revokeObjectURL(u); ok(); }; m.onerror = () => { URL.revokeObjectURL(u); ok(); }; }); m.src = u; return s; }
const glowC = {}; const glow = c => { if (glowC[c]) return glowC[c]; const k = mkC(96, 96), g = k.getContext('2d'), r = g.createRadialGradient(48, 48, 0, 48, 48, 48); r.addColorStop(0, '#fff'); r.addColorStop(.07, '#fff'); r.addColorStop(.24, c); r.addColorStop(.5, c + '59'); r.addColorStop(1, c + '00'); g.fillStyle = r; g.fillRect(0, 0, 96, 96); return glowC[c] = k; };
const softC = {}; const soft = c => { if (softC[c]) return softC[c]; const k = mkC(96, 96), g = k.getContext('2d'), r = g.createRadialGradient(48, 48, 0, 48, 48, 48); r.addColorStop(0, c + 'dd'); r.addColorStop(.5, c + '66'); r.addColorStop(1, c + '00'); g.fillStyle = r; g.fillRect(0, 0, 96, 96); return softC[c] = k; };
const beamC = {}; const beamS = c => { if (beamC[c]) return beamC[c]; const k = mkC(8, 64), g = k.getContext('2d'), r = g.createLinearGradient(0, 0, 0, 64); r.addColorStop(0, c + '00'); r.addColorStop(.3, c); r.addColorStop(.44, '#fff'); r.addColorStop(.56, '#fff'); r.addColorStop(.7, c); r.addColorStop(1, c + '00'); g.fillStyle = r; g.fillRect(0, 0, 8, 64); return beamC[c] = k; };
const rayC = {}; const rays = (c, n) => { const key = c + n; if (rayC[key]) return rayC[key]; const k = mkC(360, 360), g = k.getContext('2d'), r = g.createRadialGradient(180, 180, 10, 180, 180, 180); r.addColorStop(0, c); r.addColorStop(1, c + '00'); g.fillStyle = r; for (let i = 0; i < n; i++) { const a = i / n * TAU, w = (.25 + rd(i) * .5) / n * TAU * .5; g.beginPath(); g.moveTo(180, 180); g.lineTo(180 + Math.cos(a - w) * 260, 180 + Math.sin(a - w) * 260); g.lineTo(180 + Math.cos(a + w) * 260, 180 + Math.sin(a + w) * 260); g.fill(); } return rayC[key] = k; };
const circC = {}; const circle = c => { if (circC[c]) return circC[c]; const k = mkC(320, 320), g = k.getContext('2d'); g.translate(160, 160); g.strokeStyle = c; g.lineWidth = 5; [150, 128, 74].forEach(r => { g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); }); g.lineWidth = 3; for (let q = 0; q < 2; q++) { g.beginPath(); for (let i = 0; i < 4; i++) { const a = q * TAU / 8 + i * TAU / 4 * 1; g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * 126, Math.sin(a) * 126); } g.closePath(); g.stroke(); } for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; g.beginPath(); g.moveTo(Math.cos(a) * 133, Math.sin(a) * 133); g.lineTo(Math.cos(a) * (i % 2 ? 139 : 146), Math.sin(a) * (i % 2 ? 139 : 146)); g.stroke(); } g.fillStyle = '#fff'; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; g.beginPath(); g.arc(Math.cos(a) * 101, Math.sin(a) * 101, i % 2 ? 4 : 7, 0, TAU); g.fill(); } return circC[c] = k; };
/* รูปของที่ใช้ในท่าต่างๆ */
const IC = {
  star:V('M30 4l8 17 18 2-13 13 3 19-16-9-16 9 3-19L4 23l18-2z', '#FFD93C', '#C78A10'), heart:V('M30 54C6 36 4 20 14 12q9-6 16 5q7-11 16-5c10 8 8 24-16 42z', '#FF6FA0', '#B2285E'),
  gear:`${rr(8, i => `<rect x="25" y="1" width="10" height="14" rx="2" fill="#B9C2D4" stroke="#4E586E" stroke-width="1.500" transform="rotate(${i * 45} 30 30)"/>`)}${VE(30, 30, 21, 21, '#C9D2E2', '#4E586E')}<circle cx="30" cy="30" r="9" fill="#4E586E"/>`,
  hammer:`${VR(26, 24, 8, 34, 3, '#A8703E', '#5E3A1A')}${VR(6, 4, 48, 24, 6, '#8E96AC', '#3E465C')}`, wrench:V('M20 6a14 14 0 0 0 5 23V54q5 6 10 0V29a14 14 0 0 0 5-23v13l-10 5-10-5z', '#C9D2E2', '#4E586E'),
  crate:`${VR(4, 10, 52, 42, 4, '#F2893E', '#8A4A16')}${S('M14 12v38M24 12v38M36 12v38M46 12v38', '#8A4A16', 2)}`, bag:`${S('M20 14V6h20v8', '#5A2A1E', 4)}${VR(4, 14, 52, 40, 8, '#D8503A', '#7A2416')}${S('M16 15v38M44 15v38', '#FFD93C', 4)}<circle cx="30" cy="34" r="7" fill="#fff"/>`,
  lunch:`${VR(5, 22, 50, 32, 7, '#F6E2B8', '#8A6A2E')}${VR(5, 14, 50, 12, 6, '#E5485A', '#8E1E34')}<path d="M22 6q-4-4 0-8M30 6q-4-4 0-8M38 6q-4-4 0-8" stroke="#fff" stroke-width="3" fill="none"/><circle cx="30" cy="39" r="7" fill="#fff"/><path d="M30 44c-6-4-5-9 0-6c5-3 6 2 0 6z" fill="#E5485A"/>`,
  umb:`${S('M30 26v26q0 6 7 5', '#7A4A2A', 4)}${V('M2 30Q6 4 30 4T58 30Q51 24 44 30Q37 24 30 30Q23 24 16 30Q9 24 2 30z', '#F27AA8', '#A82A5E')}${S('M30 4Q18 14 16 30M30 4Q42 14 44 30', '#fff', 2)}`,
  tea:V('M30 4Q56 22 46 44Q36 60 20 50Q4 36 14 20Q20 8 30 4z', '#7CCB62', '#3E7A36') + S('M30 6Q32 30 22 50', '#3E7A36', 2), lotus:`${V('M30 52C4 50 2 34 10 24C18 26 24 34 30 52C36 34 42 26 50 24C58 34 56 50 30 52z', '#F27AB0', '#A8326E')}${V('M30 52C16 40 18 16 30 6C42 16 44 40 30 52z', '#FFB3D0', '#A8326E')}`,
  ball:`${S('M30 42q5 8 0 18', '#8E86A8', 2)}${VE(30, 24, 19, 22, '#FF6F8A', '#A82A4A')}<ellipse cx="23" cy="15" rx="4" ry="7" fill="#fff" opacity=".7"/>`, gift:`${VR(6, 22, 48, 34, 4, '#8A5CD6', '#4E2E96')}<path d="M30 22v34M6 38h48" stroke="#FFD93C" stroke-width="7"/>${S('M30 22Q12 4 14 18T30 22Q48 4 46 18T30 22', '#FFD93C', 5)}`,
  snow:S('M30 4v52M8 17l44 26M52 17L8 43M30 14l-7-6M30 14l7-6M30 46l-7 6M30 46l7 6M17 23l-9 1M17 23l-1-9M43 23l9 1M43 23l1-9M17 37l-9-1M17 37l-1 9M43 37l9-1M43 37l1 9', '#EAF7FF', 4), boulder:VE(30, 30, 25, 24, '#F4FAFF', '#8EB0D0'), flower:`${rr(5, i => `<ellipse cx="30" cy="15" rx="9" ry="13" fill="#FF9CC2" stroke="#D85A8E" stroke-width="1" transform="rotate(${i * 72} 30 30)"/>`)}<circle cx="30" cy="30" r="8" fill="#FFD93C"/>`,
  fist:`${VR(12, 12, 38, 34, 12, '#FFD9B8', '#A8623A')}${S('M21 13v14M30 12v15M39 13v14', '#A8623A', 2.500)}${VR(8, 28, 26, 13, 6, '#FFD9B8', '#A8623A')}${VR(18, 45, 27, 11, 4, '#E8475F', '#8E1E34')}`, bell:`${V('M30 6Q50 8 50 30Q50 42 56 48H4Q10 42 10 30Q10 8 30 6z', '#FFC93C', '#9A650A')}${VE(30, 51, 7, 6, '#C78A10')}`,
  sun:`${rr(12, i => `<path d="M26 12L30-6L34 12z" fill="#FFB02E" transform="rotate(${i * 30} 30 30)"/>`)}${VE(30, 30, 19, 19, '#FFD93C', '#E08A12')}`, clock:`${VE(30, 30, 27, 27, '#E8B94C', '#7A4E08')}<circle cx="30" cy="30" r="21" fill="#FFFBEC"/>${S('M30 30V14M30 30l10 7', '#5A3EA8', 4)}`, shield:`${V('M30 3L55 12V30Q54 48 30 58Q6 48 5 30V12z', '#5DA9F2', '#1E4E96')}<path d="M30 14l5 10 11 1.500-8 8 2 11-10-5-10 5 2-11-8-8L25 24z" fill="#fff"/>`,
  sign:`<circle cx="30" cy="30" r="22" fill="none" stroke="#E5323F" stroke-width="10"/><rect x="0" y="23" width="60" height="14" rx="2" fill="#1E3D8F"/>`, note:V('M20 8L52 2V40Q52 50 42 50T32 42T42 33V15L28 18V48Q28 58 18 58T8 50T20 41z', '#FF7AB8', '#A8326E'), rust:VE(30, 30, 24, 22, '#C4703E', '#6A2E12') + '<circle cx="22" cy="26" r="5" fill="#8E4420"/><circle cx="38" cy="36" r="6" fill="#8E4420"/>',
  drop:V('M30 4Q50 28 48 40Q44 56 30 56T12 40Q10 28 30 4z', '#6FC1F2', '#2F7DB8'), soap:'<circle cx="30" cy="30" r="25" fill="#BFE9FF" opacity=".5"/><circle cx="30" cy="30" r="25" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="21" cy="19" rx="6" ry="4" fill="#fff"/>', jawT:V('M0 0H200V44Q180 40 176 70L164 46L150 82L138 48L122 88L108 50L92 88L78 48L62 82L50 46L36 70Q20 40 0 44z', '#5E9A40', '#1E4A20', 3) , jawB:V('M0 90H200V46Q180 50 176 22L164 44L150 10L138 42L122 4L108 40L92 4L78 42L62 10L50 44L36 22Q20 50 0 46z', '#5E9A40', '#1E4A20', 3), plane:`${V('M4 34L56 6L40 54L30 38z', '#fff', '#5E7AA8')}${S('M56 6L30 38v14', '#5E7AA8', 2)}`, soldier:`${VR(18, 28, 24, 24, 4, '#E5485A', '#7A1426')}${VR(19, 12, 22, 18, 7, '#FFE1C8', '#A8704A')}${VR(18, -4, 24, 18, 4, '#2E3A6E', '#141C3E')}<circle cx="26" cy="21" r="2" fill="#333"/><circle cx="34" cy="21" r="2" fill="#333"/>`,
};
const ic = k => sprite('i' + k, IC[k], k.slice(0, 3) === 'jaw' ? [-3, -3, 206, 98] : [-6, -10, 72, 74], k.slice(0, 3) === 'jaw' ? 420 : 150);
/* ---------- ท่าย่อย ประกอบกันเป็นท่าใหญ่  g = ผืน, p = ความคืบหน้า 0 ถึง 1 ---------- */
const put = (g, s, x, y, w, r, a, h) => { const c = s && (s.c || (s.getContext ? s : null)); if (!c || a <= .01) return; const hh = h || w * c.height / c.width; g.globalAlpha = Math.min(1, a == null ? 1 : a); if (r) { g.save(); g.translate(x, y); g.rotate(r); g.drawImage(c, -w / 2, -hh / 2, w, hh); g.restore(); } else g.drawImage(c, x - w / 2, y - hh / 2, w, hh); g.globalAlpha = 1; };
const lit = (g, f) => { g.globalCompositeOperation = 'lighter'; f(); g.globalCompositeOperation = 'source-over'; };
const ring = (g, x, y, r, c, w, a, sq) => { if (r <= 0 || a <= 0) return; g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, r, r * (sq || 1), 0, 0, TAU); g.stroke(); g.globalAlpha = 1; };
const PX = {
  rush(g, p, o, E){ const n = o.n || 1, W = E.W; for (let i = 0; i < n; i++) { const q = seg(p, i / n * .75, i / n * .75 + .25 + .5 / n); if (q <= 0 || q >= 1) continue; const d = (o.alt && i % 2 ? -1 : 1), x = W / 2 + d * (q * 2.600 - 1.300) * W, y = E.cy + (o.dy || 0) * E.H + (n > 1 ? (i - (n - 1) / 2) * 74 : 0) + (o.tilt || 0) * d * (x - W / 2), a = Math.atan(o.tilt || 0) * d; g.save(); g.translate(x, y); g.rotate(a); if (d < 0) g.scale(-1, 1); lit(g, () => { g.globalAlpha = .95; g.drawImage(beamS(o.c || E.c), -W * 1.700, -80, W * 1.800, 160); put(g, glow(E.c), W * .24, 6, 230, 0, .8); }); for (let k = 2; k; k--) put(g, E.train, -k * 60, 0, W * .86, 0, .22); put(g, E.train, 0, Math.sin(q * 50) * 2, W * .86); lit(g, () => { for (let k = 0; k < 9 * E.q; k++) put(g, glow('#FFD23F'), W * .1 - rd(k + i * 9) * W * .8, 52 + rd(k + 40) * 26 - ((q * 9 + rd(k)) % 1) * 46, 22, 0, .9); }); g.restore(); if (q > .4 && q < .62) E.shake = 9; } },
  tunnel(g, p, o, E){ const a = bell(p); g.save(); g.translate(E.W / 2, E.cy); for (let i = 9; i >= 0; i--) { const z = (i / 10 + p * 2.200) % 1, s = .06 + z * z * 2.300; g.globalAlpha = a * z; g.strokeStyle = i % 2 ? E.c : '#fff'; g.lineWidth = 3 + z * 16; g.beginPath(); g.ellipse(0, 0, 210 * s, 170 * s, 0, 0, TAU); g.stroke(); } g.restore(); g.globalAlpha = 1; },
  slash(g, p, o, E){ const n = o.n || 3; lit(g, () => { for (let i = 0; i < n; i++) { const s = i / n * .7, q = seg(p, s, s + .3); if (q <= 0 || q >= 1) continue; const t = E.T[i % E.T.length], r = (i % 2 ? .75 : -.75) + rd(i) * .5; g.save(); g.translate(t.x, t.y); g.rotate(r); g.globalAlpha = 1 - ei(q); const L = E.W * 1.500 * eo(seg(q, 0, .4)), h = 70 * (1 - q); g.drawImage(beamS(o.c || E.c), -L / 2, -h / 2, L, h); g.restore(); put(g, glow(o.c || E.c), t.x, t.y, 200 * (1 - q), 0, 1 - q); if (q < .3) E.shake = 7; } }); },
  meteor(g, p, o, E){ const n = Math.max(3, Math.round((o.n || 9) * E.q)), sp = ic(o.k); for (let i = 0; i < n; i++) { const s = i / n * .68, q = seg(p, s, s + .32); if (q <= 0 || q >= 1) continue; const t = E.T[i % E.T.length], tx = t.x + (rd(i) - .5) * 90, ty = t.y + (rd(i + 9) - .2) * 40, f = seg(q, 0, .6), z = (o.s || 74) * (.75 + rd(i + 3) * .5); if (f < 1) { const x = tx + (1 - f) * 150 * (o.dir || 1), y = ty - (1 - f) * E.H * .75; if (o.c !== 0) lit(g, () => { g.save(); g.translate(x, y); g.rotate(Math.atan2(E.H * .75, -150 * (o.dir || 1))); g.globalAlpha = .8; g.drawImage(beamS(o.c || E.c), -200, -z * .45, 200, z * .9); g.restore(); g.globalAlpha = 1; }); put(g, sp, x, y, z, q * 9 * (o.spin == null ? 1 : o.spin)); } else { const u = seg(q, .6, 1); lit(g, () => put(g, glow(o.c || E.c), tx, ty, 190 * eo(u), 0, 1 - u)); ring(g, tx, ty, 90 * eo(u), '#fff', 6 * (1 - u), 1 - u, .5); if (u < .4) E.shake = 6; } } },
  beam(g, p, o, E){ const a = bell(p) ** .4, w = (o.w || 150) * a * (1 + Math.sin(p * 90) * .07), T = o.all ? E.T : [{x:E.cx, y:E.cy}]; lit(g, () => T.forEach(t => { const x0 = o.top ? t.x : E.hx, y0 = o.top ? -40 : E.hy - 40, L = Math.hypot(t.x - x0, t.y - y0) + (o.top ? 60 : E.H * .5); g.save(); g.translate(x0, y0); g.rotate(Math.atan2(t.y - y0, t.x - x0)); g.globalAlpha = a; const ww = o.all ? w * .6 : w; g.drawImage(beamS(o.c || E.c), 0, -ww / 2, L * eo(seg(p, 0, .25)), ww); g.restore(); put(g, glow(o.c || E.c), x0, y0, w * 1.500, 0, a); put(g, glow(o.c || E.c), t.x, t.y, w * 1.700, p * 5, a); })); if (a > .6) E.shake = Math.max(E.shake, 4); },
  rings(g, p, o, E){ const n = o.n || 5, x = o.me ? E.hx : E.cx, y = o.me ? E.hy : E.cy; for (let i = 0; i < n; i++) { const q = (p * 1.600 + i / n) % 1; ring(g, x, y, 30 + q * E.W * .75, i % 2 ? '#fff' : o.c || E.c, 12 * (1 - q) + 2, (1 - q) * bell(p) ** .5, o.sq || 1); } },
  spiral(g, p, o, E){ const n = Math.round((o.n || 26) * E.q), sp = o.k ? ic(o.k) : null, a = bell(p) ** .5; const one = i => { const h = i / n, an = h * 9 + p * 14 + i, r = (o.r || 150) * (.25 + h * .9) * (.5 + bell(p) * .7), x = E.cx + Math.cos(an) * r, y = E.cy + 100 - h * 260 + Math.sin(an) * r * .3; sp && i % 2 ? put(g, sp, x, y, o.s || 40, an, a) : put(g, (o.soft ? soft : glow)(o.c || E.c), x, y, o.soft ? 130 : 34, 0, a * (o.soft ? .7 : .95)); }; if (sp || o.soft) for (let i = 0; i < n; i++) one(i); else lit(g, () => { for (let i = 0; i < n; i++) one(i); }); },
  bolts(g, p, o, E){ const n = o.n || 4, f = Math.floor(p * 22); lit(g, () => { for (let i = 0; i < n; i++) { if (rd(f * 7 + i) < .35) continue; const t = E.T[(i + f) % E.T.length]; let x = t.x + (rd(f + i * 3) - .5) * 160, y = -10; g.beginPath(); g.moveTo(x, y); for (let k = 1; k <= 8; k++) { x += (t.x - x) * (k / 8) + (rd(f * 13 + i * 31 + k) - .5) * 64 * (1 - k / 9); y = (t.y + 20) * k / 8; g.lineTo(x, y); } g.lineJoin = 'round'; g.globalAlpha = .55; g.strokeStyle = o.c || E.c; g.lineWidth = 17; g.stroke(); g.globalAlpha = 1; g.strokeStyle = '#fff'; g.lineWidth = 5; g.stroke(); put(g, glow(o.c || E.c), t.x, t.y + 10, 170, 0, .9); } }); E.shake = Math.max(E.shake, 4); },
  dome(g, p, o, E){ const a = seg(p, 0, .15) * (1 - seg(p, .88, 1)), r = Math.min(E.W * .47, 210) * (1 + .12 * (1 - eo(seg(p, 0, .3)))), x = E.cx, y = E.cy + 30; lit(g, () => put(g, soft(o.c || E.c), x, y, r * 2.500, 0, a * .8)); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); g.globalAlpha = a * .8; g.strokeStyle = '#fff'; g.lineWidth = 2.500; const s = 32; for (let j = -7; j < 8; j++) for (let i = -5; i < 6; i++) { const hx = x + i * s * 1.732 + (j % 2 ? s * .866 : 0), hy = y + j * s * 1.500, d = Math.hypot(hx - x, hy - y) / r; if (d > 1.100 || d > eo(p * 2.500) * 1.200) continue; g.globalAlpha = a * (.2 + .7 * Math.max(0, Math.sin(p * 12 - d * 5))); g.beginPath(); for (let k = 0; k < 6; k++) { const q = k * TAU / 6 + .5236; g.lineTo(hx + Math.cos(q) * s * .92, hy + Math.sin(q) * s * .92); } g.closePath(); g.stroke(); } g.restore(); ring(g, x, y, r, '#fff', 6, a); ring(g, x, y, r + 7, o.c || E.c, 7, a * .7); },
  bloom(g, p, o, E){ const a = bell(p) ** .4, ks = o.k.map(ic), n = Math.round((o.n || 24) * E.q); lit(g, () => E.T.forEach((t, i) => { g.globalAlpha = a * .42; const w = 95 * eo(seg(p, i * .06, i * .06 + .3)); g.save(); g.translate(t.x, 0); g.rotate(Math.PI / 2); g.drawImage(beamS(o.c || E.c), 0, -w / 2, t.y + 60, w); g.restore(); g.globalAlpha = 1; })); for (let i = 0; i < n; i++) { const q = (p * 1.250 + rd(i)) % 1, x = rd(i + 50) * E.W + Math.sin(q * 7 + i) * 24, y = E.H * (.95 - q * .95); put(g, ks[i % ks.length], x, y, 26 + rd(i + 7) * 34, Math.sin(q * 5 + i) * .6, bell(q) * a * 1.500); } },
  giant(g, p, o, E){ const n = o.n || 1, sp = ic(o.k), sz = o.s || 300; for (let i = 0; i < n; i++) { const q = seg(p, i / n, (i + 1) / n); if (q <= 0 || q >= 1 && i < n - 1) continue; const t = n > 1 ? E.T[i % E.T.length] : {x:E.cx, y:E.cy}, f = seg(q, 0, .38), u = seg(q, .38, 1), y = t.y - 40 - (1 - ei(f)) * E.H * .9, sq = u > 0 && u < .25 ? 1 - Math.sin(u * 4 * Math.PI) * .3 : 1, z = n > 1 ? sz * .62 : sz; lit(g, () => { if (u > 0) { put(g, glow(o.c || E.c), t.x, t.y + z * .2, z * 2.200 * eo(u), 0, 1 - u); put(g, rays('#FFFFFF', 18), t.x, t.y, z * 2.600 * eo(u), u, (1 - u) * .8); } }); put(g, sp, t.x, y + (1 - sq) * z * .3, z * (2 - sq), (o.rot || 0) * (1 - f), 1 - seg(u, .7, 1), z * sq * (sp.c ? sp.c.height / sp.c.width : 1)); if (u > 0) { ring(g, t.x, t.y + z * .3, z * 1.300 * eo(u), '#fff', 14 * (1 - u), 1 - u, .35); for (let k = 0; k < 10 * E.q; k++) { const an = rd(k + i) * TAU, d = z * .9 * eo(u); put(g, soft('#FFFFFF'), t.x + Math.cos(an) * d, t.y + z * .28 + Math.sin(an) * d * .3 - bell(u) * 40 * rd(k), 60, 0, (1 - u) * .8); } if (u < .3) E.shake = 14;  } } },
  wave(g, p, o, E){ const W = E.W, x = -W * .5 + eo(p) * W * 2.100, a = 1 - seg(p, .8, 1); [[o.c2 || '#BFE6FF', 46, 0, .55], [o.c || E.c, 14, 1.300, .75], ['#FFFFFF', 0, 2.500, .22]].forEach(([c, dx, ph, al], L) => { const top = E.cy - 165 + L * 52, X = x + dx - L * 34; g.globalAlpha = a * al; g.fillStyle = c; g.beginPath(); g.moveTo(-60, E.H); g.lineTo(-60, top + 70); for (let i = 0; i <= 14; i++) { const k = i / 14; g.lineTo(-60 + (X + 60) * k, top + 70 - Math.sin(k * k * 1.570) * 90 + Math.sin(k * 16 + p * 22 + ph) * 12); } g.bezierCurveTo(X + 80, top - 26, X + 112, top + 70, X + 38, top + 84); g.quadraticCurveTo(X + 10, top + 130, X + 60, E.H); g.closePath(); g.fill(); }); g.globalAlpha = 1; const n = Math.round(30 * E.q); for (let i = 0; i < n; i++) { const k = rd(i); put(g, o.k && i % 3 === 0 ? ic(o.k) : soft('#FFFFFF'), x + 60 - k * k * 230 + Math.cos(p * 24 + i) * 14, E.cy - 185 + rd(i + 8) * (90 + k * 260) + Math.sin(p * 20 + i) * 14, 40 + rd(i + 2) * 44, p * 6 + i, a); } if (p > .2 && p < .7) E.shake = 7; },
  fire(g, p, o, E){ const n = Math.round((o.n || 34) * E.q), a = bell(p) ** .4; lit(g, () => { for (let i = 0; i < n; i++) { const t = E.T[i % E.T.length], q = (p * 3 + rd(i)) % 1; put(g, glow(['#FF5A1E', '#FF9A2E', o.c || '#FFC93C'][i % 3]), t.x + (rd(i + 5) - .5) * 110 * (1 - q * .5), t.y + 70 - q * 190, 105 * (1 - q) + 12, 0, a * .75); } }); },
  smoke(g, p, o, E){ const n = Math.round((o.n || 22) * E.q), a = bell(p) ** .5; for (let i = 0; i < n; i++) { const q = (p * 1.400 + rd(i)) % 1; put(g, soft(o.c || '#F4F4FA'), rd(i + 3) * E.W + (o.dx || 0) * q, E.cy + 150 - q * 330, 130 + q * 150, 0, bell(q) * a * .9); } },
  works(g, p, o, E){ const n = o.n || 6, C = o.cs || ['#FF6FA0', '#FFD93C', '#7CE3F2', '#B79CFF', '#7FE0A8']; lit(g, () => { for (let i = 0; i < n; i++) { const q = seg(p, i / n * .7, i / n * .7 + .35); if (q <= 0 || q >= 1) continue; const x = E.W * (.15 + rd(i) * .7), y = E.H * (.14 + rd(i + 4) * .38), m = Math.round(18 * E.q) + 4, c = C[i % C.length]; put(g, glow(c), x, y, 200 * (1 - q), 0, 1 - q); for (let k = 0; k < m; k++) { const an = k / m * TAU, r = 125 * eo(q) * (k % 2 ? 1 : .62); put(g, glow(c), x + Math.cos(an) * r, y + Math.sin(an) * r + q * q * 50, 30 * (1 - q) + 5, 0, 1 - ei(q)); } } }); },
  fall(g, p, o, E){ const n = Math.round((o.n || 20) * E.q), ks = o.k.map(ic); for (let i = 0; i < n; i++) { const q = (p * 1.100 + rd(i)) % 1; put(g, ks[i % ks.length], ((rd(i + 20) + q * (o.dx || .15)) % 1.100) * E.W, -40 + q * (E.H + 80), o.s || 36, q * 7 + i, bell(p) ** .3); } },
  jaw(g, p, o, E){ const c = p < .45 ? 1 - eo(seg(p, .1, .45)) : p > .7 ? eo(seg(p, .7, 1)) : 0, w = E.W * 1.150; put(g, ic('jawT'), E.cx, E.cy - 70 - c * 330, w); put(g, ic('jawB'), E.cx, E.cy + 80 + c * 330, w); if (p > .42 && p < .56) { E.shake = 16; E.flash = Math.max(E.flash, .5 * (1 - seg(p, .42, .56))); } },
  dim(g, p, o, E){ g.globalAlpha = bell(p) ** .3 * (o.a || .85); g.fillStyle = o.c || '#06040E'; g.fillRect(0, 0, E.W, E.H); g.globalAlpha = 1; },
  hands(g, p, o, E){ const a = bell(p) ** .4; put(g, ic('clock'), E.cx, E.cy, 300 * eo(seg(p, 0, .25)), 0, a); g.save(); g.translate(E.cx, E.cy); g.globalAlpha = a; g.lineCap = 'round'; [[110, 12, -p * 26], [76, 16, -p * 5]].forEach(([l, w, r]) => { g.save(); g.rotate(r); g.strokeStyle = '#5A3EA8'; g.lineWidth = w; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -l); g.stroke(); g.restore(); }); g.restore(); g.globalAlpha = 1; },
};
/* ท่าของแต่ละตัว [ท่าย่อย, เริ่ม, จบ, ค่า]  c = สีหลัก  bg = สีฉาก */
const UX = {
  shin:{c:'#4E9BFF', bg:['#050A2E', '#1E4AA8'], s:[['tunnel', 0, .6], ['rush', .12, .72, {n:3}], ['bolts', .2, .8, {n:4}], ['slash', .66, 1, {n:4}]]},
  mag:{c:'#35E0F2', bg:['#0A0630', '#3A2A96'], s:[['spiral', 0, .8, {n:34}], ['rings', .05, .85, {n:6, sq:.4}], ['bolts', .3, .95, {n:6, c:'#9C7BFF'}], ['beam', .62, 1, {top:1, all:1, w:190}]]},
  pink:{c:'#FF7AB8', bg:['#5A1248', '#FF9CC6'], s:[['bloom', 0, 1, {k:['heart', 'flower', 'star'], n:34}], ['rings', .1, .8, {c:'#FFE36E', n:6}], ['rush', .3, .72, {dy:.2, c:'#FF9CC6'}], ['works', .55, 1, {n:6}]]},
  paris:{c:'#FF5A78', bg:['#1A1E5A', '#B8324E'], s:[['meteor', 0, .62, {k:'fist', n:9, s:120, spin:0}], ['slash', .3, .85, {n:7, c:'#FFFFFF'}], ['giant', .6, 1, {k:'fist', s:310}]]},
  berlin:{c:'#8FC0FF', bg:['#1E2436', '#6A7FA8'], s:[['giant', 0, .45, {k:'gear', s:330, rot:5}], ['dome', .3, 1], ['spiral', .3, .9, {k:'gear', n:20, s:54, r:190}]]},
  seoul:{c:'#59D8FF', bg:['#1A0A46', '#4E3AC8'], s:[['rings', 0, .8, {n:8, c:'#FF7AD0'}], ['beam', .15, .85, {all:1, w:170}], ['fall', 0, 1, {k:['note', 'star'], n:18}], ['works', .5, 1, {n:6}]]},
  steam:{c:'#FF8A3D', bg:['#1E0E10', '#8E2E16'], s:[['smoke', 0, 1, {n:20}], ['fire', .1, .95, {n:42}], ['rush', .28, .82, {n:1, c:'#FF6A1E'}], ['meteor', .5, 1, {k:'gear', n:7, c:'#FF6A1E'}]]},
  tube:{c:'#5C86FF', bg:['#0E1640', '#A81E30'], s:[['giant', 0, .55, {k:'sign', s:320, rot:4}], ['dome', .3, 1, {c:'#5C86FF'}], ['rings', .4, .95, {c:'#FF5A6A', n:5}]]},
  swiss:{c:'#8FE8D0', bg:['#1E5A7A', '#A8E4E0'], s:[['smoke', 0, .7, {c:'#FFFFFF', n:14, dx:80}], ['bloom', .1, 1, {k:['flower', 'snow', 'heart'], n:28, c:'#8FE8D0'}], ['rings', .3, .9, {c:'#FFFFFF', n:4}]]},
  gond:{c:'#FFB04E', bg:['#2A2A7A', '#FF8A6A'], s:[['spiral', 0, .75, {soft:1, c:'#FFE0B0', n:18, r:170}], ['giant', .25, .75, {k:'sun', s:300, rot:3}], ['bolts', .6, 1, {n:5, c:'#FFD23F'}], ['fall', 0, 1, {k:['star'], n:14}]]},
  lis:{c:'#FFD23F', bg:['#E0762E', '#FFE08A'], s:[['wave', 0, .6, {c:'#3EA8D8', c2:'#BFEFFF'}], ['bloom', .3, 1, {k:['sun', 'heart'], n:20, c:'#FFD23F'}], ['rings', .3, .95, {c:'#FFFFFF', n:5}]]},
  sf:{c:'#FF7A3D', bg:['#3A1A2E', '#E0703A'], s:[['meteor', 0, .5, {k:'bell', n:8, c:'#FFD23F'}], ['rush', .28, .8, {n:1, tilt:.42, c:'#FF7A3D'}], ['fire', .55, 1, {n:26}]]},
  nyc:{c:'#FFB02E', bg:['#0A0A1E', '#4A2A7A'], s:[['rush', 0, .72, {n:4, alt:1, c:'#FFB02E'}], ['slash', .3, .9, {n:6, c:'#FF4F9A'}], ['bolts', .6, 1, {n:4}]]},
  outb:{c:'#FF9A4E', bg:['#4A1E12', '#D8703A'], s:[['smoke', 0, 1, {c:'#E89A5E', n:24, dx:200}], ['spiral', .05, .8, {soft:1, c:'#F0A868', n:24, r:190}], ['rush', .3, .8, {n:2, alt:1}], ['slash', .6, 1, {n:4}]]},
  sky:{c:'#4EE09A', bg:['#0E3A3A', '#3AA88A'], s:[['rush', 0, .55, {n:1, tilt:-.35}], ['beam', .3, .85, {w:210}], ['slash', .6, 1, {n:5}]]},
  bkk:{c:'#FFC94E', bg:['#3A1432', '#C8803A'], s:[['rings', 0, .9, {n:5, sq:.35}], ['spiral', 0, .75, {k:'lotus', n:22, s:70, r:170}], ['beam', .4, .95, {top:1, all:1, w:180}], ['works', .5, 1, {n:6, cs:['#FFD23F', '#FF9A4E', '#FFF3C0']}]]},
  darj:{c:'#7FE08A', bg:['#1E4A3E', '#8EC8A0'], s:[['smoke', 0, 1, {n:26, dx:-120}], ['spiral', .05, .8, {k:'tea', n:26, s:56, r:180}], ['meteor', .45, 1, {k:'tea', n:9, s:90}]]},
  toy:{c:'#FF8FD0', bg:['#4A2AA8', '#FF9AC8'], s:[['meteor', 0, .62, {k:'gift', n:9, s:95, c:'#FFD23F'}], ['bloom', 0, 1, {k:['ball', 'star'], n:22}], ['works', .35, 1, {n:9}]]},
  dmu:{c:'#FF9A6A', bg:['#7A2A2A', '#FFC890'], s:[['giant', 0, .5, {k:'lunch', s:270}], ['bloom', .28, 1, {k:['heart', 'lunch'], n:24, c:'#FFC98A'}], ['smoke', .3, .95, {n:12}]]},
  mklong:{c:'#FF8FB0', bg:['#1E5A46', '#F0C85A'], s:[['giant', 0, .55, {k:'umb', s:330, rot:6}], ['bloom', .3, 1, {k:['tea', 'heart', 'umb'], n:24, c:'#FFE08A'}], ['rings', .35, .95, {c:'#FFFFFF', n:4}]]},
  mtn:{c:'#FFD23F', bg:['#1A1E3A', '#7A6A2E'], s:[['giant', 0, .62, {k:'hammer', n:3, s:300, rot:-1.500}], ['spiral', .3, .9, {k:'wrench', n:18, s:62}], ['bloom', .5, 1, {k:['heart', 'gear'], n:20, c:'#7FE0A8'}]]},
  hood:{c:'#FF8A3D', bg:['#3A1A0E', '#C8682A'], s:[['meteor', 0, .6, {k:'crate', n:7, s:125, spin:.4}], ['rush', .28, .8, {n:1}], ['dome', .5, 1, {c:'#FF8A3D'}]]},
  sib:{c:'#9CD8FF', bg:['#0E2A56', '#8EC4F0'], s:[['fall', 0, 1, {k:['snow'], n:26}], ['wave', .05, .62, {c:'#DDF0FF', c2:'#FFFFFF', k:'boulder'}], ['dome', .4, 1, {c:'#9CD8FF'}]]},
  mrt:{c:'#7A9CFF', bg:['#0A1030', '#2B4C9B'], s:[['tunnel', 0, .7], ['giant', .2, .68, {k:'shield', s:310}], ['dome', .45, 1]]},
  apt:{c:'#7CC0FF', bg:['#1E4A96', '#F0B08A'], s:[['meteor', 0, .4, {k:'plane', n:6, s:110, spin:0, dir:-1}], ['giant', .22, .7, {k:'bag', s:320, rot:2}], ['dome', .5, 1]]},
  /* บอส */
  rust:{c:'#FF7A3D', bg:['#2A0E06', '#8E3A16'], s:[['smoke', 0, 1, {c:'#C4703E', n:22, dx:120}], ['meteor', .1, .9, {k:'rust', n:14, s:90}], ['spiral', .3, 1, {soft:1, c:'#A8582E', n:16}]]},
  storm:{c:'#8FA8FF', bg:['#0E0E2A', '#3E4486'], s:[['spiral', 0, .9, {soft:1, c:'#7C78A8', n:24, r:200}], ['fall', 0, 1, {k:['drop'], n:26, dx:.4}], ['bolts', .2, 1, {n:7, c:'#FFE36E'}]]},
  dark:{c:'#9C7BFF', bg:['#04020C', '#1E1040'], s:[['dim', 0, .7, {a:.95}], ['beam', .3, .8, {w:120, c:'#8A2BE2'}], ['spiral', .2, 1, {n:30, c:'#7A3EF0'}], ['slash', .6, 1, {n:5, c:'#FF3B6A'}]]},
  croc:{c:'#5DE08A', bg:['#06281E', '#2E7A6A'], s:[['wave', 0, .5, {c:'#3E93B8', c2:'#8FD3F5'}], ['jaw', .3, 1]]},
  speaker:{c:'#FF5AA0', bg:['#1A0630', '#7A1E6A'], s:[['rings', 0, 1, {me:1, n:10}], ['rings', .1, .95, {n:7, c:'#7CE3F2'}], ['meteor', .2, .9, {k:'note', n:12, s:95}], ['bolts', .5, 1, {n:4}]]},
  flower:{c:'#C8E04E', bg:['#1E3A12', '#A83A6E'], s:[['smoke', 0, 1, {c:'#B8D83E', n:26}], ['spiral', 0, .9, {k:'flower', n:28, s:66, r:200}], ['bloom', .3, 1, {k:['flower'], n:18, c:'#B8E04E'}]]},
  robot:{c:'#5CE0FF', bg:['#0A1430', '#2E5A8E'], s:[['beam', 0, .55, {all:1, w:170, c:'#FF4F5E'}], ['bloom', .1, 1, {k:['soap'], n:30}], ['meteor', .4, 1, {k:'gear', n:12, s:80}]]},
  yeti:{c:'#BFE6FF', bg:['#0E2A56', '#9CC8F0'], s:[['fall', 0, 1, {k:['snow'], n:34, dx:.5}], ['wave', .1, .65, {c:'#CFE8FF', c2:'#FFFFFF', k:'boulder'}], ['meteor', .45, 1, {k:'boulder', n:9, s:130}]]},
  windup:{c:'#FFD23F', bg:['#2A0E3A', '#A82A4A'], s:[['meteor', 0, .8, {k:'soldier', n:14, s:100, spin:0, c:'#FF6F8A'}], ['spiral', .2, .9, {k:'gear', n:18, s:56, r:190}], ['rush', .5, 1, {n:2, alt:1}]]},
  delay:{c:'#B08AFF', bg:['#08041E', '#4A2A8E'], s:[['hands', 0, .85], ['rings', .1, .9, {n:6, c:'#FFD23F'}], ['spiral', .2, 1, {k:'clock', n:22, s:60, r:210}], ['bolts', .6, 1, {n:6, c:'#C79CFF'}]]},
};
/* ฉากหลังวาดครั้งเดียวต่อท่า */
function cineBg(u, W, H){ const k = mkC(Math.ceil(W / 2), Math.ceil(H / 2)), g = k.getContext('2d'); g.scale(.5, .5); const l = g.createLinearGradient(0, 0, 0, H); l.addColorStop(0, u.bg[0]); l.addColorStop(.75, u.bg[1]); l.addColorStop(1, u.bg[0]); g.fillStyle = l; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .55; g.drawImage(soft(u.c), W * .5 - W * .9, H * .36 - W * .9, W * 1.800, W * 1.800); g.globalAlpha = .4; for (let i = 0; i < 60; i++) g.drawImage(glow('#FFFFFF'), rd(i) * W, rd(i + 70) * H, 4 + rd(i + 9) * 12, 4 + rd(i + 9) * 12); return k; }
const cineNoise = (t, f0, f1, d, v) => { try { const ac = sndCtx(); if (!ac || !sndOn()) return; const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * d | 0, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length); n.buffer = b; const f = ac.createBiquadFilter(), q = ac.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(f0, ac.currentTime + t); f.frequency.exponentialRampToValueAtTime(f1, ac.currentTime + t + d); q.gain.value = v; n.connect(f); f.connect(q); q.connect(ac.destination); n.start(ac.currentTime + t); } catch(e){} };
const trainSpr = h => sprite('t' + h.id, SHAPES[h.shape](Object.assign({}, h.c, {e:'sharp', m:'grin'})) + (h.acc || ''), [-4, 4, 128, 88], 520);
function cineWarm(U){ U.forEach(u => { if (u.side) { frig(u.foe, 0); if (u.boss) { frig(u.foe, 1); UX[u.foe] && UX[u.foe].s.forEach(x => x[3] && x[3].k && [].concat(x[3].k).forEach(ic)); } } else { rig(u.h); trainSpr(u.h); UX[u.id].s.forEach(x => x[3] && x[3].k && [].concat(x[3].k).forEach(ic)); } }); }
/* ================= หุ่นเชิด: ตัวละครขยับทีละชิ้น =================
   แต่ละชิ้นเป็นรูปนิ่งที่แปลงไว้แล้ว เวลาขยับแค่หมุนและเลื่อน จึงเบากว่าขยับ SVG มาก */
const RIG = {}, PK = 3.100;
function rig(h){ const er = h.er || h.r, key = h.id + er; if (RIG[key]) return RIG[key]; const P = parts(h), r = RIG[key] = {h, er, p:{}, ok:false, sd:rd(h.id.charCodeAt(0) * 7 + h.id.charCodeAt(1)), tl:['shield', 'case', 'bell', 'barrel'].includes((h.k || {}).item || (h.cls === 'tank' ? 'shield' : '')) ? 0 : .85}; r.w = Promise.all(Object.keys(P).filter(k => P[k]).map(k => { const b = P[k].b, s = sprite('p' + key + k, P[k].s, b, Math.round(b[2] * (k === 'charm' ? 1 : k === 'bud' ? 1.600 : PK))); r.p[k] = {s, b}; return s.p; })).then(() => { r.ok = true; }); return r; }
/* ตัวป่วนมี 3 หน้า ปกติ กะพริบ เจ็บ */
let FFM = ''; const SOFTF = {cloud:1, storm:1, dark:1.300, leaf:1, weed:1.200, flower:.8, drop:.8, note:.7, ticket:.9, delay:.6, snow:.3, fish:.9, yeti:.35, croc:.25}, HOVER = {cloud:1, storm:1, note:1, ticket:1, bee:1, fish:1, dark:1, bolt:1, jack:.4};
function frig(k, rg){ const key = 'F' + k + (rg ? 1 : 0); if (RIG[key]) return RIG[key]; const b = [-26, -46, 172, 150], r = RIG[key] = {foe:k, rg, p:{}, ok:false, sd:rd(k.length * 13 + k.charCodeAt(1))}; r.w = Promise.all([['n', ''], ['b', 'blink'], ['x', 'hurt'], ['a', 'yell']].map(([n, m]) => { FFM = m; const s = sprite('q' + key + n, FA[k](rg).replace(/<circle[^>]*(cm-pulse|url\(#rgG\))[^>]*\/>/g, ''), b, 430); FFM = ''; r.p[n] = {s, b}; return s.p; })).then(() => { r.ok = true; }); return r; }
/* วางชิ้น หมุนรอบจุด (px,py) */
function limb(g, P, px, py, r, dx, dy, sx, sy){ if (!P || !P.s.c) return; g.save(); g.translate(px + (dx || 0), py + (dy || 0)); if (r) g.rotate(r); if (sx != null) g.scale(sx, sy == null ? 1 : sy); g.drawImage(P.s.c, P.b[0] - px, P.b[1] - py, P.b[2], P.b[3]); g.restore(); }
/* ชิ้นที่พลิ้ว ตัดเป็นแถบบางๆ แล้วไล่คลื่น  f(ระยะจากจุดยึด 0 ถึง 1) = เลื่อนข้าง */
function flow(g, P, y0, y1, f, n, lift){ if (!P || !P.s.c) return; const c = P.s.c, b = P.b; for (let i = 0; i < n; i++) { const a = i / n, y = b[1] + a * b[3], d = Math.max(0, Math.min(1, (y - y0) / (y1 - y0))); g.drawImage(c, 0, a * c.height, c.width, c.height / n, b[0] + f(d), y - (lift || 0) * d * d, b[2], b[3] / n + .7); } }
const SM = v => v * v * (3 - 2 * v), wob = (t, a, b, c) => Math.sin(t * a) * .5 + Math.sin(t * b + 1.300) * .3 + Math.sin(t * c + 2.100) * .2;
/* ท่าทางเล่นๆ ตอนยืนรอ แต่ละตัวสุ่มคนละจังหวะ */
const GEST = ['wave', 'hop', 'look', 'stretch', 'giggle', 'spin', 'tap'];
/* ข้อต่อทุกชิ้นไหลเข้าหาท่าใหม่ ไม่กระตุกตอนเปลี่ยนท่า  หัวกับชายผ้าตามมาช้ากว่าตัวเล็กน้อย */
const EASE = (Z, t, act, V, slow) => { if (!Z) return V; const o = Z.v, dt = Z.vt == null ? 1 : t - Z.vt; Z.vt = t; if (!o || dt <= 0 || dt > .4) { Z.v = V; Z.sp = {}; return V; } const k = act === 'atk' || act === 'hurt' ? 30 : 13, n = {}; Object.keys(V).forEach(i => { if (slow[i]) { const S = Z.sp, h = Math.min(dt, .034), w = slow[i]; let v = S[i] || 0, x = o[i]; for (let c = Math.min(4, Math.ceil(dt / .034)); c; c--) { v += ((V[i] - x) * w * w - v * w * 1.150) * h; x += v * h; } S[i] = v; n[i] = x; } else n[i] = o[i] + (V[i] - o[i]) * (1 - Math.exp(-k * dt)); }); return Z.v = n; };
function drawRig(g, R, t, act, q, Z){ /* วาดในพิกัด 120x110  act = ท่า  q = ความคืบหน้า */
  const s = R.sd, h = R.h, T = t * (.88 + s * .3) + s * 20, P = R.p, br = Math.sin(T * 2.500), br2 = Math.sin(T * 2.500 - .7), lag = Math.sin(T * 2.500 - 1.400); let hop = 0, lean = Math.sin(T * 1.100) * .018, hr = wob(T, 1.100, .47, 1.900) * .11, turn = wob(T, .62, .29, 1.130) * 1.100, aL = .06 + br2 * .1, aR = -.05 - br2 * .08, sx = 1 - br * .016, sy = 1 + br * .026, face = 'f0', legs = 0, lift = 0, glowA = 0, sweat = 0, iR = null, wd = wob(T, 1.700, .9, 2.700);
  const bk = (T * .31 + s) % 1; if (bk > .955 || (bk > .4 && bk < .425)) face = 'fb';
  if (!act) { const cy = 4.600 + s * 1.500, n = Math.floor(T / cy), u = (T / cy - n) * cy / 1.700; if (u < 1) { const G = GEST[Math.floor(rd(n * 3 + s * 90) * GEST.length)], e = SM(bell(u)); if (G === 'wave') { aL = 1.600 * e + Math.sin(u * 26) * .3 * e; face = 'fj'; hr += .12 * e; } else if (G === 'hop') { const v = (u * 2) % 1; hop = Math.sin(v * Math.PI) * 9; sy += (v < .12 || v > .88 ? -.08 : .04); aL += .7 * e; aR -= .5 * e; face = 'fj'; lift = hop * .5; } else if (G === 'look') { turn = Math.sin(u * Math.PI * 2) * 2.600; hr += Math.sin(u * Math.PI * 2) * .07; } else if (G === 'stretch') { aL = 1.850 * e; aR = -1.750 * e; sy += .06 * e; hr -= .08 * e; face = u > .25 && u < .8 ? 'fo' : face; } else if (G === 'giggle') { face = 'fj'; hop = Math.abs(Math.sin(u * 22)) * 2.200 * e; hr += Math.sin(u * 22) * .05; aL += .9 * e; } else if (G === 'spin') { aR = -1 * e; iR = -u * Math.PI * 4 * (u < 1 ? 1 : 0); hr += .1 * e; } else { legs = Math.abs(Math.sin(u * 16)) * 3.500 * e; hr += Math.sin(u * 16) * .06 * e; } } }
  else if (act === 'ready') { hop = Math.abs(Math.sin(T * 4.600)) * 3.600; aR = -.75 + Math.sin(T * 4.600) * .12; aL = .5 - Math.sin(T * 4.600) * .1; lean = .03; face = face === 'fb' ? 'fb' : 'fa'; turn = .8; lift = 2; glowA = .35; }
  else if (act === 'atk') { const w = q < .3 ? SM(q / .3) : 1, z = q < .3 ? 0 : q < .5 ? eo((q - .3) / .2) : 1, b = q > .62 ? SM((q - .62) / .38) : 0; aR = (-1.750 * w + 2.300 * z) * (1 - b); iR = (-1.500 * w + 2.900 * z) * (1 - b); aL = (.7 * w + .8 * z) * (1 - b); lean = (-.16 * w + .42 * z) * (1 - b); sy = 1 - .1 * w * (1 - z) + .08 * z * (1 - b); sx = 2 - sy; hop = bell(seg(q, .22, .7)) * 13; hr = (.12 * w - .26 * z) * (1 - b); face = 'fa'; lift = -7 * z * (1 - b); wd += z * 3 * (1 - b); legs = z * 4 * (1 - b); }
  else if (act === 'cast') { const w = SM(seg(q, 0, .28)), b = SM(seg(q, .8, 1)), e = w * (1 - b); aR = -1.700 * e + Math.sin(t * 16) * .07 * e; aL = 1.700 * e - Math.sin(t * 16) * .07 * e; iR = -.55 * e + Math.sin(t * 9) * .12 * e; hop = 9 * e + Math.sin(t * 7) * 1.500 * e; hr = -.1 * e; lift = 15 * e; glowA = e; face = q > .75 ? 'fj' : 'fa'; sy += .04 * e; wd += Math.sin(t * 13) * 1.300 * e; }
  else if (act === 'hurt') { const e = 1 - eo(q); lean = -.34 * e + Math.sin(q * 40) * .04 * e; aL = 1.500 * e; aR = -1.300 * e; hr = -.34 * e; iR = .5 * e; face = q < .85 ? 'fx' : 'f0'; hop = bell(q * 2) * 6; sweat = e; lift = 8 * e; sy = 1 - .08 * e; }
  else if (act === 'joy') { const v = (q * 2) % 1; hop = Math.sin(v * Math.PI) * 15; sy = v < .14 || v > .86 ? .9 : 1.050; aL = 1.750 + Math.sin(t * 18) * .22; aR = -1.650 - Math.sin(t * 18) * .22; iR = -.4 + Math.sin(t * 18) * .3; face = 'fj'; lift = 6; legs = 3 * Math.sin(v * Math.PI); hr = Math.sin(t * 9) * .1; }
  else if (act === 'down') { face = 'fx'; aL = .8; aR = -.6; hr = .2; }
  if (iR == null) iR = aR * .4 + lag * .04; ({hop, lean, hr, turn, aL, aR, sx, sy, legs, lift, glowA, iR, wd} = EASE(Z, t, act, {hop, lean, hr, turn, aL, aR, sx, sy, legs, lift, glowA, iR, wd}, {hr:17, lift:14, wd:11, iR:24}));
  let f0 = null, fA = 1; if (Z) { if (Z.fc !== face) { if (Z.fc && face !== 'fb' && Z.fc !== 'fb') { Z.fo = Z.fc; Z.ft = t; } Z.fc = face; } if (Z.fo && t - Z.ft < .13 && t >= Z.ft) { f0 = Z.fo; fA = (t - Z.ft) / .13; } }
  const er = R.er; if (h.r === 5) { lit(g, () => { g.save(); g.translate(60, 56); g.rotate(t * .28); g.globalAlpha = .3; g.drawImage(rays(h.k.aura, 12), -72, -72, 144, 144); g.restore(); g.globalAlpha = 1; put(g, soft(h.k.aura), 60, 58, 118 + br * 7, 0, .42); }); }
  if (glowA > 0) lit(g, () => put(g, glow(EL[HEL[h.id]].c), 60, 62, 120 * (1 + Math.sin(t * 12) * .05), 0, glowA * .6));
  /* รถคู่ใจ วิ่งดุ๊กดิ๊กข้างเท้า */
  const bx0 = h.r === 5 ? -4 : -6, by = h.r === 5 ? 62 : 64, z = h.r === 5 ? .46 : .41, bb = Math.abs(Math.sin(T * 5.200)) * 1.300, bj = act === 'joy' || act === 'cast' ? Math.abs(Math.sin(t * 9)) * 6 : 0; g.save(); g.translate(bx0 + 24 + Math.sin(T * 1.300) * 2.200, by + 38 - bb - bj); g.rotate(Math.sin(T * 5.200) * .022); g.scale(z * (1 + bb * .01), z * (1 - bb * .012)); limb(g, P.bud, 60, 84, 0, -60, -84); g.restore(); if (h.shape === 'steam' || h.shape === 'loco' || act) for (let i = 0; i < 3; i++) { const v = (T * .55 + i / 3) % 1; put(g, soft('#FFFFFF'), bx0 + 30 - v * 9 + Math.sin(v * 6 + i) * 3, by + 6 - v * 20 - bj, 7 + v * 16, 0, (1 - v) * .75); }
  g.save(); g.translate(60, 105 - hop); g.rotate(lean); g.scale(sx, sy); g.translate(-60, -105);
  if (P.wing) { const f = .82 + Math.sin(T * 5.500) * .2, y = -br * 1.200; [1, -1].forEach(k => { g.save(); g.translate(60 - k * 16, 66 + y); g.scale(k * f, 1); g.rotate(Math.sin(T * 5.500) * .09); g.translate(-44, -66); limb(g, P.wing, 44, 66, 0); g.restore(); }); }
  const wv = (d, a, sp) => (Math.sin(T * sp - d * 3.200) * a + wd * a * .8 + (aR < -1.500 ? 0 : 0)) * d * d; if (P.cape) flow(g, P.cape, 66, 108, d => wv(d, 6.500, 3.100) - lean * 34 * d, 16, lift * 1.200 + hop * .5); if (P.tail) flow(g, P.tail, 66, 98, d => wv(d, 6, 3.700) - lean * 26 * d, 13, lift + hop * .6);
  /* หัวส่วนหลัง */
  const HX0 = 60, HY = 67, hy = -br2 * 1.500, head = f => { g.save(); g.translate(HX0 + lean * 8, HY + hy); g.rotate(hr); g.translate(-HX0, -HY); f(); g.restore(); };
  head(() => { if (P.back) flow(g, P.back, 40, 84, d => (Math.sin(T * 2.800 - d * 2.600) * 3.600 + wd * 2.600 - hr * 26) * d - turn * .5, 14, lift * .9 + hop * .5); if (P.hoodB) limb(g, P.hoodB, 60, 40, 0, -turn * .5); });
  const st = legs; limb(g, P.legL, 52, 82, Math.sin(T * 1.100) * .02 + (act === 'atk' ? .22 * (st / 4) : 0), 0, -st * .9); limb(g, P.legR, 68, 82, act === 'atk' ? -.3 * (st / 4) : 0, 0, act === 'joy' ? -st : 0);
  limb(g, P.body, 60, 98, 0, turn * .25, 0, 1 + br * .012, 1 + br * .02); if (P.charm) { g.save(); g.translate(48.500 + turn * .2, 86); g.rotate(lag * .22 + wd * .16 - lean * 2); g.strokeStyle = '#A8700E'; g.lineWidth = .9; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 5); g.stroke(); const c = P.charm.s.c; if (c) g.drawImage(c, -5.600, 4, 11.200, 11.500); g.restore(); }
  const arm = () => { limb(g, P.armL, 46.500, 72, aL, turn * .3, -br * .5); { const cs = Math.cos(aR), sn = Math.sin(aR), hx = 73.500 + turn * .3 + 14 * cs - 18 * sn, hy2 = 72 - br * .5 + 14 * sn + 18 * cs; limb(g, P.item, 87.500, 90, R.tl + iR, hx - 87.500, hy2 - 90); } limb(g, P.armR, 73.500, 72, aR, turn * .3, -br * .5); }, over = act === 'atk' && q > .3 || act === 'hurt'; if (!over) arm();
  head(() => { limb(g, P.head, 60, 42, 0, 0, 0); if (f0) { const A0 = g.globalAlpha; g.globalAlpha = A0 * (1 - fA); limb(g, P[f0], 60, 48, 0, turn * 1.700, Math.abs(turn) * .15); g.globalAlpha = A0 * Math.max(.35, fA); limb(g, P[face], 60, 48, 0, turn * 1.700, Math.abs(turn) * .15); g.globalAlpha = A0; } else limb(g, P[face], 60, 48, 0, turn * 1.700, Math.abs(turn) * .15); const tp = P.top; if (tp && tp.s.c) { const c = tp.s.c, b = tp.b, n = 14; for (let i = 0; i < n; i++) { const a = i / n, y = b[1] + a * b[3], d = Math.max(0, (14 - y) / 58); g.drawImage(c, 0, a * c.height, c.width, c.height / n, b[0] + turn * .7 + (Math.sin(T * 2.600 - d * 2) * 5.500 + wd * 3.500 - hr * 30) * d * d, y + hop * .28 * d, b[2], b[3] / n + .7); } } });
  if (over) arm();
  if (act === 'atk' && q > .3 && q < .62) { const e = seg(q, .3, .62); lit(g, () => { g.globalAlpha = (1 - e) * .95; g.strokeStyle = '#fff'; g.lineWidth = 9 * (1 - e); g.beginPath(); g.arc(66, 62, 50, -2.300 + e * 1.100, -2.300 + 3.100 * eo(e)); g.stroke(); g.strokeStyle = EL[HEL[h.id]].c; g.lineWidth = 17 * (1 - e); g.globalAlpha = (1 - e) * .5; g.stroke(); g.globalAlpha = 1; }); }
  if (sweat > .05) { g.globalAlpha = sweat; g.fillStyle = '#8FD3F5'; [[24, 16], [96, 12], [100, 30]].forEach(([x, y], i) => { g.beginPath(); g.ellipse(x + (x > 60 ? 1 : -1) * (1 - sweat) * 12, y - (1 - sweat) * 7, 2, 3.200, i, 0, TAU); g.fill(); }); g.globalAlpha = 1; }
  g.restore(); if (er >= 5 || glowA > .5) lit(g, () => { for (let i = 0; i < 5; i++) { const v = (T * .28 + i / 5) % 1, a = i * 2.400 + T * .4; put(g, glow(i % 2 ? '#FFE36E' : EL[HEL[h.id]].c), 60 + Math.cos(a) * 50, 100 - v * 92, 9 * bell(v) + 1, 0, bell(v)); } });
}
function drawFoe(g, R, t, act, q, Z){ const k = R.foe, s = R.sd, T = t * (.9 + s * .3) + s * 30, hv = HOVER[k] || 0, sf = SOFTF[k] || 0, br = Math.sin(T * 2.700), bs = FOES[k].boss; let dy = hv ? Math.sin(T * 2.100) * 5 * hv - 4 * hv : 0, sx = 1 - br * .024, sy = 1 + br * .034, rot = wob(T, 1.300, .57, 2.100) * (hv ? .11 : .05), f = 'n', dx = wob(T, .8, .37, 1.700) * 3, am = 1; const bk = (T * .29 + s) % 1; if (bk > .95) f = 'b';
  const cy = 3.800 + s * 2, n = Math.floor(T / cy), u = (T / cy - n) * cy / 1.200; if (!act && u < 1) { const e = bell(u), G = Math.floor(rd(n + s * 50) * 4); if (G === 0) { dy -= Math.abs(Math.sin(u * Math.PI * 2)) * 10; sy += Math.cos(u * Math.PI * 4) * .06; } else if (G === 1) { rot += Math.sin(u * 20) * .1 * e; f = 'a'; } else if (G === 2) dx += Math.sin(u * Math.PI * 2) * 9; else { sx += .07 * e; sy -= .08 * e; } }
  if (act === 'atk') { const w = SM(seg(q, 0, .3)), z = eo(seg(q, .3, .52)), b = SM(seg(q, .6, 1)); sy = 1 - .2 * w * (1 - z) + .22 * z * (1 - b); sx = 1 + .16 * w * (1 - z) - .1 * z * (1 - b); rot = (-.15 * w + .28 * z) * (1 - b); dy = (-12 * w + 26 * z) * (1 - b); f = 'a'; am = 2; } else if (act === 'cast') { const e = SM(seg(q, 0, .3)) * (1 - seg(q, .85, 1)); sx = sy = 1 + .16 * e + Math.sin(t * 26) * .02 * e; dy -= 8 * e; f = 'a'; am = 2.500; } else if (act === 'hurt') { const e = 1 - eo(q); dx = Math.sin(q * 34) * 8 * e; rot = Math.sin(q * 26) * .16 * e; sy = 1 - .2 * e; sx = 1 + .16 * e; f = q < .85 ? 'x' : 'n'; am = 2; } else if (act === 'joy') { dy -= Math.abs(Math.sin(q * Math.PI * 3)) * 14; f = 'a'; } else if (act === 'down') f = 'x';
  ({dy, sx, sy, rot, dx, am} = EASE(Z, t, act, {dy, sx, sy, rot, dx, am}, {rot:20, sy:22}));
  if (R.rg) { dx += Math.sin(t * 34) * .9; lit(g, () => put(g, soft('#FF3B4E'), 60, 52, 150 + br * 12, 0, .5)); } if (!hv) { const c = 90; g.save(); g.translate(60 + dx, c + dy); } else { g.save(); g.translate(60 + dx, 52 + dy); } g.rotate(rot); g.scale(sx, sy); g.translate(-60, hv ? -52 : -90); const P = R.p[f].s.c ? R.p[f] : R.p.n;
  if (sf) { const c = P.s.c, b = P.b, N = 26; if (c) for (let i = 0; i < N; i++) { const a = i / N, y = b[1] + a * b[3], d = hv ? .4 + Math.abs(y - 50) / 60 : Math.max(0, (92 - y) / 90); g.drawImage(c, 0, a * c.height, c.width, c.height / N, b[0] + Math.sin(T * 3 - y * .055) * 2.300 * sf * d * am, y, b[2], b[3] / N + .35); } } else limb(g, P, 60, 90, 0); g.restore(); if (bs) lit(g, () => { for (let i = 0; i < 6; i++) { const v = (T * .24 + i / 6) % 1, a = i * 2.100; put(g, glow(EL[FOES[k].el].c), 60 + Math.cos(a + T * .3) * 62, 96 - v * 104, 10 * bell(v) + 1, 0, bell(v) * .9); } }); }
const drawAny = (g, R, t, act, q, Z) => R.foe ? drawFoe(g, R, t, act, q, Z) : drawRig(g, R, t, act, q, Z);
/* วางหุ่นในคัตซีน กล่องเดียวกับภาพนิ่งเดิม */
const pup = (g, R, x, y, w, r, a, t, act, q) => { if (!R || !R.ok || a <= .01) return; const k = w / 172; g.save(); g.translate(x, y); if (r) g.rotate(r); g.scale(k, k); g.translate(-60, R.foe ? -29 : -44); g.globalAlpha = 1; drawAny(g, R, t, act, q, R.cz || (R.cz = {})); g.restore(); };
/* ---------- หุ่นบนหน้าเว็บ: <span class="rg-pw" data-h> ---------- */
const PUPS = new Set(); let pRaf = 0, pSkip = 0, pTk = 0, pAcc = 0, pN = 0, pL = 0, pRes = 1, pD = 0; const BX = [-30, -44, 180, 160];
const pupH = (h, m) => `<span class="rg-bust rg-pw" data-h="${h.id}" data-m="${m || ''}"><canvas></canvas></span>`, pupF = (k, r) => `<span class="rg-bust rg-pw f" data-f="${k}" data-r="${r ? 1 : ''}"><canvas></canvas></span>`;
function pupMount(e){ if (e._p || !(HMAP[e.dataset.h] || FA[e.dataset.f])) return; const d = e.dataset, R0 = d.f ? frig(d.f, d.r ? 1 : 0) : rig(wEr(HMAP[d.h])); const p = e._p = {e, c:e.firstChild, R:R0, act:'', t0:0, dur:0, base:d.m || ''}; const w = Math.max(60, e.clientWidth || 100) * 1.500, k = Math.min(window.devicePixelRatio || 1, 2) * pRes; p.c.width = Math.round(w * k); p.c.height = Math.round(w * k * BX[3] / BX[2]); p.g = p.c.getContext('2d'); p.k = p.c.width / BX[2]; PUPS.add(p); if (window.IntersectionObserver) { pIO = pIO || new IntersectionObserver(L => L.forEach(x => { if (x.target._p) x.target._p.off = !x.isIntersecting; })); pIO.observe(e); } if (!pRaf) { pL = 0; pRaf = requestAnimationFrame(pLoop); } }
let pIO = null; const pupAct = (e, k, dur) => { const p = e && (e._p || (e.querySelector('.rg-pw') || {})._p); if (p) { p.act = k; p.t0 = performance.now(); p.dur = (dur || {atk:620, cast:1150, hurt:560, joy:1100}[k] || 600) / (BB ? bSpeed : 1); } };
function pLoop(ts){ pRaf = 0; if (!PUPS.size) return; pRaf = requestAnimationFrame(pLoop); if (document.hidden || cineOn) { pL = 0; return; } if (pL) { pAcc += Math.min(120, ts - pL); if (++pN === 40) { const a = pAcc / 40; pSkip = a > 42 ? 2 : a > 27 ? Math.max(1, pSkip) : a < 19 && pSkip ? pSkip - 1 : pSkip; if (a > 34) pRes = .7; pAcc = pN = 0; } } pL = ts; if (pSkip && ++pTk % (pSkip + 1)) return;
  /* ยืนเฉยๆ วาด 30 ภาพต่อวินาทีพอ ตอนออกท่าค่อยวาดเต็ม เครื่องจะไม่ร้อน */
  { let hot = 0; PUPS.forEach(p => { if (p.act && !p.off) hot = 1; }); if (!hot && ts - pD < 30) return; pD = ts; }
  PUPS.forEach(p => { if (!p.e.isConnected) { PUPS.delete(p); if (pIO) pIO.unobserve(p.e); return; } if (p.off || !p.R.ok) return; let a = p.act || p.base, q = 0; if (p.act) { q = (performance.now() - p.t0) / p.dur; if (q >= 1) { p.act = ''; a = p.base; q = 0; } } const g = p.g; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, p.c.width, p.c.height); g.setTransform(p.k, 0, 0, p.k, -BX[0] * p.k, -BX[1] * p.k); g.globalAlpha = 1; drawAny(g, p.R, ts / 1000, a, q, p); if (!p.on) { p.on = 1; p.c.style.opacity = 1; } }); }
let pMO = null; const pupWatch = () => { if (pMO) pMO.disconnect(); if (!RR) return; pMO = new MutationObserver(L => L.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.classList.contains('rg-pw')) pupMount(n); else n.querySelectorAll && n.querySelectorAll('.rg-pw').forEach(pupMount); } }))); pMO.observe(RR, {childList:true, subtree:true}); };
let cineOn = null; const CINT = {full:'คัตซีนเต็ม', short:'คัตซีนสั้น', off:'ไม่ดูคัตซีน'};
/* o = {id, hero, foe, rage, name, q, T:[หน่วยที่โดน], good, total, lv, short, done} */
async function cine(o){
  const u = UX[o.id], root = RR; if (!u || !root) return o.done(); const cv = document.createElement('canvas'); cv.className = 'rg-cine'; cv.setAttribute('aria-hidden', 'true'); root.appendChild(cv); root.classList.add('cine');
  const W = root.clientWidth, H = window.innerHeight, me = o.hero ? rig(o.hero) : frig(o.foe, o.rage ? 1 : 0), tr = o.hero ? trainSpr(o.hero) : trainSpr(HMAP.pink), TS = o.T.map(x => x.side ? frig(x.foe, x.rage ? 1 : 0) : rig(x.h)), need = [{p:me.w}, tr, ...TS.map(x => ({p:x.w}))]; u.s.forEach(x => x[3] && x[3].k && [].concat(x[3].k).forEach(k => need.push(ic(k))));
  let dead = 0, raf = 0, slow = 0, el = 0, D = 0; const fin = () => { if (dead) return; dead = 1; cancelAnimationFrame(raf); cineOn = null; cv.remove(); root.classList.remove('cine'); if (!slow && el > D * .9) cineQ = Math.min(1, cineQ + (cineQ < .5 ? .03 : .08)); try { localStorage.setItem('dutyRpgQ', cineQ.toFixed(2)); } catch(e){} if (RR === root) o.done(); }; cineOn = {fin};
  await Promise.race([Promise.all(need.map(s => s.p)), new Promise(r => setTimeout(r, 700))]); if (dead) return;
  D = o.short ? 1500 : 3600; let sc = 1, g = null; const size = () => { sc = cineQ > .85 ? Math.min(window.devicePixelRatio || 1, 1.5) : cineQ > .6 ? 1 : cineQ > .42 ? .72 : .55; cv.width = Math.round(W * sc); cv.height = Math.round(H * sc); g = cv.getContext('2d', {alpha:false}); }; size();
  const bg = cineBg(u, W, H), LM = 1 + ((o.lv || 1) - 1) * .1, A = o.short ? .2 : .33, Z = .86, font = getComputedStyle(root).getPropertyValue('--head') || 'sans-serif', hurt = !o.good, nT = o.T.length || 1;
  const E = {W, H, c:u.c, train:tr, q:cineQ, shake:0, flash:0, hx:W / 2, hy:H * (hurt ? .86 : .3), cx:W / 2, cy:H * (hurt ? .4 : .6)}; E.T = (o.T.length ? o.T : [0]).map((_, i) => ({x:W * (nT === 1 ? .5 : .2 + i * .6 / (nT - 1)), y:E.cy + (nT > 2 && i === 1 ? -36 : 16)}));
  const text = (t, x, y, z, fill, st, al, max) => { g.font = `800 ${z}px ${font}`; const w = g.measureText(t).width; if (w > max) { z = z * max / w; g.font = `800 ${z}px ${font}`; } g.textAlign = al; g.lineJoin = 'round'; g.lineWidth = z * .3; g.strokeStyle = st; g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y); };
  let last = 0, acc = 0, nf = 0, boom = 0, trf = ''; const sp = bSpeed > 1 ? 1.7 : 1; cineNoise(0, 300, 5000, .5, .12); rSfx(o.hero ? 'hi' : 'no');
  const frame = ts => { if (dead) return; if (!RR || RR !== root || !cv.isConnected) return fin(); if (!last) last = ts; const dt = Math.min(80, ts - last); last = ts; el += dt * sp; nf++; acc += dt; if (nf === 12) { const av = acc / 12; if (av > 24 && cineQ > .35) { cineQ = Math.max(.35, cineQ - (av > 45 ? .4 : av > 32 ? .25 : .15)); E.q = cineQ; if (++slow < 4) size(); } nf = acc = 0; }
    const p = el / D; if (p >= 1) return fin(); E.shake = 0; E.flash = 0; g.setTransform(sc, 0, 0, sc, 0, 0); g.globalAlpha = 1; g.drawImage(bg, 0, 0, W, H); const s = Math.max(W, H);
    if (p < A) { /* เปิดตัว */
      const q = p / A, en = eo(seg(q, 0, .34)), out = ei(seg(q, .86, 1)), hy = H * .43; lit(g, () => { if (E.q > .6) put(g, rays('#FFFFFF', 34), W / 2, hy, s * 1.500, q * .5, .34); put(g, rays(u.c, 16), W / 2, hy, s * 1.450, -q * .8, .75); }); put(g, circle(u.c), W / 2, hy + 40, W * 1.150 * eo(seg(q, .06, .5)), q * 1.700, .85); if (LM > 1.050) put(g, circle('#FFE36E'), W / 2, hy + 40, W * .8 * eo(seg(q, .1, .6)), -q * 2.400, .9);
      lit(g, () => { for (let i = 0; i < 26 * E.q * LM; i++) { const k = (rd(i) + q * 1.500) % 1, an = rd(i + 30) * TAU, r = (1 - k) * W * .8; put(g, glow(u.c), W / 2 + Math.cos(an) * r, hy + 30 + Math.sin(an) * r, 26 * k + 6, 0, k); } put(g, glow(u.c), W / 2, hy + 40, W * (.7 + Math.sin(q * 30) * .05) * en, 0, .75); });
      if (o.hero) put(g, tr, W * (1.500 - en * 1.150) - out * W, hy + W * .34, W * .62, 0, 1); const hw = W * (.98 + q * .1) * (1 + out * 1.500); pup(g, me, W / 2 + (1 - en) * W, hy, hw, 0, 1, el / 1000 + 3, q < .3 ? 'atk' : 'cast', q < .3 ? q / .3 : (q - .3) / .7 * .74);
      const ty = H * .755, tw = eo(seg(q, .14, .42)); g.save(); g.translate(W / 2, ty); g.rotate(-.05); g.fillStyle = '#0B0618'; g.globalAlpha = .78; g.fillRect(-W * .7 * tw, -50, W * 1.400 * tw, 100); g.globalAlpha = 1; g.fillStyle = u.c; g.fillRect(-W * .7 * tw, -54, W * 1.400 * tw, 5); g.fillRect(-W * .7 * tw, 49, W * 1.400 * tw, 5); if (tw > .1) { g.globalAlpha = tw; const z = 1 + (1 - tw) * 1.200; g.save(); g.scale(z, z); text(o.name, 0, 6, 42, '#fff', u.bg[0], 'center', W * .88); g.restore(); g.textAlign = 'center'; g.globalAlpha = seg(q, .35, .55); g.font = `600 17px ${font}`; g.fillStyle = '#FFF3C8'; g.fillText('“' + o.q + '”', 0, 36, W * .9); } g.restore(); g.globalAlpha = 1; if (q > .92) E.flash = seg(q, .92, 1) * .7; }
    else { /* ลงมือ */
      const q = (p - A) / (1 - A), k = seg(p, A, Z); lit(g, () => put(g, rays(u.c, 16), W / 2, E.cy, s * 1.450, p * 1.500, .3)); g.save(); g.translate(E.cx, E.cy + 78); g.scale(1, .36); put(g, circle(u.c), 0, 0, W * 1.080, p * 4, .6); g.restore(); const hit = Math.sin(el * .06) * 5 * bell(k), fade = hurt ? 1 : 1; o.T.forEach((x, i) => { const t = E.T[i], z = x.boss ? 285 : W * .42; put(g, soft('#000000'), t.x, t.y + z * .36, z * .9, 0, .5, z * .22); pup(g, TS[i], t.x + (hurt ? hit * (i % 2 ? 1 : -1) : 0), t.y - (hurt ? 0 : bell(k) * 16), z, hurt ? hit * .01 : 0, fade, el / 1000 + i, hurt ? (k > .12 ? 'hurt' : '') : (k > .3 ? 'joy' : ''), hurt ? ((k * 5 + i * .3) % 1) * .7 : (k * 3 + i * .2) % 1); });
      pup(g, me, E.hx, E.hy - (hurt ? 0 : 10), W * (hurt ? .6 : .64), 0, 1, el / 1000, p > .8 ? 'joy' : hurt ? 'atk' : 'cast', p > .8 ? (p - .8) * 5 % 1 : hurt ? (k * 3.200) % 1 : .3 + k * .45); E.lm = LM; g.save(); u.s.forEach(([n, a, b, op]) => { const r = seg(k, a, b); if (r > 0 && r < 1) PX[n](g, r, op || {}, E); }); g.restore(); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      if (p < A + .05) E.flash = Math.max(E.flash, .7 - (p - A) / .07); if (!boom && k > .3) { boom = 1; cineNoise(0, 2600, 60, .9, .3); } if (boom === 1 && k > .8) { boom = 2; cineNoise(0, 3600, 40, 1.100, .36); rSfx(hurt ? 'pop' : 'ok'); }
      if (p > .74) { const z = seg(p, .74, 1); lit(g, () => { put(g, glow(hurt ? u.c : '#FFE9A0'), E.cx, E.cy, W * 2.100 * eo(seg(z, 0, .5)) * LM, 0, (1 - ei(z)) * (hurt ? .55 : .28)); put(g, rays('#FFFFFF', 34), E.cx, E.cy, s * 1.500 * eo(z), z, (1 - z) * .42); for (let i = 0; i < 30 * E.q * LM; i++) { const an = rd(i + 3) * TAU, r = W * (.25 + rd(i + 60) * .75) * eo(z); put(g, glow(i % 3 ? u.c : '#FFE36E'), E.cx + Math.cos(an) * r, E.cy + Math.sin(an) * r + z * z * 90, 40 * (1 - z) + 6, 0, 1 - z); } }); for (let i = 0; i < 3; i++) ring(g, E.cx, E.cy, W * (.4 + i * .3) * eo(z), i % 2 ? u.c : '#fff', 16 * (1 - z), 1 - z); if (z < .5) E.shake = Math.max(E.shake, hurt ? 18 * (1 - z * 2) : 5); if (z < .16) E.flash = Math.max(E.flash, .5 - z * 3);
        if (o.total && z > .12) { const m = eo(seg(z, .12, .55)), pz = 1 + (1 - eo(seg(z, .12, .36))) * 1.600; g.save(); g.translate(W / 2, H * (hurt ? .63 : .82)); g.scale(pz, pz); text((hurt ? '' : '+') + Math.round(o.total * m).toLocaleString(), 0, 0, 68, hurt ? '#FFF3B0' : '#D8FFE4', hurt ? '#C0203E' : '#1E8A56', 'center', W * .9); g.font = `800 19px ${font}`; g.lineWidth = 6; g.strokeStyle = '#1A0E2E'; const w = hurt ? 'ความเสียหายรวม' : 'ฟื้นฟูรวม'; g.strokeText(w, 0, 30); g.fillStyle = '#fff'; g.fillText(w, 0, 30); g.restore(); } } }
    { const a = E.shake > .5 ? E.shake : 0, tr = a ? `translate(${(Math.sin(el * .9) * a).toFixed(1)}px,${(Math.cos(el * 1.100) * a).toFixed(1)}px) scale(1.090)` : 'none'; if (tr !== trf) cv.style.transform = trf = tr; } if (E.flash > .01) { g.globalAlpha = Math.min(1, E.flash); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; } g.font = `600 14px ${font}`; g.textAlign = 'right'; g.fillStyle = '#ffffffb0'; g.fillText('แตะเพื่อข้าม', W - 16, H - 18); raf = requestAnimationFrame(frame); };
  cv.onclick = () => { if (el > 250) fin(); }; raf = requestAnimationFrame(frame); }
/* ดูท่าจากหน้าตัวละคร ใช้ตัวป่วนเป็นหุ่นซ้อม */
function seeUlt(id){ if (cineOn) return; const h = HMAP[id], good = ['taunt', 'shieldAll', 'healAll', 'healLow', 'revive'].includes(h.u.t), s = R.own[id] ? stat(id, R.own[id].lv, R.own[id].cn, R.own[id].pr) : stat(id, 1, 0, 0); rSfx('tap'); cine({id, hero:wEr(h), name:h.u.n, q:h.q, good, lv:R.own[id] ? ulOf(id) : 1, T:good ? R.team.filter(x => R.own[x]).map(x => ({side:0, h:wEr(HMAP[x])})) : (h.u.t === 'nuke' || h.u.t === 'stun' ? ['rust'] : ['leaf', 'rock', 'pigeon']).map(k => ({side:1, foe:k, boss:FOES[k].boss})), total:good ? 0 : Math.round(s.at * (h.u.t === 'multi' ? .75 * h.u.v : h.u.t === 'nuke' ? h.u.v : h.u.v * 1.650)), done(){}}); }
/* ท่าไม้ตาย แยกตามแบบ */
function fxUlt(U, tt, noTint){
  const a = U.a, t = tt || (a.side ? {croc:'nuke', speaker:'aoeStun', storm:'aoeSlow', yeti:'aoeSlow', robot:'multi', windup:'boss'}[a.foe] || 'boss' : a.h.u.t), ds = [...U.ds], P = ds.map(fxPos).filter(Boolean), me = fxPos(a);
  const F = RR && RR.querySelector('.rg-field'); if (!F) return;
  const fw = F.clientWidth;
  const TC = {nuke:'#FFB36B88', multi:'#FF8FB888', aoe:'#C9A8FF88', boss:'#2E264099', aoeStun:'#FFF36E88', stun:'#FFF36E88', aoeSlow:'#9FCFF288', burnAll:'#FF8A3D88', taunt:'#FF5C7A66', shieldAll:'#7FB4FF88', healAll:'#7FE0A888', healLow:'#7FE0A888', revive:'#FFE36E99'}[t];
  if (TC && !noTint) fxAdd('rg-tint', 0, 0, '', 900, {'--c':TC});
  if (t === 'nuke') {
    const q = P[0]; if (!q) return;
    fxAdd('rg-fdash', -80, q.y, a.side ? '' : rBust(a.h), 700, {'--to':(fw + 160) + 'px'});
    fxT(() => { fxShake(2); fxBurst(q, '#FFD23F', 16, true); fxBurst(q, '#FF8A3D', 10, true); fxWord(q.x, q.y, 'ตูม!!', '#F27A1A'); }, 330);
  } else if (t === 'multi') {
    P.forEach((q, i) => fxT(() => { fxAdd('rg-slash', q.x, q.y, '', 400, {'--r':(i % 2 ? 35 : -35) + 'deg'}); fxBurst(q, '#FF8FA8', 5); }, i * 110));
    if (P[0]) fxWord(P[0].x, P[0].y, 'ฉึบ ฉึบ ฉึบ!', '#E5486B'); fxShake(1);
  } else if (t === 'aoe' || t === 'boss') {
    const cy = P.length ? P.reduce((s, q) => s + q.y, 0) / P.length : 100;
    fxAdd('rg-wave' + (a.side ? ' dark' : ''), fw / 2, cy, '', 800);
    P.forEach((q, i) => fxT(() => { fxAdd('rg-fdrop', q.x, q.y, a.side ? FXI.foe : FXI.star, 600); fxBurst(q, a.side ? '#7A5CD6' : '#FFD23F', 8); }, 120 + i * 90));
    fxT(() => { fxShake(a.side ? 2 : 1); if (P[1]) fxWord(P[1].x, P[1].y, a.side ? 'ตูมมม!' : 'วู้ม!', a.side ? '#5A3E9E' : '#8A5CD6'); }, 200);
  } else if (t === 'aoeStun' || t === 'stun') {
    F.classList.add('rg-flashf'); fxT(() => F.classList.remove('rg-flashf'), 500);
    P.forEach((q, i) => fxT(() => { fxAdd('rg-bolt', q.x, q.y - 40, FXI.bolt, 500); fxBurst(q, '#FFF36E', 10, true); fxAdd('rg-dizzy', q.x, q.y - 34, [0, 1, 2].map(j => `<i style="--j:${j}">${FXI.star}</i>`).join(''), 1300); }, i * 140));
    fxShake(2); if (P[0]) fxWord(P[0].x, P[0].y, t === 'stun' ? 'โป๊ก! มึน~' : 'เปรี้ยง!', '#C78A10');
  } else if (t === 'aoeSlow') {
    P.forEach((q, i) => fxT(() => { fxAdd('rg-mist', q.x - 30, q.y, FXI.cloud, 1100); fxAdd('rg-mist r', q.x + 20, q.y + 10, FXI.cloud, 1100); }, i * 100));
    if (P[1]) fxWord(P[1].x, P[1].y, 'ช้าลง~', '#3E82C9');
  } else if (t === 'burnAll') {
    P.forEach((q, i) => fxT(() => { for (let k = 0; k < 3; k++) fxAdd('rg-flame', q.x + (k - 1) * 18, q.y + 18, FXI.flame, 1000, {'--d':(k * .12) + 's'}); fxBurst(q, '#FF8A3D', 8); }, i * 100));
    fxShake(1); if (P[1]) fxWord(P[1].x, P[1].y, 'ร้อนนน!', '#E5602E');
  } else if (t === 'taunt') {
    if (me) { fxAdd('rg-bub big', me.x, me.y, '', 1200); fxWord(me.x, me.y, 'มาตีนี่!', '#7A1F48');
      alive(BB || {U:[]}, 1).forEach(u => { const q = fxPos(u); if (q) fxAdd('rg-arrow', q.x, q.y, '', 900, {'--dx':(me.x - q.x) + 'px', '--dy':(me.y - q.y) + 'px', '--r':(Math.atan2(me.y - q.y, me.x - q.x) * 180 / Math.PI) + 'deg'}); }); }
  } else if (t === 'shieldAll') {
    P.forEach((q, i) => fxT(() => fxAdd('rg-bub', q.x, q.y, '', 1200), i * 120)); if (me) fxWord(me.x, me.y, 'เกราะขึ้น!', '#3E7CC9');
  } else if (t === 'healAll' || t === 'healLow') {
    P.forEach((q, i) => fxT(() => { fxAdd('rg-fglow', q.x, q.y, '', 1100); for (let k = 0; k < (t === 'healLow' ? 6 : 4); k++) fxAdd('rg-up', q.x + (Math.random() * 50 - 25), q.y + 10, k % 2 ? FXI.heart : FXI.plus, 1100, {'--d':(k * .1) + 's'}); }, i * 110));
    if (t === 'healLow' && P[0]) fxAdd('rg-bigheart', P[0].x, P[0].y, FXI.heart, 1000);
    if (P[0]) fxWord(P[0].x, P[0].y, t === 'healLow' ? 'หายเจ็บแล้ว!' : 'ฟื้นฟู~', '#2EA66B');
  } else if (t === 'revive') {
    P.forEach((q, i) => fxT(() => { fxAdd('rg-fbeam', q.x, q.y, '', 1300); for (let k = 0; k < 3; k++) fxAdd('rg-feather', q.x + (k - 1) * 22, q.y - 70, FXI.feather, 1300, {'--d':(k * .18) + 's'}); fxAdd('rg-up', q.x, q.y, FXI.heart, 1100); }, i * 120));
    if (me) fxWord(me.x, me.y, 'ลุกขึ้นมาเถอะ!', '#E5508C');
  }
}

/* สกิลพิเศษ เอฟเฟกต์เบากว่าท่าไม้ตาย */
function fxS2(S){
  const a = S.a, K = SK2[a.id], P = [...S.ds].map(fxPos).filter(Boolean), p = fxPos(a), c = EL[a.el].c; if (!p) return; fxBurst(p, c, 6, true);
  if (K.hit) { const q = P[0]; if (!q) return; if (K.hit[0] > 1) fxUlt(S, 'multi', true); else { fxAdd('rg-pj big k-' + (a.cls === 'mag' ? 'mag' : 'atk'), p.x, p.y, FXI[a.cls === 'mag' ? 'mag' : 'star'], 380, {'--dx':(q.x - p.x) + 'px', '--dy':(q.y - p.y) + 'px', '--r':'0deg'}); fxT(() => { fxBurst(q, c, 12, true); fxWord(q.x, q.y, 'บูม!', c); fxShake(2); }, 340); } if (K.burn) fxT(() => [-1, 0, 1].forEach(k => fxAdd('rg-flame', q.x + k * 18, q.y + 18, FXI.flame, 900)), 360); if (K.stun) fxT(() => fxAdd('rg-bolt', q.x, q.y - 40, FXI.bolt, 500), 320); }
  else if (K.all) { fxUlt(S, K.burn ? 'burnAll' : K.slow ? 'aoeSlow' : K.stun ? 'aoeStun' : 'aoe', true); fxShake(1); }
  else if (K.heal || K.low) fxUlt(S, K.low ? 'healLow' : 'healAll', true); else fxUlt(S, 'taunt', true);
}
/* ---------- หอคอยท้าทาย + ตารางอันดับ ---------- */
let twTab = 'climb';
function rTower(){
  const body = rShell('หอคอยท้าทาย', rHome), left = twLeft(), nf = R.tw + 1;
  const floors = []; for (let f = nf + 3; f >= Math.max(1, nf - 3); f--) floors.push(f);
  body.innerHTML = `<div class="rg-filt"><button type="button" data-t="climb" class="${twTab === 'climb' ? 'on' : ''}">ปีนหอคอย</button><button type="button" data-t="rank" class="${twTab === 'rank' ? 'on' : ''}">อันดับเพื่อนๆ</button></div>
    ${twTab === 'climb' ? `<section class="rg-tower"><div class="rg-twtop">${ICN.tower}<b>ปีนสูงสุด ${R.tw} ชั้น</b><small>แพ้ได้อีกวันนี้ ${left}/${TW_TRY} ครั้ง · ชนะไม่เสียโควตา</small></div>
      <div class="rg-floors">${floors.map(f => { const I = towerInfo(f), rw = towerReward(f), st = f <= R.tw ? 'done' : f === nf ? 'now' : 'lock';
        return `<div class="rg-fl ${st}${I.boss ? ' boss' : ''}"><span class="no">${f}</span><div class="fz">${I.foes.map(k => `<i>${rFoeBust(k)}</i>`).join('')}</div><div class="rw">${st === 'done' ? 'ผ่านแล้ว' : `Lv.${I.L}<small>${rw.tik ? ICN.tik + rw.tik + ' ' : ''}${ICN.sh}${rw.sh} ${ICN.gem}${rw.gem}</small>`}</div></div>`; }).join('')}</div>
      <button type="button" class="rg-btn main big" data-go ${left > 0 ? '' : 'disabled'}>${left > 0 ? `ท้าชั้น ${nf}` : 'วันนี้แพ้ครบแล้ว พรุ่งนี้มาใหม่'}</button>
      <p class="rg-small" style="text-align:center">ชั้นที่ลงท้ายด้วย 5 ได้เศษดาวเพิ่ม ทุก 10 ชั้นเป็นบอส ได้ตั๋ว 1 ใบ</p></section>`
    : `<section class="rg-box"><h3>ใครปีนได้สูงสุด</h3><div class="rg-rank" id="rgRank"><p class="rg-small">กำลังโหลด...</p></div><p class="rg-small">อันดับจะอัปเดตทุกครั้งที่ผ่านชั้นใหม่ ต้องต่ออินเทอร์เน็ต</p></section>`}`;
  body.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { twTab = b.dataset.t; rSfx('tap'); rTower(); });
  const g = body.querySelector('[data-go]'); if (g) g.onclick = () => { if (!R.team.filter(id => R.own[id]).length) { rToast('จัดทีมก่อนนะ'); return; } rSfx('tap'); rBattle(towerInfo(nf)); };
  if (twTab === 'rank') loadRank();
}
function twEnd(win){
  const I = BB.info; BB = null; let rw = [], ups = [];
  if (win) { const f = I.f; if (f > R.tw) { R.tw = f; const r = towerReward(f); R.gem += r.gem; R.sh += r.sh; if (r.tik) R.tik += r.tik;
      rw.push('เพชร +' + r.gem, 'เศษดาว +' + r.sh); if (r.tik) rw.push('ตั๋ว +' + r.tik); rw.push(...lootX(I, 1)); pushRank(); }
    ups = teamXp(20 + I.L * 5); rw.push('ค่าประสบการณ์ +' + (20 + I.L * 5)); try { confettiBurst(); } catch(e){} rSfx('win'); }
  else { twLeft(); R.twd.n++; rSfx('no'); }
  rSave();
  const left = twLeft();
  const p = rPop(`<div class="rg-end ${win ? 'win' : 'lose'}"><b>${win ? `ผ่านชั้น ${I.f}!` : 'ยังไม่ผ่าน'}</b>${win ? '' : `<p>แพ้ได้อีกวันนี้ ${left} ครั้ง ลองอัปเลเวลหรือเลื่อนดาวก่อนนะ</p>`}
    <div class="rg-rws">${rw.concat(ups).map(t => `<span>${rEsc(t)}</span>`).join('')}</div>
    ${win ? '<button type="button" class="rg-btn main" data-n>ปีนชั้นถัดไป</button>' : left > 0 ? '<button type="button" class="rg-btn main" data-r>ลองอีกครั้ง</button>' : ''}<button type="button" class="rg-btn ghost" data-m>กลับหอคอย</button></div>`, 'end');
  const nb = p.querySelector('[data-n]'); if (nb) nb.onclick = () => { p.remove(); rBattle(towerInfo(R.tw + 1)); };
  const rb = p.querySelector('[data-r]'); if (rb) rb.onclick = () => { p.remove(); rBattle(towerInfo(I.f)); };
  p.querySelector('[data-m]').onclick = () => { p.remove(); rTower(); };
}
/* ตารางอันดับ: เอกสาร tower/{uid} ของใครของมัน */
async function pushRank(){
  const n = meName(); if (!n) return;
  try { const {X, db, uid} = await rfbReady(); await X.setDoc(X.doc(db, 'tower', uid), {n:n.slice(0, 40), f:R.tw, ts:Date.now()}); } catch(e) { console.warn('rank', e); }
}
async function loadRank(){
  const box = () => RR && RR.querySelector('#rgRank');
  try {
    if (R.tw) await pushRank();
    let c = null; try { c = JSON.parse(localStorage.getItem('dutyRk_tw')); } catch(e){} if (!c || !Array.isArray(c.L)) c = null;
    /* จำอันดับไว้ 20 นาที กันโควตาอ่านฟรีหมด ถ้าระบบกลางเต็มให้โชว์ล่าสุดที่เคยเห็น */
    if (!c || Math.abs(Date.now() - c.t) > 12e5) try { const {X, db} = await rfbReady(), L = []; (await X.getDocs(X.query(X.collection(db, 'tower'), X.orderBy('f', 'desc'), X.limit(36)))).forEach(d => { const v = d.data(); L.push([v.n, v.f]); }); c = {t:Date.now(), L}; try { localStorage.setItem('dutyRk_tw', JSON.stringify(c)); } catch(e){} } catch(e) { if (!c) throw e; }
    const best = {}; c.L.concat(R.tw && meName() ? [[meName(), R.tw]] : []).forEach(([n, f]) => { if (!best[n] || best[n] < f) best[n] = f; });
    const list = Object.entries(best).sort((a, b) => b[1] - a[1]).slice(0, 30), me = meName();
    if (!box()) return;
    box().innerHTML = list.length ? list.map(([n, f], i) => `<div class="rg-rk${n === me ? ' me' : ''}"><span class="p${i < 3 ? i + 1 : ''}">${i + 1}</span><b>${rEsc(n)}</b><em>ชั้น ${f}</em></div>`).join('') : '<p class="rg-small">ยังไม่มีใครปีน เป็นคนแรกเลย!</p>';
  } catch(e) { console.warn(e); if (box()) box().innerHTML = '<p class="rg-small">ต่ออินเทอร์เน็ตไม่ได้ ลองใหม่อีกครั้ง</p>'; }
}
/* ---------- ตู้กาชา + ฉากเปิดแบบจัดเต็ม ---------- */
const CAP_COL = {3:['#8EC5FF', '#3E7CC9'], 4:['#C9A8FF', '#7556C9'], 5:['#FFE36E', '#FF7AB0']};
function machineSvg(){
  const caps = [[38, 50, '#FF8FB8'], [58, 40, '#8EC5FF'], [78, 52, '#FFE36E'], [48, 66, '#C9A8FF'], [70, 68, '#7FE0B0'], [88, 38, '#FFB36B'], [30, 34, '#B9F0FF'], [64, 58, '#FF8FB8'], [84, 70, '#8EC5FF']];
  return `<svg viewBox="0 0 120 170" class="rg-mach"><ellipse cx="60" cy="164" rx="42" ry="5" fill="#00000033"/>
    <circle cx="60" cy="56" r="44" fill="#ffffff55" stroke="#fff" stroke-width="3"/>
    <g class="rg-caps">${caps.map(([x, y, c], i) => `<g class="rg-cap" style="--i:${i}"><circle cx="${x}" cy="${y}" r="10" fill="${c}"/><path d="M${x - 10} ${y} a10 10 0 0 0 20 0z" fill="#fff" opacity=".85"/><circle cx="${x - 4}" cy="${y - 4}" r="2.4" fill="#fff"/></g>`).join('')}</g>
    <path d="M24 34 a44 44 0 0 1 30 -20" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M22 92 H98 L104 160 H16z" fill="#FF8FB8" stroke="#C94C84" stroke-width="3"/><rect x="22" y="90" width="76" height="10" rx="4" fill="#FFB8D4"/>
    <text x="60" y="114" text-anchor="middle" font-size="10" font-weight="900" fill="#fff">รถไฟรอบโลก</text>
    <g class="rg-knob" style="transform-origin:46px 134px"><circle cx="46" cy="134" r="13" fill="#FFE36E" stroke="#C78A10" stroke-width="2.4"/><rect x="34" y="131" width="24" height="6" rx="3" fill="#C78A10"/></g>
    <rect x="70" y="124" width="22" height="22" rx="6" fill="#7A1F48"/><rect x="73" y="127" width="16" height="16" rx="4" fill="#3B1028"/></svg>`;
}
function capSvg(r){ const [a, b] = CAP_COL[r];
  return `<svg viewBox="0 0 100 100" class="rg-capbig r${r}"><defs><linearGradient id="cg${r}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <g class="rg-ctop"><path d="M10 50 a40 40 0 0 1 80 0z" fill="url(#cg${r})" stroke="#fff" stroke-width="3"/><circle cx="34" cy="30" r="7" fill="#fff" opacity=".7"/></g>
    <g class="rg-cbot"><path d="M10 50 a40 40 0 0 0 80 0z" fill="#fff" stroke="#fff" stroke-width="3"/><path d="M10 50 a40 40 0 0 0 80 0z" fill="${a}" opacity=".25"/></g><rect x="8" y="47" width="84" height="6" rx="3" fill="${b}"/></svg>`;
}
function rGacha(){
  const body = rShell('ตู้กาชา', rHome), B = BANNERS[0], five = HEROES.filter(h => h.r === 5);
  body.innerHTML = `<section class="rg-ban"><div class="rg-banart">${five.map((h, i) => `<div style="--i:${i}">${rBust(h)}</div>`).join('')}</div>
      <div class="rg-bant"><b>${rEsc(B.t)}</b><small>${rEsc(B.sub)} · 5 ดาว ${(RATE[5] * 100).toFixed(1)}% · 4 ดาว ${(RATE[4] * 100).toFixed(0)}%</small></div></section>
    <div class="rg-pity"><span>สุ่มไปแล้ว <b>${R.p5}</b> ครั้ง</span><i><em style="width:${R.p5 / RATE.hard * 100}%"></em></i><span>ครบ ${RATE.hard} ได้ 5 ดาวแน่นอน</span></div>
    <div class="rg-pulls"><button type="button" class="rg-btn main big" data-p="1">สุ่ม 1 ครั้ง<small>${R.tik >= 1 ? ICN.tik + ' 1 ใบ' : ICN.gem + ' ' + PULL_GEM}</small></button>
      <button type="button" class="rg-btn main big gold" data-p="10">สุ่ม 10 ครั้ง<small>${R.tik >= 10 ? ICN.tik + ' 10 ใบ' : `${R.tik ? ICN.tik + ' ' + R.tik + ' + ' : ''}${ICN.gem} ${Math.max(0, 10 - R.tik) * PULL_GEM}`}</small><em>การันตี 4 ดาว</em></button></div>
    <button type="button" class="rg-link" data-rate>ดูโอกาสได้แต่ละตัว</button>
    <div class="rg-grid sm">${HEROES.filter(h => h.r >= 4).map(h => `<div class="rg-gc${R.own[h.id] ? '' : ' no'}">${R.own[h.id] ? rCard(h) : `<div class="rg-sil">${rCard(h)}</div><span class="rg-q">?</span>`}</div>`).join('')}</div>`;
  body.querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    const n = +b.dataset.p; if (!canPull(n)) { rToast(`ตั๋วหรือเพชรไม่พอ ต้องใช้ ${n} ตั๋ว หรือเพชร ${n * PULL_GEM}`); rSfx('no'); return; }
    payPull(n); const res = Array.from({length:n}, pullOne); rSave(); rSfx('tap'); gachaShow(res);
  });
  body.querySelector('[data-rate]').onclick = () => rPop(`<div class="rg-ss"><h3>โอกาสที่จะได้</h3><p class="rg-small">5 ดาว ${(RATE[5] * 100).toFixed(1)}% (สุ่มครั้งที่ ${RATE.soft + 1} ขึ้นไปโอกาสเพิ่มทีละ 6%) · ครบ ${RATE.hard} ครั้งได้แน่นอน<br>4 ดาว ${(RATE[4] * 100).toFixed(0)}% · ทุก 10 ครั้งได้อย่างน้อย 1 ตัว<br>3 ดาว ส่วนที่เหลือ<br><br>ได้ตัวซ้ำ ตัวนั้นขึ้นดาวขั้น แรงขึ้นขั้นละ 8% สูงสุด 5 ขั้น เกินจากนั้นได้เศษดาวไว้เลื่อนดาว</p>
    ${[5, 4, 3].map(r => `<p class="rg-small"><b>${r} ดาว:</b> ${HEROES.filter(h => h.r === r).map(h => rEsc(h.n)).join(', ')}</p>`).join('')}<button type="button" class="rg-btn ghost" data-close>ปิด</button></div>`);
}
/* ฉากเปิด: กดปุ่มหมุน → แคปซูลหล่น → แตะเปิด → (5 ดาวมีฉากพิเศษ) → โชว์การ์ด */
function gachaShow(res){
  const best = Math.max(...res.map(x => HMAP[x.id].r));
  const ov = document.createElement('div'); ov.className = 'rg-gx'; RR.appendChild(ov);
  ov.innerHTML = `<div class="rg-sky">${Array.from({length:40}, (_, i) => `<i style="--x:${Math.random() * 100}%;--y:${Math.random() * 100}%;--d:${(Math.random() * 3).toFixed(2)}s"></i>`).join('')}</div>
    <div class="rg-gstage">${machineSvg()}<p class="rg-gtip">แตะหมุนปุ่มเลย!</p></div><button type="button" class="rg-skip">ข้าม</button>`;
  let phase = 0, done = false;
  const skip = () => { if (done) return; done = true; showCards(ov, res); };
  ov.querySelector('.rg-skip').onclick = e => { e.stopPropagation(); rSfx('tap'); skip(); };
  ov.querySelector('.rg-gstage').onclick = () => {
    if (phase !== 0) return; phase = 1; rSfx('spin');
    const st = ov.querySelector('.rg-gstage'); st.classList.add('turn'); ov.querySelector('.rg-gtip').textContent = '';
    setTimeout(() => {
      if (done) return;
      st.innerHTML = `<div class="rg-drop r${best}"><div class="rg-beam"></div>${capSvg(best)}</div><p class="rg-gtip">แตะแคปซูลเพื่อเปิด</p>`;
      ov.classList.add('glow' + best); rSfx('pop');
      st.querySelector('.rg-drop').onclick = () => {
        if (phase !== 1) return; phase = 2; const d = st.querySelector('.rg-drop'); d.classList.add('open'); rSfx('ok');
        setTimeout(() => { if (done) return; if (best === 5) fiveScene(ov, res.filter(x => HMAP[x.id].r === 5), 0, skip); else skip(); }, 650);
      };
    }, 1300);
  };
}
function fiveScene(ov, list, k, next){
  if (k >= list.length) { next(); return; }
  const h = HMAP[list[k].id]; ov.querySelectorAll('.rg-gstage').forEach(e => e.style.visibility = 'hidden'); ov.classList.add('flash'); try { sfx('win'); } catch(e){}
  const sc = document.createElement('div'); sc.className = 'rg-five';
  sc.innerHTML = `<div class="rg-rays5"></div><div class="rg-fall">${Array.from({length:14}, (_, i) => `<i style="--x:${Math.random() * 100}%;--d:${(Math.random() * 1.6).toFixed(2)}s;--s:${(.6 + Math.random() * .8).toFixed(2)}"></i>`).join('')}</div>
    <p class="rg-5t">5 ดาว!!</p><div class="rg-5art">${rBust(h)}</div><div class="rg-5n"><span class="rg-5s">★★★★★</span><b>${rEsc(h.n)}</b><small>“${rEsc(h.q)}”</small>${list[k].isNew ? '<em>NEW</em>' : ''}</div><p class="rg-gtip">แตะเพื่อไปต่อ</p>`;
  ov.appendChild(sc); setTimeout(() => ov.classList.remove('flash'), 500);
  setTimeout(() => { try { confettiBurst(); } catch(e){} }, 1400);
  setTimeout(() => { sc.onclick = () => { rSfx('tap'); sc.remove(); fiveScene(ov, list, k + 1, next); }; }, 1200);
}
function showCards(ov, res){
  ov.querySelectorAll('.rg-five,.rg-gstage,.rg-skip').forEach(e => e.remove()); ov.classList.remove('flash');
  const box = document.createElement('div'); box.className = 'rg-res' + (res.length > 1 ? ' ten' : '');
  box.innerHTML = `<div class="rg-rgrid">${res.map((x, i) => { const h = HMAP[x.id];
      return `<div class="rg-rc r${h.r}" style="--i:${i}"><div class="rg-flip"><div class="rg-back">${capSvg(h.r)}</div><div class="rg-front">${rCard(h, {lv:R.own[x.id].lv, cn:R.own[x.id].cn, er:erOf(x.id)})}</div></div><span class="rg-tag${x.isNew ? ' new' : ''}">${x.isNew ? 'NEW' : x.sh ? 'เศษดาว +' + x.sh : 'ดาวขั้น ★' + x.cn}</span></div>`; }).join('')}</div>
    <div class="rg-row"><button type="button" class="rg-btn main" data-again>สุ่มอีก ${res.length} ครั้ง</button><button type="button" class="rg-btn" data-back>เสร็จแล้ว</button></div>`;
  ov.appendChild(box);
  box.querySelectorAll('.rg-rc').forEach((c, i) => setTimeout(() => { c.classList.add('show'); if (c.classList.contains('r5') || c.classList.contains('r4')) rSfx('pop'); }, 220 + i * (res.length > 1 ? 160 : 0)));
  box.querySelector('[data-back]').onclick = () => { rSfx('tap'); ov.remove(); rGacha(); };
  box.querySelector('[data-again]').onclick = () => { const n = res.length; if (!canPull(n)) { rToast('ตั๋วหรือเพชรไม่พอแล้ว'); rSfx('no'); return; } payPull(n); const r2 = Array.from({length:n}, pullOne); rSave(); ov.remove(); rCur(); gachaShow(r2); };
}
/* ---------- เซฟข้ามเครื่อง (Firebase แพ็กเกจฟรี) ----------
   เอกสาร saves/{รหัสลับ} รหัสลับคิดจากรหัสพนักงาน + PIN จึงเปิดได้เฉพาะคนที่รู้ PIN */
const RFB_CONFIG = {apiKey:'AIzaSyD8S3pdhGmhB2PrT7kZKeXIdxoNbMKG0YE', authDomain:'duty-games.firebaseapp.com', projectId:'duty-games', storageBucket:'duty-games.firebasestorage.app', messagingSenderId:'121839324257', appId:'1:121839324257:web:5550b8c708d92322316e20'};
let rfb = null, rfbP = null, pushT = null;
function rfbReady(){
  if (rfb) return Promise.resolve(rfb);
  if (!rfbP) rfbP = new Promise((ok, no) => {
    const go = () => { try {
      const X = window.FBX, app = X.initializeApp(RFB_CONFIG, 'duty-rpg'), auth = X.getAuth(app), db = X.getFirestore(app);
      X.onAuthStateChanged(auth, u => { if (u) { rfb = {X, db, uid:u.uid}; ok(rfb); } }); X.signInAnonymously(auth).catch(no);
    } catch(e) { no(e); } };
    if (window.FBX) go(); else { const s = document.createElement('script'); s.src = 'games-fb.js?v=2'; s.onload = go; s.onerror = no; document.head.appendChild(s); }
  });
  return rfbP.catch(e => { rfbP = null; throw e; });
}
const meId = () => { try { return String(st.id || ''); } catch(e) { return ''; } };
const meName = () => { try { return String((ALL[st.id] || [])[1] || '').replace(/\s*\(TAS\)$/, '').trim(); } catch(e) { return ''; } };
async function saveId(pin){
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(meId() + '|' + pin + '|duty-rpg-v1'));
  return Array.from(new Uint8Array(buf)).slice(0, 18).map(b => b.toString(16).padStart(2, '0')).join('');
}
function cloudPushSoon(){ if (!R || !R.cloud) return; clearTimeout(pushT); pushT = setTimeout(cloudPush, 3000); }
async function cloudPush(){
  if (!R.cloud) return;
  try { const {X, db} = await rfbReady(); await X.setDoc(X.doc(db, 'saves', R.cloud.id), {d:JSON.stringify(R), ts:R.ts, n:meName().slice(0, 40)}); } catch(e) { console.warn('rpg save', e); }
}
async function cloudPull(){
  if (!R.cloud) return false;
  try { const {X, db} = await rfbReady(), s = await X.getDoc(X.doc(db, 'saves', R.cloud.id)); if (!s.exists()) return false;
    const d = s.data(); if (d.ts > R.ts + 1000) { const n = JSON.parse(d.d); n.cloud = R.cloud; R = n; fixSave(); try { localStorage.setItem(SKEY, JSON.stringify(R)); } catch(e){} return true; } } catch(e) { console.warn('rpg load', e); }
  return false;
}
function rCloud(){
  const body = rShell('เซฟข้ามเครื่อง', rHome), nm = meName();
  if (!meId()) { body.innerHTML = '<section class="rg-box"><p>เข้าสู่ระบบแอปด้วยชื่อตัวเองก่อนนะ</p></section>'; return; }
  body.innerHTML = R.cloud ? `<section class="rg-box"><h3>ผูกเซฟแล้ว</h3><p>เซฟของ <b>${rEsc(nm)}</b> เก็บไว้ออนไลน์ อัปเดตเองทุกครั้งที่เล่น</p><p class="rg-small">เปลี่ยนเครื่องเมื่อไหร่ เข้าเมนูนี้ แล้วใส่ PIN เดิม ตัวละครจะกลับมาครบ</p>
      <button type="button" class="rg-btn" data-now>บันทึกตอนนี้เลย</button><button type="button" class="rg-btn ghost" data-off>เลิกผูกเซฟในเครื่องนี้</button></section>`
    : `<section class="rg-box"><h3>ตั้ง PIN 4 หลัก</h3><p>เซฟจะผูกกับชื่อ <b>${rEsc(nm)}</b> และ PIN นี้ ถ้าเคยผูกจากเครื่องอื่น ใส่ PIN เดิมเพื่อดึงตัวละครกลับมา</p>
      <input class="rg-pin" id="rgPin" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••" aria-label="PIN 4 หลัก">
      <button type="button" class="rg-btn main" data-link>ผูกเซฟ</button><p class="rg-small">จำ PIN ไว้ให้ดี ถ้าลืม บอมกู้ให้ไม่ได้ ใช้แพ็กเกจฟรี ไม่มีค่าใช้จ่าย</p></section>`;
  const q = s => body.querySelector(s);
  if (q('[data-now]')) q('[data-now]').onclick = async () => { await cloudPush(); rToast('บันทึกแล้ว'); rSfx('ok'); };
  if (q('[data-off]')) q('[data-off]').onclick = () => { if (!confirm('เลิกผูกเซฟในเครื่องนี้ไหม? ข้อมูลออนไลน์ยังอยู่ ใส่ PIN เดิมผูกใหม่ได้')) return; R.cloud = null; rSave(); rCloud(); };
  if (q('#rgPin')) { const inp = q('#rgPin'); inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ''); };
    q('[data-link]').onclick = async () => {
      const pin = inp.value; if (!/^\d{4}$/.test(pin)) { rToast('ใส่ PIN ตัวเลข 4 หลัก'); return; }
      const b = q('[data-link]'); b.disabled = true; b.textContent = 'กำลังเชื่อม...';
      try {
        const id = await saveId(pin), {X, db} = await rfbReady(), ref = X.doc(db, 'saves', id), s = await X.getDoc(ref);
        if (s.exists()) {
          const old = JSON.parse(s.data().d), cnt = Object.keys(old.own || {}).length;
          if (confirm(`เจอเซฟเดิม มีตัวละคร ${cnt} ตัว ดึงมาใช้ในเครื่องนี้ไหม?\n(กด ยกเลิก ถ้าอยากใช้เซฟของเครื่องนี้ทับแทน)`)) { R = old; fixSave(); R.cloud = {id}; try { localStorage.setItem(SKEY, JSON.stringify(R)); } catch(e){} rToast('ดึงเซฟกลับมาแล้ว'); }
          else { R.cloud = {id}; await cloudPush(); rToast('ใช้เซฟเครื่องนี้แล้ว'); }
        } else { R.cloud = {id}; await cloudPush(); rToast('ผูกเซฟแล้ว'); }
        rSave(); rSfx('ok'); rCloud();
      } catch(e) { console.warn(e); rToast('ต่ออินเทอร์เน็ตไม่ได้ ลองใหม่อีกครั้ง'); b.disabled = false; b.textContent = 'ผูกเซฟ'; }
    };
  }
}
/* ---------- เปิดเกม ---------- */
window.openRpg = async function(){
  rgDefs(); rLoad(); energy();
  if (R.cloud) { try { await Promise.race([cloudPull(), new Promise(r => setTimeout(r, 2500))]); } catch(e){} }
  const lg = dailyLogin(), fr = fridayBonus(), gw = gameWins(); rSave(); rHome();
  const msg = [];
  if (lg) msg.push(`<div class="rg-day"><b>เข้าเกมวันที่ ${lg.day} ติดต่อกัน</b><span>${ICN.tik} +${lg.tik}</span>${lg.day === 7 ? '<small>ครบ 7 วัน รับโบนัส!</small>' : ''}</div>`);
  if (fr) msg.push(`<div class="rg-day"><b>เช็กเวลาเข้างานครบ ขอบคุณนะ</b><span>${ICN.tik} +${fr}</span></div>`);
  if (gw) msg.push(`<div class="rg-day"><b>ชนะเกมในห้องเกม</b><span>${ICN.gem} +${gw}</span></div>`);
  if (msg.length) { rSfx('ok'); rPop(`<div class="rg-ss"><h3>รางวัลวันนี้</h3>${msg.join('')}<button type="button" class="rg-btn main" data-close>เยี่ยม!</button></div>`); }
  gift5();
};
window.rpgTodayPending = () => { try { const s = JSON.parse(localStorage.getItem(SKEY) || 'null'); return !s || s.last !== dayKey(); } catch(e) { return true; } };
})();
(function(){ if (document.getElementById('rgCss')) return; const s = document.createElement('style'); s.id = 'rgCss'; s.textContent = `
.rg-root{position:fixed;inset:0;z-index:9100;overflow-y:auto;overflow-x:hidden;background:radial-gradient(120% 60% at 50% 0%,#FFE6F1,#FFF7EE 55%,#EEF4FF);color:#3B2340;padding-bottom:calc(28px + env(safe-area-inset-bottom));animation:gmIn .3s ease both;-webkit-tap-highlight-color:transparent}
.rg-root :where(button){font:inherit;color:inherit;cursor:pointer}
.rg-top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;background:#FFF4F8f7;box-shadow:0 1px 0 #F3C7D9}
.rg-top>b{font:800 17px var(--head,inherit);color:#7A1F48;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0}
.rg-x{width:38px;height:38px;border:0;border-radius:12px;background:#fff;box-shadow:0 2px 6px #C94C8422;display:grid;place-items:center;flex:none}.rg-x svg{width:20px;height:20px;color:#7A1F48}
.rg-cur{display:flex;gap:5px;flex:none}.rg-cur span{display:flex;align-items:center;gap:3px;background:#fff;border-radius:99px;padding:3px 8px 3px 4px;box-shadow:0 1px 4px #C94C841c;font-weight:800;font-size:12.5px}.rg-cur svg{width:18px;height:18px}
.rg-body{max-width:560px;margin:0 auto;padding:12px 14px}
.rg-hero{position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(160deg,#FF9CC6,#B79CF2 55%,#7FB4FF);padding:16px 14px 8px;color:#fff;box-shadow:0 10px 26px #B23F7833;cursor:pointer}
.rg-hero:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 20%,#ffffff55 0 2px,transparent 3px),radial-gradient(circle at 70% 30%,#ffffff66 0 1.6px,transparent 2.6px),radial-gradient(circle at 85% 70%,#ffffff55 0 2px,transparent 3px);background-size:90px 80px;animation:rgSkyMove 14s linear infinite}
.rg-logo{position:relative;text-align:center}.rg-logo b{display:block;font:900 30px/1.1 var(--head,inherit);text-shadow:0 3px 0 #B23F78,0 6px 14px #7A1F4866;letter-spacing:.5px}.rg-logo small{font-size:13px;opacity:.95}
.rg-stage{position:relative;display:flex;justify-content:center;align-items:flex-end;margin-top:6px;height:150px}
.rg-stage:after{content:"";position:absolute;left:8%;right:8%;bottom:6px;height:22px;border-radius:50%;background:#ffffff40}
.rg-hs{position:relative;width:34%;z-index:1;animation:rgPop .5s calc(var(--i)*.12s) both}.rg-hs:nth-child(2){width:40%;z-index:2}
.rg-hint{position:relative;display:block;text-align:center;font-size:12px;opacity:.9;margin-top:2px}
.rg-menu{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.rg-mb{position:relative;border:0;border-radius:18px;background:#fff;padding:12px;text-align:left;box-shadow:0 4px 14px #C94C8418;display:flex;flex-direction:column;gap:2px}
.rg-mb b{font:800 16px var(--head,inherit);color:#7A1F48}.rg-mb small{font-size:12px;color:#7B6475;line-height:1.35}
.rg-mb.big{padding:14px;min-height:96px}.rg-mb.big>span{font-size:22px;line-height:1;height:26px}.rg-mb.big>span svg{width:28px;height:28px}
.rg-mb.go{background:linear-gradient(150deg,#FFE3EF,#fff)}.rg-mb.rg-gacha{background:linear-gradient(150deg,#FFF1C2,#fff)}
.rg-mb:active,.rg-btn:active,.rg-gc:active{transform:scale(.97)}
.rg-dot{position:absolute;top:10px;right:10px;width:10px;height:10px;border-radius:50%;background:#FF4F7A;box-shadow:0 0 0 3px #FF4F7A33;}.rg-dot::after{content:'';position:absolute;inset:-7px;border-radius:50%;background:#FF4F7A44;animation:rgPulseDot 1.4s infinite}
.rg-note{font-size:12.5px;color:#7B6475;text-align:center;margin:14px 6px 0;line-height:1.5}
.rg-btn{border:0;border-radius:14px;padding:11px 14px;background:#fff;box-shadow:0 2px 8px #C94C841f;font-weight:800;color:#7A1F48;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px}
.rg-btn svg{width:18px;height:18px}.rg-btn.main{background:linear-gradient(180deg,#FF8FB8,#E5508C);color:#fff;box-shadow:0 4px 12px #E5508C55}.rg-btn.on{background:#7A1F48;color:#fff}
.rg-btn.ghost{background:transparent;box-shadow:none;color:#7B6475}.rg-btn[disabled]{opacity:.5}.rg-btn.gold{background:linear-gradient(180deg,#FFD25E,#F29A2E);box-shadow:0 4px 12px #F29A2E55}
.rg-btn.big{flex-direction:column;gap:2px;padding:12px;font-size:16px;position:relative}.rg-btn.big small{display:flex;align-items:center;gap:4px;font-size:12.5px;opacity:.95}
.rg-btn.big em{position:absolute;top:-9px;right:8px;background:#7A1F48;color:#fff;font-style:normal;font-size:10.5px;padding:2px 7px;border-radius:99px}
.rg-row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:10px}
.rg-box{background:#fff;border-radius:18px;padding:14px;box-shadow:0 4px 14px #C94C8414;margin-bottom:12px}.rg-box h3{margin:0 0 8px;font:800 16px var(--head,inherit);color:#7A1F48}.rg-box p{margin:0 0 8px;line-height:1.55;font-size:14px}
.rg-box.help h3{margin-top:12px}.rg-box.help h3:first-child{margin-top:0}
.rg-small{font-size:12.5px!important;color:#7B6475}
.rg-card,.rg-bust{display:block;width:100%;overflow:visible}
.rg-bust.flip{transform:scaleX(-1)}
/* ทีม */
.rg-team{background:#fff;border-radius:18px;padding:12px;box-shadow:0 4px 14px #C94C8414}.rg-team h3{margin:0 0 8px;font:800 15px var(--head,inherit);color:#7A1F48}
.rg-slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.rg-slot{position:relative;border:2px dashed #F3C7D9;border-radius:16px;background:#FFF7FA;padding:6px 4px 8px;display:flex;flex-direction:column;align-items:center;min-height:120px;justify-content:center}
.rg-slot.on{border:2px solid #E5508C;background:#FFE9F2;animation:rgWob 1s ease-in-out infinite}.rg-slot>span{font-size:30px;color:#E5A3C0}.rg-slot small{font-size:11.5px;font-weight:700;text-align:center;line-height:1.2}
.rg-slot i{position:absolute;top:4px;left:4px;font-style:normal;font-size:10px;color:#fff;padding:1px 6px;border-radius:99px}
.c-atk{background:#E5486B}.c-mag{background:#8A5CD6}.c-heal{background:#2EA66B}.c-tank{background:#3E7CC9}
.rg-pwt{font-size:12.5px;color:#7B6475;margin:8px 0 0;text-align:center}.rg-pwt b{color:#7A1F48}
.rg-filt{display:flex;gap:6px;overflow-x:auto;margin:12px 0 8px;padding-bottom:2px}.rg-filt button{border:0;border-radius:99px;padding:7px 13px;background:#fff;font-weight:700;font-size:13px;white-space:nowrap;box-shadow:0 1px 4px #C94C841c}.rg-filt .on{background:#7A1F48;color:#fff}
.rg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.rg-grid.sm{grid-template-columns:repeat(4,1fr);gap:7px;margin-top:14px}
.rg-gc{position:relative;border:0;background:none;padding:0;border-radius:12px}.rg-gc.in:after{content:"ในทีม";position:absolute;top:-7px;left:50%;transform:translateX(-50%);background:#7A1F48;color:#fff;font-size:10.5px;font-weight:800;padding:1px 8px;border-radius:99px}
.rg-sil{filter:grayscale(1) brightness(1.35) opacity(.45)}.rg-sil *{animation:none!important}
.rg-q{position:absolute;inset:0;display:grid;place-items:center;font:900 34px var(--head,inherit);color:#B9AFC8}
.rg-grid .rg-card *{animation-play-state:paused}
/* ป๊อปอัป */
.rg-pop{position:fixed;inset:0;z-index:40;background:#2A123266;display:flex;align-items:flex-end;justify-content:center;animation:gmIn .2s both}
.rg-popc{width:100%;max-width:520px;max-height:90vh;overflow-y:auto;background:#FFF9FB;border-radius:24px 24px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom));animation:rgUp .3s cubic-bezier(.2,.9,.3,1.2) both}
.rg-pop.end{align-items:center}.rg-pop.end .rg-popc{border-radius:24px;margin:16px;width:auto;min-width:280px}
.rg-det{text-align:center}.rg-dcard{width:58%;margin:0 auto}.rg-quote{font-style:italic;color:#7B6475;margin:8px 0}
.rg-xp{display:flex;align-items:center;gap:8px;font-weight:800;font-size:13px;margin:6px 0}.rg-xp i{flex:1;height:8px;border-radius:9px;background:#F3E3EC;overflow:hidden}.rg-xp b{display:block;height:100%;background:linear-gradient(90deg,#7FB4FF,#B79CF2)}
.rg-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}.rg-stats span{background:#fff;border-radius:12px;padding:6px 2px;font-size:11.5px;color:#7B6475;box-shadow:0 1px 4px #C94C8414}.rg-stats b{display:block;font-size:15px;color:#3B2340}
.rg-skill{background:#fff;border-radius:14px;padding:10px;text-align:left;display:flex;flex-direction:column;gap:6px;box-shadow:0 1px 4px #C94C8414}.rg-skill .ps{color:#2EA66B;font-size:13.5px}.rg-skill span{display:block;font-size:13px;line-height:1.35}.rg-skill span b{margin:0 4px}.rg-skill span small{display:block}.rg-skill i{font-style:normal;font-size:10.5px;font-weight:800;color:#fff;padding:1px 7px;border-radius:99px}.rg-skill .t1{background:#9AA4C2}.rg-skill .t2{background:#F2892E}.rg-skill .t3{background:#E5508C}.rg-skill small{color:#7B6475;font-size:12.5px}
.rg-ss{text-align:center}.rg-ss h3{margin:0 0 8px;font:800 18px var(--head,inherit);color:#7A1F48}.rg-ss p{font-size:13.5px;margin:6px 0}.rg-ss .rg-btn{width:100%;margin-top:8px}
.rg-ss b.ok{color:#2EA66B}.rg-ss b.bad{color:#E5486B}.rg-rw{color:#7B6475}
.rg-foes{display:flex;gap:8px;justify-content:center}.rg-foes>div{width:30%;background:#fff;border-radius:14px;padding:4px;box-shadow:0 1px 4px #C94C8414}.rg-foes small{font-size:11.5px;font-weight:700}
.rg-day{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;background:#fff;border-radius:14px;padding:10px 12px;margin:6px 0;box-shadow:0 1px 4px #C94C8414;text-align:left}.rg-day span{display:flex;align-items:center;gap:4px;font-weight:900;color:#E5508C}.rg-day span svg{width:22px}.rg-day small{width:100%;color:#7B6475}
/* แผนที่ */
.rg-chs{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px}.rg-chs button{border:0;border-radius:99px;padding:8px 14px;background:#fff;font-weight:800;box-shadow:0 1px 4px #C94C841c;white-space:nowrap}.rg-chs .on{background:#7A1F48;color:#fff}.rg-chs .lock{opacity:.45}.rg-chs .soon{opacity:.4}
.rg-map{border-radius:22px;padding:14px 10px 18px;background:linear-gradient(180deg,var(--a),var(--b));box-shadow:inset 0 0 0 2px #ffffff99}.rg-map h3{margin:0 0 6px;text-align:center;font:800 17px var(--head,inherit);color:#7A1F48}
.rg-path{position:relative;display:flex;flex-direction:column;gap:6px;padding:6px 0}
.rg-path:before{content:"";position:absolute;left:50%;top:20px;bottom:20px;width:8px;margin-left:-4px;border-radius:9px;background:repeating-linear-gradient(180deg,#C9B7D6 0 10px,transparent 10px 18px)}
.rg-node{position:relative;align-self:flex-start;margin-left:calc(var(--x) - 34px);width:68px;height:68px;border-radius:50%;border:4px solid #fff;background:linear-gradient(180deg,#FFB8D4,#E5508C);color:#fff;box-shadow:0 5px 12px #B23F7844;display:flex;flex-direction:column;align-items:center;justify-content:center}
.rg-node b{font:900 22px var(--head,inherit);line-height:1}.rg-node span{position:absolute;bottom:-14px;font-size:12px;color:#F2A93B;text-shadow:0 1px 0 #fff;letter-spacing:-1px;white-space:nowrap}
.rg-node.done{background:linear-gradient(180deg,#9FE0B8,#2EA66B)}.rg-node.lock{background:#D9D2E0;box-shadow:none}.rg-node.lock b{opacity:.6}
.rg-node.boss{width:86px;height:86px;margin-left:calc(var(--x) - 43px);background:linear-gradient(180deg,#6E6A90,#3B3756)}.rg-node.boss .rg-bust{width:70px}
.rg-node:not(.lock):not(.done){animation:rgBounce 1.6s ease-in-out infinite}
/* ต่อสู้ */
.rg-root.battle .rg-cur span:not(:last-child){display:none}
.rg-field{position:relative;border-radius:22px;padding:14px 8px 56px;background:radial-gradient(60px 22px at 18% 12%,#fff 60%,transparent 62%),radial-gradient(80px 26px at 78% 8%,#fff 60%,transparent 62%),linear-gradient(180deg,var(--a),var(--b));box-shadow:inset 0 0 0 2px #ffffffaa;overflow:hidden;min-height:470px}
.rg-field:before{content:"";position:absolute;left:0;right:0;bottom:0;height:46px;background:linear-gradient(180deg,transparent 0 8px,#C9C3D4 8px 12px,transparent 12px 26px,#C9C3D4 26px 30px,transparent 30px),repeating-linear-gradient(90deg,#B5793F 0 8px,transparent 8px 26px);opacity:.8}
.rg-field:after{content:"";position:absolute;left:-20%;right:-20%;bottom:40px;height:60px;background:radial-gradient(50% 100% at 50% 100%,#ffffff88,transparent);pointer-events:none}
.rg-field .rg-mid{margin:30px 0}
.rg-row2{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.rg-mid{text-align:center;margin:6px 0}.rg-vs{font:900 20px var(--head,inherit);color:#fff;text-shadow:0 2px 0 #C94C84;letter-spacing:2px}
.rg-u{position:relative;border:0;background:#ffffffb3;border-radius:16px;padding:4px 4px 6px;box-shadow:0 3px 10px #7A1F4818;display:flex;flex-direction:column;align-items:center;transition:opacity .4s,filter .4s}
.rg-u small{font-size:11px;font-weight:800;line-height:1.15;text-align:center;margin-top:2px}.rg-u small em{display:block;font-style:normal;font-weight:700;color:#7B6475;font-size:10px}
.rg-ua{width:100%}.rg-u.s1 .rg-ua{width:86%}.rg-u.boss{background:#ffe9c4cc}.rg-u.boss .rg-ua{width:100%}
.rg-bars{width:100%;display:flex;flex-direction:column;gap:3px;margin-top:2px}.rg-bars i{position:relative;display:block;height:7px;border-radius:9px;background:#00000018;overflow:hidden}
.rg-bars .hp b{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#3ED07F,#9BE86A);transition:width .45s}.rg-u.s1 .hp b{background:linear-gradient(90deg,#FF5C7A,#FF9F7A)}
.rg-bars .hp s{position:absolute;inset:0 auto 0 0;background:#ffffffcc;box-shadow:inset 0 0 0 1px #7FB4FF;transition:width .4s}
.rg-bars .ga{height:5px}.rg-bars .ga b{position:absolute;inset:0 auto 0 0;background:linear-gradient(90deg,#FFD23F,#FF8FB8);transition:width .4s}
.rg-st{position:absolute;top:2px;left:2px;right:2px;display:flex;flex-wrap:wrap;gap:2px;z-index:2}.rg-st i{font-style:normal;font-size:9.5px;font-weight:800;color:#fff;padding:0 5px;border-radius:99px;background:#7B6475}
.rg-st .stun{background:#B48A12}.rg-st .burn{background:#E5602E}.rg-st .slow{background:#3E82C9}.rg-st .taunt{background:#7A1F48}.rg-st .sh{background:#5DA9E9}
.rg-u.dead{opacity:.35;filter:grayscale(1)}.rg-u.dead *{animation:none!important}
.rg-u.rg-act{animation:rgActUp .45s ease}.rg-u.s1.rg-act{animation:rgActDn .45s ease}
.rg-u.hurt .rg-ua{animation:rgHurt .45s ease}
.rg-rdy{display:none;position:absolute;left:50%;bottom:-10px;transform:translateX(-50%);white-space:nowrap;font-size:10.5px;font-weight:900;color:#fff;background:#E5508C;padding:2px 8px;border-radius:99px;z-index:3;animation:rgBounce 1s infinite}

.rg-num{position:absolute;left:50%;top:30%;transform:translateX(-50%);font:900 18px var(--head,inherit);white-space:nowrap;pointer-events:none;z-index:5;animation:rgNum 1.1s ease-out both;text-shadow:0 2px 0 #fff,0 0 6px #fff}
.rg-num.out{color:#E5486B}.rg-num.in{color:#B23F78}.rg-num.crit{font-size:22px;color:#F27A1A}.rg-num.heal{color:#2EA66B}.rg-num.sh{color:#3E82C9;font-size:14px}.rg-num.st{color:#7A1F48;font-size:13px}.rg-num.burn{color:#E5602E;font-size:14px}
.rg-ctl{display:flex;gap:8px;justify-content:center;margin-top:10px}.rg-ctl .rg-btn{font-size:13px;min-height:40px}
.rg-fx{position:absolute;inset:0;pointer-events:none;z-index:30}
.rg-cut{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0 8px;background:#2A123270;animation:rgCutDim 1.3s ease both}
@keyframes rgCutDim{0%,100%{background:#2A123200}12%,85%{background:#2A123270}}
.rg-cutbg{position:absolute;left:-10%;right:-10%;top:32%;height:36%;background:linear-gradient(90deg,#FF8FB8,#B79CF2,#7FB4FF);transform:skewY(-6deg);animation:rgCutBg 1.3s ease both;box-shadow:0 0 30px #fff}
.rg-cut.s1 .rg-cutbg{background:linear-gradient(90deg,#3B3756,#6E6A90,#3B3756)}
.rg-cut.r5 .rg-cutart{width:60%}.rg-cut.r5 .rg-cutbg{top:24%;height:52%;background:linear-gradient(90deg,#FFE36E,#FF8FB8,#B79CF2,#7FE0FF,#FFE36E);background-size:200% 100%;animation:rgCutBg 1.3s ease both,rgRainbow 1s linear infinite}
.rg-cutart{position:relative;width:52%;flex:none;filter:drop-shadow(0 4px 10px #0004);animation:rgCutArt 1.3s cubic-bezier(.2,.9,.3,1.2) both}
.rg-cutt{position:relative;display:flex;flex-direction:column;animation:rgCutT 1.3s ease both}.rg-cutt b{font:900 24px/1.15 var(--head,inherit);color:#fff;-webkit-text-stroke:5px #7A1F48;paint-order:stroke fill;text-shadow:0 3px 0 #7A1F48}.rg-cutt small{color:#fff;font-size:12.5px;font-weight:700;-webkit-text-stroke:3px #7A1F48;paint-order:stroke fill}
.rg-end{text-align:center}.rg-end>b{display:block;font:900 30px var(--head,inherit);color:#E5508C;margin-bottom:6px}.rg-end.lose>b{color:#7B6475}
.rg-stars{display:flex;justify-content:center;gap:6px;margin-bottom:8px}.rg-stars span{font-size:40px;color:#E9DDE8;line-height:1}.rg-stars .on{color:#FFC93C;text-shadow:0 2px 0 #C78A10;animation:rgStar .5s calc(.3s + var(--i)*.25s) cubic-bezier(.2,.9,.3,1.6) both}
.rg-rws{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0 4px}.rg-rws span{background:#fff;border-radius:99px;padding:4px 10px;font-weight:800;font-size:13px;box-shadow:0 1px 4px #C94C8414}
.rg-end .rg-btn{width:100%;margin-top:8px}
/* ภารกิจ */
.rg-week{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}.rg-week span{display:flex;flex-direction:column;align-items:center;background:#F7F1F5;border-radius:12px;padding:6px 2px;font-size:10.5px;color:#7B6475}
.rg-week svg{width:22px;opacity:.4}.rg-week b{font-size:12px;color:#3B2340}.rg-week .got{background:#FFE3EF}.rg-week .got svg{opacity:1}.rg-week .big{background:#FFF1C2}
.rg-mis{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #F3E3EC}.rg-mis>div{flex:1}.rg-mis b{font-size:14px}.rg-mis i{display:block;height:7px;border-radius:9px;background:#F3E3EC;overflow:hidden;margin:4px 0 2px}.rg-mis em{display:block;height:100%;background:linear-gradient(90deg,#FF8FB8,#FFD23F)}.rg-mis small{font-size:11.5px;color:#7B6475}
.rg-mis .rg-btn{min-width:80px;font-size:13px}.rg-mis.got{opacity:.6}
/* กาชา */
.rg-ban{position:relative;border-radius:24px;overflow:hidden;background:radial-gradient(120% 90% at 50% 10%,#5A3E9E,#22163E);padding:16px 10px 12px;color:#fff;box-shadow:0 10px 24px #22163E55}
.rg-ban:before{content:"";position:absolute;inset:0;background:radial-gradient(circle,#fff 0 1px,transparent 2px);background-size:34px 30px;opacity:.5;animation:rgSkyMove 20s linear infinite}
.rg-banart{position:relative;display:flex;justify-content:center;align-items:flex-end;height:150px}.rg-banart>div{width:34%;animation:rgFloat 3s calc(var(--i)*-.8s) ease-in-out infinite}.rg-banart>div:nth-child(2){width:40%;z-index:1}
.rg-bant{position:relative;text-align:center}.rg-bant b{display:block;font:900 22px var(--head,inherit);color:#FFE36E;text-shadow:0 2px 0 #B23F78}.rg-bant small{font-size:12px;opacity:.9}
.rg-pity{display:flex;align-items:center;gap:8px;font-size:12px;color:#7B6475;margin:12px 0}.rg-pity i{flex:1;height:8px;border-radius:9px;background:#F3E3EC;overflow:hidden}.rg-pity em{display:block;height:100%;background:linear-gradient(90deg,#FFE36E,#FF8FB8,#B79CF2)}.rg-pity b{color:#7A1F48}
.rg-pulls{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.rg-link{display:block;margin:10px auto 0;border:0;background:none;color:#B23F78;font-weight:700;text-decoration:underline;font-size:13px}
.rg-gx{position:fixed;inset:0;z-index:50;background:radial-gradient(120% 80% at 50% 20%,#4A2E7E,#140A26);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;color:#fff;animation:gmIn .3s both}
.rg-sky{position:absolute;inset:0}.rg-sky i{position:absolute;left:var(--x);top:var(--y);width:3px;height:3px;border-radius:50%;background:#fff;animation:rgTwk 2.4s var(--d) ease-in-out infinite}
.rg-gstage{position:relative;width:min(70vw,300px);text-align:center;cursor:pointer}
.rg-mach{width:100%;filter:drop-shadow(0 10px 30px #FF8FB866)}.rg-cap{animation:rgJiggle 2s calc(var(--i)*-.2s) ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.rg-gstage.turn .rg-mach{animation:rgShake .25s linear infinite}.rg-gstage.turn .rg-knob{animation:cmSpin .5s linear infinite}.rg-gstage.turn .rg-cap{animation:rgRattle .2s linear infinite}
.rg-gtip{font-weight:800;margin-top:10px;animation:rgBounce 1.2s infinite;text-shadow:0 2px 6px #000}
.rg-drop{position:relative;width:62%;margin:0 auto;animation:rgDrop .9s cubic-bezier(.3,1.4,.5,1) both}
.rg-capbig{position:relative;width:100%;overflow:visible;filter:drop-shadow(0 0 18px #fff8);animation:rgWob 1s ease-in-out infinite .9s}
.rg-capbig.r4{filter:drop-shadow(0 0 22px #C9A8FF)}.rg-capbig.r5{filter:drop-shadow(0 0 30px #FFE36E) drop-shadow(0 0 50px #FF8FB8)}
.rg-beam{position:absolute;left:-80%;top:50%;width:260%;aspect-ratio:1;margin-top:-130%;background:conic-gradient(from 0deg,transparent 0 8%,#ffffff33 10% 14%,transparent 16% 33%,#ffffff33 35% 39%,transparent 41% 58%,#ffffff33 60% 64%,transparent 66% 83%,#ffffff33 85% 89%,transparent 91%);border-radius:50%;animation:cmSpin 6s linear infinite}
.rg-drop.r4 .rg-beam{background:conic-gradient(from 0deg,transparent 0 8%,#C9A8FF66 10% 14%,transparent 16% 33%,#C9A8FF66 35% 39%,transparent 41% 58%,#C9A8FF66 60% 64%,transparent 66% 83%,#C9A8FF66 85% 89%,transparent 91%)}
.rg-drop.r5 .rg-beam{background:conic-gradient(#FFE36E99,#FF8FB899,#B79CF299,#7FE0FF99,#9BE86A99,#FFE36E99);-webkit-mask:repeating-conic-gradient(#000 0 6deg,transparent 6deg 20deg);mask:repeating-conic-gradient(#000 0 6deg,transparent 6deg 20deg);animation-duration:3s}
.rg-gx.glow4{background:radial-gradient(120% 80% at 50% 40%,#6C4AB8,#1A0E33)}.rg-gx.glow5{background:radial-gradient(120% 80% at 50% 40%,#B2558E,#2A0E30);animation:rgHue 3s linear infinite}
.rg-drop.open .rg-ctop{animation:rgOpenT .6s ease-in both}.rg-drop.open .rg-cbot{animation:rgOpenB .6s ease-in both}.rg-drop.open .rg-capbig{animation:none}
.rg-gx.flash:after{content:"";position:absolute;inset:0;background:#fff;animation:rgFlash .6s ease-out both;z-index:9}
.rg-skip{position:absolute;top:calc(12px + env(safe-area-inset-top));right:12px;border:0;border-radius:99px;padding:8px 14px;background:#ffffff26;color:#fff;font-weight:800;z-index:10}
.rg-five{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:5;cursor:pointer}
.rg-rays5{position:absolute;left:50%;top:44%;width:180vmax;height:180vmax;transform:translate(-50%,-50%);background:repeating-conic-gradient(#FFE36E55 0 5deg,transparent 5deg 15deg,#FF8FB855 15deg 20deg,transparent 20deg 30deg,#7FE0FF55 30deg 35deg,transparent 35deg 45deg);animation:cmSpin 10s linear infinite;border-radius:50%}
.rg-fall i{position:absolute;top:-10%;left:var(--x);width:3px;height:60px;background:linear-gradient(180deg,transparent,#fff);transform:rotate(20deg) scale(var(--s));animation:rgFall 1.4s var(--d) linear infinite;border-radius:3px}
.rg-5t{position:relative;font:900 44px var(--head,inherit);margin:0;background:linear-gradient(90deg,#FFE36E,#FF8FB8,#B79CF2,#7FE0FF,#FFE36E);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rgBig .6s cubic-bezier(.2,.9,.3,1.6) both,rgRainbow 1.5s linear infinite;filter:drop-shadow(0 3px 0 #7A1F48)}
.rg-5art{position:relative;width:min(70vw,300px);animation:rgReveal 1.6s ease both;filter:drop-shadow(0 0 24px #FFE36E)}
.rg-5n{position:relative;text-align:center;animation:rgUp .5s 1.2s both}.rg-5n b{display:block;font:900 26px var(--head,inherit);color:#fff;text-shadow:0 2px 0 #B23F78}.rg-5n small{display:block;font-size:14px;opacity:.95;margin-top:4px}
.rg-5s{display:block;color:#FFD23F;font-size:22px;letter-spacing:3px;text-shadow:0 0 10px #FFD23F}.rg-5n em{display:inline-block;margin-top:6px;background:#FF4F7A;color:#fff;font-style:normal;font-weight:900;padding:2px 10px;border-radius:99px;font-size:12px}
.rg-five .rg-gtip{position:relative;animation-delay:1.4s}
.rg-res{position:relative;width:100%;max-width:560px;padding:16px;max-height:100%;overflow-y:auto}
.rg-rgrid{display:grid;grid-template-columns:repeat(1,1fr);gap:8px;width:60%;margin:0 auto}.rg-res.ten .rg-rgrid{grid-template-columns:repeat(5,1fr);width:100%}
@media (max-width:430px){.rg-res.ten .rg-rgrid{grid-template-columns:repeat(4,1fr)}}
.rg-rc{position:relative;perspective:600px;opacity:0}.rg-rc.show{opacity:1}
.rg-flip{position:relative;transform-style:preserve-3d;transition:transform .5s}.rg-rc.show .rg-flip{transform:rotateY(180deg)}
.rg-back,.rg-front{backface-visibility:hidden;-webkit-backface-visibility:hidden}.rg-back{position:absolute;inset:0;display:grid;place-items:center}.rg-back svg{width:80%}.rg-front{transform:rotateY(180deg)}
.rg-rc.r5.show{animation:rgBig .5s .3s both}.rg-rc.r5 .rg-front{filter:drop-shadow(0 0 10px #FFE36E)}.rg-rc.r4 .rg-front{filter:drop-shadow(0 0 6px #C9A8FF)}
.rg-tag{position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);white-space:nowrap;background:#7A1F48;color:#fff;font-size:10px;font-weight:800;padding:1px 7px;border-radius:99px;opacity:0;transition:opacity .3s .4s}.rg-rc.show .rg-tag{opacity:1}.rg-tag.new{background:#FF4F7A}
.rg-res .rg-row{margin-top:18px}
.rg-pin{display:block;width:160px;margin:6px auto 10px;text-align:center;font:900 28px var(--head,inherit);letter-spacing:12px;border:2px solid #F3C7D9;border-radius:14px;padding:8px;background:#fff;color:#7A1F48}
.rg-box .rg-btn{width:100%;margin-top:6px}

.rg-mb.wide{grid-column:span 2;flex-direction:row;align-items:center;gap:12px}.rg-mb.wide>span svg{width:40px;height:40px}.rg-mb.wide>div{display:flex;flex-direction:column;gap:2px}.rg-mb.tower{background:linear-gradient(120deg,#EDE4FF,#fff 70%)}
.rg-promo{margin-top:10px;background:linear-gradient(150deg,#FFF6D6,#fff);border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:4px;text-align:left;box-shadow:0 1px 4px #C78A1022}
.rg-promo>b{font:800 15px var(--head,inherit);color:#9A6A10}.rg-promo span{display:flex;align-items:center;gap:4px;font-size:13px;color:#7B6475}.rg-promo span.ok{color:#2EA66B;font-weight:800}.rg-promo span svg{width:16px}.rg-promo small{font-size:11.5px;color:#7B6475}.rg-promo .rg-btn{margin-top:4px}
.rg-proc{position:relative;overflow:hidden}.rg-proc>*{position:relative}.rg-prfx{position:absolute!important;left:50%;top:40%;width:600px;height:600px;margin:-300px 0 0 -300px;background:repeating-conic-gradient(#FFE36E44 0 6deg,transparent 6deg 18deg);animation:cmSpin 8s linear infinite}
.rg-dcard.rg-zoom{animation:rgBig .6s cubic-bezier(.2,.9,.3,1.6) both}
.rg-tower{background:linear-gradient(180deg,#E4DDF5,#FFF6FB);border-radius:22px;padding:14px 12px;box-shadow:inset 0 0 0 2px #fff}
.rg-twtop{display:flex;flex-direction:column;align-items:center;text-align:center;margin-bottom:10px}.rg-twtop svg{width:46px;height:46px}.rg-twtop b{font:900 20px var(--head,inherit);color:#5A3E9E}.rg-twtop small{font-size:12.5px;color:#7B6475}
.rg-floors{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}
.rg-fl{display:flex;align-items:center;gap:8px;background:#fff;border-radius:14px;padding:6px 10px;box-shadow:0 2px 6px #5A3E9E14;border-left:6px solid #C9B7F2}
.rg-fl .no{font:900 20px var(--head,inherit);color:#5A3E9E;width:36px;text-align:center}.rg-fl .fz{flex:1;display:flex;gap:2px}.rg-fl .fz i{width:34px}.rg-fl .rw{text-align:right;font-weight:800;font-size:12.5px;color:#5A3E9E}.rg-fl .rw small{display:flex;align-items:center;gap:2px;justify-content:flex-end;font-size:11px;color:#7B6475}.rg-fl .rw svg{width:14px}
.rg-fl.done{opacity:.55;border-left-color:#2EA66B}.rg-fl.now{border-left-color:#E5508C;box-shadow:0 0 0 2px #FF8FB8,0 4px 14px #E5508C33;animation:rgBounce 1.6s ease-in-out infinite}.rg-fl.lock{opacity:.8}.rg-fl.boss{background:linear-gradient(90deg,#FFF1C2,#fff)}
.rg-tower .rg-btn.big{width:100%}
.rg-rank{display:flex;flex-direction:column;gap:5px}.rg-rk{display:flex;align-items:center;gap:10px;padding:7px 10px;border-radius:12px;background:#FBF6FA}.rg-rk span{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:13px;background:#EDE4F2;color:#7B6475}
.rg-rk span.p1{background:#FFD23F;color:#7A4A00}.rg-rk span.p2{background:#D9DDE5;color:#4B5468}.rg-rk span.p3{background:#F2B98A;color:#6E3F1E}.rg-rk b{flex:1;font-size:14px}.rg-rk em{font-style:normal;font-weight:800;color:#5A3E9E;font-size:13px}.rg-rk.me{background:#FFE3EF;box-shadow:inset 0 0 0 2px #FF8FB8}

.rg-f.rg-tint{left:0!important;top:0!important;transform:none;width:100%;height:100%;background:radial-gradient(circle at 50% 40%,transparent 20%,var(--c) 100%);animation:rgTint .9s ease-out forwards;z-index:1}
@keyframes rgTint{0%{opacity:0}25%{opacity:1}100%{opacity:0}}
.rg-f{position:absolute;pointer-events:none;transform:translate(-50%,-50%);z-index:4}
.rg-pj{width:38px;height:38px;animation:rgPj .32s cubic-bezier(.5,0,.9,.6) forwards}.rg-pj svg{width:100%;height:100%;transform:rotate(var(--r));filter:drop-shadow(0 0 6px #fff)}
.rg-pj.k-mag svg{animation:cmSpin .4s linear infinite}
@keyframes rgPj{from{transform:translate(-50%,-50%) scale(.6)}to{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) scale(1.1)}}
.rg-ring{width:20px;height:20px;border-radius:50%;border:4px solid var(--c);animation:rgRing .55s ease-out forwards}.rg-ring.big{border-width:7px}
@keyframes rgRing{to{transform:translate(-50%,-50%) scale(4.5);opacity:0}}.rg-ring.big{animation-name:rgRingB}@keyframes rgRingB{to{transform:translate(-50%,-50%) scale(8);opacity:0}}
.rg-pt{width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c);animation:rgPt .65s ease-out forwards}
@keyframes rgPt{from{transform:translate(-50%,-50%) rotate(var(--a)) translateX(0) scale(1)}to{transform:translate(-50%,-50%) rotate(var(--a)) translateX(var(--d)) scale(.2);opacity:0}}
.rg-word{z-index:6}.rg-word b{display:block;white-space:nowrap;font:900 26px var(--head,inherit);color:#fff;-webkit-text-stroke:5px var(--c);paint-order:stroke fill;animation:rgWord .9s cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes rgWord{0%{transform:scale(.2) rotate(-12deg);opacity:0}25%{transform:scale(1.25) rotate(-6deg);opacity:1}70%{transform:scale(1) rotate(-6deg);opacity:1}100%{transform:translateY(-16px) scale(1) rotate(-6deg);opacity:0}}
.rg-fdash{width:150px;transform:translate(-50%,-50%) scaleX(1);animation:rgDashX .7s cubic-bezier(.6,0,.4,1) forwards;filter:drop-shadow(-30px 0 0 #ffffff88) drop-shadow(-30px 0 0 #ffffff55);z-index:5}
@keyframes rgDashX{from{transform:translate(-50%,-50%)}to{transform:translate(calc(-50% + var(--to)),-50%)}}
.rg-slash{width:120px;height:8px;border-radius:9px;background:linear-gradient(90deg,transparent,#fff,#FF8FB8,transparent);box-shadow:0 0 12px #FF8FB8;animation:rgSlash .4s ease-out forwards}
@keyframes rgSlash{from{transform:translate(-50%,-50%) rotate(var(--r)) scaleX(0)}50%{transform:translate(-50%,-50%) rotate(var(--r)) scaleX(1.1)}to{transform:translate(-50%,-50%) rotate(var(--r)) scaleX(1);opacity:0}}
.rg-wave{width:60px;height:60px;border-radius:50%;background:radial-gradient(circle,#ffffff00 40%,#FFE36Eaa 55%,#C9A8FF88 70%,transparent 72%);animation:rgWaveA .8s ease-out forwards}.rg-wave.dark{background:radial-gradient(circle,transparent 40%,#5A3E9Ecc 55%,#2E2640aa 70%,transparent 72%)}
@keyframes rgWaveA{to{transform:translate(-50%,-50%) scale(9);opacity:0}}
.rg-fdrop{width:46px;animation:rgDropF .6s cubic-bezier(.5,0,1,.5) forwards}.rg-fdrop svg{width:100%}
@keyframes rgDropF{from{transform:translate(-50%,-260%) rotate(-90deg) scale(.6)}80%{transform:translate(-50%,-50%) rotate(0) scale(1.3);opacity:1}to{transform:translate(-50%,-50%) scale(1.6);opacity:0}}
.rg-bolt{width:52px;height:104px;animation:rgBoltA .5s ease-out forwards;filter:drop-shadow(0 0 10px #FFF36E)}.rg-bolt svg{width:100%;height:100%}
@keyframes rgBoltA{0%{transform:translate(-50%,-150%) scaleY(.2);opacity:0}25%{transform:translate(-50%,-50%) scaleY(1);opacity:1}60%{opacity:1}100%{opacity:0}}
.rg-field.rg-flashf:after{background:#FFF8C4cc!important;animation:rgFlash .5s ease-out both;inset:0;height:auto;bottom:0;border-radius:22px}
.rg-dizzy{width:60px;height:20px;animation:rgDz 1.3s linear forwards}.rg-dizzy i{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;animation:rgOrbS .8s linear infinite;animation-delay:calc(var(--j) * -.27s)}.rg-dizzy svg{width:100%}
@keyframes rgOrbS{from{transform:rotate(0) translateX(24px) rotate(0) scaleY(1)}to{transform:rotate(360deg) translateX(24px) rotate(-360deg)}}
@keyframes rgDz{0%,85%{opacity:1}100%{opacity:0}}
.rg-mist{width:110px;opacity:0;animation:rgMist 1.1s ease-in-out forwards}.rg-mist svg{width:100%}.rg-mist.r{animation-delay:.15s}
@keyframes rgMist{0%{transform:translate(-80%,-50%);opacity:0}30%,70%{opacity:.95}100%{transform:translate(-20%,-50%);opacity:0}}
.rg-flame{width:40px;height:56px;transform-origin:50% 100%;animation:rgFlame 1s var(--d,0s) ease-out both}.rg-flame svg{width:100%;height:100%}
@keyframes rgFlame{0%{transform:translate(-50%,-100%) scale(.2);opacity:0}30%{transform:translate(-50%,-100%) scale(1.2,1.3);opacity:1}60%{transform:translate(-50%,-110%) scale(.9,1.1)}100%{transform:translate(-50%,-150%) scale(.4);opacity:0}}
.rg-bub{width:90px;height:90px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0 8%,#BFE6FF55 30%,#7FB4FF55 70%,#3E7CC9aa 100%);box-shadow:0 0 18px #7FB4FF;animation:rgBub 1.2s ease-out forwards}.rg-bub.big{width:120px;height:120px}
@keyframes rgBub{0%{transform:translate(-50%,-50%) scale(.2);opacity:0}25%{transform:translate(-50%,-50%) scale(1.1);opacity:1}40%{transform:translate(-50%,-50%) scale(.95)}80%{opacity:1}100%{transform:translate(-50%,-50%) scale(1);opacity:0}}
.rg-arrow{width:40px;height:6px;border-radius:6px;background:linear-gradient(90deg,#FF5C7A,transparent);animation:rgArw .9s ease-in forwards}
@keyframes rgArw{from{transform:translate(-50%,-50%) rotate(var(--r))}to{transform:translate(calc(-50% + var(--dx)),calc(-50% + var(--dy))) rotate(var(--r));opacity:0}}
.rg-fglow{width:90px;height:110px;border-radius:40%;background:radial-gradient(ellipse,#9BF0BBaa,transparent 70%);animation:rgGlowA 1.1s ease-out forwards}
@keyframes rgGlowA{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}30%{opacity:1;transform:translate(-50%,-50%) scale(1.1)}100%{opacity:0;transform:translate(-50%,-60%) scale(1.2)}}
.rg-up{width:30px;animation:rgUpA 1.1s var(--d,0s) ease-out both}.rg-up svg{width:100%}
@keyframes rgUpA{0%{transform:translate(-50%,-30%) scale(.3);opacity:0}25%{opacity:1;transform:translate(-50%,-60%) scale(1.1)}100%{transform:translate(-50%,-260%) scale(.8);opacity:0}}
.rg-bigheart{width:80px;animation:rgBH 1s cubic-bezier(.2,1.6,.4,1) forwards;filter:drop-shadow(0 0 10px #FF8FB8)}.rg-bigheart svg{width:100%}
@keyframes rgBH{0%{transform:translate(-50%,-50%) scale(0)}35%{transform:translate(-50%,-50%) scale(1.3)}50%{transform:translate(-50%,-50%) scale(1)}65%{transform:translate(-50%,-50%) scale(1.2)}100%{transform:translate(-50%,-80%) scale(1);opacity:0}}
.rg-fbeam{width:70px;height:400px;transform-origin:50% 100%;background:linear-gradient(180deg,transparent,#FFF3B0cc 40%,#FFE36Eee);border-radius:40px 40px 0 0;filter:blur(2px);animation:rgBeam 1.3s ease-out forwards;margin-top:-170px}
@keyframes rgBeam{0%{transform:translate(-50%,-50%) scaleX(0);opacity:0}25%{transform:translate(-50%,-50%) scaleX(1);opacity:1}75%{opacity:1}100%{transform:translate(-50%,-50%) scaleX(.3);opacity:0}}
.rg-feather{width:16px;animation:rgFeather 1.3s var(--d,0s) ease-in-out both}.rg-feather svg{width:100%}
@keyframes rgFeather{0%{transform:translate(-50%,-50%) rotate(-30deg);opacity:0}20%{opacity:1}50%{transform:translate(-30%,10px) rotate(25deg)}100%{transform:translate(-70%,70px) rotate(-20deg);opacity:0}}
.rg-field.shk1{animation:rgShk1 .3s}.rg-field.shk2{animation:rgShk2 .5s}
@keyframes rgShk1{25%{transform:translate(-3px,1px)}50%{transform:translate(3px,-1px)}75%{transform:translate(-2px,0)}}
@keyframes rgShk2{15%{transform:translate(-7px,3px) rotate(-.6deg)}30%{transform:translate(7px,-3px) rotate(.6deg)}45%{transform:translate(-5px,2px)}60%{transform:translate(5px,-2px)}80%{transform:translate(-2px,1px)}}

.rg-tip{display:block;margin-top:4px;font-size:12px;font-weight:800;color:#7A1F48;background:#ffffffcc;border-radius:99px;padding:3px 10px;width:max-content;max-width:94%;margin-left:auto;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rg-tip.pulse{animation:rgPop .35s both}
.rg-lock{display:none;position:absolute;left:50%;top:38%;width:46px;height:46px;transform:translate(-50%,-50%);z-index:3;animation:cmSpin 3s linear infinite;pointer-events:none}.rg-lock svg{width:100%;height:100%;filter:drop-shadow(0 0 4px #fff)}
.rg-u.locked .rg-lock{display:block}.rg-u.locked{box-shadow:0 0 0 3px #E5486B,0 4px 12px #E5486B44}
.rg-u.pick{animation:rgPick .8s ease-in-out infinite;box-shadow:0 0 0 3px #FFD23F}
@keyframes rgPick{50%{transform:translateY(-4px)}}
.rg-u.turn{box-shadow:0 0 0 3px #7FB4FF,0 0 18px #7FB4FF;transform:translateY(-6px);transition:transform .2s}
.rg-u.full .ga b{background:linear-gradient(90deg,#FFD23F,#FF5C9A,#B79CF2);background-size:200% 100%;animation:rgRainbow 1s linear infinite}
.rg-st .cd{background:#8A5CD6}
.rg-seg{display:inline-flex;background:#fff;border-radius:14px;padding:3px;box-shadow:0 2px 8px #C94C841f}.rg-seg button{border:0;background:none;border-radius:11px;padding:9px 14px;font-weight:800;color:#7B6475;min-height:38px}.rg-seg .on{background:#7A1F48;color:#fff}
.rg-bar{display:none;margin-top:10px;background:#fff;border-radius:20px;padding:10px;box-shadow:0 6px 18px #7A1F4822;animation:rgUp .25s both}.rg-bar.on{display:block}
.rg-bwho{display:flex;align-items:center;gap:8px;margin-bottom:8px}.rg-bwho>span{width:52px;flex:none}.rg-bwho b{display:block;font-size:14px;color:#7A1F48}.rg-bwho small{font-size:11.5px;color:#2EA66B;font-weight:700}
.rg-sks{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.rg-sk{border:0;border-radius:14px;padding:9px 6px;min-height:72px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center;color:#fff;background:linear-gradient(180deg,#9AA4C2,#6C7896);box-shadow:0 3px 0 #0002}
.rg-sk b{font-size:13.5px;line-height:1.15}.rg-sk small{font-size:10.5px;line-height:1.25;opacity:.95}
.rg-sk.c-atk{background:linear-gradient(180deg,#FF8FA8,#E5486B)}.rg-sk.c-mag{background:linear-gradient(180deg,#B79CF2,#8A5CD6)}.rg-sk.c-heal{background:linear-gradient(180deg,#7FE0A8,#2EA66B)}.rg-sk.c-tank{background:linear-gradient(180deg,#8EC5FF,#3E7CC9)}
.rg-sk.s2{background:linear-gradient(180deg,#FFC46B,#F2892E)}.rg-sk.ult{background:linear-gradient(180deg,#C9C3D4,#A9A0BC)}.rg-sk.ult.rdy{background:linear-gradient(90deg,#FFD23F,#FF5C9A,#B79CF2,#7FB4FF);background-size:200% 100%;animation:rgRainbow 1.2s linear infinite;box-shadow:0 0 14px #FF8FB8}
.rg-sk[disabled]{opacity:.55;filter:grayscale(.5)}.rg-sk.sel{outline:3px solid #FFD23F;outline-offset:2px;transform:translateY(-3px)}
.rg-skn{z-index:6}.rg-skn b{display:block;white-space:nowrap;font:900 15px var(--head,inherit);color:#fff;background:linear-gradient(90deg,#FFC46B,#F2892E);padding:3px 10px;border-radius:99px;box-shadow:0 3px 8px #F2892E66;animation:rgWord 1s ease forwards}
.rg-pj.big{width:56px;height:56px}
/* ภาพเคลื่อนไหวของตัวละคร */
.rg-card .rg-idle,.rg-bust .rg-idle{animation:rgBob 2.4s ease-in-out infinite}
.rg-glow{animation:rgDash 1s linear infinite}.rg-hover{animation:rgBob 1.8s ease-in-out infinite}
.rg-puff{transform-box:fill-box;transform-origin:center;animation:rgPuff 2.1s ease-out infinite}
.rg-bell{transform-box:fill-box;transform-origin:50% 0;animation:cmWig 1.2s ease-in-out infinite}.rg-sway{animation:cmWig 3s ease-in-out infinite}
.rg-rays{animation:cmSpin 14s linear infinite}
.rg-card .cm-blink,.rg-bust .cm-blink{transform-box:fill-box;transform-origin:center;animation:cmBlink 4.2s infinite}
.rg-card .cm-spark,.rg-bust .cm-spark{animation:cmSpark 2.2s ease-in-out infinite}
.rg-card .cm-spin2,.rg-bust .cm-spin2{transform-box:fill-box;transform-origin:center;animation:cmSpin 1.4s linear infinite}
.rg-card .cm-beat,.rg-bust .cm-beat{transform-box:fill-box;transform-origin:center;animation:gmBeat 1.2s ease-in-out infinite}
.rg-card .cm-pulse,.rg-bust .cm-pulse{transform-box:fill-box;transform-origin:center;animation:rgPulse 2s ease-in-out infinite}
.rg-speed,.rg-speed2{animation:rgSpeed .8s ease-in-out infinite}
.rg-breath{transform-box:fill-box;transform-origin:50% 100%;animation:rgBreath 2.8s ease-in-out infinite}
.rg-armR{transform-box:fill-box;transform-origin:0 0;animation:rgArm 2.2s ease-in-out infinite}
.rg-peek{animation:rgBob 2s ease-in-out infinite}.rg-twinkle{transform-box:fill-box;transform-origin:center;animation:rgTw 1.8s ease-in-out infinite}
.rg-aura{animation:cmSpin 12s linear infinite}.rg-float{animation:rgBob 2.4s ease-in-out infinite}.rg-comp{animation:rgComp 3s ease-in-out infinite}
.rg-cape{transform-box:fill-box;transform-origin:50% 0;animation:rgCape 2.4s ease-in-out infinite}.rg-shine{animation:rgShine 3.2s ease-in-out infinite}
.rg-dash{animation:rgDash 1.2s linear infinite}.rg-wingL{animation:rgWingL 1.4s ease-in-out infinite}.rg-wingR{animation:rgWingR 1.4s ease-in-out infinite}
.rg-rise{transform-box:fill-box;transform-origin:center;animation:rgRise 2.6s ease-out infinite}.rg-flap{animation:cmWig .5s ease-in-out infinite}.rg-tail{animation:cmWig 1.4s ease-in-out infinite}.rg-rain{animation:rgDash .6s linear infinite;stroke-dasharray:4 4}
@keyframes rgBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes rgDash{to{stroke-dashoffset:-22}}
@keyframes rgPuff{0%{transform:translateY(8px) scale(.4);opacity:0}30%{opacity:.9}100%{transform:translateY(-8px) scale(1.3);opacity:0}}
@keyframes cmSpin{to{transform:rotate(360deg)}}
@keyframes cmWig{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes cmBlink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.1)}}
@keyframes cmSpark{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes gmBeat{0%,100%{transform:scale(1)}15%{transform:scale(1.18)}30%{transform:scale(.96)}}
@keyframes rgSpeed{0%,100%{transform:translateX(0);opacity:.6}50%{transform:translateX(-4px);opacity:1}}
@keyframes rgBreath{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,.98)}}
@keyframes rgArm{0%,100%{transform:rotate(0)}50%{transform:rotate(-6deg)}}
@keyframes rgTw{0%,100%{transform:scale(.6) rotate(0);opacity:.5}50%{transform:scale(1.15) rotate(20deg);opacity:1}}
@keyframes rgComp{0%,100%{transform:translate(-2px,58px) scale(.5)}50%{transform:translate(-2px,54px) scale(.5)}}
@keyframes rgCape{0%,100%{transform:skewX(0)}50%{transform:skewX(-5deg)}}
@keyframes rgShine{0%,60%{transform:translateX(0) skewX(-20deg)}100%{transform:translateX(240px) skewX(-20deg)}}
@keyframes rgPulse{0%,100%{transform:scale(1);opacity:.22}50%{transform:scale(1.08);opacity:.35}}
@keyframes rgWingL{0%,100%{transform:rotate(0)}50%{transform:rotate(12deg)}}
@keyframes rgWingR{0%,100%{transform:rotate(0)}50%{transform:rotate(-12deg)}}
@keyframes rgRise{0%{transform:translateY(8px) scale(.5);opacity:0}30%{opacity:1}100%{transform:translateY(-14px) scale(1.1);opacity:0}}
@keyframes rgSkyMove{to{background-position:90px 80px}}
@keyframes rgPop{0%{transform:translateY(20px) scale(.6);opacity:0}100%{transform:none;opacity:1}}
@keyframes rgUp{0%{transform:translateY(40px);opacity:0}100%{transform:none;opacity:1}}
@keyframes rgPulseDot{0%{transform:scale(.6);opacity:1}100%{transform:none;opacity:0}}
@keyframes rgWob{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes rgBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
@keyframes rgActUp{40%{transform:translateY(-14px) scale(1.06)}}
@keyframes rgActDn{40%{transform:translateY(14px) scale(1.06)}}
@keyframes rgHurt{0%,100%{transform:none;filter:none}20%{transform:translateX(-6px);filter:brightness(2) saturate(.4)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@keyframes rgGlow{50%{box-shadow:0 0 0 3px #FFD23F,0 0 30px #FFD23F}}
@keyframes rgNum{0%{transform:translate(-50%,10px) scale(.6);opacity:0}20%{transform:translate(calc(-50% + var(--dx)),-10px) scale(1.25);opacity:1}100%{transform:translate(calc(-50% + var(--dx)),-46px) scale(1);opacity:0}}
@keyframes rgCutBg{0%{transform:skewY(-6deg) scaleX(0);opacity:1}15%,85%{transform:skewY(-6deg) scaleX(1);opacity:1}100%{transform:skewY(-6deg) scaleX(1);opacity:0}}
@keyframes rgCutArt{0%{transform:translateX(-120%);opacity:1}20%,80%{transform:translateX(0);opacity:1}100%{transform:translateX(30%);opacity:0}}
@keyframes rgCutT{0%{transform:translateX(120%);opacity:0}25%,80%{transform:none;opacity:1}100%{transform:none;opacity:0}}
@keyframes rgRainbow{to{background-position:200% 0}}
@keyframes rgStar{0%{transform:scale(0) rotate(-90deg)}100%{transform:none}}
@keyframes rgFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes rgTwk{0%,100%{opacity:.2}50%{opacity:1}}
@keyframes rgJiggle{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}
@keyframes rgRattle{0%{transform:translate(-2px,1px)}50%{transform:translate(2px,-2px)}100%{transform:translate(-1px,2px)}}
@keyframes rgShake{0%,100%{transform:rotate(0)}25%{transform:rotate(-2.5deg)}75%{transform:rotate(2.5deg)}}
@keyframes rgDrop{0%{transform:translateY(-120vh) rotate(-200deg)}70%{transform:translateY(10px) rotate(10deg)}100%{transform:none}}
@keyframes rgOpenT{to{transform:translate(-10px,-80px) rotate(-30deg);opacity:0}}
@keyframes rgOpenB{to{transform:translate(10px,80px) rotate(20deg);opacity:0}}
@keyframes rgFlash{0%{opacity:1}100%{opacity:0}}
@keyframes rgHue{50%{filter:hue-rotate(40deg)}}
@keyframes rgFall{0%{transform:translateY(0) rotate(20deg) scale(var(--s));opacity:0}10%{opacity:1}100%{transform:translate(-40vw,120vh) rotate(20deg) scale(var(--s));opacity:0}}
@keyframes rgBig{0%{transform:scale(0)}100%{transform:scale(1)}}
@keyframes rgReveal{0%{filter:brightness(0) drop-shadow(0 0 30px #fff);transform:scale(.6)}45%{filter:brightness(0) drop-shadow(0 0 30px #fff);transform:scale(1.05)}70%{filter:brightness(2.5) drop-shadow(0 0 30px #fff)}100%{filter:drop-shadow(0 0 24px #FFE36E);transform:scale(1)}}
@keyframes gmIn{from{opacity:0}}
/* ฉากจริง ตัวละครยืนบนชานชาลา ตัวป่วนยืนบนคาน */
.rg-el{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--c);box-shadow:0 0 0 1.500px #fff,0 1px 3px #0004;vertical-align:-3px;flex:none}.rg-el svg{width:72%;height:72%}
.rg-sc{position:absolute;inset:0;width:100%;height:100%;display:block}.rg-wx{position:absolute;inset:-30% 0;pointer-events:none}
.rg-wx.rain{background:repeating-linear-gradient(102deg,transparent 0 17px,#ffffff66 17px 18.500px,transparent 18.500px 31px);-webkit-mask:repeating-linear-gradient(0deg,#000 0 16px,transparent 16px 40px);mask:repeating-linear-gradient(0deg,#000 0 16px,transparent 16px 40px);animation:rgRn .5s linear infinite}@keyframes rgRn{to{transform:translate(-9px,40px)}}
.rg-wx.snow{background:radial-gradient(circle,#fff 0 2.500px,transparent 3px) 0 0/62px 80px,radial-gradient(circle,#fffc 0 1.700px,transparent 2.200px) 30px 40px/62px 80px;animation:rgSn 6s linear infinite}.rg-wx.snow.b{opacity:.7;background-size:44px 80px;animation-duration:9s}@keyframes rgSn{to{transform:translateY(80px)}}
.rg-wx.pol{background:radial-gradient(circle,#FFF6B8 0 1.800px,transparent 2.500px) 0 0/78px 96px,radial-gradient(circle,#fff 0 1.300px,transparent 2px) 40px 50px/78px 96px;opacity:.75;animation:rgPl 9s linear infinite}@keyframes rgPl{to{transform:translate(12px,-96px)}}
.rg-hero.sc{padding:14px 14px 10px;min-height:300px;display:flex;flex-direction:column;justify-content:space-between}.rg-hero.sc:before{display:none}.rg-hero.sc .rg-stage{height:176px;margin:0}.rg-hero.sc .rg-stage:after{display:none}.rg-hero.sc .rg-hint{align-self:center;background:#ffffffd9;color:#7A1F48;border-radius:99px;padding:3px 14px;font-weight:700;font-size:13px}.rg-hero.sc .rg-hs{filter:drop-shadow(0 5px 3px #0003)}.rg-hero.sc .rg-logo b{font-size:33px;-webkit-text-stroke:6px #B23F78;paint-order:stroke fill}.rg-hero.sc .rg-logo small{display:inline-block;background:#7A1F48cc;border-radius:99px;padding:2px 12px;margin-top:4px}
.rg-mb small{font-size:13px}.rg-dbb{background:linear-gradient(100deg,#FFE4E8,#fff 70%)}.rg-dbb>span{width:66px;flex:none}
.rg-field{padding:0;min-height:0;height:clamp(440px,calc(100dvh - 318px),560px);background:#cfe0f2}.rg-field:before,.rg-field:after{display:none}
.rg-fty{position:absolute;left:0;top:26%;width:118px;opacity:.95;will-change:transform;animation:rgFt 16s linear infinite}.rg-fty svg{display:block;width:100%}@keyframes rgFt{0%,12%{transform:translateX(-130px)}62%,100%{transform:translateX(620px)}}.dk .rg-fty{filter:brightness(.8)}
.rg-field .rg-row2{position:absolute;left:4px;right:4px;gap:2px;align-items:end;z-index:3}.rg-field .foes{bottom:45.500%}.rg-field .mine{bottom:8px;z-index:4}.rg-field.bs .foes{grid-template-columns:.78fr 1.500fr .78fr;bottom:44.500%}
.rg-field .rg-mid{position:absolute;left:0;right:0;bottom:37.500%;margin:0;z-index:5;pointer-events:none}.rg-tip{font-size:13px;margin:0 auto;background:#ffffffeb;box-shadow:0 2px 6px #0002}
.rg-field .rg-u{background:none!important;box-shadow:none!important;padding:0;border-radius:18px}.rg-u .rg-ua{position:relative;width:96%}.rg-u.s0 .rg-ua{width:104%;margin-bottom:-4px}.rg-u.s1 .rg-ua{width:80%}.rg-u.boss .rg-ua{width:100%!important}.rg-shd{position:absolute;left:12%;right:12%;bottom:33px;height:13px;border-radius:50%;background:radial-gradient(closest-side,#1a103070,transparent)}
.rg-field .rg-u small{position:relative;display:flex;align-items:center;gap:4px;justify-content:center;max-width:100%;box-sizing:border-box;background:#fffffff0;border-radius:99px;padding:2px 9px 2px 4px;font-size:12px;line-height:1.300;color:#3B2340;box-shadow:0 1px 4px #0003;margin-top:3px;white-space:nowrap;overflow:hidden}.rg-field .rg-u small .rg-el{box-shadow:none}
.rg-field .rg-bars{width:86%;gap:2px}.rg-field .rg-bars i{background:#1a103066;box-shadow:0 0 0 1.500px #fff}.rg-field .rg-bars .hp{height:8px}.rg-u.boss .rg-bars{display:none}.rg-u.boss small{display:none!important}.rg-u.boss .rg-shd{bottom:-4px;height:18px}
.rg-u.locked .rg-ua{filter:drop-shadow(0 0 3px #FF3B5C) drop-shadow(0 0 3px #FF3B5C)}.rg-u.pick .rg-ua{filter:drop-shadow(0 0 4px #FFD23F) drop-shadow(0 0 3px #FFD23F)}.rg-u.turn .rg-shd{background:radial-gradient(closest-side,#fff,#5DB4FFcc 55%,transparent);height:24px;bottom:27px;left:-4%;right:-4%;animation:rgBounce 1s infinite}.rg-u.dead .rg-shd,.rg-u.dead .rg-bars,.rg-u.dead small{visibility:hidden}.rg-u.dead .rg-ua{transform:rotate(-80deg) scale(.7);transition:transform .5s}
.rg-u.rage .rg-ua{animation:rgRg .5s ease-in-out infinite}@keyframes rgRg{0%,100%{transform:none}25%{transform:translateX(-2px) rotate(-1deg)}75%{transform:translateX(2px) rotate(1deg)}}.rg-u.rage.hurt .rg-ua{animation:rgHurt .45s ease}
.rg-st{top:-4px;justify-content:center}.rg-st i{font-size:11.500px;padding:1px 7px;box-shadow:0 1px 3px #0004}.rg-st .poi{background:#7A9E2E!important}.rg-st .brk{background:#A8562E}
.rg-q7{position:absolute;left:8px;top:8px;display:flex;gap:3px;z-index:6}.rg-q7 i{width:32px;height:32px;border-radius:50%;background:#fff;overflow:hidden;display:grid;place-items:center;box-shadow:0 0 0 2px #7FB4FF,0 2px 5px #0003}.rg-q7 i.s1{box-shadow:0 0 0 2px #FF6F88,0 2px 5px #0003;background:#FFECEF}.rg-q7 i.now{width:42px;height:42px;margin-right:4px;box-shadow:0 0 0 3px #FFD23F,0 2px 6px #0004}.rg-q7 .rg-bust{width:128%;margin:0 -14%;overflow:visible}.rg-q7 .s0 .rg-bust{transform:translateY(14%) scale(1.250)}.rg-q7 *{animation:none!important}
.rg-hud{position:absolute;left:10px;right:10px;top:56px;z-index:6;background:#1A1030c4;border-radius:16px;padding:6px 12px 7px;color:#fff}.rg-hud>div{display:flex;align-items:center;gap:7px}.rg-hud>div b{flex:1;font:800 15px var(--head,inherit);text-align:left}.rg-hud em{font-style:normal;font-weight:800;font-size:14px}.rg-hud>i{position:relative;display:block;height:11px;border-radius:9px;background:#ffffff30;overflow:hidden;margin-top:4px}.rg-hud .h b{position:absolute;inset:0 auto 0 0;background:linear-gradient(#FF8FA0,#E5283C);transition:width .45s}.rg-hud .h s{position:absolute;inset:0 auto 0 0;background:#BFE6FFcc;transition:width .4s}.rg-hud .g{height:5px;margin-top:3px}.rg-hud .g b{position:absolute;inset:0 auto 0 0;background:#FFD23F;transition:width .4s}.rg-hud small{display:block;font-size:13px;font-weight:700;color:#FFE9A0;text-align:center;margin-top:2px}.rg-hud small:empty{display:none}.rg-hud.chg{animation:rgCh .8s ease-in-out infinite}@keyframes rgCh{50%{background:#8E1E34d9}}
.rg-num{font-size:20px;z-index:9}.rg-num.adv{color:#E5283C;font-size:22px}.rg-num.dis{opacity:.8;font-size:16px;color:#5E6C94}.rg-go b{display:block;transform:translate(-50%,-50%);font:900 42px var(--head,inherit);color:#fff;-webkit-text-stroke:9px #E5508C;paint-order:stroke fill;white-space:nowrap;animation:rgGo 1.100s both}@keyframes rgGo{0%{transform:translate(-50%,-50%) scale(2.400);opacity:0}25%,75%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(-50%,-50%) scale(.8);opacity:0}}
.rg-cutt small{font-size:14px}.rg-sk b{font-size:14.500px}.rg-sk small{font-size:12px}.rg-bwho small{font-size:13px}.rg-bwho b{font-size:15px}
/* แผนที่ */
.rg-chs{gap:8px;padding:4px 2px 6px;scrollbar-width:none}.rg-chs button{flex:none;border-radius:18px;padding:6px 8px 8px;width:80px;display:flex;flex-direction:column;align-items:center;font-size:14px}.rg-chs button span{display:block;width:52px;height:44px;margin-top:4px}.rg-chs small{font-size:12px;font-weight:600;opacity:.85}.rg-chs .lock{opacity:1;background:#EDE7F0}.rg-chs .lock span{filter:brightness(0) opacity(.28)}.rg-chs .on{box-shadow:0 4px 12px #7A1F4855}.rg-chs *{animation:none!important}
.rg-map2{border-radius:24px;overflow:hidden;box-shadow:0 8px 22px #7A1F4826}.rg-mhd{position:relative;height:190px;overflow:hidden}.rg-mhd .rg-sc{height:340px;top:-46px;bottom:auto}.rg-mbs{position:absolute;right:4%;bottom:44px;width:132px}.rg-mt{position:absolute;left:12px;top:12px;background:#fffffff0;border-radius:18px;padding:8px 14px 9px;max-width:58%;color:#5B2042}.rg-mt small{display:block;font-size:13px}.rg-mt b{display:block;font:800 18px/1.300 var(--head,inherit)}.rg-mt span{display:block;font-size:13.500px;margin-top:3px}.rg-mhd .rg-btn{position:absolute;left:12px;bottom:10px;font-size:14px}
.rg-path2{position:relative;height:890px}.rg-ms{position:absolute;inset:0;width:100%;height:100%}.rg-nd{position:absolute;width:62px;height:62px;margin:-31px;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 35% 25%,#FFC4DC,#F0689F 55%,#C93F7E);color:#fff;box-shadow:0 6px 0 #0002,0 8px 14px #0003;padding:0;display:grid;place-items:center}.rg-nd>b{font:900 24px var(--head,inherit)}.rg-nd>span{position:absolute;left:50%;top:100%;transform:translate(-50%,-6px);display:flex;gap:1px;background:#fffffff0;border-radius:99px;padding:0 7px;font-size:14px;line-height:19px}.rg-nd>span i{font-style:normal;color:#D5C9D8}.rg-nd>span .y{color:#F5A81C}.rg-nd.done{background:radial-gradient(circle at 35% 25%,#C4F2CF,#4FBF7E 55%,#2B8F59)}.rg-nd.lock{background:radial-gradient(circle at 35% 25%,#EFEAF2,#BDB4C8 60%,#9C92AA)}.rg-nd.lock>span{display:none}.rg-nd.boss{width:104px;height:104px;margin:-52px;background:radial-gradient(circle at 35% 25%,#8E7AC4,#4A3A86 60%,#2A1E56)}.rg-nd.boss .rg-bust{width:88px}.rg-nd.boss.lock .rg-bust{filter:brightness(0) opacity(.5)}.rg-nd.now::before{content:'';position:absolute;inset:-9px;border-radius:50%;background:#ffffff70;z-index:-1;pointer-events:none;animation:rgNow 1.400s ease-in-out infinite}@keyframes rgNow{0%,100%{transform:scale(.8);opacity:0}50%{transform:none;opacity:1}}.rg-nd em{position:absolute;bottom:62%;left:50%;width:74px;margin-left:-37px;filter:drop-shadow(0 3px 3px #0003);pointer-events:none}.rg-nd.boss.now em{left:-14px;bottom:0}
.rg-foes>div{position:relative}.rg-foes .rg-el{position:absolute;left:5px;top:5px;z-index:1}.rg-foes small{display:block;font-size:13px}.rg-foes .wk{color:#C23A72;font-weight:600}.rg-bd{background:#FFF1D6;border-radius:12px;padding:7px 10px;color:#7A4A12}.rg-ss p{font-size:14.500px}
/* ของสวมใส่ */
.rg-elr{margin:8px 0 0;font-size:14px;font-weight:700}.rg-gc>.rg-el{position:absolute;right:3px;top:26%;z-index:2}.rg-slot>.rg-el{position:absolute;right:5px;top:5px}.rg-elt{line-height:2!important}
.rg-eq{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:8px 0}.rg-eq button{border:2px dashed #E4C6D6;border-radius:16px;background:#FFF7FA;padding:7px 3px;display:flex;flex-direction:column;align-items:center;gap:1px;min-height:98px;justify-content:center}.rg-eq .on{border:2px solid #F3C7D9;background:#fff}.rg-eq i{font:800 26px var(--head,inherit);color:#E5A3C0;font-style:normal}.rg-eq b{font-size:13.500px}.rg-eq small{font-size:12px;color:#7B6475;line-height:1.250}.rg-gi{width:44px;height:44px;display:block}
.rg-bag{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.rg-bag>*{position:relative;border:0;background:#FFF7FA;border-radius:16px;padding:9px 4px;display:flex;flex-direction:column;align-items:center;box-shadow:inset 0 0 0 1.500px #F3DCE6}.rg-bag>p{grid-column:1/-1}.rg-bag b{font-size:13.500px}.rg-bag small{font-size:12px;color:#7B6475;text-align:center;line-height:1.250}.rg-bag em{position:absolute;right:7px;top:5px;font-style:normal;font-weight:800;font-size:13px;color:#C23A72}
.rg-dbs{position:relative;height:190px;border-radius:20px;overflow:hidden;margin-bottom:10px}.rg-dbs .rg-sc{height:330px;top:-34px;bottom:auto}.rg-dbs>div{position:absolute;left:50%;bottom:36px;width:170px;margin-left:-85px}
/* เนื้อเรื่อง */
.rg-sty{position:fixed;inset:0;z-index:60;overflow:hidden;cursor:pointer;animation:gmIn .3s both}.rg-sta{position:absolute;bottom:200px;width:min(66vw,290px);filter:drop-shadow(0 8px 6px #0004)}.rg-sta.l{left:2%;animation:rgSl .4s both}.rg-sta.r{right:3%;animation:rgSr .4s both}@keyframes rgSl{0%{transform:translateX(-60px);opacity:0}}@keyframes rgSr{0%{transform:translateX(60px);opacity:0}}
.rg-say2{position:absolute;left:12px;right:12px;bottom:calc(22px + env(safe-area-inset-bottom));max-width:560px;margin:0 auto;background:#FFFDFA;border-radius:24px;padding:16px 18px 14px;min-height:128px;box-sizing:border-box;box-shadow:0 0 0 4px #F9B4CC,0 10px 24px #0004;color:#3B2340}.rg-say2 b{position:absolute;top:-17px;left:18px;background:#E5508C;color:#fff;border-radius:99px;padding:4px 16px;font:800 15px var(--head,inherit)}.rg-sta.r+.rg-say2 b{background:#5A3EA8}.rg-say2 p{margin:6px 0 20px;font-size:17px;line-height:1.550}.rg-say2 span{position:absolute;right:18px;bottom:11px;font-size:13px;color:#C23A72;font-weight:700}.rg-skp{position:absolute;right:14px;top:calc(14px + env(safe-area-inset-top));z-index:2;border:0;border-radius:99px;background:#fffffff0;padding:0 18px;min-height:44px;font-weight:700}
.rg-field .rg-u small span{overflow:hidden;text-overflow:ellipsis;min-width:0}
.rg-slot>.rg-el{left:auto;padding:0}.rg-cutt{min-width:0;flex:1}.rg-cutt b{font-size:22px;overflow-wrap:anywhere}.rg-cut.s1 .rg-cutart{width:46%}
/* ในฉากสู้ ขยับทั้งตัวแบบเบาเครื่อง ส่วนย่อยขยับเฉพาะตัวที่ถึงตา */
.rg-field .rg-bust{transform-origin:50% 100%;will-change:transform;animation:rgLv 2.200s ease-in-out infinite}.rg-field .foes .rg-u:nth-child(2) .rg-bust,.rg-field .mine .rg-u:nth-child(1) .rg-bust{animation-delay:-.8s;animation-duration:2.500s}.rg-field .rg-u:nth-child(3) .rg-bust{animation-delay:-1.500s;animation-duration:2.050s}.rg-field .boss .rg-bust{animation-duration:1.900s}@keyframes rgLv{0%,100%{transform:none}50%{transform:translateY(-4px) scale(.985,1.025)}}
.rg-field .rg-u:not(.turn) .rg-bust *{animation:none!important}.rg-field .rg-q7 .rg-bust{will-change:auto}
.rg-hs .rg-bust *,.rg-mbs .rg-bust *,.rg-dbs .rg-bust *{animation-duration:2.500s}
html.rg-on #app,html.rg-on #tabs,html.rg-on .skyb,html.rg-on #air,html.rg-on #layer{visibility:hidden}
.rg-hs .rg-bust,.rg-mbs .rg-bust,.rg-dbs .rg-bust,.rg-sta .rg-bust{transform-origin:50% 100%;will-change:transform;animation:rgLv 2.200s ease-in-out infinite}.rg-hs:nth-child(odd) .rg-bust *,.rg-mbs .rg-bust *,.rg-dbb .rg-bust *,.rg-nd .rg-bust *,.rg-foes .rg-bust *,.rg-tower .rg-bust *{animation:none!important}

.rg-cine{position:fixed;inset:0;width:100%;height:100%;z-index:80;display:block;background:#0B0618;touch-action:manipulation}.rg-root.cine .rg-body,.rg-root.cine .rg-top,.rg-root.cine .rg-pop{visibility:hidden}.rg-root.cine .rg-body *,.rg-root.cine .rg-pop *{animation-play-state:paused!important}.rg-st .upx{background:#D8642A}.rg-ctl{flex-wrap:wrap}
.rg-ulv i{display:inline-block;width:16px;height:7px;border-radius:9px;background:#EBDDE6;margin-right:3px;vertical-align:2px}.rg-ulv i.y{background:linear-gradient(90deg,#FFC93C,#FF7AB0)}
.rg-u.s0.rg-act .rg-ua{animation:rgLg .5s ease}@keyframes rgLg{35%{transform:translateY(-34px) scale(1.120) rotate(-4deg)}}.rg-u.s1.rg-act .rg-ua{animation:rgLd .5s ease}@keyframes rgLd{35%{transform:translateY(30px) scale(1.120) rotate(3deg)}}
.rg-pw{position:relative;display:block;width:100%;aspect-ratio:120/110;animation:none!important}.rg-pw.f{aspect-ratio:120/96}.rg-pw canvas{position:absolute;left:-25%;top:-40%;width:150%;height:145.450%;opacity:0;transition:opacity .15s;pointer-events:none}.rg-pw.f canvas{top:-45.830%;height:166.670%}
.rg-u.locked .rg-ua,.rg-u.pick .rg-ua{filter:none!important}.rg-u.pick .rg-shd{background:radial-gradient(closest-side,#FFF3B0,#FFC93Ccc 60%,transparent);left:-6%;right:-6%;height:26px;bottom:26px}.rg-u.locked .rg-shd{background:radial-gradient(closest-side,#FFD0D8,#FF3B5Ccc 60%,transparent)}.rg-u.s0.rg-act .rg-ua{animation:none}.rg-u.turn{transform:none!important}
.rg-bwho>span{width:60px;height:54px}.rg-lv2{display:grid;grid-template-columns:44% 1fr;gap:12px;align-items:stretch}.rg-lv2 .rg-dcard{width:100%}.rg-live{position:relative;border:0;border-radius:22px;overflow:hidden;padding:0;background:#CFE6FA;min-height:200px}.rg-live .rg-sc{height:150%;top:-46%}.rg-live .rg-pw{position:absolute;left:10%;width:80%;bottom:34px}.rg-live i{position:absolute;left:50%;transform:translateX(-50%);bottom:7px;font-style:normal;font-size:13px;font-weight:700;background:#ffffffe6;color:#7A1F48;border-radius:99px;padding:2px 12px;white-space:nowrap}
/* สายอาชีพ ชุดตรา การ์ดแนะนำ */
.rx-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin:10px 0}.rx-tabs button{position:relative;border:0;border-radius:18px;background:#fff;box-shadow:0 3px 10px #7A1F481f;padding:9px 4px 8px;display:flex;flex-direction:column;align-items:center;gap:1px;min-height:104px}.rx-tabs img{width:50px;height:50px}.rx-tabs img.dm{filter:grayscale(1);opacity:.45}.rx-tabs b{font-size:14px;color:#7A1F48}.rx-tabs small{font-size:12px;color:#6E5767;line-height:1.300}.rx-tabs em{position:absolute;right:6px;top:6px;min-width:24px;height:24px;border-radius:99px;background:#E5305E;color:#fff;font:800 13px/24px system-ui;font-style:normal;padding:0 5px;box-sizing:border-box}
.rx-h{font:800 17px var(--head,inherit);color:#5B2042;margin:18px 2px 8px}.rx-hd{display:flex;align-items:center;gap:14px;border-radius:24px;padding:8px 18px;background:linear-gradient(110deg,color-mix(in srgb,var(--c) 26%,#fff),#fff);box-shadow:0 4px 14px #7A1F4818}.rx-hd .rg-pw{width:118px;flex:none}.rx-hd b{display:block;font:800 18px var(--head,inherit);color:#3B2340}.rx-hd span{font-size:13.500px;color:#6E5767}.rx-hd strong{display:flex;align-items:baseline;gap:6px;font:800 34px/1.100 var(--head,inherit);color:var(--c)}.rx-hd small{font:600 13.500px system-ui;color:#6E5767}
.rx-brs{display:grid;gap:8px}.rx-brs button{display:flex;gap:11px;align-items:center;text-align:left;border:0;border-radius:20px;background:#fff;padding:10px 12px;box-shadow:inset 0 0 0 2px #F0DFE8;color:#3B2340}.rx-brs button[disabled]{opacity:.75}.rx-brs .on{box-shadow:inset 0 0 0 3px var(--c),0 5px 14px color-mix(in srgb,var(--c) 30%,transparent);background:color-mix(in srgb,var(--c) 9%,#fff)}.rx-brs img{flex:none}.rx-brs b{display:flex;flex-wrap:wrap;gap:3px 7px;align-items:center;font:800 16px var(--head,inherit);color:var(--c)}.rx-brs b i{font:700 12px system-ui;background:#FFE36E;color:#5E4300;border-radius:99px;padding:2px 8px}.rx-brs span{display:block;font-size:13.500px}.rx-brs small{display:block;font-size:13px;color:#6E5767;line-height:1.400;margin-top:2px}
.rx-nodes{display:grid;gap:8px}.rx-nodes>div{position:relative;background:#fff;border-radius:18px;padding:11px 108px 11px 13px;box-shadow:0 2px 8px #7A1F4814}.rx-nodes .mx{background:linear-gradient(100deg,#FFF6D2,#fff 60%)}.rx-nodes header{display:flex;flex-wrap:wrap;align-items:center;gap:2px 7px}.rx-nodes header i{font:700 12px system-ui;background:var(--c);color:#fff;border-radius:99px;padding:2px 8px}.rx-nodes header b{font-size:14.500px;color:#3B2340}.rx-nodes header span{font:800 13px system-ui;color:#6E5767}.rx-bar{display:flex;gap:3px;margin:7px 0 5px}.rx-bar i{flex:1;height:9px;border-radius:4px;background:#EFE4EA}.rx-bar .p{background:color-mix(in srgb,var(--c) 26%,#fff)}.rx-bar .y{background:var(--c)}.rx-nodes p{margin:0;font-size:13.500px;line-height:1.400;color:#3B2340}.rx-nodes small{display:block;font-size:12.500px;color:#6E5767;line-height:1.400;margin-top:2px}.rx-nodes .mx small{color:#8A5A00;font-weight:700}
.rx-pm{position:absolute;right:10px;top:50%;transform:translateY(-50%);display:flex;gap:6px}.rx-pm button{width:44px;height:44px;border:0;border-radius:14px;background:#F6E9F0;color:#7A1F48;font:800 24px/1 system-ui}.rx-pm button+button{background:var(--c);color:#fff}.rx-pm button[disabled]{opacity:.3}.rx-foot,.rx-nav{position:sticky;bottom:calc(-28px - env(safe-area-inset-bottom));z-index:5;display:flex;gap:8px;margin:12px -4px 0;padding:16px 4px calc(12px + env(safe-area-inset-bottom));background:linear-gradient(transparent,#FFF7F2 30%)}.rx-foot .rg-btn,.rx-nav .rg-btn{flex:1;min-height:48px;padding:8px 6px}.rx-foot .main{flex:1.700}.rx-nav .main{flex:1.500}
.rx-ring{position:relative;height:372px;border-radius:28px;background:radial-gradient(circle at 50% 46%,color-mix(in srgb,var(--c) 34%,#fff),#fff 68%);box-shadow:0 4px 14px #7A1F4818;max-width:480px;margin:0 auto}.rx-mid{position:absolute;left:50%;top:50%;width:132px;transform:translate(-50%,-43%);text-align:center}.rx-mid b{font:800 14.500px var(--head,inherit);color:#3B2340}.rx-ring .rx-sl{position:absolute;transform:translate(-50%,-50%)}.rx-ring .rx-sl:nth-child(1){left:50%;top:13%}.rx-ring .rx-sl:nth-child(2){left:85%;top:30%}.rx-ring .rx-sl:nth-child(3){left:85%;top:70%}.rx-ring .rx-sl:nth-child(4){left:50%;top:88%}.rx-ring .rx-sl:nth-child(5){left:15%;top:70%}.rx-ring .rx-sl:nth-child(6){left:15%;top:30%}
.rx-sl{border:0;background:none;padding:0;width:80px;display:flex;flex-direction:column;align-items:center;gap:2px;color:#3B2340}.rx-sl u{width:54px;height:54px;border-radius:50%;border:2.500px dashed #D9B3C6;background:#FFFFFFc0;display:grid;place-items:center;font:700 24px system-ui;color:#B26A8D;text-decoration:none;box-sizing:border-box}.rx-sl img{filter:drop-shadow(0 3px 4px #0003)}.rx-sl small{font-size:12.500px;font-weight:700;background:#ffffffd9;border-radius:99px;padding:0 7px}
.rx-act{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.rx-act .rg-btn{flex:1;white-space:nowrap}.rx-set{display:flex;gap:11px;align-items:flex-start;background:#fff;border-radius:18px;padding:11px 13px;margin-bottom:8px;box-shadow:inset 4px 0 0 var(--c),0 2px 8px #7A1F4814;text-align:left}.rx-set img{flex:none}.rx-set>div{flex:1;min-width:0}.rx-set b{font-size:15px;color:#3B2340}.rx-set b i{font:700 12.500px system-ui;color:var(--c)}.rx-set small{display:block;font-size:13px;color:#6E5767}.rx-set span{display:flex;gap:7px;font-size:13.500px;line-height:1.400;color:#8E7A87;margin-top:3px}.rx-set span em{flex:none;font:700 12px/18px system-ui;font-style:normal;background:#EFE4EA;border-radius:99px;padding:0 8px;height:18px}.rx-set .y{color:#3B2340}.rx-set .y em{background:var(--c);color:#fff}.rx-own{display:flex;flex-wrap:wrap;gap:4px;margin-top:8px}.rx-own u{text-decoration:none;font-size:12.500px;border-radius:99px;padding:2px 8px;background:#F4ECF0;color:#8E7A87}.rx-own .y{background:color-mix(in srgb,var(--c) 18%,#fff);color:#3B2340;font-weight:700}
.rx-pk{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.rx-pk>div{background:#fff;border-radius:18px;padding:9px 6px;display:flex;flex-direction:column;align-items:center;box-shadow:inset 0 0 0 1.500px #F0DFE8}.rx-pk .no img{filter:grayscale(1);opacity:.5}.rx-pk b{font-size:14px}.rx-pk small{font-size:12.500px;color:#6E5767}.rx-pk .rg-btn{font-size:13.500px;margin-top:6px}
.rx-g{border-radius:28px;background:linear-gradient(color-mix(in srgb,var(--c) 16%,#fff),#FFFDF9 46%);box-shadow:0 0 0 3px var(--c),0 10px 26px #3B234026;overflow:hidden;color:#3B2340}.rx-g header{position:relative;display:grid;grid-template-columns:1.250fr 1fr;min-height:226px;background:linear-gradient(125deg,var(--c),color-mix(in srgb,var(--c) 55%,#fff));color:#fff;overflow:hidden}.rx-g header::before{content:"";position:absolute;right:-60px;top:-50px;width:300px;height:300px;border-radius:50%;background:radial-gradient(#ffffffb8,#fff0 68%)}.rx-gt{position:relative;padding:18px 0 16px 17px;z-index:2;align-self:center}.rx-gt small{font:700 13px system-ui;background:#fff;color:var(--c);border-radius:99px;padding:4px 10px;display:inline-block}.rx-gt b{display:block;font:800 25px/1.250 var(--head,inherit);margin:9px 0 5px;text-shadow:0 2px 0 #0002}.rx-gt p{margin:0 0 10px;font-size:14.500px;line-height:1.450}.rx-gt span{display:flex;flex-wrap:wrap;align-items:center;gap:5px;font-size:13.500px;font-weight:700}.rx-gt span i{font-style:normal;color:#FFE36E;letter-spacing:1px;text-shadow:0 1px 2px #0006}.rx-gt span .rg-el{letter-spacing:0;text-shadow:none}.rx-ga{position:relative;align-self:end}.rx-ga .rg-pw{width:118%;margin-left:-14%}.rx-g header>img{position:absolute;right:10px;top:10px;width:52px;height:52px;z-index:3}
.rx-g section{margin:12px;background:#fff;border-radius:20px;padding:13px;box-shadow:0 2px 8px #3B234012}.rx-g h3{display:flex;align-items:center;gap:8px;margin:0 0 10px;font:800 17px var(--head,inherit);color:var(--c)}.rx-g h3 i{width:26px;height:26px;border-radius:50%;background:var(--c);color:#fff;display:grid;place-items:center;font:800 15px system-ui}.rx-pl{display:grid;gap:6px}.rx-pl>div{display:grid;grid-template-columns:26px 1fr 46px;gap:0 10px;align-items:center;border-radius:14px;padding:7px 8px 7px 10px;background:#F8F2F5}.rx-pl .top{background:color-mix(in srgb,var(--c) 13%,#fff)}.rx-pl em{grid-row:span 2;font:800 15px/26px system-ui;font-style:normal;text-align:center;border-radius:50%;background:#fff;height:26px}.rx-pl b{font-size:15px}.rx-pl span{grid-column:2;font-size:12.500px;color:#6E5767}.rx-pl strong{grid-column:3;grid-row:1/3;font:800 24px var(--head,inherit);color:var(--c);text-align:center}
.rx-cb{margin:10px 0 0;border-radius:14px;background:#FFF1B8;padding:10px 12px;font-size:14px;line-height:1.500}.rx-cb b{display:block;color:#7A5200}.rx-xt{margin:8px 0 0;font-size:13.500px;line-height:1.500}.rx-xt b{margin-right:7px;color:var(--c)}.rx-gw{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 12px}.rx-g .rx-gw section{margin:0;padding:11px 12px}.rx-gw h4{margin:0 0 5px;font:800 15.500px var(--head,inherit)}.rx-gw ul{margin:0;padding:0;list-style:none}.rx-gw li{position:relative;padding-left:15px;font-size:13.500px;line-height:1.450;margin-bottom:5px}.rx-gw li::before{content:"";position:absolute;left:0;top:7px;width:8px;height:8px;border-radius:50%;background:currentColor}.rx-g .rx-gw .y{background:#E6F7EA}.rx-gw .y h4,.rx-gw .y li::before{color:#1E7A45}.rx-g .rx-gw .n{background:#FDEBEB}.rx-gw .n h4,.rx-gw .n li::before{color:#B5303F}
.rx-6 .rx-sl{width:100%;max-width:80px}.rx-6{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;justify-items:center;margin:4px 0 12px}.rx-g .rx-set{box-shadow:none;background:#F8F2F5}.rx-eq{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.rx-eq>div{display:flex;flex-direction:column;align-items:center;border-radius:16px;background:#F8F2F5;padding:9px 4px}.rx-eq small{font-size:12.500px;color:#6E5767}.rx-tm{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.rx-tm button{position:relative;border:0;border-radius:18px;background:#F8F2F5;padding:6px 5px 10px;color:#3B2340;display:flex;flex-direction:column;align-items:center;gap:3px;justify-content:flex-start}.rx-tm b{font-size:13.500px;line-height:1.300}.rx-tm i{font:700 12px system-ui;color:#fff;border-radius:99px;padding:2px 9px}.rx-tm small{font-size:12.500px;line-height:1.400;color:#6E5767}.rx-tm .no .rg-bust{opacity:.5}.rx-tm u{position:absolute;left:50%;top:34%;transform:translateX(-50%);background:#3B2340d9;color:#fff;border-radius:99px;font-size:12px;padding:2px 8px;text-decoration:none;white-space:nowrap}.rx-tm .c-atk{background:#D63A5D}.rx-tm .c-mag{background:#7A4CC8}.rx-tm .c-heal{background:#238A57}.rx-tm .c-tank{background:#346DB4}
.rx-sy{margin:8px 0 0!important;border-radius:14px;background:#EFE9FF;padding:9px 12px;font-size:13.500px!important;text-align:left}.rx-sy b{color:#5A3EA8;margin-right:7px}.rx-sy span,.rx-sy em{display:block;font-style:normal}.rx-sy em{color:#6E5767}.rx-sy.y{background:#DFF5E6}.rx-sy.y b{color:#1E7A45}.rx-g footer{text-align:center;font-size:13px;color:#6E5767;padding:2px 0 16px}.rx-syn{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:8px}.rx-syn span{font-size:13px;background:#EFE9FF;border-radius:99px;padding:5px 11px;color:#3B2340}.rx-syn span b{color:#5A3EA8;margin-right:5px}.rx-syn .n{background:#F4ECF0;color:#6E5767}.rx-syn button{border:0;border-radius:99px;background:#5A3EA8;color:#fff;font-weight:700;font-size:13px;padding:5px 14px;min-height:32px}
.rx-mile{display:flex;gap:7px;overflow-x:auto;padding:4px 0 10px;scrollbar-width:none}.rx-mile span{flex:none;border-radius:14px;background:#F4ECF0;padding:7px 11px;font-size:12.500px;color:#6E5767;text-align:center}.rx-mile b{display:block;font:800 17px var(--head,inherit)}.rx-mile .y{background:#FFE9A3;color:#5E4300}.rx-stk{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.rx-stk>div{border-radius:16px;background:#F4ECF0;padding:5px 3px 7px;text-align:center}.rx-stk .rg-bust{width:76%;margin:8px auto 0;display:block;filter:brightness(0);opacity:.16}.rx-stk small{font-size:12px;line-height:1.250;display:block;color:#6E5767}.rx-stk .y{background:#fff;transform:rotate(var(--r));box-shadow:0 0 0 3px #fff,0 3px 9px #3B234040}.rx-stk .y .rg-bust{filter:none;opacity:1}.rx-stk .y small{color:#3B2340;font-weight:700}.rx-stk .bs.y{background:linear-gradient(#FFF0B8,#fff)}.rx-stk .rg-bust *{animation:none!important}
.rx-cl{display:grid;gap:8px}.rx-cl button{display:flex;align-items:center;gap:10px;text-align:left;border:0;border-radius:20px;padding:6px 12px 6px 8px;background:linear-gradient(100deg,color-mix(in srgb,var(--c) 24%,#fff),#fff 60%);box-shadow:0 2px 8px #7A1F4814;color:#3B2340}.rx-cl .rg-bust{width:72px;flex:none}.rx-cl div{flex:1;min-width:0}.rx-cl b{display:block;font:800 15.500px var(--head,inherit)}.rx-cl small{font-size:13px;color:#6E5767;line-height:1.400}.rx-cl .no .rg-bust{opacity:.5}.rx-cl .rg-bust *,.rx-tm .rg-bust *{animation:none!important}
.rx-hm{display:grid;grid-template-columns:1fr 1fr;gap:5px;background:#fff;border-radius:99px;padding:4px;margin:0 auto 10px;max-width:420px;box-shadow:0 3px 10px #7A1F481f}.rx-hm button{border:0;background:none;border-radius:99px;min-height:42px;font-weight:800;color:#7A1F48}.rx-hm .on{background:linear-gradient(#FF8FB8,#E5508C);color:#fff}.rx-hm .h.on{background:linear-gradient(#F2703A,#B8282F)}.rg-mhd.rxh .rg-sc{filter:hue-rotate(-28deg) saturate(1.300) brightness(.72)}.rg-mb.rx-bk{background:linear-gradient(110deg,#E4F1FF,#fff 70%)}.rx-bk>span{display:flex}.rx-bk>span img{margin-right:-16px}.rx-bk>span img:last-child{margin:0}
@media (min-width:760px){.rx-g{max-width:760px;margin:0 auto}.rx-6{grid-template-columns:repeat(6,1fr)}.rx-stk{grid-template-columns:repeat(7,1fr)}.rx-pk{grid-template-columns:repeat(5,1fr)}.rx-nav,.rx-foot{max-width:760px;margin-left:auto;margin-right:auto}.rx-gt b{font-size:32px}.rx-ga .rg-pw{width:92%;margin:0 auto}}
@media (prefers-reduced-motion: reduce){.rg-root *,.rg-gx *{animation-duration:.01ms!important;animation-iteration-count:1!important}}
`; document.head.appendChild(s); })();
