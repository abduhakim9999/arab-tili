#!/usr/bin/env python3
"""«Синхрон» tarjima bo'laklarini tekshirish va darsga qo'yish (07.12.2026).

Manba: src/build/sinxron/N.json — {"sx": {"gap": [[[so'z indekslari], "o'zbekcha bo'lak", "vazifasi"], ...]},
                                     "sz": {"gap": ["1-so'zning shu matndagi ma'nosi", ...]}}
                                     («+» — jar harfi: keyingi so'z bilan bitta karta, ma'nosi o'sha so'zda)
                                     "ym": {"gap-o'rin": "(бор)"} — ixtiyoriy: yashirin so'z tagidagi ma'no
                                     (o'rin — `T3.GH` dagi i, yashirin so'z qaysi so'zdan oldin turadi; '' — bo'sh;
                                     umumiysi `tarjima3.js` `yashMano`da; 09.12.2026)
Qoida: docs/qoidalar/tarjima.md 4; texnika: docs/texnik/26-tarjima-korinish.md.

  python3 src/build/sinxron_tekshir.py 98          # faqat tekshiradi
  python3 src/build/sinxron_tekshir.py 98 --yoz    # tekshiradi va N.html ga window.SX + tarjima3.js qo'yadi

Tekshiruv: bo'laklar gapning hamma so'zini tartib bilan, takrorsiz qamrab oladi; kamida 2 bo'lak;
{ } va [ ] juft; bo'sh matn yo'q; «sz» — har gapda so'zlar soniga teng, bo'sh ma'no yo'q
(mazmuni — faqat matndagi bitta ma'no, lug'at ro'yxati emas: docs/qoidalar/tarjima.md 4);
imlo — «o'zak{qo'shimcha}» qo'shilgach to'g'ri so'z chiqsin (imlo_tekshir.py; 09.12.2026: «шу{дан}» → «шун{дан}»,
docs/qoidalar/tarjima.md 5).
"""
import json
import re
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from imlo_tekshir import komakchi, tekshir_matn  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))


def d_sozlar(html):
    m = re.search(r'var D=\[\n(.*?)\n\];', html, re.S)
    rows = re.findall(r'\["([^"]*)",`([^`]*)`\]', m.group(1))
    return [len(ws.split('/')) for _, ws in rows]


def d_arab(html):
    """har gapning arabcha so'zlari (D 1-maydoni) — «ҳарф|қолгани» tekshiruvi uchun"""
    m = re.search(r'var D=\[\n(.*?)\n\];', html, re.S)
    rows = re.findall(r'\["([^"]*)",`([^`]*)`\]', m.group(1))
    return [[w.split('|')[0] for w in ws.split('/')] for _, ws in rows]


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


def tekshir_sz(sz, uz, ar=None):
    xato = []
    for k, g in sz.items():
        i = int(k)
        if i >= len(uz) or len(g) != uz[i]:
            xato.append('sz %s: %d ma\'no, gapda %s so\'z' % (k, len(g), uz[i] if i < len(uz) else '?'))
        for j, t in enumerate(g):
            if not t.strip():
                xato.append('sz %s: bo\'sh ma\'no' % k)
            # «ҳарф|қолгани» — boshidagi وَ / فَـ alohida pillada (09.12.2026; docs/qoidalar/tarjima.md 4)
            if '|' in t:
                h, _, r = t.partition('|')
                if not h.strip() or not r.strip() or '|' in r:
                    xato.append('sz %s-%d: «ҳарф|қолгани» noto\'g\'ri — «%s»' % (k, j, t))
                elif ar and i < len(ar) and j < len(ar[i]) and ar[i][j].lstrip('{')[:1] not in ('و', 'ف'):
                    xato.append('sz %s-%d: «%s» — so\'z وَ / فَـ bilan boshlanmaydi (%s)' % (k, j, t, ar[i][j]))
            elif ar and i < len(ar) and j < len(ar[i]) and re.match(r'^(ва|Ва) ', t) and ar[i][j].lstrip('{')[:1] in ('و', 'ف'):
                xato.append('sz %s-%d: «%s» — وَ alohida pillada bo\'lsin: «ва|…»' % (k, j, t))
        if g and g[-1].rpartition('|')[2] == '+':
            xato.append('sz %s: «+» (jar harfi) gap oxirida — keyingi so\'z yo\'q' % k)
    return xato


KESIM_SOZ = re.compile(r'(иборат|бор|йўқ|керак|мумкин|эди|экан|ди|дим|динг|дик|дилар|йди|ади|япти|япсан|ман|сан|миз|сиз|моқда|ган|ади)$')
KELISHIK = re.compile(r'(дан|тан|га|ка|қа|да|та|ни|нинг|ига|ида|идан)$')


def tekshir_chiziq(sx):
    """O'qilganda g'alati chiqmasin (18.12.2026; foydalanuvchi, 101/9 «Мукофот иборат — гувоҳномадан»: «chiziqcha bilan yozish
    tushunarsiz emasmi» → «o'qilganda g'alati tarjima chiqib qolmasa bo'ldi. Eng yaxshisini o'ylab top qil»; docs/qoidalar/tarjima.md 4
    bo'laklash 2): arabcha tartibni saqlash uchun qo'yilgan «—» doim bo'lak chegarasida (oxirida yoki boshida) turardi — XATO;
    ega va ot-kesim orasidagi «—» bo'lak ichida bo'ladi («У — идеал ўқувчи.») — ruxsat. «қайсики»dan keyin vergul — XATO."""
    xato = []
    for k, bl in sx.items():
        for b in bl:
            t = re.sub(r'[{}\[\]]', '', b[1]).strip()
            if re.search(r'[—–]$', t) or re.match(r'^[—–]', t):
                xato.append('%s: «%s» — bo\'lak chegarasida «—» (arabcha tartib uchun): bo\'lak o\'zi tarjima qilinsin, kerak bo\'lsa qo\'shni bo\'lak bilan birga, ichida o\'zbekcha tartib' % (k, b[1]))
            for m in re.finditer(r'(?:^|[.,:;!?])\s*([^.,:;!?—–]+?)\s*[—–]\s*([^.,:;!?—–]+)', t):
                old, keyin = m.group(1).split(), m.group(2).split()
                if not old or not keyin:
                    continue
                # bo'lak ichida ham arabcha tartib uchun «—» bo'lmasin («Мукофот иборат — гувоҳномадан»): chiziqchadan oldin kesim
                # (fe'l, «иборат», «бор» …) yoki keyin kelishikli to'ldiruvchi — ag'darilgan gap; ega — ot-kesim («У — идеал ўқувчи») — ruxsat
                if (KESIM_SOZ.search(old[-1]) or len(old) > 3 or KELISHIK.search(keyin[-1])):
                    xato.append('%s: «%s» — «%s — %s»: arabcha tartib uchun chiziqcha; o\'zbekcha tartibda yozilsin' % (k, b[1], ' '.join(old), ' '.join(keyin)))
            if re.search(r'[Ққ]айсики\s*,', t):
                xato.append('%s: «%s» — «қайсики»dan keyin vergul qo\'yilmaydi' % (k, b[1]))
    return xato


def tekshir_imlo(sx, sz, ym=None):
    xato = []
    for k, bl in sx.items():
        for b in bl:
            for notogri, togri, nomi in tekshir_matn(b[1]):
                xato.append('%s: imlo «%s» → «%s» (%s)' % (k, notogri, togri, nomi))
    for k, g in sz.items():
        for t in g:
            for notogri, togri, nomi in tekshir_matn(t):
                xato.append('sz %s: imlo «%s» → «%s» (%s) — yozuv «%s»' % (k, notogri, togri, nomi, t))
        # «кейин» pillasi arabchada oldin turadi: «кейин | + | тугатиши{дан}» — tartiblab tekshiriladi (28.12.2026, tarjima.md 7)
        for i, t in enumerate(g):
            m = re.search(r'(кейин|сўнг|олдин|аввал|илгари)$', re.sub(r'[{}\[\]<>]', '', t))
            if not m: continue
            q = [x for x in g[i + 1:i + 3] if x != '+'][:1]
            for notogri, togri, nomi in komakchi(re.sub(r'[{}\[\]<>]', '', q[0]) + ' ' + m.group(1)) if q else []:
                xato.append('sz %s: «%s %s» → «%s» (%s) — yozuv «%s»' % (k, notogri, m.group(1), togri, nomi, q[0]))
    for k, t in (ym or {}).items():
        for notogri, togri, nomi in tekshir_matn(t or ''):
            xato.append('ym %s: imlo «%s» → «%s» (%s)' % (k, notogri, togri, nomi))
    return xato


def main():
    n = sys.argv[1]
    yoz = '--yoz' in sys.argv
    j = json.load(open(os.path.join(ROOT, 'src/build/sinxron/%s.json' % n), encoding='utf-8'))
    sx, sz, ym, tg = j.get('sx', {}), j.get('sz', {}), j.get('ym', {}), j.get('tg', {})
    hp = os.path.join(ROOT, '%s.html' % n)
    html = open(hp, encoding='utf-8').read()
    uz = d_sozlar(html)
    xato = tekshir(n, sx, uz) + tekshir_sz(sz, uz, d_arab(html)) + tekshir_imlo(sx, sz, ym) + tekshir_chiziq(sx)
    for k, v in ym.items():
        m = re.match(r'^(\d+)-(\d+)$', k)
        if not m or int(m.group(1)) >= len(uz) or int(m.group(2)) > uz[int(m.group(1))]:
            xato.append('ym %s: «gap-o\'rin» noto\'g\'ri' % k)
        if v and not re.match(r'^\(.+\)$', v):
            xato.append('ym %s: ma\'no qavsda bo\'lsin — «(бор)»' % k)
    for k, v in tg.items():   # teskari guruh: [boshi, oxiri, "o'zbekcha tartibi"(, "h")] (09.12.2026; "h" — oldidagi yashirin so'z ham guruhda)
        for g in v:
            if not (isinstance(g, list) and (len(g) == 3 or (len(g) == 4 and g[3] == 'h')) and k.isdigit() and int(k) < len(uz)
                    and 0 <= g[0] < g[1] < uz[int(k)] and isinstance(g[2], str) and g[2].strip()):
                xato.append('tg %s: %r noto\'g\'ri — [boshi, oxiri, "o\'zbekcha"]' % (k, g))
            else:
                for notogri, togri, nomi in tekshir_matn(g[2]):
                    xato.append('tg %s: imlo «%s» → «%s» (%s)' % (k, notogri, togri, nomi))
        band = set()   # guruhlar ustma-ust tushmasin (ichma-ich guruh yo'q)
        for g in v:
            if isinstance(g, list) and len(g) >= 2 and isinstance(g[0], int) and isinstance(g[1], int):
                if band & set(range(g[0], g[1] + 1)):
                    xato.append('tg %s: %r boshqa guruh bilan ustma-ust' % (k, g))
                band |= set(range(g[0], g[1] + 1))
    for x in xato:
        print('XATO', x)
    if xato:
        sys.exit(1)
    print('%s: %d gap, %d bo\'lak; so\'zma-so\'z — %d gap — OK' % (n, len(sx), sum(len(v) for v in sx.values()), len(sz)))
    if not yoz:
        return
    js = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    blok = '<script>window.SX=%s;window.SZ=%s%s</script><script src="tarjima3.js"></script>' % (js(sx), js(sz), ((';window.YM=' + js(ym)) if ym else '') + ((';window.TG=' + js(tg)) if tg else ''))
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
