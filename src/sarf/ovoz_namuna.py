# -*- coding: utf-8 -*-
"""Sarf namuna fe'lining to'liq tasrif ovozi (bepul edge-tts, ar-SA-HamedNeural) — 02.12.2026.
Ishlatish (repo ildizidan): python3 src/sarf/ovoz_namuna.py b2 قول
Qadamlar (avvalgi namunalar qanday yasalgan bo'lsa, shunday):
  1) align/tts/<nom>.txt — asosiy qism (mm … tf), <nom>j.txt — jahd/nafiy majhul; har shakl bo'sh joy bilan, bitta matn.
  2) align/tts.py — edge-tts so'z chegaralari (WordBoundary) bilan → align/out/<nom>.mp3 + .words.json
     (TLS xatosi bo'lsa: /root/.ccr/ca-bundle.crt ni certifi fayli oxiriga qo'shing — docs/texnik/06-ovozlar.md).
  3) har shakl vaqti = birinchi so'z boshi … oxirgi so'z oxiri; so'zlar kirgan matn bilan birma-bir solishtiriladi.
  4) ffmpeg bilan <nom>c.mp3 = asosiy + j; audio.json (kalit — barqaror ID) va aud_plan.json yangilanadi.
Shakllar jadvali avval tekshirilgan bo'lsin (src/sarf/qutrub_tekshir.py, Bodariy) — ovoz faqat tekshiruvdan keyin."""
import os, sys, json, subprocess, importlib, unicodedata
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
HERE = os.path.join(ROOT, 'src', 'sarf'); sys.path.insert(0, HERE)
from morph import conj, U, I, A

UV = {'b1': I, 'b2': U}
ASOSIY = ['mm', 'mj', 'rm', 'rj', 'foil', 'maful', 'jahd', 'nafy', 'amr', 'ag', 'nahy', 'agj', 'nahyj', 'zm', 'ol', 'tf']
J = ['jahdj', 'nafyj']
LAT = {'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 'th', 'ج': 'j', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'dh', 'ر': 'r', 'ز': 'z',
       'س': 's', 'ش': 'sh', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': 'e', 'غ': 'g', 'ف': 'f', 'ق': 'q', 'ك': 'k',
       'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ء': 'e', 'أ': 'e', 'ؤ': 'e', 'ئ': 'e'}   # fayl nomi uchun


def nom(bob, r):
    return '%sm-%s' % (bob, ''.join(LAT.get(c, c) for c in r))


def plan(bob, r):
    D = importlib.import_module('data_' + bob)
    m = [x for x in D.MODELS if x['r'] == r][0]
    T = conj(tuple(r), m['t'], uv=UV[bob])
    for k in ('zm', 'ol', 'tf'):
        if m.get(k): T[k] = m[k]
    P = lambda f: unicodedata.normalize('NFC', f.replace('1', r[0]).replace('2', r[1]).replace('3', r[2]))
    a = [[k, i, P(f)] for k in ASOSIY for i, f in enumerate(T.get(k) or [])]
    j = [[k, i, P(f)] for k in J for i, f in enumerate(T.get(k) or [])]
    return a, j


def dur(f):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f],
                                capture_output=True, text=True).stdout)


def vaqt(items, words, off):
    S, w = {}, 0
    for k, i, f in items:
        n = len(f.split())
        got = ' '.join(x[0] for x in words[w:w + n])
        assert unicodedata.normalize('NFC', got) == f, ('so\'z mos emas', k, i, f, got)
        S.setdefault(k, []).append([round(words[w][1] + off, 2), round(words[w + n - 1][2] + off, 2)])
        w += n
    assert w == len(words), ('ortiqcha so\'z', w, len(words))
    return S


def main(bob, r):
    os.chdir(ROOT)
    n = nom(bob, r); a, j = plan(bob, r)
    for nm, items in ((n, a), (n + 'j', j)):
        open('align/tts/%s.txt' % nm, 'w', encoding='utf-8').write('ar-SA-HamedNeural\n' + ' '.join(x[2] for x in items))
    for f in (n, n + 'j'):   # avvalgi muvaffaqiyatsiz urinishdan qolgan bo'sh fayl tts.py ni to'xtatib qo'ymasin
        if os.path.exists('align/out/%s.mp3' % f) and os.path.getsize('align/out/%s.mp3' % f) == 0: os.remove('align/out/%s.mp3' % f)
    # bulut muhitida edge-tts proksi sertifikatini bilmaydi — certifi o'rniga /root/.ccr/ca-bundle.crt ko'rsatiladi
    ca = '/root/.ccr/ca-bundle.crt'
    pre = ("import certifi; certifi.where = lambda: %r; " % ca) if os.path.exists(ca) else ''
    subprocess.run([sys.executable, '-c', pre + "import runpy; runpy.run_path('align/tts.py', run_name='__main__')"], check=True)
    W = json.load(open('align/out/%s.words.json' % n)); WJ = json.load(open('align/out/%sj.words.json' % n))
    off = dur('align/out/%s.mp3' % n)
    S = vaqt(a, W, 0); S.update(vaqt(j, WJ, off))
    lst = 'align/out/%s.lst' % n
    open(lst, 'w').write("file '%s.mp3'\nfile '%sj.mp3'\n" % (n, n))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', 'align/out/%sc.mp3' % n], check=True)
    os.remove(lst)
    key = '%s/m-%s' % (bob, r)
    AU = json.load(open(os.path.join(HERE, 'audio.json'), encoding='utf-8'))
    AU[key] = {'f': 'sarf-%sc.mp3' % n, 's': S}
    json.dump(AU, open(os.path.join(HERE, 'audio.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    PL = json.load(open(os.path.join(HERE, 'aud_plan.json'), encoding='utf-8'))
    PL[n] = a + j
    json.dump(PL, open(os.path.join(HERE, 'aud_plan.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    print(key, 'sarf-%sc.mp3' % n, '%.1f s' % dur('align/out/%sc.mp3' % n), {k: len(v) for k, v in S.items()})


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
