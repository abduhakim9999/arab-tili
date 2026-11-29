# -*- coding: utf-8 -*-
# 13-dars lug'ati — kitob lug'ati (lq/k13.py BOOK); matndagi hamma so'z — kitob_hamma.py 13 (YANGI).
import os as _os
_k = {}; exec(open(_os.path.join((_os.path.dirname(_os.path.abspath(__file__)) if '__file__' in globals() else '/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/d13'), '..', 'lq', 'k13.py'), encoding='utf-8').read(), _k)
VOC = [b[:4] for b in _k['BOOK']]
OVOZ = {0: 'Oʻn uch.', 1: 'Oʻn uchinchi.', 2: 'Toriq, erkak ismi.', 3: 'Tohir, erkak ismi.', 4: 'Qachon?', 8: 'Bomdod vaqti.',
        9: 'Peshin vaqti.', 10: 'Asr vaqti.', 11: 'Shom vaqti.', 12: 'Xufton vaqti.', 21: 'Soat.', 25: 'Navoiy viloyati.',
        26: 'Navoiylik, navoiycha.', 27: 'Navoiylik, navoiycha.'}   # Eshitish «Луғат» o'zbekchasi (VOC tartibi)
OQIMAYDI = [7, 14, 15, 16, 19, 23]   # «..» li yozuv (عِنْدَ، لَا، بَعْدَ، قَبْلَ، سَ، بِ) — tinglashda o'qilmaydi (lugat2.py qoidasi)
