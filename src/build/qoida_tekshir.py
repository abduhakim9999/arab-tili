#!/usr/bin/env python3
"""Eskirgan qoida iboralarini qidiradi (docs/qoidalar/README.md «Qaror yozish tartibi», 28.11.2026).

    python3 src/build/qoida_tekshir.py [qo'shimcha fayl ...]

Ro'yxat — docs/qoidalar/eskirgan.txt (eski ibora<TAB>to'g'ri joy; «re:» — regex).
Qidiradi: docs/**/*.md (tarix.md dan tashqari), CLAUDE.md, src/build/README.md, sessiyadagi Arab Tili skillari —
/root/.claude/skills/synced/*/*/SKILL.md dan boshidagi yozuvida (name/description) «Arab tili» bor hammasi (10.12.2026; avval faqat
yangi-dars va joyla — maket kabi yangi skill tekshiruvdan chetda qolardi; foydalanuvchi: «kop skillham zarar chunki yangilik qilgan
paytim eskiligicha qolib ketadi skillda») va argumentdagi fayllar (masalan konspekt nusxasi). Qaysi skillar ko'rilgani — oxirida yoziladi.
Tarix yozuvi — qatorda «eskirgan», «bekor», «endi», «ilgari», «olib tashlandi», «o'rniga», «eski nom», «gacha nomi», «nomi o'zgardi», «eski nusxa» bo'lsa yoki qator «- 2026-11-28:» kabi sana bilan boshlansa — sanalmaydi.
23.12.2026: eskirgan HOLAT ham — hujjatda «hali joylanmagan» / «joylani kutadi» deyilgan, lekin yonidagi `tayyor-…` / `ish/…` tarmog'i
allaqachon saytda (src/build/joylangan.txt, docs/tarix.md «saytda» yoki ish-belgi tarmog'idagi ISHLAR.md «joylandi vN») bo'lsa — «HOLAT ESKI» (docs/yangi/ dan tashqari).
Topilsa — chiqish kodi 1.
"""
import glob, os, re, subprocess, sys

R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
TARIX = re.compile(r"eskirgan|bekor|\bendi\b|ilgari|olib tashlandi|o'rniga|eski nom|gacha nomi|nomi o'zgardi|eski nusxa", re.I)   # «→» sanalmaydi: qoida matnida ham ishlatiladi (28.11.2026)
SANA = re.compile(r'^\s*-\s*20\d\d-\d\d-\d\d:')   # «Yangilanishlar» tarix qatori (- 2026-11-28: …)


def royxat():
    out = []
    for q in open(os.path.join(R, 'docs/qoidalar/eskirgan.txt'), encoding='utf-8'):
        q = q.rstrip('\n')
        if not q.strip() or q.startswith('#'):
            continue
        ibora, _, joy = q.partition('\t')
        rx = re.compile(ibora[3:]) if ibora.startswith('re:') else re.compile(re.escape(ibora))
        out.append((ibora, rx, joy))
    return out


def fayllar(extra):
    f = [p for p in glob.glob(os.path.join(R, 'docs/**/*.md'), recursive=True) if not p.endswith('/tarix.md')]
    f += [os.path.join(R, 'CLAUDE.md'), os.path.join(R, 'src/build/README.md')]
    f += skillar()
    return [p for p in f + list(extra) if os.path.isfile(p)]


def skillar():
    """Arab Tili skillari: SKILL.md boshidagi (frontmatter) yozuvda «Arab tili» / «Arab Tili» bor (yangi-dars, joyla, maket …)."""
    out = []
    for p in sorted(glob.glob('/root/.claude/skills/synced/*/*/SKILL.md')):
        try:
            bosh = open(p, encoding='utf-8', errors='replace').read(1500)
        except OSError:
            continue
        if re.search(r'arab\s+tili', bosh, re.I) or os.path.basename(os.path.dirname(p)) in ('yangi-dars', 'joyla'):
            out.append(p)
    return out


KUTADI = re.compile(r"joylanmagan|«joyla»\s?(ni )?kut|joylash(ni)? kut")
TARMOQ = re.compile(r"`((?:ish/|tayyor-)[\w-]+)`")


def saytda():
    """Saytga chiqqan tarmoq nomlari («ish/…», «tayyor-…»)."""
    out = set()
    try:
        out |= {q.split()[0] for q in open(os.path.join(R, 'src/build/joylangan.txt'), encoding='utf-8') if q.strip() and q[0] != '#'}
    except OSError:
        pass
    try:   # docs/tarix.md: «(…; `ish/nom`, **saytda** — …)» — ISHLAR.md eski ishlarni saqlamaydi
        out |= set(re.findall(r'`((?:ish/|tayyor-)[\w-]+)`[^`\n]{0,4}\*\*saytda', open(os.path.join(R, 'docs/tarix.md'), encoding='utf-8').read()))
    except OSError:
        pass
    p = subprocess.run(['git', '-C', R, 'show', 'refs/remotes/origin/ish-belgi:ISHLAR.md'], capture_output=True, text=True)
    out |= {'ish/' + m for m in re.findall(r'^\| ([\w-]+) \| joylandi', p.stdout, re.M)}
    return out


def holat(p, sayt):
    """«kutadi» so'zidan oldingi eng yaqin tarmoq (200 belgi ichida) saytda bo'lsa — eskirgan holat."""
    for n, line in enumerate(open(p, encoding='utf-8', errors='replace'), 1):
        for m in KUTADI.finditer(line):
            t = TARMOQ.findall(line[max(0, m.start() - 200):m.start()])
            if t and t[-1] in sayt:
                yield n, t[-1]


def main():
    rl, top, sayt = royxat(), 0, saytda()
    for p in fayllar(sys.argv[1:]):
        for n, line in enumerate(open(p, encoding='utf-8', errors='replace'), 1):
            for ibora, rx, joy in rl:
                if rx.search(line) and not TARIX.search(line) and not SANA.match(line):
                    top += 1
                    print('TOPILDI: %s:%d  «%s» → %s' % (os.path.relpath(p, R) if p.startswith(R) else p, n, ibora, joy))
    for p in fayllar(sys.argv[1:]):
        if not p.startswith(R) or '/docs/yangi/' in p:
            continue
        for n, t in holat(p, sayt):
            top += 1
            print("HOLAT ESKI: %s:%d  «%s» saytda, matnda esa «joylanmagan» deyilgan" % (os.path.relpath(p, R), n, t))
    print('skillar: ' + (', '.join(os.path.basename(os.path.dirname(p)) for p in skillar()) or "yo'q (sessiyada skill nusxasi yo'q)"))
    print('eskirgan ibora: %d ta' % top if top else 'eskirgan ibora topilmadi')
    sys.exit(1 if top else 0)


if __name__ == '__main__':
    main()
