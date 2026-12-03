# -*- coding: utf-8 -*-
"""Tur darslaridagi (data_b*.py DARS) arabcha shakllarni yig'ilgan jadval bilan solishtiradi.

  python3 src/sarf/dars_tekshir.py [sarf.html]

Har arabcha so'z shu sahifadagi biror fe'lning jadvalida (yoki masdarida) bo'lishi kerak. Istisnolar:
  * zanjir qatori («=A → B → C») — oxirgisidan boshqalari «asl» (jadvalda bo'lmaydi), oxirgisi tekshiriladi;
  * «асли …» dan keyingi so'z va o'zak harflari («Ўзаги ف ر ر») — tekshirilmaydi;
  * QOSHIMCHA — jadvalda yo'q, lekin manbada bor shakllar (har biri izohi bilan). Yangi so'z shu ro'yxatga
    faqat manbadan tekshirilgach qo'shiladi (docs/sarf-reja.md 1: «to'qilmaydi»).
Xato bo'lsa — ro'yxati chiqadi va 1 bilan tugaydi.
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', '..', 'sarf.html')

# jadvalda yo'q, manbada bor (Bodariy «Мукаммал сарф дарслиги»; arab kitoblari — docs/sarf-reja.md 2)
QOSHIMCHA = {
 # mahmuz: oldidan vov/fo kelgan amr
 'وَأْسِرْ',
 # muzoaf: jazm va amrda joiz o'qishlar — kasra bilan, idg'omsiz (Bodariy 1-bob 58–61-bet), zamma bilan (2-bob 106-bet)
 'يَفِرِّ', 'فِرِّ', 'يَفْرِرْ', 'اِفْرِرْ', 'يَرُدُّ', 'رُدُّ', 'يَرُدِّ', 'رُدِّ', 'يَرْدُدْ', 'اُرْدُدْ',
 # misol: ikkinchi masdar (lug'atlarda mashhur: وَعْدًا وَعِدَةً; lug'atdan tasdiqlash — docs/sarf-reja.md 3.11 «Manba»)
 'عِدَةً',
 # lafif mafruq: to'xtaganda «ho» bilan
 'قِهْ',
 # ajvaf: Bodariydagi boshqacha shakllar (izoh sifatida) va o'lchov so'zi
 'مِبَاعٌ', 'مِخْيَطٌ', 'مِقْوَالٌ', 'مِدَامٌ', 'دُمْتُ',
 # 2-bob: hamzasi tushadigan uch fe'l — ro'yxatda bor, lekin tekshiruv faqat shu turni ko'rsa ham o'tsin
 'كُلْ', 'مُرْ',
}
HRK = '\u064B-\u0652\u0670'
SOZ = re.compile('[\u0621-\u064A' + HRK + ']+')


def P(f, r):
    return f.replace('1', r[0]).replace('2', r[1]).replace('3', r[2])


def main():
    h = open(SRC, encoding='utf-8').read()
    D = json.loads(re.search(r'var DATA=(\{.*?\});?\n', h, re.S).group(1))
    bor = set()
    for L in D['lessons']:
        for x in L['models'] + L['verbs']:
            for fs in x['T'].values():
                for f in fs:
                    for w in SOZ.findall(P(f, x['r'])):
                        bor.add(w)
            if x.get('ms'):
                bor.update(SOZ.findall(x['ms']))
    xato, soni = [], 0
    for L in D['lessons']:
        for m in L['models']:
            assert m.get('dars'), ('dars yo\'q', L['id'], m['t'])
            for sar, qatorlar in m['dars']:
                for q in qatorlar:
                    if q.startswith('='):
                        bolak = [b.strip() for b in q[1:].split('→')]
                        assert len(bolak) >= 2, ('zanjir', q)
                        tekshir = SOZ.findall(bolak[-1])
                    else:
                        t = re.sub('асли [^ ,.]+', '', q)                      # asl shakl
                        t = re.sub('Ўзаги(?: [\u0621-\u064A])+', '', t)         # o'zak harflari
                        t = re.sub('\\([\u0621-\u064A،\\s]+\\)', '', t)         # (و، ي، ا) — harflar ro'yxati
                        tekshir = SOZ.findall(t)
                    for w in tekshir:
                        soni += 1
                        if len(re.sub('[' + HRK + ']', '', w)) == 1 and not re.search('[' + HRK + ']', w):
                            continue                                           # yakka harf (ء، ئ …)
                        if w not in bor and w not in QOSHIMCHA:
                            xato.append((L['id'], m['t'], sar, w))
    # i'lol qoidalari (qoida.py): har zanjirning oxirgi shakli jadvalda bo'lishi shart
    sys.path.insert(0, HERE)
    from qoida import QOIDA, JADVALDA_YOQ
    for x in QOIDA:
        zz = x['z'] + (x['bahs']['z'] if x.get('bahs') else [])
        for z in zz:
            for w in SOZ.findall(z[-1]):
                soni += 1
                if w not in bor and w not in QOSHIMCHA and w not in JADVALDA_YOQ and w != 'لَمْ':
                    xato.append(('qoida', x['k'], 'natija', w))
    if xato:
        print('JADVALDA YO\'Q (%d):' % len(xato))
        for x in xato:
            print('  ', *x)
        sys.exit(1)
    print('dars_tekshir: %d shakl — hammasi jadvalda (yoki QOSHIMCHA da)' % soni)


if __name__ == '__main__':
    main()
