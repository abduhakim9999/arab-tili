#!/usr/bin/env python3
"""«Эшитиш» → Таркиб sahifaga mosmi (23.12.2026; foydalanuvchi: «Tuzat hammasini»): tinglash.html LIST[NN].t dagi arabcha matn, o'zbekcha izoh va
bo'laklar ro'yxati NN.html dagi IRB bilan bir xilmi; ovozga ketadigan matnda kirillcha yo'qmi.
    python3 src/build/tk_mos.py [NN …]      (repo ildizidan; raqamsiz — Таркиб ovozi bor hamma darslar)
Farq: arabchada — `tk_almash.py NN kalit …`; faqat o'zbekchada — `SU=1 python3 src/build/tkbuild.py NN`; ovozda yo'q (mavzu) — `tk_almash.py NN +kalit`."""
import sys, json, io, re, contextlib
SRC = open('src/build/tkbuild.py', encoding='utf-8').read().split('# SU=1:')[0]
s = open('tinglash.html', encoding='utf-8').read(); LS = json.JSONDecoder().raw_decode(s[s.index('var LIST=') + 9:])[0]
want = [int(a) for a in sys.argv[1:]]; xato = 0
for o in LS:
    if want and o['n'] not in want: continue
    if not o.get('t'): print(o['n'], "Таркиб ovozi yo'q"); continue
    G = {}; sv = sys.argv; sys.argv = ['tkbuild.py', str(o['n'])]
    with contextlib.redirect_stdout(io.StringIO()): exec(compile(SRC, 'tkbuild', 'exec'), G)
    sys.argv = sv; LL = o['t']['l']; C = G['chunks']; ks = [c['key'] for c in C]
    f = {"arabcha": [k['key'] for k in C if k['key'] in LL and LL[k['key']][0] != k['sa']],
         "o'zbekcha": [k['key'] for k in C if k['key'] in LL and LL[k['key']][1] != k['su']],
         "ovozda yo'q": [k for k in ks if k not in LL], "ortiqcha": [k for k in LL if k not in ks],
         "kirillcha": [k['key'] for k in C if any(re.search('[\u0400-\u04FF]', t) for t, g in k['clips'])]}
    for n, v in f.items():
        if v: xato += len(v); print('%s-dars — %s farq (%d): %s' % (o['n'], n, len(v), ' '.join(v[:12])))
print('Таркиб ovozi — sahifaga mos' if not xato else 'XATO %d' % xato); sys.exit(1 if xato else 0)
