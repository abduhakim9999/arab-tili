# -*- coding: utf-8 -*-
# 15-dars lug'ati — kitob lug'ati (lq/k15.py BOOK); matndagi hamma so'z — kitob_hamma.py 15 (YANGI).
import os as _os
_k = {}; exec(open(_os.path.join((_os.path.dirname(_os.path.abspath(__file__)) if '__file__' in globals() else '/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/d15'), '..', 'lq', 'k15.py'), encoding='utf-8').read(), _k)
VOC = [b[:4] for b in _k['BOOK']]
OVOZ = {0: 'Oʻn besh.', 1: 'Oʻn beshinchi.', 2: 'Odil, erkak ismi.', 3: 'Faysal, erkak ismi.', 4: 'Barvaqt, erta.', 6: 'Tong, ertalabki vaqt.', 13: 'Juma kuni.', 18: 'Ham.', 19: 'Tun, kecha.', 20: 'Hayot, yashash tarzi.', 21: 'Kundalik.', 22: 'Surxondaryo viloyati.', 23: 'Surxondaryolik, surxondaryocha.', 24: 'Surxondaryolik, surxondaryocha.'}   # Eshitish «Луғат» o'zbekchasi (VOC tartibi)
OQIMAYDI = [12]   # أَوْ — harf, tinglashda o'qilmaydi (lugat2.py qoidasi)
