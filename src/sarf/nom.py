# -*- coding: utf-8 -*-
"""Tur nomlari — tur oynasining tepasidagi «Номи» kartasi uchun (03.12.2026).

Foydalanuvchi: «Nima o'zi Mahmuz? Nima uchun Mahmuz degan nom? Yoki nima uchun Lafif?… Nimani anglatadi bu?…
o'quvchi bilsin… Kirishi bilan o'sha haqidagi ma'lumot bo'lsa» → maket → «Ha qil faqat fa ayn lom arabchada
yoziladi, asosiysi tepada ajralib turadi, fa ayn lom tagida qiyoslash uchun ko'rinadi»; keyin:
«Nomlarni ham ko'proq kitoblarni ko'rib eng yaxshi tushuntirishlarni olamiz».

Har tur: [arabcha nomi, [abzaslar]] — nomning so'zma-so'z ma'nosi, nega shunday atalgani, boshqa nomi.
Ta'rifi (qaysi o'rinda qaysi harf) bu yerda yozilmaydi — u bobning `DARS` idagi «Таърифи» bo'limida turadi va
shu kartada ko'rsatiladi («Намуна: …» qatorisiz — o'zak kataklarda, asli sarfi sag'irda ko'rinadi). Qisqa yoziladi:
karta jadvaldan oldin turadi, uzaymasin. Misol shakllar qo'lda yozilmaydi: `{mm:12}` — shu bob namunasining jadvalidan
(tur kaliti : qator raqami; 12 — أَنَا), `nomCard()` o'zi qo'yadi.

Manbalar (dars hujjatida yo'q; 03.12.2026 da ko'rildi — `docs/sarf-reja.md` 2):
- al-Hamalaviy, «Шазо ал-ъарф»: solim (asllari illat harfi, hamza va tazʼifdan salomat), muzoaf — «асамм»
  (shiddati uchun), misol (moziysi i'lolsiz — sahihga o'xshaydi), ajvaf (javfi, ya'ni o'rtasi sahih harfdan
  xoli; «зус-саласа»), noqis (ba'zi tuslanishlarda oxiri tushadi; «зул-арбаъа»), mafruq (sahih harf ikki illat
  harfi orasini ajratadi) — universitet ma'ruzalarida keltirilgan matni orqali;
- Raziy «Шарҳ аш-Шофия», Jorbardiy sharhi — ajvaf va noqis nomlari, «зус-саласа / зул-арбаъа» izohi
  («Мавсуъат ал-луға ал-ъарабия», dorar.net orqali);
- «Лисон ул-араб», «ал-Убоб»: lafif — uch harflisida ikki mo''tal harf jam bo'lgani uchun; lug'atda — har
  xil toifadan yig'ilgan katta to'da;
- Suyutiy «ал-Музҳир», Ibn Kamol Posho («Мароҳ ул-арвоҳ» sharhi): «асамм» — idg'om sababli qattiq aytiladi,
  zich qattiq toshga o'xshatilgan (dorar.net orqali);
- o'zbekcha ma'nolar: «Жаноҳ ут-толиб» (мисол — «саҳиҳга ўхшаш», ажваф — «ғовак», ноқис — «қисқа»,
  мултавий — «ўралган»), Bodariy (маҳмуз — «ҳамзалик калима»).
"""
_MSL = ['«Ўхшаш» дегани: мозийда саҳиҳ (иллат ҳарфи йўқ) феълга ўхшайди — ҳарфи ўзгармай тусланади: {mm:0}، {mm:12}.']
_AJV = ['«Ичи бўш, ғовак» дегани (جَوْفٌ — «ич»): ўртадаги ҳарфи саҳиҳ эмас.',
        'Яна бир номи — ذُو الثَّلَاثَةِ («уч ҳарфли»): «мен» шаклида уч ҳарф қолади — {mm:12}.']
_NQS = ['«Кам, нуқсонли» дегани: охирги ҳарфи жазм ва амрда тушиб қолади — {jahd:0}، {amr:0}.',
        'Яна бир номи — ذُو الْأَرْبَعَةِ («тўрт ҳарфли»): «мен» шаклида тўрт ҳарф бўлади — {mm:12}.']
_LFF = 'Лафиф — «ўралган, жамланган»: бир ўзакда икки иллат ҳарфи жамланган.'
NOM = {
    'salim':    ['سَالِمٌ', ['«Соғлом» дегани.']],   # 03.12.2026, foydalanuvchi: «tushunarsizroq yozilgan» — sababi «Таърифи» oxirida
    'mahmuz_f': ['مَهْمُوزُ الْفَاءِ', ['«Ҳамзали» дегани (هَمْزَةٌ сўзидан): ўзак ҳарфларидан бири — ҳамза.']],
    'mudoaf':   ['مُضَاعَفٌ', ['«Иккиланган» дегани: бир ҳарф ўзакда икки марта келган.',
                               'Яна бир номи — أَصَمُّ («қаттиқ»): икки бир хил ҳарф қўшилиб, ташдид билан қаттиқ айтилади — {mm:0}.']],
    'misol_w':  ['مِثَالٌ وَاوِيٌّ', _MSL],
    'misol_y':  ['مِثَالٌ يَائِيٌّ', _MSL],
    'ajvaf_w':  ['أَجْوَفُ وَاوِيٌّ', _AJV],
    'ajvaf_y':  ['أَجْوَفُ يَائِيٌّ', _AJV],
    'noqis_w':  ['نَاقِصٌ وَاوِيٌّ', _NQS],
    'noqis_y':  ['نَاقِصٌ يَائِيٌّ', _NQS],
    # 05.12.2026, foydalanuvchi: «lafif so'ziga ma'no berilmagan» — qatorda «Лафиф мафруқ — ажралиб ўралган» (birinchi «…»)
    'lafif_m':  ['لَفِيفٌ مَقْرُونٌ', [_LFF, 'Лафиф мақрун — «ёнма-ён ўралган»: иккала иллат ҳарфи қўшни (мақрун — «қўшилган»).']],
    'lafif_f':  ['لَفِيفٌ مَفْرُوقٌ', [_LFF, 'Лафиф мафруқ — «ажралиб ўралган»: иллат ҳарфлари икки четда, ўртадаги саҳиҳ ҳарф уларни ажратиб туради (мафруқ — «ажратилган»). Яна бир номи — мултавий (مُلْتَوٍ), «ўралган».']],
}
