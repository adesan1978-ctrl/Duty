#!/usr/bin/env python3
# ทำก่อนเอาขึ้นทุกครั้ง: python3 tools/build.py  ทำแผ่นลายนิ้วมือไฟล์ (ver.json) กับเลขรุ่น (b.txt) ให้มือถือโหลดเฉพาะไฟล์ที่เปลี่ยนจริง
import hashlib,json,os,re,subprocess
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R); sh=lambda b:hashlib.sha1(b).hexdigest()[:8]
L=[f for f in subprocess.check_output(['git','ls-files','-co','--exclude-standard','-z']).decode().split('\0') if f and os.path.exists(f)]
F={f:sh(open(f,'rb').read()) for f in sorted(L) if re.search(r'\.(js|webp|png|jpg|svg)$',f) and f!='sw.js'}
s=open('index.html',encoding='utf-8',newline='').read(); z=re.sub(r'<!--b:[0-9a-f]{8}-->','<!--b:00000000-->',s,count=1); assert '<!--b:00000000-->' in z
t=json.dumps({'i':sh(z.encode()),'f':F},ensure_ascii=False,separators=(',',':')); b=sh(t.encode()); open('ver.json','w',encoding='utf-8',newline='').write(t)
open('index.html','w',encoding='utf-8',newline='').write(z.replace('<!--b:00000000-->','<!--b:'+b+'-->',1))
D=sh(''.join(sh(open(f,'rb').read()) for f in sorted(L) if re.search(r'\.(json|xlsx)$',f) and f!='ver.json' and '/' not in f).encode()); open('b.txt','w').write(b+'-'+D); print(len(F),'files',len(t)//1024,'KB',b,D)
