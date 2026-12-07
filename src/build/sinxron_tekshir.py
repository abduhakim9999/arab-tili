#!/usr/bin/env python3
"""«Синхрон» tarjima bo'laklarini tekshirish va darsga qo'yish (07.12.2026).

Manba: src/build/sinxron/N.json — {"gap": [[[so'z indekslari], "o'zbekcha bo'lak", "vazifasi"], ...]}
Qoida: docs/qoidalar/tarjima.md 4; texnika: docs/texnik/26-tarjima-korinish.md.

  python3 src/build/sinxron_tekshir.py 98          # faqat tekshiradi
  python3 src/build/sinxron_tekshir.py 98 --yoz    # tekshiradi va N.html ga window.SX + tarjima3.js qo'yadi

Tekshiruv: bo'laklar gapning hamma so'zini tartib bilan, takrorsiz qamrab oladi; kamida 2 bo'lak;
{ } va [ ] juft; bo'sh matn yo'q.
"""
import json
import re
import sys
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))


def d_sozlar(html):
    m = re.search(r'var D=\[\n(.*?)\n\];', html, re.S)
    rows = re.findall(r'\["([^"]*)",`([^`]*)`\]', m.group(1))
    return [len(ws.split('/')) for _, ws in rows]


def tekshir(n, sx, uz):
    xato = []
    for k, bl in sx.items():
        i = int(k)
        if i >= len(uz):
            xato.append('%s: bunday gap yo\'q' % k)
            continue
        if len(bl) < 2:
            xato.append('%s: bitta bo\'lak — «Синхрон» yozilmaydi' % k)
        hammasi = [j for b in bl for j in b[0]]
        if hammasi != list(range(uz[i])):
            xato.append('%s: so\'zlar tartibi/qamrovi noto\'g\'ri: %s (gapda %d so\'z)' % (k, hammasi, uz[i]))
        for b in bl:
            t = b[1]
            if not t.strip() or not b[2].strip():
                xato.append('%s: bo\'sh matn yoki vazifa' % k)
            if t.count('{') != t.count('}') or t.count('[') != t.count(']'):
                xato.append('%s: qavs jufti yo\'q — %s' % (k, t))
    return xato


def main():
    n = sys.argv[1]
    yoz = '--yoz' in sys.argv
    sx = json.load(open(os.path.join(ROOT, 'src/build/sinxron/%s.json' % n), encoding='utf-8'))
    hp = os.path.join(ROOT, '%s.html' % n)
    html = open(hp, encoding='utf-8').read()
    xato = tekshir(n, sx, d_sozlar(html))
    for x in xato:
        print('XATO', x)
    if xato:
        sys.exit(1)
    print('%s: %d gap, %d bo\'lak — OK' % (n, len(sx), sum(len(v) for v in sx.values())))
    if not yoz:
        return
    blok = '<script>window.SX=%s</script><script src="tarjima3.js"></script>' % json.dumps(sx, ensure_ascii=False, separators=(',', ':'))
    if 'src="tarjima3.js"' in html:
        html = re.sub(r'<script>window\.SX=.*?</script><script src="tarjima3\.js"></script>', lambda m: blok, html, flags=re.S)
    else:
        qadam = '<script src="tarkib3.js"></script>'
        if qadam not in html:
            sys.exit('XATO: tarkib3.js topilmadi — joyini qo\'lda ko\'ring')
        html = html.replace(qadam, qadam + '\n' + blok, 1)
    open(hp, 'w', encoding='utf-8').write(html)
    print('%s.html ga yozildi' % n)


if __name__ == '__main__':
    main()
