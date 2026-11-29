# 99-dars Луғат yo'lagi uchun aXX: har shakl (u99/v/f/aXX_k) — avval trim1 qoidasi (IPA klipida so'zdan keyingi
# ortiqcha nutq kesiladi), so'ng chetidagi jimlik olinadi, orasida 0.6 s sukut (mkv1112.py usuli)
import sys, os, re, subprocess, json
H = os.path.dirname(os.path.abspath(__file__)); N = '99'
F = json.load(open(H + '/u99/v/forms.json', encoding='utf-8'))
TR = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03,areverse,'
      'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse')
T = H + '/tmpf' + N; os.makedirs(T, exist_ok=True)
run = lambda a: subprocess.run(a, check=True, capture_output=True)
SEG = {'a33_0': 1, 'a65_0': 1, 'a70_3': 1}   # model «شَرْطَةٌ مَائِلَةٌ» (IPA «/» belgisi) ni ham o'qigan: so'z — 2-nutq bo'lagi
def trim1(f, o):
    e = subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=n=-40dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', e)]
    en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]
    d = float(re.search(r'Duration: 00:00:([\d.]+)', e).group(1))
    b = os.path.basename(f)[:-4]
    if b in SEG:
        k = SEG[b]; a, z = en[k - 1] - 0.05, st[k] + 0.05
        run(['ffmpeg','-v','error','-y','-i',f,'-ss',str(a),'-to',str(z),o]); print(b, 'bo\'lak', k, round(a,2), round(z,2)); return o
    for s, t in zip(st, en):
        if s > 0.3 and d - t > 0.25:
            run(['ffmpeg','-v','error','-y','-i',f,'-t',str(s + 0.05),o]); print(os.path.basename(f), round(d,2), '->', round(s+0.05,2)); return o
    return f
run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', '0.6', T + '/s.wav'])
for o in F:
    i = o['i']; parts = []
    for k in range(len(o['f'])):
        f = H + '/u99/v/f/a%02d_%d.mp3' % (i, k); assert os.path.exists(f), f
        f = trim1(f, T + '/t%02d_%d.mp3' % (i, k))
        w = T + '/%02d_%d.wav' % (i, k)
        run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-af', TR, '-ar', '44100', '-ac', '1', w]); parts += [w, T + '/s.wav']
    parts = parts[:-1]
    lst = T + '/l%02d.txt' % i; open(lst, 'w').write(''.join("file '%s'\n" % p for p in parts))
    run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ac', '1', '-b:a', '128k', H + '/u99/v/a%02d.mp3' % i])
print(N, len(F), 'ta yozuv')
