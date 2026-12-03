# -*- coding: utf-8 -*-
"""Tur nomlari — tur oynasining tepasidagi «Номи» kartasi uchun (03.12.2026).

Foydalanuvchi: «Nima o'zi Mahmuz? Nima uchun Mahmuz degan nom? Yoki nima uchun Lafif?… Nimani anglatadi bu?…
o'quvchi bilsin… Kirishi bilan o'sha haqidagi ma'lumot bo'lsa» → maket → «Ha qil faqat fa ayn lom arabchada
yoziladi, asosiysi tepada ajralib turadi, fa ayn lom tagida qiyoslash uchun ko'rinadi».

Har tur: [arabcha nomi, nomning so'zma-so'z ma'nosi va nega shunday atalgani]. Ta'rifi (qaysi o'rinda qaysi
harf) bu yerda yozilmaydi — u bobning `DARS` idagi «Таърифи» bo'limida turadi va shu kartada ko'rsatiladi.
Manba — mashhur sarf kitoblari (dars hujjatida yo'q): «Шазо ал-ъарф», «Мароҳ ул-арвоҳ» sharhlari.
"""
_AJV = '«Ичи бўш» — جَوْفٌ (ич, ўрта) сўзидан: сўзнинг ўртаси саҳиҳ ҳарфдан холи, у ерда иллат ҳарфи туради.'
_NQS = '«Кам». Охири баъзи ҳаракатларни қабул қилмайди, жазмда эса охирги ҳарфнинг ўзи тушади — шунинг учун «кам» дейилган.'
_MSL = '«Ўхшаш». Мозийси солим феъл каби ўзгаришсиз тусланади — саҳиҳга ўхшагани учун шундай аталган.'
_LFF = '«Ўралган, жамланган»: ўзагида иккита иллат ҳарфи жам бўлган.'
NOM = {
    'salim':    ['سَالِمٌ', '«Соғлом, саломат». Ўзак ҳарфлари иллат ҳарфидан, ҳамзадан ва такрордан саломат — тусланганда ҳарфлари ўзгармайди.'],
    'mahmuz_f': ['مَهْمُوزُ الْفَاءِ', '«Ҳамзаланган» — هَمْزَةٌ сўзидан: ўзагида ҳамза бор.'],
    'mudoaf':   ['مُضَاعَفٌ', '«Иккиланган». Бир ҳарф ўзакда икки марта келгани учун шундай аталган.'],
    'misol_w':  ['مِثَالٌ وَاوِيٌّ', _MSL],
    'misol_y':  ['مِثَالٌ يَائِيٌّ', _MSL],
    'ajvaf_w':  ['أَجْوَفُ وَاوِيٌّ', _AJV],
    'ajvaf_y':  ['أَجْوَفُ يَائِيٌّ', _AJV],
    'noqis_w':  ['نَاقِصٌ وَاوِيٌّ', _NQS],
    'noqis_y':  ['نَاقِصٌ يَائِيٌّ', _NQS],
    'lafif_m':  ['لَفِيفٌ مَقْرُونٌ', _LFF + ' Мақрун — «ёнма-ён»: иккаласи қўшни.'],
    'lafif_f':  ['لَفِيفٌ مَفْرُوقٌ', _LFF + ' Мафруқ — «ажратилган»: ораларида саҳиҳ ҳарф бор.'],
}
