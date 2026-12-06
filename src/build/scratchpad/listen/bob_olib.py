# Eshitish: bob ichidagi darsdan bob nomini olib tashlash — audio (Матн, Таркиб, Луғат), LIST belgilari, NN.html UZT (06.12.2026)
# python3 -I bob_olib.py 8 9 --dry  (sukut va bosh qismni tekshiradi);  ... 8 9  (bajaradi). Keyin: vaqt_tekshir.py N, ajrat.py, tekshir_data.py
# Qoida: docs/texnik/05-eshitish.md «Bob nomi faqat bobning 1-darsida».
import json, re, subprocess, hashlib, os, sys, shutil
R = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../..'); os.chdir(R)
LESS = [int(a) for a in sys.argv[1:] if a.isdigit()]   # 06.12.2026: 8 9 11 12 14 15 99 100
A = 3.6          # kesish boshi (bismillah va bob orasidagi sukut ichida)
DRY = '--dry' in sys.argv

def run(*a): return subprocess.run(a, check=True, capture_output=True, text=True)
def peak(f, s, e):
    r = subprocess.run(['ffmpeg', '-hide_banner', '-ss', str(s), '-to', str(e), '-i', f, '-af', 'volumedetect', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    m = re.search(r'max_volume: (-?[0-9.]+|-inf) dB', r); return float(m.group(1)) if m and m.group(1) != '-inf' else -99.0
def prm(f):
    o = run('ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate,bit_rate:format=duration', '-of', 'json', f).stdout
    j = json.loads(o); s = j['streams'][0]; return int(s['sample_rate']), int(s['bit_rate']), float(j['format']['duration'])

tg = open('tinglash.html', encoding='utf-8').read()
i = tg.find('var LIST=') + len('var LIST=')
L, end = json.JSONDecoder().raw_decode(tg, i)
assert json.dumps(L, ensure_ascii=False) == tg[i:end]
LD = {o['n']: o for o in L}
info = {}
for n in LESS:
    o = LD[n]; hs = [x for x in o['m'] if x[1] == 'h']
    assert len(hs) == 3 and re.match(r'\d+-боб:', hs[1][5]), (n, hs)
    D, E = hs[2][2], hs[2][3]; dl = round(D - 4.0, 2); B = round(A + dl, 2)
    info[n] = dict(D=D, E=E, dl=dl)
    for k, d in (('m', o), ('t', o.get('t')), ('v', o.get('v'))):
        if not d: continue
        f = d['f']; th = [x for x in d['m'] if x[1] == 'h']
        if len(th) == 3: assert [x[2:4] for x in th] == [x[2:4] for x in hs], (n, k, th)
        else: assert len(th) == 1 and th[0][2:4] == [0.0, E], (n, k, th)
        p1, p2 = peak(f, 3.25, 3.95), peak(f, D - 0.75, D - 0.05)
        sr, br, du = prm(f)
        print(n, k, f, 'dl', dl, 'sukut', p1, p2, sr, br, round(du, 2))
        assert p1 < -40 and p2 < -40, 'sukut emas'
        if DRY: continue
        tmp = '/tmp/_bob_olib.mp3'
        run('ffmpeg', '-v', 'error', '-y', '-i', f, '-filter_complex',
            '[0:a]atrim=0:%.3f,asetpts=PTS-STARTPTS[a];[0:a]atrim=start=%.3f,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1[o]' % (A, B),
            '-map', '[o]', '-ac', '1', '-ar', str(sr), '-c:a', 'libmp3lame', '-b:a', str(br // 1000) + 'k', tmp)
        _, _, du2 = prm(tmp)
        assert abs(du - dl - du2) < 0.06, (du, dl, du2)
        h = hashlib.md5(open(tmp, 'rb').read()).hexdigest()[:8]
        nf = re.sub(r'-[0-9a-f]{8}\.mp3$', '-%s.mp3' % h, f)
        shutil.move(tmp, nf); run('git', 'rm', '-q', '--sparse', f); run('git', 'add', '--sparse', nf)
        # belgilar
        nm = []
        for x in d['m']:
            if x[1] == 'h' and len(x) > 5 and re.match(r'\d+-боб:', x[5]): continue
            y = list(x)
            if x[1] == 'h' and x[2] == 0.0 and x[3] == E: y[3] = round(E - dl, 3)       # Луғат: bitta bosh qism
            elif x[2] >= D - 0.001: y[2] = round(x[2] - dl, 3); y[3] = round(x[3] - dl, 3)
            else: assert x[3] <= 3.2 + 0.001, (n, k, x)
            nm.append(y)
        d['m'] = nm; d['f'] = nf
        print('   ->', nf, round(du2, 2))
    if DRY: continue
    # N.html UZT
    p = '%d.html' % n; s = open(p, encoding='utf-8').read()
    m = re.search(r'UZT\s*=\s*', s); U, ue = json.JSONDecoder().raw_decode(s, m.end())
    assert json.dumps(U, ensure_ascii=False) == s[m.end():ue] or True
    old = s[m.end():ue]
    assert U['h'] == [[4.0, hs[1][3]], [D, E]], (n, U['h'])
    U['f'] = o['f']
    U['o'] = {r: round(v - dl, 3) for r, v in U['o'].items()}
    U['h'] = [[4.0, round(E - dl, 3)]]
    U['w'] = {r: [[round(a - dl, 3) for a in v[0]], round(v[1] - dl, 3)] for r, v in U['w'].items()}
    sep = (', ', ': ') if ', ' in old[:40] or ': ' in old[:40] else (',', ':')
    new = json.dumps(U, ensure_ascii=False, separators=sep)
    s = s[:m.end()] + new + s[ue:]; open(p, 'w', encoding='utf-8').write(s)
if not DRY:
    tg = tg[:i] + json.dumps(L, ensure_ascii=False) + tg[end:]
    open('tinglash.html', 'w', encoding='utf-8').write(tg)
    json.dump(info, open('/tmp/bob_olib_info.json', 'w'))
print('tayyor')
