#!/usr/bin/env python3
"""O'zbekcha imlo: so'z + qo'shimcha qo'shilganda chiqadigan xatolar (09.12.2026).

Sabab (foydalanuvchi, 99-dars 13-gap: «Shudan degani nima degani? Nega Shudan deb yozilgan?» →
«bundan keyin bunday xato bo'lmaydigan bo'lsin»): so'zma-so'z ma'no ma'lumotda «o'zak{qo'shimcha}»
bo'lib yoziladi (src/build/sinxron/N.json → sz). ذَلِكَ uchun «шу{дан}» yozilgan — o'zbekchada
«шу» ga «-дан» qo'shilganda orada «н» paydo bo'ladi: «шундан». Eski tekshiruv faqat tuzilishni
(so'zlar soni, qavslar) ko'rardi, imloni emas. Qoida — docs/qoidalar/tarjima.md 5.

Tekshiriladi (qavslar {} [] olib tashlangach, butun so'z):
  1. у / бу / шу / ўша + -га, -гача, -да, -дан, -дай, -даги  → орада «н»: унга, бундан, шунда, ўшандан
  2. мен / сен + -ни, -нинг                                     → мени, сени, менинг, сенинг
  3. к / қ / ғ билан тугаган сўз + -га, -гача                    → -кка, -ққа: юракка, тупроққа, тоққа
  4. «…ишидан кейин / сўнг»  → «…ганидан кейин» («тугатганидан кейин»); «…ганидан олдин / аввал» →
     «…ишидан олдин» (28.12.2026, 89-dars بَعْدَ أَنْ يُنْهِيَ; qoida — docs/qoidalar/tarjima.md 7). Ot (иши, боши,
     уруши … — ISH_OT) mustasno. Faqat ko'makchi shu so'zdan keyin turgan joyni ko'radi; so'zma-so'z pilla —
     sinxron_tekshir.py, «Эъроб» savoli — savol_mos.py 6g.

  python3 src/build/imlo_tekshir.py            # o'quvchiga chiqadigan hamma fayl (html, js, json, txt)
  python3 src/build/imlo_tekshir.py 99.html …  # faqat shu fayllar

Chiqish kodi: 0 — xato yo'q, 1 — xato bor. «joyla»da majburiy (src/build/deploy.sh, exit 10);
sinxron_tekshir.py ham har «sx»/«sz» yozuvini shu bilan tekshiradi.
Ko'rilmaydi: docs/ va *.md (namuna sifatida noto'g'ri shakl yoziladi), kitob matni (src/manba),
scratchpad, align, .py (yasovchi skriptlar — ularning natijasi html/json da tekshiriladi).
"""
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
H = 'А-Яа-яЁёЎўҚқҒғҲҳ'
CHEGARA_OLD = '(?<![%s])' % H
CHEGARA_KEYIN = '(?![%s])' % H

QOIDALAR = [
    # 1. ko'rsatish olmoshi + jo'nalish/o'rin/chiqish qo'shimchasi — orada «н»
    (re.compile(CHEGARA_OLD + r'([Уу]|[Бб]у|[Шш]у|[Ўў]ша)(га|гача|да|дан|дай|даги)' + CHEGARA_KEYIN),
     lambda m: m.group(1) + 'н' + m.group(2),
     'olmosh + qo\'shimcha — orada «н»'),
    # 2. мен/сен + -ни/-нинг — bitta «н»
    (re.compile(CHEGARA_OLD + r'([МмСс]ен)н(и|инг)' + CHEGARA_KEYIN),
     lambda m: m.group(1) + m.group(2),
     'мен/сен + -ни/-нинг — bitta «н»'),
    # 3. к/қ/ғ + -га → -кка/-ққа
    (re.compile(CHEGARA_OLD + r'([%s]+?)([кқғ])(га|гача)' % H + CHEGARA_KEYIN),
     lambda m: m.group(1) + ('кк' if m.group(2) == 'к' else 'ққ') + m.group(3)[1:],
     'к/қ/ғ + -га → -кка/-ққа'),
]

# 4. ko'makchiga mos harakat nomi (28.12.2026): «кейин» — -ганидан, «олдин» — -ишидан
EGA = '(?:и|им|инг|имиз|ингиз|лари)'
KEYIN_RX = re.compile(CHEGARA_OLD + r'([%s]*?)(и?ш)(%s)дан(?=[ (]{1,2}(?:кейин|сўнг))' % (H, EGA))
OLDIN_RX = re.compile(CHEGARA_OLD + r'([%s]{2,}?)([гкқ]ан)(%s)дан(?=[ (]{1,2}(?:олдин|аввал|илгари))' % (H, EGA))
# «ш» bilan tugagan otlar — fe'l emas, «-дан кейин» to'g'ri («ишидан кейин» — ishidan so'ng)
ISH_OT = {'иш', 'бош', 'қиш', 'уруш', 'туш', 'тош', 'қуёш', 'кенгаш', 'ёш', 'қош', 'юмуш', 'турмуш', 'ўқиш'}


def komakchi(t):
    """«…ишидан кейин», «…ганидан олдин» — [(noto'g'ri, to'g'ri, qoida)]."""
    n = []
    for m in KEYIN_RX.finditer(t):
        if (m.group(1) + m.group(2)).lower() not in ISH_OT:
            n.append((m.group(0), '…ган' + m.group(3) + 'дан', '«кейин» олдида -ганидан'))
    for m in OLDIN_RX.finditer(t):
        n.append((m.group(0), '…иш' + m.group(3) + 'дан', '«олдин» олдида -ишидан'))
    return n


KENGAYTMA = ('.html', '.js', '.json', '.txt')
OTKAZ_PAPKA = {'.git', 'node_modules', 'align', 'docs', 'scratchpad', 'manba'}
OTKAZ_FAYL = {'joylangan.txt'}


def tozala(t):
    return re.sub(r'[{}\[\]]', '', t)


def tekshir_matn(t):
    """Matndagi xatolar: [(noto'g'ri, to'g'ri, qoida), …]."""
    t = tozala(t)
    natija = []
    for rx, tuzat, nomi in QOIDALAR:
        for m in rx.finditer(t):
            natija.append((m.group(0), tuzat(m), nomi))
    return natija + komakchi(t)


def fayllar():
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if d not in OTKAZ_PAPKA]
        for f in fn:
            if f.endswith(KENGAYTMA) and f not in OTKAZ_FAYL:
                yield os.path.join(dp, f)


def main():
    royxat = [os.path.join(ROOT, a) if not os.path.isabs(a) else a for a in sys.argv[1:]] or list(fayllar())
    xato = 0
    for p in royxat:
        try:
            matn = open(p, encoding='utf-8').read()
        except (UnicodeDecodeError, OSError):
            continue
        for notogri, togri, nomi in tekshir_matn(matn):
            xato += 1
            print('XATO %s: «%s» → «%s» (%s)' % (os.path.relpath(p, ROOT), notogri, togri, nomi))
    if xato:
        print('Imlo: %d xato — docs/qoidalar/tarjima.md 5. Manbada tuzating (sinxron: src/build/sinxron/N.json,'
              ' keyin sinxron_tekshir.py N --yoz).' % xato)
        sys.exit(1)
    print('Imlo: xato yo\'q (%d fayl)' % len(royxat))


if __name__ == '__main__':
    main()
