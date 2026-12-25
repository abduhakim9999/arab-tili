# 88-dars obyektini out2/tinglash.html dan repo tinglash.html LIST iga qo'shadi/almashtiradi (boshqa darslarga tegmaydi)
import re, json, sys, glob, os, shutil
R='/home/claude/arab-tili/'; O='/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/out2/'
D=json.JSONDecoder()
def lst(t):
    i=t.index('var LIST=')+9; v,j=D.raw_decode(t[i:]); return i,i+j,v
a=open(O+'tinglash.html',encoding='utf-8').read(); _,_,L=lst(a); ob=[x for x in L if x['n']==88][0]
p=R+'tinglash.html'; t=open(p,encoding='utf-8').read(); i,j,M=lst(t); raw=t[i:j]
assert json.dumps(M,ensure_ascii=False)==raw, 'format'
M=[x for x in M if x['n']!=88]; k=max([q for q,x in enumerate(M) if x['n']<88])+1; M.insert(k,ob)
open(p,'w',encoding='utf-8').write(t[:i]+json.dumps(M,ensure_ascii=False)+t[j:])
for f in glob.glob(R+'l88-*.mp3'): os.remove(f)
shutil.copy(O+ob['f'],R+ob['f']); print(ob['f'],[x['n'] for x in M])
