#!/usr/bin/env python3
# ทำแผ่นลายนิ้วมือไฟล์ (ver.json) กับเลขรุ่น (b.txt) ให้มือถือโหลดเฉพาะไฟล์ที่เปลี่ยนจริง
# pre-commit เรียกแบบ --staged คิดจากไฟล์ที่กำลังจะขึ้นจริงเท่านั้น งานที่ทำค้างไว้ในเครื่องไม่ปน
import hashlib,json,os,re,subprocess,sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sh=lambda b:hashlib.sha1(b).hexdigest()[:8]; ST='--staged' in sys.argv; run=lambda *a,**k:subprocess.run(a,capture_output=True,check=True,**k).stdout
if ST:
    M={}; 
    for x in run('git','ls-files','-s','-z').decode().split('\0'):
        if x: h,f=x.split('\t',1); M[f]=h.split()[1]
    def many(L):
        o=run('git','cat-file','--batch',input='\n'.join(M[f] for f in L).encode()+b'\n'); p=0; R={}
        for f in L: e=o.index(b'\n',p); n=int(o[p:e].split()[2]); R[f]=o[e+1:e+1+n]; p=e+2+n
        return R
    L=sorted(M)
else:
    L=sorted(f for f in run('git','ls-files','-co','--exclude-standard','-z').decode().split('\0') if f and os.path.exists(f)); many=lambda Q:{f:open(f,'rb').read() for f in Q}
F={f:sh(b) for f,b in many([f for f in L if re.search(r'\.(js|webp|png|jpg|svg)$',f) and f!='sw.js']).items()}
s=many(['index.html'])['index.html'].decode(); z=re.sub(r'<!--b:[0-9a-f]{8}-->','<!--b:00000000-->',s,count=1); assert '<!--b:00000000-->' in z
t=json.dumps({'i':sh(z.encode()),'f':F},ensure_ascii=False,separators=(',',':')); b=sh(t.encode()); idx=z.replace('<!--b:00000000-->','<!--b:'+b+'-->',1)
D=sh(''.join(sh(x) for x in many([f for f in L if re.search(r'\.(json|xlsx)$',f) and f!='ver.json' and '/' not in f]).values()).encode()); O={'ver.json':t,'b.txt':b+'-'+D}
for f,x in O.items(): open(f,'w',encoding='utf-8',newline='').write(x)
if ST:
    O['index.html']=idx
    for f,x in O.items(): h=run('git','hash-object','-w','--stdin',input=x.encode()).decode().strip(); run('git','update-index','--add','--cacheinfo','100644,'+h+','+f)
    w=open('index.html',encoding='utf-8',newline='').read(); idx=re.sub(r'<!--b:[0-9a-f]{8}-->','<!--b:'+b+'-->',w,count=1)
open('index.html','w',encoding='utf-8',newline='').write(idx); print(len(F),'files',b,D)
