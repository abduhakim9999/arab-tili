# 6-dars raqami — vaqf bilan (28.12.2026; foydalanuvchi: «Bunday xatolar bo'lmasin»): eski klip (Mehdi) oxiri harakat bilan o'qilgan edi — «السَّادِسُو».
# Yangi: Abdullah, eleven_v4, «اَلدَّرْسُ السَّادِسْ.» → H6ar.mp3 (22 kredit, 2 nusxadan 1-si). 91-dars raqami: «ن» dan keyingi ortiqcha tovush (na) kesildi — pulsiz.
# Ishlatish (repo ildizidan): python3 src/build/scratchpad/hdr/mk_h6.py. Vaqtlar siljimaydi; faqat 6-dars HDR oxiri 4.75 → 4.85 (yangi klip uzunroq).
import sys, glob, json, re
sys.path.insert(0, 'src/build/scratchpad/hdr'); import mk_h3 as K
K.KLIP = 'H6ar.mp3'; K.BOOST = 0.0; K.UNLI = 1.06
M = {}; g = lambda p: glob.glob(p + '-????????.mp3')[0]
for tr, a, b, on in (('a6', 3.25, 5.12, 3.42), ('l6', 4.02, 5.98, 4.22), ('t6', 3.25, 5.18, 3.42), ('v6', 3.25, 5.18, 3.42)): K.yoz(M, g(tr), K.almash(g(tr), a, b, on))
K.yoz(M, g('a91'), K.almash(g('a91'), 5.70, 6.40, 0, kes=5.82))
h = K.S + '/hdr/h6.mp3'                       # manba 4.75 s da tugaydi — oxiriga sukut qo'shiladi, keyin klip
K.subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', h, '-af', 'apad=whole_dur=5.1', '-ac', '1', '-b:a', '64k', '/tmp/_h6.mp3'], check=True); open(h, 'wb').write(open('/tmp/_h6.mp3', 'rb').read())
for f, a, b, on in (('/hdr/h6.mp3', 3.25, 5.05, 3.42), ('/listen/l6.mp3', 4.02, 5.98, 4.22), ('/listen/v6.mp3', 3.25, 5.18, 3.42)):
    N = K.almash(K.S + f, a, b, on); open(K.S + f, 'wb').write(N)
print(M, K.T.almashtir(M), 'faylda havola yangilandi')
for p in ('6.html', 'ru6.html'):
    s = open(p, encoding='utf-8', newline='').read(); i = s.index('HDR={'); j = s.index('</script>', i); h = s[i:j]; assert h.count('4.75') == 2, h[:200]
    open(p, 'w', encoding='utf-8', newline='').write(s[:i] + h.replace('4.75', '4.85') + s[j:])
p = K.S + '/hdr/hcfg.json'; c = json.load(open(p)); c['6'] = [3.2, 4.85, 4.85]; json.dump(c, open(p, 'w'))
