/* บทเรียนสถานการณ์ "ครูชมพูพาทำ" สำหรับ TA สายสีชมพู
   s = ประโยคที่ TA ต้องพูด [อังกฤษ, ไทย, ครูอธิบาย, [ประโยคอื่นที่ใช้แทนได้]]
   turns = บทบาทสมมติ ผู้โดยสารพูด p = [[อังกฤษ, ไทย], ...] สุ่มมา 1 แบบ แล้ว TA ตอบด้วยประโยคข้อ a
   brief = เลขที่ Brief ที่ฉากนี้มาจาก (ถ้ามี) */
window.ENG_SCENES = [
{id:'sc1', t:'ผู้โดยสารถามทาง', e:'Giving directions', pic:'map', who:'นักท่องเที่ยว',
 sit:'นักท่องเที่ยวถือแผนที่ อยากไปตลาดมีนบุรี แต่ไม่แน่ใจว่าต้องลงสถานีไหน',
 s:[
  ['Take the train going to Min Buri.', 'ขึ้นรถไฟที่ไปทางมีนบุรี', 'going to แล้วตามด้วยชื่อปลายทาง ใช้บอกว่ารถขบวนนั้นวิ่งไปทางไหน ไม่ต้องจำชื่อสถานีให้ครบ บอกปลายทางก็พอ', ['Take the train to Min Buri.']],
  ['Get off at Talat Min Buri station.', 'ลงที่สถานีตลาดมีนบุรี', 'get off แปลว่าลงจากรถ ส่วน get on แปลว่าขึ้นรถ คู่นี้ใช้บ่อยที่สุดบนรถไฟฟ้า', ['Get off at Talat Min Buri.', 'Please get off at Talat Min Buri station.']],
  ['It takes about ten minutes.', 'ใช้เวลาประมาณ 10 นาที', 'It takes แล้วตามด้วยเวลา ใช้บอกว่าต้องใช้เวลาเท่าไร about แปลว่าประมาณ ใส่ไว้จะไม่ผิดถ้ารถช้านิดหน่อย', ['About ten minutes.', 'It takes around ten minutes.']]
 ],
 turns:[
  {p:[['Excuse me, how do I get to Min Buri Market?', 'ขอโทษค่ะ ไปตลาดมีนบุรียังไงคะ'], ['Which train goes to Min Buri?', 'รถขบวนไหนไปมีนบุรีครับ'], ['Hi, I want to go to Min Buri. Can you help me?', 'สวัสดีครับ ผมอยากไปมีนบุรี ช่วยหน่อยได้ไหม']], a:0},
  {p:[['Where should I get off?', 'ต้องลงที่ไหนคะ'], ['Which station is the market?', 'ตลาดอยู่สถานีไหนครับ']], a:1},
  {p:[['How long does it take?', 'ใช้เวลานานไหมคะ'], ['Is it far from here?', 'ไกลจากที่นี่ไหมครับ']], a:2}
 ]},
{id:'sc2', t:'ช่วยผู้โดยสารพิเศษตา', e:'Guiding a passenger', pic:'arm', who:'ผู้โดยสารพิเศษตา',
 sit:'ผู้โดยสารพิเศษตาเดินถือไม้เท้าขาว ขอให้ช่วยพาไปทางออก',
 s:[
  ['Of course. May I guide you?', 'ได้เลยครับ ให้ผมนำทางไหมครับ', 'ถามก่อนทุกครั้ง อย่าจับตัวผู้โดยสารเอง May I ขึ้นต้นแบบนี้สุภาพที่สุด', ['Sure. May I help you?', 'Of course. Can I guide you?']],
  ['Please hold my arm.', 'จับแขนผมไว้นะครับ', 'ให้ผู้โดยสารจับแขนเราเหนือข้อศอก แล้วเดินนำครึ่งก้าว ไม่ใช่จูงมือหรือดันหลัง', ['You can hold my arm.']],
  ['There are three steps down.', 'ข้างหน้ามีบันไดลง 3 ขั้น', 'There are แล้วตามด้วยจำนวน ใช้บอกสิ่งที่อยู่ข้างหน้า บอกก่อนถึงทุกครั้ง ทั้งบันได ประตู และช่องว่าง', ['Three steps down.', 'There are three steps going down.']]
 ],
 turns:[
  {p:[['Could you help me find the exit?', 'ช่วยพาไปทางออกได้ไหมคะ'], ['Excuse me, I can\'t see well. Can you help me?', 'ขอโทษครับ ผมมองไม่ค่อยเห็น ช่วยหน่อยได้ไหม']], a:0},
  {p:[['Yes, please. How should I follow you?', 'ค่ะ จะให้เดินตามยังไงคะ'], ['Thank you. What should I do?', 'ขอบคุณครับ ให้ผมทำยังไง']], a:1},
  {p:[['Is there anything in front of me?', 'ข้างหน้ามีอะไรไหมคะ'], ['Are there any stairs?', 'มีบันไดไหมครับ']], a:2}
 ]},
{id:'sc3', t:'รถหยุดกลางทาง', e:'Train delay', pic:'train', who:'ผู้โดยสารที่กังวล',
 sit:'ขบวนรถหยุดระหว่างสถานีนานกว่าปกติ ผู้โดยสารเริ่มกังวล เดินมาถาม TA',
 s:[
  ['The train will move again shortly.', 'รถจะเคลื่อนต่อในอีกสักครู่', 'shortly แปลว่าอีกไม่นาน ใช้แทนการบอกเวลาเป๊ะๆ ตอนที่เรายังไม่รู้แน่ว่ากี่นาที', ['The train will move soon.', 'We will move again soon.']],
  ['We are fixing a technical problem.', 'เรากำลังแก้ไขปัญหาทางเทคนิค', 'are แล้วตามด้วยกริยาเติม ing แปลว่ากำลังทำอยู่ตอนนี้ บอกผู้โดยสารว่ามีคนกำลังจัดการอยู่ เขาจะสบายใจขึ้น', ['There is a technical problem.', 'We have a technical problem.']],
  ['Please stay calm and stay inside the train.', 'กรุณาใจเย็นและอยู่ในขบวนรถ', 'ห้ามผู้โดยสารลงจากรถเองเด็ดขาด ประโยคนี้สำคัญที่สุดในเหตุรถหยุดกลางทาง พูดช้าๆ ชัดๆ', ['Please stay inside the train.', 'Please stay calm.']]
 ],
 turns:[
  {p:[['Why did the train stop?', 'ทำไมรถหยุดคะ'], ['When will we move?', 'เมื่อไรรถจะไปต่อครับ'], ['How long do we have to wait?', 'ต้องรออีกนานไหมคะ']], a:0},
  {p:[['What happened?', 'เกิดอะไรขึ้นครับ'], ['Is something wrong with the train?', 'รถมีปัญหาอะไรหรือเปล่าคะ']], a:1},
  {p:[['Can I open the door and walk?', 'ขอเปิดประตูเดินไปเองได้ไหมครับ'], ['I\'m late. Can I get off here?', 'ฉันสายแล้ว ขอลงตรงนี้ได้ไหมคะ']], a:2}
 ]},
{id:'sc4', t:'ประตูขัดข้อง', e:'Door out of service', pic:'door', who:'ผู้โดยสาร', brief:'52/69',
 sit:'TA ทำ Door Isolation แล้ว ติดสติกเกอร์ประตูขัดข้อง ผู้โดยสารยังยืนรอที่ประตูบานนั้น',
 s:[
  ['Sorry, this door is out of service.', 'ขอโทษครับ ประตูนี้งดใช้งาน', 'out of service แปลว่างดให้บริการ ใช้กับอุปกรณ์ที่ใช้ไม่ได้ เช่น ประตู ลิฟต์ เครื่องขายบัตร', ['This door is out of service.', 'Sorry, this door is not working.']],
  ['Please use the next door.', 'กรุณาใช้ประตูถัดไป', 'next แปลว่าถัดไป ชี้มือไปที่ประตูบานข้างๆ ไปพร้อมกัน ผู้โดยสารจะเข้าใจทันที', ['Please use another door.', 'Please use the other door.']],
  ['Please stand clear of the doors.', 'กรุณายืนห่างจากประตู', 'stand clear of แปลว่ายืนห่างจาก เป็นคำที่รถไฟทั่วโลกใช้ในประกาศ ผู้โดยสารต่างชาติคุ้นเคย', ['Please step away from the doors.', 'Please stand back from the door.']]
 ],
 turns:[
  {p:[['Can I get off here?', 'ลงประตูนี้ได้ไหมคะ'], ['Why isn\'t this door opening?', 'ทำไมประตูนี้ไม่เปิดครับ']], a:0},
  {p:[['So where should I go?', 'แล้วต้องไปทางไหนคะ'], ['Which door can I use?', 'ใช้ประตูไหนได้ครับ']], a:1},
  {p:[['Can I wait here by the door?', 'ยืนรอตรงประตูนี้ได้ไหมคะ'], ['Is it okay to lean on the door?', 'พิงประตูได้ไหมครับ']], a:2}
 ]},
{id:'sc5', t:'ที่นั่งสำรอง', e:'Priority seats', pic:'seat', who:'ผู้โดยสารวัยรุ่น', brief:'52/69',
 sit:'มีผู้สูงอายุยืนอยู่ข้างที่นั่งสำรอง ซึ่งมีผู้โดยสารวัยรุ่นนั่งเล่นโทรศัพท์อยู่',
 s:[
  ['Excuse me, this is a priority seat.', 'ขอโทษครับ ที่นั่งนี้เป็นที่นั่งสำรอง', 'priority seat คือที่นั่งสำรองสำหรับผู้สูงอายุ คนท้อง เด็กเล็ก และผู้พิการ ขึ้นต้นด้วย Excuse me ให้สุภาพก่อน', ['This is a priority seat.']],
  ['Could you offer it to this passenger, please?', 'ช่วยสละที่นั่งให้ผู้โดยสารท่านนี้ได้ไหมครับ', 'Could you ... please เป็นการขอร้องที่สุภาพที่สุด ไม่ใช่คำสั่ง ผู้โดยสารจะไม่รู้สึกเสียหน้า', ['Could you give your seat to this passenger, please?', 'Could you offer your seat, please?']],
  ['Thank you for your kindness.', 'ขอบคุณที่มีน้ำใจครับ', 'ขอบคุณทุกครั้งที่ผู้โดยสารให้ความร่วมมือ คนรอบข้างจะเห็นว่าเราสุภาพ', ['Thank you very much.', 'Thank you so much.']]
 ],
 turns:[
  {p:[['Yes? Is something wrong?', 'ครับ มีอะไรเหรอครับ'], ['Sorry, did you say something?', 'ขอโทษค่ะ พูดกับฉันเหรอคะ']], a:0},
  {p:[['Oh, what should I do?', 'อ๋อ แล้วต้องทำยังไงครับ'], ['Oh, I didn\'t know.', 'อ้าว ไม่รู้มาก่อนเลยค่ะ']], a:1},
  {p:[['Sure, here you go.', 'ได้ครับ เชิญเลยครับ'], ['No problem.', 'ไม่เป็นไรค่ะ']], a:2}
 ]},
{id:'sc6', t:'ลืมของไว้บนรถ', e:'Lost property', pic:'help', who:'ผู้โดยสารที่ลืมกระเป๋า',
 sit:'ผู้โดยสารวิ่งมาบอกว่าลืมกระเป๋าไว้บนขบวนรถที่เพิ่งออกไป',
 s:[
  ['What color is your bag?', 'กระเป๋าสีอะไรครับ', 'What color is แล้วตามด้วยของ ใช้ถามสี ถามลักษณะของให้ละเอียดก่อนแจ้ง CCR จะหาได้เร็วขึ้น', ['What does your bag look like?']],
  ['Where did you sit?', 'คุณนั่งตรงไหนครับ', 'did แล้วตามด้วยกริยาช่องหนึ่ง ใช้ถามเรื่องที่ผ่านไปแล้ว ห้ามใช้ sat หลัง did', ['Which car were you in?', 'Where were you sitting?']],
  ['Please wait here. I will contact the staff.', 'กรุณารอตรงนี้ ผมจะติดต่อเจ้าหน้าที่ให้', 'I will แปลว่าผมจะทำให้ บอกผู้โดยสารว่าเราจะทำอะไรต่อ เขาจะยอมรอได้ง่ายขึ้น', ['Please wait here. I will call the staff.', 'Please wait. I will contact the station.']]
 ],
 turns:[
  {p:[['I left my bag on the train!', 'ฉันลืมกระเป๋าไว้บนรถค่ะ'], ['My bag is still on that train!', 'กระเป๋าผมยังอยู่บนรถขบวนนั้นครับ']], a:0},
  {p:[['It\'s black, with a small key chain.', 'สีดำ มีพวงกุญแจเล็กๆ ค่ะ'], ['It\'s a blue backpack.', 'เป้สีน้ำเงินครับ']], a:1},
  {p:[['Near the door, in the first car. What now?', 'ใกล้ประตู ตู้แรกค่ะ แล้วยังไงต่อคะ'], ['In the middle. Can you find it?', 'ตรงกลางครับ หาให้ได้ไหม']], a:2}
 ]},
{id:'sc7', t:'ผู้โดยสารไม่สบาย', e:'Sick passenger', pic:'sick', who:'ผู้โดยสารที่หน้ามืด',
 sit:'ผู้โดยสารยืนจับราว หน้าซีด บอกว่ารู้สึกเวียนหัว',
 s:[
  ['Please sit down here.', 'เชิญนั่งตรงนี้ก่อนครับ', 'ให้นั่งก่อนเสมอ กันล้ม ประโยคสั้นที่สุดคือดีที่สุดตอนฉุกเฉิน', ['Please have a seat.', 'Sit down here, please.']],
  ['Are you okay? Do you need help?', 'ไหวไหมครับ ต้องการความช่วยเหลือไหม', 'Are you okay ถามอาการ Do you need help ถามว่าต้องการให้ช่วยไหม ถามทั้งสองอย่างจะรู้ว่าต้องเรียกใคร', ['Are you all right?', 'Do you need any help?']],
  ['I will call for help at the next station.', 'ผมจะเรียกเจ้าหน้าที่มาช่วยที่สถานีถัดไป', 'call for help แปลว่าเรียกคนมาช่วย แล้วแจ้ง CCR ตามขั้นตอนทันที', ['I will get help at the next station.', 'I will call the staff at the next station.']]
 ],
 turns:[
  {p:[['I feel dizzy.', 'ฉันเวียนหัวค่ะ'], ['I don\'t feel well.', 'ผมรู้สึกไม่ค่อยดีครับ']], a:0},
  {p:[['Thank you. I feel a little better.', 'ขอบคุณค่ะ ดีขึ้นนิดหน่อย'], ['My head hurts.', 'ผมปวดหัวครับ']], a:1},
  {p:[['Yes, I think I need a doctor.', 'ค่ะ คิดว่าต้องหาหมอ'], ['Please help me.', 'ช่วยผมด้วยครับ']], a:2}
 ]},
{id:'sc8', t:'ถึงสถานีปลายทาง', e:'Last station', pic:'station', who:'ผู้โดยสารที่หลับ',
 sit:'รถถึงสถานีปลายทางแล้ว ยังมีผู้โดยสารนั่งหลับอยู่ในตู้ ระหว่าง TA เดินตรวจขบวน',
 s:[
  ['Excuse me, this is the last station.', 'ขอโทษครับ ที่นี่สถานีสุดท้ายแล้ว', 'last station คือสถานีปลายทาง ปลุกด้วยเสียงก่อน ไม่ต้องเขย่าตัว', ['This is the last station.', 'This is the final station.']],
  ['This train is not in service.', 'ขบวนนี้ไม่ให้บริการผู้โดยสารแล้ว', 'not in service แปลว่าไม่ให้บริการ ใช้บอกว่ารถขบวนนี้จะไม่รับผู้โดยสารต่อ', ['This train is out of service.']],
  ['Please take all your belongings.', 'กรุณานำสัมภาระติดตัวไปด้วย', 'belongings แปลว่าของใช้ส่วนตัว เป็นคำในประกาศรถไฟ ช่วยลดของลืมบนรถ', ['Please take your things.', 'Please take all your bags.']]
 ],
 turns:[
  {p:[['Hmm? Where are we?', 'หืม ถึงไหนแล้วครับ'], ['Oh, did I fall asleep?', 'อ้าว ฉันหลับไปเหรอคะ']], a:0},
  {p:[['Can I stay on the train and go back?', 'นั่งต่อแล้วกลับไปเลยได้ไหมครับ'], ['Is the train going back?', 'รถจะวิ่งกลับไหมคะ']], a:1},
  {p:[['Okay, I\'ll get off now.', 'โอเค จะลงเดี๋ยวนี้ครับ'], ['Alright, thank you.', 'ได้ค่ะ ขอบคุณค่ะ']], a:2}
 ]}
];
