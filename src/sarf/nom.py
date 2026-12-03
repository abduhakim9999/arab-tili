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
_MSL = ['«Ўхшаш» — саҳиҳга ўхшаш: мозийси саҳиҳ феъл каби, ҳарфи ўзгармасдан тусланади — {mm:0}، {mm:12}.']
_AJV = ['«Ичи бўш, ғовак» — جَوْفٌ (ич, ўрта) сўзидан: сўзнинг ўртаси саҳиҳ ҳарфдан холи.',
        'Яна бир номи — ذُو الثَّلَاثَةِ («уч ҳарфли»): «мен» шаклида уч ҳарф қолади — {mm:12}.']
_NQS = ['«Кам, нуқсонли»: охирги ҳарфи жазм ва амрда тушиб қолади — {jahd:0}، {amr:0}.',
        'Яна бир номи — ذُو الْأَرْبَعَةِ («тўрт ҳарфли»): «мен» шаклида тўрт ҳарф бўлади — {mm:12}.']
_LFF = '«Ўралган, жамланган»: луғатда «лафиф» — ҳар хил одамлардан йиғилган тўда; бу ерда бир ўзакка икки иллат ҳарфи жам бўлган.'
NOM = {
    'salim':    ['سَالِمٌ', ['«Соғлом, саломат» — سَلِمَ (саломат бўлди) феълидан: ўзак ҳарфлари тусланганда ўзгармайди ҳам, тушмайди ҳам.']],
    'mahmuz_f': ['مَهْمُوزُ الْفَاءِ', ['«Ҳамзали» — هَمْزَةٌ сўзидан: ҳамзаси бор калима.']],
    'mudoaf':   ['مُضَاعَفٌ', ['«Иккиланган»: бир ҳарф ўзакда икки марта келган.',
                               'Яна бир номи — أَصَمُّ («зич, қаттиқ»): идғом сабабли қаттиқ айтилади — {mm:0}.']],
    'misol_w':  ['مِثَالٌ وَاوِيٌّ', _MSL],
    'misol_y':  ['مِثَالٌ يَائِيٌّ', _MSL],
    'ajvaf_w':  ['أَجْوَفُ وَاوِيٌّ', _AJV],
    'ajvaf_y':  ['أَجْوَفُ يَائِيٌّ', _AJV],
    'noqis_w':  ['نَاقِصٌ وَاوِيٌّ', _NQS],
    'noqis_y':  ['نَاقِصٌ يَائِيٌّ', _NQS],
    'lafif_m':  ['لَفِيفٌ مَقْرُونٌ', [_LFF, 'Мақрун — «ёнма-ён»: икки иллат ҳарфи қўшни турибди.']],
    'lafif_f':  ['لَفِيفٌ مَفْرُوقٌ', [_LFF, 'Мафруқ — «ажратилган»: ораларини саҳиҳ ҳарф ажратади. Яна бир номи — мултавий (مُلْتَوٍ), «ўралган».']],
}
