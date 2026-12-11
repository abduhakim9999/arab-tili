#!/usr/bin/env python3
"""Yordamchi so'zlar ma'nosi hamma darsda bir xilmi (11.12.2026; qoida — docs/qoidalar/tarjima.md 4 «Ma'no tanlash tartibi»).
1) src/build/yordamchi.json dagi so'z ro'yxatdagidan boshqa ma'no olgan bo'lsa — XATO (chiqish kodi 1).
2) Ro'yxatda yo'q yordamchi so'z (истифҳом, ишора, олмош/замир, мавсул) darslarda turlicha ma'no olgan bo'lsa — KO'RIB CHIQ (xato emas).
Ishlatish: python3 src/build/yordamchi_tekshir.py"""
import json, re, glob, os, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
Y = json.load(open(os.path.join(R, 'src/build/yordamchi.json'), encoding='utf-8'))['soz']
TINISH = '؟،.:!?,؛'

def asos(m):
    if '|' in m: m = m.split('|', 1)[1]
    return re.sub(r'\{[^}]*\}', '', m).strip()

def darslar():
    for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
        n = os.path.basename(f)[:-5]
        h = os.path.join(R, n + '.html')
        if not os.path.exists(h): continue
        s = open(h, encoding='utf-8').read()
        i = s.index('var D='); j = s.index('];', i)
        rows = re.findall(r'\["(.*?)",`(.*?)`\]', s[i:j], re.S)
        sz = json.load(open(f, encoding='utf-8')).get('sz', {})
        for g, (sp, w) in enumerate(rows):
            m = sz.get(str(g))
            if not m: continue
            for k, x in enumerate(w.split('/')):
                if k >= len(m): break
                p = x.split('|')
                t = re.search(r'\[\[(.*?)\]\]', p[2]).group(1) if len(p) > 2 and '[[' in p[2] else ''
                shakl = p[0].split('~')[0].strip(TINISH)
                if '|' in m[k] and shakl[:2] in ('وَ', 'فَ'): shakl = shakl[2:]
                yield n, g, k, shakl, t, m[k]

xato, tur = [], {}
for n, g, k, shakl, t, m in darslar():
    a = asos(m)
    for y in Y:
        if shakl in y['shakl'] and re.search(y['tur'], t):
            if a not in y['mano']: xato.append(f"XATO {n}/{g}-{k} {shakl} [{t}]: «{a}» — ro'yxatda {y['mano']}")
            break
    else:
        if re.search('истифҳом|ишора|мунфасил|ажратиш|мавсул', t):
            tur.setdefault((shakl, t), {}).setdefault(a, []).append(f'{n}/{g}-{k}')
for x in xato: print(x)
for (shakl, t), d in sorted(tur.items()):
    if len(d) > 1: print(f"KO'RIB CHIQ {shakl} [{t}]: " + '; '.join(f"«{a}» ({', '.join(r)})" for a, r in d.items()))
print(f"yordamchi so'zlar: xato {len(xato)}")
sys.exit(1 if xato else 0)
