#!/usr/bin/env python3
"""«tayyor» tizimi — chatlar parallel ishlaydi, hech bir ish joylashdan qolib ketmaydi
(05.12.2026, foydalanuvchi: «2 ta 3 ta ish qilinsa qolib ketmasin joylashdan»; batafsil — docs/texnik/01-sayt-joylash.md «tayyor tizimi»).

Tarmoqlar: main — sayt (faqat «joyla»); tayyor — joylanishini kutayotgan HAMMA tayyor ish (bitta tarmoq);
ish/<nom> — bitta chatning ishi; ish-belgi — ISHLAR.md (ishlar ro'yxati) va WORKING.txt (band-belgi).

Chat (repo ildizidan):
  python3 src/build/ish.py boshla NOM "nima" [--fayl 100.html,data/] [--ustida BOSHQA] [--malumot] [--ochish 99.html#g15]
        ro'yxatga «ishda» + ish/NOM tarmog'i (origin/tayyor dan; --ustida — boshqa chatning ish/BOSHQA ustidan).
        Chiqqan ro'yxatda shu ish yoki shu fayl boshqa chatda bo'lsa — foydalanuvchiga ayt.
  python3 src/build/ish.py saqla ["xabar"] [--ochish M]   har muhim qadamdan keyin: commit + ish/NOM ga push (sessiya uzilsa ham ish qoladi)
  python3 src/build/ish.py qosh ["xabar"] [--ochish M]    tugadi: docs/yangi/NOM.md shart; tayyor bilan birlashtirib tayyor ga push, ro'yxatda «tayyor»
        --ochish — ko'rish havolasi ochadigan joy (09.12.2026, foydalanuvchi: «aynan shu to'g'irlangan oyna ochiladigan qilsa»):
        sahifa + sahifa biladigan # yoki ?, masalan 99.html#g15 (15-gap — data-i / sinxron kaliti), 99.html#t2 («Луғат»), sarf.html#…, soat.html#d3, tinglash.html?d=99.
        «Belgi» ustunida «ochish: M» bo'lib turadi; berilmasa — --fayl dagi birinchi .html; foydalanuvchiga shu havola beriladi.
  python3 src/build/ish.py ochish M [NOM]     faqat joyni yozadi (NOM — boshqa, masalan tayyor turgan ish; sukut — joriy ish)
  python3 src/build/ish.py holat NOM ishda|tayyor|patch|tashlandi ["izoh"]
  python3 src/build/ish.py royxat
«joyla» (joyla skilli):
  python3 src/build/ish.py joyla-boshla       origin/tayyor uchini (S) va «tayyor» ishlarni eslab qoladi — birlashtirishdan OLDIN
  python3 src/build/ish.py yigish             docs/yangi/*.md → CLAUDE.md «Oxirgi qilinganlar» (3 ta) + docs/tarix.md
  python3 src/build/ish.py yangila            deploy.sh dan keyin: ro'yxatda «joylandi vN», tayyor ← main (sinx)
  python3 src/build/ish.py sinx [--bajarildi] sinx qolib ketgan bo'lsa (qo'lda hal qilingach — --bajarildi)
Band-belgi (lock.sh shuni chaqiradi):  python3 src/build/ish.py belgi check|on|off ["izoh"]
"""
import datetime
import glob
import os
import re
import subprocess
import sys
import tempfile
import time

TZ = datetime.timezone(datetime.timedelta(hours=5))
FAOL = ('ishda', 'tayyor', 'patch')
HOLATLAR = FAOL + ('tashlandi',)
IMZO = os.environ.get('CLAUDE_IMZO', 'Co-Authored-By: Claude <noreply@anthropic.com>')
KORISH = 'https://abduhakim9999.github.io/arab-tili/tayyor/'
KALIT = ('nom', 'holat', 'sana', 'nima', 'fayl', 'belgi')
USTUN = ('Ish', 'Holat', 'Sana', 'Nima', 'Fayllar', 'Belgi')
SARLAVHA = ("# Ishlar ro'yxati\n\n"
            "`python3 src/build/ish.py` yozadi — qo'lda tahrir qilinmaydi (docs/texnik/01-sayt-joylash.md «tayyor tizimi»).\n"
            "Holat: **ishda** — chat ishlayapti (`ish/<nom>`); **tayyor** — `tayyor` tarmog'ida, «joyla»ni kutyapti; "
            "**patch** — repoga yozolmagan chat, claude.ai loyihasida `claude/patch-<nom>.md`; **joylandi vN**; **tashlandi**.\n\n")


# ---------- git ----------
def run(*a, inp=None, env=None):
    return subprocess.run(('git',) + a, capture_output=True, text=True, input=inp, env=env)


def g(*a, inp=None, env=None):
    p = run(*a, inp=inp, env=env)
    if p.returncode:
        die('git %s\n%s' % (' '.join(a), (p.stderr or p.stdout).strip()))
    return p.stdout.strip()


def die(m, kod=1):
    print("TO'XTA: " + m)
    sys.exit(kod)


def bor(ref):
    return run('rev-parse', '-q', '--verify', ref + '^{commit}').returncode == 0


def ol(nom, depth=50):
    """origin/<nom> ni yangilaydi (sayoz klonda — depth bilan). Tarmoq yo'q bo'lsa False."""
    a = ['fetch', '-q']
    if g('rev-parse', '--is-shallow-repository') == 'true':
        a.append('--depth=%d' % depth)
    return run(*(a + ['origin', '+refs/heads/%s:refs/remotes/origin/%s' % (nom, nom)])).returncode == 0


def asos_bor(a, b, tarmoq):
    """a va b ning umumiy ajdodi topilmasa (sayoz klon), tarmoq tarixini chuqurlashtiradi."""
    for d in (300, 2000, 20000):
        if run('merge-base', a, b).returncode == 0:
            return
        ol(tarmoq, d)
    if run('merge-base', a, b).returncode:
        die("%s va %s ning umumiy ajdodi topilmadi (sayoz klon)" % (a, b))


def push(sha, ref):
    return run('-c', 'push.negotiate=true', 'push', '-q', 'origin', '%s:refs/heads/%s' % (sha, ref))


def gitdir(f):
    return os.path.join(g('rev-parse', '--absolute-git-dir'), f)


def hozir():
    return datetime.datetime.now(TZ).strftime('%d.%m.%Y %H:%M')


def kun(s):
    try:
        t = datetime.datetime.strptime(s, '%d.%m.%Y %H:%M').replace(tzinfo=TZ)
        return (datetime.datetime.now(TZ) - t).total_seconds() / 86400
    except ValueError:
        return 0


# ---------- ish-belgi (ISHLAR.md, WORKING.txt) ----------
def belgi_oqi(f):
    p = run('show', 'origin/ish-belgi:' + f)
    return p.stdout if p.returncode == 0 else None


def belgi_yoz(fn, xabar):
    """fn(oqi) -> {fayl: matn yoki None (o'chirish)} yoki None (o'zgarish yo'q). Rad etilsa — qayta o'qib qayta yozadi (majburiy push yo'q)."""
    for t in range(6):
        if not ol('ish-belgi', 1):
            die("origin/ish-belgi olinmadi")
        asos = g('rev-parse', 'origin/ish-belgi')
        ozg = fn(belgi_oqi)
        if not ozg:
            return False
        idx = tempfile.mktemp()
        env = dict(os.environ, GIT_INDEX_FILE=idx)
        try:
            g('read-tree', asos, env=env)
            for f, matn in ozg.items():
                if matn is None:
                    g('update-index', '--force-remove', f, env=env)
                else:
                    b = g('hash-object', '-w', '--stdin', inp=matn)
                    g('update-index', '--add', '--cacheinfo', '100644,%s,%s' % (b, f), env=env)
            tree = g('write-tree', env=env)
        finally:
            if os.path.exists(idx):
                os.remove(idx)
        c = g('commit-tree', tree, '-p', asos, '-m', xabar)
        if push(c, 'ish-belgi').returncode == 0:
            return True
        time.sleep(1 + t)
    die("ish-belgi ga yozib bo'lmadi (6 marta rad etildi)")


def royxat_ajrat(t):
    b = dict(v='—', sana='—', s='—', sinx='—')
    m = re.search(r'Oxirgi joylash: (\S+) · (.+?) · tayyor (\S+) · sinx: (\S+)', t or '')
    if m:
        b = dict(v=m[1], sana=m[2], s=m[3], sinx=m[4])
    q = []
    for l in (t or '').splitlines():
        if l.startswith('| ') and not l.startswith('| Ish |'):
            c = [x.strip() for x in l.strip().strip('|').split('|')]
            if len(c) >= 6:
                q.append({k: ('' if v == '—' else v) for k, v in zip(KALIT, c)})
    return b, q


def royxat_matn(b, q):
    tr = {'ishda': 0, 'patch': 1, 'tayyor': 2}

    def kalit(r):
        try:
            d = datetime.datetime.strptime(r['sana'], '%d.%m.%Y %H:%M')
        except ValueError:
            d = datetime.datetime.min
        return (tr.get(r['holat'], 3), d)
    s = SARLAVHA + 'Oxirgi joylash: %s · %s · tayyor %s · sinx: %s\n\n' % (b['v'], b['sana'], b['s'], b['sinx'])
    s += '| ' + ' | '.join(USTUN) + ' |\n|' + '---|' * len(USTUN) + '\n'
    for r in sorted(q, key=kalit):
        s += '| ' + ' | '.join((r.get(k) or '—').replace('|', '/').replace('\n', ' ') for k in KALIT) + ' |\n'
    return s


def royxat_oqi():
    ol('ish-belgi', 1)
    return royxat_ajrat(belgi_oqi('ISHLAR.md'))


def royxat_yoz(fn, xabar):
    """fn(b, q) ro'yxatni o'zgartiradi; False qaytarsa — yozilmaydi."""
    def f(oqi):
        b, q = royxat_ajrat(oqi('ISHLAR.md'))
        if fn(b, q) is False:
            return None
        return {'ISHLAR.md': royxat_matn(b, q)}
    return belgi_yoz(f, xabar)


def toping(q, nom):
    return next((r for r in q if r['nom'] == nom), None)


def ustida(r):
    m = re.search(r'ustida: ([a-z0-9-]+)', (r or {}).get('belgi', ''))
    return m and m[1]


OCHISH = re.compile(r'[A-Za-z0-9_.-]+\.html([?#][^\s;|]*)?')


def ochish_ol(r):
    """ko'rish havolasi ochadigan joy: «ochish: M» belgisi, bo'lmasa --fayl dagi birinchi .html (09.12.2026)."""
    m = re.search(r'(?:^|; )ochish: (\S+)', (r or {}).get('belgi', ''))
    if m:
        return m[1]
    return next((x for x in ((r or {}).get('fayl', '')).split(', ') if OCHISH.fullmatch(x)), '')


def ochish_tekshir(m):
    if m and not OCHISH.fullmatch(m):
        die("--ochish «%s» — sahifa nomi bilan bo'lsin (masalan 99.html#g15, sarf.html#b1, tinglash.html?d=99)" % m)
    return m


def ochish_belgi(r, m):
    bl = [x for x in (r.get('belgi', '') or '').split('; ') if x and not x.startswith('ochish:')]
    r['belgi'] = '; '.join(bl + ['ochish: ' + m])


def ochish_yoz(nom, m):
    def f(b, q):
        r = toping(q, nom)
        if not r:
            return False
        ochish_belgi(r, m)
    royxat_yoz(f, 'ochish: %s %s' % (nom, m))


def havola(nom, r=None):
    if r is None:
        r = toping(royxat_oqi()[1], nom)
    return KORISH + nom + '/' + ochish_ol(r)


def royxat_chiqar(b, q, faqat_faol=True):
    print('Oxirgi joylash: %s · %s · sinx: %s' % (b['v'], b['sana'], b['sinx']))
    if b['sinx'] == 'kutilmoqda':
        print("  DIQQAT: oxirgi joylashdan keyin tayyor ← main sinxi qolgan — python3 src/build/ish.py sinx")
    n = 0
    for r in q:
        if faqat_faol and r['holat'] not in FAOL:
            continue
        n += 1
        k = kun(r['sana'])
        eski = '  ← ESKI (%d kun) — tugaganmi yoki tashlanganmi?' % k if r['holat'] == 'ishda' and k > 3 else ''
        print('  [%s] %s — %s (%s)%s%s%s' % (r['holat'], r['nom'], r['nima'] or '?', r['sana'],
                                            '; fayllar: ' + r['fayl'] if r['fayl'] else '',
                                            '; ' + r['belgi'] if r['belgi'] else '', eski))
    if not n:
        print('  faol ish yo\'q')


# ---------- band-belgi ----------
def belgi(cmd, izoh):
    if cmd == 'check':
        ol('ish-belgi', 1)
        t = belgi_oqi('WORKING.txt')
        if t:
            l = (t.splitlines() + ['', ''])[:2]
            try:
                otdi = time.time() - int(l[0])
            except ValueError:
                otdi = 0
            if otdi < 10800:
                print("BAND: %s (%d daqiqa oldin) — faqat joyla/sinov kutadi; o'z ish/<nom> tarmog'ingda ishlayver" % (l[1], otdi // 60))
                sys.exit(1)
        print("BO'SH")
    elif cmd == 'on':
        belgi_yoz(lambda o: {'WORKING.txt': '%d\n%s\n' % (time.time(), izoh or 'ish')}, 'ish boshlandi: ' + (izoh or 'ish'))
        print("belgi qo'yildi")
    elif cmd == 'off':
        belgi_yoz(lambda o: {'WORKING.txt': None} if o('WORKING.txt') is not None else None, 'ish tugadi')
        print('belgi olindi')
    else:
        die('belgi check|on|off')


# ---------- chat ----------
def joriy_nom():
    br = g('branch', '--show-current')
    if not br.startswith('ish/'):
        die("ish/<nom> tarmog'ida emassiz (hozir: %s) — avval: python3 src/build/ish.py boshla <nom> \"nima\"" % (br or 'detached'))
    return br[4:]


def ustma_ust(a, b):
    a, b = a.rstrip('/'), b.rstrip('/')
    return a == b or a.startswith(b + '/') or b.startswith(a + '/')


def boshla(nom, nima, fayl, ust, malumot, ochish=None):
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]*', nom):
        die("nom faqat kichik lotin harf, raqam va «-» (masalan 101-dars, sarf-tur)")
    br = g('branch', '--show-current')
    if br != 'ish/' + nom:
        manba = 'ish/' + ust if ust else 'tayyor'
        if run('rev-parse', '-q', '--verify', 'refs/heads/ish/' + nom).returncode == 0:
            g('switch', 'ish/' + nom)
        elif ol('ish/' + nom):
            g('switch', '-c', 'ish/' + nom, 'origin/ish/' + nom)
            print('davom: ish/%s (oldingi sessiya saqlagan joydan)' % nom)
        else:
            if not ol(manba):
                die("origin/%s yo'q" % manba)
            g('switch', '-c', 'ish/' + nom, 'origin/' + manba)
    fl = [x.strip() for x in (fayl or '').split(',') if x.strip()]
    ogoh = []

    def f(b, q):
        ogoh.clear()
        for r in q:
            if r['nom'] == nom or r['holat'] not in ('ishda', 'patch'):   # «tayyor»lari bu ishning asosida bor
                continue
            uf = [x for x in fl for y in r['fayl'].split(', ') if y and ustma_ust(x, y)]
            if uf:
                ogoh.append('%s [%s] ham shu fayllarda: %s' % (r['nom'], r['holat'], ', '.join(sorted(set(uf)))))
        r = toping(q, nom)
        bl = [x for x in ((r or {}).get('belgi', '').split('; ')) if x and not x.startswith('ustida:') and x != 'malumot']
        if ust:
            bl.insert(0, 'ustida: ' + ust)
        elif ustida(r):
            bl.insert(0, 'ustida: ' + ustida(r))
        if malumot or 'malumot' in (r or {}).get('belgi', ''):
            bl.append('malumot')
        yangi = dict(nom=nom, holat='ishda', sana=hozir(), nima=nima or (r or {}).get('nima', ''),
                     fayl=', '.join(fl) if fl else (r or {}).get('fayl', ''), belgi='; '.join(bl))
        if ochish:
            ochish_belgi(yangi, ochish)
        if r:
            r.update(yangi)
        else:
            q.append(yangi)
    royxat_yoz(f, 'boshlandi: ' + nom)
    print('ish/%s — ro\'yxatda «ishda»' % nom)
    for o in ogoh:
        print('  DIQQAT: ' + o)
    b, q = royxat_oqi()
    royxat_chiqar(b, q)
    print("Ko'rish havolasi (saqla dan 1–2 daqiqa keyin): %s%s" % (havola(nom, toping(q, nom)),
          '' if ochish_ol(toping(q, nom)) else "  ← bosh sahifa; o'zgargan joy ochilsin: --ochish 99.html#g15"))
    print("Ro'yxatda shu ishning o'zi (boshqa nom bilan) bo'lsa — foydalanuvchiga ayt. Har muhim qadamdan keyin: python3 src/build/ish.py saqla")


def saqla(xabar, chiqar=True, ochish=None):
    nom = joriy_nom()
    if ochish:
        ochish_yoz(nom, ochish)   # push dan oldin — korish.yml yangi joyni o'qisin
    if os.path.exists(gitdir('MERGE_HEAD')):
        die("birlashtirish tugamagan — to'qnashuvni hal qilib `git add --sparse -A && git commit --no-edit`, keyin qayta")
    g('add', '--sparse', '-A')
    if run('diff', '--cached', '--quiet').returncode:
        g('commit', '-q', '-m', xabar or 'saqlandi: ' + nom, '-m', IMZO)
    p = push('HEAD', 'ish/' + nom)
    if p.returncode:
        die("ish/%s ga push bo'lmadi — boshqa sessiya shu nomda yozganmi?\n%s" % (nom, p.stderr.strip()))
    if chiqar:
        print('saqlandi: ish/%s %s — ko\'rish (1–2 daqiqada): %s' % (nom, g('rev-parse', '--short', 'HEAD'), havola(nom)))
    return nom


def qosh(xabar, majburiy, ochish=None):
    nom = joriy_nom()
    root = g('rev-parse', '--show-toplevel')
    if not os.path.exists(os.path.join(root, 'docs/yangi/%s.md' % nom)):
        die("docs/yangi/%s.md yo'q — qilingan ishning yozuvi (CLAUDE.md «Oxirgi qilinganlar» o'rniga; namuna — docs/yangi/README.md)" % nom, 2)
    if ochish:
        ochish_yoz(nom, ochish)
    b, q = royxat_oqi()
    u = ustida(toping(q, nom))
    if u and not majburiy:
        ru = toping(q, u)
        if ru and ru['holat'] == 'ishda':
            die("bu ish ish/%s ustida qurilgan, u hali «ishda» — qo'shilsa uning chala ishi ham tayyor ga kiradi. "
                "O'sha chat tugatsin yoki foydalanuvchi aytsa: qosh --majburiy" % u, 3)
    saqla(xabar or 'tayyor: ' + nom, chiqar=False)
    for t in range(4):
        if not ol('tayyor'):
            die("origin/tayyor yo'q")
        asos_bor('HEAD', 'origin/tayyor', 'tayyor')
        if run('merge-base', '--is-ancestor', 'origin/tayyor', 'HEAD').returncode:
            mb = g('merge-base', 'HEAD', 'origin/tayyor')
            meniki = set(g('diff', '--name-only', mb, 'HEAD').split())
            ularniki = set(g('diff', '--name-only', mb, 'origin/tayyor').split())
            p = run('merge', '--no-edit', '-m', 'tayyor bilan birlashtirildi: ' + nom, 'origin/tayyor')
            if p.returncode:
                uf = g('diff', '--name-only', '--diff-filter=U')
                die("tayyor bilan to'qnashuv (boshqa chat ham o'zgartirgan):\n%s\n"
                    "IKKALA o'zgarish saqlanadi (docs/texnik/01-sayt-joylash.md «Joylashda umumiy fayllar»: data/*.json — "
                    "`python3 src/build/ajrat.py`; src/build/idlar.json — ikkala kalit). Keyin: "
                    "git add --sparse -A && git commit --no-edit && python3 src/build/ish.py qosh" % (uf or p.stdout.strip()), 2)
            ikki = sorted(x for x in meniki & ularniki if x.startswith('data/') or x == 'src/build/idlar.json')
            if ikki:
                push('HEAD', 'ish/' + nom)
                die("data/ ikkala tomonda o'zgargan (%s) — `python3 src/build/ajrat.py` va `python3 src/build/tekshir_data.py`, "
                    "keyin: python3 src/build/ish.py saqla && python3 src/build/ish.py qosh" % ', '.join(ikki), 2)
        if push('HEAD', 'tayyor').returncode == 0:
            break
        print('tayyor ga push rad etildi (boshqa chat qo\'shdi) — qayta: %d' % (t + 1))
        time.sleep(2)
    else:
        die("tayyor ga qo'shib bo'lmadi (4 marta)")
    push('HEAD', 'ish/' + nom)

    def f(b, q):
        r = toping(q, nom)
        if r:
            r.update(holat='tayyor', sana=hozir())
        else:
            q.append(dict(nom=nom, holat='tayyor', sana=hozir(), nima=xabar or '', fayl='', belgi=''))
    royxat_yoz(f, 'tayyor: ' + nom)
    r = toping(royxat_oqi()[1], nom)
    print("tayyor ga qo'shildi: %s %s — ro'yxatda «tayyor»; «joyla»ni kutadi.\nKo'rish (1–2 daqiqada): %s ; hammasi birga: %shammasi/%s\n"
          "Foydalanuvchiga shu havola beriladi (o'zgargan joy ochiladi; kod va yo'riqnoma ko'rishda chiqmaydi)."
          % (nom, g('rev-parse', '--short', 'HEAD'), havola(nom, r), KORISH, ochish_ol(r)))


def holat(nom, h, izoh):
    if h not in HOLATLAR:
        die('holat: ' + '|'.join(HOLATLAR))
    topildi = []

    def f(b, q):
        r = toping(q, nom)
        if not r:
            if h == 'patch':
                q.append(dict(nom=nom, holat=h, sana=hozir(), nima=izoh or '', fayl='', belgi='claude/patch-%s.md' % nom))
                topildi.append(1)
                return
            return False
        r.update(holat=h, sana=hozir())
        if izoh:
            r['belgi'] = '; '.join(x for x in (r['belgi'], izoh) if x)
        topildi.append(1)
    royxat_yoz(f, '%s: %s' % (h, nom))
    print('%s → %s' % (nom, h) if topildi else "ro'yxatda %s yo'q" % nom)


# ---------- joyla ----------
def joyla_boshla():
    if not bor('origin/tayyor'):
        die("origin/tayyor yo'q — avval: git fetch origin +refs/heads/tayyor:refs/remotes/origin/tayyor")
    b, q = royxat_oqi()
    if b['sinx'] == 'kutilmoqda':
        die("oldingi joylashdan keyin tayyor ← main sinxi qolgan: avval python3 src/build/ish.py sinx, keyin qaytadan fetch va joyla-boshla", 3)
    s = g('rev-parse', 'origin/tayyor')
    ishlar = [r['nom'] for r in q if r['holat'] == 'tayyor']
    open(gitdir('joyla-tayyor'), 'w').write(s + '\n')
    open(gitdir('joyla-ishlar'), 'w').write('\n'.join(ishlar) + '\n')
    farq = bor('origin/main') and g('rev-parse', 'origin/tayyor^{tree}') != g('rev-parse', 'origin/main^{tree}')
    print('tayyor uchi: %s — %s' % (s[:10], "joylanadigan o'zgarish BOR" if farq else "main bilan bir xil (yangi ish yo'q)"))
    royxat_chiqar(b, q)
    for r in q:
        if r['holat'] == 'ishda':
            print('  SO\'RA: «%s» hali ishda — kutamizmi yoki usiz joylaymizmi? (u tayyor ga qo\'shilmagan, joylashga kirmaydi)' % r['nom'])
        if r['holat'] == 'patch':
            print('  PATCH: «%s» — claude.ai loyihasidagi claude/patch-%s.md ni qo\'llash kerak (repoga yozolmagan chat)' % (r['nom'], r['nom']))
        if r['holat'] == 'tayyor' and 'malumot' in r['belgi']:
            print("  MA'LUMOT: «%s» o'quvchi ma'lumoti tuzilishini o'zgartiradi — eski natijalar buzilmasligini alohida tekshir" % r['nom'])


def yigish():
    root = g('rev-parse', '--show-toplevel')
    fr = [p for p in sorted(glob.glob(os.path.join(root, 'docs/yangi/*.md'))) if not p.endswith('/README.md')]
    if not fr:
        print("docs/yangi da yozuv yo'q")
        return
    sana = datetime.datetime.now(TZ).strftime('%d.%m.%Y')

    def vaqt(p):
        t = run('log', '-1', '--format=%ct', '--diff-filter=A', 'origin/tayyor', '--', os.path.relpath(p, root)).stdout.strip()
        return int(t or 0)
    yangi = []
    for p in sorted(fr, key=vaqt, reverse=True):
        nom = os.path.basename(p)[:-3]
        t = re.sub(r'^-\s*', '', ' '.join(open(p, encoding='utf-8').read().split()))
        belgi = '**saytda** — %s, «joyla»' % sana
        if '`ish/%s`' % nom in t:
            t = t.replace('`ish/%s`' % nom, '`ish/%s`, %s' % (nom, belgi), 1)
        elif re.match(r'\*\*.+?\*\*\s*\(', t):
            t = re.sub(r'^(\*\*.+?\*\*\s*\()', r'\1%s; ' % belgi, t, count=1)
        else:
            t = re.sub(r'^(\*\*.+?\*\*)', r'\1 (%s)' % belgi, t, count=1)
        yangi.append('  - ' + t)
    cf = os.path.join(root, 'CLAUDE.md')
    L = open(cf, encoding='utf-8').read().split('\n')
    i = next((k for k, l in enumerate(L) if l.startswith('- Oxirgi qilinganlar')), None)
    if i is None:
        die("CLAUDE.md da «- Oxirgi qilinganlar» qatori topilmadi")
    j, eski = i + 1, []
    while j < len(L) and (L[j].startswith('  - ') or (L[j].startswith('    ') and eski)):
        if L[j].startswith('  - '):
            eski.append(L[j])
        else:
            eski[-1] += '\n' + L[j]
        j += 1
    hammasi = yangi + eski
    L[i + 1:j] = hammasi[:3]
    open(cf, 'w', encoding='utf-8').write('\n'.join(L))
    kochdi = hammasi[3:]
    if kochdi:
        tf = os.path.join(root, 'docs/tarix.md')
        T = open(tf, encoding='utf-8').read().split('\n')
        k = next((n for n, l in enumerate(T) if l.startswith('- (')), len(T))
        T[k:k] = ["- (%s, CLAUDE.md dan ko'chdi):" % sana] + kochdi
        open(tf, 'w', encoding='utf-8').write('\n'.join(T))
    g('rm', '-q', '-f', '--sparse', *[os.path.relpath(p, root) for p in fr])
    g('add', '--sparse', 'CLAUDE.md', 'docs/tarix.md')
    print('yigish: %d yozuv CLAUDE.md ga, %d ta eski yozuv docs/tarix.md ga; docs/yangi tozalandi' % (len(yangi), len(kochdi)))


def yangila():
    try:
        s = open(gitdir('joyla-tayyor')).read().strip()
        ishlar = set(open(gitdir('joyla-ishlar')).read().split())
    except OSError:
        die("joyla-boshla yozuvi yo'q (.git/joyla-tayyor) — «joyla» shu sessiyada joyla-boshla bilan boshlanmagan")
    ol('main')
    m = re.search(r"arab-tili-v(\d+)", g('show', 'origin/main:sw.js'))
    v = 'v' + (m[1] if m else '?')
    sana = hozir()

    def f(b, q):
        q[:] = [r for r in q if not (r['holat'].startswith('joylandi') or r['holat'] == 'tashlandi')]
        for r in q:
            if r['nom'] in ishlar and r['holat'] == 'tayyor':
                r.update(holat='joylandi ' + v, sana=sana)
        b.update(v=v, sana=sana, s=s, sinx='kutilmoqda')
    royxat_yoz(f, 'joylandi ' + v)
    print("ro'yxat: %d ish «joylandi %s»" % (len(ishlar), v))
    sinx(s, v)
    # teg qo'yilmaydi — sessiya teg push qila olmaydi (proksi 403, 05.12.2026); eski versiya — main'dagi o'sha «Joyla: …» commit'i
    print('eski versiyaga qaytish kerak bo\'lsa: %s commit — %s' % (v, g('rev-parse', '--short', 'origin/main')))


def sinx(s=None, v=None, bajarildi=False):
    """tayyor ← main: tayyor dagi yangi ishlar (S dan keyingi) + joylashda main ga qo'shilganlar (versiya, yozuvlar, eski tayyor-*).
    main ga ishlar squash bilan tushadi — oddiy `git merge main` S dagi o'zgarishni qayta solishtirib, keyingi ishlar bilan
    soxta to'qnashuv beradi; shuning uchun asos sifatida aynan S olinadi (merge-tree --merge-base)."""
    b, q = royxat_oqi()
    s, v = s or b['s'], v or b['v']

    def belgila(bb, qq):
        if bb['sinx'] == 'bajarildi':
            return False
        bb['sinx'] = 'bajarildi'
    if bajarildi:
        royxat_yoz(belgila, 'sinx bajarildi')
        print('sinx: bajarildi deb belgilandi')
        return
    if not re.fullmatch(r'[0-9a-f]{40}', s or ''):
        die("ro'yxatda oxirgi joylashning tayyor uchi (S) yo'q")
    for t in range(4):
        ol('main')
        ol('tayyor')
        d = 300
        while run('cat-file', '-e', s + '^{commit}').returncode:
            if d > 20000:
                die('S (%s) olinmadi' % s[:10])
            ol('tayyor', d)
            d *= 6
        p = run('merge-tree', '--write-tree', '--name-only', '--merge-base=' + s, 'origin/tayyor', 'origin/main')
        if p.returncode == 1:
            uf = [x for x in p.stdout.split('\n\n')[0].splitlines()[1:] if x]
            die("tayyor ← main to'qnashuv: %s\nQo'lda (ikkala o'zgarish saqlanadi):\n"
                "  git checkout -B tsinx origin/tayyor && git merge --no-commit -s ours origin/main\n"
                "  git diff %s origin/main | git apply -3   # joylashda qo'shilganlar\n"
                "  # to'qnashuvni hal qil → git add --sparse -A && git commit --no-edit\n"
                "  git push origin HEAD:tayyor && python3 src/build/ish.py sinx --bajarildi" % (', '.join(uf), s[:10]), 2)
        if p.returncode:
            die('merge-tree: ' + p.stderr.strip())
        tree = p.stdout.splitlines()[0]
        if run('merge-base', '--is-ancestor', 'origin/main', 'origin/tayyor').returncode == 0:
            royxat_yoz(belgila, 'sinx bajarildi')
            print('sinx: tayyor allaqachon main ni o\'z ichiga oladi')
            return
        c = g('commit-tree', tree, '-p', 'origin/tayyor', '-p', 'origin/main', '-m', 'tayyor ← main (%s)' % v, '-m', IMZO)
        if push(c, 'tayyor').returncode == 0:
            royxat_yoz(belgila, 'sinx bajarildi')
            print('sinx: tayyor ← main (%s) — %s' % (v, c[:10]))
            return
        time.sleep(2)
    die("sinx: tayyor ga push bo'lmadi")


def main():
    a = sys.argv[1:]
    if not a or a[0] in ('-h', '--help'):
        print(__doc__)
        return
    k, a = a[0], a[1:]

    def opt(n, flag=False):
        if n in a:
            i = a.index(n)
            if flag:
                a.pop(i)
                return True
            v = a[i + 1] if i + 1 < len(a) else ''
            del a[i:i + 2]
            return v
        return False if flag else None
    if k == 'boshla':
        fayl, ust, mal, och = opt('--fayl'), opt('--ustida'), opt('--malumot', True), ochish_tekshir(opt('--ochish'))
        if not a:
            die('boshla NOM "nima" [--fayl ...] [--ustida X] [--malumot] [--ochish 99.html#g15]')
        boshla(a[0], a[1] if len(a) > 1 else '', fayl, ust, mal, och)
    elif k == 'saqla':
        och = ochish_tekshir(opt('--ochish'))
        saqla(a[0] if a else '', ochish=och)
    elif k == 'qosh':
        mj, och = opt('--majburiy', True), ochish_tekshir(opt('--ochish'))
        qosh(a[0] if a else '', mj, och)
    elif k == 'ochish':
        if not a:
            die('ochish M [NOM]  (masalan: ochish 99.html#g15)')
        nom = a[1] if len(a) > 1 else joriy_nom()
        ochish_yoz(nom, ochish_tekshir(a[0]))
        print("%s — ko'rish havolasi: %s" % (nom, havola(nom)))
    elif k == 'holat':
        if len(a) < 2:
            die('holat NOM HOLAT ["izoh"]')
        holat(a[0], a[1], a[2] if len(a) > 2 else '')
    elif k == 'royxat':
        b, q = royxat_oqi()
        royxat_chiqar(b, q, faqat_faol='--hammasi' not in a)
    elif k == 'belgi':
        belgi(a[0] if a else '', a[1] if len(a) > 1 else '')
    elif k == 'joyla-boshla':
        joyla_boshla()
    elif k == 'yigish':
        yigish()
    elif k == 'yangila':
        yangila()
    elif k == 'sinx':
        sinx(bajarildi='--bajarildi' in a)
    else:
        die("noma'lum buyruq: %s (yordam: python3 src/build/ish.py --help)" % k)


if __name__ == '__main__':
    main()
