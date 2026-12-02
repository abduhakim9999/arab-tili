# -*- coding: utf-8 -*-
"""Sarf jadvalini Qutrub (libqutrub) bilan avtomat solishtirish.
Ishlatish: python3 src/sarf/qutrub_tekshir.py [bob_id ...]   (masalan: b1 b2; bo'sh — hammasi)
O'rnatish: pip install --break-system-packages libqutrub  (02.12.2026, foydalanuvchi ruxsati)
Qutrub — mustaqil tekshiruvchi: farq chiqsa, qaysi biri to'g'riligi kitobdan (Bodariy, Shazal-arf) aniqlanadi.
Ma'lum farqlar (Qutrub o'z yo'li bilan yozadi) FARQ_OK da — har biri sababi bilan."""
import os, sys, re, unicodedata, warnings, importlib
warnings.filterwarnings('ignore')
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from morph import conj, SIGA
import libqutrub.classverb as cv

BOB = {'b1': ('كسرة', 'ِ'), 'b2': ('ضمة', 'ُ')}   # muzoriy ayn harakati
PRON = ['هو', 'هما', 'هم', 'هي', 'هما مؤ', 'هن', 'أنت', 'أنتما', 'أنتم', 'أنتِ', 'أنتما مؤ', 'أنتن', 'أنا', 'نحن']
TENSE = {'mm': 'الماضي المعلوم', 'mj': 'الماضي المجهول', 'rm': 'المضارع المعلوم', 'rj': 'المضارع المجهول',
         'jahd': 'المضارع المجزوم', 'jahdj': 'المضارع المجهول المجزوم', 'amr': 'الأمر'}
AMR = [6, 7, 8, 9, 10, 11]
FARQ_OK = {}   # (o'zak, tur, shakl_kaliti, siyg'a) -> sabab

def norm(s):
    s = unicodedata.normalize('NFC', s.strip())
    s = re.sub('^(لَمْ|لا|لَا) ', '', s)
    # harakatlar tartibini bir xil qilish (shadda + harakat)
    out, marks = [], []
    for ch in s:
        if 'ً' <= ch <= 'ْ': marks.append(ch)
        else:
            out.append(''.join(sorted(marks))); marks = []; out.append(ch)
    out.append(''.join(sorted(marks)))
    return re.sub('\u0652$', '', ''.join(out))   # Qutrub oxirgi sukunni yozmaydi (تُمْ / تُم)

def tekshir(bob, r, t, moziy, mut=True):
    fut, uv = BOB[bob]
    T = conj(tuple(r), t, uv=uv)
    v = cv.VerbClass(moziy, mut, fut); v.conjugate_all_tenses()
    Q = v.conj_display.tab_conjug
    farq = []
    for k, ten in TENSE.items():
        if k in ('mj', 'rj', 'jahdj') and not mut: continue
        idx = AMR if k == 'amr' else range(14)
        for j, si in enumerate(idx):
            a = T[k][j]; b = Q[ten].get(PRON[si], '')
            if norm(a) == norm(b) or (r, t, k, si) in FARQ_OK: continue
            # muzoaf: jazm va amrda biz idg'om (Bodariy: لَمْ يَرُدَّ، رُدَّ), Qutrub — fakk (لَمْ يَرْدُدْ، اُرْدُدْ); ikkalasi ham to'g'ri
            if 'mudoaf' in t or t.endswith('_mz'):
                if k in ('jahd', 'jahdj', 'amr') and 'ّ' in a and 'ّ' not in b: continue
            # maḥmuz ul-fo amri: biz ibdol bilan (اِئْسِرْ → اِيسِرْ, aytilishi ham shunday), Qutrub ئ ni qoldiradi
            if t == 'mahmuz_f' and k == 'amr' and norm(b.replace('ئْ', 'ي')) == norm(a): continue
            farq.append((k, SIGA[si][1], a, b))
    return farq

def main(bobs):
    jami = 0
    for bob in bobs:
        D = importlib.import_module('data_' + bob)
        lazim = getattr(D, 'LAZIM', set())
        for m in D.MODELS:
            moziy = unicodedata.normalize('NFC', conj(tuple(m['r']), m['t'], uv=BOB[bob][1])['mm'][0])
            f = tekshir(bob, m['r'], m['t'], moziy, moziy not in lazim)
            jami += len(f)
            print(bob, 'namuna', moziy, m['t'], '— mos' if not f else '— FARQ %d' % len(f))
            for x in f: print('   ', x[0], x[1], 'bizda:', x[2], '| Qutrub:', x[3])
    print('jami farq:', jami)

if __name__ == '__main__':
    main(sys.argv[1:] or list(BOB))
