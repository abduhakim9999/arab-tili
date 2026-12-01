# -*- coding: utf-8 -*-
# 15-dars Луғат yo'lagi (kitob lug'ati 305–327; forms1314.py dan, 01.12.2026): har yozuv shakllari + IPA; oldingi darslarda
# aynan shu shakl bo'lsa — o'sha klip qayta ishlatiladi (REUSE). Natija: forms15.json {"13": [[[ar, ipa|matn], ...] | [], ...], ...}
import json, re, sys, os
H = os.path.dirname(os.path.abspath(__file__)); R = '/home/claude/arab-tili'
sys.path.insert(0, H)
from ipa import ipa
HR = 'ًٌٍَُِ'
def ip(w):
    w = re.sub('[؟?!.]', '', w).strip()
    if not (w[-1] in HR or (w[-1] == 'ّ' and w[-2] in HR)): return w
    return '/' + ' '.join(ipa(x)[1:-1] for x in w.split()) + '/'
def forms(ar):
    ar = re.sub(r'\s*\([^)]*\)', '', ar).strip()
    if '..' in ar or '…' in ar: return None
    return [p.strip() for p in re.split(r'\s+(?:ج|مؤ\.)\s+|\s+–\s+|،\s*', ar) if p.strip()]
FIX = {'طَهَ': '/tˤaːhaː/'}   # yozuvda طَهَ, o'qilishi طَاهَا
# 29.11.2026: o'zbekcha nom (Qashqadaryo) — bo'g'insiz IPA'da ي («j») «dʒ» o'qilgan; bo'g'in nuqtasi + urg'u bilan to'g'ri (texnik/05)
FIX.update({'قَشْقَدَرْيَوِيٌّ': '/qaʃ.qa.dar.ja.ˈwij.jun/', 'قَشْقَدَرْيَوِيُّونَ': '/qaʃ.qa.dar.ja.wij.ˈjuː.na/',
            'قَشْقَدَرْيَوِيَّةٌ': '/qaʃ.qa.dar.ja.ˈwij.ja.tun/', 'قَشْقَدَرْيَوِيَّاتٌ': '/qaʃ.qa.dar.ja.wij.ˈjaː.tun/'})
# 15: tanvin alif ustida (اً) — ipa.py olmaydi, qo'lda
FIX.update({'مُبَكِّراً': '/mubakkiran/', 'خَمْسَ عَشْرَةَ': '/xam.sa ʕaʃ.ra.ta/', 'مُتَأَخِّراً': '/mutaʔaxxiran/', 'أَيْضاً': '/ʔajdˤan/'})
# 15: Surxondaryo — o'zbekcha joy nomi va nisbasi: boshidanoq bo'g'in nuqtasi + urg'u bilan IPA (texnik/05, qoida 1)
FIX.update({'سُرْخَنْدَرْيَا': '/sur.xan.ˈdar.jaː/', 'سُرْخَنْدَرْيَوِيٌّ': '/sur.xan.dar.ja.ˈwij.jun/', 'سُرْخَنْدَرْيَوِيُّونَ': '/sur.xan.dar.ja.wij.ˈjuː.na/',
            'سُرْخَنْدَرْيَوِيَّةٌ': '/sur.xan.dar.ja.ˈwij.ja.tun/', 'سُرْخَنْدَرْيَوِيَّاتٌ': '/sur.xan.dar.ja.wij.ˈjaː.tun/'})
# oldingi darslardagi shakllar -> klip
IDX = {}
F12 = json.load(open(H + '/forms1112.json', encoding='utf-8'))
for n in ('11', '12'):
    for i, fs in enumerate(F12[n]):
        for k, (w, _) in enumerate(fs or []): IDX.setdefault(w, H + '/u%s/v/f/a%02d_%d.mp3' % (n, i, k))
for i, fs in enumerate(json.load(open(H + '/u10_forms.json', encoding='utf-8'))):
    for k, (w, _) in enumerate(fs or []): IDX.setdefault(w, H + '/u10/v/f/f%02d_%d.mp3' % (i, k))
F14 = json.load(open(H + '/forms1314.json', encoding='utf-8'))
for n in ('13', '14'):
    for i, fs in enumerate(F14[n]):
        for k, (w, _) in enumerate(fs or []): IDX.setdefault(w, H + '/u%s/v/f/a%02d_%d.mp3' % (n, i, k))
for o in json.load(open(H + '/u99/v/forms.json', encoding='utf-8')):
    for k, (w, _) in enumerate(o['f']): IDX.setdefault(w, H + '/u99/v/f/a%02d_%d.mp3' % (o['i'], k))
OUT, REUSE = {}, {}
for N in ('15',):
    s = open(R + '/%s.html' % N, encoding='utf-8').read()
    VOC = json.JSONDecoder().raw_decode(s, s.find('var VOC=') + 8)[0]
    keep = {x['i'] for x in json.load(open(H + '/u%s/matn.json' % N, encoding='utf-8'))['lugat']}
    L = []
    for i, v in enumerate(VOC):
        f = forms(v[1]) if i in keep else None
        L.append([[w, FIX.get(w) or ip(w)] for w in f] if f else [])
        for k, w in enumerate(f or []):
            w0 = re.sub('[؟?!.]', '', w).strip()
            if w0 in IDX and os.path.exists(IDX[w0]): REUSE['%s/%02d_%d' % (N, i, k)] = IDX[w0]
    OUT[N] = L
json.dump(OUT, open(H + '/forms15.json', 'w'), ensure_ascii=False, indent=0)
json.dump(REUSE, open(H + '/reuse15.json', 'w'), ensure_ascii=False, indent=0)
if __name__ == '__main__':
    n = 0
    for N, L in OUT.items():
        for i, fs in enumerate(L):
            if fs: print(N, i, ' ; '.join('%s %s%s' % (w, p, ' [R]' if '%s/%02d_%d' % (N, i, k) in REUSE else '') for k, (w, p) in enumerate(fs)))
            n += sum(1 for k in range(len(fs)) if '%s/%02d_%d' % (N, i, k) not in REUSE)
    print('yangi generatsiya:', n, ' qayta ishlatiladi:', len(REUSE))
