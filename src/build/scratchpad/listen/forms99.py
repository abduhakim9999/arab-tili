# -*- coding: utf-8 -*-
# 99-dars Луғат yo'lagi: faqat yangi so'zlar (VOC da ay yo'q; harf «..» yozuvlari o'qilmaydi) — shakllar + IPA, o'zbekcha matn
import json, re, sys, os
H = os.path.dirname(os.path.abspath(__file__)); R = '/home/claude/arab-tili'
sys.path.insert(0, H); sys.path.insert(0, R + '/src/build')
from ipa import ipa
from ovoz import lat
s = open(R + '/99.html', encoding='utf-8').read()
VOC = json.JSONDecoder().raw_decode(s, s.find('var VOC=') + 8)[0]
def forms(ar):
    ar = re.sub(r'\s*\([^)]*\)', '', ar).strip()
    if '..' in ar or '…' in ar: return None
    return [p.strip() for p in re.split(r'\s+(?:ج|مؤ\.)\s+|\s+–\s+|،\s*', ar) if p.strip()]
HR = 'ًٌٍَُِ'
def ip(w):  # oxiri harakatli bo'lsa — IPA (vaqfsiz), sukun bilan tugasa — arabcha yozuvi
    w = w.strip()
    if not (w[-1] in HR or (w[-1] == 'ّ' and w[-2] in HR)): return w
    return '/' + ' '.join(ipa(x)[1:-1] for x in w.split()) + '/'
UZ = {2: 'тўқсон тўққизинчи', 30: 'шундай кишиларки', 47: 'мукофот', 69: 'фарзанд, фуқаро', 73: 'фахрий',
      86: 'томон, ҳудуд', 90: 'Файсал', 92: 'хайрия', 95: 'Саудия', 97: 'Нобель'}  # o'qish uchun o'zbekcha (qo'lda)
TASHLA = {0}  # matnda yo'q (faqat ma'lumot uchun) — o'qilmaydi
OUT = []
for i, v in enumerate(VOC):
    e = v[4]
    if e.get('ay') or i in TASHLA: continue
    f = forms(v[1])
    if not f: continue
    uz = UZ.get(i) or v[2][0]
    uz = re.sub(r'^\(([^)]*)\)\s*', '', uz) if uz.startswith('(') else re.sub(r'\s*\(([^)]*)\)', r', \1', uz)
    uz = re.sub(r'[^\w\s,ʻʼ\'-]', '', lat(uz)).strip(' ,') + '.'
    OUT.append({'i': i, 'yoz': v[1], 'f': [[w, ip(w)] for w in f], 'uz': uz})
json.dump(OUT, open(H + '/u99/v/forms.json', 'w'), ensure_ascii=False, indent=0)
if __name__ == '__main__':
    n = 0
    for o in OUT:
        n += len(o['f']); print(o['i'], o['yoz'], '|', ' ; '.join(x[1] for x in o['f']), '|', o['uz'])
    print(len(OUT), 'yozuv,', n, 'arabcha shakl')
