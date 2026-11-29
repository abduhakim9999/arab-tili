# 99: lugat_yolak.py ni ishga tushiradi (VOC — 99.html dan, d99/voc99.py da VOC yo'q), bosh qism l99.json dagidek bo'laklab
import json, sys, os
R = '/home/claude/arab-tili'; S = '/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad'
F = json.load(open(S + '/listen/u99/v/forms.json'))
json.dump({'raqam_uz': 'Toʻqson toʻqqizinchi dars.', 'lugat': [{'i': o['i'], 'ar': ' '.join(x[0] for x in o['f']), 'uz': o['uz']} for o in F]},
          open(S + '/listen/u99/matn.json', 'w'), ensure_ascii=False, indent=1)
src = open(R + '/src/build/lugat_yolak.py', encoding='utf-8').read()
src = src.replace("g = {}; exec(open(S + '/d%s/voc%s.py' % (N2, N2), encoding='utf-8').read(), g)",
    "s_=open('%s/99.html',encoding='utf-8').read(); g={'VOC':json.JSONDecoder().raw_decode(s_, s_.find('var VOC=')+8)[0]}" % R)
assert 'raw_decode' in src
sys.argv = ['lugat_yolak.py', '99']; exec(compile(src, 'lugat_yolak.py', 'exec'))
v = json.load(open(S + '/listen/v99.json')); l = json.load(open(S + '/listen/l99.json'))
H = [m for m in l['m'] if m[1] == 'h']; assert v['m'][0][1] == 'h' and abs(v['m'][0][3] - H[-1][3]) < 0.05
v['m'] = H + v['m'][1:]; json.dump(v, open(S + '/listen/v99.json', 'w'), ensure_ascii=False)
print('bosh qism bo\'laklab:', len(H))
