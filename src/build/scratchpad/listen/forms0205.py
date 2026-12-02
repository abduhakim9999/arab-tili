# -*- coding: utf-8 -*-
# 2–5-darslar Луғат yo'lagi (30.11.2026; 13–14 usuli, forms1314.py dan): kitob yozuvlaridan faqat yangi so'zlar
# (tur soz/fel/atoqli, `ay`/`asl` yo'q; harf, olmosh «..» — o'qilmaydi). Har yozuv shakllari + IPA.
# Yangi: kitobdagi qisqa jam «ج ..ُونَ», «ج ..َاتٌ» to'liq shaklga yoyiladi (مِصْرِيٌّ -> مِصْرِيُّونَ).
# Joy nomi, ism va ulardan nisba — birinchi generatsiyadanoq bo'g'in nuqtasi + urg'u bilan IPA (texnik/05, 29.11.2026).
# Natija: uNN/v/forms.json [{"i": VOC o'rni, "f": [[ar, ipa|matn], ...], "uz": o'zbekcha matn}, ...]
#   python3 forms0205.py            # 2, 3, 4, 5
import json, re, sys, os
H = os.path.dirname(os.path.abspath(__file__)); R = '/home/claude/arab-tili'
sys.path.insert(0, H); sys.path.insert(0, R + '/src/build')
from ipa import ipa
import ovoz
HR = 'ًٌٍَُِ'
def ip(w):
    w = re.sub('[؟?!.]', '', w).strip()
    if not (w[-1] in HR or (w[-1] == 'ّ' and w[-2] in HR)): return w
    return '/' + ' '.join(ipa(x)[1:-1] for x in w.split()) + '/'
def forms(ar):
    ar = re.sub(r'\s*\([^)]*\)', '', ar).strip()
    if '..' not in ar and '…' not in ar:
        return [p.strip() for p in re.split(r'\s+(?:ج|مؤ\.)\s+|\s+–\s+|،\s*', ar) if p.strip()]
    m = re.match(r'(\S+)\s+ج\s+(.+)$', ar)
    if not m or '..' in m.group(1): return None           # harf/olmosh yozuvi — o'qilmaydi
    w, out = m.group(1), [m.group(1)]
    for p in [x.strip() for x in m.group(2).split('،')]:
        if p == '..ُونَ':
            b = w[:-2] + w[-2:].replace('ٌ', ''); out.append(b + 'ُونَ')     # مِصْرِيٌّ -> مِصْرِيُّونَ, مُدَرِّسٌ -> مُدَرِّسُونَ
        elif p == '..َاتٌ':
            assert w.endswith('ةٌ'), w; out.append(w[:-2] + 'اتٌ')      # مِصْرِيَّةٌ -> مِصْرِيَّاتٌ
        else:
            assert '..' not in p, p; out.append(p)
    return out
# bo'g'inli IPA + urg'u (oxirgi bo'g'indan oldingisi og'ir bo'lsa — o'sha, aks holda undan oldingisi)
CONS = ['dʒ', 'sˤ', 'dˤ', 'tˤ', 'ðˤ'] + list('ʔbtθħxdðrzsʃʕɣfqklmnhwj')
def bogin(p):
    s, T = p.strip('/'), []
    while s:
        for t in ['aː', 'uː', 'iː'] + CONS + ['a', 'u', 'i']:
            if s.startswith(t): T.append(t); s = s[len(t):]; break
        else: raise ValueError(p)
    isv = lambda t: t[0] in 'aui'
    syl = []
    for k, t in enumerate(T):
        if not isv(t) and k + 1 < len(T) and isv(T[k + 1]) and syl and any(isv(x) for x in syl[-1]): syl.append([t])
        elif not syl: syl.append([t])
        else: syl[-1].append(t)
    heavy = lambda x: x[-1].endswith('ː') or not isv(x[-1])
    n = len(syl); st = 0 if n == 1 else (n - 2 if n == 2 or heavy(syl[n - 2]) else n - 3)
    return '/' + '.'.join(('ˈ' if k == st and n > 1 else '') + ''.join(x) for k, x in enumerate(syl)) + '/'
assert bogin('/qaʃqadarjawijjun/') == '/qaʃ.qa.dar.ja.ˈwij.jun/'
assert bogin('/qaʃqadarjawijjuːna/') == '/qaʃ.qa.dar.ja.wij.ˈjuː.na/'
assert bogin('/qaʃqadarjawijjatun/') == '/qaʃ.qa.dar.ja.ˈwij.ja.tun/'
assert bogin('/qaʃqadarjawijjaːtun/') == '/qaʃ.qa.dar.ja.wij.ˈjaː.tun/'
# 30.11.2026: طَشْقَنْد — bo'g'inli IPA'da ham Hijozi «Tashkent» (q→k, e) deb o'qidi (ipa_tekshir: 4 XATO); birinchi bo'g'indan
# keyin bo'sh joy qo'yilsa to'g'ri (hamma bo'g'in bo'sh joy bilan bo'lsa — «jun» da j→dʒ). Sinov: 8 nomzod, ≈130 kredit.
FIX = {'طَشْقَنْدُ': '/tˤaʃ ˈqan du/', 'طَشْقَنْدِيٌّ': '/tˤaʃ qan.ˈdij.jun/', 'طَشْقَنْدِيُّونَ': '/tˤaʃ qan.dij.ˈjuː.na/',
       'طَشْقَنْدِيَّةٌ': '/tˤaʃ qan.ˈdij.ja.tun/',
       # 30.11.2026: bo'g'insiz IPA «/» ni «شَرْطَةٌ مَائِلَةٌ» deb ham o'qidi (3 ta) yoki x ni «ks» qildi — bo'g'inli bilan to'g'ri
       'خَمْسَةٌ': '/ˈxam.sa.tun/', 'مُهَنْدِسٌ': '/mu.ˈhan.di.sun/',
       # 02.12.2026 (o'quvchi shikoyati; 5-darsda 8 klip qayta yasaldi): «ة» li so'zda oxirgi ikki bo'g'in nuqtasiz yoziladi
       # («.satun», «matun») — to'liq bo'g'inlab yoki urg'u bilan yozilsa Hijozi «са» ni cho'zib, birlikni jamdek o'qiydi
       # («mudarrisātun»); bo'g'insiz /xaːmisatun/ esa unlini tashlagan («xāmistan»). Tekshiruv — docs/texnik/05-eshitish.md.
       'مُدَرِّسَةٌ': '/mudar.risatun/', 'مُهَنْدِسَةٌ': '/mu.han.di.satun/', 'سَلَامَةٌ': '/sa.laːmatun/',
       'خَامِسَةٌ': '/xaː.ˈmi.sa.tun/', 'أَصْدِقَاءُ': '/ʔasˤ.di.ˈqaː.ʔu/'}
import unicodedata
nfc = lambda w: unicodedata.normalize('NFC', w)
FIXN = {nfc(k): v for k, v in FIX.items()}
# o'zbekcha: 13–14 uslubi («Toriq, erkak ismi.», «Navoiy viloyati.»); voc_uz qisqartmani o'qib yuboradigan joylar
UZ = {3: {3: 'Men.', 4: 'Pokiston davlati.', 10: 'Turkiya davlati.', 14: 'Muhammad, erkak ismi.', 15: 'Sharif, erkak ismi.'},
      4: {2: 'Misr davlati.', 5: 'Suriya davlati.', 10: 'Oʻzbekiston davlati.', 13: 'Toshkent shahri.'},
      5: {11: 'Ahmad, erkak ismi.', 12: 'Badr, erkak ismi.', 15: 'Fargʻona shahri.', 18: 'Buxoro shahri.'}}
# o'qilmaydi: مَعَ — o'zbekchasi faqat qo'shimcha («..да»), ovozda ma'no bo'lmaydi
SKIP = {5: {13}}
S = json.load(open(R + '/data/lugat.json', encoding='utf-8'))['s']
OUT = {}
for N in (2, 3, 4, 5):
    s = open(R + '/%d.html' % N, encoding='utf-8').read()
    VOC = json.JSONDecoder().raw_decode(s, s.find('var VOC=') + 8)[0]
    L = [x for x in S if x['d'] == N]
    assert len(L) == len(VOC) and all(a['yozuv'] == b[1] for a, b in zip(L, VOC)), N
    res = []
    for i, (x, v) in enumerate(zip(L, VOC)):
        if x['tur'] not in ('soz', 'fel', 'atoqli') or 'ay' in x or 'asl' in x or i in SKIP.get(N, ()): continue
        fs = forms(v[1])
        if not fs: continue
        nisba = any(w.endswith(('يٌّ', 'يَّةٌ', 'يُّونَ', 'يَّاتٌ')) for w in fs)
        bog = x['tur'] == 'atoqli' or nisba          # ism, joy nomi va nisba — bo'g'inli IPA (hamma shakli)
        f = []
        for w in fs:
            p = ip(w)
            if bog and p.startswith('/'): p = bogin(p)
            p = FIXN.get(nfc(w), p)
            f.append([w, p])
        res.append({'i': i, 'f': f, 'uz': UZ.get(N, {}).get(i) or ovoz.voc_uz(v)})
    OUT[N] = res
    os.makedirs(H + '/u%02d/v/f' % N, exist_ok=True)
    json.dump(res, open(H + '/u%02d/v/forms.json' % N, 'w'), ensure_ascii=False, indent=0)
if __name__ == '__main__':
    for N, res in OUT.items():
        for o in res: print(N, o['i'], ' ; '.join('%s %s' % tuple(x) for x in o['f']), '|', o['uz'])
        print(N, 'yozuv', len(res), 'arabcha klip', sum(len(o['f']) for o in res))
