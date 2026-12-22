/* ท่าเล่นของน้องชมพู ชุดละ 3 ท่า ไม่ซ้ำกัน ทำเองเป็นพักๆ พร้อมเปลี่ยนสีหน้า (โหลดหลัง doll.js) */
(function(){
'use strict'; if (!window.DOLL || !DOLL.ey) return;
/* ท่า: [ชื่อ, มิลลิวินาที, ตา, ปาก, ของลอยข้างหัว, {ส่วน:'x,y,องศา,กว้าง,สูง|...'}] ใส่ *n ท้ายเพื่อทำซ้ำ, ตา/ปากแบบ a>b เปลี่ยนกลางท่า, - คือใช้หน้าเดิม */
const LM = '12,-7,150', RM = '-12,-7,-150', UM = '-17,5,-60', step = n => ({'leg.a':`0,-6,0|0*${n}`, 'leg.b':`0|0,-6,0*${n}`});
const A = {
 '':[['จับแก้มเขินๆ',2300,'arc','small','heart',{'arm.l':`${LM}|12,-9,146*3`, 'arm.r':`${RM}|-12,-9,-146*3`, head:'0,0,7|0,0,-7*2'}],
  ['จ๊ะเอ๋',2600,'sleep>big','small>big','spark',{'arm.l':'8,-20,168|8,-20,168|8,-20,168|0,0,95|0,0,110', 'arm.r':'-8,-20,-168|-8,-20,-168|-8,-20,-168|0,0,-95|0,0,-110', head:'0,2,0|0,2,0|0,2,0|0,-4,6,1.04,1.04|0,-2,-4'}],
  ['ดีใจตัวลอย',1900,'arc','big','note',{all:'0,0,0,1.07,.9|0,-15,-5|0,0,0,1.07,.9|0,-15,5', 'arm.l':'0|0,0,110*2', 'arm.r':'0|0,0,-110*2'}]],
 ta:[['ตะเบ๊ะ',2400,'-','small','spark',{'arm.l':'2,-16,165|2,-16,165|2,-16,165', all:'0,-2,0,.98,1.03|0,-2,0,.98,1.03|0,-2,0,.98,1.03'}],
  ['เดินตรวจชานชาลา',3600,'-','small','q',{all:'-7,0,-2|-13,0,0|-6,0,2|6,0,2|13,0,0|6,0,-2', head:'0,0,-9|0,0,-9|0,0,0|0,0,9|0,0,9|0', ...step(4)}],
  ['เรียบร้อย ผ่าน',2000,'wink','smile','bang',{head:'0,3,4|0,-1,0*2', 'arm.r':'0,0,-75|0,0,-85|0,0,-75'}]],
 thai:[['จีบมือช้าๆ',4200,'arc','small','flower',{'arm.l':'0,0,100|0,-2,118|0,0,30|0,0,10', 'arm.r':'0,0,-20|0,0,-30|0,-2,-105|0,0,-118', head:'0,0,-8|0,0,-8|0,0,8|0,0,8', all:'-4,0,-3|-4,1,-3|4,0,3|4,1,3'}],
  ['อมยิ้มเอียงอาย',2800,'arc','small','heart',{'arm.r':`${RM}|${RM}|${RM}`, head:'0,1,-9|0,2,-12|0,1,-9'}],
  ['ย่อรับแขก',2600,'arc','smile','spark',{all:'0,0,0,1.03,.93|0,0,3,1.03,.92|0,0,0,1.03,.93', 'arm.l':'0,0,40|0,0,46|0,0,40', 'arm.r':'0,0,-40|0,0,-46|0,0,-40', 'leg.b':'5,-2,-10|5,-2,-10|5,-2,-10'}]],
 pilot:[['ส่องหาทาง',2900,'-','o','bang',{'arm.l':'3,-15,162|3,-15,162|3,-15,162|3,-15,162', head:'0,0,-10|-2,0,-12|2,0,10|2,0,12', all:'-3,0,-4|-3,0,-4|3,0,5|3,0,5'}],
  ['ยักคิ้วหลิ่วตา',1800,'wink','smirk','spark',{head:'0,0,11|0,-1,9|0,0,11', 'arm.r':'0,0,-22|0,0,12|0,0,-22'}],
  ['กางปีกเอียงลม',3000,'big','big','cloud',{'arm.l':'0,0,58|0,0,72|0,0,52', 'arm.r':'0,0,30|0,0,18|0,0,40', all:'-6,-6,-15|6,-10,15|-4,-5,-10'}]],
 chef:[['ชิมหนึ่งคำ',2800,'big>arc','o>tongue','food',{'arm.r':`${RM}|${RM}|-10,-6,-140|0,0,-20`, head:'0,2,5|0,2,5|0,-3,-5|0,-2,4'}],
  ['ลูบพุง',2400,'arc','tongue','heart',{'arm.l':'8,-1,-40|14,2,-55*3', body:'0,0,0,1.05,.97|0,0,0,1,1*3'}],
  ['พริกไทยเข้าจมูก',2200,'sleep>big','wavy>o','puff',{head:'0,-3,-9|0,-4,-13|0,-4,-15|0,7,14|0,1,0', body:'0,0,0,.97,1.04|0,0,0,.96,1.05|0,0,0,.96,1.05|0,0,0,1.08,.9|0'}]],
 hero:[['เบ่งกล้าม',2400,'-','teeth','spark',{'arm.l':'0,-4,128|0,-4,150*2', 'arm.r':'0,0,-16|0,0,-34*2', body:'0,0,0,1.06,1.02|0,0,0,1.02,1*2'}],
  ['หัวเราะแบบฮีโร่',2300,'-','big','bang',{body:'0,-1,0,1.04,.97|0,1,0,.99,1.02*5', head:'0,-3,-9|0,-3,-7*5'}],
  ['ลงจอดท่าเท่',1900,'-','smirk','puff',{all:'0,-34,0,.95,1.06|0,0,0,1.13,.8|0,0,0,1.09,.86|0,0,0,1.09,.86', 'arm.l':'0,0,100|0,0,-20|0,0,-20|0,0,-20', head:'0|0,3,8|0,3,8|0,0,-3'}]],
 depot:[['ปาดเหงื่อ',2400,'arc','teeth','sweat',{'arm.l':'8,-24,165|18,-25,172|6,-24,162|16,-25,172', head:'0,0,-6|0,0,4|0,0,-6|0,0,2'}],
  ['ก้มฟังเสียงเครื่อง',3000,'big','o','q',{all:'7,0,10|9,1,15|9,1,16|7,0,12', head:'3,2,9|4,3,12|4,2,9|4,3,12'}],
  ['ตบพุงชอบใจ',1700,'arc','big','bang',{'arm.l':'10,0,-52|2,0,0*3', body:'0,0,0,1.05,.95|0*3', all:'0,0,-3|0,0,3*2'}]],
 concert:[['ดีดกีตาร์ลม',2300,'-','teeth','note',{'arm.l':'0,0,60|0,2,66|0,0,60', 'arm.r':'-10,6,50|-10,2,74*6', all:'-3,0,-8|-1,-2,-11*3', 'leg.b':'5,-3,-14|5,-3,-14|5,-3,-14'}],
  ['กระโดดตามจังหวะ',1900,'arc','big','note',{all:'0,-20,-6|0,0,0,1.09,.88|0,-20,6|0,0,0,1.09,.88', 'arm.l':'0,0,140|0,0,60*2', 'leg.a':'0,0,14|0*2', 'leg.b':'0,0,-14|0*2'}],
  ['ชี้นิ้วขึ้นฟ้า',1800,'wink','tongue','spark',{'arm.r':'4,-6,-28|4,-6,-20|4,-6,-28', all:'-6,0,-13|-6,-1,-11|-6,0,-13', head:'0,0,-5|0,0,-8|0,0,-5'}]],
 night:[['หาวยาวๆ',3800,'sleep','big','zz',{'arm.l':'0,-4,120|0,-6,150|0,-5,140|0,0,20', 'arm.r':'0,-4,-120|0,-6,-145|0,-5,-135|0,0,-20', body:'0,0,0,.97,1.05|0,0,0,.95,1.08|0,0,0,.96,1.06|0,0,0,1.05,.95', head:'0,-3,-7|0,-5,-9|0,-4,-7|0,4,3'}],
  ['กอดน้องหมี',3600,'sleep','small','heart',{'arm.l':'17,-3,-46|18,-3,-50|17,-3,-46', 'arm.r':'-13,0,48|-13,0,52|-13,0,48', all:'0,0,-6|0,0,6|0,0,-6', head:'-2,3,-9|-2,3,-7|-2,3,-9'}],
  ['ลืมตาข้างเดียว',3200,'half>sleep','small>snore','q',{head:'0,-4,-4|0,-4,7|0,-3,3|0,4,8'}]],
 beach:[['ดูดน้ำมะพร้าว',3200,'-','o>smirk','heart',{'arm.r':'-16,6,-52|-16,5,-55|-16,6,-52|0', head:'2,4,8|2,5,9|2,4,8|0,-3,-8'}],
  ['เอนหลังรับแดด',4200,'-','small','sun',{all:'-5,0,-14|-6,1,-17|-6,1,-16|-5,0,-14', 'arm.l':'0,-8,150|0,-8,154|0,-8,150|0,-8,150', 'leg.b':'3,-6,-22|3,-6,-28|3,-6,-20|3,-6,-24'}],
  ['ส่ายเอวฮาวาย',3000,'-','smile','flower',{body:'-5,0,-5|5,0,5*3', 'arm.l':'0,0,70|0,0,95*2', 'arm.r':'0,0,-95|0,0,-70*2'}]],
 rain:[['เงยดูฟ้า',2900,'big','o','drop',{head:'0,-3,-13|0,-3,-15|0,-3,-12|0,2,4', 'arm.l':'0,0,68|0,-2,74|0,0,68|0,0,10'}],
  ['ฟ้าร้อง ตกใจ',1900,'big','wavy','bang',{all:'0,-10,0,.94,1.08|-2,0,0,1.08,.88|2,0,0,1.08,.88|-2,0,0,1.08,.88|2,0,0,1.08,.9', 'arm.l':'0,0,120|10,-12,162|10,-12,160|10,-12,162|10,-12,160'}],
  ['ฝนหยุดแล้ว เย้',2100,'arc','smile','sun',{all:'0,0,5|0,-12,-4*2', 'arm.l':'0,0,60|0,0,115*2', head:'0,0,-6|0,0,6*2'}]],
 grad:[['ซับน้ำตา',3000,'shine','wavy','tear',{'arm.l':'10,-18,166|13,-18,170*3', head:'0,3,-7|0,4,-9*3', body:'0,1,0,1.01,.98|0*3'}],
  ['คิดออกแล้ว',2800,'half>shine','small>big','bang',{head:'0,3,9|0,4,11|0,4,9|0,-4,-5|0,-3,3', 'arm.l':`${LM}|${LM}|${LM}|0,-6,150|0,-8,158`}],
  ['วิ่งไปรับปริญญา',2200,'arc','big','note',{all:'-10,-4,6|-4,0,8|4,-5,8|10,0,6', 'arm.l':'0,0,60|0,0,-30*2', ...step(5)}]],
 friend:[['ส่งจูบ',2600,'arc>-','small>smile','heart',{'arm.r':`${UM}|${UM}|8,0,14|8,0,10`, head:'0,2,-6|0,2,-6|0,-1,8|0,0,6'}],
  ['กอดตัวเอง',3200,'arc','small','heart',{'arm.l':'16,-4,-60|17,-4,-64|16,-4,-60', 'arm.r':'-17,8,70|-18,8,74|-17,8,70', all:'0,0,-7|0,0,7|0,0,-7', body:'0,0,0,.96,1.01|0,0,0,.95,1.01|0,0,0,.96,1.01'}],
  ['บินวนดีใจ',3000,'-','big','spark',{all:'-12,-14,-10|0,-22,0|12,-14,10|0,-8,0', 'leg.a':'0,0,14|0,0,-6|0,0,10', 'leg.b':'0,0,-10|0,0,6|0,0,-14'}]],
 astro:[['เดินบนดวงจันทร์',4200,'-','o','star',{all:'-11,-12,-6|-4,0,-2|4,-14,4|11,0,2|4,-10,-4', 'leg.a':'0,-4,20|0|0,-4,-14|0|0,-4,16', 'leg.b':'0,-4,-14|0|0,-4,20|0|0,-4,-12'}],
  ['นั่นดาวอะไร',3000,'big','o','q',{'arm.l':'0,-6,138|0,-7,146|0,-6,138|0,-7,146', head:'-2,-3,-12|-2,-4,-14|-2,-3,-12|-2,-4,-14'}],
  ['ส่ายไปในอวกาศ',3600,'shine','smile','star',{all:'0,-16,24|0,-20,-24|0,-14,14', 'arm.l':'0,0,80|0,0,20|0,0,60'}]],
 winter:[['จิบโกโก้',3200,'arc','o>small','steam',{'arm.r':`${RM}|-12,-8,-154|${RM}|0,0,-16`, head:'2,2,7|2,3,9|2,2,7|0,-1,-6'}],
  ['ถูมือไปมา',2200,'sleep','wavy','puff',{'arm.l':'15,-2,-42|17,3,-50*6', 'arm.r':'-15,3,46|-13,-2,40*6', head:'0,3,-3|0,3,3*3'}],
  ['ฮัดชิ้ว',2100,'sleep>shine','wavy>o','drop',{head:'0,-3,-8|0,-4,-13|0,-5,-15|0,8,15|0,1,-3', all:'0|0|0,-2,-4|0,-5,8|0'}]],
 lung:[['ยืดเส้นซ้ายขวา',3600,'arc','smile','leaf',{'arm.l':'0,-8,160|0,-8,168|0,0,30|0,0,20', 'arm.r':'0,0,30|0,0,24|2,-8,-40|2,-8,-46', body:'4,0,12|5,0,14|-4,0,-12|-5,0,-14'}],
  ['วิ่งอยู่กับที่',2400,'round','big','sweat',{all:'0,-6,2|0,0,-2*5', 'arm.l':'0,0,50|0,0,-20*5', 'arm.r':'0,0,44|0,0,-10*5', ...step(6)}],
  ['อากาศดีจัง',2800,'arc','small','leaf',{head:'0,-4,-8|0,-5,-10|0,-4,-7', 'arm.l':'0,0,75|0,0,85|0,0,75', body:'0,0,0,1.04,1.04|0,0,0,1.06,1.05|0,0,0,1,1'}]],
 bunny:[['แทะแครอท',2300,'arc','small','food',{'arm.r':`${RM}|-12,-9,-154*4`, head:'1,3,4|1,1,4*8'}],
  ['ได้ยินเสียงอะไร',2300,'big','o','bang',{hat:'0,-3,0,1,1.12|0,-3,-5,1,1.14|0,-3,5,1,1.12', all:'0,-3,0,.96,1.05|0,-3,-4,.96,1.05|0,-3,5,.96,1.05', head:'0|0,0,-8|0,0,9'}],
  ['กระโดดซ้ายขวา',2000,'wink','buck','note',{all:'-12,-14,-9|-12,0,0,1.09,.88|0,-15,0|12,0,0,1.09,.88|6,-14,9', 'arm.l':'0,0,90|0,0,10|0,0,90', 'arm.r':'0,0,-90|0,0,-10|0,0,-90'}]],
 kitty:[['เลียอุ้งมือ',2800,'sleep','tongue','paw',{'arm.l':`${LM}|12,-10,156*4`, head:'-2,3,-9|-2,0,-6*4'}],
  ['เชิดใส่',2800,'sleep>half','small>cat','dots',{head:'5,-3,15|6,-4,17|6,-4,16|0,1,-4', body:'2,0,3|2,0,4|2,0,4|0'}],
  ['นวดแป้ง',2800,'arc','cat','heart',{'arm.l':'12,2,-46|12,-7,-36*4', 'arm.r':'-12,-7,36|-12,2,46*4', all:'0,1,-3,1.02,.96|0,1,3,1.02,.96*2'}]],
 crown:[['โบกมือแบบเจ้าหญิง',3000,'arc','small','spark',{'arm.l':'0,-5,140|0,-5,154*4', head:'0,0,6|0,0,8|0,0,5'}],
  ['ป้องปากหัวเราะ',2300,'arc','small','flower',{'arm.l':`${LM}|${LM}|${LM}`, body:'0,-1,0|0,1,0*4', head:'2,0,8|2,1,9*2'}],
  ['ถอนสายบัว',2800,'sleep','small','heart',{all:'0,0,0,1.04,.9|0,0,-2,1.05,.88|0,0,0,1.04,.9', 'arm.l':'0,0,34|0,0,40|0,0,34', head:'0,3,-7|0,4,-8|0,3,-7'}]],
 unicorn:[['เหม่อฝันหวาน',3800,'shine','small','cloud',{'arm.l':`${LM}|${LM}|${LM}|${LM}`, 'arm.r':`${RM}|${RM}|${RM}|${RM}`, head:'-2,0,-9|0,-1,0|2,0,9|0'}],
  ['ย่ำเท้าควบม้า',2200,'-','big','star',{all:'0,-9,-7|0,0,4*4', 'leg.a':'-3,-7,18|0*4', 'leg.b':'0|3,-7,-18*4'}],
  ['สะบัดแผงคอ',1800,'arc','smile','spark',{head:'0,-2,-15|0,-1,15*3', hat:'0,0,-5|0,0,5*3'}]],
 seer:[['ร่ายมนตร์',3600,'sleep>shine','small>smirk','star',{'arm.l':'0,-3,90|10,-8,125|4,0,70|0,-3,100', 'arm.r':'0,-3,-60|-8,-8,-90|0,-3,-40|0,-3,-70', all:'0,-5,-3|0,-8,3|0,-5,-3'}],
  ['กระซิบความลับ',3000,'half','smirk','dots',{all:'-4,2,-9,1.08,1.08|-5,2,-11,1.1,1.1|-4,2,-9,1.08,1.08', 'arm.l':`${LM}|${LM}|${LM}`}],
  ['เห็นอนาคต',2300,'big','o','bang',{head:'0,-4,0,1.03,1.05|0,-4,-5,1.04,1.05|0,-4,5,1.04,1.05', all:'0,-6,0|-1,-6,0|1,-6,0|-1,-6,0', 'arm.l':'0,0,95|0,0,100|0,0,95'}]],
 captain:[['ดูเวลา',3000,'half','small','dots',{'arm.l':'14,-10,-70|14,-11,-72|14,-10,-70|0', head:'-3,4,-8|-3,5,-9|-3,4,-8|0,0,2'}],
  ['พยักหน้าอนุมัติ',2200,'half','smirk','bang',{head:'0,4,0|0,-1,0|0,4,0|0', 'arm.r':'0,0,-16|0,0,-18|0,0,-16'}],
  ['เผลอยิ้มหวาน',2400,'arc','big','flower',{head:'0,0,9|0,-1,11|0,0,8', body:'0,0,0,1.02,.98|0*2'}]],
 cny:[['หัวเราะลงพุง',2400,'arc','big','coin',{body:'0,-2,0,1.05,.96|0,1,0,.99,1.02*6', head:'0,-2,-8|0,-2,-5*3', 'arm.l':'12,-2,-50|12,-2,-50|12,-2,-50'}],
  ['แจกซองให้เลย',2600,'wink','smile','heart',{'arm.l':'-3,-8,52,1.18,1.18|-4,-9,58,1.24,1.24|-3,-8,52,1.18,1.18', all:'-4,0,-7|-5,0,-9|-4,0,-7'}],
  ['ตีกลองรับปีใหม่',2200,'round','teeth','note',{'arm.l':'8,-8,80|8,0,-30*4', 'arm.r':'-8,2,60|-6,-6,-10*4', all:'0,1,-4|0,-3,4*4'}]]
};
/* จังหวะชีวิต: เว้นกี่วินาทีต่อท่า และท่าเอียงคอตอนอยู่เฉยๆ [วินาที, 'คีย์เฟรม'] */
const P = {'':[5,7,5,'0,0,-3|0,0,4'], ta:[7,9,7,'0|0|0,0,-4|0|0,0,4'], thai:[8,11,8,'0,0,-7|0,1,7'], pilot:[5,8,3.4,'0,-1,-5|0,0,3|0,-1,6'], chef:[5,8,2.8,'0,0,-4|0,1,4'], hero:[6,8,6,'0,-1,-2|0,-2,3'], depot:[6,9,1.4,'0,1.5,0|0,0,0'], concert:[2.5,4.5,.9,'0,2,-5|0,-1,5'], night:[8,12,7,'0,2,5|0,4,10|0,1,3'], beach:[8,12,7,'-1,0,-8|0,1,-4|1,0,3'], rain:[4,7,3,'0,0,-4|2,0,5|-1,1,-2|0,0,3'], grad:[5,8,5,'0,1,3|0,-1,-3'], friend:[5,7,4,'0,1,-7|0,1,-5|0,1,6'], astro:[7,10,8,'-2,-2,-8|2,-3,8'], winter:[5,8,.5,'.6,1,-2|-.6,1,-1.5'], lung:[6,8,4.4,'0,-2,0,1.01,1.02|0,1,0'], bunny:[3,5,1.6,'0,-1,-4|0,1,3|0,-1,5'], kitty:[6,10,6.5,'0,0,-3|0,0,-3|3,-1,10|3,-1,10'], crown:[7,10,7,'0,-1,3|0,-1,-3'], unicorn:[5,8,5,'-1,-2,-9|1,-2,9'], seer:[7,10,8,'0,1,-3|2,1,-9|-1,0,4'], captain:[8,12,9,'0|0|0|0,0,-3|0'], cny:[4,7,2.2,'0,-1,-5|0,1,5']};
const EM = {heart:['<path d="M0 6C-10-1-7-8-3-7Q-.5-6.500 0-4Q.5-6.500 3-7C7-8 10-1 0 6Z" fill="#FF5F93"/>',1.4], spark:['<path d="M0-9L2.300-2.300L9 0L2.300 2.300L0 9L-2.300 2.300L-9 0L-2.300-2.300Z" fill="#FFC93A"/>',1.1], star:['<path d="M0-8l2.400 5 5.600.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.600-.8z" fill="#FFD23F"/>',1], note:['<path d="M-3 7a3.200 3.200 0 1 1 0-4.500V-9L8-11V4a3.200 3.200 0 1 1-2.200-3.200V-6.500L-.8-5V5z" fill="#8E6BF0"/>',1], bang:['<path d="M-1.900-10H1.900L1.100 1H-1.100Z" fill="#FF8A3D" stroke="#FF8A3D" stroke-width="1.500" stroke-linejoin="round"/><circle cy="6" r="2.200" fill="#FF8A3D"/>',1.1], q:['<path d="M-4-5q0-5 4.500-5T5-5.500Q5-2.500 1.500-1T.5 2.500" stroke="#5E9CE0" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx=".5" cy="7.500" r="2" fill="#5E9CE0"/>',1.1], sweat:['<path d="M0-8Q7 2 4 6T-4 6Q-7 2 0-8Z" fill="#7CCBF7"/><path d="M-2 3q.5 2.500 2.500 2.500" stroke="#fff" stroke-width="1.400" fill="none" stroke-linecap="round"/>',1], zz:['<path d="M-7-2H1L-7 7H1M4-10H9L4-4H9" stroke="#8E78E0" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',1.1], food:['<ellipse rx="8" ry="6.500" fill="#F2B25C"/><path d="M-7-1Q0-9 7-1Q4 2 2 0T-3 1T-7-1Z" fill="#FF8FB1"/><path d="M-3-4l1 1M2-5l0 1.200M4-2l1 .6" stroke="#fff" stroke-width="1.300" stroke-linecap="round"/>',1], flower:['<g fill="#FF9CC2"><circle cy="-5" r="3.800"/><circle cx="4.800" cy="-1.500" r="3.800"/><circle cx="3" cy="4" r="3.800"/><circle cx="-3" cy="4" r="3.800"/><circle cx="-4.800" cy="-1.500" r="3.800"/></g><circle r="2.800" fill="#FFD23F"/>',1], cloud:['<path d="M-9 5a4.500 4.500 0 0 1 1-8.500a6.500 6.500 0 0 1 12-1a5 5 0 0 1 5 9.500z" fill="#fff" stroke="#B9DDF5" stroke-width="1.300"/>',1.1], puff:['<g fill="#fff" stroke="#D8CBE0" stroke-width="1.200"><circle cx="-4" cy="2" r="4"/><circle cx="4" cy="-2" r="5"/><circle cx="6" cy="6" r="2.600"/></g>',1], sun:['<circle r="5" fill="#FFC93A"/><path d="M0-10v2M0 8v2M-10 0h2M8 0h2M-7-7l1.500 1.500M5.500 5.500L7 7M7-7L5.500-5.500M-5.500 5.500L-7 7" stroke="#FFC93A" stroke-width="2.200" stroke-linecap="round"/>',1.1], leaf:['<path d="M-7 7Q-9-7 8-8Q9 8-7 7Z" fill="#5DC58A"/><path d="M-7 7L3-3" stroke="#fff" stroke-width="1.400" stroke-linecap="round"/>',1], paw:['<g fill="#F2994A"><ellipse cy="3" rx="4.800" ry="4"/><circle cx="-5.500" cy="-2" r="2"/><circle cx="-2" cy="-5" r="2"/><circle cx="2" cy="-5" r="2"/><circle cx="5.500" cy="-2" r="2"/></g>',1.1], dots:['<rect x="-12" y="-6" width="24" height="12" rx="6" fill="#fff" stroke="#D8CBE0" stroke-width="1.200"/><g fill="#8C7A94"><circle cx="-5.500" r="1.700"/><circle r="1.700"/><circle cx="5.500" r="1.700"/></g>',1], coin:['<circle r="7.500" fill="#FFD23F" stroke="#E8A92C" stroke-width="1.600"/><rect x="-2.300" y="-2.300" width="4.600" height="4.600" fill="#E8A92C"/>',1], steam:['<path d="M-4 7q-4-4 0-8t0-8M4 7q-4-4 0-8t0-8" stroke="#C9B7C4" stroke-width="2.200" fill="none" stroke-linecap="round"/>',1]};
EM.drop = EM.tear = EM.sweat;
const kf = s => { const m = /^(.*?)(?:\*(\d+))?$/.exec(s), L = m[1].split('|'), n = +(m[2] || 1), one = q => { const [x = 0, y = 0, r = 0, a = 1, b = a] = q.split(',').map(Number); return `translate(${x}px,${y}px) rotate(${r}deg) scale(${a},${b})`; }; let o = []; for (let i = 0; i < n; i++) o = o.concat(L.map(one)); return o; };
const Z = 'translate(0px,0px) rotate(0deg) scale(1,1)', calm = matchMedia('(prefers-reduced-motion: reduce)');
const css = document.createElement('style'); css.textContent = Object.keys(P).map((k, i) => { const f = kf(P[k][3]); return `@keyframes hP${i}{0%,100%{transform:${f[0]}}${f.slice(1).map((x, n) => `${((n + 1) / f.length * 100).toFixed(1)}%{transform:${x}}`).join('')}}.dl.live.p-${k || 'x'} .d-head{animation:hP${i} ${P[k][2]}s ease-in-out infinite}`; }).join('') + `.p-night .d-lid{animation-duration:7s}.wmini{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.wmini button{border:0;border-radius:16px;min-height:48px;padding:6px 8px;background:var(--card);color:var(--ink);font:600 14px/1.3 var(--head);box-shadow:0 2px 0 var(--line);cursor:pointer}.wmini button:active{transform:translateY(2px)}@media (prefers-reduced-motion:reduce){.dl .d-head{animation:none!important}}`; document.head.appendChild(css);
/* ท่าที่ต้องวางของมือซ้ายก่อน ไม่ให้บังหน้า */
const PUT = {depot:[0, 2], night:[0], chef:[1], cny:[0, 2]};
const stop = d => { if (d && d._pl) { const f = d._pl; d._pl = null; f(); } };
function play(d, n){
 if (!d || !d.animate || calm.matches) return; const L = A[d.dataset.doll]; if (!L) return; stop(d);
 if (n == null) { do n = Math.random() * L.length | 0; while (n === d._n); } d._n = n; const [, T, ey, mo, em, K] = L[n], an = [], tm = [], q = s => d.querySelector(s), e = q('.d-ey'), m = q('.d-mo'), e0 = e && e.innerHTML, m0 = m && m.innerHTML, set = i => { const a = ey.split('>'), b = mo.split('>'), x = a[Math.min(i, a.length - 1)], y = b[Math.min(i, b.length - 1)]; if (e) e.innerHTML = x === '-' || e.dataset.k ? e0 : DOLL.ey(x); if (m) m.innerHTML = y === '-' ? m0 : DOLL.mo(y); };
 for (const k in K) { const g = q('.d-' + k); if (!g) continue; const f = kf(K[k]).map(t => ({transform: t})); try { an.push(g.animate([{transform: Z}, ...f, {transform: Z}], {duration: T, easing: 'ease-in-out', composite: 'add'})); } catch(er){} }
 tm.push(setTimeout(() => set(0), T * .1), setTimeout(() => set(1), T * .56)); let g = null; const E = EM[em];
 if (E) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.innerHTML = [0, 1, 2].map(i => `<g transform="translate(${[74, 86, 2][i]} ${[-2, 14, 4][i]})"><g class="em${i}" opacity="0"><g transform="scale(${(E[1] * [1.150, .75, .7][i]).toFixed(2)})">${E[0]}</g></g></g>`).slice(0, ['heart', 'spark', 'star', 'note', 'flower', 'leaf', 'coin'].includes(em) ? 3 : 1).join(''); d.appendChild(g); g.querySelectorAll('[class^="em"]').forEach((x, i) => an.push(x.animate([{opacity: 0, transform: 'translateY(8px) scale(.2)'}, {opacity: 1, transform: 'translateY(0) scale(1.250)', offset: .22}, {opacity: 1, transform: 'translateY(-3px) scale(1)', offset: .7}, {opacity: 0, transform: 'translateY(-14px) scale(.8)'}], {duration: T * .72, delay: T * (.18 + i * .07), fill: 'backwards', easing: 'ease-out'}))); }
 const fin = () => { tm.forEach(clearTimeout); an.forEach(x => { try { x.cancel(); } catch(er){} }); d.classList.remove('put'); if (g) g.remove(); if (e) e.innerHTML = e0; if (m) m.innerHTML = m0; };
 if ((PUT[d.dataset.doll] || []).includes(n)) d.classList.add('put'); d._pl = fin; tm.push(setTimeout(() => stop(d), T + 30)); d._nx = Date.now() + T + gap(d); return L[n][0];
}
const gap = d => { const p = P[d.dataset.doll] || P['']; return (p[0] + Math.random() * (p[1] - p[0])) * 1000; }, busy = d => d._pl || ['hop', 'spin', 'nod', 'dance', 'sig'].some(c => d.classList.contains(c));
const a0 = DOLL.act; DOLL.act = (d, k) => { stop(d); if (d) d._nx = Date.now() + 3000 + gap(d); a0(d, k); }; DOLL.play = play; DOLL.acts = id => (A[id || ''] || A['']).map(x => x[0]);
setInterval(() => { if (document.hidden || calm.matches || document.documentElement.classList.contains('lx-lite')) return; const n = Date.now(), H = innerHeight;
 const cv = document.documentElement.classList.contains('covd'); document.querySelectorAll(cv ? '#layer .dl.live[data-m="1"],.fx-root .dl.live[data-m="1"]' : '.dl.live[data-m="1"]').forEach(d => { if (!d._nx) { d._nx = n + 1500 + Math.random() * 2500; return; } if (n < d._nx || busy(d)) return; const b = d.getBoundingClientRect(); if (!b.width || b.bottom < 40 || b.top > H - 60) return; play(d); }); }, 500);
})();
