# -*- coding: utf-8 -*-
# 14-dars lug'ati — kitob lug'ati (lq/k14.py BOOK); matndagi hamma so'z — kitob_hamma.py 14 (YANGI).
import os as _os
_k = {}; exec(open(_os.path.join((_os.path.dirname(_os.path.abspath(__file__)) if '__file__' in globals() else '/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad/d14'), '..', 'lq', 'k14.py'), encoding='utf-8').read(), _k)
VOC = [b[:4] for b in _k['BOOK']]
OVOZ = {0: 'Oʻn toʻrt.', 1: 'Oʻn toʻrtinchi.', 2: 'Dam olish, taʼtil.', 3: 'Qanday.', 4: 'Bugun.', 6: 'Toha, sura nomi, erkak ismi.',
        8: 'Kiyim.', 10: 'Latifa, ayol ismi.', 12: 'Tarelka, likopcha.', 13: 'Roppa-rosa, toʻliq.', 14: 'Qashqadaryo viloyati.',
        15: 'Qashqadaryolik, qashqadaryocha.', 16: 'Qashqadaryolik, qashqadaryocha.'}   # Eshitish «Луғат» o'zbekchasi (VOC tartibi)
OQIMAYDI = []   # «..» li yozuv yo'q
