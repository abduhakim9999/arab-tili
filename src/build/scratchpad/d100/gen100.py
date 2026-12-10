# -*- coding: utf-8 -*-
import json, re, base64, os
HERE = os.path.dirname(os.path.abspath(__file__))
D71 = os.path.join(HERE, '..', 'd71')
exec(open(os.path.join(D71, 'data71.py'), encoding='utf-8').read())
exec(open(os.path.join(HERE, '..', 'd93', 'h93.py'), encoding='utf-8').read())
_s93 = open(os.path.join(HERE, '..', 'd93', 'data93.py'), encoding='utf-8').read()
exec(_s93.split('# ============================================================')[0])
for _d in ('d94/data94.py', 'd95/data95.py', 'd96/data96.py', 'd97/data97.py', 'd98/data98.py', 'd99/data99.py'):
    exec(open(os.path.join(HERE, '..', _d), encoding='utf-8').read().split('# ============================================================')[0])
exec(open(os.path.join(HERE, 'data100.py'), encoding='utf-8').read())
exec(open(os.path.join(HERE, 'voc100.py'), encoding='utf-8').read())
VOC = voc()


SRC = '/mnt/user-data/outputs/lesson71/index.html'
OUTD = '/mnt/user-data/outputs/lesson100'
os.makedirs(OUTD, exist_ok=True)
s = open(SRC, encoding='utf-8').read()
ALIGN = os.environ.get('ALIGN', '/home/claude/arab-tili/align/out/c100.scribe.json')
CUT = 0
WSKIP = 0
SILENT = {0, 9}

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
exec(open(os.path.join(HERE, 'jm100.py'), encoding='utf-8').read())
apply_jm(IRB)
s = rep_json(s, 'IRB', IRB)
# ЖУМЛА bloki: tarkib ichida, so'zlardan keyin
_o = 'h+=\'<div class="tk"><i>📘 Таркиб</i>\'+E.k.map(tline).join("");'
assert s.count(_o) == 1
s = s.replace(_o, _o + 'if(E.jm)h+=\'<div class="jmb"><b>ЖУМЛА</b>\'+String(E.jm).replace(/[\\u0600-\\u06FF]+(?:[\\s\\u060C…]+[\\u0600-\\u06FF]+)*/g,function(m){return \'<bdi class="ar">\'+m+\'</bdi>\'})+\'</div>\';')
_c = '.jt{'
assert s.count(_c) == 1
s = s.replace(_c, '.jmb{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(29,120,80,.08);border-left:3px solid var(--ac);font-size:15px;line-height:1.6}.jmb b{display:block;font-size:11px;letter-spacing:.08em;color:var(--ac);margin-bottom:2px}.jmb .ar{font-size:19px}\n' + _c)

s = rep_json(s, 'OVK', {})

GT = {
 '1': [[2, 'хабарийя']], '2': [[4, 'хабарийя'], [10, 'истифҳомийя']], '3': [[7, 'хабарийя']], '4': [[9, 'хабарийя']],
 '5': [[5, 'хабарийя']], '6': [[4, 'хабарийя']], '7': [[5, 'хабарийя']], '8': [[6, 'хабарийя'], [10, 'хабарийя']],
 '9': [[4, 'хабарийя']], '10': [[5, 'хабарийя'], [8, 'хабарийя'], [11, 'хабарийя']], '11': [[5, 'хабарийя'], [8, 'хабарийя']],
 '12': [[5, 'хабарийя'], [13, 'хабарийя']],
}
s = rep_json(s, 'GT', GT)

qt = get_json(s, 'QT')
for _h in ('90', '91', '92', '93', '94', '95', '96', '97', '98', '99', '100'):
    if not os.path.exists('/home/claude/arab-tili/' + _h + '.html'): continue
    qt.update(get_json(open('/home/claude/arab-tili/' + _h + '.html', encoding='utf-8').read(), 'QT'))
_Y = json.load(open('/home/claude/arab-tili/src/build/qt-yangi.json', encoding='utf-8'))
for _k, _t in (('QAD', 'قَدْ ҳарфи'), ('NAIB', 'Ноиби фоил')):
    if _k in _Y: qt[_k] = [_t, _Y[_k]]
s = rep_json(s, 'QT', qt)

def topics(li, wi, w):
    t = []
    txt = w['ty'] + ' ' + w['r'] + ' ' + ' '.join(x[1] for x in w['k'])
    v = w['v']
    # 10.12.2026 (foydalanuvchi: «tushuntirishlarni ham to'g'irlash kerak bo'lsa tuzat»): أَنْ / وَأَنْ — масдар ва насб, кейинги феъл — насб, سَوْفَ — истиқбол
    if v in ('أَنْ', 'وَأَنْ'): t += ['MASDARM', 'NASB' if v == 'أَنْ' else 'ATF']
    if 'أَنْ сабаб насб' in txt and 'ноқис' not in txt: t.append('NASB')
    if 'سَوْفَ' in v: t += ['SIN', 'ATF']
    if 'ноқис' in txt or 'нинг исми' in w['r'] or w['s'] in ('исми', 'хабари'): t.append('SHURU' if 'бошлаш' in txt else 'KANA')
    if 'ноқис' in txt and 'أَنْ сабаб' in txt: t.append('NASB')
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
CM = {'мубтадо':'m','хабар':'x','муз.феъли':'f','моз.феъли':'f','амр феъли':'f','ҳарф + амр феъли':'f','ҳарф + муз.феъли':'f','ҳарф + моз.феъли':'f',
      'фоил':'o','маф.биҳ':'b','мажрур':'j','ҳарф + мажрур':'j','жар ҳарфи':'>','сифат':'^','муз.илайҳ':'^','ҳарф + маътуф':'^','зарф':'h','ҳол':'h',
      'исми':'m','маф.мутлақ':'-','ҳарф + исми':'m','ҳарф + мубтадо':'m'}
CATOV = {}
for li, (sp, ws, tr) in enumerate(L):
    for wi, w in enumerate(ws):
        if w['s'] in CM: CATOV['%d-%d' % (li, wi)] = CM[w['s']]
CATOV.update({k: v for k, v in [('%d-%d' % (li, wi), {'хабари': 'x', 'ноқис феъл': 'f', 'ҳарф + ноқис феъл': 'f', 'амр феъли': 'f'}.get(w['s'])) for li, (sp, ws, tr) in enumerate(L) for wi, w in enumerate(ws)] if v})
s = s[:i] + 'var CATOV=' + J(CATOV) + s[j:]

# lug'at manbasi — src/build/scratchpad/a100/voc100.py (lugat_hamma.run 100.html ga yozadi); bor bo'lsa o'shani saqlaymiz
_rp = '/home/claude/arab-tili/100.html'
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
exec(open(os.path.join(HERE, 'quiz100.py'), encoding='utf-8').read())
s = rep_json(s, 'TRK', TRK)

i = s.find('var QOV='); j = s.find('};', i) + 2
s = s[:i] + 'var QOV=' + J(QOV) + ';' + s[j:]

# ---- sarlavha, audio, kalit ----
assert s.count('71-дарс: Зайнаб ва Марям дугонадир') == 2
s = s.replace('71-дарс: Зайнаб ва Марям дугонадир', '100-дарс: Идеал ўқувчини танлаш')
b64 = base64.b64encode(open(os.path.join(HERE, 'dlg100.mp3'), 'rb').read()).decode()
s, nsub = re.subn(r'src="data:audio/mpeg;base64,[A-Za-z0-9+/=]+"', 'src="data:audio/mpeg;base64,' + b64 + '"', s)
assert nsub == 1, nsub
s = s.replace('ًا', 'اً')
assert s.count('var K="dars71-holat"') == 1
s = s.replace('var K="dars71-holat"', 'var K="dars100-holat"')
# 03.12.2026 (foydalanuvchi skrinshoti: «Galati joylashibdi»): so'zlovchi nomi uzun bo'lsa matn tor ustunga siqilardi —
# endi matnga 70 foizdan kam joy qolsa, matn so'zlovchi nomi ostiga, to'liq kenglikda o'tadi (faqat 100-darsda sinov).
s = s.replace('.r1{direction:rtl;display:flex;align-items:flex-start;gap:8px}', '.r1{direction:rtl;display:flex;flex-wrap:wrap;align-items:flex-start;gap:0 8px}').replace('.ws{direction:rtl;display:flex;flex-wrap:wrap;gap:0 4px;flex:1}', '.ws{direction:rtl;display:flex;flex-wrap:wrap;gap:0 4px;flex:1 1 70%;min-width:70%}')
open(os.path.join(OUTD, 'index.html'), 'w', encoding='utf-8').write(s)
print('ok', len(s), 'QMP', len(QMP), 'TRK', len(TRK), 'words', sum(len(ws) for _, ws, _ in L))
