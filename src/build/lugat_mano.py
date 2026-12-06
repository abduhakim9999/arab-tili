# -*- coding: utf-8 -*-
"""Lug'at: matndagi ma'no va yashil belgi tuzatishlari (06.12.2026; foydalanuvchi: 96-dars طَلَبٌ skrinshoti bilan
«bunga o'xshash xatolar yana bo'lsa tekshirib chiqing» → «Hammasini tekshirib tuzatib chiq. Matndagi ma'no birinchi navbatda
qilinishi kerak, lekin matnda umuman ko'chma ma'nodagi boshqa narsa aytilgan bo'lsa, tabiiyki bu so'zning ma'nosi emas u.
Mana bundaylarga o'zini ma'nosi qo'yiladi. Shuni bir algoritmlashtirganda reja tuz»). Algoritm — docs/qoidalar/lugat.md 3b.

1) MANO — ma'no (uz), boshqa ma'no (y), misollar tartibi: N.html va src/build/outputs/lessonN/index.html dagi VOC ga yoziladi
   (kitob darslarida VOC — manba, kitob_hamma.py uni o'qiydi; 96 — src/build/scratchpad/a96/voc96.py da ham).
2) BELGI — yashil belgi: src/build/lugat-belgi.json ga yoziladi (shu dars, shu yozuv, shu misol qatori almashadi yoki qo'shiladi),
   keyin src/build/lugat_belgi.py qo'llaydi. Tarjima matni o'zgarmaydi — faqat belgilar.
3) MZ — fe'lning testdagi (o'tgan zamon) ma'nosi: src/build/lugat-moziy.json.

Qayta ishlatilsa hech narsa buzilmaydi. Ishlatish (repo ildizidan):
    python3 src/build/lugat_mano.py && python3 src/build/lugat_belgi.py && python3 src/build/ajrat.py
"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
B = os.path.join(ROOT, 'src', 'build')

# (dars, kn): dict(uz=[...], y='...', tartib=[misollar indekslari])
MANO = {
    (96, '6'): dict(uz=['ўрганиш (илм ўрганиш)'], y='излаш, талаб қилиш; сўраш, илтимос'),   # طَلَبٌ — foydalanuvchi matni
    (71, '1540'): dict(uz=['1.(...га) қарамасдан 2.истамаслик']),                           # رَغْمٌ (رَغْمَ ذَلِكَ)
    (72, '1573'): dict(uz=['1.нормал, одатдаги 2.оддий']),                                  # عَادِيٌّ
    (72, '1574'): dict(uz=['1.яхши қилмоқ (бажармоқ) 2.яхшилик қилмоқ']),                   # أَحْسَنَ (أَحْسَنْتَ)
    (72, '1558'): dict(uz=['1.ўйламоқ 2.амин бўлмоқ, қаттиқ ишонмоқ']),                    # اِعْتَقَدَ
    (73, '1597'): dict(uz=['1.тўлиқ, тўлган, тўла(мз) 2.комил, мукаммал']),                 # كَامِلٌ (كَامِلُ الدَّسَمِ)
    (73, '1600'): dict(uz=['1.қора 2.буғдой ранг 3.жигарранг 4.тўқ рангли']),              # أَسْمَرُ (الْخُبْزُ الْأَسْمَرُ)
    (73, '1616'): dict(uz=['1.бел 2.орқа умуртқа']),                                        # صُلْبٌ
    (6, '104'): dict(uz=['1.толиб, талаба (студент) йигит; 2.ўқувчи(мз)'],                  # طَالِبٌ
                     ru=['1. студент, талиб (учащийся юноша); 2. ученик (м.)']),
    (6, '105'): dict(uz=['1.толиба, талаба (студент) қиз; 2.ўқувчи(мн)'],                   # طَالِبَةٌ
                     ru=['1. студентка, талиба (учащаяся девушка); 2. ученица (ж.)']),
    (70, '1508'): dict(y='(мажҳул: تُوجَدُ) бор бўлмоқ, топилмоқ'),                          # وَجَدَ — matnda majhul (شَفَى kabi)
    (3, '49'): dict(tartib=[1, 0, 2]),   # جِنْسِيَّةٌ «фуқаролик»: «фуқаролигинг» misoli birinchi (karta gapi ham), «Миллатинг» — 53 «2.миллат» da
}
MZ = {   # id: [moziy]
    '289': ['1.яхши қилди (бажарди) 2.яхшилик қилди'],
    '273': ['1.ўйлади 2.амин бўлди, қаттиқ ишонди'],
}

# Yashil belgi: (dars, kn, misol) → arabcha va tarjima belgilari. misol — None: hozir belgili misol; satr — shu bilan boshlanadigan misol.
# Belgi: (bo'lak, tur, n) — tur 'g' yashil / 'j' jar; n — nechanchi uchrashi (0 dan); 'w' qo'shilsa — butun so'z sifatida.
# A=None — arabcha belgisi o'zgarmaydi. U=[] — so'z tarjimada yo'q (4-holat).
BELGI = [
    # --- noto'g'ri so'zda
    (93, '33', None, [('أَمْسَكَ', 'g')], [('ушлади', 'g')]),                       # أَمْسَكَ: «Шунда у зот иккаловини» edi
    (93, '51.73', None, None, [('кўрмайин', 'g')]),                                  # رَأَى: «Мен сени» edi
    (93, '28', None, None, [('идиш', 'g')]),                                         # إِنَاءٌ «идиш»: «(коса)» edi
    (93, '27', None, None, [('коса', 'g')]),                                         # قَصْعَةٌ «катта коса»: «бир идиш» edi
    (73, '1621.7', None, None, [('мўл', 'g')]),                                      # كَثِيرٌ: «яъни гўшти» edi
    (73, '1621.8', None, None, [('гўшти', 'g')]),                                    # لَحْمٌ: «яъни гўшти»
    (91, '2113.42', None, None, []),                                                 # إِنَّ (qavldan keyin) — tarjimada yo'q
    (96, '68', None, None, []),                                                      # هُوَ (ajratish zamiri) — tarjimada yo'q; «Бу» — هَذَا
    (97, '81', None, None, []),                                                      # قَدْ — tarjimada yo'q; «эса» — وَ
    (3, '49', 'وَمَا جِنْسِيَّتُكَ أَنْتَ؟', [('جِنْسِيَّتُكَ', 'g')], [('фуқаролиг', 'g')]),
    (3, '49', 'مَا جِنْسِيَّتُكَ؟', [], []),                                         # «Миллатинг» — 53-yozuvniki
    # --- belgi ortiqcha keng (qo'shni so'zlar: ва, эса, у, Шунда…)
    (3, '57.9', None, None, [('нима', 'g')]),
    (14, '304.3', None, None, [('нима иш', 'g')]),
    (70, '1514.29', None, None, [('акасига', 'g')]),
    (70, '1514.30', None, None, [('шифо берсин', 'g')]),
    (70, '1514.42', None, None, [('сенга', 'g')]),
    (70, '1514.18', None, None, [('ичмадим', 'g')]),
    (70, '1514.25', None, None, [('у', 'g', 0, 'w')]),
    (71, '1544', None, [('النَّشَوِيَّاتِ', 'g')], [('крахмалли нарсаларни', 'g')]),
    (71, '1538', None, [('الْمُرَبَّى', 'g')], [('мураббо', 'g')]),
    (71, '1549.3', None, None, [('Марям', 'g')]),
    (71, '1549.43', None, None, [('ер', 'g', 0, 'w')]),
    (71, '1549.51', None, None, [('мевалар', 'g')]),
    (71, '1549.60', None, None, [('у', 'g', 0, 'w')]),
    (72, '1574.10', None, None, [('дорисини', 'g')]),
    (72, '1574.16', None, None, [('қўйдим', 'g')]),
    (72, '1574.20', None, None, [('крахмалли нарсалардан', 'g')]),
    (72, '1574.27', None, None, [('мен', 'g', 0, 'w')]),
    (72, '1574.33', None, None, [('учранг', 'g')]),
    (72, '1574.34', None, None, [('менга', 'g')]),
    (72, '1574.35', None, None, [('дан кейин', 'g')]),
    (72, '1574.36', None, None, [('1 ой', 'g')]),
    (72, '1574.42', None, None, [('6', 'g')]),
    (72, '1574.44', None, None, [('мукофотласин', 'g')]),
    (72, '1574.45', None, None, [('яхшилик билан', 'g')]),
    (73, '1580', None, [('الْحَاضِرِ', 'g')], [('ҳозирги пайт', 'g')]),
    (73, '1597', None, None, [('олинмаган', 'g')]),
    (73, '1599', None, None, [('ёғи', 'g')]),
    (73, '1621.52', None, None, [('сутдан', 'g')]),
    (73, '1619', None, [('ثُلُثٌ', 'g')], [('1/3 ини', 'g')]),
    (73, '1620', None, [('نَفَسِهِ', 'g')], [('нафаси', 'g')]),
    (73, '1621.12', None, None, [('озғин', 'g')]),
    (73, '1621.15', None, None, [('топган', 'g')]),
    (73, '1621.16', None, None, [('таом', 'g')]),
    (73, '1621.29', None, None, [('Улар', 'g')]),
    (73, '1621.34', None, None, [('босими', 'g')]),
    (73, '1621.35', None, None, [('қон', 'g', 0, 'w')]),
    (73, '1621.41', None, None, [('бошлаб', 'g')]),
    (73, '1621.42', None, None, [('риоя қила', 'g')]),
    (73, '1621.49', None, None, [('крахмалли нарсалардан', 'g')]),
    (73, '1621.60', None, None, [('тухумдан', 'g')]),
    (73, '1621.64', None, None, [('меваларни', 'g')]),
    (73, '1621.79', None, None, [('агар', 'g')]),
    (74, '23.8', None, None, [('саломат', 'g')]),
    (74, '23.22', None, None, [('бу ерда', 'g')]),
    (74, '23.44', None, None, [('ишдан', 'g')]),
    (91, '2094', None, None, [('бир қисми', 'g')]),
    (91, '2095', None, [('عِنْدَ', 'g')], [('наздида', 'g')]),
    (91, '2113.13', None, None, [('ча', 'g')]),
    (91, '2113.14', None, None, [('фикр', 'g')]),
    (91, '2113.15', None, None, [('Сенинг', 'g')]),
    (91, '2113.40', None, None, [('билан', 'g')]),
    (91, '2113.52', None, None, [('у', 'g', 0, 'w')]),
    (91, '2113.53', None, None, [('уларнинг', 'g')]),
    (91, '2113.55', None, None, [('олиши', 'g')]),
    (91, '2113.61', None, None, [('Чунки', 'g'), ('у ерда', 'g')]),
    (91, '2113.62', None, None, [('уни (уйни)', 'g')]),
    (91, '2113.74', None, None, [('каби', 'g')]),
    (91, '2113.75', None, None, [('тиббиёт', 'g')]),
    (93, '29', None, [('نَتَطَهَّرُ', 'g')], [('покланамиз', 'g')]),
    (93, '25', None, [('يَتَصَدَّقَ', 'g')], [('садақа қилиши', 'g')]),
    (93, '23', None, [('يَحْتَطِبَ', 'g')], [('ўтин олиб келиши', 'g')]),
    (93, '30', None, [('حِلْسٌ', 'g')], [('бир тўшак', 'g')]),
    (93, '34', None, None, [('саҳобаларига', 'g')]),
    (93, '39', None, [('دَفَعَ', 'g'), ('إِلَى', 'j')], [('га', 'j'), ('берди', 'g')]),   # jar harfi ham belgilandi (lugat.md 4)
    (93, '50', None, [('أَعْطَوْ', 'g')], [('беришлари', 'g')]),
    (93, '51.9', None, None, [('пайтда', 'g')]),
    (93, '51.30', None, None, [('билан бирга', 'g')]),
    (93, '51.53', None, None, [('бир нарса', 'g')]),
    (93, '51.59', None, None, [('устида', 'g')]),
    (93, '51.62', None, None, [('менга', 'g')]),
    (93, '51.82', None, None, [('учун', 'g')]),
    (95, '57', None, None, [('Аллоҳ', 'g')]),
    (98, '80', None, None, [('да', 'j'), ('муваффақият ато этсин', 'g')]),
]

CYR = 'а-яёўқғҳъА-ЯЁЎҚҒҲЪ'


def plain(t):
    return re.sub(r'\{\^?|\}', '', t)


def belgila(t, marks):
    """t — belgisiz matn; marks — [(bo'lak, tur[, n[, 'w']])] → {…} / {^…} bilan."""
    spans = []
    for m in marks:
        sub, tur = m[0], m[1]
        n = m[2] if len(m) > 2 else 0
        w = len(m) > 3 and m[3] == 'w'
        pat = (r'(?<![%s])%s(?![%s])' % (CYR, re.escape(sub), CYR)) if w else re.escape(sub)
        hits = [x.start() for x in re.finditer(pat, t)]
        if len(hits) <= n:
            raise SystemExit('TOPILMADI: %r ichida %r' % (t[:80], sub))
        s = hits[n]
        spans.append((s, s + len(sub), tur))
    spans.sort()
    for a, b in zip(spans, spans[1:]):
        if a[1] > b[0]:
            raise SystemExit('KESISHADI: %r' % (t[:80],))
    out, p = [], 0
    for s, e, tur in spans:
        out.append(t[p:s]); out.append('{' + ('^' if tur == 'j' else '') + t[s:e] + '}'); p = e
    out.append(t[p:])
    return ''.join(out)


def voc_fayllar(n):
    for p in ('%d.html' % n, 'src/build/outputs/lesson%d/index.html' % n, 'src/build/outputs/lesson%02d/index.html' % n):
        fp = os.path.join(ROOT, p)
        if os.path.exists(fp):
            yield fp


def voc_oqi(fp):
    s = open(fp, encoding='utf-8').read()
    m = re.search(r'var VOC=(\[.*?\]);\n', s, re.S)
    return s, m, json.loads(m.group(1))


def voc_yoz(fp, s, m, V):
    open(fp, 'w', encoding='utf-8').write(s[:m.start()] + 'var VOC=' + json.dumps(V, ensure_ascii=False) + ';\n' + s[m.end():])


def mano():
    ozg = 0
    for (n, kn), o in MANO.items():
        for fp in voc_fayllar(n):
            s, m, V = voc_oqi(fp)
            q = [v for v in V if str(v[0]) == kn]
            if len(q) != 1:
                print('  TOPILMADI %s %s' % (fp, kn)); continue
            v = q[0]
            old = json.dumps(v, ensure_ascii=False)
            if 'uz' in o:
                v[2] = list(o['uz'])
            if 'y' in o:
                if len(v) < 5 or not isinstance(v[4], dict):
                    v.append({})
                v[4]['y'] = o['y']
            if 'tartib' in o and len(v[3]) == len(o['tartib']):
                if sorted(o['tartib']) == list(range(len(v[3]))) and o['tartib'] != list(range(len(v[3]))):
                    # bir marta: «фуқаролигинг» misoli hali birinchi bo'lmasa
                    if not plain(v[3][0][0]).startswith('وَمَا'):
                        v[3] = [v[3][i] for i in o['tartib']]
            if json.dumps(v, ensure_ascii=False) != old:
                voc_yoz(fp, s, m, V); ozg += 1
    # ruscha (1-kitob): src/ru/dNN.json «voc»
    for (n, kn), o in MANO.items():
        if 'ru' not in o:
            continue
        rp = os.path.join(ROOT, 'src', 'ru', 'd%02d.json' % n)
        t = open(rp, encoding='utf-8').read()                  # fayl ixcham formatda — faqat shu qatordagi «m» almashadi
        t2 = re.sub(r'(\n\s*"%s": \{"m": )\[[^\]]*\]' % kn, lambda mm: mm.group(1) + json.dumps(o['ru'], ensure_ascii=False), t, count=1)
        if t2 != t:
            open(rp, 'w', encoding='utf-8').write(t2); ozg += 1
    # fe'l moziysi
    mp = os.path.join(B, 'lugat-moziy.json')
    t = open(mp, encoding='utf-8').read()
    for k, val in MZ.items():
        t2 = re.sub(r'("%s":\s*)\[[^\]]*\]' % k, lambda mm: mm.group(1) + '[\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in val) + '\n]', t, count=1)
        if t2 != t:
            t = t2; ozg += 1
    open(mp, 'w', encoding='utf-8').write(t)
    # 96 manbasi
    vp = os.path.join(B, 'scratchpad', 'a96', 'voc96.py')
    t = open(vp, encoding='utf-8').read()
    t2 = t.replace('("طَلَبٌ", ["талаб қилиш, излаш"], [(1, 1, \'طَلَبِ\')], dict(y="сўраш, илтимос",',
                   '("طَلَبٌ", ["ўрганиш (илм ўрганиш)"], [(1, 1, \'طَلَبِ\')], dict(y="излаш, талаб қилиш; сўраш, илтимос",')
    if t2 != t:
        open(vp, 'w', encoding='utf-8').write(t2); ozg += 1
    print("Ma'no: %d o'zgarish" % ozg)


def belgi():
    bp = os.path.join(B, 'lugat-belgi.json')
    BL = json.load(open(bp, encoding='utf-8'))
    VOC = {}
    ozg = 0
    for n, kn, mis, A, U in BELGI:
        if n not in VOC:
            VOC[n] = voc_oqi(os.path.join(ROOT, '%d.html' % n))[2]
        v = [v for v in VOC[n] if str(v[0]) == kn]
        assert len(v) == 1, (n, kn)
        v = v[0]
        if mis is None:
            ex = [e for e in v[3] if isinstance(e[0], str) and '{' in e[0]]
        else:
            ex = [e for e in v[3] if isinstance(e[0], str) and plain(e[0]) == mis]
        assert ex, ('misol yo\'q', n, kn, mis)
        e = ex[0]
        p, pu = plain(e[0]), plain(e[1])
        a = e[0] if A is None else belgila(p, A)
        u = belgila(pu, U)
        rows = BL.setdefault(str(n), [])
        r = next((r for r in rows if r['kn'] == kn and r['p'] == p), None)
        if r is None:
            rows.append({'kn': kn, 'p': p, 'a': a, 'u': u}); ozg += 1
        elif (r['a'], r['u']) != (a, u):
            r['a'], r['u'] = a, u; ozg += 1
    open(bp, 'w', encoding='utf-8').write(json.dumps(BL, ensure_ascii=False, indent=1))
    print('Belgi: %d qator (lugat-belgi.json)' % ozg)


if __name__ == '__main__':
    mano()
    belgi()
