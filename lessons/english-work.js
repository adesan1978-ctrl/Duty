/* ศัพท์งานจาก WI/OI สายสีชมพู และประโยคฝึกอ่านประกาศ
   ความหมายภาษาไทยยึดตามที่เขียนไว้ในเอกสาร WI/OI ในชั้นหนังสือของแอป (ช่อง s = เอกสารที่พบ) */
(function(){
const V = [
 ['Finger Rule','หลักการชี้แล้วพูด ชี้นิ้วและพูดย้ำก่อนทำแต่ละขั้น','ฟิงเกอร์ รูล','Always use the Finger Rule before you open the doors.','OI-0005'],
 ['Route Clear, Track Clear','เส้นทางปลอดภัย ทางวิ่งปลอดภัย (คำพูดตอนทำ Finger Rule ก่อนเคลื่อนที่)','รูท เคลียร์ แทร็ก เคลียร์','Say "Route Clear, Track Clear" before you move the train.','OI-0005'],
 ['Hostling Panel','แผงควบคุมสำหรับขับรถด้วยมือ อยู่ที่ตู้หัวท้ายขบวน','ฮอสต์ลิ่ง แพเนิล','There is a Hostling Panel in car A1 and car B1.','OI-0003'],
 ['Emergency Stop','ปุ่มหยุดรถฉุกเฉิน','อิเมอร์เจนซี่ สต็อป','Press the Emergency Stop button.','OI-0003'],
 ['Secure Train','ทำให้ขบวนรถหยุดนิ่งอยู่ในสภาพปลอดภัย','ซีเคียว เทรน','The TA presses the Emergency Stop to secure the train.','WI-004'],
 ['Crew Key','กุญแจพนักงาน ใช้ไขสวิตช์ต่างๆ บนรถ','ครู คีย์','Use the Crew Key to turn the switch.','OI-0006'],
 ['Square Key','กุญแจสี่เหลี่ยม อยู่ในชุดกุญแจประจำตัว TA คู่กับ Crew Key','สแควร์ คีย์','The key set has a Crew Key and a Square Key.','OI-0006'],
 ['Handportable Radio','วิทยุสื่อสารแบบพกพา อุปกรณ์ประจำตัว TA','แฮนด์พอร์ทะเบิล เรดิโอ','Report to the controller by Handportable Radio.','OI-0006'],
 ['Interior Crew Switch','สวิตช์เปิดปิดประตูจากภายในรถ','อินทีเรียร์ ครู สวิตช์','Open the door with the Interior Crew Switch.','WI-004'],
 ['Exterior Crew Switch','สวิตช์เปิดปิดประตูจากภายนอกรถ','เอ็กซ์ทีเรียร์ ครู สวิตช์','Close the door with the Exterior Crew Switch.','WI-004'],
 ['Door Isolate Switch','สวิตช์ตัดประตูที่ขัดข้องออกจากระบบ','ดอร์ ไอโซเลท สวิตช์','Turn the Door Isolate Switch from Reset to Isolate.','OI-0005'],
 ['Platform Side','ฝั่งชานชาลา','แพลตฟอร์ม ไซด์','Open the doors on the platform side.','OI-0004'],
 ['Walkway Side','ฝั่งทางเดินฉุกเฉิน','วอล์คเวย์ ไซด์','The walkway side is opposite the platform.','OI-0004'],
 ['Evacuation Walkway','ทางเดินฉุกเฉินข้างทางวิ่ง ใช้พาผู้โดยสารเดินไปสถานี','อีแวคคิวเอชั่น วอล์คเวย์','Passengers walk to the station on the Evacuation Walkway.','WI-004'],
 ['Evacuation Stair','บันไดอพยพ ที่ทีมช่วยเหลือนำมาติดตั้ง','อีแวคคิวเอชั่น สแตร์','The rescue team sets up the Evacuation Stair.','WI-004'],
 ['Emergency Ladder','บันไดฉุกเฉิน เก็บไว้ใต้ที่นั่งผู้โดยสาร','อิเมอร์เจนซี่ แลดเดอร์','The Emergency Ladder is under the passenger seat.','WI-004'],
 ['Controlled Evacuation','การอพยพผู้โดยสารภายใต้การควบคุม','คอนโทรลด์ อีแวคคิวเอชั่น','A controlled evacuation goes to the nearest station.','WI-004'],
 ['Uncontrolled Evacuation','การอพยพที่ไม่อยู่ภายใต้การควบคุม เช่น เหตุฉุกเฉินที่รอเจ้าหน้าที่ไม่ได้','อันคอนโทรลด์ อีแวคคิวเอชั่น','An uncontrolled evacuation happens in an emergency.','WI-004'],
 ['Detrain','ให้ผู้โดยสารลงจากรถ','ดีเทรน','We will detrain passengers at the next station.','WI-006'],
 ['Rescue Team','ทีมช่วยเหลือ','เรสคิว ทีม','The rescue team is on the way.','WI-004'],
 ['Conductor Rail','รางจ่ายไฟฟ้า','คอนดัคเตอร์ เรล','Do not touch the conductor rail.','WI-004'],
 ['Grounding','การต่อลงดิน ทำหลังตัดไฟที่รางจ่ายไฟ','กราวน์ดิ้ง','Grounding is complete.','WI-004'],
 ['Line Controller','ผู้ควบคุมเส้นทางการเดินรถ (LC)','ไลน์ คอนโทรลเลอร์','Call the Line Controller by radio.','WI-004'],
 ['Depot Controller','ผู้ควบคุมเส้นทางการเดินรถในศูนย์ซ่อมบำรุง (DC)','ดีโป คอนโทรลเลอร์','Wait for the Depot Controller to approve.','WI-003'],
 ['Station Supervisor','นายสถานี (SS)','สเตชั่น ซูเปอร์ไวเซอร์','Please ask the Station Supervisor.','WI-004'],
 ['Station Person','เจ้าหน้าที่สถานี (SP)','สเตชั่น เพอร์ซัน','A station person will help you.','WI-004'],
 ['Lookout Man','เจ้าหน้าที่ให้สัญญาณรถไฟฟ้าเข้าออกโรงซ่อมบำรุง','ลุคเอาท์ แมน','Wait for the signal from the Lookout Man.','WI-003'],
 ['Shift Leader','หัวหน้ากะโรงซ่อมบำรุง','ชิฟท์ ลีดเดอร์','Report to the shift leader.','WI-003'],
 ['Handover Point','จุดส่งต่อขบวนรถ ก่อนเคลื่อนเข้าโรงซ่อมบำรุง','แฮนด์โอเวอร์ พอยท์','Stop the train at the Handover Point.','OI-0005'],
 ['Traffic Light','สัญญาณไฟหน้า Track บริเวณทางเข้าโรงซ่อมบำรุง','แทรฟฟิก ไลท์','The traffic light is yellow.','OI-0005'],
 ['Track Switch','ประแจ','แทร็ก สวิตช์','Check the track switch position.','WI-003'],
 ['Train Crew Room','ห้องพนักงานประจำขบวน ที่สถานีวัดพระศรีมหาธาตุ (PK16)','เทรน ครู รูม','Go back to the Train Crew Room.','OI-0006'],
 ['Train Washing Plant','เครื่องล้างรถไฟฟ้า','เทรน วอชชิ่ง แพลนท์','The train goes through the Train Washing Plant.','WI-011'],
 ['Command Light','สัญญาณไฟสั่งการหน้าเครื่องล้างรถ','คอมมานด์ ไลท์','Stop when the Command Light is red.','WI-011']
];
window.ENG.push({id:'wk', t:'ศัพท์งานจาก WI/OI', e:'Work Words', v:V.map(x => x.slice(0, 4)), p:[], d:[], q:[], src:Object.fromEntries(V.map(x => [x[0], x[4]]))});

/* ประโยคฝึกอ่านประกาศ เป็นประโยคตัวอย่างสำหรับฝึกออกเสียงเท่านั้น ไม่ใช่สคริปต์ประกาศทางการ */
window.ENG_ANN = [
 ['The next station is Muang Thong Thani.','สถานีต่อไป เมืองทองธานี','เดอะ เน็กซ์ท สเตชั่น อิส เมืองทองธานี'],
 ['The next station is Wat Phra Sri Mahathat.','สถานีต่อไป วัดพระศรีมหาธาตุ','เดอะ เน็กซ์ท สเตชั่น อิส วัดพระศรีมหาธาตุ'],
 ['This train terminates at Min Buri.','รถขบวนนี้สิ้นสุดที่สถานีมีนบุรี','ดิส เทรน เทอร์มิเนทส์ แอท มีนบุรี'],
 ['Change here for the MRT Purple Line.','เปลี่ยนไปรถไฟฟ้าสายสีม่วงได้ที่สถานีนี้','เชนจ์ เฮียร์ ฟอร์ ดิ เอ็มอาร์ที เพอร์เพิล ไลน์'],
 ['Doors are closing. Please stand clear of the doors.','ประตูกำลังปิด กรุณายืนห่างจากประตู','ดอร์ส อาร์ โคลสซิ่ง พลีส สแตนด์ เคลียร์ ออฟ เดอะ ดอร์ส'],
 ['Please mind the gap between the train and the platform.','กรุณาระวังช่องว่างระหว่างรถกับชานชาลา','พลีส ไมนด์ เดอะ แก็ป บีทวีน เดอะ เทรน แอนด์ เดอะ แพลตฟอร์ม'],
 ['Please hold the handrail at all times.','กรุณาจับราวตลอดเวลา','พลีส โฮลด์ เดอะ แฮนด์เรล แอท ออล ไทมส์'],
 ['Please do not lean against the doors.','กรุณาอย่าพิงประตู','พลีส ดู น็อท ลีน อะเกนสท์ เดอะ ดอร์ส'],
 ['Please keep your belongings with you.','กรุณาดูแลสัมภาระของท่าน','พลีส คีพ ยัวร์ บีลองอิ้งส์ วิธ ยู'],
 ['Please offer your seat to the elderly, pregnant women, children and people with disabilities.','กรุณาเสียสละที่นั่งให้ผู้สูงอายุ สตรีมีครรภ์ เด็ก และผู้ที่ต้องการความช่วยเหลือเป็นพิเศษ','พลีส ออฟเฟอร์ ยัวร์ ซีท ทู ดิ เอลเดอร์ลี่ เพรกเนนท์ วีเมน ชิลเดรน แอนด์ พีเพิล วิธ ดิสอะบิลิตี้ส์'],
 ['We apologize for the delay. The train will move shortly.','ขออภัยในความล่าช้า รถจะเคลื่อนที่ในอีกสักครู่','วี อะพอลละไจซ์ ฟอร์ เดอะ ดีเลย์ เดอะ เทรน วิล มูฟ ชอร์ทลี่'],
 ['Please stay calm and follow the instructions of our staff.','กรุณาอยู่ในความสงบ และปฏิบัติตามคำแนะนำของเจ้าหน้าที่','พลีส สเตย์ คาล์ม แอนด์ ฟอลโลว์ ดิ อินสตรัคชั่นส์ ออฟ อาวเออร์ สตาฟฟ์']
];
})();
