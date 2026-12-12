#!/usr/bin/env python3
"""So'z oynasidagi ma'no so'zma-so'z pillasi bilan bir xilmi (12.12.2026; qoida — docs/qoidalar/tarjima.md 4, «ҳарф|қолгани»).
Foydalanuvchi (100-dars 7-gap, وَأَنْ): «Va'larning o'ziga yarasha ma'nosi bor» → oynada ham و / فَـ ning shu gapdagi ma'nosi.
Tekshiruv: `src/build/sinxron/N.json` → `sz` dagi «ҳарф|қолгани» pillasi bo'lgan har so'zda `N.html` `D` 4-maydoni
(oyna ma'nosi) o'sha harf ma'nosi bilan boshlanishi kerak («ва|ёзади» → «ва ёзади (ёзинг)», «эса|+» → «эса …иши мумкин»).
Farq bo'lsa — XATO (chiqish kodi 1); «joyla»da `tekshir_data.py` chaqiradi.
Ishlatish: python3 src/build/oyna_pilla_tekshir.py"""
import json, re, glob, os, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

X = []
def irb(s):
    """Tarkib ma'lumoti (`var IRB=`): «gap-so'z» → harf tavsifi (birinchi «k» qatori)."""
    i = s.find('var IRB=')
    if i < 0: return {}
    try:
        d, _ = json.JSONDecoder().raw_decode(s[i + 8:])
    except ValueError:
        return {}
    return {k: (v.get('k') or [['', '']])[0][1] for k, v in d.items() if isinstance(v, dict)}

for f in sorted(glob.glob(os.path.join(R, 'src/build/sinxron/*.json'))):
    n = os.path.basename(f)[:-5]
    h = os.path.join(R, n + '.html')
    if not os.path.exists(h): continue
    s = open(h, encoding='utf-8').read()
    i = s.index('var D='); j = s.index('\n];', i)
    rows = re.findall(r'`([^`]*)`', s[i:j])
    sz = json.load(open(f, encoding='utf-8')).get('sz', {})
    K = irb(s)
    # hol vavi (tarkibda «вовул ҳол») — pillada «ҳолда» (docs/qoidalar/tarjima.md 4, 12.12.2026)
    for g, m in sz.items():
        for k, p in enumerate(m):
            if '|' in p and K.get('%s-%d' % (g, k), '').startswith('вовул ҳол') and p.split('|', 1)[0].strip() != 'ҳолда':
                X.append('XATO %s-dars %s-%d: tarkibda «вовул ҳол», pillada «%s» — «ҳолда|…» bo\'lsin' % (n, g, k, p))
    for g, m in sz.items():
        if int(g) >= len(rows): continue
        toks = rows[int(g)].split('/')
        for k, p in enumerate(m):
            if '|' not in p or k >= len(toks): continue
            harf = p.split('|', 1)[0].strip()
            if not harf: continue
            q = toks[k].split('|')
            mn = q[3].lstrip('!') if len(q) > 3 else ''
            if not mn.lower().startswith(harf.lower()):
                X.append('XATO %s-dars %s-%d %s: oynada «%s», pillada «%s» — oyna ma\'nosi «%s …» bilan boshlansin'
                         % (n, g, k, q[0].split('~')[0], mn, p, harf))
if X:
    print('\n'.join(X)); sys.exit(1)
print("oyna = pilla: hammasi mos")
