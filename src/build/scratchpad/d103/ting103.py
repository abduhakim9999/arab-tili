# -*- coding: utf-8 -*-
# 103-darsni repo tinglash.html LIST iga qo'shish / yangilash (Таркиб `t` saqlanadi)
import json, re
S = '/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad'; R = '/home/claude/arab-tili/tinglash.html'
def g(t):
    i = re.search(r'LIST\s*=\s*', t).end(); o, e = json.JSONDecoder().raw_decode(t[i:]); return i, i + e, o
x = [y for y in g(open(S + '/out2/tinglash.html', encoding='utf-8').read())[2] if int(y['n']) == 103][0]; x['n'] = 103
r = open(R, encoding='utf-8').read(); i, j, L = g(r)
old = [y for y in L if y['n'] == 103]
if old and 't' in old[0]: x['t'] = old[0]['t']
s = r[i:j]
if old: raise SystemExit('103 bor — qo\'lda yangilang')
D = json.JSONDecoder(); p = 1   # 102 dan keyin qo'shiladi; boshqa darslar bayt-bayt o'zgarmaydi
while True:
    m = re.match(r'[\s,]*', s[p:]); p += m.end(); o, e = D.raw_decode(s[p:]); p += e
    if o['n'] == 102: break
s = s[:p] + ', ' + json.dumps(x, ensure_ascii=False) + s[p:]
json.loads(s); open(R, 'w', encoding='utf-8').write(r[:i] + s + r[j:]); print('103 qo\'shildi')
