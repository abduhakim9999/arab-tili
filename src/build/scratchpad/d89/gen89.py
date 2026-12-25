# -*- coding: utf-8 -*-
import json, re, base64, os
HERE = os.path.dirname(os.path.abspath(__file__))
D71 = os.path.join(HERE, '..', 'd71')
exec(open(os.path.join(D71, 'data71.py'), encoding='utf-8').read())
exec(open(os.path.join(HERE, '..', 'd93', 'h93.py'), encoding='utf-8').read())
_s93 = open(os.path.join(HERE, '..', 'd93', 'data93.py'), encoding='utf-8').read()
exec(_s93.split('# ============================================================')[0])
for _d in ('d94/data94.py', 'd95/data95.py', 'd96/data96.py', 'd97/data97.py', 'd98/data98.py', 'd99/data99.py', 'd100/data100.py', 'd101/data101.py', 'd102/data102.py', 'd75/data75.py', 'd76/data76.py', 'd77/data77.py', 'd79/data79.py', 'd78/data78.py'):
    exec(open(os.path.join(HERE, '..', _d), encoding='utf-8').read().split('# ============================================================')[0])
exec(open(os.path.join(HERE, 'data89.py'), encoding='utf-8').read())
exec(open(os.path.join(HERE, 'voc89.py'), encoding='utf-8').read())


SRC = '/mnt/user-data/outputs/lesson71/index.html'
OUTD = '/mnt/user-data/outputs/lesson89'
os.makedirs(OUTD, exist_ok=True)
s = open(SRC, encoding='utf-8').read()
ALIGN = os.environ.get('ALIGN', '/home/claude/arab-tili/align/out/cd89.scribe.json')
CUT = 0
WSKIP = 0
SILENT = {0, 2, 3, 4, 5, 6, 7}

def J(x):
    return json.dumps(x, ensure_ascii=False)

def rep_json(s, name, val):
    key = 'var ' + name + '='
    i = s.find(key)
    assert i >= 0 and s.count(key) == 1, name
    st = i + len(key)
    obj, end = json.JSONDecoder().raw_decode(s, st)
    return s[:st] + J(val) + s[end:]

def get_json(s, name):
    i = s.find('var ' + name + '=')
    return json.JSONDecoder().raw_decode(s, i + len(name) + 5)[0]

# ---- tekshiruv: TR har so'zni qamrab oladi ----
for li, (sp, ws, tr) in enumerate(L):
    cov = sorted(x for t in tr for x in t[1])
    assert cov == list(range(len(ws))), (li, cov, len(ws))

# ---- D ----
def wstr(w):
    for f in ('v', 'ty', 'r', 'mn'):
        assert not re.search(r'[/|`]', w[f]), (f, w[f])
    return w['v'] + ('~' + w['pu'] if w['pu'] else '') + '|' + w['c'] + '|[[' + w['ty'] + ']]. ' + w['r'] + '|' + w['mn']

Dtxt = 'var D=[\n' + ',\n'.join('[' + J(sp) + ',`' + '/'.join(wstr(w) for w in ws) + '`]' for sp, ws, tr in L) + '\n];\n'
i = s.find('var D=[\n'); j = s.find('\n];\n', i) + 4
s = s[:i] + Dtxt + s[j:]
s = rep_json(s, 'TR', [tr for sp, ws, tr in L])

IRB = {}
for li, (sp, ws, tr) in enumerate(L):
    for wi, w in enumerate(ws):
        e = {'k': [list(x) for x in w['k']], 's': w['s'], 'j': w['j'], 'a': w['a']}
        if w['q']: e['q'] = 1
        if w['o']: e['o'] = w['o']
        if w['x']: e['x'] = w['x']
        IRB['%d-%d' % (li, wi)] = e
exec(open(os.path.join(HERE, 'jm89.py'), encoding='utf-8').read())
apply_jm(IRB)
IRB['8-3']['tj'] = 'сифат'   # sifat jumla fe'li (tarjima.md 4)
s = rep_json(s, 'IRB', IRB)
# ЖУМЛА bloki: tarkib ichida, so'zlardan keyin
_o = 'h+=\'<div class="tk"><i>📘 Таркиб</i>\'+E.k.map(tline).join("");'
assert s.count(_o) == 1
s = s.replace(_o, _o + 'if(E.jm)h+=\'<div class="jmb"><b>ЖУМЛА</b>\'+String(E.jm).replace(/[\\u0600-\\u06FF]+(?:[\\s\\u060C…]+[\\u0600-\\u06FF]+)*/g,function(m){return \'<bdi class="ar">\'+m+\'</bdi>\'})+\'</div>\';')
_c = '.jt{'
assert s.count(_c) == 1
s = s.replace(_c, '.jmb{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(29,120,80,.08);border-left:3px solid var(--ac);font-size:15px;line-height:1.6}.jmb b{display:block;font-size:11px;letter-spacing:.08em;color:var(--ac);margin-bottom:2px}.jmb .ar{font-size:19px}\n' + _c)

s = rep_json(s, 'OVK', {})

X_ = 'хабарийя'; I_ = 'истифҳомийя'
T_ = 'талабийя'; TJ = 'иншоийя (таажжуб)'
GT = {
 '1': [[1, X_]], '2': [[0, X_]], '3': [[5, T_]], '4': [[5, I_]], '5': [[2, I_]], '6': [[5, I_]], '7': [[4, I_], [5, I_]],
 '8': [[7, X_]], '9': [[8, X_]], '10': [[10, X_]], '11': [[9, X_]], '12': [[12, X_]], '13': [[8, X_]], '14': [[7, X_]],
 '15': [[7, X_], [11, X_]], '16': [[7, X_]], '17': [[14, X_]], '18': [[21, X_]], '19': [[8, X_]],
 '20': [[2, X_], [5, X_], [7, X_], [10, X_]], '21': [[6, X_]],
}
s = rep_json(s, 'GT', GT)

qt = get_json(s, 'QT')
for _h in ('1', '72', '74', '75', '76', '77', '90', '91', '92', '93', '94', '95', '96', '97', '98', '99', '100', '101', '102', '78', '79'):
    qt.update(get_json(open('/home/claude/arab-tili/' + _h + '.html', encoding='utf-8').read(), 'QT'))
_Y = json.load(open('/home/claude/arab-tili/src/build/qt-yangi.json', encoding='utf-8'))
for _k, _t in (('ISMF', 'Исм феъл'), ('DHAT', 'ذَاتُ — «эгаси»'), ('JAWT', 'Буйруқ жавобида жазм'), ('QAD', 'قَدْ ҳарфи'), ('NAIB', 'Ноиби фоил')):
    if _k in _Y: qt[_k] = [_t, _Y[_k]]
s = rep_json(s, 'QT', qt)

def topics(li, wi, w):
    t = []
    txt = w['ty'] + ' ' + w['r'] + ' ' + ' '.join(x[1] for x in w['k'])
    v = w['v']
    if 'ноқис' in txt or 'нинг исми' in w['r'] or w['s'] in ('исми', 'хабари'): t.append('SHURU' if 'бошлаш' in txt else 'KANA')
    if 'фасл' in txt: t.append('FASL')
    if 'наҳий' in txt: t.append('NAHY')
    if 'зоида' in txt: t.append('ZAID')
    if 'жамъ музаккар солим' in txt: t.append('JMSM')
    if 'афъоли хамса' in txt: t.append('AF5')
    if 'ғайри мунсариф' in txt: t.append('GHAYR')
    if 'зотни' in txt or (w['s'] == 'исми' and v == 'بُدَّ'): t.append('LANAFI')
    if 'أَنَّ' in v: t.append('ANNA')
    if '2 сукун' in txt and w['c'] == 'Z': t.append('JAZMK')
    if w['c'] == 'Z' or v == 'لَمْ': t.append('JAZM' if 'JAZM' in qt else 'JAZMK')
    if 'амр' in txt: t += ['AMR'] + (['JAZMK'] if '2 сукун' in txt else [])
    if 'виқоя' in txt: t.append('WIQ')
    if 'муқаддар замма' in txt: t.append('MUQ')
    if v == 'وَحْدَهُ': t += ['WAHD', 'HAL']
    if w['s'] == 'мунодо' or v == 'يَا': t.append('NIDA')
    if 'шарт' in txt and v in ('إِنْ', 'شَاءَ'): t.append('SHART')
    if 'дуо' in txt: t.append('DUA')
    if 'қасам' in txt: t.append('QASAM')
    if 'эътироз' in txt: t.append('ITIRAZ')
    if 'бадал' in txt and w['s'] == 'сифат': t.append('BADAL')
    if 'истиъноф' in txt and v.startswith('فَ'): t.append('FA')
    if 'لَكِنَّ' in v: t.append('LAKINNA')
    if v.startswith('سَ') and w['c'] == 'R': t.append('SIN')
    if 'тақдирий' in txt and 'ي да замма' in txt: t.append('MUQ')
    if 'ي га мос' in txt: t.append('YA')
    if 'мавсул' in txt: t.append('MAWSUL')
    if v == 'أَمَّا' or 'жавоб фоси' in txt: t.append('AMMA')
    if 'тақлил' in txt or 'таҳқиқ' in txt: t.append('QAD')
    if 'ноиби фоил' in txt and 'зарф' not in txt: t.append('NAIB')
    if 'иккилик' in txt: t.append('MUTANNA')
    if 'жамъ муаннас солим' in txt: t.append('JMS')
    if 'мозий' in txt and ('تُ' in [x[0] for x in w['k']] or 'تَ' in [x[0] for x in w['k']]): t.append('MOZI')
    if 'истифҳом' in w['ty']: t.append('ISTIF')
    if 'ишора' in w['ty']: t.append('ISHARA')
    if 'мунфасил' in txt: t.append('DAMIR')
    if w['s'] == 'зарф': t.append('ZARF')
    if 'тамйиз' in txt: t += ['TAMYIZ']
    if 'мутлақ' in txt: t.append('MUTLAQ')
    if 'маътуф' in w['s']: t.append('ATF')
    if w['s'] in ('мубтадо', 'хабар', 'ҳарф + мубтадо'): t.append('MUBXAB')
    if w['s'] == 'фоил': t.append('FAIL')
    if w['s'] == 'маф.биҳ': t.append('MAFUL')
    if w['s'] in ('жар ҳарфи', 'мажрур'): t.append('JARR')
    if 'муз.илайҳ' in w['s'] or 'музофун илайҳ' in txt: t.append('IDAFA')
    if w['s'].endswith('муз.феъли') and w['j'] == 'R': t.append('MUDRAF')
    if w['s'] == 'ҳол': t.append('HAL')
    if 'муттасил замир' in txt and 'PRON' in qt: t.append('PRON')
    # 101-dars qo'shimchalari
    if 'беш исм' in txt: t.insert(0, 'AKH')
    if 'вовул ҳол' in txt: t.insert(0, 'WAWHAL')
    if 'маҳзуф ҳол' in txt or 'жумлаи ҳолийя' in txt: t.append('HAL')
    if 'тескари жинс' in txt or 'сон' in w['ty'].lower(): t.append('ADAD')
    if 'нисба' in txt or (w['s'] == 'сифат' and 'бадал' not in txt): t.append('SIFAT')
    # 76-dars
    if 'жавобида' in txt or 'маътуф бўлгани учун жазм' in txt: t.insert(0, 'JAWT')
    if 'таажжуб' in txt: t.insert(0, 'TAAJ')
    if 'исм феъл' in txt: t = ['ISMF'] + t
    # 78-dars
    if 'ذُو («эга»)' in txt or 'ذُو нинг' in txt: t.insert(0, 'DHAT')
    if 'لَكِنِّ' in v and 'LAKINNA' not in t: t.insert(0, 'LAKINNA')
    if v == 'فَعَلَيْكَ': t = ['ISMF', 'SHART'] + [x for x in t if x not in ('AMMA', 'ISMF', 'SHART')]
    if 'фасиҳа' in txt: t.insert(0, 'FASIHA')
    if v == 'لَيْسَتْ' or 'لَيْسَ нинг хабари' in txt: t.insert(0, 'LAYSA')
    # 89-dars
    if 'таълил ломи' in txt: t.insert(0, 'NASB')
    # 89-dars
    if v == 'فَإِذَا': t = ['SHART'] + t
    if 'исм тафзил' in txt and 'TAFZIL' in qt: t.insert(0, 'TAFZIL')
    # 77-dars
    if 'манқус' in txt: t.insert(0, 'MANQUS')
    if w['v'] == 'إِذَا': t.append('SHART')
    if 'أَفْضَلُ' == v: t.insert(0, 'IDAFA')
    out = []
    for x in t:
        if x not in out and x in qt: out.append(x)
    return out[:3]

QMP = {}
for li, (sp, ws, tr) in enumerate(L):
    for wi, w in enumerate(ws):
        tp = topics(li, wi, w)
        if tp: QMP['%d-%d' % (li, wi)] = tp
s = rep_json(s, 'QMP', QMP)
s = rep_json(s, 'CK', [[] for _ in L])

i = s.find('var CATOV='); j = s.find(',CAT={}', i)
CM = {'бадал':'^','мубтадо':'m','хабар':'x','муз.феъли':'f','моз.феъли':'f','амр феъли':'f','ҳарф + амр феъли':'f','ҳарф + муз.феъли':'f','ҳарф + моз.феъли':'f',
      'фоил':'o','маф.биҳ':'b','мажрур':'j','ҳарф + мажрур':'j','жар ҳарфи':'>','сифат':'^','муз.илайҳ':'^','ҳарф + маътуф':'^','зарф':'h','ҳол':'h',
      'исми':'m','маф.мутлақ':'-','ҳарф + исми':'m','ҳарф + мубтадо':'m','исм феъл':'f','ҳарф + исм феъл':'f','ҳарф + зарф':'h','ҳарф + маф.биҳ':'b','тамйиз':'-','фасл замири':'-','маътуф':'^'}
CATOV = {}
for li, (sp, ws, tr) in enumerate(L):
    for wi, w in enumerate(ws):
        if w['s'] in CM: CATOV['%d-%d' % (li, wi)] = CM[w['s']]
CATOV.update({k: v for k, v in [('%d-%d' % (li, wi), {'хабари': 'x', 'ноқис феъл': 'f', 'ҳарф + ноқис феъл': 'f', 'амр феъли': 'f'}.get(w['s'])) for li, (sp, ws, tr) in enumerate(L) for wi, w in enumerate(ws)] if v})
CATOV['21-0'] = 'x'   # маътуф — аслоси 20-қаторда (хабар): ранги ўшаники
s = s[:i] + 'var CATOV=' + J(CATOV) + s[j:]

# lug'at manbasi — src/build/scratchpad/a101/voc101.py (lugat_hamma.run 101.html ga yozadi); bor bo'lsa o'shani saqlaymiz
_rp = '/home/claude/arab-tili/89.html'
if os.path.exists(_rp):
    VOC = get_json(open(_rp, encoding='utf-8').read(), 'VOC')
s = rep_json(s, 'VOC', VOC)
s = rep_json(s, 'HLS', {})

# ---- TM (ElevenLabs Scribe vaqtlari, kesishdan keyin) ----
WT = json.load(open(ALIGN, encoding='utf-8'))
if isinstance(WT, dict): WT = WT['words']
NA_ = sum(len(ws) for _, ws, _ in L)
WT = WT[WSKIP:]
def norm(x):
    x = re.sub(r'[ً-ْٰ.,،؟!?]', '', x)
    return x.replace('أ', 'ا').replace('إ', 'ا').replace('آ', 'ا').replace('ٱ', 'ا')
pos = [(li, wi) for li, (sp, ws, tr) in enumerate(L) if li not in SILENT for wi in range(len(ws))]
assert len(pos) == len(WT), (len(pos), len(WT))
TM = []
for k, ((li, wi), wd) in enumerate(zip(pos, WT)):
    tv = norm(L[li][1][wi]['v']); av = norm(wd['text'])
    if tv != av: print('farq:', li, wi, tv, av)
    a = wd['start'] - CUT; b = wd['end'] - CUT
    nxt = WT[k + 1]['start'] - CUT if k + 1 < len(WT) else None
    t3 = nxt if (nxt is not None and nxt - b < 0.45) else b
    TM.append([li, wi, round(max(0, a - 0.04), 2), round(t3, 2), round(b, 2)])
s = rep_json(s, 'TM', TM)

# ---- quiz ----
def shift(d, k):
    sh = lambda x: '%d-%s' % (int(x.split('-')[0]) + k, x.split('-')[1])
    return {sh(a): ([sh(v[0])] + v[1:] if isinstance(v, list) and isinstance(v[0], str) and '-' in v[0] and v[0][0].isdigit() else v) for a, v in d.items()}
exec(open(os.path.join(HERE, 'quiz89.py'), encoding='utf-8').read())
s = rep_json(s, 'TRK', TRK)

i = s.find('var QOV='); j = s.find('};', i) + 2
s = s[:i] + 'var QOV=' + J(QOV) + ';' + s[j:]

# ---- sarlavha, audio, kalit ----
assert s.count('71-дарс: Зайнаб ва Марям дугонадир') == 2
s = s.replace('71-дарс: Зайнаб ва Марям дугонадир', '89-дарс: Таълим босқичлари')
b64 = base64.b64encode(open(os.path.join(HERE, 'dlg89.mp3'), 'rb').read()).decode()
s, nsub = re.subn(r'src="data:audio/mpeg;base64,[A-Za-z0-9+/=]+"', 'src="data:audio/mpeg;base64,' + b64 + '"', s)
assert nsub == 1, nsub
s = s.replace('ًا', 'اً')
assert s.count('var K="dars71-holat"') == 1
s = s.replace('var K="dars71-holat"', 'var K="dars89-holat"')
# ---- jadval (hujjatdagi «Таълим босқичлари» jadvali, 7-qatordagi savollardan keyin; ovozsiz, tarkibsiz) ----
JAD = [('اَلْحَضَانَةُ','Ясли','1 – 3','2'),('اَلرَّوْضَةُ','Боғча','3 – 4','2'),('اَلتَّمْهِيدِيُّ','Тайёрлов','5 – 6','1'),('اَلِابْتِدَائِيُّ','Бошланғич','6 – 12','6'),
       ('اَلْمُتَوَسِّطُ','Ўрта','13 – 15','3'),('اَلثَّانَوِيُّ','Коллеж','16 – 18','3'),('اَلْمَعْهَدُ','Институт','19 –','2 – 3'),('اَلْجَامِعَةُ','Университет','19 –','4 – 6')]
def _c(a, u, t='td'): return '<%s><span class="ar">%s</span><small>%s</small></%s>' % (t, a, u, t)
CSS_J = ('.jdv{direction:rtl;margin:14px 0;background:var(--cd);border:1px solid var(--bd);border-radius:14px;overflow:hidden}'
 '.jdv table{width:100%;border-collapse:collapse;table-layout:fixed}.jdv th,.jdv td{padding:4px 6px;text-align:center;vertical-align:middle;border-bottom:1px solid var(--bd);font-weight:400}'
 '.jdv th{background:var(--tint,rgba(15,122,79,.10));vertical-align:top}.jdv th+th,.jdv td+td{border-right:1px solid var(--bd)}.jdv tbody tr:last-child td{border-bottom:0}'
 '.jdv th:first-child,.jdv td:first-child{width:42%}.jdv .ar{display:block;font-size:20px;line-height:1.55}.jdv th .ar{font-size:17px;font-weight:700;color:var(--ac)}'
 '.jdv small{display:block;direction:ltr;font-size:13px;line-height:1.3;color:var(--mu)}.jdv .jn{font-size:17px;font-variant-numeric:tabular-nums}#tx.hidetr .jdv small{filter:blur(5px);user-select:none}')
JH = ('<style>' + CSS_J + '</style><div class="jdv"><table><thead><tr>' + _c('اَلْمَرْحَلَةُ التَّعْلِيمِيَّةُ', 'Таълим босқичи', 'th') + _c('عُمْرُ الطَّالِبِ', 'Ўқувчининг ёши', 'th') + _c('سَنَوَاتُ الدِّرَاسَةِ فِيهَا', 'Унда ўқиладиган йиллар', 'th')
      + '</tr></thead><tbody>' + ''.join('<tr>' + _c(a, u) + '<td class="jn"><bdi dir="ltr">%s</bdi></td><td class="jn"><bdi dir="ltr">%s</bdi></td></tr>' % (y, n) for a, u, y, n in JAD) + '</tbody></table></div>')
_o = "    h+='</div>';\n  });\n  document.getElementById(\"tx\").innerHTML=h;paintCat();"
assert s.count(_o) == 1
s = s.replace(_o, "    h+='</div>';\n    if(i==7)h+=JADV;\n  });\n  document.getElementById(\"tx\").innerHTML=h;paintCat();")
assert s.count('function build(){') == 1
s = s.replace('function build(){', 'var JADV=' + json.dumps(JH, ensure_ascii=False).replace('</', '<\\/') + ';\nfunction build(){')

open(os.path.join(OUTD, 'index.html'), 'w', encoding='utf-8').write(s)
print('ok', len(s), 'QMP', len(QMP), 'TRK', len(TRK), 'words', sum(len(ws) for _, ws, _ in L))
