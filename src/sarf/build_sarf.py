# -*- coding: utf-8 -*-
import json, os, sys, unicodedata
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from morph import conj, SIGA
from nom import NOM
import data_b1 as D

LAZIM1 = set('جَلَسَ رَجَعَ نَزَلَ كَذَبَ صَبَرَ عَدَلَ عَجَزَ فَرَّ ضَلَّ تَمَّ صَحَّ قَلَّ خَفَّ وَثَبَ وَقَفَ وَجَبَ سَارَ عَاشَ طَارَ مَالَ غَابَ سَالَ مَشَى جَرَى بَكَى'.split())
KEYS = ['mm', 'mj', 'rm', 'rj', 'foil', 'maful', 'jahd', 'nafy', 'amr', 'ag', 'nahy', 'agj', 'nahyj', 'jahdj', 'nafyj']
from morph import U as _U, A as _A, I as _I
PH = ('1', '2', '3')     # o'zak harflari o'rnida belgi
def tables(r, t, uv):
    T = conj(PH, t, uv=uv, asl=tuple(r)); R = conj(tuple(r), t, uv=uv)
    for k in KEYS:   # belgili shakl o'zak qo'yilganda haqiqiy shaklga teng bo'lishi shart
        for x, y in zip(T[k], R[k]):
            assert x.replace('1', r[0]).replace('2', r[1]).replace('3', r[2]) == y, (r, k, x, y)
    return {k: T[k] for k in KEYS}
def plain(f, r): return f.replace('1', r[0]).replace('2', r[1]).replace('3', r[2])

def build_lesson(id, D, uv, lazim, meta):
    models, verbs = [], []
    for m in D.MODELS:
        T = tables(m['r'], m['t'], uv)
        for k in ('zm', 'ol', 'tf'):
            if m.get(k): T[k] = m[k]
        models.append(dict(id=id + '/m-' + m['r'], t=m['t'], tn=D.TYPES[m['t']], r=m['r'], ms=m['ms'], mn=m['mn'], dars=D.DARS[m['t']], nom=NOM[m['t']], T=T))
    oth = [x for x in (_I, _U, _A) if x != uv]
    for v, r, t, ms, mn in D.VERBS:
        T = tables(r, t, uv)
        assert unicodedata.normalize('NFC', plain(T['mm'][0], r)) == unicodedata.normalize('NFC', v), (v, T['mm'][0])
        e = dict(id=id + '/v-' + r, r=r, t=t, tn=D.TYPES[t], ms=ms, mn=mn, l=v in lazim, T=T)
        if t == 'salim':   # mashq uchun noto'g'ri variantlar: boshqa bob harakati
            e['alt'] = [conj(PH, 'salim', uv=x)['rm'][0] for x in oth]
            e['alta'] = [conj(PH, 'salim', uv=x)['amr'][0] for x in oth]
        verbs.append(e)
    ids = [x['id'] for x in models + verbs]
    assert len(ids) == len(set(ids)), ('bir bobda bir o\'zak ikki marta', [i for i in ids if ids.count(i) > 1])
    rs = [m['r'] for m in D.MODELS]
    for t in D.TURLAR: assert t[1] is None or t[1] in rs, ('TURLAR: namuna yo\'q', t)
    return dict(id=id, rule=D.RULE, models=models, verbs=verbs, tur=[list(t) for t in D.TURLAR], **meta)

import data_b2 as D2
LESSONS = [
 build_lesson('b1', D, _I, LAZIM1, dict(n='1-боб', ar='فَعَلَ – يَفْعِلُ', m='ضَرَبَ – يَضْرِبُ', uz='Сулосий мужаррад · мозийда фатҳа, музорийда касра',
      qmu='1-бобда музорийнинг «айн»и касрали', qamr='Музорийда «айн» касрали бўлгани учун амрнинг ҳамзаси ҳам касрали')),
 build_lesson('b2', D2, _U, D2.LAZIM, dict(n='2-боб', ar='فَعَلَ – يَفْعُلُ', m='نَصَرَ – يَنْصُرُ', uz='Сулосий мужаррад · мозийда фатҳа, музорийда замма',
      qmu='2-бобда музорийнинг «айн»и заммали', qamr='Музорийда «айн» заммали бўлгани учун амрнинг ҳамзаси ҳам заммали')),
]
PLAN = [  # keyingi darslar (hali yopiq)
 ['Сулосий мужаррад', [['3-боб', 'فَعَلَ – يَفْعَلُ', 'فَتَحَ – يَفْتَحُ'],
                       ['4-боб', 'فَعِلَ – يَفْعَلُ', 'سَمِعَ – يَسْمَعُ'], ['5-боб', 'فَعِلَ – يَفْعِلُ', 'حَسِبَ – يَحْسِبُ'],
                       ['6-боб', 'فَعُلَ – يَفْعُلُ', 'كَرُمَ – يَكْرُمُ']]],
 ['Сулосий мазийд', [['12 боб', 'أَفْعَلَ، فَعَّلَ، فَاعَلَ …', '']]],
 ['Рубоъий мужаррад ва мазийд', [['4 боб', 'فَعْلَلَ، تَفَعْلَلَ …', '']]],
]
AUD = json.load(open(os.path.join(HERE, 'audio.json'))) if os.path.exists(os.path.join(HERE, 'audio.json')) else {}
import shutil
_od = os.path.dirname(sys.argv[1]) if len(sys.argv) > 1 else '/home/claude/arab-tili'
for L in LESSONS:
  ss = AUD.get(L['id'] + '/ss')   # sarfi sag'ir — o'z qisqa fayli (02.12.2026, ovoz_el.py yig_ss)
  if ss:
        L['ssau'] = ss
        src = '/home/claude/arab-tili/align/out/' + ss['f'][5:]
        if os.path.exists(src) and not os.path.exists(os.path.join(_od, ss['f'])): shutil.copy(src, os.path.join(_od, ss['f']))
  for x in L['models'] + L['verbs']:
        a = AUD.get(x['id'])
        if a:
            x['au'] = a
            src = '/home/claude/arab-tili/align/out/' + a['f'][5:]
            if os.path.exists(src) and not os.path.exists(os.path.join(_od, a['f'])): shutil.copy(src, os.path.join(_od, a['f']))
# Barqaror ID (02.12.2026, docs/sarf-reja.md 6): fe'l — «bob/m-o'zak» (namuna) yoki «bob/v-o'zak» (ro'yxat).
# audio.json, sarf-idx.json, o'quvchi xatolari (sarf-holat) shu ID bilan; eski raqamli manzil (#b2/v39) — eski_id.json orqali.
OLD = json.load(open(os.path.join(HERE, 'eski_id.json'), encoding='utf-8'))
# «Ўрганиш» darslari (05.12.2026, docs/sarf-reja.md 3.13): matni darslar.py da; qismlar nomi/ma'nosi — nom.py dan, namunasi — jadvaldan
import re
import darslar as DR
def _qavs(s):
    m = re.search('«([^»]+)»', s)
    return m.group(1) if m else ''
def _model(code):
    for L in LESSONS:
        for m in L['models']:
            if m['t'] == code: return L, m
    raise AssertionError(('darslar: namuna yo\'q', code))
def _form(m, s):   # {mm:12} — namuna jadvalidagi shakl (nomCard() kabi)
    return re.sub(r'\{(\w+):(\d+)\}', lambda x: plain(m['T'][x.group(1)][int(x.group(2))], m['r']), s)
def darslar():
    qism = []
    for g, gi, rows in DR.QISM:
        R = []
        for n, codes in rows:
            it = []
            for c in codes:
                L, m = _model(c)
                p = NOM[c][1]
                it.append(dict(t=c, tn=m['tn'], r=m['r'], id=L['id'], f=plain(m['T']['mm'][0], m['r']),
                               mn=_qavs(p[1]) if len(codes) > 1 else ''))
            R.append(dict(n=n, mn=_qavs(NOM[codes[0]][1][0]), it=it))
        qism.append(dict(g=g, gi=gi, rows=R))
    nomlar = []
    for n, c in DR.NOMLAR:
        L, m = _model(c)
        nomlar += ['<b>' + n + ':</b> ' + _form(m, p[p.index('Яна бир номи'):]) for p in NOM[c][1] if 'Яна бир номи' in p]   # faqat ikkinchi nom gapi
    hamma = set()
    for L in LESSONS:
        for x in L['models'] + L['verbs']:
            for k in ('mm', 'rm'): hamma.add(unicodedata.normalize('NFC', plain(x['T'][k][0], x['r'])))
    for f in DR.TEKSHIR: assert unicodedata.normalize('NFC', f) in hamma, ('darslar: jadvalda yo\'q', f)
    return dict(l=DR.DARSLAR, jami=DR.JAMI, daraxt=DR.DARAXT, qism=qism, nomlar=nomlar)
DATA = dict(siga=[list(s) for s in SIGA], lessons=LESSONS, plan=PLAN, old=OLD, darslar=darslar())
# darslardan bog'lash uchun indeks: harakatsiz shakl -> sahifa manzili
import re
def bare(s): return re.sub('[\u064B-\u0652\u0670\u0640]', '', s).replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ى','ي').replace('ة','ه')
IDX = {}
for L in LESSONS:
    for x in L['models'] + L['verbs']:
            for k in KEYS:
                for f in x['T'][k]:
                    if ' ' in f: continue
                    IDX.setdefault(bare(plain(f, x['r'])), x['id'])
json.dump(IDX, open(os.path.join(os.path.dirname(sys.argv[1]) if len(sys.argv) > 1 else '/home/claude/arab-tili', 'sarf-idx.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
tpl = open(os.path.join(HERE, 'sarf.tpl.html'), encoding='utf-8').read()
out = tpl.replace('__DATA__', unicodedata.normalize('NFC', json.dumps(DATA, ensure_ascii=False, separators=(',', ':'))))
dst = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/arab-tili/sarf.html'
open(dst, 'w', encoding='utf-8').write(out)
print('ok', dst, len(out), [len(L['verbs']) for L in LESSONS])
