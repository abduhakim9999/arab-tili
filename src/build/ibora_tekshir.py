#!/usr/bin/env python3
"""Tayyor iboralar so'zma-so'z ma'nosi hamma darslarda bir xilmi — src/build/iboralar.json bo'yicha.

Tekshiradi: har o'zbekcha dars sahifasidagi (NN.html) so'z ma'nolari (tarkib qatori «so'z|…|ma'no/…»)
va src/build/sinxron/NN.json «sz» (Таркиб ichidagi so'zma-so'z; {…} va (…) qismlarisiz solishtiriladi).
  python3 src/build/ibora_tekshir.py           — tekshiruv (farq bo'lsa chiqish 1)
  python3 src/build/ibora_tekshir.py --tuzat   — NN.html va src/build/outputs/lessonNN/index.html dagi
                                                 farqli ma'nolarni ro'yxatdagiga almashtiradi («sz» — qo'lda)
Qoida — docs/qoidalar/tarjima.md 4 («Ibora ham so'zma-so'z»). 08.12.2026.
"""
import glob, json, os, re, sys

ILDIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HR = re.compile(r'[ً-ْٰـ]')


def nk(w):
    return HR.sub('', w).replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ٱ', 'ا').strip('~!؟?.،,:;«»()- ')


def toza(g):   # sz va solishtirish uchun: {…} belgilari, (…) izohlari olinadi
    g = re.sub(r'[{}<>]', '', g)
    return re.sub(r'\s*\([^)]*\)', '', g).strip()


def qosh(kut):
    """«ҳарф|қолгани» (09.12.2026: و / فَـ alohida pillada) — lug'at/D qatoridagi qo'shma ko'rinishlari"""
    if '|' not in kut:
        return [kut]
    h, _, r = kut.partition('|')
    return [h + ' ' + r, r + ' ' + h]


def mos(kut, bor, vav):
    """kut — ro'yxatdagi ma'no, bor — sahifadagi; vav — arabcha so'z و/ف bilan boshlanadimi"""
    if '|' in kut:
        return bor in qosh(kut)
    v = [bor] + ([bor[3:]] if vav and bor.startswith('ва ') else [])
    for b in v:
        if kut.startswith('*'):
            if b.endswith(' ' + kut[1:]):
                return True
        elif b == kut:
            return True
    return False


def gaplar(matn):
    """[(boshi, oxiri, [[arabcha, ..., ma'no], ...]), ...] — tarkib qatorlari, sahifadagi tartibda"""
    out = []
    for m in re.finditer(r'\["[^"\n]*",`([^`]*)`\]', matn):
        out.append((m.start(1), m.end(1), [t.split('|') for t in m.group(1).split('/')]))
    return out


def topish(soz, IB):
    """gap so'zlari ichida iboralar: [(ibora, boshlanish indeksi)]"""
    ws = [nk(p[0]) if len(p) >= 4 else '' for p in soz]
    top = []
    for ib in IB:
        n = len(ib['re'])
        for i in range(len(ws) - n + 1):
            ok = True
            for k, r in enumerate(ib['re']):
                w = ws[i + k]
                if not (re.fullmatch(r, w) or (k == 0 and w[:1] in 'وف' and re.fullmatch(r, w[1:]))):
                    ok = False; break
            if ok:
                top.append((ib, i))
    return top


def main():
    tuzat = '--tuzat' in sys.argv
    IB = json.load(open(os.path.join(ILDIZ, 'src/build/iboralar.json'), encoding='utf-8'))['iboralar']
    xato, tuz = [], 0
    fs = [f for f in glob.glob(os.path.join(ILDIZ, '*.html')) if re.fullmatch(r'\d+\.html', os.path.basename(f))]
    for f in sorted(fs, key=lambda f: int(os.path.basename(f)[:-5])):
        d = int(os.path.basename(f)[:-5])
        matn = open(f, encoding='utf-8').read()
        G = gaplar(matn)
        szp = os.path.join(ILDIZ, 'src/build/sinxron/%d.json' % d)
        SZ = json.load(open(szp, encoding='utf-8')).get('sz', {}) if os.path.exists(szp) else {}
        alm = {}   # (gap, so'z) -> yangi ma'no
        for gi, (_, _, soz) in enumerate(G):
            for ib, i in topish(soz, IB):
                for k, kut in enumerate(ib['soz']):
                    p = soz[i + k]; vav = nk(p[0])[:1] in 'وف' and not ib['re'][k].startswith('و')
                    if not mos(kut, p[-1].strip(), vav):
                        xato.append('%d-dars %d-gap «%s» → %s: «%s» (kerak: «%s»)' % (d, gi, ib['ar'], p[0], p[-1].strip(), kut))
                        if not kut.startswith('*'):
                            alm[(gi, i + k)] = ('ва ' if vav and p[-1].strip().startswith('ва ') else '') + kut
                    s = SZ.get(str(gi))
                    if s and i + k < len(s) and s[i + k] != '+':
                        kut = ib.get('sz', ib['soz'])[k]   # so'zma-so'z shakli lug'atdagidan farq qilsa — «sz» (31.12.2026)
                        kt, bt = toza(kut), toza(s[i + k])
                        if '|' in bt and '|' not in kt:   # «ҳарф|қолгани»: ibora so'zi harfsiz — qolgani solishtiriladi
                            bt = bt.partition('|')[2] if vav else bt
                        if not (bt.endswith(' ' + kt[1:]) if kt.startswith('*') else (bt == kt or vav and bt == 'ва ' + kt)):
                            xato.append('%d-dars %d-gap «%s» → sz[%d]: «%s» (kerak: «%s»; sinxron/%d.json — qo\'lda)' % (d, gi, ib['ar'], i + k, s[i + k], kut, d))
        if tuzat and alm:
            for yo in (f, os.path.join(ILDIZ, 'src/build/outputs/lesson%02d/index.html' % d)):
                if not os.path.exists(yo):
                    continue
                m2 = open(yo, encoding='utf-8').read(); G2 = gaplar(m2); qism = []; oxir = 0
                for gi, (b, e, soz) in enumerate(G2):
                    for (g, j), yangi in alm.items():
                        if g == gi and j < len(soz) and len(soz[j]) >= 4:
                            soz[j][-1] = yangi; tuz += 1
                    qism += [m2[oxir:b], '/'.join('|'.join(p) for p in soz)]; oxir = e
                open(yo, 'w', encoding='utf-8').write(''.join(qism) + m2[oxir:])
    if tuzat:
        print('tuzatildi: %d joy' % tuz)
        return 0
    if xato:
        print('IBORA XATO (src/build/iboralar.json dagidan farq):')
        [print('  -', x) for x in xato]
        print("Yechim: dars ma'nosini ro'yxatdagiga moslash (python3 src/build/ibora_tekshir.py --tuzat), "
              "yoki ibora boshqacha bo'lishi kerak bo'lsa — foydalanuvchi bilan kelishib iboralar.json ni o'zgartirish.")
        return 1
    print('iboralar joyida: %d ibora' % len(IB))
    return 0


if __name__ == '__main__':
    sys.exit(main())
