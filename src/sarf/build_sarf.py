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
# «Боблар» yorlig'i — 22 bob papkalari (05.12.2026, docs/sarf-reja.md 3.1). Ochiq boblar (LESSONS) sulosiy mujarrad papkasida birinchi turadi;
# qolganlari — «тез орада» qatorlari: [nomi, vazn (moziy – muzoriy), namuna(, arabcha nomi)]; papkada m — o'zbekcha ma'nosi (05.12.2026: atama
# arabcha birinchi, ostida o'zbekcha nomi va ma'nosi — docs/sarf-reja.md 3.6). Mujarrad — raqam bilan (Buxoro tartibi, 3.1); mazid va ruboiy —
# masdar nomi bilan, raqamsiz (kitoblarda tartibi har xil), ichki tartib — «Жаноҳ ут-толиб» 7-dars (qo'shilgan harf soni bo'yicha).
# Masdar nomlarining o'zbekcha yozilishi: Ифъол, Тафъил, Муфоъала, Ифтиъол, Тафаъъул, Тафоъул, Истифъол — Janoh/Bodariyda bor; qolganlari
# arabcha masdardan shu qolipda o'girilgan (tekshirilmagan — mazid bobi yasalganda Bodariy, Janoh bilan solishtiriladi).
PAPKA = [
 dict(k='sm', n='Сулосий мужаррад', m='уч ҳарфли, қўшимчасиз', ar='اَلثُّلَاثِيُّ الْمُجَرَّدُ', s=6, b=[
   ['3-боб', 'فَعَلَ – يَفْعَلُ', 'فَتَحَ – يَفْتَحُ'], ['4-боб', 'فَعِلَ – يَفْعَلُ', 'سَمِعَ – يَسْمَعُ'],
   ['5-боб', 'فَعِلَ – يَفْعِلُ', 'حَسِبَ – يَحْسِبُ'], ['6-боб', 'فَعُلَ – يَفْعُلُ', 'كَرُمَ – يَكْرُمُ']]),
 dict(k='sz', n='Сулосий мазид', m='уч ҳарфли, қўшимчали', ar='اَلثُّلَاثِيُّ الْمَزِيدُ فِيهِ', s=12, sub=[
   dict(k='sz1', n='Бир ҳарф қўшилган', ar='اَلْمَزِيدُ بِحَرْفٍ وَاحِدٍ', b=[
     ['Ифъол боби', 'أَفْعَلَ – يُفْعِلُ', 'أَكْرَمَ', 'بَابُ الْإِفْعَالِ'], ['Тафъил боби', 'فَعَّلَ – يُفَعِّلُ', 'صَرَّفَ', 'بَابُ التَّفْعِيلِ'], ['Муфоъала боби', 'فَاعَلَ – يُفَاعِلُ', 'قَاتَلَ', 'بَابُ الْمُفَاعَلَةِ']]),
   dict(k='sz2', n='Икки ҳарф қўшилган', ar='اَلْمَزِيدُ بِحَرْفَيْنِ', b=[
     ['Инфиъол боби', 'اِنْفَعَلَ – يَنْفَعِلُ', 'اِنْكَسَرَ', 'بَابُ الِانْفِعَالِ'], ['Ифтиъол боби', 'اِفْتَعَلَ – يَفْتَعِلُ', 'اِجْتَمَعَ', 'بَابُ الِافْتِعَالِ'],
     ['Тафаъъул боби', 'تَفَعَّلَ – يَتَفَعَّلُ', 'تَعَلَّمَ', 'بَابُ التَّفَعُّلِ'], ['Тафоъул боби', 'تَفَاعَلَ – يَتَفَاعَلُ', 'تَبَاعَدَ', 'بَابُ التَّفَاعُلِ'],
     ['Ифъилол боби', 'اِفْعَلَّ – يَفْعَلُّ', 'اِحْمَرَّ', 'بَابُ الِافْعِلَالِ']]),
   dict(k='sz3', n='Уч ҳарф қўшилган', ar='اَلْمَزِيدُ بِثَلَاثَةِ أَحْرُفٍ', b=[
     ['Ифъийлол боби', 'اِفْعَالَّ – يَفْعَالُّ', 'اِحْمَارَّ', 'بَابُ الِافْعِيلَالِ'], ['Истифъол боби', 'اِسْتَفْعَلَ – يَسْتَفْعِلُ', 'اِسْتَخْرَجَ', 'بَابُ الِاسْتِفْعَالِ'],
     ['Ифъийъол боби', 'اِفْعَوْعَلَ – يَفْعَوْعِلُ', 'اِحْدَوْدَبَ', 'بَابُ الِافْعِيعَالِ'], ['Ифъиввол боби', 'اِفْعَوَّلَ – يَفْعَوِّلُ', 'اِجْلَوَّذَ', 'بَابُ الِافْعِوَّالِ']])]),
 dict(k='rm', n='Рубоъий мужаррад', m='тўрт ҳарфли, қўшимчасиз', ar='اَلرُّبَاعِيُّ الْمُجَرَّدُ', s=1, b=[['Фаълала боби', 'فَعْلَلَ – يُفَعْلِلُ', 'دَحْرَجَ', 'بَابُ الْفَعْلَلَةِ']]),
 dict(k='rz', n='Рубоъий мазид', m='тўрт ҳарфли, қўшимчали', ar='اَلرُّبَاعِيُّ الْمَزِيدُ فِيهِ', s=3, sub=[
   dict(k='rz1', n='Бир ҳарф қўшилган', ar='اَلْمَزِيدُ بِحَرْفٍ وَاحِدٍ', b=[['Тафаълул боби', 'تَفَعْلَلَ – يَتَفَعْلَلُ', 'تَدَحْرَجَ', 'بَابُ التَّفَعْلُلِ']]),
   dict(k='rz2', n='Икки ҳарф қўшилган', ar='اَلْمَزِيدُ بِحَرْفَيْنِ', b=[
     ['Ифъинлол боби', 'اِفْعَنْلَلَ – يَفْعَنْلِلُ', 'اِحْرَنْجَمَ', 'بَابُ الِافْعِنْلَالِ'], ['Ифъиллол боби', 'اِفْعَلَلَّ – يَفْعَلِلُّ', 'اِقْشَعَرَّ', 'بَابُ الِافْعِلَّالِ']])]),
]
assert sum(g['s'] for g in PAPKA) == 22 and all(g['s'] == len(g.get('b', [])) + (len(LESSONS) if g['k'] == 'sm' else 0) + sum(len(x['b']) for x in g.get('sub', [])) for g in PAPKA)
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
    for g, gar, gi, rows in DR.QISM:
        R = []
        for n, nar, codes in rows:
            it = []
            for c in codes:
                L, m = _model(c)
                p = NOM[c][1]
                tn, yn = m['tn'], ''
                if ' (' in tn:   # «Лафиф мафруқ (мултавий)» — ikkinchi nom alohida qatorda, o'z ma'nosi bilan
                    tn, y = tn.split(' (', 1); y = y.rstrip(')')
                    i = p[1].find('Яна бир номи'); assert i >= 0 and y in p[1][i:], ('ikkinchi nom ma\'nosi', c)
                    yn = y + ' — ' + _qavs(p[1][i:])
                it.append(dict(t=c, tn=tn, yn=yn, ar=NOM[c][0], r=m['r'], id=L['id'], f=plain(m['T']['mm'][0], m['r']),
                               mn=_qavs(p[1]) if len(codes) > 1 else ''))
            p0 = NOM[codes[0]][1][0]
            if len(codes) > 1:   # lafif: «Лафиф — ўралган: бир ўзакда икки иллат ҳарфи жамланган.»
                R.append(dict(n=n, ar=nar, mn=_qavs(p0).split(',')[0], iz=p0.split(':', 1)[1].strip(), it=it))
            else:
                R.append(dict(n=n, ar=nar, mn=_qavs(p0), it=it))
        qism.append(dict(g=g, ar=gar, gi=gi, rows=R))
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
_INV = {v: k for T in (D.TYPES, D2.TYPES) for k, v in T.items()}   # tur nomi -> kodi
for L in LESSONS:
    for t in L['tur']:
        assert t[0] in _INV, ('TURLAR: nom TYPES da yo\'q', t[0]); t.append(NOM[_INV[t[0]]][0])   # 4-ustun — arabcha nomi (05.12.2026)
DATA = dict(siga=[list(s) for s in SIGA], lessons=LESSONS, papka=PAPKA, old=OLD, darslar=darslar())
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
