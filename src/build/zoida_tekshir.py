# -*- coding: utf-8 -*-
"""Zoida (ortiqcha) harf tekshiruvi — «зоида» deyilgan har harf qoidasi bor joyda turibdimi.

09.12.2026, foydalanuvchi (1-bob yakuni, بِخَيْرٍ savoli skrinshoti: «bu joyda jar harfi va majrur birga bo'lib xabar bo'lmaydimi?»
→ «yaxshilab izlan va eng to'g'ri yo'l bo'yicha qilamiz va hammasini to'g'irlaymiz bundan keyin bo'lmaydigan qilib»):
dars hujjati (va kitob, 54) أَنَا بِخَيْرٍ dagi بِ ni «зоида» degan edi — tasdiq gapdagi xabarga zoida بِ faqat samoʻiy (Axfash qavli,
jumhur rad etgan; Ibn Hishom «Mug'niy»), بِ tushsa ma'no o'zgaradi. Bunday xato qaytmasin: hujjat «зоида» desa ham, sahifaga
qo'yishdan oldin shart tekshiriladi (grammatika fayli 4.6 «Zoida harf sharti»).

Nima tekshiriladi (hamma dars sahifalari `NN.html`, fiqh `fN.html` — `IRB` bo'lsa):
  1. Tahlil: `IRB` dagi har qism — o'zbekchasida «зоида» yoki arabchasida «زَائِد» bo'lsa — quyidagilardan biriga to'g'ri kelishi kerak:
     - qoida (`src/build/zoida.json` → «qoida»): بِ — لَيْسَ / nafiy مَا xabari (gapda shu so'zdan oldin), بِحَسْبِ (mubtado),
       كَفَى بِـ (fo'il); مِنْ — nafiy / istifhomdan keyin; ذَا — لِمَاذَا / مَاذَا ichida; فَ — فَقَطْ;
     - aniq ruxsat (`zoida.json` → «ruxsat», kalit «dars|qator-so'z», sababi bilan — ixtilofli joy, ⚖️ ko'rsatilgan bo'lishi kerak).
     Aks holda — XATO: avval grammatika faylidagi shartni tekshiring; zoida bo'lmasa — oddiy harf qilib tahlilni to'g'rilang,
     zoida to'g'ri bo'lsa (ixtilof) — ⚖️ bilan va `zoida.json` «ruxsat»ga sababi bilan yozing.
  2. Moslik: o'zbekcha qatorda «зоида» bo'lib arabchasida «زَائِد» yo'q (yoki aksincha) — XATO.
  3. Lug'at: `data/lugat.json` da ma'nosi «зоида жар ҳарфи» bo'lgan yozuv — shu darsning tahlilida o'sha harf zoida bo'lishi kerak.
Ishlatish (repo ildizidan):  python3 src/build/zoida_tekshir.py [NN …]   — chiqish kodi XATO bo'lsa 1.
«joyla»da majburiy: deploy.sh (tkg_tekshir.py dan keyin; exit 12). Qoida — docs/texnik/09-tekshirish.md.
"""
import re, json, sys, os, glob

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
CFG = json.load(open('src/build/zoida.json', encoding='utf-8'))
H = 'ً-ْٰـ'
dec = json.JSONDecoder()


def bare(w):
    return re.sub('[' + H + ']', '', w or '').replace('ٱ', 'ا').replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا')


def var(s, n):
    m = re.search(r'var ' + n + r'\s*=\s*', s)
    return dec.raw_decode(s[m.end():])[0] if m else None


def zoida_uz(t):
    return 'зоида' in (t or '')


def zoida_ar(t):
    return 'زائد' in bare(t)


def oldingi_matn(irb, ln, i):
    """Shu qatorda shu so'zdan oldingi so'zlarning tahlili (o'zbekcha + arabcha) va qismlari."""
    out = []
    for k, e in irb.items():
        a, b = k.split('-', 1)
        if a == ln and b.isdigit() and int(b) < i:
            out += [r[0] + ' ' + (r[1] if len(r) > 1 else '') for r in e.get('k', [])]
            out += [r[0] + ' ' + (r[1] if len(r) > 1 else '') for r in e.get('a', [])]
    return ' '.join(out)


def qoidaga_mos(harf, soz, oldin):
    """CFG «qoida» ro'yxati: harf, so'z (yalang'och) regex, oldingi so'zlar regex — hammasi mos kelsa ruxsat."""
    for q in CFG['qoida']:
        if bare(q['harf']) != bare(harf):
            continue
        if 'soz' in q and not re.search(q['soz'], bare(soz)):
            continue
        if 'oldin' in q and not re.search(q['oldin'], bare(oldin)):
            continue
        return q['nima']
    return None


def tekshir(darslar):
    xato, jami, topildi = [], 0, {}
    fayllar = sorted(glob.glob('[0-9]*.html') + glob.glob('f[0-9]*.html'), key=lambda x: (len(x), x))
    for f in fayllar:
        n = f[:-5]
        if darslar and n not in darslar:
            continue
        s = open(f, encoding='utf-8').read()
        irb = var(s, 'IRB')
        if not isinstance(irb, dict):
            continue
        for k, e in irb.items():
            if '-' not in k:
                continue
            ln, i = k.split('-', 1)
            if not i.isdigit():
                continue
            kq = [r for r in e.get('k', []) if r and r[0]]
            aq = [r for r in e.get('a', []) if r and r[0]]
            soz = ''.join(r[0] for r in kq)
            juft = len(aq) == len(kq)
            harf_q, oqibat = [], False
            for j, r in enumerate(kq):
                uz = r[1] if len(r) > 1 else ''
                ar = aq[j][1] if juft else ''
                if not (zoida_uz(uz) or zoida_ar(ar)):
                    continue
                if len(bare(r[0])) <= 2:                     # harfning o'zi (بِ، لَ، فَ، ذَا، مِنْ)
                    harf_q.append((j, r, zoida_uz(uz), zoida_ar(ar)))
                else:                                         # keyingi so'z: «… зоида жар ҳарфи пайдо қилган ҳаракат …»
                    oqibat = True
            if not harf_q and not oqibat and not juft and zoida_ar(' '.join(x[1] for x in aq if len(x) > 1)):
                xato.append('%s %s: arabchada «زَائِد», o\'zbekchada «зоида» yo\'q' % (f, k))
            if oqibat and not harf_q:
                xato.append('%s %s «%s»: tahlilda zoida harf natijasi bor, lekin zoida harfning o\'zi yo\'q' % (f, k, soz))
            for j, r, zu, za in harf_q:
                jami += 1
                topildi.setdefault(n, set()).add(bare(r[0]))
                if juft and zu != za:
                    xato.append('%s %s %s: o\'zbekcha va arabcha mos emas (%s)' % (f, k, r[0], 'faqat o\'zbekchada «зоида»' if zu else 'faqat arabchada «زَائِد»'))
                    continue
                kalit = '%s|%s' % (n, k)
                if kalit in CFG['ruxsat']:
                    if not e.get('o'):
                        xato.append('%s %s %s: ixtilofli zoida (zoida.json ruxsat) — sahifada «↔️ Бошқа фикр» yo\'q' % (f, k, r[0]))
                    continue
                if qoidaga_mos(r[0], soz, oldingi_matn(irb, ln, int(i))):
                    continue
                xato.append('%s %s «%s» dagi %s — «зоида», lekin qoidasi yo\'q (grammatika fayli 4.6 «Zoida harf sharti»): '
                            'zoida bo\'lmasa — oddiy harf qilib to\'g\'rilang; ixtilofli bo\'lsa — ⚖️ va src/build/zoida.json «ruxsat»' % (f, k, soz, r[0]))
    # 3. lug'at
    try:
        L = json.load(open('data/lugat.json', encoding='utf-8'))['s']
    except Exception:
        L = []
    for r in L:
        n = str(r.get('d'))
        if darslar and n not in darslar:
            continue
        if not any('зоида жар ҳарфи' in m for m in r.get('uz', [])):
            continue
        h = bare(re.sub(r'[.\s]', '', r.get('ar', '')))
        if h not in topildi.get(n, set()):
            xato.append('lug\'at %s-dars %s «%s» — ma\'nosi «зоида жар ҳарфи», lekin dars tahlilida bu harf zoida emas' % (n, r.get('kn'), r.get('ar')))
    return xato, jami


if __name__ == '__main__':
    xato, jami = tekshir(set(sys.argv[1:]))
    for x in xato:
        print('XATO', x)
    print('Zoida: %d joy · XATO %d' % (jami, len(xato)))
    sys.exit(1 if xato else 0)
