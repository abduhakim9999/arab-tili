# -*- coding: utf-8 -*-
"""14–15-dars lug'ati — ustozning yangilangan hujjati («Н1-4.2.14л.т-т-м_2», «Н1-4.3.15л.т-т-м_1», 08.12.2026; foydalanuvchi «Qilaver»).
14: يَوْمٌ ج أَيَّامٌ — kitob so'zi 292 «1. кун» (avval matndan qo'shilgan 304.2); kitob raqamlari 288–305 (eski 292–304 → 293–305).
15: kitob raqamlari 306–330; yangi kitob so'zlari 326 حَيَاةٌ ج حَيَوَاتٌ, 327 يَوْمِيٌّ مؤ. يَوْمِيَّةٌ (misoli اَلْحَيَاةُ الْيَوْمِيَّةُ).
So'z id lari (idlar.json: «dars|so'z|n») raqamga bog'liq emas — o'quvchi natijasi o'zgarmaydi.
Bir marta ishlatiladi (repo ildizidan): python3 src/build/scratchpad/lq/raqam1415.py → ajrat.py → src/ru/build.py."""
import json, os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..'))


def p(*a):
    return os.path.join(ROOT, *a)


def map14(k):
    if '.' in k:
        b, i = k.split('.')
        i = int(i)
        if i == 2:
            return '292'
        return '305.%d' % (i if i < 2 else i - 1)
    n = int(k)
    return str(n + 1) if n >= 292 else k


def map15(k):
    if '.' in k:
        return '330.' + k.split('.')[1]
    n = int(k)
    if n <= 324:
        return str(n + 1)
    return str(n + 3)


YANGI15 = [
    ["326", "حَيَاةٌ ج حَيَوَاتٌ", ["1. ҳаёт, яшаш тарзи"], [], {"ay": 471}],
    ["327", "يَوْمِيٌّ مؤ. يَوْمِيَّةٌ", ["кунлик, кундалик, кунга оид"],
     [["اَلْحَيَاةُ {الْيَوْمِيَّةُ}", "{кундалик} (ҳар кунги) ҳаёт"]]],
]
RU15 = {"326": {"m": ["1. жизнь, образ жизни"]},
        "327": {"m": ["дневной, ежедневный, повседневный"], "x": [["повседневная жизнь"]]}}


def kalit(v):
    k = v[0]
    a, _, b = k.partition('.')
    return (int(a), int(b) if b else 0)


def voc(n, f):
    s = open(f, encoding='utf-8').read()
    m = re.search(r'var VOC=(\[.*?\]);\n', s, re.S)
    V = json.loads(m.group(1))
    if n == 14:
        assert V[4][0] == '292' and V[4][1] == 'هَذَا', V[4]
        for v in V:
            v[0] = map14(v[0])
            if v[0] == '292':
                assert v[1] == 'يَوْمٌ ج أَيَّامٌ', v
                v[2] = ['1. кун']
    else:
        assert V[-1][0] == '327.15' and V[2][0] == '307', V[2]
        for v in V:
            v[0] = map15(v[0])
        V += json.loads(json.dumps(YANGI15))
    V.sort(key=kalit)
    s = s[:m.start(1)] + json.dumps(V, ensure_ascii=False) + s[m.end(1):]
    open(f, 'w', encoding='utf-8').write(s)
    return V


def ru(n):
    f = p('src/ru', 'd%02d.json' % n)
    t = open(f, encoding='utf-8').read()
    d = json.loads(t)
    mp = map14 if n == 14 else map15
    old = d['voc']
    new = {}
    for k, v in old.items():
        new[mp(k)] = v
    if n == 14:
        new['292']['m'] = ['1. день']
    else:
        new.update(RU15)
    voc = dict(sorted(new.items(), key=lambda kv: kalit([kv[0]])))
    blk = ' "voc": {\n' + ',\n'.join('  %s: %s' % (json.dumps(k, ensure_ascii=False), json.dumps(v, ensure_ascii=False)) for k, v in voc.items()) + '\n }'
    t2, c = re.subn(r' "voc": \{\n.*?\n \}', lambda m: blk, t, count=1, flags=re.S)
    assert c == 1 and json.loads(t2)['voc'] == voc, f
    open(f, 'w', encoding='utf-8').write(t2)


def belgi():
    f = p('src/build/lugat-belgi.json')
    d = json.load(open(f, encoding='utf-8'))
    for n, mp in (('14', map14), ('15', map15)):
        for r in d.get(n, []):
            r['kn'] = mp(r['kn'])
    open(f, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    for n in (14, 15):
        for f in (p('%d.html' % n), p('src/build/outputs/lesson%d/index.html' % n)):
            V = voc(n, f)
        print(n, len(V), [v[0] for v in V])
        ru(n)
    belgi()
