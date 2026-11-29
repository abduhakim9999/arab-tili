# -*- coding: utf-8 -*-
"""Lug'at misolidagi yashil belgilar — Claude tahlili natijasi (29.11.2026, foydalanuvchi: «kelajakda xato bo'lib qolmasligi uchun
har bitta so'zni tahlil qilib keyin qo'yadigan bo'lish kerak», «hamma darslarni lug'atini bir xil qilish kerak»; docs/qoidalar/lugat.md 4).

`src/build/lugat-belgi.json` — {dars: [{kn, p, a, u}]}: `kn` — yozuv raqami, `p` — misol arabchasi belgisiz (qaysi misol ekanini topish uchun),
`a` / `u` — belgilangan arabcha va tarjima (`{…}` — so'z va tarjimadagi o'rni, `{^…}` — jar harfi). Tarjima matni o'zgarmaydi — faqat belgilar
(skript tekshiradi: belgisiz matn bir xil bo'lmasa — yozmaydi).
Qayerda: N.html va src/build/outputs/lessonN/index.html (VOC). Qayta ishlatilsa hech narsa o'zgarmaydi.
Tartib: kitob_hamma.py / vocNN.py → lugat_jar.py → lugat_misol.py → lugat_harf.py → lugat_yangi_mano.py → **lugat_belgi.py** → ajrat.py.
Ishlatish (repo ildizidan): python3 src/build/lugat_belgi.py [--quruq]"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
B = json.load(open(os.path.join(ROOT, 'src', 'build', 'lugat-belgi.json'), encoding='utf-8'))


def plain(t):
    return re.sub(r'\{\^?|\}', '', t)


def main():
    quruq = '--quruq' in sys.argv
    ozg = xato = 0
    for n, rows in B.items():
        if n.startswith('_'):
            continue
        n = int(n)
        for p in sorted({'%d.html' % n, 'src/build/outputs/lesson%d/index.html' % n, 'src/build/outputs/lesson%02d/index.html' % n}):
            fp = os.path.join(ROOT, p)
            if not os.path.exists(fp):
                continue
            s = open(fp, encoding='utf-8').read()
            m = re.search(r'var VOC=(\[.*?\]);\n', s, re.S)
            V = json.loads(m.group(1))
            bor = False
            for r in rows:
                q = [v for v in V if v[0] == r['kn']]
                ex = [e for v in q for e in v[3] if isinstance(e[0], str) and plain(e[0]) == r['p']]
                if not ex:
                    print('  TOPILMADI %d %s: %s' % (n, r['kn'], r['p'][:40])); xato += 1; continue
                e = ex[0]
                if plain(r['a']) != plain(e[0]) or plain(r['u']) != plain(e[1]):
                    print('  matn boshqa — tegilmadi: %s %d %s' % (p, n, r['kn'])); continue   # masalan outputs nusxasida eski tarjima
                if e[0] != r['a'] or e[1] != r['u']:
                    e[0], e[1] = r['a'], r['u']; bor = True; ozg += 1
            if bor and not quruq:
                s = s[:m.start()] + 'var VOC=' + json.dumps(V, ensure_ascii=False) + ';\n' + s[m.end():]
                open(fp, 'w', encoding='utf-8').write(s)
    print("O'zgardi: %d, xato: %d%s" % (ozg, xato, ' (quruq)' if quruq else ''))


if __name__ == '__main__':
    main()
