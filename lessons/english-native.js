/* เรียนตัวต่อตัวกับครูเอ็มมาและครูไมค์ 20 คาบ: tc ครู (E เอ็มมา ลอนดอน, M ไมค์ ซีแอตเทิล)  L ลำดับในคาบ
   s ครูพูด [อังกฤษ, ไทย]   r พูดตามครู [อังกฤษ, ไทย, จุดที่ต้องระวัง]   d ฝึกเปลี่ยนคำ [คำสั่ง, [[คำที่ครูให้, ประโยคเต็ม, ไทย]]]
   q ครูถาม ตอบเอง [อังกฤษ, ไทย, [[ตัวอย่าง, ไทย]], [[คำที่ได้ยิน, ครูตอบ, ไทย]], [ตอบอย่างอื่น ครูตอบ, ไทย]]
   h ฟังแล้วเลือก [เสียง, คำถาม, [ตัวแรกถูก], เพราะ]   n ตำราพูดแบบหนึ่ง คนจริงพูดอีกแบบ [ตำรา, คนจริง, อธิบาย] */
window.ENG_NAT = [
{id:'n1', tc:'E', p:0, t:'ทักทายแบบที่คนพูดกันจริง', e:'Saying hello', g:'เลิกท่อง I am fine, thank you, and you แล้วทักให้เป็นธรรมชาติ', L:[
 ['s',"Hi there! I'm Emma, and I'm from London. It's lovely to meet you.",'สวัสดีจ้า ฉันเอ็มมา มาจากลอนดอน ยินดีที่ได้เจอนะ'],
 ['s',"Today we're going to say hello the way people really do.",'วันนี้เราจะมาทักทายแบบที่คนเขาพูดกันจริงๆ'],
 ['n','How are you? I am fine, thank you, and you?','How are you doing? Not bad, thanks. You?','แบบแรกถูกไวยากรณ์ แต่ฟังเหมือนท่องหนังสือ คนอังกฤษตอบสั้นแล้วโยนกลับเลย'],
 ['r','How are you doing?','เป็นไงบ้าง','doing พูดเร็วๆ ติดกับ you เป็น ฮาวอายูดูอิ้ง'],
 ['r','Not bad, thanks.','ก็ดีนะ ขอบใจ','ไม่ได้แปลว่าแย่ แปลว่าสบายดี ลงท้าย thanks อย่าลืมเสียง s'],
 ['s','Not bad means good. We British people love saying it.','Not bad แปลว่าดี คนอังกฤษชอบพูดคำนี้มาก'],
 ['d','ครูให้คำมา ตอบว่า ก็ เติมคำนั้น ขอบใจ',[['pretty good','Pretty good, thanks.','ดีเลย ขอบใจ'],['a bit tired','A bit tired, thanks.','เหนื่อยนิดหน่อย ขอบใจ'],['really good','Really good, thanks.','ดีมากเลย ขอบใจ']]],
 ['q',"Now it's your turn. How are you doing today?",'ทีนี้ตาเธอ วันนี้เป็นไงบ้าง',[['Not bad, thanks. You?','ก็ดี ขอบใจ แล้วเธอล่ะ'],['A bit tired, but good.','เหนื่อยนิดหน่อย แต่ดี']],
  [[['not bad','not too bad',"can't complain"],"That's great to hear!",'ดีใจที่ได้ยินแบบนั้น'],[['tired','sleepy','exhausted'],'Oh no, I hope you can rest soon.','โถ ขอให้ได้พักเร็วๆ นะ'],[['bad','sick','terrible'],"Oh, I'm sorry to hear that.",'โถ เสียใจด้วยนะ'],[['good','fine','great','well','okay','ok','not bad'],"That's great to hear!",'ดีใจที่ได้ยินแบบนั้น']],['I see! Thanks for telling me.','เข้าใจแล้ว ขอบคุณที่เล่าให้ฟัง']],
 ['n','What are you doing?','What are you up to?','ถามเพื่อนว่าทำอะไรอยู่แบบเป็นกันเอง ใช้ up to จะเหมือนเจ้าของภาษามาก'],
 ['r','What are you up to?','ทำอะไรอยู่','up to เชื่อมกันเป็น อัพทู'],
 ['h','Not bad, thanks. You?','ครูรู้สึกยังไง',['สบายดี','ไม่ค่อยดี','เบื่อ'],'Not bad คือสบายดี และ You? คือถามกลับสั้นๆ'],
 ['r','Not bad, thanks. You?','ก็ดี ขอบใจ แล้วเธอล่ะ','ขึ้นเสียงสูงตรง You'],
 ['s',"Brilliant! You sound so natural already.",'เยี่ยมเลย ฟังเป็นธรรมชาติแล้วนะ']]},
{id:'n2', tc:'M', p:0, t:'แนะนำตัวให้คนอยากคุยต่อ', e:'Introducing yourself', g:'บอกชื่อ งาน และที่อยู่แบบไม่แข็ง', L:[
 ['s',"Hey! I'm Mike. I'm from Seattle, and I love coffee.",'หวัดดี ผมไมค์ มาจากซีแอตเทิล ชอบกาแฟมาก'],
 ['s',"Let's talk about you today. It's the easiest topic in the world.",'วันนี้คุยเรื่องเธอกัน หัวข้อที่ง่ายที่สุดในโลก'],
 ['n','My name is Fah.',"I'm Fah.",'คุยต่อหน้ากันพูด I’m แล้วตามด้วยชื่อ ส่วน My name is เก็บไว้ใช้ตอนขึ้นเวทีหรือสัมภาษณ์งาน'],
 ['r','Nice to meet you.','ยินดีที่ได้รู้จัก','meet you พูดติดกันเป็น มีทชู'],
 ['r','Nice to meet you, too.','ยินดีเช่นกัน','ลงเสียงหนักที่ too'],
 ['n','I am an employee of a train company.','I work on the trains in Bangkok.','เล่าว่าทำอะไรทุกวัน เข้าใจง่ายกว่าบอกตำแหน่ง'],
 ['r','I work on the trains in Bangkok.','ฉันทำงานบนรถไฟฟ้าในกรุงเทพ','ตัว r ใน trains ม้วนลิ้น ห้ามเป็นเทน'],
 ['d','บอกว่าทำงานกับ เติมคำที่ครูให้',[['at a station','I work at a station.','ฉันทำงานที่สถานี'],['with passengers','I work with passengers.','ฉันทำงานกับผู้โดยสาร'],['at night','I work at night.','ฉันทำงานกลางคืน']]],
 ['q','So, what do you do?','แล้วเธอทำงานอะไร',[['I work on the Pink Line.','ฉันทำงานที่สายสีชมพู'],['I help passengers on the trains.','ฉันช่วยผู้โดยสารบนรถ']],
  [[['train','trains','line','station','passenger','passengers'],"Oh, cool! That sounds like an interesting job.",'โอ้ เท่เลย ฟังดูเป็นงานที่น่าสนใจนะ'],[['student','study'],"Nice! What do you study?",'ดีเลย เรียนอะไรอยู่']],['Oh, nice! Tell me more about it.','ดีเลย เล่าให้ฟังอีกสิ']],
 ['q','And where do you live?','แล้วอยู่ที่ไหน',[['I live in Bangkok.','ฉันอยู่กรุงเทพ'],['I live near Min Buri.','ฉันอยู่แถวมีนบุรี']],
  [[['bangkok','buri','nonthaburi','pathum','thani','near'],"I've heard it's a great place.",'ได้ยินมาว่าน่าอยู่มาก']],["Sounds nice. I'd love to visit.",'ฟังดูดี อยากไปบ้าง']],
 ['h','What do you do?','ประโยคนี้ถามอะไร',['ทำงานอะไร','กำลังทำอะไรอยู่','อยากทำอะไร'],'What do you do ถามอาชีพ ส่วนกำลังทำอะไรคือ What are you doing'],
 ['r','What do you do?','เธอทำงานอะไร','พูดเร็วเป็น วอดดะยูดู'],
 ['s','Awesome. Now you can meet anyone.','สุดยอด ทีนี้ไปรู้จักใครก็ได้แล้ว']]},
{id:'n3', tc:'E', p:0, t:'ชวนคุยเรื่องเล็กๆ', e:'Small talk', g:'เงียบในลิฟต์ก็ไม่อึดอัด เปิดเรื่องด้วยอากาศกับวันนี้', L:[
 ['s',"Hello again! Do you know what British people always talk about?",'เจอกันอีกแล้ว รู้ไหมคนอังกฤษคุยเรื่องอะไรกันตลอด'],
 ['s','The weather! It is the perfect way to start a chat.','เรื่องอากาศ เป็นวิธีเริ่มคุยที่ดีที่สุด'],
 ['n','Today the weather is very hot.',"It's so hot today, isn't it?",'เติม isn’t it ท้ายประโยค เหมือนคำว่า เนอะ คนฟังจะตอบต่อได้เอง'],
 ['r',"It's so hot today, isn't it?",'วันนี้ร้อนจัง เนอะ','isn’t it ออกเสียงติดกันเป็น อิสสึนิท ลงเสียงต่ำตอนจบ'],
 ['d','เปลี่ยนคำว่า ร้อน เป็นคำที่ครูให้',[['cold',"It's so cold today, isn't it?",'วันนี้หนาวจัง เนอะ'],['busy',"It's so busy today, isn't it?",'วันนี้คนเยอะจัง เนอะ'],['quiet',"It's so quiet today, isn't it?",'วันนี้เงียบจัง เนอะ']]],
 ['s','When someone says that to you, just agree and add one more thing.','พอมีคนพูดแบบนั้นมา ก็เห็นด้วยแล้วเติมอีกนิด'],
 ['r','I know! I need some water.','จริง อยากกินน้ำเลย','I know ตรงนี้แปลว่า จริงด้วย ไม่ใช่ ฉันรู้แล้ว'],
 ['q',"It's so hot today, isn't it?",'วันนี้ร้อนจัง เนอะ',[['I know! I want an iced tea.','จริง อยากกินชาเย็น'],['Yes, it is. I love the rain more.','ใช่ ฉันชอบฝนมากกว่า']],
  [[['know','yes','yeah','really','hot','so'],"Right? Let's stay inside today.",'ใช่ไหมล่ะ วันนี้อยู่ในร่มกันเถอะ']],["Ha, maybe you're used to it!",'ฮ่า เธอคงชินแล้วสินะ']],
 ['r','Any plans for the weekend?','เสาร์อาทิตย์มีแผนอะไรไหม','ไม่ต้องมี Do you have คนพูดกันสั้นๆ แบบนี้'],
 ['q','Any plans for the weekend?','เสาร์อาทิตย์มีแผนอะไรไหม',[["I'm going to sleep all day.",'จะนอนทั้งวัน'],["I'm working, actually.",'จริงๆ ต้องทำงาน']],
  [[['sleep','rest','nothing','bed'],"Good for you! Everyone needs that.",'ดีแล้ว ใครๆ ก็ต้องพัก'],[['work','working','shift'],"Oh, I hope it's an easy shift.",'โถ ขอให้เป็นกะที่สบายๆ นะ'],[['family','friend','friends','mom','eat','see'],"Lovely! Have a great time.",'น่ารัก ขอให้สนุกนะ']],['Sounds fun! Enjoy it.','ฟังดูสนุก ขอให้มีความสุขนะ']],
 ['h',"I know!",'เพื่อนบ่นว่าร้อน แล้วเราตอบ I know! แปลว่าอะไร',['จริงด้วย','รู้แล้ว ไม่ต้องบอก','ฉันรู้คำตอบ'],'น้ำเสียงเห็นด้วย แปลว่า จริงด้วย'],
 ['s','Lovely chat! You kept it going, and that is the hard part.','คุยสนุกมาก เธอคุยต่อได้ นั่นแหละส่วนที่ยาก']]},
{id:'n4', tc:'M', p:0, t:'เล่าเรื่องเมื่อวาน', e:'Talking about yesterday', g:'ใช้อดีตให้ติดปาก และออกเสียง ed ให้ถูก', L:[
 ['s',"Hey, good to see you! How was your day yesterday?",'หวัดดี ดีใจที่ได้เจอ เมื่อวานเป็นไงบ้าง'],
 ['s',"Let's practice telling little stories. First, the ending sound.",'มาฝึกเล่าเรื่องสั้นๆ กัน เริ่มจากเสียงท้ายก่อน'],
 ['n','work-ed (เวิร์คเค็ด)','worked (เวิร์คทฺ)','ed ส่วนใหญ่ไม่ใช่ เอ็ด เป็นแค่เสียง t หรือ d เบาๆ ท้ายคำ จะเป็น อิด ก็ต่อเมื่อคำนั้นลงท้ายด้วย t หรือ d เช่น wanted'],
 ['r','I worked yesterday.','เมื่อวานฉันทำงาน','worked ลงท้ายเป็นเสียง ทฺ เบาๆ'],
 ['r','I called my mom.','ฉันโทรหาแม่','called ลงท้ายเป็นเสียง ดฺ'],
 ['r','I wanted to sleep.','ฉันอยากนอน','wanted สองพยางค์ ว้อนทิด'],
 ['h','I watched a movie.','ได้ยินเสียงท้าย watched เป็นแบบไหน',['ทฺ เบาๆ','เอ็ด ชัดๆ','ไม่มีเสียงท้ายเลย'],'watched ออกเสียงว่า ว็อชทฺ'],
 ['d','เล่าว่าเมื่อวานทำอะไร เปลี่ยนคำที่ครูให้เป็นอดีต',[['cook dinner','I cooked dinner.','ฉันทำข้าวเย็น'],['go shopping','I went shopping.','ฉันไปซื้อของ'],['see my friends','I saw my friends.','ฉันเจอเพื่อน']]],
 ['q','So, what did you do yesterday?','แล้วเมื่อวานทำอะไรมา',[['I worked and then I went home.','ทำงานแล้วก็กลับบ้าน'],['I watched a movie with my friends.','ดูหนังกับเพื่อน']],
  [[['work','worked'],'You work hard! Did you rest after that?','ขยันจัง แล้วได้พักไหม'],[['watched','movie','series','watch'],'Oh, nice! Was it good?','ดีเลย สนุกไหม'],[['slept','sleep','home','stayed'],'That sounds like a perfect day to me.','สำหรับผม นั่นคือวันที่สมบูรณ์แบบ'],[['ate','eat','cooked','dinner','food'],"Now I'm hungry!",'ผมหิวเลย']],['Nice! And then what happened?','ดีเลย แล้วยังไงต่อ']],
 ['r','It was so much fun.','สนุกมากเลย','so much fun ห้ามพูด very fun นะ คนฟังจะรู้ทันทีว่าไม่ใช่เจ้าของภาษา'],
 ['n','It was very fun.','It was so much fun.','fun ใช้คู่กับ so much ส่วน very ใช้กับคำอย่าง good หรือ happy'],
 ['s',"That's a real story! Tell me another one next time.",'เล่าเรื่องได้จริงแล้ว คราวหน้าเล่าให้ฟังอีกนะ']]},
{id:'n5', tc:'E', p:0, t:'บอกแผนและนัดเพื่อน', e:'Making plans', g:'ชวน ตอบรับ และเลื่อนนัดแบบน่ารัก', L:[
 ['s','Hi! Imagine we are friends, and we want to meet up this week.','หวัดดี สมมติว่าเราเป็นเพื่อนกัน แล้วอยากเจอกันอาทิตย์นี้'],
 ['n','I will go to the market tomorrow.',"I'm going to the market tomorrow.",'แผนที่ตั้งใจไว้แล้วใช้ I’m going to ส่วน will ใช้ตอนเพิ่งตัดสินใจเดี๋ยวนั้น'],
 ['r',"I'm going to the market tomorrow.",'พรุ่งนี้ฉันจะไปตลาด','market ออกเสียงท้าย t เบาๆ'],
 ['r','Do you want to come?','อยากไปด้วยกันไหม','want to พูดเร็วเป็น วอนนะ'],
 ['d','ชวนว่า อยาก เติมคำ ไหม',[['get some food','Do you want to get some food?','ไปหาอะไรกินกันไหม'],['watch a movie','Do you want to watch a movie?','ดูหนังกันไหม'],['grab a coffee','Do you want to grab a coffee?','ไปกินกาแฟกันไหม']]],
 ['q','Do you want to grab a coffee after work?','เลิกงานแล้วไปกินกาแฟกันไหม',[["I'd love to! What time?",'อยากไปมาก กี่โมงดี'],["Sorry, I can't today. Maybe tomorrow?",'โทษที วันนี้ไม่ได้ พรุ่งนี้ได้ไหม']],
  [[["can't",'cannot','sorry','busy','no','tomorrow'],"No worries! Let's do it another day.",'ไม่เป็นไรเลย ไว้วันอื่นก็ได้'],[['love','yes','sure','okay','ok','great','time','yeah'],"Great! How about five o'clock?",'เยี่ยม ห้าโมงดีไหม']],['Lovely. Just text me later.','ดีเลย เดี๋ยวค่อยส่งข้อความมานะ']],
 ['r',"How about five o'clock?",'ห้าโมงดีไหม','How about ใช้เสนอความคิด เสียงท้ายขึ้นนิดๆ'],
 ['r','Can we make it six instead?','ขอเลื่อนเป็นหกโมงแทนได้ไหม','make it ใช้เปลี่ยนเวลานัดได้เลย'],
 ['n','Can we change the time to six?','Can we make it six instead?','make it สั้นกว่าและเป็นกันเองกว่า'],
 ['h',"I'm running a bit late.",'เพื่อนโทรมาบอกว่าอะไร',['จะไปสายนิดหน่อย','กำลังวิ่งออกกำลัง','มาถึงแล้ว'],'running late แปลว่ากำลังจะสาย ไม่เกี่ยวกับวิ่ง'],
 ['r',"I'm running a bit late.",'ฉันจะสายนิดหน่อย','late ปิดท้ายด้วย t'],
 ['s',"See you at six, then! That was a very natural chat.",'งั้นเจอกันหกโมง คุยได้เป็นธรรมชาติมาก']]},
{id:'n6', tc:'M', p:1, t:'เสียงท้ายคำ จุดที่คนไทยหายบ่อยสุด', e:'Final sounds', g:'ฟังออกและพูดออก ต่างกันแค่เสียงเดียว', L:[
 ['s','Today is sound day! We only fix one thing, but it changes everything.','วันนี้วันแก้เสียง แก้แค่อย่างเดียว แต่เปลี่ยนไปทั้งหมด'],
 ['s','In Thai, many ending sounds disappear. In English, we need them.','ภาษาไทยเสียงท้ายหายไปหลายเสียง แต่อังกฤษขาดไม่ได้'],
 ['h','ice','ได้ยินคำไหน',['ice','I','eye'],'ice มีเสียง ส ลากท้าย I กับ eye ไม่มี'],
 ['h','I like rice.','ครูชอบอะไร',['rice ข้าว','right ขวา','rye ขนมปังไรย์'],'rice จบด้วยเสียง ส ส่วน right จบด้วย ทฺ'],
 ['r','I like rice.','ฉันชอบข้าว','ปล่อยลม ส ท้าย rice ยาวๆ เหมือนลมรั่ว'],
 ['r','Two tickets, please.','ตั๋วสองใบค่ะ','tickets มีสองเสียงท้าย ท กับ ส รวมเป็น ทิคคิทส์'],
 ['d','พูดเป็นหลายอัน เติม s ให้ได้ยิน',[['stop','It has five stops.','มันมีห้าป้าย'],['bag','She has two bags.','เธอมีกระเป๋าสองใบ'],['minute','Wait ten minutes.','รอสิบนาที']]],
 ['h','He walked home.','เรื่องนี้เกิดเมื่อไร',['เกิดไปแล้ว','ทำเป็นประจำ','กำลังจะทำ'],'walked มีเสียง ทฺ ท้าย แปลว่าเป็นอดีต'],
 ['r','He walked home.','เขาเดินกลับบ้าน','walked จบด้วย คทฺ ต่อกัน'],
 ['r','Please hold the handrail.','กรุณาจับราวบันได','hold ลิ้นแตะ ล แล้วจบที่ ดฺ อย่าเป็น โฮ'],
 ['q','What food do you like? Give me two things.','ชอบกินอะไร บอกมาสองอย่าง',[['I like noodles and mangoes.','ชอบก๋วยเตี๋ยวกับมะม่วง'],['I like rice and eggs.','ชอบข้าวกับไข่']],
  [[['noodles','mangoes','eggs','fruits','snacks','vegetables','prawns','shrimps','rice'],'I heard that ending sound! Well done.','ได้ยินเสียงท้ายชัดเลย เก่งมาก'],[['noodle','mango','egg'],"Yummy! Remember the s at the end.",'น่ากิน อย่าลืมเสียง s ข้างหลังนะ']],['Yummy! You are making me hungry.','น่ากิน ทำผมหิวเลย']],
 ['s','Great work. Keep that ending, and people will understand you right away.','ดีมาก เก็บเสียงท้ายไว้ แล้วคนจะเข้าใจเธอทันที']]},
{id:'n7', tc:'E', p:1, t:'R กับ L ไม่ให้สลับกัน', e:'R and L', g:'พูด right แล้วไม่กลายเป็น light', L:[
 ['s','Right or light? One little sound makes a different word.','Right หรือ light เสียงเดียวเปลี่ยนคำไปเลย'],
 ['s','For L, touch the back of your top teeth. For R, do not touch anything.','ตัว L ให้ลิ้นแตะหลังฟันบน ตัว R ลิ้นห้ามแตะอะไรเลย'],
 ['h','right','ได้ยินคำไหน',['right','light','white'],'right ลิ้นม้วนถอย ปากห่อนิดๆ'],
 ['h','glass','ได้ยินคำไหน',['glass','grass','gas'],'glass มีเสียง ล ชัด ลิ้นแตะหลังฟัน'],
 ['r','Turn right, please.','เลี้ยวขวาค่ะ','เริ่มด้วยปากห่อเหมือนจะพูด อู แล้วค่อยออกเสียง'],
 ['r','The light is red.','ไฟเป็นสีแดง','light ลิ้นแตะ red ลิ้นไม่แตะ'],
 ['r','The lift is on your right.','ลิฟต์อยู่ทางขวามือ','lift กับ right อยู่ประโยคเดียวกัน ช้าๆ ก่อน'],
 ['d','บอกว่า อยู่ทางขวามือ เปลี่ยนของที่ครูให้',[['the restroom','The restroom is on your right.','ห้องน้ำอยู่ทางขวามือ'],['the red line','The red line is on your right.','สายสีแดงอยู่ทางขวามือ'],['the lost property room','The lost property room is on your right.','ห้องของหายอยู่ทางขวามือ']]],
 ['h','Please arrive early.','ครูขอให้ทำอะไร',['มาถึงก่อนเวลา','อยู่ให้นาน','ออกไปเร็วๆ'],'arrive มี r ส่วน alive แปลว่ายังมีชีวิต ระวังสลับ'],
 ['r','Please arrive early.','กรุณามาถึงก่อนเวลา','arrive ลิ้นไม่แตะ early ปิดท้ายด้วย ล ที่ลิ้นแตะ'],
 ['q',"Where's the lift, please?",'ลิฟต์อยู่ไหนคะ',[["It's on your right.",'อยู่ทางขวามือ'],["It's on your left, near the stairs.",'อยู่ซ้ายมือ ใกล้บันได']],
  [[['right'],'On my right? Perfect, thank you!','ทางขวาใช่ไหม เยี่ยมเลย ขอบคุณ'],[['left'],'On my left? Lovely, thank you!','ทางซ้ายใช่ไหม ดีเลย ขอบคุณ'],[['light'],'Light? Oh, you mean right! Thank you.','ไลท์เหรอ อ๋อ หมายถึงขวาใช่ไหม ขอบคุณนะ']],['Thank you. That was very helpful.','ขอบคุณ ช่วยได้มากเลย']],
 ['s',"Your R is getting better. Practise in front of a mirror tonight.",'ตัว R ดีขึ้นแล้ว คืนนี้ลองฝึกหน้ากระจกนะ']]},
{id:'n8', tc:'M', p:1, t:'TH เอาลิ้นออกมาหน่อย', e:'The TH sounds', g:'thank you ไม่ใช่ แต๊งกิ้ว', L:[
 ['s',"Stick your tongue out a little. I'm serious!",'แลบลิ้นออกมานิดหนึ่ง พูดจริงนะ'],
 ['s','TH needs your tongue between your teeth. Then blow some air.','เสียง TH ลิ้นต้องอยู่ระหว่างฟัน แล้วเป่าลม'],
 ['r','Thank you so much.','ขอบคุณมากเลย','thank ลิ้นแตะฟันบนแล้วเป่าลม ไม่ใช่ ท ไม่ใช่ ต'],
 ['h','three','ได้ยินคำไหน',['three','tree','free'],'three มีลมออกตรงฟัน tree เป็นเสียง ทร'],
 ['r','Platform three, please.','ชานชาลาสามครับ','three ลิ้นแตะฟัน เป่าลม แล้วต่อด้วย r'],
 ['h','I think so.','ประโยคนี้แปลว่าอะไร',['ฉันคิดว่างั้น','มันจมแล้ว','ฉันร้องเพลง'],'think มี th ส่วน sink แปลว่าจม'],
 ['r','I think so.','ฉันคิดว่างั้น','ถ้าพูด sink คนจะงงว่าอะไรจม'],
 ['s','Now the soft one. This, that, these, those. Same tongue, but with your voice.','ทีนี้เสียงแบบก้อง This that these those ลิ้นที่เดิม แต่ใส่เสียงด้วย'],
 ['r','This is the last train.','นี่คือขบวนสุดท้าย','this กับ the ลิ้นแตะฟันแล้วให้คอสั่น'],
 ['d','บอกว่า ฉันคิดว่า แล้วตามด้วยสิ่งที่ครูให้',[["it's Thursday","I think it's Thursday.",'ฉันคิดว่าวันพฤหัส'],["it's over there","I think it's over there.",'ฉันคิดว่าอยู่ตรงนั้น'],["that's my brother","I think that's my brother.",'ฉันคิดว่านั่นพี่ชายฉัน']]],
 ['q','What day do you think is the best day of the week?','คิดว่าวันไหนดีที่สุดในสัปดาห์',[['I think Friday is the best.','ฉันคิดว่าวันศุกร์ดีที่สุด'],["I think it's Saturday.",'ฉันคิดว่าวันเสาร์']],
  [[['friday'],"Me too! Friday feels amazing.",'เหมือนกัน วันศุกร์รู้สึกดีสุดๆ'],[['saturday','sunday'],'Of course! No alarm clock.','แน่นอน ไม่ต้องตั้งนาฬิกาปลุก'],[['thursday'],'Thursday! And a great TH, too.','พฤหัส แถม TH ก็ชัดด้วย']],['Interesting! I never thought about that.','น่าสนใจ ไม่เคยคิดเรื่องนี้เลย']],
 ['s','Thank you! See? You can say thank you like a native now.','ขอบคุณ เห็นไหม พูด thank you เหมือนเจ้าของภาษาแล้ว']]},
{id:'n9', tc:'E', p:1, t:'V W SH CH ปากคนละท่า', e:'V, W, SH and CH', g:'van ไม่ใช่ wan และ shop ไม่ใช่ chop', L:[
 ['s',"Let's play with our lips today.",'วันนี้มาเล่นกับริมฝีปากกัน'],
 ['s','For V, bite your bottom lip gently. For W, make a little kiss.','ตัว V กัดริมฝีปากล่างเบาๆ ตัว W ทำปากจู๋'],
 ['h','very','ได้ยินคำไหน',['very','wary','berry'],'very ฟันบนแตะริมฝีปากล่าง มีเสียงสั่น'],
 ['r','Very well, thank you.','ดีมาก ขอบคุณ','very กัดปาก well ทำปากจู๋ คนละท่า'],
 ['r','We have five vans.','เรามีรถตู้ห้าคัน','have five vans กัดปากสามครั้งติดกัน'],
 ['s','Now, quiet sounds. Shh, the baby is sleeping. That is SH.','ทีนี้เสียงเบา ชู่ว์ เด็กหลับอยู่ นั่นแหละ SH'],
 ['s','CH is stronger, like a sneeze. Choo!','CH แรงกว่า เหมือนจาม ชู่'],
 ['h','shoes','ได้ยินคำไหน',['shoes รองเท้า','choose เลือก','juice น้ำผลไม้'],'shoes ลมออกยาวนุ่มๆ choose เริ่มแบบกระแทก'],
 ['r','I want to choose some shoes.','ฉันอยากเลือกรองเท้า','choose กระแทก shoes ลากลม'],
 ['r','Which station should I change at?','ต้องเปลี่ยนรถที่สถานีไหน','which กับ change กระแทก station กับ should ลากลม'],
 ['d','ถามว่า ขอดู เติมคำ หน่อยได้ไหม',[['the chair','Can I check the chair?','ขอดูเก้าอี้หน่อยได้ไหม'],['your watch','Can I check your watch?','ขอดูนาฬิกาหน่อยได้ไหม'],['the vest','Can I check the vest?','ขอดูเสื้อกั๊กหน่อยได้ไหม']]],
 ['q','What did you wash or watch last night?','เมื่อคืนซักอะไร หรือดูอะไร',[['I watched a very good show.','ฉันดูรายการที่ดีมาก'],['I washed my shoes.','ฉันซักรองเท้า']],
  [[['watch','watched','show','movie','series'],'Ooh, what was the show about?','อู้ว รายการเกี่ยวกับอะไร'],[['wash','washed','shoes','clothes'],'So clean! Come and wash mine, too.','สะอาดจัง มาซักของฉันด้วยสิ']],["Ha! I love that answer.",'ฮ่า ชอบคำตอบนี้']],
 ['s','Wonderful! Your lips worked very hard today.','วิเศษมาก วันนี้ปากทำงานหนักเลย']]},
{id:'n10', tc:'M', p:1, t:'เน้นคำให้เหมือนมีจังหวะเพลง', e:'Stress and rhythm', g:'เลิกพูดเสียงเท่ากันทุกคำ', L:[
 ['s','English is like music. Some words are loud, and some words are tiny.','ภาษาอังกฤษเหมือนเพลง บางคำดัง บางคำเบานิดเดียว'],
 ['s','We push the important words. We almost swallow the small ones.','เราเน้นคำสำคัญ ส่วนคำเล็กๆ แทบกลืนหายไป'],
 ['r','I NEED a cup of COFFEE.','ฉันต้องการกาแฟสักแก้ว','ดังแค่ need กับ coffee ส่วน a cup of พูดเบาๆ ติดกันเป็น อะคัพพะ'],
 ['h',"I didn't say HE took it.",'ครูเน้นคำว่า he แปลว่าอะไร',['คนอื่นเอาไป ไม่ใช่เขา','เขาไม่ได้พูด','เขาเอาไปแน่ๆ'],'เน้นคำไหน ความหมายก็วิ่งไปที่คำนั้น'],
 ['r','Where ARE you?','เธออยู่ไหนเนี่ย','เน้น are จะฟังเหมือนตามหาอยู่'],
 ['r','Where are YOU from?','แล้วเธอล่ะ มาจากไหน','เน้น you ใช้ถามกลับหลังเขาถามเรา'],
 ['d','พูดตามจังหวะ เน้นตัวใหญ่',[['TURN LEFT','TURN LEFT at the CORNER.','เลี้ยวซ้ายตรงหัวมุม'],['TWO STOPS','It is TWO STOPS from HERE.','จากตรงนี้ไปอีกสองสถานี'],['NEXT TRAIN','The NEXT TRAIN is in FIVE minutes.','ขบวนต่อไปอีกห้านาที']]],
 ['s','Long words have one strong part, too. Station. Passenger. Information.','คำยาวก็มีพยางค์ที่หนักพยางค์เดียวเหมือนกัน'],
 ['h','photography','พยางค์ไหนหนัก',['พยางค์ที่สอง โฟ ทอ กราฟี','พยางค์แรก','พยางค์สุดท้าย'],'photo เน้นหน้า แต่พอเป็น photography เลื่อนไปพยางค์ที่สอง'],
 ['r','Can I have some information, please?','ขอข้อมูลหน่อยได้ไหม','information หนักที่ เม อินเฟอะเมเชิ่น'],
 ['q','Tell me how to get to your home. Use strong words!','บอกทางไปบ้านเธอหน่อย เน้นคำสำคัญด้วย',[['Take the train and get off at Min Buri.','ขึ้นรถไฟแล้วลงที่มีนบุรี'],['Turn left and walk five minutes.','เลี้ยวซ้ายแล้วเดินห้านาที']],
  [[['train','bus','taxi','take'],"Easy! I can follow that.",'ง่ายเลย ผมไปตามได้'],[['left','right','walk','straight','turn'],"Got it. Left, right, and I'm there!",'เข้าใจแล้ว ซ้ายขวาแล้วก็ถึง']],["Okay! I'll bring some cake.",'โอเค เดี๋ยวเอาเค้กไปฝาก']],
 ['s','I could hear the music. Keep that rhythm!','ได้ยินเป็นเพลงเลย รักษาจังหวะนี้ไว้นะ']]},
{id:'n11', tc:'E', p:2, t:'ตอบรับให้อีกฝ่ายอยากเล่าต่อ', e:'Reacting naturally', g:'มีคำพูดมากกว่า Yes กับ Oh', L:[
 ['s','Good listeners make little noises. Really? No way! Oh wow!','คนฟังเก่งจะมีเสียงตอบเล็กๆ จริงเหรอ ไม่จริงน่า โอ้โห'],
 ['r','No way!','ไม่จริงน่า','ลากเสียง No ยาวๆ แล้วตกลงที่ way'],
 ['r',"That's amazing!",'สุดยอดไปเลย','amazing หนักที่ เม'],
 ['r',"Oh no, that's awful.",'โถ แย่จัง','ใช้ตอนเขาเล่าเรื่องไม่ดี เสียงลงต่ำ'],
 ['n','I am sorry about that.',"Oh no, that's awful.",'I’m sorry ก็ได้ แต่ถ้าเพื่อนเล่าเรื่องแย่ๆ ให้ฟัง แบบหลังอุ่นกว่า'],
 ['q','Guess what? I won a free trip to Japan!','ทายสิ ฉันได้ไปเที่ยวญี่ปุ่นฟรี',[['No way! Congratulations!','ไม่จริงน่า ยินดีด้วย'],["That's amazing! When are you going?",'สุดยอด ไปเมื่อไร']],
  [[['way','amazing','wow','great','congratulations','cool','awesome','really','lucky'],'I know! I still cannot believe it.','ใช่ไหมล่ะ ยังไม่อยากเชื่อเลย']],['Thank you! Do you want to come with me?','ขอบใจ อยากไปด้วยกันไหม']],
 ['q','I lost my phone on the bus this morning.','เมื่อเช้าฉันทำมือถือหายบนรถเมล์',[["Oh no, that's awful. Did you find it?",'โถ แย่จัง หาเจอไหม'],['Oh no! Can I help you?','ตายแล้ว ให้ช่วยอะไรไหม']],
  [[['no','awful','sorry','terrible','bad','find','help'],"Thank you. Luckily, the driver found it.",'ขอบใจนะ โชคดีที่คนขับเจอ'],[['great','amazing','good'],"Great? Oh, you're so funny!",'ดีเหรอ แหม เธอนี่ตลก']],['It was a bad morning, but I am okay now.','เช้านี้แย่จริง แต่ตอนนี้โอเคแล้ว']],
 ['s','One more trick. Repeat the last word, and people keep talking.','อีกเทคนิค พูดซ้ำคำสุดท้ายของเขา แล้วเขาจะเล่าต่อเอง'],
 ['h','A dragon?','เพื่อนบอกว่าเมื่อคืนฝันเห็นมังกร แล้วเราพูดว่า A dragon? เพื่ออะไร',['ให้เขาเล่าต่อ','แก้คำผิดให้เขา','เปลี่ยนเรื่อง'],'ทวนคำสุดท้ายด้วยเสียงสูง แปลว่า เล่าต่อสิ'],
 ['q','Last night I dreamed about a dragon.','เมื่อคืนฉันฝันเห็นมังกร',[['A dragon?','มังกรเหรอ'],['Really? What happened?','จริงเหรอ แล้วเป็นไง']],
  [[['dragon','really','what','happened','wow','way'],'Yes! It was pink, and it drove a train.','ใช่ ตัวสีชมพู แล้วมันขับรถไฟด้วย']],['And then I woke up. I was so sad!','แล้วฉันก็ตื่น เสียดายมาก']],
 ['r','What happened next?','แล้วเกิดอะไรขึ้นต่อ','next จบด้วย คสทฺ ค่อยๆ ไล่เสียง'],
 ['s','You are such a good listener. People will love talking to you.','เธอเป็นคนฟังที่ดีมาก ใครๆ ก็จะชอบคุยด้วย']]},
{id:'n12', tc:'M', p:2, t:'ถามกลับ ให้บทสนทนาไม่ตาย', e:'Follow-up questions', g:'ตอบหนึ่งแล้วถามกลับหนึ่ง', L:[
 ['s','Here is my secret. Answer, add, ask. Three little steps.','ความลับของผมคือ ตอบ เติม ถาม สามขั้นง่ายๆ'],
 ['s','Do you like coffee? Yes, I do. I drink it every morning. How about you?','ชอบกาแฟไหม ชอบ ดื่มทุกเช้าเลย แล้วคุณล่ะ'],
 ['r','How about you?','แล้วคุณล่ะ','หนักที่ you เสียงขึ้นนิดๆ'],
 ['n','And you?','How about you?','And you ก็ได้ แต่ How about you ฟังสนใจอีกฝ่ายมากกว่า'],
 ['q','Do you like coffee?','ชอบกาแฟไหม',[['Yes, I do. I drink it every day. How about you?','ชอบ ดื่มทุกวัน แล้วคุณล่ะ'],['Not really. I like tea. How about you?','ไม่ค่อย ชอบชามากกว่า แล้วคุณล่ะ']],
  [[['how about you','and you','what about you','you like'],"Three cups a day! Great question back.",'วันละสามแก้ว ถามกลับได้ดีมาก'],[['yes','yeah','love','like'],'Nice! Now try to ask me back.','ดีเลย ลองถามผมกลับด้วยสิ'],[['no','not','tea'],"That's okay! Tea is great, too.",'ไม่เป็นไร ชาก็ดีเหมือนกัน']],['Cool! Remember to ask me, too.','เจ๋ง อย่าลืมถามผมกลับด้วยนะ']],
 ['r','What kind of music do you like?','ชอบเพลงแนวไหน','What kind of พูดติดกันเป็น วอทไคน์ดะ'],
 ['d','ถามว่า ชอบ เติมคำ แบบไหน',[['food','What kind of food do you like?','ชอบอาหารแบบไหน'],['movies','What kind of movies do you like?','ชอบหนังแบบไหน'],['weather','What kind of weather do you like?','ชอบอากาศแบบไหน']]],
 ['r','How long have you lived here?','อยู่ที่นี่มานานแค่ไหนแล้ว','have you พูดเร็วเป็น แฮฟหวิว'],
 ['h','How long have you been working here?','ครูถามเรื่องอะไร',['ทำงานที่นี่มานานเท่าไร','ทำงานวันละกี่ชั่วโมง','ที่ทำงานอยู่ไกลไหม'],'How long คู่กับ have been ถามระยะเวลาจนถึงตอนนี้'],
 ['q','How long have you been working here?','ทำงานที่นี่มานานเท่าไรแล้ว',[['For about two years. How about you?','ประมาณสองปี แล้วคุณล่ะ'],['Since last year. I really like it.','ตั้งแต่ปีที่แล้ว ชอบมาก']],
  [[['year','years','month','months','since','for'],"Wow, you must know everything by now.",'โห ป่านนี้คงรู้ทุกอย่างแล้ว']],['Nice! It sounds like you enjoy it.','ดีเลย ฟังดูเหมือนชอบงานนี้นะ']],
 ['s',"Answer, add, ask. Do that, and you'll never run out of words.",'ตอบ เติม ถาม ทำแบบนี้แล้วไม่มีวันหมดเรื่องคุย']]},
{id:'n13', tc:'E', p:2, t:'ฟังไม่ทัน ก็ยังดูเก่ง', e:"When you don't understand", g:'ไม่ต้องยิ้มแล้วพยักหน้าอีกต่อไป', L:[
 ['s',"Even I don't understand everyone! So, let's learn what to say.",'ขนาดฉันยังฟังไม่ออกทุกคนเลย มาดูกันว่าควรพูดอะไร'],
 ['n','What?','Sorry, what was that?','What? คำเดียวฟังห้วน เติม Sorry ข้างหน้าแล้วสุภาพทันที'],
 ['r','Sorry, what was that?','ขอโทษค่ะ เมื่อกี้ว่าไงนะ','what was that พูดติดกัน เสียงขึ้นตอนจบ'],
 ['r','Could you say that a bit slower?','ช่วยพูดช้าลงนิดได้ไหม','a bit ช่วยให้คำขอนุ่มลง'],
 ['r','I got the first part, but not the end.','ฟังทันช่วงแรก แต่ช่วงท้ายไม่ทัน','บอกว่าฟังทันแค่ไหน เขาจะได้พูดซ้ำเฉพาะตรงนั้น'],
 ['h',"D'you know where I can grab a bite round here?",'ประโยคพูดเร็วนี้ถามอะไร',['แถวนี้มีที่กินอะไรไหม','แถวนี้มีหมากัดไหม','รถไฟมากี่โมง'],'grab a bite แปลว่าหาอะไรกินเร็วๆ round here แปลว่าแถวนี้'],
 ['q',"Excuse me, d'you know if this one goes all the way to the end?",'ขอโทษค่ะ ขบวนนี้ไปสุดสายไหมคะ',[['Sorry, could you say that a bit slower?','ขอโทษค่ะ ช่วยพูดช้าลงนิดได้ไหม'],['Yes, it goes to the last station.','ไปถึงสถานีสุดท้ายค่ะ']],
  [[['sorry','slower','again','repeat','pardon','say that'],'Of course! Does this train go to the last station?','ได้เลย รถขบวนนี้ไปถึงสถานีสุดท้ายไหม'],[['yes','no','goes','last'],"Perfect, thank you! You heard that very well.",'เยี่ยม ขอบคุณ ฟังออกด้วย เก่งมาก']],["Hmm, let me ask again. Does it go to the last station?",'อืม ขอถามใหม่นะ ไปถึงสถานีสุดท้ายไหม']],
 ['r','So you mean the last station?','หมายถึงสถานีสุดท้ายใช่ไหม','ทวนความเข้าใจของเรา คนฟังจะแค่ตอบว่าใช่หรือไม่'],
 ['d','ทวนว่า หมายถึง เติมคำ ใช่ไหม',[['exit two','So you mean exit two?','หมายถึงทางออกสองใช่ไหม'],['tomorrow morning','So you mean tomorrow morning?','หมายถึงพรุ่งนี้เช้าใช่ไหม'],['the blue bag','So you mean the blue bag?','หมายถึงกระเป๋าสีฟ้าใช่ไหม']]],
 ['r','Let me check for you.','เดี๋ยวฉันดูให้นะคะ','ไม่รู้คำตอบก็ใช้ประโยคนี้ ดีกว่า I don’t know'],
 ['n',"I don't know.",'Let me check for you.','ความหมายใกล้กัน แต่แบบหลังผู้โดยสารรู้สึกว่ามีคนช่วย'],
 ['s','Asking again is not weak. It shows you care.','ถามซ้ำไม่ได้แปลว่าอ่อน แปลว่าเราใส่ใจ']]},
{id:'n14', tc:'M', p:2, t:'ปฏิเสธยังไงให้ยังเป็นเพื่อนกัน', e:'Saying no nicely', g:'พูดไม่ แบบที่เขาไม่เสียใจ', L:[
 ['s','Saying no is hard in any language. Here is the soft way.','การปฏิเสธยากทุกภาษา นี่คือวิธีนุ่มๆ'],
 ['n',"I can't go.","I'd love to, but I have to work.",'ขึ้นด้วย I’d love to but แล้วบอกเหตุผลสั้นๆ เขาจะรู้ว่าเราอยากไปจริง'],
 ['r',"I'd love to, but I have to work.",'อยากไปนะ แต่ต้องทำงาน','I’d เสียง ดฺ เบาๆ have to ออกเป็น แฮฟทะ'],
 ['d','ปฏิเสธด้วยเหตุผลที่ครูให้',[["I'm busy tonight","I'd love to, but I'm busy tonight.",'อยากนะ แต่คืนนี้ไม่ว่าง'],['I need some sleep',"I'd love to, but I need some sleep.",'อยากนะ แต่ต้องนอน'],["I don't eat meat","I'd love to, but I don't eat meat.",'อยากนะ แต่ไม่กินเนื้อ']]],
 ['q','Come on! Karaoke tonight?','เร็ว คืนนี้ไปคาราโอเกะกัน',[["I'd love to, but I have an early shift.",'อยากไปนะ แต่มีกะเช้า'],["Sounds fun! Let's go.",'น่าสนุก ไปกัน']],
  [[['but',"can't",'sorry','shift','work','tired','early'],'No problem! Next time, then.','ไม่มีปัญหา งั้นไว้คราวหน้า'],[['yes','sure','go','fun','okay','love'],"Yes! I'll sing first.",'เย้ ผมร้องก่อนเลย']],["Ha, okay! I'll ask again on Friday.",'ฮ่า โอเค วันศุกร์จะมาชวนใหม่']],
 ['r','Maybe next time?','ไว้คราวหน้าได้ไหม','ปิดท้ายด้วยประโยคนี้ ความสัมพันธ์ยังดีเหมือนเดิม'],
 ['s','At work, sometimes you must say no. Say what they can do instead.','เวลาทำงาน บางทีต้องห้าม ให้บอกว่าทำอะไรแทนได้'],
 ['n',"You can't eat here.","I'm sorry, you can't eat on the train. You can eat downstairs.",'ห้ามแล้วบอกทางออกให้ด้วย ผู้โดยสารจะไม่รู้สึกโดนดุ'],
 ['r',"I'm sorry, you can't eat on the train.",'ขออภัยค่ะ ทานบนรถไม่ได้นะคะ','can’t ต้องหนักและยาว ถ้าเบาจะกลายเป็น can ที่แปลว่าทำได้'],
 ['h',"I'm sorry, you can't sit there.",'ครูบอกว่านั่งตรงนั้นได้ไหม',['ไม่ได้','ได้','ได้ถ้าขอก่อน'],'can’t เสียงหนักยาว ถ้าเป็น can จะเบาและสั้นมาก'],
 ['q','Excuse me, can I eat my noodles here?','ขอโทษครับ กินก๋วยเตี๋ยวตรงนี้ได้ไหม',[["I'm sorry, you can't eat on the train.",'ขออภัยค่ะ ทานบนรถไม่ได้'],["Sorry, not here. You can eat outside the gate.",'ขอโทษนะคะ ตรงนี้ไม่ได้ ทานนอกประตูได้ค่ะ']],
  [[["can't",'sorry','not','cannot','no','outside','downstairs'],"Oh, sorry! I'll wait. Thanks for telling me.",'อ้าว ขอโทษครับ เดี๋ยวรอก่อน ขอบคุณที่บอก'],[['yes','sure','okay'],"Really? I thought it wasn't allowed on trains.",'จริงเหรอ นึกว่าบนรถห้ามกินซะอีก']],['Hmm, so is that a no?','อืม งั้นแปลว่าไม่ได้ใช่ไหม']],
 ['s','Kind and clear. That is the best way to say no.','ใจดีแต่ชัดเจน คือวิธีปฏิเสธที่ดีที่สุด']]},
{id:'n15', tc:'E', p:2, t:'บอกความเห็นแบบไม่ฟันธง', e:'Giving your opinion', g:'เห็นด้วย เห็นต่าง และยังไม่แน่ใจ', L:[
 ['s','What do you think? That question scares many learners.','คิดว่ายังไง คำถามนี้ทำคนเรียนกลัวกันเยอะ'],
 ['r',"I think it's a good idea.",'ฉันคิดว่าเป็นความคิดที่ดีนะ','think ลิ้นแตะฟัน idea สามพยางค์ ไอเดีย'],
 ['r','It depends.','แล้วแต่นะ','จบด้วย ดส์ คำนี้ช่วยชีวิตได้ตลอด'],
 ['s','It depends on the price. It depends on the day. You can use it anywhere.','แล้วแต่ราคา แล้วแต่วัน ใช้ได้ทุกที่'],
 ['d','พูดว่า ขึ้นอยู่กับ เติมคำ',[['the weather','It depends on the weather.','ขึ้นอยู่กับอากาศ'],['my shift','It depends on my shift.','ขึ้นอยู่กับกะของฉัน'],['the price','It depends on the price.','ขึ้นอยู่กับราคา']]],
 ['q','Which is better, the beach or the mountains?','ทะเลกับภูเขา อันไหนดีกว่า',[['I think the beach is better.','ฉันคิดว่าทะเลดีกว่า'],['It depends on the season.','ขึ้นอยู่กับฤดู']],
  [[['beach','sea','ocean'],'Same here! Sun, sand, and sleep.','เหมือนกัน แดด ทราย แล้วก็นอน'],[['mountain','mountains'],'Good choice. I love the fresh air.','เลือกดี ชอบอากาศสดชื่น'],[['depends'],'Ha, that is a very smart answer.','ฮ่า ตอบฉลาดมาก']],["Interesting! I didn't expect that.",'น่าสนใจ ไม่ได้คาดไว้เลย']],
 ['n','You are wrong.',"I'm not sure about that.",'เห็นต่างแบบสุภาพ บอกว่าไม่ค่อยแน่ใจ คนอังกฤษใช้บ่อยมาก'],
 ['r',"I'm not sure about that.",'ฉันไม่ค่อยแน่ใจนะ','about that เชื่อมกันเป็น อะเบาแดท'],
 ['h',"I'm not sure about that.",'จริงๆ ครูกำลังบอกว่าอะไร',['ฉันไม่ค่อยเห็นด้วย','ฉันจำไม่ได้','ฉันแน่ใจมาก'],'เป็นการไม่เห็นด้วยแบบนุ่มนวล'],
 ['q','I think pineapple on pizza is the best food in the world.','ฉันว่าพิซซ่าหน้าสับปะรดคืออาหารที่ดีที่สุดในโลก',[["I'm not sure about that!",'ไม่ค่อยแน่ใจนะ'],['Me too! I love it.','เหมือนกัน ชอบมาก']],
  [[['not sure','no','disagree',"don't",'not really'],"How dare you! Only joking.",'กล้าดียังไง ล้อเล่นนะ'],[['too','agree','love','yes','like'],'Finally, a friend who understands me!','ในที่สุดก็มีเพื่อนที่เข้าใจฉัน']],["That's fair. Everyone is different.",'ก็จริง คนเราชอบไม่เหมือนกัน']],
 ['r','I see what you mean.','เข้าใจที่คุณพูดนะ','ใช้ก่อนบอกความเห็นที่ต่าง จะฟังดูใจกว้าง'],
 ['s','Now you have opinions in two languages!','ทีนี้มีความเห็นได้สองภาษาแล้ว']]},
{id:'n16', tc:'M', p:3, t:'บอกทางแบบที่ฝรั่งเข้าใจทันที', e:'Giving directions', g:'สั้น ชัด เป็นขั้น ไม่ต้องพูดยาว', L:[
 ['s',"I'm a lost tourist today. Please help me!",'วันนี้ผมเป็นนักท่องเที่ยวหลงทาง ช่วยผมด้วย'],
 ['s','Short sentences are your best friends. One step, then the next step.','ประโยคสั้นคือเพื่อนที่ดีที่สุด ทีละขั้น แล้วค่อยขั้นต่อไป'],
 ['r','Go down the escalator.','ลงบันไดเลื่อนไป','escalator หนักที่พยางค์แรก เอส'],
 ['r','Then turn left.','แล้วเลี้ยวซ้าย','then ลิ้นแตะฟัน left จบด้วย ฟทฺ'],
 ['r',"You'll see it on your right.",'แล้วจะเห็นอยู่ทางขวามือ','You’ll ออกเสียง ยูล์ เบาๆ'],
 ['n','You must go to the opposite platform.','You need the other platform.','the other platform คืออีกฝั่ง สั้นและเข้าใจง่ายกว่า opposite'],
 ['r','You need the other platform.','คุณต้องไปอีกฝั่งหนึ่ง','the other ลิ้นแตะฟันสองครั้ง'],
 ['d','บอกว่า ลงที่ สถานีที่ครูให้',[['Lak Si','Get off at Lak Si.','ลงที่หลักสี่'],['the next station','Get off at the next station.','ลงสถานีหน้า'],['the last station','Get off at the last station.','ลงสถานีสุดท้าย']]],
 ['q',"Hi! I'm trying to get to the shopping mall. Where do I go?",'หวัดดีครับ ผมจะไปห้าง ต้องไปทางไหน',[["Go down the escalator, then turn left.",'ลงบันไดเลื่อน แล้วเลี้ยวซ้าย'],['Take exit two and go straight.','ออกทางออกสองแล้วตรงไป']],
  [[['exit','left','right','straight','down','escalator','stairs','turn','go'],"Down and around. Got it! Is it far?",'ลงแล้วเลี้ยว เข้าใจแล้ว ไกลไหมครับ']],["Okay, thanks! Is it far from here?",'โอเค ขอบคุณ ไกลจากนี่ไหม']],
 ['r',"It's about five minutes on foot.",'เดินประมาณห้านาที','on foot คือเดินเท้า foot เสียงสั้น'],
 ['q','Is it far from here?','ไกลจากนี่ไหม',[["Not far. It's about five minutes on foot.",'ไม่ไกล เดินห้านาที'],['A little far. You can take a taxi.','ไกลนิดหน่อย ไปแท็กซี่ได้']],
  [[['not far','not really','not too far','near','close','no'],'Oh good, I can walk. You saved my day!','ดีเลย เดินได้ คุณช่วยผมไว้แท้ๆ'],[['far','taxi','bus','yes'],"I'll take a taxi, then. Thank you!",'งั้นนั่งแท็กซี่ไป ขอบคุณครับ'],[['minutes','minute','walk'],'Oh good, I can walk. You saved my day!','ดีเลย เดินได้ คุณช่วยผมไว้แท้ๆ']],['Thank you so much for your help!','ขอบคุณมากที่ช่วย']],
 ['h','You just missed it. The next one is in four minutes.','เกิดอะไรขึ้น',['เพิ่งพลาดไป ขบวนหน้าอีกสี่นาที','คิดถึงขบวนนั้น','ขบวนหน้าเสีย'],'miss a train แปลว่าขึ้นไม่ทัน ไม่ใช่คิดถึง'],
 ['s','Clear and friendly. I would never get lost with you around.','ชัดและเป็นกันเอง มีคุณอยู่ผมไม่หลงแน่']]},
{id:'n17', tc:'E', p:3, t:'ผู้โดยสารหงุดหงิด เราใจเย็น', e:'Calming someone down', g:'ฟัง ขอโทษ บอกสิ่งที่ทำได้', L:[
 ['s','This one is important. I will be an upset passenger, so stay calm.','คาบนี้สำคัญ ฉันจะเป็นผู้โดยสารที่อารมณ์เสีย ใจเย็นไว้นะ'],
 ['s','Three steps. I hear you. I am sorry. Here is what I can do.','สามขั้น ฉันรับฟัง ฉันขอโทษ นี่คือสิ่งที่ฉันทำได้'],
 ['r','I understand. That must be frustrating.','เข้าใจค่ะ คงน่าหงุดหงิดมาก','frustrating หนักที่พยางค์แรก ฟรัสเทรทติ้ง'],
 ['r',"I'm really sorry about the wait.",'ต้องขอโทษจริงๆ ที่ให้รอ','really ใส่น้ำเสียงจริงใจ อย่าพูดรัว'],
 ['n','Calm down.','I understand. Let me help you.','ห้ามพูด Calm down กับคนที่โกรธ เขาจะโกรธกว่าเดิม'],
 ['r','Let me help you.','ให้ฉันช่วยนะคะ','help จบด้วย ลพฺ'],
 ['q',"I've been waiting for twenty minutes! What is going on?",'ฉันรอมายี่สิบนาทีแล้ว เกิดอะไรขึ้น',[["I'm really sorry about the wait. Let me check for you.",'ขอโทษจริงๆ ที่ให้รอ เดี๋ยวดูให้นะคะ'],['I understand. The next train is coming soon.','เข้าใจค่ะ ขบวนหน้ากำลังมา']],
  [[['sorry','understand','help','check'],"Okay. Thank you for being so polite.",'โอเค ขอบคุณที่พูดดีๆ ด้วย'],[['calm'],"Do not tell me to calm down!",'อย่ามาบอกให้ฉันใจเย็นนะ'],[['wait','soon','minutes','coming','train'],"Fine, but I'm going to be late for work.",'ก็ได้ แต่ฉันจะเข้างานสายแล้ว']],["Hmm. Can somebody please help me?",'หืม มีใครช่วยฉันได้บ้าง']],
 ['r',"Here's what I can do.",'ที่ฉันทำได้คือแบบนี้ค่ะ','บอกสิ่งที่ทำได้ ดีกว่าบอกสิ่งที่ทำไม่ได้'],
 ['d','เสนอว่า เดี๋ยวฉันจะ เติมคำ ให้นะคะ',[['ask my team',"I'll ask my team for you.",'เดี๋ยวถามทีมให้นะคะ'],['find a seat',"I'll find a seat for you.",'เดี๋ยวหาที่นั่งให้นะคะ'],['call the station',"I'll call the station for you.",'เดี๋ยวโทรหาสถานีให้นะคะ']]],
 ['q',"I'm going to be late for my meeting. This is terrible!",'ฉันจะเข้าประชุมสายแล้ว แย่ที่สุด',[["I'm so sorry. I'll ask my team for you.",'ขอโทษมากๆ ค่ะ เดี๋ยวถามทีมให้'],['I understand. That must be frustrating.','เข้าใจค่ะ คงหงุดหงิดมาก']],
  [[['sorry','understand','frustrating','help','ask',"i'll",'will'],"Thank you. I'm sorry for shouting.",'ขอบคุณนะ ขอโทษที่เสียงดัง']],["Well, thank you for listening, at least.",'เอาเถอะ อย่างน้อยก็ขอบคุณที่ฟัง']],
 ['h',"I'm sorry for shouting.",'ผู้โดยสารรู้สึกยังไงแล้ว',['เย็นลงแล้ว','โกรธกว่าเดิม','ไม่เข้าใจ'],'เขาขอโทษที่ตะโกน แปลว่าเราทำได้ดี'],
 ['s','You stayed calm, and I calmed down too. That is real skill.','เธอใจเย็น ฉันก็เลยเย็นตาม นี่แหละฝีมือจริง']]},
{id:'n18', tc:'M', p:3, t:'เตือนเรื่องความปลอดภัยให้ชัด', e:'Safety first', g:'สุภาพแต่หนักแน่น ได้ยินแล้วทำตามทันที', L:[
 ['s','When it is about safety, be short, clear, and loud enough.','ถ้าเป็นเรื่องความปลอดภัย ต้องสั้น ชัด และดังพอ'],
 ['r','Please stand back.','กรุณาถอยออกไปค่ะ','stand กับ back หนักเท่ากัน ปิดท้าย ค ให้สนิท'],
 ['r','Please stand behind the yellow line.','กรุณายืนหลังเส้นสีเหลือง','behind หนักพยางค์หลัง yellow line ลากให้ชัด'],
 ['r','Mind the gap.','ระวังช่องว่าง','ประโยคดังจากรถไฟลอนดอน mind แปลว่าระวัง'],
 ['h','Watch your step.','แปลว่าอะไร',['ระวังก้าว เดินดีๆ','ดูนาฬิกา','นับก้าว'],'watch ตรงนี้แปลว่าระวัง'],
 ['r','Watch your step.','ระวังก้าวด้วยนะคะ','watch จบด้วย ช กระแทกเบาๆ'],
 ['n','Do not run.','Please walk. The floor is wet.','บอกสิ่งที่ให้ทำ แล้วบอกเหตุผล คนฟังทำตามง่ายกว่า'],
 ['d','เตือนให้ระวัง สิ่งที่ครูให้',[['the doors','Be careful of the doors.','ระวังประตูด้วยค่ะ'],['the wet floor','Be careful of the wet floor.','ระวังพื้นเปียกค่ะ'],['your bag','Be careful with your bag.','ดูแลกระเป๋าด้วยนะคะ']]],
 ['q','Whoa, my phone fell near the edge. Can I grab it?','โอ๊ะ มือถือผมตกใกล้ขอบ เก็บได้ไหม',[["Please stand back. I'll get help.",'กรุณาถอยก่อนค่ะ เดี๋ยวเรียกคนมาช่วย'],["No, please don't. It's not safe.",'อย่านะคะ ไม่ปลอดภัย']],
  [[['no','back','not',"don't",'safe','help','wait','stop'],"Okay, I'm staying here. Thank you for stopping me.",'โอเค ผมอยู่ตรงนี้ ขอบคุณที่ห้ามไว้'],[['yes','okay','sure'],"Hmm, are you sure? It looks dangerous.",'เอ่อ แน่ใจเหรอ ดูอันตรายนะ']],["Is it safe? Please tell me what to do.",'ปลอดภัยไหม บอกผมทีว่าต้องทำยังไง']],
 ['r',"It's not safe. Please wait here.",'ไม่ปลอดภัยค่ะ กรุณารอตรงนี้','safe จบด้วย ฟ ฟันแตะปากล่าง'],
 ['r','Are you all right?','คุณโอเคไหมคะ','ใช้ตอนเห็นคนล้มหรือหน้าซีด all right ติดกันเป็น ออลไรท์'],
 ['s','I would feel safe on your train.','ขึ้นรถของคุณแล้วผมรู้สึกปลอดภัย']]},
{id:'n19', tc:'E', p:3, t:'ช่วยตามหาของหาย', e:'Lost and found', g:'ถามรายละเอียดให้ครบ แล้วบอกขั้นต่อไป', L:[
 ['s',"Oh dear, I've left something on the train. Help me find it!",'ตายแล้ว ฉันลืมของไว้บนรถ ช่วยหาหน่อย'],
 ['r','What did you lose?','ทำอะไรหายคะ','lose เสียง ซ สั่น ลูซ ไม่ใช่ loose'],
 ['r','What does it look like?','หน้าตามันเป็นยังไงคะ','look like ถามลักษณะ อย่าสับสนกับชอบ'],
 ['h','What does it look like?','ถูกถามแบบนี้ ต้องตอบเรื่องอะไร',['สี ขนาด รูปร่าง','ชอบหรือไม่ชอบ','ซื้อมาจากไหน'],'look like ถามว่าหน้าตาเป็นยังไง'],
 ['d','ถามรายละเอียด เปลี่ยนคำที่ครูให้',[['colour','What colour is it?','สีอะไรคะ'],['size','How big is it?','ใหญ่แค่ไหนคะ'],['place','Where did you leave it?','ลืมไว้ตรงไหนคะ']]],
 ['q','I lost my bag. I think I left it on the seat.','กระเป๋าฉันหาย คิดว่าลืมไว้ที่เบาะ',[['What does it look like?','หน้าตาเป็นยังไงคะ'],['What colour is it?','สีอะไรคะ']],
  [[['look','like','colour','color','big','kind'],"It's small and black, with a red cat on it.",'ใบเล็กสีดำ มีรูปแมวสีแดง'],[['when','time','where','station'],'About ten minutes ago, near the front of the train.','เมื่อสิบนาทีก่อน แถวหน้าขบวน']],['It is a small black bag. My passport is inside!','เป็นกระเป๋าดำใบเล็ก พาสปอร์ตอยู่ข้างใน']],
 ['r',"Don't worry. We'll look for it.",'ไม่ต้องห่วงนะคะ เดี๋ยวเราช่วยหา','We’ll เบาๆ look for คือหา'],
 ['r','Can I have your name and phone number?','ขอชื่อกับเบอร์โทรได้ไหมคะ','name and phone พูดติดกัน เนมเอ็นโฟน'],
 ['q','Do you think you can find it?','คิดว่าจะหาเจอไหม',[["We'll do our best. Can I have your number?",'เราจะทำเต็มที่ค่ะ ขอเบอร์ได้ไหม'],["Don't worry. I'll call the station now.",'ไม่ต้องห่วง เดี๋ยวโทรหาสถานีเลย']],
  [[['worry','best','call','number','name','help','yes','look'],'Thank you so much. You are very kind.','ขอบคุณมาก ใจดีจริงๆ'],[['no','sorry'],"Oh. Is there anything I can do?",'อ้าว ฉันทำอะไรได้บ้างไหม']],['Please call me if you find it.','ถ้าเจอแล้วโทรบอกฉันด้วยนะ']],
 ['n','We will find it 100 percent.',"We'll do our best.",'อย่าสัญญาสิ่งที่ยังไม่รู้ do our best แปลว่าจะทำเต็มที่ ซื่อตรงกว่า'],
 ['r',"We'll do our best.",'เราจะทำเต็มที่ค่ะ','best จบด้วย สทฺ'],
 ['s','Good news! They found my bag. Thank you!','ข่าวดี เขาเจอกระเป๋าฉันแล้ว ขอบคุณนะ']]},
{id:'n20', tc:'M', p:3, t:'คุยเล่นกับผู้โดยสาร แล้วส่งท้ายให้ประทับใจ', e:'Friendly goodbyes', g:'รวมทุกอย่างที่เรียนมาในคาบสุดท้าย', L:[
 ['s','This is our last class! Today, you lead, and I follow.','คาบสุดท้ายแล้ว วันนี้เธอนำ ผมตาม'],
 ['s',"I'm a tourist on your train, and I'm in a good mood. Let's chat!",'ผมเป็นนักท่องเที่ยวบนรถของเธอ อารมณ์ดีด้วย มาคุยกัน'],
 ['q','Hi there! What a cute pink train.','หวัดดีครับ รถไฟสีชมพูน่ารักจัง',[['Thank you! Is this your first time in Bangkok?','ขอบคุณค่ะ มากรุงเทพครั้งแรกหรือเปล่าคะ'],['Hi! Welcome to the Pink Line.','สวัสดีค่ะ ยินดีต้อนรับสู่สายสีชมพู']],
  [[['first','time','visit','bangkok','thailand'],"Yes, it's my first time. I love it here!",'ใช่ ครั้งแรกเลย ชอบที่นี่มาก'],[['welcome','thank','thanks','hi','hello'],'Everyone is so friendly here!','ที่นี่คนเป็นมิตรมาก']],["Ha, I like your style! It's my first time here.",'ฮ่า ชอบสไตล์คุณ ผมมาครั้งแรก']],
 ['r','Is this your first time in Bangkok?','มากรุงเทพครั้งแรกหรือเปล่าคะ','first time ท ชนกัน พูดครั้งเดียว เฟิสไทม์'],
 ['r','How are you finding it so far?','ถึงตอนนี้เป็นไงบ้าง ชอบไหม','finding ตรงนี้ไม่ใช่หาของ แปลว่ารู้สึกยังไงกับมัน'],
 ['h','How are you finding Thailand?','ครูถามอะไร',['รู้สึกยังไงกับเมืองไทย','หาเมืองไทยเจอได้ยังไง','เมืองไทยอยู่ตรงไหน'],'find something ในความหมายว่ารู้สึกกับสิ่งนั้น'],
 ['q','What should I eat while I am here?','มาที่นี่แล้วควรกินอะไรดี',[['You should try mango sticky rice.','ต้องลองข้าวเหนียวมะม่วง'],["Try the boat noodles. They're so good.",'ลองก๋วยเตี๋ยวเรือ อร่อยมาก']],
  [[['mango','rice','sticky'],"Mango and rice? Together? I'm in!",'มะม่วงกับข้าวเหรอ ด้วยกันเนี่ยนะ เอาเลย'],[['noodle','noodles','soup','tom','pad','curry','som'],'Is it very spicy? I am a little scared!','เผ็ดมากไหม แอบกลัวนิดหน่อย']],["I'll try that tonight. Thank you!",'คืนนี้ลองเลย ขอบคุณครับ']],
 ['d','แนะนำว่า ต้องลอง หรือ ต้องไป ที่ครูให้',[['try the street food','You should try the street food.','ต้องลองของกินริมทาง'],['visit the old temple','You should visit the old temple.','ต้องไปวัดเก่า'],['take the boat','You should take the boat.','ต้องลองนั่งเรือ']]],
 ['q','Oh, this is my station. Thanks for the chat!','อ้าว ถึงสถานีผมแล้ว ขอบคุณที่คุยด้วยนะ',[['Enjoy your trip! Take care.','เที่ยวให้สนุกนะคะ ดูแลตัวเองด้วย'],['You are welcome. Have a great day!','ยินดีค่ะ ขอให้เป็นวันที่ดี']],
  [[['enjoy','trip','care','day','nice','welcome','bye'],'You too! You made my day.','คุณก็เหมือนกัน คุณทำให้วันนี้ของผมดีมาก']],['Bye! See you again, I hope.','บาย หวังว่าจะได้เจอกันอีก']],
 ['r','Enjoy your trip!','เที่ยวให้สนุกนะคะ','Enjoy your เชื่อมเป็น เอ็นจอยเยอะ'],
 ['r','Take care, and see you again.','ดูแลตัวเองนะคะ แล้วเจอกันใหม่','ประโยคส่งท้ายที่อุ่นที่สุด'],
 ['s',"Twenty classes! I'm so proud of you. Now go and talk to the world.",'ครบยี่สิบคาบแล้ว ภูมิใจในตัวเธอมาก ออกไปคุยกับโลกได้เลย']]}
];
/* คำพูดประจำของครู ใช้ปนกันไม่ให้ซ้ำ */
window.ENG_NATX = {
 E:{hi:['Hello again! Ready for today?','พร้อมเรียนวันนี้หรือยัง'], warm:["Let's warm up with something from last time.",'มาทวนของเก่ากันก่อนนิดหนึ่ง'], turn:[['Your turn.','ตาเธอแล้ว'],['Now you try.','ลองพูดดู'],['Say it with me.','พูดไปพร้อมฉัน']], good:[['Lovely!','เพราะเลย'],['Perfect!','เป๊ะ'],['That was beautiful.','ชัดมาก'],['Spot on!','ตรงเป๊ะ'],['Brilliant!','เยี่ยม']], near:[['Almost! Listen once more.','เกือบแล้ว ฟังอีกที'],['Very close. Try again slowly.','ใกล้มาก ลองช้าๆ อีกที']], miss:[["No rush. Let's do it slowly.",'ไม่ต้องรีบ เอาช้าๆ นะ'],['Good try. Listen to me first.','พยายามได้ดี ฟังฉันก่อนนะ']], on:["That's fine. Let's move on.",'ไม่เป็นไร ไปต่อกัน'], sm:['Small tip for you.','มีเคล็ดลับเล็กๆ ให้'], bye:['See you next time. Take care!','เจอกันคราวหน้า ดูแลตัวเองนะ'], hear:['Listen carefully.','ตั้งใจฟังนะ'], dr:["I'll give you a word. You make the sentence.",'ฉันให้คำมา เธอแต่งเป็นประโยคนะ']},
 M:{hi:["Hey, welcome back! Let's do this.",'กลับมาแล้ว มาเริ่มกันเลย'], warm:["Quick warm-up first. Do you remember this one?",'อุ่นเครื่องก่อน จำอันนี้ได้ไหม'], turn:[["Okay, you're up!",'โอเค ตาเธอ'],['Give it a try.','ลองดูเลย'],['Repeat after me.','พูดตามผม']], good:[['Nice!','ดีเลย'],['You got it!','ใช่เลย'],['That was awesome.','สุดยอดมาก'],['Wow, so clear!','โห ชัดมาก'],['Exactly!','ถูกต้องที่สุด']], near:[['So close! One more time.','ใกล้มาก อีกทีนะ'],['Almost there. Listen again.','เกือบถึงแล้ว ฟังอีกที']], miss:[["That's okay. Let me slow it down.",'ไม่เป็นไร ผมพูดช้าให้ฟัง'],['No worries. Listen first, then try.','ไม่ต้องกังวล ฟังก่อนแล้วค่อยลอง']], on:["No problem. Let's keep going.",'ไม่มีปัญหา ไปต่อกัน'], sm:["Here's a little secret.",'มีความลับเล็กๆ จะบอก'], bye:['Great class. See you soon!','คาบนี้ดีมาก แล้วเจอกัน'], hear:['Open your ears for this one.','เปิดหูให้ดีนะข้อนี้'], dr:['I say a word, you say the whole sentence.','ผมพูดคำ เธอพูดทั้งประโยค']}
};
/* ---------- ห้องเรียนตัวต่อตัว: ครูพูด ขยับปากตามเสียง ฟังเราพูด แล้วแก้ให้ทีละจุด ใช้ของร่วมผ่าน EWORLD._u ความคืบหน้าเก็บใน P.w.n ของเครื่อง ---------- */
(function(){
'use strict';
const U = window.EWORLD && EWORLD._u; if (!U || !window.ENG_NAT) return;
const NL = window.ENG_NAT, NX = window.ENG_NATX, {screen, top, endPage, best, stars, sv, IC2, W, alive, q, qa, K, O} = U;
const TC = {E:{n:'Emma', th:'เอ็มมา', c:'ลอนดอน ประเทศอังกฤษ', s:'สำเนียงอังกฤษ พูดชัด ใจเย็น'}, M:{n:'Mike', th:'ไมค์', c:'ซีแอตเทิล สหรัฐอเมริกา', s:'สำเนียงอเมริกัน เป็นกันเอง'}};
const PART = [['คุยให้เป็นธรรมชาติ', 'เลิกพูดเหมือนท่องหนังสือ'], ['คลินิกเสียง', 'เสียงที่คนไทยพลาดบ่อย แก้กับครูทีละเสียง'], ['คุยให้ยาว', 'ตอบรับ ถามกลับ ปฏิเสธ และบอกความเห็น'], ['ใช้จริงบนสถานี', 'ครูเล่นเป็นผู้โดยสาร เราเป็น TA']];
const NV = '?v=1', FR = ['m0', 'm1', 'm2', 'm3', 'm4', 'm5', 'hp', 'bl', 'ls'], rate = {f:1, s:.86, x:.74};
const N = () => { const w = W(); return w.n = w.n || {}; }, D = () => { const w = W(); return w.nd = Object.assign({m:0, k:0, th:1, en:1, sp:'f', au:1}, w.nd || {}); };
const rnd = a => a[Math.floor(Math.random() * a.length)], wait = ms => new Promise(r => setTimeout(r, ms)), buzz = n => { try { navigator.vibrate && navigator.vibrate(n); } catch(e){} };
const nextL = () => NL.find(l => !N()[l.id]) || null, doneN = () => NL.filter(l => N()[l.id]).length, face = c => `<i class="ntv-f" data-c="${c}" style="background-image:url(pic/en/tc_${c}.webp${NV})"></i>`;
/* ---------- ปากขยับ ---------- */
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function puppet(el){ let cur = '', tm = [], idle = 0, base = 'm0', on = true; const set = f => { if (f === cur) return; cur = f; const i = FR.indexOf(f); el.style.backgroundPosition = `${i % 3 * 50}% ${Math.floor(i / 3) * 50}%`; }, clr = () => { tm.forEach(clearTimeout); tm = []; };
  const blink = () => { clearTimeout(idle); idle = setTimeout(() => { if (!on || !el.isConnected) return; if (!tm.length && !calm) { const b = cur; set('bl'); setTimeout(() => { if (cur === 'bl') set(tm.length ? 'm0' : b === 'bl' ? base : b); }, 130); } blink(); }, 2200 + Math.random() * 2800); };
  set('m0'); blink();
  return {mood(f){ base = f; if (!tm.length) set(f); }, stop(){ clr(); set(base); }, off(){ on = false; clr(); clearTimeout(idle); },
    talk(t, d){ clr(); if (calm) { set('m1'); tm = [setTimeout(() => {}, 1)]; return; } const S = [], L = t.toLowerCase(); for (let i = 0; i < L.length; i++) { const c = L[i]; if (/[a]/.test(c)) S.push(['m2', 1.25]); else if (/[eiy]/.test(c)) S.push(['m3', 1.05]); else if (/[ouw]/.test(c)) S.push(['m4', 1.15]); else if (/[fv]/.test(c)) S.push(['m5', .9]); else if (/[mbp]/.test(c)) S.push(['m0', .8]); else if (/[.,!?]/.test(c)) S.push(['m0', i > L.length - 2 ? .4 : 2.6]); else if (/[a-z]/.test(c)) S.push(['m1', .72]); else S.push(['m1', .35]); }
      const sum = S.reduce((a, x) => a + x[1], 0), un = Math.max(.02, (d - .12) / sum) * 1000; let at = 40, last = -99; S.forEach(([f, w]) => { if (at - last > 78 || f === 'm0') { const z = at; tm.push(setTimeout(() => set(f), z)); last = at; } at += w * un; }); tm.push(setTimeout(() => { clr(); set(base); }, at + 60)); }}; }
/* ---------- หน้ารวม ---------- */
const card = () => { const n = nextL(), l = n || NL[0], c = TC[l.tc], k = NL.indexOf(l); return `<button type="button" class="ntv-c" data-ntv="${n ? l.id : ''}"><span class="ntv-cs">${face('E')}${face('M')}</span><span class="ntv-cb"><small>เหมือนนั่งเรียนกับเจ้าของภาษา</small><b>${n ? `คาบที่ ${k + 1} ${esc(l.t)}` : 'เรียนครบ 20 คาบแล้ว'}</b><em>${n ? `เข้าห้องครู${c.th}` : 'เลือกคาบทบทวน'}</em></span></button>`; };
const bind = el => el.querySelectorAll('[data-ntv]').forEach(b => b.onclick = () => { stopSay(); const l = NL.find(x => x.id === b.dataset.ntv); l && !N()[l.id] && doneN() ? room(l) : list(); });
let RT = ['today', 'หน้าวันนี้'];
function list(){ U.ret(RT); const w = N(), nx = nextL(), d = D(), dn = doneN(); let h = '';
  PART.forEach(([t, s], p) => { h += `<h2 class="ew-h">${t}</h2><p class="sub">${s}</p><div class="ntv-l">${NL.filter(l => l.p === p).map(l => { const k = NL.indexOf(l); return `<button type="button" class="ntv-r${l === nx ? ' now' : ''}" data-l="${l.id}">${face(l.tc)}<span><small>คาบที่ ${k + 1} ครู${TC[l.tc].th}</small><b>${esc(l.t)}</b><em>${esc(l.g)}</em></span>${stars(w[l.id])}</button>`; }).join('')}</div>`; });
  screen(`${top('ห้องครูเอ็มมากับครูไมค์', `เรียนแล้ว ${dn} จาก ${NL.length} คาบ`)}
   <div class="ntv-t">${['E', 'M'].map(c => `<div>${face(c)}<b>${TC[c].n}</b><small>${TC[c].c}</small><small>${TC[c].s}</small></div>`).join('')}</div>
   <div class="ew-id">คาบละประมาณ 8 นาที ครูพูด เราตอบ พูดผิดตรงไหนครูบอกตรงนั้นแล้วพูดช้าให้ฟังใหม่ ใส่หูฟังจะชัดสุด สองคนนี้เป็นครูจำลองในแอป ไม่ใช่คนจริง ให้พูดซ้ำกี่รอบก็ไม่เหนื่อย</div>
   ${dn ? `<div class="ntv-s"><div><b>${Math.max(1, Math.round(d.m))}</b><small>นาทีที่เรียนกับครู</small></div><div><b>${d.k}</b><small>ประโยคที่พูดกับครู</small></div><div><b>${dn}</b><small>คาบที่จบแล้ว</small></div></div>` : ''}
   ${nx ? `<button type="button" class="big" id="nvg">${dn ? 'เข้าคาบที่ ' + (NL.indexOf(nx) + 1) : 'เริ่มคาบแรกกับครูเอ็มมา'}</button>` : ''}${h}`);
  qa('.ntv-r').forEach(b => b.onclick = () => room(NL.find(l => l.id === b.dataset.l))); if (nx) q('#nvg').onclick = () => room(nx); }
/* ---------- ในห้องเรียน ---------- */
function room(L){ U.ret(RT); const c = L.tc, X = NX[c], C = TC[c], w = N(), d = D(), T0 = Date.now(), k0 = NL.indexOf(L); let R = [], i = -1, ok = 0, tot = 0, spk = 0, auto = false, wrong = [];
  const old = NL.slice(0, k0).filter(l => w[l.id]).flatMap(l => l.L.filter(r => r[0] === 'r')); if (old.length) { R.push(['s', ...X.hi]); shuf(old.slice()).slice(0, 2).forEach((r, j) => R.push(['r', r[1], r[2], r[3], j ? 2 : 1])); } R = R.concat(L.L);
  const T = screen(`<div class="ntv-v ${c}"><div class="ntv-h"><button type="button" class="ew-x" id="ewb" aria-label="ออกจากห้อง">${sv(IC2.back)}</button><div class="ew-pg"><i id="ewp"></i></div><button type="button" class="ntv-o" id="nvo" aria-label="ตั้งค่าห้องเรียน">${sv('<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>', 22)}</button></div>
    <div class="ntv-st"><i class="ntv-b"></i>${face(c)}<span class="ntv-n"><u></u>${C.n}</span><span class="ntv-p" id="nvp">${O().chomp('hi', 58)}</span></div></div>
    <div class="ntv-u" id="nvu" aria-live="polite"></div><div class="ntv-a" id="nva"></div><div class="ntv-m" id="nvm" hidden></div>`, () => leave());
  const pet = puppet(q('.ntv-st .ntv-f')), cap = q('#nvu'), act = q('#nva'), me = f => { const p = q('#nvp'); if (p) p.innerHTML = O().chomp(f, 58); }, L1 = () => alive(T);
  const leave = () => { pet.off(); stopSay(); d.m += Math.min(40, (Date.now() - T0) / 6e4); save(); list(); };
  let said = null; const show = (en, th, big) => { said = [en, th]; cap.innerHTML = `<p class="en${big ? ' bx' : ''}${d.en ? '' : ' hid'}">${K().kHtml(en)}</p>${th ? `<p class="th${d.th ? '' : ' hid'}">${esc(th)}</p>` : ''}`; };
  /* ครูพูด: เล่นไฟล์เสียง ปากขยับตามความยาวจริง */
  let talking = 0; const voice = async (en, r) => { const me1 = ++talking, W1 = [...cap.querySelectorAll('.k-w')], key = said && said[0] === en, tm = []; const go = dur => { if (me1 !== talking || !L1()) return; pet.talk(en, dur); if (key) { const sum = W1.reduce((a, x) => a + x.textContent.length + 1.4, 0); let at = 60; W1.forEach((x, j) => { tm.push(setTimeout(() => W1.forEach((y, z) => y.classList.toggle('on', z === j)), at)); at += (x.textContent.length + 1.4) / sum * (dur * 1000 - 120); }); } };
    stopSay(); let done = false; if (window.FV && FV.has(en)) done = await FV.play(en, {rate:r || rate[d.sp], start:go}); if (!done && L1() && me1 === talking) { go(en.length * .072 + .4); await sayDev(en, {slow:(r || 1) < .8}); } tm.forEach(clearTimeout); if (me1 === talking) { W1.forEach(x => x.classList.remove('on')); pet.stop(); } return L1() && me1 === talking; };
  const T1 = async (en, th, o = {}) => { show(en, th, o.big); return voice(en, o.r); };
  const btns = (a, cls = '') => { act.innerHTML = `<div class="ntv-w ${cls}">${a.map((b, j) => `<button type="button" class="${b[2] || 'pill g'}" data-j="${j}">${b[0]}</button>`).join('')}</div>`; act.querySelectorAll('[data-j]').forEach(b => b.onclick = () => a[+b.dataset.j][1](b)); };
  const prog = () => { q('#ewp').style.width = Math.max(3, i / R.length * 100) + '%'; };
  const next = async () => { if (!L1()) return; i++; prog(); pet.mood('m0'); me('hi'); if (i >= R.length) return fin(); const r = R[i]; act.innerHTML = ''; await ({s:sayS, r:rep, d:drill, q:askQ, h:hear, n:nat}[r[0]])(r); };
  /* ครูเล่า: พูดจบแล้วไปต่อเอง กดค้างไว้ได้ */
  async function sayS(r){ if (!await T1(r[1], r[2])) return; let left = true; const go = () => { if (!left) return; left = false; next(); }, t = setTimeout(go, 1500); btns([['ฟังอีกครั้ง', async () => { clearTimeout(t); await voice(r[1]); }], ['ต่อไป', () => { clearTimeout(t); go(); }, 'pill']], 'two'); act.querySelector('.ntv-w').classList.add('tick'); act.querySelector('[data-j="0"]').addEventListener('click', () => act.querySelector('.ntv-w').classList.remove('tick')); }
  async function nat(r){ const v = X.sm; if (!await T1(v[0], v[1])) return; act.innerHTML = `<div class="ntv-k"><div class="a"><small>ตำราสอน</small><p>${esc(r[1])}</p></div><div class="b"><small>คนจริงพูด</small><p>${esc(r[2])}</p><button type="button" aria-label="ฟัง">${sv(IC2.play, 20)}</button></div><em>${esc(r[3])}</em></div><button type="button" class="big" id="nvn">เข้าใจแล้ว</button>`; act.querySelector('.b button').onclick = () => voice(r[2]); q('#nvn').onclick = next; await wait(250); if (L1() && R[i] === r) voice(r[2]); }
  /* พูดตาม: ไม่ผ่านครูพูดช้าให้ฟังใหม่ บอกคำที่หาย ได้สามครั้งแล้วไปต่อ */
  async function rep(r){ tot++; if (r[4] === 1 && !await T1(...X.warm)) return; if (!await T1(r[1], r[2], {big:1})) return; await wait(180); if (!L1() || R[i] !== r) return; mic([r[1]], r[1], r[2], {tip:r[3], thr:.7, turn:!r[4]}); }
  function mic(tg, en, th, o){ let tr = 0; const host = () => { act.innerHTML = `${o.cue || ''}${o.tip ? `<div class="ntv-i">${esc(o.tip)}</div>` : ''}<div id="nvmc"></div><div id="nvf"></div><div class="ntv-w"><button type="button" class="pill g" data-a="p">ฟังอีกครั้ง</button><button type="button" class="pill g" data-a="s">ช้าๆ</button>${o.hint ? '<button type="button" class="pill g" data-a="h">ดูเฉลย</button>' : ''}<button type="button" class="pill g" data-a="k">ข้าม</button></div>`;
      act.querySelectorAll('[data-a]').forEach(b => b.onclick = async () => { const a = b.dataset.a; if (a === 'k') { wrong.push([en, th]); next(); return; } if (a === 'h') show(en, th, 1); else if (o.hint && a) show(en, th, 1); await voice(en, a === 's' ? rate.x : 0); }); arm(); };
    const row = R[i], arm = () => { const h = q('#nvmc'); if (!h) return; O().micCheck(h, tg, o.thr, got); const m = h.querySelector('.mic'); if (m) { m.addEventListener('click', () => { auto = true; pet.mood('ls'); me('wow'); }); if (auto && d.au && !IOS && /กดไมค์แล้วพูด/.test(h.textContent)) setTimeout(() => { if (L1() && R[i] === row && m.isConnected && !m.classList.contains('rec')) m.click(); }, 260); } };
    const got = async x => { if (!L1() || R[i] !== row) return; const hm = q('#nvmc'); if (hm) hm.innerHTML = ''; tr++; spk++; d.k++; pet.mood('m0'); const f = q('#nvf'); if (x.ok) { ok++; K().ding(true); buzz(20); me('happy'); pet.mood('hp'); if (f) f.innerHTML = x.m ? O().wordsHtml(x) : ''; meet(en); show(en, th, 1); await wait(250); const g = rnd(X.good); if (!L1() || R[i] !== row) return; if (!await T1(g[0], g[1])) return; await wait(350); return R[i] === row && next(); }
      me('love'); K().ding(false); if (f) f.innerHTML = `${x.m ? O().wordsHtml(x) : ''}${x.tips && x.tips.length ? O().tipsHtml(x.tips) : ''}`; if (tr >= 3) { wrong.push([en, th]); if (!await T1(...X.on)) return; await wait(200); return R[i] === row && next(); }
      const v = rnd((x.s || 0) >= .45 ? X.near : X.miss); if (!await T1(v[0], v[1])) return; show(en, th, 1); await wait(150); if (!L1() || R[i] !== row) return; if (!await voice(en, rate.x)) return; if (R[i] === row) arm(); };
    host(); if (o.turn) me('wink'); }
  /* ครูให้คำ เราแต่งทั้งประโยค */
  async function drill(r){ if (!r.go) { if (!await T1(...X.dr)) return; const rest = r[2].map(x => Object.assign(['d', r[1], [x]], {go:1})); R.splice(i, 1, ...rest); r = R[i]; } const [cue, en, th] = r[2][0]; tot++; cap.innerHTML = `<p class="en bx">${K().kHtml(cue)}</p><p class="th">${esc(r[1])}</p>`; said = [cue, '']; await voice(cue); await wait(120); if (!L1() || R[i] !== r) return; mic([en], en, th, {thr:.66, hint:1, cue:`<div class="ntv-q"><small>พูดเป็นอังกฤษ</small><b>${esc(th)}</b></div>`}); }
  /* ฟังแล้วเลือก */
  async function hear(r){ tot++; if (!await T1(...X.hear)) return; cap.innerHTML = `<p class="th">${esc(r[2])}</p>`; said = null; const O1 = shuf(r[3].map((x, j) => [x, j === 0])); let first = true; act.innerHTML = `<button type="button" class="pw-e" id="nvh" aria-label="ฟังอีกครั้ง">${sv(IC2.play, 34)}</button><div class="ntv-ops">${O1.map((x, j) => `<button type="button" data-j="${j}">${esc(x[0])}</button>`).join('')}</div><div id="nvf"></div>`; q('#nvh').onclick = () => voice(r[1]); let end = false;
    act.querySelectorAll('.ntv-ops button').forEach(b => b.onclick = async () => { if (end) return; const y = O1[+b.dataset.j][1]; K().ding(y); if (!y) { first = false; b.classList.add('no'); b.disabled = true; me('love'); voice(r[1], rate.x); return; } end = true; if (first) ok++; b.classList.add('ok'); me('happy'); pet.mood('hp'); q('#nvf').innerHTML = `<div class="ntv-i"><b>${esc(r[1])}</b><br>${esc(r[4])}</div><button type="button" class="big" id="nvn">ต่อไป</button>`; q('#nvn').onclick = next; if (first) { const g = rnd(X.good); await wait(150); if (L1() && R[i] === r) voice(g[0]); } }); await wait(150); if (L1() && R[i] === r) voice(r[1]); }
  /* ครูถาม ตอบเองด้วยคำของตัวเอง */
  async function askQ(r){ if (!await T1(r[1], r[2], {big:1})) return; pet.mood('ls'); me('hi'); let busy = false, open = false; const row = r;
    act.innerHTML = `${SR ? '<button type="button" class="mic" id="nvk" aria-label="กดแล้วพูดตอบ">' + IC.mic + '</button><div class="sub mcs" id="nvs">กดไมค์แล้วตอบครูได้เลย ตอบอะไรก็ได้ไม่มีผิด</div>' : '<div class="sub mcs" id="nvs">พูดตอบออกเสียงก่อน แล้วพิมพ์สิ่งที่พูดลงช่องนี้</div>'}<div class="ntv-ty"><input id="nvy" class="inp" placeholder="หรือพิมพ์ตอบ" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="120"><button type="button" class="pill b" id="nvz">ส่ง</button></div><div id="nvf"></div><div class="ntv-w"><button type="button" class="pill g" data-a="p">ฟังคำถามอีกครั้ง</button><button type="button" class="pill g" data-a="h">คิดไม่ออก ขอตัวอย่าง</button></div>`;
    const f = q('#nvf'), hint = () => { open = true; f.innerHTML = `<div class="ntv-x"><small>แตะฟัง แล้วพูดตาม หรือเปลี่ยนเป็นเรื่องของตัวเอง</small>${r[3].map((h, j) => `<button type="button" data-h="${j}">${sv(IC2.play, 18)}<span><b>${esc(h[0])}</b><small>${esc(h[1])}</small></span></button>`).join('')}</div>`; f.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { voice(r[3][+b.dataset.h][0]); }); };
    act.querySelector('[data-a="p"]').onclick = () => { show(r[1], r[2], 1); voice(r[1]); }; act.querySelector('[data-a="h"]').onclick = hint;
    const answer = async alts => { alts = (alts || []).map(a => String(a || '').trim()).filter(Boolean); if (busy || !alts.length || !L1() || R[i] !== row) return; busy = true; spk++; d.k++; let hit = null, tx = alts[0]; for (const a of alts) { const t = ' ' + norm(a) + ' '; hit = r[4].find(g => g[0].some(x => t.includes(' ' + norm(x) + ' '))); if (hit) { tx = a; break; } }
      if (!hit && /\b(sorry|pardon|again|repeat|slow(er|ly)?)\b/i.test(tx) && L.id !== 'n13') { f.innerHTML = '<div class="ntv-i">ขอให้พูดซ้ำแบบนี้แหละดีมาก ครูพูดช้าให้ฟังใหม่</div>'; show(r[1], r[2], 1); await voice(r[1], rate.x); busy = false; return; }
      const a = hit ? [hit[1], hit[2]] : r[5], n = norm(tx).split(' ').length; me('happy'); pet.mood('hp'); K().ding(true); act.innerHTML = `<div class="ntv-e">${esc(tx)}</div><div id="nvf"></div>`; if (!await T1(a[0], a[1])) return;
      const md = r[3].slice().sort((x, y) => Math.abs(norm(x[0]).split(' ').length - 7) - Math.abs(norm(y[0]).split(' ').length - 7))[0]; q('#nvf').innerHTML = `${n < 4 ? `<div class="ntv-i">ตอบสั้นไปนิด ลองเติมอีกหน่อยจะน่าคุยต่อ เช่น<br><b>${esc(md[0])}</b><br>${esc(md[1])}</div>` : `<div class="ntv-i">${n >= 8 ? 'ตอบยาวได้ขนาดนี้ เยี่ยมมาก' : 'ตอบได้ครบใจความแล้ว'} เจ้าของภาษาอาจพูดว่า<br><b>${esc(md[0])}</b></div>`}<div class="ntv-w two"><button type="button" class="pill g" data-a="p">ฟังครูพูด</button><button type="button" class="pill g" data-a="g">ตอบใหม่อีกแบบ</button></div><button type="button" class="big" id="nvn">คุยต่อ</button>`; meet(md[0]);
      act.querySelector('[data-a="p"]').onclick = () => { show(md[0], md[1], 1); voice(md[0]); }; act.querySelector('[data-a="g"]').onclick = () => askQ(r); q('#nvn').onclick = next; };
    const mk = q('#nvk'); if (mk) mk.onclick = async () => { if (mk.classList.contains('rec') || busy) return; talking++; pet.mood('ls'); pet.stop(); mk.classList.add('rec'); q('#nvs').textContent = 'ครูกำลังฟังอยู่ พูดได้เลย'; try { const a = await listenOnce(); auto = true; await answer(a); } catch(e){ if (!mk.isConnected) return; mk.classList.remove('rec'); q('#nvs').textContent = e === 'not-allowed' ? 'ยังไม่ได้อนุญาตไมค์ พิมพ์ตอบแทนได้' : 'ยังไม่ได้ยินเสียง ลองพูดใกล้ๆ ไมค์ หรือพิมพ์ตอบก็ได้'; } };
    q('#nvz').onclick = () => answer([q('#nvy').value]); q('#nvy').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); q('#nvz').click(); } }; if (!SR) hint(); }
  /* ตั้งค่า */
  q('#nvo').onclick = () => { const m = q('#nvm'); if (!m.hidden) { m.hidden = true; return; } const row = (t, k, L2) => `<div><span>${t}</span><p>${L2.map(([v, n]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(d[k]) === String(v)}">${n}</button>`).join('')}</p></div>`; m.innerHTML = row('ความเร็วเสียงครู', 'sp', [['x', 'ช้า'], ['s', 'กลาง'], ['f', 'ปกติ']]) + row('คำอังกฤษใต้ภาพ', 'en', [[1, 'แสดง'], [0, 'ซ่อน']]) + row('คำแปลไทย', 'th', [[1, 'แสดง'], [0, 'ซ่อน']]) + (IOS ? '' : row('เปิดไมค์ให้เองหลังครูพูด', 'au', [[1, 'เปิดเอง'], [0, 'กดเอง']])); m.hidden = false; m.querySelectorAll('button').forEach(b => b.onclick = () => { d[b.dataset.k] = b.dataset.k === 'sp' ? b.dataset.v : +b.dataset.v; save(); cap.querySelectorAll('.en').forEach(x => x.classList.toggle('hid', !d.en)); cap.querySelectorAll('.th').forEach(x => x.classList.toggle('hid', !d.th)); q('#nvo').click(); q('#nvo').click(); }); };
  cap.onclick = e => { const p = e.target.closest('.hid'); if (p) p.classList.remove('hid'); };
  async function fin(){ prog(); pet.mood('hp'); me('proud'); act.innerHTML = ''; await T1(X.bye[0], X.bye[1]); if (!L1()) return; pet.off(); d.m += Math.min(40, (Date.now() - T0) / 6e4); const pc = tot ? Math.round(ok / tot * 100) : 100, coin = best('n', L.id, pc); practiced(); save(); const rs = L.L.filter(r => r[0] === 'r'), hw = rs[rs.length - 1], n = NL[k0 + 1], all = doneN() === NL.length, bad = [...new Map(wrong.map(x => [x[0], x])).values()].slice(0, 4);
    endPage(pc, all ? 'เรียนจบครบ 20 คาบ' : `จบคาบที่ ${k0 + 1}`, `<p class="sub">พูดกับครู${C.th}ไป ${spk} ครั้ง ผ่าน ${ok} จาก ${tot} จุด</p><div class="p-can"><small>ประโยคที่ได้ไปวันนี้ แตะเพื่อฟัง</small>${rs.slice(0, 6).map((r, j) => `<div data-r="${j}" role="button" tabindex="0"><span><b>${esc(r[1])}</b>${esc(r[2])}</span></div>`).join('')}</div>${bad.length ? `<div class="ntv-i" style="text-align:left"><b>คราวหน้าครูจะถามอีก</b><br>${bad.map(x => esc(x[0])).join('<br>')}</div>` : ''}${hw ? `<div class="ntv-hw"><small>การบ้านจากครู${C.th}</small><b>${esc(hw[1])}</b><span>ใช้ประโยคนี้กับคนจริงๆ ให้ได้หนึ่งครั้งวันนี้</span></div>` : ''}`, coin, ['เรียนคาบนี้อีกครั้ง', () => room(L)], n ? [`คาบต่อไป ${esc(n.t)}`, () => room(n)] : ['เลือกคาบอื่น', list]); qa('[data-r]').forEach(b => b.onclick = () => { stopSay(); say(rs[+b.dataset.r][1]); }); }
  next(); }
window.ENATIVE = {card, bind, list, room, _t:{NL, puppet, FR}};
const css = document.createElement('style'); css.textContent = `
.ntv-f{display:block;background-size:300% 300%;background-position:0 0;background-repeat:no-repeat;aspect-ratio:1}
.ntv-c{position:relative;display:block;width:100%;border:0;border-radius:26px;overflow:hidden;padding:0;margin:0 0 16px;text-align:left;color:#fff;background:linear-gradient(135deg,#2B4C7E 0,#4B79B8 46%,#C9577F 100%);box-shadow:0 8px 20px #2b4c7e33}.ntv-cs{position:absolute;right:-6px;bottom:0;width:58%;height:100%;display:block}.ntv-cs .ntv-f{position:absolute;bottom:-3%;width:62%}.ntv-cs .ntv-f:first-child{left:4%;z-index:1}.ntv-cs .ntv-f:last-child{right:0;bottom:-1%}.ntv-cb{position:relative;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:5px;padding:18px 0 18px 18px;width:52%;min-height:168px;box-sizing:border-box;justify-content:center;text-shadow:0 1px 6px #1b2d4c80}.ntv-cb small{font-size:13.5px;line-height:1.4}.ntv-cb b{font-size:20px;line-height:1.35}.ntv-cb em{font-style:normal;font-weight:700;font-size:15px;background:#fff;color:#A8235C;border-radius:99px;padding:7px 15px;margin-top:4px;text-shadow:none}
.ntv-t{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 14px}.ntv-t>div{background:linear-gradient(#DCEBF7,#fff 70%);border-radius:24px;padding:8px 10px 14px;text-align:center}.ntv-t>div:last-child{background:linear-gradient(#FBE3D3,#fff 70%)}.ntv-t .ntv-f{width:100%;max-width:210px;margin:0 auto -4px}.ntv-t b{display:block;font-size:20px}.ntv-t small{display:block;font-size:13.5px;line-height:1.5;color:var(--ink2)}
.ntv-s{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:12px 0}.ntv-s div{background:var(--card);border-radius:18px;padding:11px 6px;text-align:center}.ntv-s b{display:block;font-size:24px;line-height:1.2;color:var(--pinkd)}.ntv-s small{font-size:13px;line-height:1.35;color:var(--ink2)}
.ntv-l{display:grid;gap:9px;margin-bottom:8px}.ntv-r{display:grid;grid-template-columns:66px minmax(0,1fr) auto;align-items:center;gap:11px;border:0;border-radius:22px;background:var(--card);padding:8px 13px 8px 8px;text-align:left;color:var(--ink)}.ntv-r .ntv-f{width:66px;border-radius:17px;background-color:#DCEBF7}.ntv-r .ntv-f[data-c=M]{background-color:#FBE3D3}.ntv-r small{display:block;font-size:13px;color:var(--ink2)}.ntv-r b{display:block;font-size:16.5px;line-height:1.35}.ntv-r em{display:block;font-style:normal;font-size:13.5px;line-height:1.45;color:var(--ink2)}.ntv-r.now{box-shadow:0 0 0 2.5px var(--pink)}
.ntv-v{position:relative;margin:-4px 0 12px;border-radius:28px;overflow:hidden;background:#BFD8E8}.ntv-v.M{background:#EFD3BC}.ntv-h{position:absolute;left:10px;right:10px;top:10px;z-index:5;display:flex;align-items:center;gap:10px}.ntv-h .ew-pg{flex:1;margin:0;background:#ffffff90}.ntv-h .ew-x,.ntv-o{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:var(--ink);display:grid;place-items:center;box-shadow:0 2px 8px #0002}
.ntv-st{position:relative;height:min(46vh,370px);min-height:250px;overflow:hidden}.ntv-b{position:absolute;inset:0;background:radial-gradient(60% 46% at 82% 22%,#FFF6DD 0,#FFF6DD00 100%),linear-gradient(90deg,#8FB2C955 0 1.5%,#0000 1.5% 30%,#8FB2C955 30% 31.5%,#0000 31.5%),linear-gradient(#D7E8F3,#A9C8DC)}.ntv-v.M .ntv-b{background:radial-gradient(60% 46% at 18% 20%,#FFF3D6 0,#FFF3D600 100%),repeating-linear-gradient(#D9A98055 0 2px,#0000 2px 44px),repeating-linear-gradient(90deg,#D9A98040 0 2px,#0000 2px 92px),linear-gradient(#F3DECB,#DDB593)}.ntv-st .ntv-f{position:absolute;left:50%;bottom:-2%;height:102%;transform:translateX(-50%);animation:ntvB 4.4s ease-in-out infinite;transform-origin:50% 100%}@keyframes ntvB{50%{transform:translateX(-50%) scale(1.008,1.014)}}
.ntv-n{position:absolute;left:12px;bottom:12px;background:#1d2a3ab8;color:#fff;border-radius:99px;padding:4px 13px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:7px}.ntv-n u{width:9px;height:9px;border-radius:50%;background:#4FD18A}.ntv-p{position:absolute;right:12px;bottom:12px;width:74px;height:74px;border-radius:20px;background:#FFF3F7;display:grid;place-items:center;overflow:hidden;box-shadow:0 3px 10px #0003}
.ntv-u{min-height:88px;text-align:center;padding:4px 6px 0}.ntv-u p{margin:0}.ntv-u .en{font-size:20px;line-height:1.5;font-weight:700}.ntv-u .en.bx{font-size:24px;line-height:1.42;color:var(--pinkd)}.ntv-u .th{font-size:16px;line-height:1.6;color:var(--ink2);margin-top:4px}.ntv-u .hid{filter:blur(7px);cursor:pointer;opacity:.75}.ntv-u .k-w.on{background:#FFE58A;border-radius:7px;box-shadow:0 0 0 3px #FFE58A}
.ntv-a{padding:6px 0 20px;text-align:center}.ntv-w{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:12px}.ntv-w .pill{min-height:44px}.ntv-w.two .pill{min-width:128px}.ntv-w.tick .pill:last-child{position:relative;overflow:hidden}.ntv-w.tick .pill:last-child::after{content:"";position:absolute;left:0;bottom:0;height:4px;width:100%;background:var(--pink);animation:ntvT 1.5s linear both;transform-origin:0 50%}@keyframes ntvT{from{transform:scaleX(0)}}
.ntv-i{background:var(--yel);border-radius:18px;padding:11px 15px;margin:8px 0;font-size:15.5px;line-height:1.6}.ntv-q{margin:2px 0 8px}.ntv-q small{display:block;font-size:14px;color:var(--ink2)}.ntv-q b{font-size:20px;line-height:1.4}
.ntv-k{display:grid;gap:9px;text-align:left}.ntv-k>div{border-radius:20px;padding:11px 15px;position:relative}.ntv-k .a{background:#EFEAE6;color:#6d6470}.ntv-k .a p{text-decoration:line-through;text-decoration-color:#b3a7a7}.ntv-k .b{background:var(--ok2);padding-right:62px}.ntv-k small{font-size:13.5px;font-weight:700}.ntv-k p{margin:2px 0 0;font-size:19px;line-height:1.45;font-weight:700}.ntv-k .b button{position:absolute;right:11px;top:50%;transform:translateY(-50%);width:46px;height:46px;border:0;border-radius:50%;background:var(--ok);color:#fff;display:grid;place-items:center}.ntv-k em{font-style:normal;font-size:15.5px;line-height:1.6;color:var(--ink2);padding:0 4px 4px}
.ntv-ops{display:grid;gap:9px;margin-top:14px}.ntv-ops button{min-height:54px;border:2px solid var(--line);border-radius:18px;background:var(--card);color:var(--ink);font-size:17px;font-weight:600;padding:9px 14px}.ntv-ops .ok{border-color:var(--ok);background:var(--ok2)}.ntv-ops .no{border-color:var(--bad);background:var(--bad2);opacity:.7}
.ntv-ty{display:flex;gap:8px;margin-top:12px}.ntv-ty .inp{flex:1;min-width:0;margin:0;font-size:16px;text-align:left}.ntv-x{display:grid;gap:8px;margin-top:12px;text-align:left}.ntv-x>small{font-size:14px;color:var(--ink2)}.ntv-x button{display:flex;align-items:center;gap:11px;border:0;border-radius:17px;background:var(--blue2);color:var(--ink);padding:10px 13px;text-align:left}.ntv-x svg{flex:none;color:var(--blued)}.ntv-x b{display:block;font-size:16.5px;line-height:1.4}.ntv-x span small{font-size:14px;color:var(--ink2)}.ntv-e{display:inline-block;background:var(--pink2);border-radius:20px 20px 6px 20px;padding:9px 16px;font-size:17px;font-weight:600;margin:2px 0 4px}
.ntv-m{position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:60;max-width:480px;margin:0 auto;background:var(--card);border-radius:26px;padding:16px 17px;box-shadow:0 10px 40px #0004}.ntv-m>div+div{margin-top:12px}.ntv-m span{font-size:15px;font-weight:700}.ntv-m p{display:flex;gap:8px;margin:6px 0 0}.ntv-m button{flex:1;min-height:46px;border:0;border-radius:15px;background:#F1ECE6;color:var(--ink);font-size:15.5px;font-weight:600}.ntv-m button[aria-pressed=true]{background:var(--pink);color:#fff}.ntv-hw{background:linear-gradient(135deg,#2B4C7E,#4B79B8);color:#fff;border-radius:22px;padding:15px 17px;margin:12px 0;display:grid;gap:3px}.ntv-hw small{font-size:13.5px}.ntv-hw b{font-size:20px;line-height:1.4}.ntv-hw span{font-size:15px}.p-can [data-r]{cursor:pointer}
@media (min-width:720px){.ntv-st{height:min(48vh,440px)}.ntv-cb{padding-left:28px}.ntv-cs{width:46%}}@media (prefers-reduced-motion:reduce){.ntv-st .ntv-f,.ntv-w.tick .pill:last-child::after{animation:none}}`; document.head.appendChild(css);
})();
