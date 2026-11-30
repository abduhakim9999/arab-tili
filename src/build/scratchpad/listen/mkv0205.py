# -*- coding: utf-8 -*-
# 2–5-darslar Луғат yo'lagi yig'ish (30.11.2026):  python3 mkv0205.py N
# 1) uNN/v/f/aXX_k (har shakl alohida, chetidagi jimlik olinadi) + 0.6 s -> uNN/v/aXX.mp3 (mkv1314.py usuli)
# 2) uNN/matn.json (lugat_yolak.py kirishi) — forms0205.py natijasi uNN/v/forms.json dan
# 3) bosh qism tmpNN/hh.wav — tinglash.html dagi Матн yo'lagi mp3 sidan (bismillah | dars raqami; mavzusiz)
# 4) lugat_yolak.py (VOC — NN.html dan), bosh qism bo'laklari Матн yo'lagidagidek (mkvy99.py usuli)
import sys, os, json, re, subprocess
H = os.path.dirname(os.path.abspath(__file__)); R = '/home/claude/arab-tili'; SP = os.path.dirname(H)
N = int(sys.argv[1]); NN = '%02d' % N
F = json.load(open(H + '/u%s/v/forms.json' % NN, encoding='utf-8'))
TR = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
      'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse')
T = H + '/tmpf' + NN; os.makedirs(T, exist_ok=True)
run = lambda a: subprocess.run(a, check=True, capture_output=True)
run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.6', T + '/s.wav'])
for o in F:
    i = o['i']; parts = []
    for k in range(len(o['f'])):
        f = H + '/u%s/v/f/a%02d_%d.mp3' % (NN, i, k); assert os.path.exists(f), f
        w = T + '/%02d_%d.wav' % (i, k)
        run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-af', TR, '-ar', '44100', '-ac', '1', w]); parts += [w, T + '/s.wav']
    lst = T + '/l%02d.txt' % i; open(lst, 'w').write(''.join("file '%s'\n" % p for p in parts[:-1]))
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ac', '1', '-b:a', '128k', H + '/u%s/v/a%02d.mp3' % (NN, i)])
    assert os.path.exists(H + '/u%s/v/u%02d.mp3' % (NN, i)), i
json.dump({'lugat': [{'i': o['i'], 'ar': ' '.join(x[0] for x in o['f']), 'uz': o['uz']} for o in F]},
          open(H + '/u%s/matn.json' % NN, 'w'), ensure_ascii=False, indent=1)
# bosh qism
s = open(R + '/tinglash.html', encoding='utf-8').read()
E = [d for d in json.loads(re.search(r'var LIST=(\[.*\]);', s).group(1)) if d['n'] == N][0]
HD = [m for m in E['m'] if m[1] == 'h']
TT = H + '/tmp' + NN; os.makedirs(TT, exist_ok=True)
run(['ffmpeg', '-v', 'error', '-y', '-i', R + '/' + E['f'], '-t', str(HD[-1][3]), '-ar', '44100', '-ac', '1', TT + '/hh.wav'])
src = open(R + '/src/build/lugat_yolak.py', encoding='utf-8').read()
src = re.sub(r"^S = '.*'$", "S = %r" % SP, src, count=1, flags=re.M)
src = src.replace("g = {}; exec(open(S + '/d%s/voc%s.py' % (N2, N2), encoding='utf-8').read(), g)",
    "s_=open('%s/%d.html',encoding='utf-8').read(); g={'VOC':json.JSONDecoder().raw_decode(s_, s_.find('var VOC=')+8)[0]}" % (R, N))
assert 'raw_decode' in src and repr(SP) in src
sys.argv = ['lugat_yolak.py', str(N)]; exec(compile(src, 'lugat_yolak.py', 'exec'))
v = json.load(open(H + '/v%d.json' % N, encoding='utf-8'))
assert v['m'][0][1] == 'h' and abs(v['m'][0][3] - HD[-1][3]) < 0.05, (v['m'][0], HD[-1])
v['m'] = HD + v['m'][1:]; json.dump(v, open(H + '/v%d.json' % N, 'w'), ensure_ascii=False)
print('bosh qism bo\'laklab:', len(HD), '| yozuv:', len(F))
