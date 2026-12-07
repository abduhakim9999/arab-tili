# 26. Tarjima ko'rinishi — «Сўзма-сўз» / «Маъноси» / «Синхрон» (07.12.2026, sinov — 98-dars)

Foydalanuvchi: lug'aviy (o'rganish uchun qulay) va ma'noli (chiroyli) tarjima; keyin «sinxron tarjima … iloji boricha mayda gap qilib tarjima qilib ketiladi» → «ketma-ket qilishni boshlaymiz … orada chiqqan xatolarni to'g'rilab ketaveramiz». Mazmun qoidasi — `docs/qoidalar/tarjima.md` 4. Rasm (maket) — claude.ai «98-dars 5-gap: tarjima ko'rinishlari».

## Fayllar
- `tarjima3.js` — umumiy kod (dars sahifasida `tarkib3.js` dan keyin ulanadi). Ma'lumot: `TR` (ustoz tarjimasi), `window.SX` (sinxron bo'laklar), `window.SZ` (har so'zning shu matndagi ma'nosi; yo'q so'zda — `D` 4-maydoni).
- `src/build/sinxron/N.json` — manba: `{"sx": {"gap": [[[so'z indekslari], "o'zbekcha", "vazifasi"], …]}, "sz": {"gap": ["so'zning matndagi ma'nosi", …]}}`; `{…}` — bog'lovchi (qalin, `.sx-b`; vazifa boshida arabcha harf «فَـ · сабаб» — `vaz()`, `.sx-h`), `[…]` — qo'shilgan so'z, `(…)` — izoh.
- `src/build/sinxron_tekshir.py N [--yoz]` — tekshiruv (bo'laklar hamma so'zni tartib bilan, takrorsiz qamraydi; kamida 2 bo'lak; qavs jufti; `sz` — gapdagi so'zlar soniga teng) va `N.html` ga `<script>window.SX=…;window.SZ=…</script><script src="tarjima3.js">` qo'yish (qayta ishga tushirsa — almashtiradi).
- `sw.js` FILES ga `tarjima3.js` qo'shildi; ruscha tugma matni — `src/ru/lugat-qobiq.txt`.

## Ishlashi
- Tur «Таржима» tugmasida (07.12.2026, foydalanuvchi: «tugmalar ko'payib qalashib ketdi» → «oddiy bosib o'chirsa, bosib turganda tarjima yo'nalishini ko'rsatsin»; alohida qator olib tashlandi): oddiy bosish — yoqish/o'chirish (`ttr`, avvalgidek); bosib turish (450 ms) — ro'yxat `.tjp` («▾» 07.12.2026 kech olib tashlandi, foydalanuvchi: «bosib turadigan bo'lsin») (1 Синхрон · 2 Маъноси; 07.12.2026 kech gacha «Сўзма-сўз» ham bor edi — endi «Таркиб» ichida; tarjima o'chiq bo'lsa tanlash uni yoqadi; tugma ekranning pastki yarmida bo'lsa — tepaga ochiladi); tugma tepasida qizil yozuv `.tj-l` — faqat «Синхрон» bo'lsa (to'liq tarjimada yozilmaydi; foydalanuvchi: «to'liq tarjima bo'lsa ma'nosi deb yozilishi shart emas»). Tanlov `localStorage` «tj-tur» (`sz` / `mano` / `sx`, sukut — `mano`), hamma darslarga umumiy.
- **So'zma-so'z ma'no — «Таркиб» ichida** (07.12.2026 kech; avval alohida «Сўзма-сўз» turi edi — pastda kartalar, keyin matn ichida; foydalanuvchi: «so'zma-so'z tarjimani tarkibni ichiga tiqib qo'ysak … faqat ikki xil tarjima» → «Qil»): har `.ws span[data-i]` ichiga doim `span.tjg` qo'yiladi (`SZ`, yo'q so'zda `D` 4-maydoni; «+» — jar harfi: harf va keyingi so'z `div.tjj > div.tjw` guruhiga o'raladi, tagida bitta `div.tjg2`, `{…}` — `b.tjs` harf rangida (`rang()`, `getComputedStyle` q3 dan); guruh faqat «Таркиб»+«Таржима»da ko'rinadi, aks holda `display:contents`; `chiz()` boshida guruhlar yechiladi; yashirin so'z `.t3h` — `YASH` lug'atidan «(бу)», `.tjj.tjh`, faqat `.nv` da); ko'rinishi faqat CSS da — `#tx.tartib:not(.hidetr)`: so'z → ma'no (`.tjg`) → vazifa (`data-s` ::after). `tarkib3.js` so'z matnini `q3` dan oladi — `.tjg` ta'sir qilmaydi; `bol()`/`ttr()` dan keyin `T3.relayout`. Ro'yxatda `sz` yo'q — eski tanlov «mano» ga o'tadi.
- **Маъноси** — hozirgi ko'rinish (o'zgarmagan).
- **Синхрон** — `SX` si bor gapda `.tr` yashiriladi, `.ln` oxiriga bo'laklar (`.sx-r`): raqam, o'zbekcha bo'lak, vazifasi. Bosilsa — arabchadagi bo'lak so'zlari yonadi. `SX` yo'q gapda «Маъноси» qoladi.
- «Таржима» o'chiq (`hidetr`) bo'lsa — ma'no/bo'lak xira; birinchi bosish ochadi (`.rev`), `ttr()` qayta yopadi.
- `build()` (Ҳаракат tugmasi) va `ttr()` o'ralgan (`wrap`) — qayta chizadi; keyin `T3.relayout`.
- Kartalar `<button>` — `tarkib3.js` ning «bo'sh joy bosilsa bekor» tutqichi ularni o'tkazib yuboradi.

## Holat
- 98-dars: «Сўзма-сўз» — 19 gap, hamma so'z (ustoz tarjimasiga qarab); «Синхрон» — 13 gap (2, 3, 4, 5, 6, 8, 9, 10, 12, 14, 15, 16, 17), 39 bo'lak; 7, 11, 13, 18 — bitta bo'lak, «Синхрон» yo'q.
- Sinov: `node --check`, `sinxron_tekshir.py 98` — OK. Brauzer sinovi (Playwright) bu chatda ruxsat bo'lmadi — foydalanuvchi sinov sahifasida ko'radi.
- Keyingi: foydalanuvchi ko'rgach tuzatish; boshqa darslar — so'ralganda (CLAUDE.md «Qilinmay qolganlar»); Eshitishda sinxron rejim — keyin, ovoz narxi bilan.
- «Маъноси» tozalandi (07.12.2026, foydalanuvchi tasdig'i): 98-dars 4, 5, 11, 12, 14, 15, 16, 17-gap `TR` (va `scratchpad/d98/data98.py`), `tinglash.html` Матн yozuvlari; ЎЗ ovozi qayta — 11, 14, 16 (`almash98.py --ch 11,14,16`, 247 kredit; `--fin` align natijasidan keyin).
- Eshitishdagi «Синхрон» ovoz yo'lagi yasalib, o'sha kuni olib tashlandi (foydalanuvchi: «ovoz bitta bo'lsin … to'liq tarjima, to'liq ovoz bilan») — `docs/texnik/05-eshitish.md`. Sinxron faqat ko'rinishda (matn) qoladi.
- «Синхрон»da arabcha matnda har bo'lak boshidagi so'zga raqam (`i.tjn`, so'z burchagida; «Таржима» yoqiq bo'lsa).
