# เสียงอ่านในห้องเรียนภาษา

| โฟลเดอร์ | ที่มา | สัญญาอนุญาต |
|---|---|---|
| `zh` คำเดี่ยวภาษาจีนส่วนใหญ่ | เสียงคนจีนจริงจาก [Audio-CMN](https://github.com/hugolpz/audio-cmn/) (2015) Chen Wang, Yue Tan, Nicolas Vion, Hugo Pierre Lopez | CC BY-SA 4.0 |
| `zh` ประโยค และ `ja` ประโยค และ `en` | เสียงสังเคราะห์จากโมเดล [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) | Apache 2.0 |
| `ja` คำเดี่ยวและตัวฮิรางานะ | [Open JTalk](https://open-jtalk.sp.nitech.ac.jp/) เสียง HTS Voice "Mei" จาก MMDAgent Project Team | CC BY 3.0 |
| `ko` ทั้งหมด | เสียงสังเคราะห์จากโมเดล [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) ของบริษัท Supertone เกาหลี ไม่ใช่เสียงคนจริง | OpenRAIL-M |

ทุกไฟล์ผ่านการปรับความดังให้เท่ากัน ตัดช่วงเงียบ และบีบอัดใหม่ ไฟล์ที่ดัดแปลงจาก Audio-CMN ใช้สัญญาอนุญาต CC BY-SA 4.0 เหมือนต้นฉบับ
เส้นลำดับขีดตัวจีนใน `lessons/hanzi/` มาจาก [Hanzi Writer](https://hanziwriter.org) (MIT, David Chanin) ข้อมูลเส้นจาก Make Me a Hanzi ที่ดัดแปลงจากฟอนต์ของ Arphic ใช้สัญญาอนุญาต Arphic Public License ตามไฟล์ `ARPHICPL.TXT`
น้ำหนักของโค้ชโทนคำนวณจากเสียงพยางค์เดี่ยวของ Audio-CMN

ลำดับของข้อความอยู่ใน `ja.js` `zh.js` `en.js` `ko.js` ตรงกับเลขชื่อไฟล์
