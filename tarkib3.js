/* tarkib3.js — yangi tarkib ko'rinishi «Нур ут-толиб» darslarida (fiqh 1–2 sinovidan ko'chirildi, 18.11.2026).
   Qoidalar — docs/tarkib-korinishi.md (yagona manba). Faqat window.TK3 qo'yilgan darsda ishlaydi (19.11.2026 dan — hamma «Нур ут-толиб» darslari; ruschada hali yo'q).
   Ma'lumot qo'lda yozilmaydi — darsdagi IRB (har so'z e'robi), CATOV, TKG/TKT (shibhi jumla, jumla), QMP/QT (qoidalar) dan avtomat:
     1-qavat (doim, Таркиб yoqilganda): rang — vazifa yoki holat oilasi, ramka — asosiy bo'lak o'rnidagi bo'lak, mahzuf so'z o'z o'rnida;
     2-qavat (bir bosish): bo'lak o'z rangidagi ramkada, bosh so'zdan chiziq, ostida nomi; boshqa gapga — strelka;
     gap ostida «Қоидалар» qutisi; tepada belgilar qatori (ⓘ — to'liq ro'yxat); 3-qavat — so'z oynasi kitob tartibida.
   tarkib2.js dan keyin ulanadi: uning ma'lumotidan foydalanadi, eski qutisi (.tkx) va legendasi yashiriladi. */
(function () {
  if (!window.TK3 || !window.IRB) return;
  var tx = document.getElementById('tx');
  if (!tx) return;
  var IRB = window.IRB, G = window.TKG || {}, TT = window.TKT || {}, CV = window.CATOV || {}, QMP = window.QMP || {}, QT = window.QT || {};
  tx.classList.add('nv');
  tx.style.position = 'relative';

  /* ===================== uslublar ===================== */
  var st = document.createElement('style');
  st.textContent =
    ':root{--nb:#0c6a30;--nn:#2fae5a;--nz:#db2777;--nj:#0e93b5;--nh:#0a5a70;--nd:#5c3a06}' +
    '@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--nb:#4ddb84;--nn:#b5f0c9;--nj:#4fc6e3;--nh:#a5e6f5;--nd:#e6b866;--nz:#f472b6}}' +
    ':root[data-theme="dark"]{--nb:#4ddb84;--nn:#b5f0c9;--nj:#4fc6e3;--nh:#a5e6f5;--nd:#e6b866;--nz:#f472b6}' +
    /* eski Таркиб belgilari yangi ko'rinishda yo'q */
    '#tx.nv .tkx{display:none!important}' +
    '#tx.tartib.nv .ws span[data-n]::before{content:none!important}' +
    '#tx.nv .ws span[data-i] span.q3{padding:0!important;border-radius:0!important;background:none!important;font-size:inherit!important;line-height:inherit!important;cursor:inherit;transition:none!important}' +
    '#tx.tartib.nv .ws span[data-i]{color:var(--tx)}' +
    '#tx.tartib.nv .n-cm{color:var(--cm)!important}#tx.tartib.nv .n-cx{color:var(--cx)!important}#tx.tartib.nv .n-cf{color:var(--cf)!important}' +
    '#tx.tartib.nv .n-co{color:var(--co)!important}#tx.tartib.nv .n-cb{color:var(--nb)!important}#tx.tartib.nv .n-cn{color:var(--nn)!important}' +
    '#tx.tartib.nv .n-cj{color:var(--nj)!important}#tx.tartib.nv .n-jh{color:var(--nh)!important}#tx.tartib.nv .n-cd{color:var(--nd)!important}' +
    '#tx.tartib.nv .n-0{color:var(--tx)!important}#tx.tartib.nv .n-cz{color:var(--nz)!important}' +
    /* tegish va audio belgilari: bosilgan so'z o'z yashil fonida (tarjimadagi jufti bilan bir xil — 19.11.2026, foydalanuvchi), audio belgisi faqat ijroda */
    '#tx.tartib.nv:not(.apl) .ws span.pl,#tx.tartib.nv:not(.apl) .ts.pl{background:none!important}' +
    /* ramka (doim): asosiy bo'lak o'rnidagi bo'lak */
    '#tx.tartib.nv .ws span.t3r{border-top:1.8px solid var(--rc);border-bottom:1.8px solid var(--rc);border-radius:0}' +
    '#tx.tartib.nv .ws span.t3r.t3s{border-right:1.8px solid var(--rc);border-top-right-radius:10px;border-bottom-right-radius:10px}' +
    '#tx.tartib.nv .ws span.t3r.t3e{border-left:1.8px solid var(--rc);border-top-left-radius:10px;border-bottom-left-radius:10px}' +
    '#tx.tartib.nv .ws span.t3r:not(.t3e){margin-left:-4px;padding-left:6px}' +
    /* ramka doim ko'rinmaydi — faqat bosilganda (t3fo); joyi saqlanadi, matn siljimaydi (18.11.2026, foydalanuvchi: 3-yo'l) */
    '.t3r{--rc:transparent}.t3fo.t3rc-cx{--rc:var(--cx)}.t3fo.t3rc-cb{--rc:var(--nb)}.t3fo.t3rc-co{--rc:var(--co)}.t3fo.t3rc-cm{--rc:var(--cm)}' +
    /* mahzuf so'z — o'z o'rnida, kichik va xira (faqat Таркибда) */
    /* QATORLAR (23.12.2026, foydalanuvchi, 102-dars 13-gap skrinshoti: «bazida 1 so'zni o'zi butun qatorni qilyapti» → maketlar → «hamma darsga tatbiq
       qilamiz»): gapiruvchi ismi alohida ustun emas — faqat 1-qatorda joy oladi (.t3sp, ::before — ism eni); qator bo'linishini qator() hisoblaydi
       (.t3br), row-gap bo'luvchining ikki tomonida — shuning uchun yarmi */
    '#tx.tartib .r1.t3sp{position:relative}#tx.tartib .r1.t3sp>.sp{position:absolute;right:0;top:0}' +
    '#tx.tartib .r1.t3sp>.ws::before{content:"";flex:0 0 var(--spw,0px);height:1px}' +
    '#tx.tartib.tjsz .ws>.t3zj.t3zj.t3zj{margin-left:var(--zo,0px)!important}#tx.tartib.tjsz:is(.hidetr:not(.tjo),.tjz) .ws>.t3zj.t3zj.t3zj{margin-left:var(--zz,0px)!important}' +
    '.t3br{display:none}#tx.tartib .ws>.t3br{display:block;flex:0 0 100%;height:0;pointer-events:none}' +
    '#tx.tartib .r1>.ws{margin-left:-6px}' +   /* bir necha px yetmay yolg'iz qoladigan so'z ham sig'sin (98-dars 12-gap) */
    '#tx.tartib .ws.t3qb{row-gap:4px}#tx.tartib.tjsz .ws.t3qb{row-gap:7px}' +
    '#t3prb{position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;white-space:nowrap;font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:var(--fs,22px);line-height:1.8}' +
    '#tx .ws span.t3h{display:none}' +
    '#tx.tartib.nv .ws span.t3h{display:inline-block;align-self:center;font-size:calc(var(--fs,22px)*.62);line-height:1.3;padding:0 5px;border:1px dashed var(--mu);border-radius:8px;color:var(--mu);opacity:.6;cursor:pointer}' +
    '#tx.tartib.nv .ws span.t3h.t3f{opacity:1}#tx .ws span.t3h{transition:none!important}' +
    '#tx.tartib.nv .ln.t3dim .ws span[data-i].t3hv:not(.t3f){opacity:1}#tx.tartib.nv .ln.t3dim .ws span[data-i].t3hv:not(.t3f)>.q3{opacity:.32}' +
    '#tx.tartib.nv .ws span[data-i]>span.t3h{margin:0 4px 0 var(--tjgl,4px);vertical-align:middle}#tx.tartib.nv .ws span[data-i]>span.t3h.t3r{height:calc(var(--fs,22px)*1.8);box-sizing:border-box}' +
    '#tx.tartib.nv .ws span.t3h.t3hm.t3f{border-color:var(--cm);color:var(--cm)}' +
    /* kananing (mubtadoning) mahzuf xabari — zarf bilan bitta ramkada; ichida uzuq «pilla» (18.11.2026, foydalanuvchi) */
    '#tx.tartib.nv .ws span.t3h.t3r{border:0;border-top:1.8px solid var(--rc);border-bottom:1.8px solid var(--rc);border-radius:0;opacity:1;align-self:stretch;display:inline-flex;align-items:center;position:relative;padding:0 9px}' +
    '#tx.tartib.nv .ws span.t3h.t3r.t3s{border-right:1.8px solid var(--rc);border-top-right-radius:10px;border-bottom-right-radius:10px}' +
    '#tx.tartib.nv .ws span.t3h.t3r.t3e{border-left:1.8px solid var(--rc);border-top-left-radius:10px;border-bottom-left-radius:10px}' +
    '#tx.tartib.nv .ws span.t3h.t3r:not(.t3e){margin-left:-4px;padding-left:11px}' +
    '#tx.tartib.nv .ws span.t3h.t3r::after{content:"";position:absolute;inset:6px 3px 6px 5px;border:1px dashed var(--mu);border-radius:8px;opacity:.7;pointer-events:none}' +
    '#tx.tartib.nv .ln.t3dim .ws span.t3h.t3r:not(.t3f){opacity:.32}' +
    /* yashirin foil — fe'l tagida, faqat bosganda / belgilar «Фоил» */
    '#tx .ws span[data-i]{position:relative}' +
    '#tx .ws span[data-i] span.t3y{display:none}' +
    /* so'zma-so'z ko'rinishda: doimiy ramkaning CSS chiziqlari yashiriladi (SVG da yaxlit chiziladi); mustatir zamir — fe'l ramkasi tepasida, chap
       burchakda uzuq chegarali kichik yorliq (fe'l tagida o'zbekchasi ustiga tushardi — 09.12.2026, foydalanuvchi: «Tagidagi mustatir zamir nega bunaqa?») */
    /* so'zma-so'z ma'nosi bor darsda (tjsz — tarjima3) Таржима o'chiq bo'lsa ham joylash bir xil, ramka — SVG katta quti (09.12.2026 kech, foydalanuvchi:
       «Qizil eski ko'rinish-ku, bittani ichiga degandim», «tarkibda so'zlar qatori o'zgaryapti» → maket → «Bo'ladi»); ma'nosiz darslar — avvalgidek CSS chegara */
    '#tx.tartib.nv.tjsz .ws span.t3r{border-color:transparent!important}' +
    '#tx.tartib.nv.tjsz .ws span[data-i].t3f span.t3y,#tx.tartib.nv.tjsz .ws span[data-i] span.t3y.t3f,#tx.tartib.nv.tjsz .ws span[data-i] span.t3y.lgh{top:auto!important;bottom:calc(100% + 2px);left:3px!important;transform:none!important;font-size:13px!important;line-height:1.25!important;padding:0 5px!important;border:1px dashed currentColor;border-radius:5px;background:var(--cd,#fff)!important;z-index:5}' +
    '#tx.tartib.nv .ws span[data-i].t3f span.t3y,#tx.tartib.nv .ws span[data-i] span.t3y.t3f,#tx.tartib.nv .ws span[data-i] span.t3y.lgh{display:block;position:absolute;left:50%;top:84%;transform:translateX(-50%);font-size:calc(var(--fs,22px)*.58)!important;line-height:1!important;white-space:nowrap;color:var(--co);pointer-events:none;padding:0!important;background:none!important}' +
    /* 2-qavat */
    '.t3k{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:visible;z-index:3}' +
    /* yorliq — ramka tepasidagi kichik til; qatorlar orasida unga joy (row-gap) */
    '.t3c{position:absolute;z-index:4;transform:translateX(-50%);font:600 9px/1.05 system-ui,sans-serif;letter-spacing:0;color:var(--bg);border-radius:4px 4px 0 0;padding:1px 4px 0;white-space:nowrap;pointer-events:none}' +
    '.t3c.t3cb{border-radius:0 0 4px 4px;padding:0 4px 1px}' +
    /* «Таркиб»да bosilgan so'zga yashil fon yo'q — ramka, nom va sim yetarli; fon so'z qutisiga yoyilib, ramkadan chiqib «surkalgan» ko'rinardi
       (09.12.2026, foydalanuvchi: «orqadagi yashil surkalib ketgan menimcha kerakmas endi bu bo'limda» → «Ha, shunday qil»); o'qilayotgan so'z (.pl) — avvalgidek */
    '#tx.tartib .ws span.on:not(.pl){background:transparent!important}' +
    '.t3c .ar{font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:13px;line-height:1;font-weight:400;margin-left:2px;display:inline}' +
    '#tx.tartib .ws{row-gap:8px}' +
    '#tx.tartib.nv .ln.t3dim .ws span[data-i]:not(.t3f),#tx.tartib.nv .ln.t3dim .ws span.t3h:not(.t3f){opacity:.32;transition:opacity .15s}' +
    /* belgilar qatori (A variant) */
    '#lg.t3lg{flex-direction:column!important;align-items:stretch!important;gap:0!important;border-bottom:0!important;padding:4px 0 6px!important}' +
    '#lg.t3lg .lg-z{display:flex;width:100%;align-items:center;gap:8px;border:1px solid var(--bd);background:var(--cd);border-radius:999px;padding:6px 10px;font:600 12.5px/1.2 system-ui,sans-serif;color:var(--tx);cursor:pointer;overflow:hidden}' +
    '#lg.t3lg .lg-z span{flex:0 0 auto;white-space:nowrap}' +
    '#lg.t3lg .lg-z em{font-style:normal;font-weight:800;font-size:10.5px;letter-spacing:.05em;color:var(--mu);margin-right:3px;text-transform:uppercase}' +
    '#lg.t3lg .lg-z i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:2px}' +
    '#lg.t3lg .lg-z b{margin-left:auto;flex:0 0 auto;font-weight:600;color:var(--mu);font-size:15px;line-height:1}' +
    '#lg.t3lg .lg-t{margin:6px 0 0;padding:7px 10px;border-radius:10px;font:400 13.5px/1.45 system-ui,sans-serif;background:var(--cd);border-left:4px solid var(--ac);color:var(--tx);text-align:left}' +
    '#lg.t3lg .lg-t[hidden]{display:none}' +
    '#tx.tartib.nv .ws span.lgd{opacity:.25}' +
    '#tx.tartib.nv .lgh{background:color-mix(in srgb,var(--ac) 14%,transparent)!important;border-radius:6px}' +
    '.t3sh-o{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:60}' +
    '.t3sh{position:fixed;left:0;right:0;bottom:0;max-height:88%;overflow:auto;background:var(--bg);border-radius:22px 22px 0 0;z-index:61;padding:10px 18px calc(22px + env(safe-area-inset-bottom,0px));font-family:system-ui,sans-serif;color:var(--tx);box-shadow:0 -6px 24px rgba(0,0,0,.2);max-width:560px;margin:0 auto}' +
    '.t3sh .hb{width:40px;height:5px;border-radius:3px;background:var(--bd);margin:0 auto 8px}' +
    '.t3sh .hd{display:flex;justify-content:space-between;align-items:center}' +
    '.t3sh h3{margin:0;font-size:18px}' +
    '.t3sh .x{border:0;background:var(--cd);width:32px;height:32px;border-radius:50%;font-size:16px;color:var(--mu);cursor:pointer}' +
    '.t3sh h4{margin:14px 0 4px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--mu)}' +
    '.t3sh h4 em{font-style:normal;text-transform:none;letter-spacing:0;font-weight:600;opacity:.8}' +
    '.t3sh .r{display:grid;grid-template-columns:26px 1fr auto;gap:2px 10px;align-items:center;padding:6px 0;border-top:1px solid var(--bd)}' +
    '.t3sh .r[data-c]:not(.off){cursor:pointer}' +
    '.t3sh .r i{width:14px;height:14px;border-radius:4px;justify-self:center}' +
    '.t3sh .r.off{opacity:.42}.t3sh .r.off small::after{content:" · бу дарсда йўқ";font-style:italic}' +
    '.t3sh .r .t{font-size:14.5px;line-height:1.35}.t3sh .r .t small{display:block;color:var(--mu);font-size:12.5px}' +
    '.t3sh .r .a{font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:21px;direction:rtl}' +
    '.t3sh .ic{font-size:18px;justify-self:center;font-style:normal}' +
    '.t3sh .fr{border:2px solid var(--cx);border-radius:8px;padding:0 6px;color:var(--cx)}' +
    '.t3sh .hz{border:1.5px dashed var(--mu);border-radius:8px;padding:0 6px;color:var(--mu);font-size:17px}' +
    /* «Қоидалар» qutisi */
    '#tx .nqb{display:none}' +
    '#tx.tartib.nv .nqb{display:block;margin:8px 0 2px;padding:8px 12px 6px;border-radius:12px;background:var(--bg);border:1px solid var(--bd);direction:ltr;text-align:left}' +
    /* yopiq turadi, sarlavha bosilsa ochiladi (19.11.2026, foydalanuvchi) */
    '#tx.tartib.nv .nqb:not(.op){padding:4px 12px}.nqb:not(.op) .nq-r{display:none}' +
    '.nqb .fgt{margin-left:auto;font:700 12px/1 system-ui,-apple-system,sans-serif;letter-spacing:0;text-transform:none;color:var(--ac);background:var(--tint,rgba(15,122,79,.1));border-radius:999px;padding:5px 10px}' +
    '.nqb .nq-h{display:flex;align-items:center;gap:6px;min-height:32px;cursor:pointer;-webkit-tap-highlight-color:transparent;font:800 11px/1 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--mu);margin:0}' +
    '.nqb .nq-v{font:400 15px/1 system-ui,sans-serif}.nqb .nq-v::after{content:"▾"}.nqb.op .nq-v::after{content:"▴"}.nqb.op .nq-h{color:var(--tx)}' +
    '.nqb .nq-r{display:flex;flex-wrap:wrap;align-items:center;gap:0 6px;padding:6px;border-top:1px dashed var(--bd);border-radius:8px;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.nqb .nq-h+.nq-r{border-top:0}' +
    '.nqb .nq-m{flex:1 1 0;min-width:0;display:flex;flex-wrap:wrap;align-items:center;gap:2px 10px}' +
    '.nqb .nq-t{flex:0 0 auto;font:600 14.5px/1.35 system-ui,-apple-system,sans-serif;color:var(--tx);white-space:nowrap}' +
    '.nqb .nq-c{flex:1 1 auto;min-width:0;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:2px 10px;font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:calc(var(--fs,22px)*.9);line-height:1.5;direction:rtl}' +
    '.nqb .nq-c>span{white-space:normal;overflow-wrap:anywhere}.nqb .nq-t .ar{font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:1.25em;font-weight:400}' +
    '.nqb .nq-g{flex:0 0 auto;color:var(--mu);font:400 18px/1 system-ui,sans-serif;margin-left:2px}' +
    '.nqb .nq-g::after{content:"›"}.nqb .nq-r.on .nq-g::after{content:"⌄"}' +
    '.nqb .nq-r.on{background:var(--tint,rgba(15,122,79,.08));border-top-color:transparent}' +
    '.nqb .nq-k{display:none;flex:0 0 100%;margin:6px 0 2px;padding:8px 10px;background:var(--cd);border:1px solid var(--bd);border-radius:10px;font:400 13.5px/1.5 system-ui,sans-serif;color:var(--tx);cursor:default}' +
    '.nqb .nq-r.on .nq-k{display:block}' +
    '.nqb .nq-k b{font-weight:800}' +
    '.nqb .nq-k .ar{display:inline;font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:18px;font-weight:400}' +
    '.nqb .nq-k ul{margin:6px 0 0;padding:0;list-style:none}.nqb .nq-k li{margin:0;padding:6px 0;border-top:1px dashed var(--bd)}' +
    '.nqb .nq-k .nq-more{display:inline-block;margin-top:6px;font-weight:700;color:var(--ac);cursor:pointer}' +
    '.nqb .nq-hz{border:1.5px dashed var(--mu);border-radius:8px;padding:0 7px;color:var(--mu)}' +
    /* so'z oynasi (kitob tartibida) */
    '#sb .zo-uz .zp{margin-top:14px}#sb .zo-uz .zp.z1{margin-top:4px}' +
    '#sb .zo-uz .zph{display:flex;align-items:center;gap:14px;margin-bottom:6px}' +
    '#sb .zo-uz .zph::before,#sb .zo-uz .zph::after{content:"";flex:1;height:1.5px;background:var(--bd)}' +
    '#sb .zo-uz .zph .ar{font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:34px;line-height:1.35;display:inline;font-weight:400}' +
    '#sb .zo-uz .zs{display:grid;grid-template-columns:22px 74px 1fr;gap:0 8px;padding:4px 0;align-items:start}' +
    '#sb .zo-uz .zs i{font-style:normal;width:20px;height:20px;border-radius:50%;background:var(--bd);color:var(--mu);font:800 11.5px/20px system-ui,sans-serif;text-align:center;margin-top:3px}' +
    '#sb .zo-uz .zs .l{color:var(--mu);font-size:13.5px;padding-top:3px}' +
    '#sb .zo-uz .zs .v{font-size:15.5px;line-height:1.5}' +
    '#sb .zo-uz .a2{display:block;direction:rtl;text-align:right;font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:17px;line-height:1.6;color:var(--mu)}' +
    '#sb .zo-uz .zb{margin-top:12px;padding:9px 11px;border-radius:10px;border:1.5px solid var(--bd);font-size:15px;line-height:1.5}' +
    '#sb .zo-uz .zb>b{font-weight:800}' +
    '#sb .zo-uz .zn{margin-top:10px;font-size:14px;line-height:1.55;color:var(--mu)}' +
    '#sb .zo-uz .ar{font-family:"DarsNaskh","Noto Naskh Arabic",serif}' +
    '#sb .hk .t3vz{color:var(--tx)}' +
    /* ixcham oyna (27.12.2026): gapning o'zi tepada bir qatorda, «Билмайман» yuqori burchakda, qisqa arabcha e'rob o'zbekchasi yonida */
    '#sb.zk .zg{margin:35px 0 0;padding:3px 0;border-radius:10px;background:var(--bg);overflow:hidden;white-space:nowrap;direction:rtl;font-family:"DarsNaskh","Noto Naskh Arabic",serif;font-size:21px;line-height:1.75;color:var(--mu);-webkit-mask-image:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent);mask-image:linear-gradient(90deg,transparent,#000 22px,#000 calc(100% - 22px),transparent)}' +
    '#sb.zk .zg.zgq{text-align:center}' +
    /* qatordan kitobga (27.12.2026): yorliq bosilsa — qisqa qoida shu yerda, tugmasi — to'lig'iga («Сарф», «Татбиқ», «Эъроб аломатлари») */
    '#sb .zo-uz .zs.lk{cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:10px}#sb .zo-uz .zs.lk .l{color:var(--ac);font-weight:700;white-space:nowrap}#sb.zk .zo-uz .zs{grid-template-columns:22px 78px 1fr;gap:0 7px}#sb.zk .zo-uz .zs .l{font-size:13px}#sb .zo-uz .zs.lk .l::after{content:" ›"}' +
    '#sb .zo-uz .zs.lk.on .l::after{content:" ⌄"}#sb .zo-uz .zs.lk.on i{background:var(--ac);color:var(--cd)}' +
    '#sb .zo-uz .zk-k{margin:4px 0 8px;padding:10px 12px;border-radius:12px;background:var(--cd);border:1.5px solid var(--ac);font-size:14.5px;line-height:1.55}#sb .zk-k .kt small{color:var(--mu);font-weight:600;font-size:13px;margin-left:8px}#sb .zk-k .kz{text-align:center;font-size:23px}' +
    '#sb .zk-k .kt{font-weight:800;font-size:15px;margin-bottom:3px}#sb .zk-k .ar{font-size:19px;line-height:1.5}' +
    '#sb .zk-k .ks{display:flex;flex-direction:row-reverse;justify-content:space-around;gap:6px;margin:6px 0;text-align:center}#sb .zk-k .ks .ar{display:block;font-size:25px;line-height:1.5}#sb .zk-k .ks small{color:var(--mu);font-size:12px}' +
    '#sb .zk-k .km{display:inline-block;margin-top:4px;color:var(--ac);font-weight:700;cursor:pointer}#sb .zk-k ul{margin:4px 0 0;padding:0;list-style:none}#sb .zk-k li{padding:6px 0;border-top:1px dashed var(--bd)}' +
    '#sb .zk-k .kb{display:block;margin-top:9px;padding:9px 12px;border-radius:10px;background:var(--ac);color:var(--cd);font-weight:700;font-size:14.5px;text-align:center;text-decoration:none}' +
    '#sb.zk .zg span{display:inline-block;padding:0 4px}#sb.zk .zg span.zga{color:var(--tx);background:var(--cd);border-radius:8px;box-shadow:0 0 0 1.5px var(--ac);padding:0 8px;margin:0 3px}' +
    '#sb.zk .zg span.zga.zgh{box-shadow:none;outline:1.6px dashed var(--mu);outline-offset:-1px}' +
    'html.kd #sb.zk .zg{display:none}' +
    '#sb.zk .zo-mid .big:has(b.t3hz){padding-bottom:14px}' +
    '#sb.zk .zg+.zo-hd{margin-top:8px}html.kd #sb.zk .zg+.zo-hd{margin-top:36px}' +
    '#sb.zk .zo-bm{position:absolute;top:10px;right:12px;margin:0;height:36px;padding:0 12px;font-size:13.5px;gap:6px}#sb.zk .zo-bm svg{width:16px;height:16px}' +
    '#sb.zk .zo-uz .zs .v{display:flex;flex-wrap:wrap;align-items:baseline;column-gap:10px}#sb.zk .zo-uz .zs .a2{margin-left:auto}' +
    '#sb.zk .zo-uz .zs .ng{flex:0 0 100%;color:var(--mu);font-size:12px;letter-spacing:-.15px;line-height:1.4}' +
    /* mahzuf so'z oynasi (09.12.2026): sarlavhadagi so'z uzuq ramkada, «маҳзуф» yorlig'i */
    '#sb .zo-mid .big b.t3hz{display:inline-block;border:1.6px dashed var(--mu);border-radius:12px;padding:0 12px}' +
    '#sb .hk .t3hzt{color:var(--mu);font-weight:600}' +
    /* «Ҳозирги жой» */
    '.t3now{display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--t3nb,230px) + env(safe-area-inset-bottom,0px));z-index:19;background:var(--ac);color:#fff;border:0;border-radius:999px;padding:10px 18px;font:700 14px/1 system-ui,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.2);cursor:pointer;white-space:nowrap}' +
    '.t3now.on{display:block}' +
    /* har gap kartasida ▶ — chap yuqori burchakda, chegaraga mingashib (matnni yopmaydi) */
    '#tx.nv .ln{position:relative}' +
    '#tx.nv .t3pl{position:absolute;top:-11px;left:-5px;z-index:2;width:30px;height:30px;border-radius:50%;border:1px solid var(--bd);background:var(--cd);color:var(--ac);display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.12);-webkit-tap-highlight-color:transparent}' +
    '#tx.nv .t3pl.on{background:var(--ac);color:var(--cd);border-color:var(--ac)}' +
    '#tx.nv .t3pl svg{display:block}' +
    '#tx.nv .t3gn{position:absolute;top:-9px;right:12px;z-index:2;min-width:18px;height:17px;padding:0 5px;box-sizing:border-box;border:1px solid var(--bd);border-radius:9px;background:var(--cd);color:var(--mu);font:600 11px/15px system-ui,-apple-system,sans-serif;text-align:center;pointer-events:none;-webkit-user-select:none;user-select:none}';
  document.head.appendChild(st);

  /* ===================== yordamchilar ===================== */
  var ARX = /[؀-ۿ]/;
  function bare(s) { return String(s).replace(/[ً-ْٰـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/[^ء-ي]/g, '') }
  function lc(s) { return String(s).replace(/[^ء-يٱ]/g, '').length }
  function esc(t) { return String(t).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c] }) }
  /* arabcha bo'lak — qavslari bilan bitta o'ngdan-chapga bo'lak (vaqf: «وَ(الْأَمْرُ) هَكَذَا» chalkashmasin) */
  function arw(s) { return esc(s).replace(/\(?[؀-ۿ](?:[؀-ۿً-ْٰ\s،؛…()]*[؀-ۿً-ْٰ)])?/g, function (m) { return '<bdi class="ar">' + m + '</bdi>' }) }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1) }
  function tartib() { return tx.classList.contains('tartib') }
  function lines() { return tx.querySelectorAll('.ln') }
  function wEl(k) { return tx.querySelector('.ws span[data-i="' + k + '"]') }
  /* so'z matni (yashirin zamirsiz) */
  function wt(e) { var q = e.querySelectorAll('span.q3'); return q.length ? [].map.call(q, function (z) { return z.textContent }).join('') : e.textContent }

  /* ---------- IRB qatorini tahlil: tur va rang ---------- */
  var TYP = /^(жамъ вови — муттасил замир|(?:бориз )?муттасил замир|мунфасил замир|ажратиш \(фасл\) замири|муаннас учун исм ишора|исм ишора|исм мавсул|исм истифҳом|истифҳом исми|лафзи жалола|исм шарт|шарт исми)\s+бўлиб,?\s*(у\s+)?/;
  /* kitob qolipi «бориз муттасил замир бўлиб, у фоил» (32-dars) = «муттасил замир бўлиб фоил»: vergul vazifani turdan ajratib qo'yardi — zamir qora qolardi,
     oynada «Вазифаси» chiqmasdi (25.12.2026, foydalanuvchi, 102-dars كُنْتَ) */
  function bz(u) { return String(u).replace(/(замир бўлиб),\s*(у\s)/, '$1 $2') }
  function seg0(u) { return String(u).replace(/«[^»]*»|\([^)]*\)/g, function (m) { return m.replace(/,/g, '\u0001') }).split(/,\s*/)[0].replace(/\u0001/g, ',') }   /* «…» va (…) ichidagi vergul bo'lmaydi (23.11.2026: «юринглар, тезланглар») */
  function hn(u) { return String(u).replace(/^таъкид, насб ва масдар ҳарфи/, 'таъкид ва насб ва масдар ҳарфи') }   /* 91/16 أَنَّ (18.12.2026) */
  function isHarf(u) {
    var f = seg0(hn(u));
    if (/бўлиб/.test(bez(f))) return false;
    return /ҳарфи|ҳарф(\s|$|\()|^нафий$|^нафий\s|^(ت муаннаслик|ن сақловчи|сақловчи ҳарф|ا фарқлаш|و ишбоъ|вовул)/.test(f);
  }
  function isFsuf(u) { return /^(ت муаннаслик|таънис ҳарфи|ن сақловчи|сақловчи ҳарф|ا фарқлаш|و ишбоъ)/.test(u) }
  function bez(f) { return f.replace(/«[^»]*»|\([^)]*\)/g, '') }   /* qavs / «» ichidagi izoh («… бўлиб қолди») — turni belgilamaydi (18.12.2026) */
  function rowK(u) {
    var f = seg0(u);
    if (isHarf(u)) return 'h';
    if (/замир бўлиб|замири/.test(f)) return 'z';
    if (!/бўлиб/.test(bez(f)) && /феъл/.test(bez(f))) return 'f';
    return 'n';
  }
  function roleOf(u) { var f = seg0(u), m = f.match(TYP); var r = m ? f.slice(m[0].length) : f; return r.replace(/^(лафзи жалола\s+бўлиб\s+)?музоф\s+бўлиб\s+/, '') }
  function roleC(r) {
    if (/^фасл замир|^ажратиш \(фасл\)/.test(r)) return '0';   /* izohidagi «мубтадо ва хабарни ажратиб» rang bermasin (73-dars) */
    if (/ноиби фоил/.test(r)) return 'co';
    if (/фоил/.test(r) && !/фоилдан/.test(r)) return 'co';
    if (/мафъулун мутлақ|мафъули мутлақ|мафъулун лаҳу|мафъулун маъаҳу|мафъулун фийҳ/.test(r)) return 'cn';
    if (/мафъул/.test(r)) return 'cb';
    if (/музофун илайҳ/.test(r)) return 'cj';
    if (/нинг исми|^исми|мубтадо/.test(r)) return 'cm';
    if (/нинг хабари|^хабар/.test(r)) return 'cx';
    if (/^мажрур|мажрур$/.test(r)) return 'cj';
    if (/га маътуф|^маътуф|сифат|бадал|таъкид/.test(r)) return '^';
    if (/зарф|^ҳол|ҳол$|тамйиз|мустасно|мунодо/.test(r)) return 'cn';
    if (/фасл|ажратиш/.test(r)) return '0';
    return '?';
  }
  /* inna / kana sherigi harf: «таъкид ҳарфи», «таъкид ва масдар ҳарфи», «истидрок ҳарфи» (لَكِنَّ — tashdidli) ham (18.12.2026) */
  function knRow(x) { return harfC(x.u) == 'cz' || (/^(таъкид|истидрок)/.test(hn(x.u)) && /نَّ/.test(x.t)) }
  function harfC(u) {
    u = hn(u);
    if (/жар ҳарфи/.test(u)) return 'jh';
    if (/ўхшатиш|истидрок ва насб|таъкид ва насб|орзу|умид|инкор қилиш ҳарфи|зотни инкор|лил жинс|жинсни/.test(u)) return 'cz';
    if (/насб|жазм|наҳий|тақиқ/.test(u)) return 'cd';
    return '0';
  }
  function naqis(u) { return /ноқис|бошлаш феъли|яқинлик феъли|афъолуш шуруъ|كَانَ нинг шакли|синглиси/.test(u) }   /* «афъоли хамса» — noqis emas (18.12.2026) */
  var CVC = { m: 'cm', x: 'cx', f: 'cf', o: 'co', b: 'cb', j: 'cj', h: 'cn', '-': 'cn', '>': 'jh' };
  function holC(j) { return j == 'J' ? 'cj' : j == 'N' ? 'cn' : '' }

  /* so'zni bo'laklarga (oldidagi harf, asos, zamir) ajratish — harflar soni bo'yicha (tarkib2.js split bilan bir xil) */
  function split(t, forms) {
    var c = forms.map(lc), n = c.reduce(function (a, b) { return a + b }, 0), w = lc(t);
    if (n != w) for (var i = 1; i < forms.length; i++) if (bare(forms[i - 1]) == 'ل' && bare(forms[i]).indexOf('ال') == 0) { c[i]--; n--; }
    if (n != w || forms.length < 2) return null;
    var seg = forms.map(function () { return '' }), p = 0, left = c.slice();
    for (var k = 0; k < t.length; k++) {
      var ch = t[k];
      if (/[ء-يٱ]/.test(ch)) { while (p < c.length - 1 && left[p] == 0) p++; left[p]--; }
      seg[p] += ch;
    }
    return seg;
  }

  /* split bo'lolmasa (qatorlar harflari matnga teng emas) — qatorlar so'z ustidan birma-bir yuritiladi (25.12.2026; oldin butun so'z bitta rangda qolardi):
     - guruh qatori («فِي بَيْتِهَا — шибҳи жумла…»), mahzuf so'z, oldingi so'zdagi harf (عَلَى) — tashlab o'tiladi;
     - fe'l to'liq yozilgan bo'lsa (يَأْكُلُونَ + و) — foil so'z ichidan ajratiladi, oxirgi ن fe'l rangida (`n`);
     - لِ + ال / اللَّه, ى → ي, ة → ت, tushgan alif (اِخْتَفَى → اِخْتَفَتْ), qo'shilgan harf (كُلُو + وا, إِنْ + نَا).
     So'z to'liq qoplanmasa — null (ذَلِكَ: bitta rangda). Qaytaradi: [{ t, z — qator, n }] */
  function parcha(txt, rows) {
    function nr(s) { return bare(String(s).replace(/ٱ/g, 'ا')).replace(/ى/g, 'ي').replace(/ة/g, 'ت') }
    var W = nr(txt), p = 0, S = [], i;
    for (i = 0; i < rows.length; i++) {
      var r = rows[i], a = nr(r.t), l = S[S.length - 1], N = W.length; if (!a || /\s/.test(r.t.trim())) continue;
      function at(x, q) { return x && W.substr(q, x.length) == x }
      var pr = p && W[p - 1] == 'ل' && /^ال/.test(a);
      if (at(a, p)) S.push({ z: i, a: p, b: p += a.length });
      else if (pr && at(a.slice(1), p)) S.push({ z: i, a: p, b: p += a.length - 1 });
      else if (pr && at(a.slice(2), p)) S.push({ z: i, a: p, b: p += a.length - 2 });
      else if (/ي$/.test(a) && at(a.slice(0, -1) + 'ا', p)) S.push({ z: i, a: p, b: p += a.length });   /* سَقَى → سَقَاهُ */
      else if (r.k == 'f' && /[اي]$/.test(a) && at(a.slice(0, -1), p)) S.push({ z: i, a: p, b: p += a.length - 1 });
      else if (l && l.b - l.a > 1 && (r.k == 'z' || /^жамъ вови/.test(r.u)) && p + a.length - 1 <= N && (p < N || a.length == 1 && a == 'ي' && rows[l.z].k == 'h') && at(a, p - 1)) { l.b = p - 1; S.push({ z: i, a: p - 1, b: p += a.length - 1 }) }
      else if (l && p == N && r.k == 'z' && rows[l.z].k == 'f' && /^[اوي]$/.test(a) && at(a + 'ن', N - 2)) { l.b = N - 2; S.push({ z: i, a: N - 2, b: N - 1 }, { z: l.z, a: N - 1, b: N, n: 1 }) }
    }
    if (p != W.length || S.length < 2) return null;
    var c = -1, j = 0; S.forEach(function (x) { x.t = '' });
    for (i = 0; i < txt.length; i++) { if (/[ء-ي]/.test(txt[i]) && txt[i] != 'ـ' || txt[i] == 'ٱ') { c++; while (j < S.length - 1 && c >= S[j].b) j++ } S[j].t += txt[i] }
    return c + 1 == W.length ? S : null;
  }

  /* ===================== 1-qavat: so'zlar tahlili ===================== */
  var WD = {}, LW = [], GH = [], FR = [], RELS = {}, SEGS = [];
  function analyse() {
    WD = {}; LW = [];
    [].forEach.call(lines(), function (ln, L) {
      LW[L] = [];
      [].forEach.call(ln.querySelectorAll('.ws span[data-i]'), function (e) {
        var k = e.getAttribute('data-i'), p = k.split('-'), i = +p[1], E = IRB[k] || {};
        var rows = (E.k || []).filter(function (x) { return x[0] }).map(function (x) { var u = bz(x[1]); return { t: x[0], u: u, k: rowK(u) } });
        var nrows = (E.k || []).filter(function (x) { return !x[0] }).map(function (x) { return x[1] });
        var mi = 0; for (var z = 0; z < rows.length; z++) if (rows[z].k != 'h') { mi = z; break }
        var w = { e: e, k: k, L: L, i: i, E: E, rows: rows, nrows: nrows, mi: mi, j: E.j || '', mc: '', role: '', isF: false, harf: false, tob: null, yz: '' };
        var r = rows[mi];
        if (r) {
          w.role = roleOf(r.u);
          if (r.k == 'f') { w.isF = true; w.mc = naqis(r.u) ? 'cz' : 'cf'; var y = r.u.match(/(?:жоиз|вожиб) ҳолдаги (\S+) мустатир замир[^,]*,?\s*(.*)/); if (y) { w.yz = y[1]; w.yzc = /исми|мубтадо/.test(y[2]) ? 'cm' : 'co' } }
          else if (r.k == 'h') { w.harf = true; w.mc = knRow(r) ? 'cz' : harfC(r.u); }
          else {
            var c = roleC(w.role), cv = CV[k];
            if (c == '?') c = (cv && CVC[cv]) || holC(w.j) || '0';
            w.mc = c;
          }
        } else w.mc = (CV[k] && CVC[CV[k]]) || holC(w.j) || '0';
        if (w.mc != 'cz' && rows.some(function (x) { return x.k == 'h' && knRow(x) })) { w.knh = true; if (w.mc == '0') w.mc = 'cz' }   /* وَإِنَّ، وَلَا (jins) — ramkasi kana / inna rangida */   /* so'z ichida inna / kana sherigi (وَإِنَّ، لَكِنَّهَا) */
        WD[k] = w; LW[L][i] = w;
      });
      /* tobe' (sifat, ma'tuf, badal, ta'kid) — ergashgan so'z rangida */
      LW[L].forEach(function (w) {
        if (!w || w.mc != '^') return;
        var t = takZ(w) || tobe(w), u = (w.rows[w.mi] || {}).u || '';
        w.tl = /маътуф/.test(u) ? 'маътуф' : /бадал/.test(u) ? 'бадал' : /таъкид/.test(u) ? 'таъкид' : 'сифат';
        w.tob = t.k; w.mc = t.c || holC(w.j) || (CV[w.k] && CVC[CV[w.k]]) || '0';   /* ergashgani oldingi qatorda (89-dars 21-qator) — rangi CATOV dan */
      });
    });
  }
  function findTxt(L, before, a) {
    var b = bare(a); if (!b) return null;
    for (var i = before - 1; i >= 0; i--) { var w = LW[L][i]; if (w && (bare(wt(w.e)) == b || bare(wt(w.e)).replace(/^[وف]/, '') == b || bare(w.rows[w.mi] ? w.rows[w.mi].t : '') == b)) return w }
    for (var i2 = 0; i2 < LW[L].length; i2++) { var w2 = LW[L][i2]; if (w2 && bare(wt(w2.e)) == b) return w2 }
    return null;
  }
  /* ta'kid olmoshi (أَنْتَ): «X даги كَ / мустатир замирдан таъкид» — o'sha zamir rangida va o'sha so'zga ulanadi, oldingi begona so'zga emas (25.12.2026) */
  function takZ(w) {
    var r = w.rows[w.mi], m = r && r.k == 'z' && r.u.match(/замир бўлиб (?:([؀-ۿ]+) даги )?(?:(мустатир) замир|([؀-ۿ]+) )дан таъкид/); if (!m) return null;
    var b = m[3] && bare(m[3]);
    function zc(o) {
      if (m[2]) return o.yz ? o.yzc : '';
      var z = o.rows.filter(function (x) { return x.k == 'z' && bare(x.t) == b })[0]; return z ? zamC(z, o) : '';
    }
    for (var i = w.i - 1; i >= 0; i--) {
      var o = LW[w.L][i]; if (!o || (m[1] && bare(wt(o.e)).replace(/^[وف]/, '') != bare(m[1]).replace(/^[وف]/, ''))) continue;
      var c = zc(o); if (c && c != '0') return { c: c, k: o.k };
    }
    return null;
  }
  function tobe(w) {
    /* mavsufi mahzuf sifat (كَثِيرًا، جَيِّدًا — masdar hazf qilingan): oldingi begona ismga bog'lanmaydi, rangi — o'z holatidan (24.12.2026) */
    if (w.nrows.some(function (x) { return /олдидан маҳзуф/.test(x) && /ўзи мавсуф/.test(x) })) return { c: holC(w.j), k: null };
    var r = w.rows[w.mi], m = r && r.u.match(/^(.+?) га маътуф/);
    if (m && ARX.test(m[1])) { var t = findTxt(w.L, w.i, m[1]); if (t) return { c: t.mc == '^' ? '' : t.mc, k: t.k } }
    for (var i = w.i - 1; i >= 0 && i >= w.i - 9; i--) {
      var c = LW[w.L][i]; if (!c || c.harf || c.mc == '^' || c.mc == '0' || c.mc == '') continue;
      if (c.isF && !w.isF) continue;
      if (w.j && c.j && w.j != c.j) continue;
      return { c: c.mc, k: c.tob && c.tl == 'сифат' && w.tl != 'маътуф' ? c.tob : c.k };
    }
    return { c: '', k: null };
  }

  /* qo'shilgan zamir rangi — vazifasidan */
  function zamC(r, w) { var c = roleC(roleOf(r.u)); return c == '?' || c == '^' ? (/жар ўринда/.test(r.u) ? 'cj' : /насб ўринда/.test(r.u) ? 'cn' : c == '^' ? w.mc : '0') : c }
  /* so'z ichini bo'laklab bo'yash */
  function paint() {
    Object.keys(WD).forEach(function (k) {
      var w = WD[k], e = w.e;
      (e.className.match(/\b(p[a-z]|iz|izr|izl|izm|zc-\S+|kx|n-\S+|t3\S*)\b/g) || []).forEach(function (c) { e.classList.remove(c) });
      var txt = wt(e), segs = w.rows.length > 1 ? split(txt, w.rows.map(function (r) { return r.t })) : null;
      segs = segs ? segs.map(function (t, z) { return { t: t, z: z } }) : w.rows.length > 1 ? parcha(txt, w.rows) : null;
      var mcls = 'n-' + (w.mc || '0');
      e.classList.add(mcls);
      w.segc = [];
      if (segs) {
        var fc = w.isF ? w.mc : '';
        e.innerHTML = segs.map(function (g) {
          var z = g.z, r = w.rows[z], c;
          if (z == w.mi) c = w.mc;
          else if (r.k == 'h') c = (fc && isFsuf(r.u)) ? fc : harfC(r.u);
          else if (r.k == 'f') c = naqis(r.u) ? 'cz' : 'cf';
          else if (r.k == 'z') c = zamC(r, w);
          else { c = roleC(roleOf(r.u)); if (c == '?' || c == '^') c = w.mc; }
          w.segc[z] = c || '0';
          return '<span class="q3 n-' + (c || '0') + (g.n ? ' q3n' : z == w.mi ? ' q3m' : '') + '">' + esc(g.t) + '</span>';
        }).join('');
      } else {
        e.innerHTML = '<span class="q3 q3m ' + mcls + '">' + esc(txt) + '</span>';
        w.segc = [w.mc || '0'];
      }
      if (w.yz) e.insertAdjacentHTML('beforeend', '<span class="t3y n-' + w.yzc + '">' + w.yz + '</span>');
    });
  }

  /* ===================== mahzuf so'z, ramka, bog'lanishlar ===================== */
  function tq(src) { var m = src.match(/бўлмиш (?:маҳзуф )?([؀-ۿً-ْٰ]+)/) || src.match(/\(([؀-ۿً-ْٰ]+)\)/); return m ? m[1] : '' }
  function ghosts() {
    [].forEach.call(tx.querySelectorAll('.ws span.t3h'), function (g) { g.remove() });
    [].forEach.call(tx.querySelectorAll('.ws span.t3hv'), function (e) { e.classList.remove('t3hv') });
    GH = [];
    function add(L, before, t, why, kind, grp) {
      var w = LW[L] && LW[L][before]; if (!w || !t) return null;
      var g = document.createElement('span'); g.className = 't3h' + (kind == 'm' ? ' t3hm' : ''); g.textContent = t; g.setAttribute('data-h', GH.length);
      /* so'z boshida وَ / فَـ bo'lsa — yashirin so'z harfdan KEYIN, so'z ichida: وَ(كَائِنٌ) مِنْ … (harf butun gapni bog'laydi, yashirin so'z — gap ichida;
         so'z oynasidagi «Гапнинг фаразан кўриниши» bilan bir xil). 13.12.2026, foydalanuvchi: «Nega unda hato joyga qo'yganding» → «Hop». Ma'lumot o'zgarmaydi */
      var q = w.e.querySelectorAll(':scope>.q3');
      /* bo'laklanmagan so'z (وَلَهَا، وَإِلَيْهِ، وَهَكَذَا — qismlari matnga to'g'ri kelmagan), lekin tahlilida birinchi qism و harfi: ko'rinish uchun وَ ajratiladi */
      if (q.length == 1 && w.rows && w.rows.length > 1 && w.rows[0].k == 'h' && /^وَ?$/.test(w.rows[0].t)) {
        var m0 = q[0].textContent.match(/^و[\u064B-\u0652\u0670]*/);
        if (m0 && q[0].textContent.length > m0[0].length) {
          var v = document.createElement('span'); v.className = 'q3 n-' + (harfC(w.rows[0].u) || '0'); v.textContent = m0[0];
          q[0].textContent = q[0].textContent.slice(m0[0].length); w.e.insertBefore(v, q[0]); q = w.e.querySelectorAll(':scope>.q3');
        }
      }
      var h0 = q.length > 1 && q[0].textContent.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
      if (h0 == 'و' || h0 == 'ف') { w.e.insertBefore(g, q[1]); w.e.classList.add('t3hv') } else w.e.parentNode.insertBefore(g, w.e);
      var o = { L: L, i: before, t: t, why: why, kind: kind, grp: grp || null, e: g }; GH.push(o); return o;
    }
    Object.keys(G).forEach(function (L) {
      (G[L] || []).forEach(function (g) {
        if (g[3] != 's') return;
        var d = g[2];
        var mb = d.match(/маҳзуф мубтадо ([؀-ۿً-ْٰ]+)/);
        if (mb) add(+L, g[0], mb[1], 'маҳзуф мубтадо', 'm', g);
        if (/маҳзуф/.test(d)) { var t = tq(d.replace(/маҳзуф мубтадо [؀-ۿً-ْٰ]+/, '')); if (t) { var o = add(+L, g[0], t, d.replace(/^шибҳи жумла — ?/, ''), 'k', g); if (o) g.gh = o } }
      });
    });
    Object.keys(WD).forEach(function (k) {
      var w = WD[k];
      w.nrows.forEach(function (u) {
        var m = u.match(/^мубтадоси маҳзуф.*?\(([؀-ۿً-ْٰ ]+)\)/), o = m && add(w.L, w.i, m[1], 'маҳзуф мубтадо', 'm'); if (o) o.u = u;
      });
    });
  }
  /* xabar bo'lgan jumla: arabcha e'robda «وَجُمْلَةُ «…» فِي مَحَلِّ رَفْعٍ خَبَرُ …» bo'lsa-yu, TKG da guruhi bo'lmasa —
     guruh qo'shiladi (eski darslar, 19.11.2026): ramka va mubtado ipi shundan chiqadi. «…» — jumla bo'lak oxirigacha */
  function jx() {
    Object.keys(WD).forEach(function (k) {
      var w = WD[k], row = LW[w.L]; if (!row) return;
      (w.E.a || []).forEach(function (p) {
        var m = (p[1] || '').match(/جُمْلَةُ «([^»]+)» فِي مَحَلِّ (رَفْعٍ|نَصْبٍ) خَبَرُ/); if (!m) return;
        var toks = m[1].replace(/…/g, ' ').trim().split(/\s+/), t0 = bare(toks[0]), i0 = -1;
        if (!t0) return;
        function hit(i) { var o = row[i]; if (!o) return false; var b = bare(wt(o.e)); return b == t0 || b.replace(/^[وف]/, '') == t0 }
        for (var d = 0; d < row.length && i0 < 0; d++) { if (hit(w.i - d)) i0 = w.i - d; else if (hit(w.i + d)) i0 = w.i + d }
        if (i0 < 0) return;
        var end = Math.min(row.length - 1, i0 + toks.length - 1);
        if (/…/.test(m[1])) { end = row.length - 1; (TT[w.L] || []).forEach(function (t) { if (t[0] >= i0 && t[0] < end) end = t[0] }) }
        var g = G[w.L] = G[w.L] || [];
        if (g.some(function (x) { return x[3] == 'j' && x[0] <= i0 && x[1] >= end })) return;
        g.push([i0, end, 'жумла — хабар, ' + (m[2] == 'رَفْعٍ' ? 'раф' : 'насб') + ' ўринда', 'j']);
      });
    });
  }
  /* ramka (doim): bo'lak so'zlari rangi gapdagi o'rnini ko'rsatmasa — o'sha o'rin rangidagi ramka */
  function frames() {
    FR = [];
    Object.keys(G).forEach(function (L) {
      (G[L] || []).forEach(function (g) {
        var d = g[2], c = '';
        if (g[3] == 's') { if (/хабар/.test(d) && !/сифат/.test(d)) c = 'cx'; else if (/ноиби фоил/.test(d)) c = 'co'; }
        else if (g[3] == 'j') { if (/хабар/.test(d)) c = 'cx'; else if (/мафъул|мақули қавл/.test(d)) c = 'cb'; else if (/ноиби фоил|фоил ўрнида/.test(d)) c = 'co'; }
        if (c) FR.push({ L: +L, a: g[0], b: g[1], c: c, g: g, gh: g[3] == 's' && c == 'cx' && g.gh && /маҳзуф хабар/.test(d) ? g.gh : null });
      });
    });
    /* bir so'zda ikki ramka bo'lsa — kattasi */
    FR.sort(function (p, q) { return (q.b - q.a) - (p.b - p.a) });
    var used = {};
    FR = FR.filter(function (f) { for (var i = f.a; i <= f.b; i++) if (used[f.L + '-' + i]) return false; for (var j = f.a; j <= f.b; j++) used[f.L + '-' + j] = 1; return true });
    FR.forEach(function (f) {
      var E = frEls(f);
      E.forEach(function (e, n) { e.classList.add('t3r', 't3rc-' + f.c); e.t3fr = f; if (n == 0) e.classList.add('t3s'); if (n == E.length - 1) e.classList.add('t3e') });
      for (var i = f.a; i <= f.b; i++) { var w = LW[f.L][i]; if (w) w.fr = f }
    });
    rowFix();
  }
  /* ramka elementlari tartibda: mahzuf xabar (bo'lsa) + so'zlar */
  /* mahzuf xabar bo'lsa — ramka faqat o'zida: katta kitoblarda xabar — o'sha, zarf / jar-majrur unga mutaalliq (18.11.2026, foydalanuvchi) */
  function frEls(f) { if (f.gh) return [f.gh.e]; var o = []; for (var i = f.a; i <= f.b; i++) if (LW[f.L][i]) o.push(LW[f.L][i].e); return o }
  /* nishon doimiy ramkada bo'lsa — o'sha qatordagi butun ramka qutisi (sim ramkaning o'rtasiga ulanadi) */
  /* sim nishoni: mahzuf xabar bo'lsa — o'zi (katta kitoblardagidek xabar — o'sha; 18.11.2026, foydalanuvchi), aks holda doimiy ramka butunicha */
  /* yashirin zamir (fe'l tagida) ko'rinib turgan bo'lsa — ramka uni ham o'z ichiga oladi: pastki chiziq zamir ostidan o'tadi (19.11.2026, foydalanuvchi) */
  function yzQ(els) { var o = []; els.forEach(function (x) { var y = x && x.querySelector && x.querySelector('.t3y'); if (y && y.offsetParent) o.push(y.getBoundingClientRect()) }); return o }
  function yzX(els, LL) { yzQ(els).forEach(function (q) { LL.forEach(function (z) { if (q.left < z.r && q.right > z.l && q.top < z.b + 30) z.b = Math.max(z.b, q.bottom + 6) }) }) }
  function yzB(te, r) {
    var o = { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    yzQ(te.t3fr ? frEls(te.t3fr) : [te]).forEach(function (q) { if (q.left < o.right && q.right > o.left && q.top < o.bottom + 30) o.bottom = Math.max(o.bottom, q.bottom + 6) });
    return o;
  }
  function frT(te, rel) { return te.classList.contains('t3r') && rel.tl && !te.classList.contains('t3h') ? frBox(te) : frR(te) }
  function frBox(te) {
    var q = frR(te), f = te.t3fr; if (!f) return q;
    var m = (q.top + q.bottom) / 2, z = { left: q.left, right: q.right, top: q.top, bottom: q.bottom };
    frEls(f).forEach(function (x) { var r = frR(x); if (Math.abs((r.top + r.bottom) / 2 - m) < 14) { z.left = Math.min(z.left, r.left); z.right = Math.max(z.right, r.right); z.top = Math.min(z.top, r.top); z.bottom = Math.max(z.bottom, r.bottom) } });
    z.width = z.right - z.left; return z;
  }
  /* ramka qatordan qatorga o'tsa — bo'linish joyida ochiq qoladi (t3o) */
  /* Qatorlarga bo'lish (23.12.2026): brauzer so'zlarni birin-ketin to'ldiradi va uzun o'zbekcha ma'noli so'z yolg'iz qolib ketardi. Bu yerda bo'linish
     hisoblanadi: qatorlar soni eng kam, bitta so'zli qator iloji boricha yo'q, bo'sh joy qatorlarga teng. O'lchov doim ma'nolar enida (#tx.tjo —
     «Таржима» o'chiq bo'lsa ham), shuning uchun «Таржима» yoqilsa-o'chsa so'z o'z qatorida qoladi (09.12.2026 qarori); o'chiqda so'zlar faqat zichlashadi */
  /* yashirin olmosh (mustatir zamir) bosilganda fe'ldan keyin, yonida chiqadi (09.12.2026) — fe'l bilan keyingi so'z orasida shunga joy qoldiriladi:
     --zo — ma'nolar enida, --zz — zich holatda (23.12.2026: zichlashda joy yetmay, tepaga chiqib ketardi) */
  function zamJoy(ish, v) {
    ish.forEach(function (o) {
      var g = parseFloat(getComputedStyle(o.ws).columnGap) || 0;
      o.U.forEach(function (u, n) {
        var y = u.e.querySelector('span.t3y'); if (!y) return;
        var s0 = y.parentNode, l = 1e9, l0 = 1e9;
        [].forEach.call(u.e.querySelectorAll('.q3'), function (a) { var b = a.getBoundingClientRect(); if (!b.width) return; l0 = Math.min(l0, b.left); if (s0.contains(a)) l = Math.min(l, b.left) });
        y.classList.add('lgh'); var w = y.offsetWidth; y.classList.remove('lgh');
        var m = l > l0 + 1 || !w || n == o.U.length - 1 ? 0 : Math.max(0, w + 6 - (l - u.e.getBoundingClientRect().left) / u.k - g);
        u.e.classList.add('t3zj'); u.e.style.setProperty(v, m.toFixed(1) + 'px');
        u.z = Math.max(u.z || 0, m);
      });
    });
    if (v == '--zz') ish.forEach(function (o) { o.U.forEach(function (u) { if (u.z != null) u.w += u.z - Math.min(0, u.ml) }) });
  }
  var QK = '', QB = 0;
  function qator(yangi0) {
    if (!tartib()) return;
    /* matn, ekran eni va yozuv kattaligi o'zgarmagan bo'lsa — qayta hisoblanmaydi (sekin telefonda har bosishda kutilmasin) */
    if (yangi0) QB++;
    var prb = document.getElementById('t3prb'), qk = [QB, tx.clientWidth, prb ? prb.offsetWidth : 0].join('|');
    if (qk == QK && tx.querySelector('.t3sp,.t3qb')) return; QK = qk;
    [].forEach.call(tx.querySelectorAll('.t3br'), function (e) { e.remove() });
    [].forEach.call(tx.querySelectorAll('.t3zj'), function (e) { e.classList.remove('t3zj') });
    tx.classList.add('tjo');
    if (window.TJ3 && TJ3.tekis) TJ3.tekis();
    var ish = [];
    [].forEach.call(tx.querySelectorAll('.r1'), function (r) {
      var ws = r.querySelector('.ws'), p = r.firstElementChild; if (!ws) return;
      p = p && p.matches('.sp') ? p : null;
      r.classList.toggle('t3sp', !!p);
      ish.push({ ws: ws, p: p });
    });
    ish.forEach(function (o) {
      var ws = o.ws, k = ws.offsetWidth ? ws.getBoundingClientRect().width / ws.offsetWidth : 1;   /* kompyuterda kattalashtirilgan ko'rinish (zoom) */
      o.W = ws.getBoundingClientRect().width / k; o.g = parseFloat(getComputedStyle(ws).columnGap) || 0;
      o.pw = o.p ? o.p.getBoundingClientRect().width / k : 0; o.U = [];
      [].forEach.call(ws.children, function (e) {
        var w = e.getBoundingClientRect().width / k; if (!w) return;
        var c = getComputedStyle(e), n = e.matches('span[data-i]') ? 1 : e.querySelectorAll('span[data-i]').length;
        o.U.push({ e: e, w: w + (parseFloat(c.marginLeft) || 0) + (parseFloat(c.marginRight) || 0), n: n, k: k, ml: parseFloat(c.marginLeft) || 0 });
      });
    });
    if (tx.classList.contains('tjsz')) zamJoy(ish, '--zo');
    tx.classList.remove('tjo');
    /* zich holat («Таржима» o'chiq) oralig'i kengroq (ramka va sim sig'sin) — ma'nosi qisqa so'zlarda qator shu holatda uzunroq chiqishi mumkin:
       birlik eni ikkalasidan kattasi (oraliq farqi qo'shib) */
    if (tx.classList.contains('tjsz')) {
      tx.classList.add('tjz');
      ish.forEach(function (o) {
        var f = (parseFloat(getComputedStyle(o.ws).columnGap) || 0) - o.g;
        o.U.forEach(function (u) { u.w = Math.max(u.w, u.e.getBoundingClientRect().width / u.k + f) });
      });
      zamJoy(ish, '--zz');
      tx.classList.remove('tjz');
    }
    ish.forEach(function (o) {
      var U = o.U, n = U.length, g = o.g, W = o.W - .6, i, j; if (!n || !(W > 0)) return;
      o.ws.style.setProperty('--spw', o.pw.toFixed(1) + 'px');
      var W1 = o.p ? W - o.pw - g : W, yangi = o.p && (o.pw > W * .45 || U[0].w > W1);   /* uzun ism — o'z qatorida */
      if (yangi) W1 = W;
      var C = [0], P = [0], soz = U.reduce(function (a, u) { return a + u.n }, 0);
      for (i = 1; i <= n; i++) {   /* C[i] — dastlabki i ta so'zning eng yaxshi bo'linishi */
        C[i] = 1e9;
        var w = -g + (tx.classList.contains('tjsz') ? 0 : Math.max(0, -U[i - 1].ml)), m = 0;   /* ramka ulagichi (-4px) qator oxirida chetdan chiqmasin */
        for (j = i; j >= 1; j--) {
          w += U[j - 1].w + g; m += U[j - 1].n;
          var A = j == 1 ? W1 : W; if (w > A && j < i) { if (w > W) break; continue }
          var b = Math.max(0, A - w) / W, ism1 = j == 1 && o.p && !yangi,
            c = C[j - 1] + 1 + (m < 2 && soz > 1 ? ism1 ? .3 : .9 : 0) + (i < n ? .1 * b * b : 0);
          if (c < C[i]) { C[i] = c; P[i] = j - 1 }
        }
      }
      var B = []; for (i = n; i > 0; i = P[i]) if (P[i] > 0) B.push(U[P[i]].e);
      if (yangi) B.push(U[0].e);
      o.ws.classList.toggle('t3qb', B.length > 0);
      B.forEach(function (e) { var d = document.createElement('i'); d.className = 't3br'; o.ws.insertBefore(d, e) });
    });
  }
  function rowFix() {
    FR.forEach(function (f) {
      var prev = null, E = frEls(f);
      E.forEach(function (e, n) {
        if (n != 0) e.classList.remove('t3s'); if (n != E.length - 1) e.classList.remove('t3e'); e.classList.remove('t3o');
        if (prev && Math.abs(prev.offsetTop - e.offsetTop) > 4) { prev.classList.add('t3o'); }
        prev = e;
      });
    });
  }

  /* bog'lanishlar: har so'z bosilganda nima chiqishi */
  function grpWords(L, a, b) { var o = []; for (var i = a; i <= b; i++) if (LW[L][i]) o.push(LW[L][i]); return o }
  function relations() {
    RELS = {};
    function set(k, r) { if (!RELS[k]) RELS[k] = r }
    function els(ws) { return ws.map(function (w) { return w.e }) }
    LW.forEach(function (row, L) {
      if (!row) return;
      /* tobe' */
      row.forEach(function (w) {
        if (!w || !w.tob) return;
        var t = WD[w.tob];
        if (t) set(w.k, { src: [w.e], tg: [t.e], lab: w.tl });
      });
      /* izofa: muzofun ilayh — muzofga */
      row.forEach(function (w) {
        if (!w || !/музофун илайҳ/.test(w.role)) return;
        for (var i = w.i - 1; i >= 0; i--) { var p = row[i]; if (!p) continue; if (p.harf) break; set(w.k, { src: [w.e], tg: [p.e], lab: 'музофун илайҳ' }); break }
      });
      /* jumla guruhlari: sila — mavsulga, muzofun ilayh jumla — zarfga */
      (G[L] || []).forEach(function (g) {
        if (g[3] != 'j') return;
        var ws = grpWords(L, g[0], g[1]), h = row[g[0] - 1]; if (!ws.length || !h) return;
        if (/сила/.test(g[2])) set(h.k, { src: els(ws), tg: [h.e], lab: 'сила', grp: true });
        else if (/музофун илайҳ/.test(g[2])) set(h.k, { src: els(ws), tg: [h.e], lab: 'музофун илайҳ', grp: true });
      });
      /* shibhi jumla — mutaalliq */
      (G[L] || []).forEach(function (g) {
        if (g[3] != 's') return;
        var ws = grpWords(L, g[0], g[1]); if (!ws.length) return;
        var d = g[2].replace(/^шибҳи жумла — ?/, ''), tg = [];
        if (g.gh) tg = [g.gh.e];
        else if (!/маҳзуф/.test(d)) { var a = d.match(/^([؀-ۿً-ْٰ]+)/); var t = a && findTxt(L, g[0], a[1]); if (t) tg = [t.e] }
        var r = { src: els(ws), tg: tg, lab: tg.length ? 'мутааллиқ' : (/маҳзуф жавоб/.test(d) ? 'мутааллиқ (жавоби маҳзуф)' : 'мутааллиқ'), grp: true };
        ws.forEach(function (w) { if (!/музофун илайҳ/.test(w.role) && !w.tob) set(w.k, r) });
      });
      /* zarf — IRB qatoridagi «… га мутааллиқ» */
      row.forEach(function (w) {
        if (!w || RELS[w.k]) return;
        var u = (w.rows[w.mi] || {}).u || '', m = u.match(/шибҳи жумла бўлиб,? ([؀-ۿً-ْٰ]+) га мутааллиқ/);
        if (m) { var t = findTxt(L, w.i, m[1]); set(w.k, { src: [w.e], tg: t ? [t.e] : [], lab: 'мутааллиқ' }) }
      });
      /* gap asoslari — har jumla bo'lagida (TKT chegaralari) */
      var segs = [], a0 = 0;
      (TT[L] || []).forEach(function (t) { segs.push([a0, t[0]]); a0 = t[0] + 1 });
      if (!segs.length || a0 < row.length) segs.push([a0, row.length - 1]);
      segs.forEach(function (sg) {
        var W = row.slice(sg[0], sg[1] + 1).filter(Boolean);
        /* kana / inna va sheriklari — gapdagi HAR biri (so'z ichidagisi ham: وَإِنَّ، لَكِنَّهَا، لِأَنَّهُ): ismi va xabari faqat undan KEYIN,
           keyingi kana / inna gacha; kana / inna dan oldingi mubtado — o'zining xabari (18.12.2026, foydalanuvchi: 102/3 «السَّبَبُ أَنَّ فَوَائِدَ …»
           — ip السَّبَبُ ga borardi: «bunday bo'lmasin to'zat hammasini»; docs/tarkib-korinishi.md «Kana / inna ipi») */
        var kns = W.filter(function (w) { return w.mc == 'cz' || w.knh }), knE = kns.map(function (w) { return w.e }), txK = [];
        kns.slice().reverse().forEach(function (kn) {
          var nx = kns[kns.indexOf(kn) + 1], lim = nx ? nx.i : 1e9;
          var self = kn.knh && kn.mc == 'cm' && /нинг исми/.test(kn.role);   /* ismi shu so'zning o'zida (لَكِنَّهَا، لِأَنَّنِي) */
          var mb = self ? null : W.filter(function (w) { return w.mc == 'cm' && !w.tob && (!w.fr || w.fr === kn.fr) && w.i > kn.i && w.i < lim })[0];   /* kana / inna bilan bir ramkada (мақули қавл) — ham */
          var gm = self || mb ? null : GH.filter(function (g) { return g.L == L && g.kind == 'm' && g.i > kn.i && g.i < lim && g.i <= sg[1] })[0];
          var ky = !self && !mb && !gm && kn.yz && kn.yzc == 'cm' ? kn.e.querySelector('.t3y') : null;
          var lm = W.filter(function (w) { return w.i > kn.i && w.i < lim && w !== mb && w.mc == 'cm' && !w.tob && /^мубтадо/.test(w.role) })[0], lx = lm ? lm.i : lim;   /* keyingi mubtado — o'z xabari bilan (92/3 لَكِنَّكَ تَعْمَلُ … وَرَاتِبُكَ جَيِّدٌ) */
          var xb = W.filter(function (w) { return w.i > kn.i && ((w.mc == 'cx' && !w.tob && w.i < lx) || (w.fr && w.fr.c == 'cx' && w.fr.a > kn.i && (w.fr.a < lx || w.fr.a == lim))) })[0];
          var xf = !!(xb && xb.fr && xb.fr.a > kn.i);   /* xabar — butun ramka (jumla / shibhi jumla) */
          var xs = xb ? (xf ? [frEls(xb.fr)[0]] : [xb.e]) : [];
          if (!xs.length) { var fv = W.filter(function (w) { return w.isF && w.mc != 'cz' && w.i > kn.i && w.i < lx })[0]; if (fv) xs = [fv.e] }   /* xabar — fe'l jumla (fe'lning o'z ipi qoladi) */
          if (!xs.length && nx) { var pv = row[nx.i - 1]; xs = [pv && pv.i > kn.i && pv.mc == 'cd' ? pv.e : nx.e] }   /* xabar — keyingi kana / inna jumlasi (أَنْ يَكُونَ — masdar) */
          var x2 = xb ? W.filter(function (w) { return w.i > xb.i && w.i < lx && /нинг иккинчи хабари/.test(w.role) })[0] : null;
          var ms = mb ? [mb.e] : gm ? [gm.e] : ky ? [ky] : [];
          if (!ms.length && !xs.length) return;
          var kt = [], kl = [];
          if (ms.length) { kt.push(ms[0]); kl.push('исми') }
          if (xs.length) { kt.push(xs[0]); kl.push(x2 ? '1-хабари' : 'хабари') }
          if (x2) { kt.push(x2.e); kl.push('2-хабари') }
          var kr = { src: [kn.e], tg: kt, tl: kl, tgf: true, lab: '' };
          set(kn.k, kr); if (mb) set(mb.k, kr); if (x2) set(x2.k, kr); if (gm && !gm.rel) gm.rel = kr;
          if (xb) (xf ? grpWords(L, xb.fr.a, xb.fr.b) : [xb]).forEach(function (w) { set(w.k, kr) });
          if (xf && xb.fr.gh && !xb.fr.gh.rel) xb.fr.gh.rel = kr;
          txK = txK.concat(xs);
        });
        if (kns.length) {
          /* kana / inna dan oldingi mubtado (orada xabar yo'q): xabari — kana / inna jumlasi (أَنَّ — masdar), ip kana / inna ga */
          var k0 = kns[0];
          var mb0 = W.filter(function (w) { return w.mc == 'cm' && !w.tob && !w.fr && w.i < k0.i && /мубтадо/.test(w.role) && !RELS[w.k] })[0];
          if (mb0 && !W.some(function (w) { return w.i > mb0.i && w.i < k0.i && ((w.mc == 'cx' && !w.tob) || (w.fr && w.fr.c == 'cx')) }))
            set(mb0.k, { src: [mb0.e], tg: [k0.e], tl: ['хабар'], tgf: true, lab: 'мубтадо' });
        } else {
          var mb = W.filter(function (w) { return w.mc == 'cm' && !w.tob && !w.fr })[0];
          var xb = W.filter(function (w) { return (w.mc == 'cx' && !w.tob) || (w.fr && w.fr.c == 'cx') })[0];
          var gm = GH.filter(function (g) { return g.L == L && g.kind == 'm' && g.i >= sg[0] && g.i <= sg[1] })[0];
          var xs = xb ? (xb.fr ? [frEls(xb.fr)[0]] : [xb.e]) : [];
          var ms = mb ? [mb.e] : gm ? [gm.e] : [];
          if (ms.length && xs.length) {
            var pr = { src: ms, tg: xs, tl: ['хабар'], tgf: true, lab: 'мубтадо' };
            if (mb) set(mb.k, pr); if (gm) gm.rel = pr;
            (xb.fr ? grpWords(L, xb.fr.a, xb.fr.b) : [xb]).forEach(function (w) { set(w.k, pr) });
            if (xb.fr && xb.fr.gh && !xb.fr.gh.rel) xb.fr.gh.rel = pr;
          }
        }
        /* bitta bo'lakda bir nechta mubtado–xabar (atf qilingan jumlalar, 19.11.2026): har juftlik o'z ipi bilan.
           Avval xabar izohidagi «X нинг хабари» bo'yicha, bo'lmasa — tartib bo'yicha (sonlari teng bo'lsa) */
        {
          var tx0 = kns.length ? txK : (ms.length && xs.length ? xs : []);
          var mbs = W.filter(function (w) { return w.mc == 'cm' && !w.tob && !w.fr && !RELS[w.k] });
          var xu = [], seen = [];
          W.forEach(function (w) {
            if (!((w.mc == 'cx' && !w.tob) || (w.fr && w.fr.c == 'cx'))) return;
            if (w.fr) { if (seen.indexOf(w.fr) >= 0) return; seen.push(w.fr) }
            var ws2 = w.fr ? grpWords(L, w.fr.a, w.fr.b) : [w];
            var el = w.fr ? frEls(w.fr)[0] : w.e;
            if (tx0.indexOf(el) >= 0 || ws2.some(function (o) { return RELS[o.k] && (RELS[o.k].lab == 'мубтадо' || knE.indexOf(RELS[o.k].src[0]) >= 0) })) return;
            xu.push({ w: w, ws: ws2, el: el });
          });
          function pair(m, x) {
            var p2 = { src: [m.e], tg: [x.el], tl: ['хабар'], tgf: true, lab: 'мубтадо' };
            set(m.k, p2); x.ws.forEach(function (o) { set(o.k, p2) });
            mbs.splice(mbs.indexOf(m), 1); xu.splice(xu.indexOf(x), 1);
          }
          xu.slice().forEach(function (x) {
            var h = ((x.w.nrows.join(' ') + ' ' + ((x.w.rows[x.w.mi] || {}).u || '')).match(/([؀-ۿً-ْٰ]+) нинг хабари/) || [])[1];
            var m = h && mbs.filter(function (o) { var b = bare(wt(o.e)), q = bare(h); return b == q || b.replace(/^[وف]/, '') == q })[0];
            if (m) pair(m, x);
          });
          if (mbs.length && mbs.length == xu.length) mbs.slice().forEach(function (m, z) { pair(m, xu[0]) });
        }
        /* fe'l — foil — maf'ul */
        W.forEach(function (w) {
          if (w.mc == 'co' && !w.tob) { var f = prevF(row, w.i, sg[0]); if (f) set(w.k, { src: [w.e], tg: [f.e], lab: /ноиби/.test(w.role) ? 'ноиби фоил' : 'фоил', tl: ['феъл'], tgf: true }) }
          if (w.mc == 'cb' && !w.tob) { var f2 = prevF(row, w.i, 0); if (f2) set(w.k, { src: [w.e], tg: [f2.e], lab: 'мафъулун биҳ', tl: ['феъл'], tgf: true }) }
        });
        W.forEach(function (w) {
          if (!w.isF || w.mc == 'cz') return;
          var fo = W.filter(function (o) { return o.mc == 'co' && !o.tob && o.i > w.i && prevF(row, o.i, sg[0]) === w })[0];
          set(w.k, fo ? { src: [w.e], tg: [fo.e], lab: 'феъл', tl: ['фоил'], tgf: true } : { src: [w.e], tg: [], lab: 'феъл' });
        });
      });
      /* mubtadoning ikkinchi xabari (jumla, ko'pincha keyingi gapda) — mubtadodan unga ham ip (18.11.2026, foydalanuvchi) */
      (G[L] || []).forEach(function (g) {
        if (g[3] != 'j' || !/иккинчи хабар/.test(g[2])) return;
        var ws = grpWords(L, g[0], g[1]); if (!ws.length) return;
        var hint = (ws.map(function (w) { return w.nrows.join(' ') }).join(' ').match(/мубтадонинг \(([^)]+)\)/) || [])[1], mb = null;
        for (var L2 = L; L2 >= 0 && L2 >= L - 3 && !mb; L2--) {
          var r2 = LW[L2] || [];
          for (var i = (L2 == L ? g[0] - 1 : r2.length - 1); i >= 0; i--) {
            var w = r2[i]; if (!w) continue;
            if (hint ? bare(wt(w.e)).replace(/^[وف]/, '') == bare(hint) : (w.mc == 'cm' && !w.tob && /мубтадо/.test(w.role))) { mb = w; break }
          }
        }
        if (!mb) return;
        var r1 = RELS[mb.k];
        if (r1 && r1.tl && r1.src[0] === mb.e) { r1.tg = r1.tg.concat([ws[0].e]); r1.tl = r1.tl.map(function (t) { return t == 'хабар' ? '1-хабар' : t }).concat(['2-хабар']) }
        else RELS[mb.k] = { src: [mb.e], tg: [ws[0].e], tl: ['2-хабар'], tgf: true, lab: 'мубтадо' };
        RELS[ws[0].k] = { src: els(ws), tg: [mb.e], tl: ['мубтадо'], lab: '2-хабар', grp: true, tgf: true };
      });
      /* qolganlari — o'z ramkasi va nomi */
      row.forEach(function (w) {
        if (!w || RELS[w.k] || w.mc == '0' || w.mc == '') return;
        var nm = w.harf ? '' : (w.role || '').replace(/,.*$/, '');
        set(w.k, { src: [w.e], tg: [], lab: nm });
      });
    });
  }
  function prevF(row, i, a) { for (var j = i - 1; j >= a; j--) { var w = row[j]; if (w && w.isF && w.mc != 'cz') return w } return null }

  /* ===================== 2-qavat: chizish ===================== */
  var YS = null, YC = null, YX = [], YF = [], YN = 0;
  var BH = 12;   /* yorliq (til) ramka tepasidan shuncha chiqib turadi */
  function ykI() {
    if (YS && YS.parentNode === tx) return;
    YS = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); YS.setAttribute('class', 't3k'); tx.appendChild(YS);
    YC = document.createElement('div'); YC.className = 't3c'; YC.hidden = true; tx.appendChild(YC);
  }
  var PADS = [];
  function unpad() { PADS.forEach(function (e) { e.style.paddingBottom = '' }); PADS = [] }
  /* bosilib, belgisi ko'rinib turgan so'z — yana bosilsa belgi o'chadi (09.12.2026) */
  var ACT = null, ACTt = 0;
  var FON = [], CUR = null;   /* yoqilgan doimiy ramkalar; oxirgi ko'rsatilgan bog'lanish */
  function SZM() { return tx.classList.contains('tartib') && !!tx.querySelector('.ws span[data-i] > .tjg') }   /* so'zma-so'z ma'nosi bor dars, Таркиб (Таржима o'chiq bo'lsa ham — joylash bir xil) */   /* so'zma-so'z ma'no ko'rinib turibdi */
  function clr(keep) {
    FON = [];
    if (!keep) { unpad(); ACT = null }
    if (YS) YS.innerHTML = ''; if (YC) YC.hidden = true; YX.forEach(function (d) { d.remove() }); YX = [];
    YF.forEach(function (e) { e.classList.remove('t3f', 't3fo', 't3fj') }); YF = [];
    [].forEach.call(tx.querySelectorAll('.t3dim,.nq-r.on'), function (e) { e.classList.remove('t3dim', 'on') });
  }
  /* tanlovga tegishli doimiy ramkalar — ko'rinadi va butunicha yonadi */
  function frOn(els, rel) {
    var seen = [];
    els.forEach(function (e) { var f = e && e.t3fr; if (!f || seen.indexOf(f) >= 0) return; if ((rel || f.gh) && !(rel && rel.tl && (rel.tg || []).some(function (t) { return t === e || (Array.isArray(t) && t.indexOf(e) >= 0) }))) return; seen.push(f); FON.push(f); frEls(f).forEach(function (x) { x.classList.add('t3fo', 't3f'); YF.push(x) }) });
  }
  function ykR(el) {
    var R = el.getClientRects(), f = R[0]; if (!f) return el.getBoundingClientRect();
    var l = f.left, r = f.right, t = f.top, b = f.bottom;
    [].forEach.call(R, function (x) { if (Math.abs((x.top + x.bottom) - (f.top + f.bottom)) < 12 && x.width > 0) { l = Math.min(l, x.left); r = Math.max(r, x.right); t = Math.min(t, x.top); b = Math.max(b, x.bottom) } });
    return { left: l, right: r, top: t, bottom: b, width: r - l };
  }
  var TXC = '', MU = '';
  function frC(e) { var s0 = getComputedStyle(e), v = s0.getPropertyValue('--rc').trim(); return v && v != 'transparent' ? v : s0.borderTopColor }
  function colOf(e) { var q = (e.querySelector && e.querySelector('.q3m')) || e, c = getComputedStyle(q).color; if (c == TXC) c = MU; return c }
  /* Ramka hamma joyda faqat arabchaga, o'zbekcha ramka tagida, tashqarida (09.12.2026, foydalanuvchi, 99-dars 9-gap skrinshoti: «sim borib o'zbekcha
     ma'noga ulanmasin, aynan shu o'zidan o'ziga ulansin. Ba'zi joyda ramkani ichida o'zbekchasi, ba'zi joyda ramkani tashqarisida» → «Hammasi bir xil
     bo'lish kerak, unda o'zbekcha tashqarisida qolsin»). Ramka eni — ustun eni (o'zbekchasi kengroq bo'lsa ham shu): yon tomondan tushgan sim o'z
     o'zbekchasi ustidan o'tmaydi. Jar-majrur jufti hammasi ramkada bo'lsa — umumiy o'zbekchasi eniga; yashirin so'z — o'z pillasi eniga, ramka bilan */
  function ghP(el) {
    var j = el && el.classList && el.classList.contains('t3h') && el.closest('.tjj.tjh'), g = j && j.querySelector(':scope>.tjg2');
    /* so'z ichidagi yashirin so'z (وَ(كَائِنٌ) مِنْ …, 13.12.2026) — pillasi o'sha so'z pillalari qatorida (tarjima3 .tjqh) */
    if (!g && el && el.classList && el.classList.contains('t3h') && el.parentNode.matches && el.parentNode.matches('span[data-i]')) {
      var u = el.parentNode.closest('.tjj.tjv') || el.parentNode;
      g = u.querySelectorAll('.tjq.tjqh')[[].indexOf.call(u.querySelectorAll('span[data-i]>span.t3h'), el)];
    }
    return g && g.getClientRects().length ? g : null;
  }
  function frR(el) {
    var q = ykR(el), g = ghP(el);
    if (g) { var r = g.getBoundingClientRect(), u = g.parentNode.getBoundingClientRect(); q = { left: q.left, right: q.right, top: Math.min(q.top, u.top), bottom: Math.max(q.bottom, r.top) } }   /* yashirin so'z — qo'shnilari arabchasi bo'yida */
    else if (el.matches && el.matches('span[data-i]')) {
      var t = el.querySelector(':scope>.tjg'), A = el.querySelectorAll(':scope>.q3'), gI = el.querySelector(':scope>.t3h');
      /* so'z ichida yashirin so'z bo'lsa (وَ(كَائِنٌ) مِنْ …) — ramka faqat undan keyingi qismga: boshidagi harf va yashirin so'z ramkaga kirmaydi */
      if (gI) A = [].filter.call(A, function (a) { return gI.compareDocumentPosition(a) & 4 });
      if (t && t.getClientRects().length) { var r2 = t.getBoundingClientRect(); if (r2.top > q.top + 8) q = { left: q.left, right: q.right, top: q.top, bottom: r2.top } }
      else if (t) q = { left: q.left, right: q.right, top: q.top, bottom: q.bottom - 4 };   /* «Таржима» o'chiq (pilla joy olmaydi) — ramka bo'yi yoqiqdagidek */
      if (A.length && (gI || (t && t.getClientRects().length))) {
        var l3 = 1e9, r3 = -1e9; [].forEach.call(A, function (a) { var r = a.getBoundingClientRect(); if (r.width) { l3 = Math.min(l3, r.left); r3 = Math.max(r3, r.right) } });
        if (r3 - l3 > 4) q = { left: l3 - 3, right: r3 + 3, top: q.top, bottom: q.bottom };
      }   /* eni — arabchaning o'zi (o'zbekchasi kengroq bo'lsa ham) */
    }
    return q;
  }
  /* ustun — so'z birligi o'zbekchasi bilan (sim uning yonidan o'tadi) */
  function ustR(els) {
    var o = null; els.forEach(function (e) { var u = (e.closest && e.closest('.ws > *')) || e, r = u.getBoundingClientRect(); if (!r.width) return; o = o ? { left: Math.min(o.left, r.left), right: Math.max(o.right, r.right), top: Math.min(o.top, r.top), bottom: Math.max(o.bottom, r.bottom) } : { left: r.left, right: r.right, top: r.top, bottom: r.bottom } });
    return o;
  }
  function rows(ws) {
    var L = [];
    ws.forEach(function (x) {
      var q = frR(x), m = (q.top + q.bottom) / 2, f = null;
      L.forEach(function (z) { if (Math.abs((z.t + z.b) / 2 - m) < 12) f = z });
      if (f) { f.l = Math.min(f.l, q.left); f.r = Math.max(f.r, q.right); f.t = Math.min(f.t, q.top); f.b = Math.max(f.b, q.bottom) } else L.push({ l: q.left, r: q.right, t: q.top, b: q.bottom });
    });
    L.els = ws;
    return L;
  }
  /* bir necha qatorga bo'lingan bo'lak: bo'linish joyida ramka ochiq — keyingi qatorda davom etadi */
  /* bir necha qatorli bo'lak (jumla) so'zma-so'z ko'rinishda — bitta katta quti: birinchi qatordagi boshidan oxirgi qatordagi oxirigacha bitta yaxlit
     chegara, ichida o'zbekchasi ham (09.12.2026, foydalanuvchi: «Uzun joyni katta qilib belgilasak-chi, qator belgilamasdan katta bir oynaning ichiga») */
  /* katta quti qatorlari (tx ga nisbatan): eni — o'zbekchasi bilan (ustun), tepasi — oddiy ramka tepasi bilan bir chiziqda (+3, rect dagidek;
     09.12.2026, foydalanuvchi: «qizil chiziq ko'k chiziqdan balandroq bo'lib ketgan … baravar bo'lsa ham hech nimaga tegib qolmas»); pb — o'zbekchasi ostigacha */
  function qRows(E, c) {
    var R = rows(E).slice().sort(function (p, q) { return p.t - q.t }).map(function (z) { return { l: z.l - c.left - 4, r: z.r - c.left + 4, t: z.t - c.top + 3, b: z.b - c.top } }),
      U = (E || []).map(function (e) { return ((e.closest && e.closest('.ws > *')) || e).getBoundingClientRect() });
    R.forEach(function (z) { var m = z.b; U.forEach(function (u) { if (u.top - c.top < z.b && u.bottom - c.top > z.t + 4 && u.right - c.left > z.l && u.left - c.left < z.r) { m = Math.max(m, u.bottom - c.top); z.l = Math.min(z.l, u.left - c.left - 4); z.r = Math.max(z.r, u.right - c.left + 4) } }); z.pb = m + 4 });
    return R;
  }
  function quti(L, c, col) {
    var R = qRows(L.els || [], c), n = R.length - 1;
    R.forEach(function (z, i) { z.tt = i ? (R[i - 1].pb + z.t) / 2 : z.t; z.bb = i < n ? (z.pb + R[i + 1].t) / 2 : z.pb });
    var P = [[R[0].r, R[0].tt], [R[0].l, R[0].tt]];
    R.forEach(function (z) { P.push([z.l, z.tt], [z.l, z.bb]) });
    for (var i = n; i >= 0; i--) P.push([R[i].r, R[i].bb], [R[i].r, R[i].tt]);
    var m0 = [(P[0][0] + P[1][0]) / 2, P[0][1]];
    return '<path d="' + rpath([m0].concat(P.slice(1), [P[0], m0]), 9) + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linejoin="round"/>';
  }
  function pieces(L, c, col, ins) {
    if (L.length < 2) return L.length ? rect(L[0], c, col, false, ins) : '';
    if (SZM()) return quti(L, c, col);
    var o = '', E = 12, R = 10;
    L.forEach(function (z, i) {
      var x0 = z.l - c.left - 3, x1 = z.r - c.left + 3, y0 = z.t - c.top + 3, y1 = z.b - c.top - 3, oL = i < L.length - 1, oR = i > 0, d;
      if (oL && oR) d = 'M' + (x0 - E) + ' ' + y0 + ' H' + (x1 + E) + ' M' + (x0 - E) + ' ' + y1 + ' H' + (x1 + E);
      else if (oL) d = 'M' + (x0 - E) + ' ' + y0 + ' H' + (x1 - R) + ' Q' + x1 + ' ' + y0 + ' ' + x1 + ' ' + (y0 + R) + ' V' + (y1 - R) + ' Q' + x1 + ' ' + y1 + ' ' + (x1 - R) + ' ' + y1 + ' H' + (x0 - E);
      else d = 'M' + (x1 + E) + ' ' + y0 + ' H' + (x0 + R) + ' Q' + x0 + ' ' + y0 + ' ' + x0 + ' ' + (y0 + R) + ' V' + (y1 - R) + ' Q' + x0 + ' ' + y1 + ' ' + (x0 + R) + ' ' + y1 + ' H' + (x1 + E);
      o += '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2" stroke-linecap="round"/>';
    });
    return o;
  }
  /* nuqtalar orqali sim, burchaklari yumaloq */
  function rpath(P, R) {
    P = P.filter(function (p, k) { return k == 0 || Math.abs(p[0] - P[k - 1][0]) > .5 || Math.abs(p[1] - P[k - 1][1]) > .5 });
    var d = 'M' + P[0][0] + ' ' + P[0][1];
    for (var k = 1; k < P.length; k++) {
      var p = P[k], q = P[k - 1], n = P[k + 1];
      if (!n) { d += ' L' + p[0] + ' ' + p[1]; break }
      var l1 = Math.hypot(p[0] - q[0], p[1] - q[1]), l2 = Math.hypot(n[0] - p[0], n[1] - p[1]), r = Math.min(R, l1 / 2, l2 / 2);
      var a = [p[0] - (p[0] - q[0]) / l1 * r, p[1] - (p[1] - q[1]) / l1 * r], b = [p[0] + (n[0] - p[0]) / l2 * r, p[1] + (n[1] - p[1]) / l2 * r];
      d += ' L' + a[0] + ' ' + a[1] + ' Q' + p[0] + ' ' + p[1] + ' ' + b[0] + ' ' + b[1];
    }
    return d;
  }
  /* ins — doimiy ramka ichidagi so'zga ichkariroq (kichikroq) ramka, ikki chiziq ustma-ust tushmasin */
  function rect(z, c, col, dash, ins) { var o = ins ? -2 : 3, v = ins ? 6 : 3; return '<rect x="' + (z.l - c.left - o) + '" y="' + (z.t - c.top + v) + '" width="' + (z.r - z.l + 2 * o) + '" height="' + (z.b - z.t - 2 * v) + '" rx="' + (ins ? 8 : 10) + '" fill="none" stroke="' + col + '" stroke-width="2"' + (dash ? ' stroke-dasharray="6 4"' : '') + '/>' }
  /* bog'langan so'z (nishon) nomi — bosilgan bo'lak nomi bo'yicha, shu gapda bo'lsa (09.12.2026, foydalanuvchi: «Muzofga, ahovatlariga ham ustiga yozsa-chi?»
     → «мутааллақун биҳ» — «Mayli»). Atamalar — grammatika fayli 4.9 (мавсуф, мубдалун минҳу, таъкидланувчи); «маътуфун алайҳ», «мутааллақун биҳ» —
     kitobda yo'q, nahv kitoblaridagi المعطوف عليه، المتعلَّق به */
  var TLM = [[/^музофун илайҳ/, 'музоф'], [/сифат/, 'мавсуф'], [/^маътуф/, 'маътуфун алайҳ'], [/^бадал/, 'мубдалун минҳу'], [/^таъкид/, 'таъкидланувчи'], [/^сила/, 'мавсул'], [/^мутааллиқ$/, 'мутааллақун биҳ']];
  function TLN(lab) { for (var i = 0; i < TLM.length; i++) if (TLM[i][0].test(lab || '')) return TLM[i][1]; return '' }
  function show(rel, again) {
    clr(again); CUR = rel; if (!tartib() || !rel) return;
    ykI();
    TXC = getComputedStyle(tx).color; MU = getComputedStyle(document.documentElement).getPropertyValue('--mu').trim() || '#8a8f8a';
    var src = rel.src.filter(Boolean); if (!src.length) return;
    /* nishon bir necha so'zdan iborat bo'lishi mumkin (massiv — masalan, mahzufga mutaalliq shibhi jumla, 09.12.2026) */
    var TG1 = (rel.tg || []).map(function (t) { return Array.isArray(t) ? t.filter(Boolean)[0] : t }), TGA = [];
    (rel.tg || []).forEach(function (t) { TGA = TGA.concat(Array.isArray(t) ? t : [t]) });
    frOn(src.concat(TGA), rel);
    src.concat(TGA.filter(Boolean)).forEach(function (x) { x.classList.add('t3f'); YF.push(x) });
    var ln = src[0].closest('.ln'), c = tx.getBoundingClientRect();
    var last = src[src.length - 1], fc = colOf(last), LL = rows(src);
    /* yashirin zamir ko'rinsa — ramka uni ham o'z ichiga oladi */
    yzX(src, LL);
    var a = { left: Math.min.apply(null, LL.map(function (z) { return z.l })), right: Math.max.apply(null, LL.map(function (z) { return z.r })), top: Math.min.apply(null, LL.map(function (z) { return z.t })), bottom: Math.max.apply(null, LL.map(function (z) { return z.b })) };
    /* bo'lak bir necha qatorda bo'lsa — chiziq va yorliq bog'langan so'zga eng yaqin qatordagi bo'lagiga */
    var t0 = TG1.filter(function (te) { return te && te.closest('.ln') === ln })[0] || TG1.filter(Boolean)[0], pk = LL[LL.length - 1];
    if (t0 && LL.length > 1) { var q0 = ykR(t0), m0 = (q0.top + q0.bottom) / 2; pk = LL.reduce(function (p, z) { return Math.abs((z.t + z.b) / 2 - m0) < Math.abs((p.t + p.b) / 2 - m0) ? z : p }) }
    var inFr = src.every(function (x) { return x.classList.contains('t3r') }) && src.length > 1 && rel.grp;
    var RS = src.filter(function (x) { return !x.classList.contains('t3h') || ghP(x) }); /* mahzufning o'z uzuq ramkasi bor (rv=1: pillasi bilan — ramka) */
    var ins = !inFr && RS.length > 0 && RS.every(function (x) { return x.classList.contains('t3r') });
    if (inFr) fc = frC(src[0]); /* butun bo'lak doimiy ramkada — uning rangi */
    var sz = SZM(), sf = inFr ? (sz ? 3 : 0) : !RS.length ? 0 : ins ? 6 : 3, so = inFr ? (sz ? 3 : 0) : !RS.length ? 0 : ins ? -2 : 3;
    var fx = (pk.l + pk.r) / 2 - c.left, fb = pk.b - c.top - sf, ft = pk.t - c.top + sf, h = '';
    var FS = { L: pk.l - c.left - so, R: pk.r - c.left + so, T: ft, B: fb }, sm = (ft + fb) / 2;
    /* bo'lak ustuni (o'zbekchasi bilan) — shu qatordagisi; tik sim undan tashqarida yuradi */
    var CS = (function () { var E = (RS.length ? RS : src).filter(function (e) { var r = frR(e); return Math.abs((r.top + r.bottom) / 2 - (pk.t + pk.b) / 2) < 14 }), u = ustR(E.length ? E : src); return u ? { L: Math.min(FS.L, u.left - c.left), R: Math.max(FS.R, u.right - c.left) } : { L: FS.L, R: FS.R } })();
    /* doimiy ramka (jumla va h.k.): so'zma-so'z ko'rinishda CSS chiziqlari so'zlar orasida uzilib, o'zbekcha ustidan o'tardi — yaxlit ramka, har qatorda,
       faqat arabchani o'raydi (09.12.2026, foydalanuvchi: «Qizil chiziq nega bunaqa, tushunarsiz» → «Ko'rinishini ko'rsat») */
    if (sz) FON.forEach(function (f) { var E = frEls(f); if (E.length && !f.gh) h += pieces(rows(E), c, frC(E[0]), false) });
    var FST = null;
    if (!inFr && RS.length) { var RR = rows(RS); yzX(RS, RR); h += pieces(RR, c, fc, ins); if (sz && RR.length > 1) { var r0 = qRows(RS, c)[0]; FST = { L: r0.l, R: r0.r, T: r0.t, B: r0.b } } } /* ramka chizig'i yashirin zamir ustidan o'tmasin (19.11.2026, foydalanuvchi) */
    var XT = null, LS = [];
    /* Yorliq — o'z ramkasining tepasiga yopishgan kichik til (09.12.2026, foydalanuvchi: «Xabar pastda turibdi-ku, xabar xabar bilan bo'lmaydimi» →
       «oynani o'zini chetiga yozib qo'yadigan qilibmi» → «katta qilib yuborgansanmi» → «yaxshi deb bilganingni qil»). Joyi (joy): 0 — o'ng burchak;
       sim ramkaga tepadan ulansa (boshqa gapdan) — 1, chap burchak; til ramkadan keng bo'lsa — 2: o'rtada, sim tilning ustiga ulanadi */
    function mk(txt, col) { var d = document.createElement('div'); d.className = 't3c'; d.style.background = col; d.textContent = txt; tx.appendChild(d); YX.push(d); return d }
    function joy(w, F, top) { var W = F.R - F.L + 2; return w + 12 > W || (top && w + 10 > W / 2) ? 2 : top ? 1 : 0 }
    if (rel.lab) { YC.className = 't3c'; YC.textContent = rel.lab; YC.hidden = false }
    /* qatorlar (bands) — nishon bo'lak bilan bir qatordami */
    var OB = null, BD = null;
    function obs() {
      if (!OB) { OB = []; if (ln) [].forEach.call(ln.querySelectorAll('.ws > *, .tr'), function (e) { var r = e.getBoundingClientRect(); if (r.width > 1 && r.height > 1) OB.push({ l: r.left - c.left, r: r.right - c.left, t: r.top - c.top, b: r.bottom - c.top, e: e }) }) }
      return OB;
    }
    function bands() {
      if (BD) return BD; BD = [];
      obs().slice().sort(function (x, y) { return x.t - y.t }).forEach(function (o) {
        var q = BD[BD.length - 1];
        if (q && o.t < q.b - 4) { q.b = Math.max(q.b, o.b); q.E.push(o.e) } else BD.push({ t: o.t, b: o.b, E: [o.e] });
      });
      return BD;
    }
    function bOf(t, b2) { var k = -1, bo = -1e9; bands().forEach(function (q, i) { var o = Math.min(b2, q.b) - Math.max(t, q.t); if (o > bo) { bo = o; k = i } }); return k }
    var iS = bOf(pk.t - c.top, pk.b - c.top);
    /* so'zlar guruhi nishon bo'lsa — uning sim tomonidagi qatordagi qutisi */
    function gBox(G0) { var R = rows(G0), m = (pk.t + pk.b) / 2, z = R.reduce(function (p, q) { return Math.abs((q.t + q.b) / 2 - m) < Math.abs((p.t + p.b) / 2 - m) ? q : p }); return { left: z.l, right: z.r, top: z.t, bottom: z.b } }
    /* Sim yo'li (09.12.2026, foydalanuvchi: «hozir bitta sim bo'lib ketgan» → «agar orqadagi fon xiralashsa simlar bemalol ustidan ham o'tib ketaveradi»
       → «sim ko'rinib turgan gaplar emas, xira bo'lgan gaplar ustidan o'tsa bo'ladi»). Sim ramkaning yon tomonidan, arabcha o'rtasi balandligidan
       chiqadi va nishon ramkasining yon tomoniga ulanadi — hech qachon o'zbekcha pilla orqali emas: bir qatorda — to'g'ri; boshqa qatorda — ramka
       yonidan tik, keyin nishon o'rtasi balandligida yonidan. Xira so'zlar ustidan o'tadi, yorug' (ramkadagi so'z, uning o'zbekchasi) ustidan —
       yo'q: o'tsa, narigi tomondan; bir qatorda orada yorug' narsa bo'lsa — tillar ustidan ravoq. Bir tomondan bir necha sim — har biri o'z
       balandligidan va o'z tik yo'lidan (bir-birini kesmaydi). Boshqa gapga — o'ng chetdan, nishon tepasiga (yoki qator boshida bo'lsa — yonidan) */
    var WQ = [], LIT = [FS], WX = {};
    (rel.tg || []).forEach(function (te, ti) {
      var TG = Array.isArray(te) ? te.filter(Boolean) : null; if (TG) { if (!TG.length) return; te = TG[0] }
      if (!te || src.some(function (x) { return x !== te && x.contains && x.contains(te) && !te.classList.contains('t3h') })) return;   /* so'z ichidagi yashirin so'z (وَ(كَائِنٌ) مِنْ) — alohida nishon */
      var tr = !TG && te.classList.contains('t3r'), k = { ti: ti };
      if (te.closest('.ln') !== ln) {
        var bb = TG ? gBox(TG) : frT(te, rel), bo = TG || !te.classList.contains('t3r') ? 3 : 0, wsr = (te.closest('.ws') || te).getBoundingClientRect();
        k.x = 1; k.kind = bb.top < a.top ? 'yuq' : 'pas'; k.rd = 99; k.sg = 1; k.side = Math.abs(bb.right - wsr.right) < 14;
        k.F = { L: bb.left - c.left - bo, R: bb.right - c.left + bo, T: bb.top - c.top + bo, B: bb.bottom - c.top - bo };
      } else {
        var b = TG ? gBox(TG) : yzB(te, frT(te, rel));
        if (!TG && tr && rel.tl && b.left - c.left < FS.R && b.right - c.left > FS.L && b.top - c.top < FS.B && b.bottom - c.top > FS.T) { b = yzB(te, frR(te)); tr = false }   /* nishon ramkasi bo'lakni ham o'rab olgan — sim nishonning o'ziga */
        var iT = bOf(b.top - c.top, b.bottom - c.top), g0 = te.classList.contains('t3h') && !tr && !ghP(te),
          qo = TG ? 3 : g0 ? 0 : tr && rel.tl ? (sz ? 3 : 0) : tr ? -2 : 3, qv = TG ? 3 : g0 ? 0 : tr && rel.tl ? (sz ? 3 : 0) : tr ? 6 : 3;
        k.F = { L: b.left - c.left - qo, R: b.right - c.left + qo, T: b.top - c.top + qv, B: b.bottom - c.top - qv };
        var uT = ustR((TG || [te]).filter(function (e) { var r = frR(e); return Math.abs((r.top + r.bottom) / 2 - (b.top + b.bottom) / 2) < 14 }));
        k.C = uT ? { L: Math.min(k.F.L, uT.left - c.left), R: Math.max(k.F.R, uT.right - c.left) } : { L: k.F.L, R: k.F.R };
        var GE = TG || (tr && rel.tl && te.t3fr && !te.t3fr.gh ? frEls(te.t3fr) : null);
        if (GE && sz) { var QR = qRows(GE, c); if (QR.length > 1) { k.FT = { L: QR[0].l, R: QR[0].r, T: QR[0].t, B: QR[0].b }; var my = (pk.t + pk.b) / 2 - c.top, zr = QR.filter(function (z) { return my > z.t - 6 && my < z.pb + 6 })[0]; if (zr) { k.F.L = Math.min(k.F.L, zr.l); k.F.R = Math.max(k.F.R, zr.r) } } }   /* katta quti — nomi tepasida; bir qatordagi sim quti chetida tugaydi, ichkariga kirmaydi (09.12.2026, foydalanuvchi: «bir-biriga ulaydi degan chiziq kesishib ketgan, ichiga kirib ketibdi») */
        k.kind = (iS < 0 || iT < 0 ? Math.abs((pk.t + pk.b) - (b.top + b.bottom)) < 40 : iS == iT) ? 'yon' : b.top < pk.t ? 'yuq' : 'pas'; k.rd = Math.abs(iT - iS); k.iT = iT;
        LIT.push(k.F);
      }
      WQ.push(k); WX[ti] = k;
    });
    /* yorug' narsalar: nishon ramkalari va shu gapdagi yonib turgan birliklar (o'zbekchasi bilan; doimiy ramka — masalan, jumla — butunicha yonadi;
       ochiq o'zbekcha tartibi guruhi) */
    if (ln) [].forEach.call(ln.querySelectorAll('.ws > *'), function (u) { if (!u.matches('.t3f,.tjtgon') && !u.querySelector('.t3f,.tjtgon')) return;   /* o'zbekcha tartibi guruhi ham yorug' (tarjima3) */ var r = u.getBoundingClientRect(); if (r.width > 1) LIT.push({ L: r.left - c.left, R: r.right - c.left, T: r.top - c.top, B: r.bottom - c.top, u: 1 }) });
    function ich2(Q, F) { return Q.L < F.R - 2 && Q.R > F.L + 2 && Q.T < F.B - 2 && Q.B > F.T + 2 }
    function litX(F0, x0, x1, y0, y1) { return LIT.some(function (Q) { return Q !== F0 && Q !== FS && !(Q.u && (ich2(Q, FS) || ich2(Q, F0))) && Q.L < Math.max(x0, x1) + 1 && Q.R > Math.min(x0, x1) - 1 && Q.T < Math.max(y0, y1) + 1 && Q.B > Math.min(y0, y1) - 1 }) }
    function litP(P, F0) { for (var i = 1; i < P.length; i++) if (litX(F0, P[i - 1][0], P[i][0], P[i - 1][1], P[i][1])) return true; return false }
    /* bitta simning yo'li: sg — bo'lakning qaysi yonidan (1 — o'ng), sy — chiqish balandligi, xo — tik yo'lning siljishi */
    function yolP(k, sg, sy, xo) {
      var F = k.F, tm = (F.T + F.B) / 2, x0 = sg > 0 ? FS.R + 1 : FS.L - 1;
      if (k.x) {   /* boshqa gapga — o'ng chetdan */
        var xr = Math.min(Math.max(a.right - c.left, F.R) + 14 + xo, c.width - 4);
        if (k.side) return [[x0, sy], [xr, sy], [xr, tm], [F.R + 1, tm]];
        var e9 = F.T - 1 - (k.m == 2 ? BH : 0), ey = Math.min(F.T - 12, e9 - 8) - (k.m == 2 ? 0 : 0), tc = (F.L + F.R) / 2;
        return [[x0, sy], [xr, sy], [xr, ey], [tc, ey], [tc, e9]];
      }
      if (k.kind == 'yon') { var y = Math.min(Math.max(sy, F.T + 4), F.B - 4); return [[x0, y], [sg > 0 ? F.L - 1 : F.R + 1, y]] }
      var C = k.C || F, nar = sg > 0 ? C.L > CS.R + 8 : C.R < CS.L - 8;   /* nishon shu tomonda, bo'lak ustunidan narida */
      if (k.mode == 't' || k.mode == 'm') {   /* nishon qatori ustidagi oraliqdan, nishon tepasiga (o'zbekcha va yorug' so'zlar chetlab o'tiladi); m — oradagi qatorlar chetidan */
        var B2 = bands(), iT2 = k.iT, yA = Math.max(iT2 > 0 && B2[iT2 - 1] ? B2[iT2 - 1].b + 1 : -1e9, F.T - BH - 4),   /* tillar ustida (karta ochgan joyning pastida) */
          xs2 = (sg > 0 ? CS.R : CS.L) + sg * (6 + xo), tc = (F.L + F.R) / 2;
        if (k.mode == 'm') { var i0 = Math.min(iS, iT2), i1 = Math.max(iS, iT2), O2 = obs().filter(function (o) { var j = bOf(o.t, o.b); return j >= i0 && j <= i1 });
          if (O2.length) xs2 = sg > 0 ? Math.min(Math.max.apply(null, O2.map(function (o) { return o.r })) + 6 + xo, c.width - 2) : Math.max(Math.min.apply(null, O2.map(function (o) { return o.l })) - 6 - xo, 2) }
        return [[x0, sy], [xs2, sy], [xs2, yA], [tc, yA], [tc, F.T - (k.m == 2 ? BH : 0)]];
      }
      if (k.mode == 'l') {   /* yo'lak: bo'lak yonidan nishon qatorining (o'zbekchasi bilan) ostidagi / ustidagi oraliqqa, nishon ustuni yoniga, keyin unga yondan */
        var B = bands(), iT = k.iT, yL = k.kind == 'yuq' ? (B[iT + 1] ? (B[iT].b + B[iT + 1].t) / 2 : B[iT].b + 4) : (B[iT - 1] ? (B[iT - 1].b + B[iT].t) / 2 : B[iT].t - 4),
          tg = (F.L + F.R) / 2 > (FS.L + FS.R) / 2 ? -1 : 1, xs = (sg > 0 ? CS.R : CS.L) + sg * (6 + xo), xt = (tg > 0 ? C.R : C.L) + tg * (6 + xo);
        return [[x0, sy], [xs, sy], [xs, yL], [xt, yL], [xt, tm], [tg > 0 ? F.R + 1 : F.L - 1, tm]];
      }
      var x1 = (nar ? (sg > 0 ? CS.R : CS.L) : sg > 0 ? Math.max(CS.R, C.R) : Math.min(CS.L, C.L)) + sg * (6 + xo);
      return [[x0, sy], [x1, sy], [x1, tm], [nar ? (sg > 0 ? F.L - 1 : F.R + 1) : (sg > 0 ? F.R + 1 : F.L - 1), tm]];
    }
    /* tomonni tanlash: nishon qaysi tomonda bo'lsa; tik yo'l ekrandan chiqsa yoki yorug' narsani kesib o'tsa — narigi tomon */
    WQ.forEach(function (k) {
      if (k.x) return;
      var d = k.F.L + k.F.R - FS.L - FS.R, sg = d >= 0 ? 1 : -1;
      if (k.kind == 'yon') { k.sg = sg; return }
      /* to'g'ri yo'l (shu tomon, narigi tomon), bo'lmasa yo'lak (oraliq qatordan) — yorug' narsani kesmaydigan birinchisi */
      var ok = function (g, m) { k.mode = m; var P = yolP(k, g, sm, 0); return P.every(function (q) { return q[0] >= 2 && q[0] <= c.width - 2 }) && !litP(P, k.F) },
        V = [[sg, 'd'], [-sg, 'd'], [sg, 'l'], [-sg, 'l'], [sg, 't'], [-sg, 't'], [sg, 'm'], [-sg, 'm']].filter(function (v) { return ok(v[0], v[1]) })[0] || [sg, 'd'];
      k.sg = V[0]; k.mode = V[1];
    });
    WQ.forEach(function (k) { if (k.kind == 'yon' && litP(yolP(k, k.sg, sm, 0), k.F)) k.rav = 1 });   /* bir qatorda, orada yorug' narsa — ravoq */
    /* nishon tillari (yorliq) — yo'l hisobidan oldin: boshqa gapga ketgan sim til o'rtada bo'lsa uning ustiga ulanadi */
    (rel.tg || []).forEach(function (te, ti) {
      var k = WX[ti], nm = rel.tl ? rel.tl[ti] : !k || k.x ? '' : TLN(rel.lab); if (!k || !nm) return;
      var TG = Array.isArray(te) ? te.filter(Boolean) : null, cc = TG ? colOf(TG[TG.length - 1]) : te.classList.contains('t3r') && rel.tl ? frC(te) : colOf(te);
      k.en = { d: mk(nm, cc), F: k.FT || k.F, m: 0, k: 0 }; k.m = k.en.m = joy(k.en.d.offsetWidth, k.FT || k.F, k.x && !k.side && !k.rav); if (k.x && !k.side) k.en.k = 1; LS.push(k.en);
    });
    /* bir tomondagi simlar: yuqoridan pastga — yuqoriga ketadiganlar (uzog'i oldin), shu qatordagilar, pastga ketadiganlar (yaqini oldin);
       tik yo'li — yaqini tashqariroqda: bir-birini kesmaydi */
    [1, -1].forEach(function (sg) {
      var H = WQ.filter(function (k) { return k.sg == sg && !k.rav }), U = H.filter(function (k) { return k.kind == 'yuq' }).sort(function (p, q) { return q.rd - p.rd }),
        Y = H.filter(function (k) { return k.kind == 'yon' }), D = H.filter(function (k) { return k.kind == 'pas' }).sort(function (p, q) { return p.rd - q.rd }),
        A = U.concat(Y, D), n = A.length, st = Math.min(6, (FS.B - FS.T - 8) / Math.max(1, n - 1));
      A.forEach(function (k, i) { k.sy = sm + (i - (n - 1) / 2) * st });
      U.forEach(function (k, i) { k.xo = i * 5 }); D.forEach(function (k, i) { k.xo = (D.length - 1 - i) * 5 });
    });
    WQ.forEach(function (k) {
      var P, te = rel.tg[k.ti], TG = Array.isArray(te) ? te.filter(Boolean) : null; te = TG ? TG[0] : te;
      var cc = TG ? colOf(TG[TG.length - 1]) : te.classList.contains('t3r') && rel.tl ? frC(te) : colOf(te), id = 't3g' + (YN++);
      if (k.rav) {   /* ravoq: ikkala ramka tepasidan, tillar ustidan */
        var ya = Math.min(FS.T, k.F.T) - BH - 5, xs = (FS.L + FS.R) / 2 + (k.sg > 0 ? 1 : -1) * Math.min(12, (FS.R - FS.L) / 4), xt = (k.F.L + k.F.R) / 2 - (k.sg > 0 ? 1 : -1) * Math.min(12, (k.F.R - k.F.L) / 4);
        P = [[xs, FS.T], [xs, ya], [xt, ya], [xt, k.F.T]];
      } else {
        if ((k.mode == 't' || k.mode == 'm') && k.en) { var w8 = k.en.d.offsetWidth, tc8 = (k.F.L + k.F.R) / 2; k.en.k = 1; k.en.m = w8 + 12 > k.F.R - k.F.L + 2 ? 2 : tc8 > k.F.R - 5 - w8 - 4 ? 1 : 0; k.m = k.en.m }
        P = yolP(k, k.sg, k.sy, k.xo || 0);
      }
      if (k.FT && k.kind == 'pas' && !k.x && !k.rav) {   /* katta quti pastda: bo'lak yonidan to'g'ri qutining tepasiga (yonidan ulansa sim quti chegarasiga yopishib qolardi) */
        var xc = [CS.L - 6, CS.R + 6].filter(function (x) { return x > k.FT.L + 10 && x < k.FT.R - 10 })[0];
        if (xc != null) {
          var P2 = [[xc < fx ? FS.L - 1 : FS.R + 1, k.sy], [xc, k.sy], [xc, k.FT.T]];
          if (!litP(P2, k.F)) { P = P2; if (k.en) { var w9 = k.en.d.offsetWidth; k.en.m = xc > k.FT.R - 5 - w9 - 4 ? 1 : 0; k.en.k = 1 } }
        }
      }
      if (k.x && !k.en && !XT) XT = { e: te, up: k.kind == 'yuq', x: wt(te).replace(/[:،.؟!\s–]+$/, '') };
      h += '<defs><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + P[0][0] + '" y1="' + P[0][1] + '" x2="' + P[P.length - 1][0] + '" y2="' + P[P.length - 1][1] + '"><stop offset="0" stop-color="' + fc + '"/><stop offset=".45" stop-color="' + fc + '"/><stop offset=".55" stop-color="' + cc + '"/><stop offset="1" stop-color="' + cc + '"/></linearGradient></defs>' +
        '<path d="' + rpath(P, k.x ? 10 : 7) + '" fill="none" stroke="url(#' + id + ')" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="' + P[0][0] + '" cy="' + P[0][1] + '" r="3" fill="' + fc + '"/>';
    });
    /* ramkalar (nishonlar) — bo'lak ramkasidan keyin */
    (rel.tg || []).forEach(function (te, ti) {
      var TG = Array.isArray(te) ? te.filter(Boolean) : null; if (TG) { if (!TG.length) return; te = TG[0] }
      if (!te) return; te.classList.add('t3f'); YF.push(te);
      if (te.t3fr && rel.tl) frEls(te.t3fr).forEach(function (x) { x.classList.add('t3f'); YF.push(x) }); /* nishon ramkada — butun ramka yonadi */
      var tr = !TG && te.classList.contains('t3r'), cc = TG ? colOf(TG[TG.length - 1]) : tr && rel.tl ? frC(te) : colOf(te), inS = src.some(function (x) { return x !== te && x.contains && x.contains(te) && !te.classList.contains('t3h') });
      if (inS) return;
      if (te.closest('.ln') === ln) {
        var tq = TG ? gBox(TG) : yzB(te, frT(te, rel));
        if (TG) h += pieces(rows(TG), c, cc, false);
        else if ((!te.classList.contains('t3h') || ghP(te)) && !(tr && rel.tl)) h += rect({ l: tq.left, r: tq.right, t: tq.top, b: tq.bottom }, c, cc, false, tr);
      } else {
        var bb = TG ? gBox(TG) : frT(te, rel);
        if (TG) h += pieces(rows(TG), c, cc, false);
        else if (!te.classList.contains('t3r')) h += rect({ l: bb.left, r: bb.right, t: bb.top, b: bb.bottom }, c, cc, !rel.tgf);
      }
    });
    YS.insertAdjacentHTML('beforeend', h);
    /* tillarni joylash: o'z ramkasi tepasida; boshqa tilga tegsa — narigi burchak, o'rta; hammasi band bo'lsa — o'sha tilning ustiga */
    /* mustatir zamir — fe'ldan keyin, arabcha o'rtasi balandligida (taqdiri fe'ldan keyin: تُمْنَحُ هِيَ; 09.12.2026, foydalanuvchi: «xiya tumnahudan keyin
       keladimi»); joy bo'lmasa (qo'shni so'z yoki gap chetiga tegsa) — avvalgidek fe'l tepasida */
    if (sz && ln) [].forEach.call(ln.querySelectorAll('.ws span.t3y'), function (y) {
      ['left', 'top', 'bottom'].forEach(function (k) { y.style.removeProperty(k) });
      if (!y.getClientRects().length) return;
      var s0 = y.parentNode, A = s0.querySelectorAll(':scope>.q3'); if (!A.length) return;
      var sr = s0.getBoundingClientRect(), l3 = 1e9, t3 = 1e9, b3 = -1e9;
      [].forEach.call(A, function (a) { var r = a.getBoundingClientRect(); if (r.width) { l3 = Math.min(l3, r.left); t3 = Math.min(t3, r.top); b3 = Math.max(b3, r.bottom) } });
      var w = y.offsetWidth, hy = y.offsetHeight, yy = (t3 + b3) / 2 - hy / 2, lr = ln.getBoundingClientRect(), nb = lr.left + 6;
      /* fe'ldan keyingi (chapdagi) eng yaqin arabcha yozuv — oraliq zamirga yetsa, fe'lga yaqinroq qo'yiladi */
      [].forEach.call(ln.querySelectorAll('.ws span[data-i]>.q3,.ws span.t3h'), function (e) { if (s0.contains(e)) return; var q = e.getBoundingClientRect(); if (q.width && q.right <= l3 + 1 && q.top < yy + hy && q.bottom > yy) nb = Math.max(nb, q.right) });
      if (l3 - nb < w + 4) return;
      var x = Math.max(nb + 2, l3 - 4 - w);
      if ([].some.call(ln.querySelectorAll('.ws .tjg,.ws .tjg2'), function (e) { if (s0.contains(e)) return false; var q = e.getBoundingClientRect(); return q.width && x < q.right && x + w > q.left && yy < q.bottom && yy + hy > q.top })) return;
      y.style.setProperty('left', (x - sr.left) + 'px', 'important'); y.style.setProperty('top', (yy - sr.top) + 'px', 'important'); y.style.setProperty('bottom', 'auto', 'important');
    });
    var placed = [];
    if (sz && ln) [].forEach.call(ln.querySelectorAll('.ws span.t3y'), function (y) { if (y.offsetParent && y.getClientRects().length) placed.push(y.getBoundingClientRect()) });   /* mustatir zamir yorlig'i */
    /* til joyi: o'z ramkasi tepasidagi burchaklar (va tarjima pillasi yo'q ko'rinishda — ramka ostidagi burchaklar); boshqa tilga tegmaydigan, xira
       so'zlarga eng kam tegadigani (yozuv ustma-ust chiqmasin — 09.12.2026, foydalanuvchi); hammasi band bo'lsa — yonga yoki ustiga */
    function dimO(r) {
      var x0 = r.left - c.left, x1 = r.right - c.left, y0 = r.top - c.top, y1 = r.bottom - c.top, o = 0;
      obs().forEach(function (q) { if (q.e.classList.contains('t3f') || q.e.querySelector('.t3f')) return; var w = Math.min(x1, q.r) - Math.max(x0, q.l), h2 = Math.min(y1, q.b) - Math.max(y0, q.t); if (w > 0 && h2 > 0) o += w * h2 });
      return o;
    }
    function qoy(d, F, m, k) {
      var w = d.offsetWidth / 2, hh = d.offsetHeight, K = k || m == 2 ? [m] : [m, 1 - m, 2], hit = null, CD = [];
      function xOf(K0) { var x = K0 == 2 || 2 * w + 12 > F.R - F.L + 2 ? (F.L + F.R) / 2 : K0 == 1 ? F.L + 5 + w : F.R - 5 - w; return Math.min(Math.max(x, w + 3), c.width - w - 3) }
      K.forEach(function (K0) { CD.push([xOf(K0), F.T - hh + 1, 0]) });
      if (!sz && F.B != null && !k) [m, 1 - m, 2].forEach(function (K0) { CD.push([xOf(K0), F.B - 1, 1]) });
      var best = null, bs = 1e18;
      CD.forEach(function (cd) {
        d.classList.toggle('t3cb', !!cd[2]); d.style.left = cd[0] + 'px'; d.style.top = cd[1] + 'px';
        var r = d.getBoundingClientRect(); if (placed.some(function (p) { return r.left < p.right + 3 && p.left < r.right + 3 && r.top < p.bottom && p.top < r.bottom })) return;
        var o = dimO(r) + (cd[2] ? 40 : 0); if (o < bs) { bs = o; best = cd }
      });
      if (best) { d.classList.toggle('t3cb', !!best[2]); d.style.left = best[0] + 'px'; d.style.top = best[1] + 'px' }
      else {
        d.classList.remove('t3cb'); d.style.left = CD[0][0] + 'px'; d.style.top = CD[0][1] + 'px';
        var r1 = d.getBoundingClientRect(); hit = placed.filter(function (p) { return r1.left < p.right + 3 && p.left < r1.right + 3 && r1.top < p.bottom && p.top < r1.bottom })[0];
      }
      if (hit) {   /* hammasi band — tegib turgan tildan yonga suriladi (o'z ramkasi ustida qolsa), bo'lmasa — uning ustiga */
        var r0 = d.getBoundingClientRect(), cx = (r0.left + r0.right) / 2 - c.left, nx = (hit.left + hit.right) / 2 - c.left > cx ? hit.left - c.left - 3 - w : hit.right - c.left + 3 + w;
        if (nx - w >= 3 && nx + w <= c.width - 3 && Math.min(nx + w, F.R) - Math.max(nx - w, F.L) >= 10 && !placed.some(function (p) { return p !== hit && nx - w < p.right - c.left + 3 && p.left - c.left < nx + w + 3 && r0.top < p.bottom && p.top < r0.bottom })) d.style.left = nx + 'px';
        else d.style.top = (hit.top - c.top - hh - 1) + 'px';
      }
      placed.push(d.getBoundingClientRect());
    }
    if (rel.lab) {
      if (XT) { YC.innerHTML = esc(rel.lab) + ' ' + (XT.up ? '↑' : '↓') + ' <b class="ar">' + esc(XT.x) + '</b>'; YC.t3 = XT.e; YC.style.pointerEvents = 'auto'; YC.style.cursor = 'pointer' }
      else { YC.t3 = null; YC.style.pointerEvents = 'none' }
      YC.style.background = fc; qoy(YC, FST || FS, joy(YC.offsetWidth, FST || FS, 0), 0);
    }
    LS.forEach(function (e) { qoy(e.d, e.F, e.m, e.k) });
    if (ln) ln.classList.add('t3dim');
    if (ln) [].forEach.call(ln.querySelectorAll('.tjj:not(.tjh)'), function (j) { var S = j.querySelectorAll('span[data-i]'); if (S.length && [].every.call(S, function (x) { return x.classList.contains('t3f') })) { j.classList.add('t3fj'); YF.push(j) } });
  }

  /* ===================== «Қоидалар» qutisi ===================== */
  var ORD = ['MUBXAB', 'KANA', 'LAYSA', 'LAKINNA', 'ANNA', 'LANAFI', 'FAIL', 'MAFUL', 'JARR', 'IDAFA', 'ATF', 'SIFAT', 'BADAL', 'HAL', 'ZARF', 'MUTLAQ', 'TAMYIZ', 'NIDA'];
  var NM = { JARR: 'Жар ва мажрур', ATF: 'Атф', KANA: 'كَانَ ва синглилари', ZARF: 'Зарф', ISTIF: 'Савол сўзи', PRON: 'Муттасил замир', DAMIR: 'Мунфасил замир', ISHARA: 'Исм ишора', MAWSUL: 'Исм мавсул', GHAYR: 'Ғайри мунсариф', MUDRAF: 'Музорийнинг рафи', AMR: 'Амр феъли', MOZI: 'Мозий феъл', SIFAT: 'Сифат', SHART: 'Шарт' };
  function chipW(w) {
    var h = '';
    [].forEach.call(w.e.querySelectorAll('span.q3'), function (q) { h += '<span class="' + q.className.replace(/\bq3m?\b/g, '').trim() + '">' + esc(q.textContent.replace(/[:،.؟!]+$/, '')) + '</span>' });
    return h || esc(w.e.textContent);
  }
  /* qoida matni: **…** — qalin (band nomi), \n — yangi qator (19.11.2026) */
  function qf(s) { return arw(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>') }
  var OPN = {}; /* ochiq qutilar (gap raqami) — faqat shu ochilishda; dars qayta ochilsa hammasi yopiq */
  function box(L) {
    var row = LW[L]; if (!row || !row.length) return '';
    var K = {}, ks = [];
    row.forEach(function (w) { if (!w) return; (QMP[w.k] || []).forEach(function (q) { if (!QT[q]) return; if (!K[q]) { K[q] = []; ks.push(q) } K[q].push(w.i) }) });
    /* كَانَ / إِنَّ qatori: kana, ismi va xabari (ramkasi butunicha, mahzufi bilan) — 18.11.2026, foydalanuvchi */
    var KH = {};
    ['KANA', 'LAYSA', 'LAKINNA', 'ANNA'].forEach(function (q) {
      if (!K[q]) return;
      K[q].slice().forEach(function (i) {
        var w = row[i], r = w && (w.mc == 'cz' || w.knh) && RELS[w.k]; if (!r || !r.tl) return;
        r.tg.forEach(function (te) {
          if (!te) return; var f = te.t3fr, ix = [];
          if (f && f.L == L) { if (f.gh) { KH[f.gh.i - .5] = f.gh; ix.push(f.gh.i - .5) } else for (var j = f.a; j <= f.b; j++) ix.push(j) }
          else { var k = te.getAttribute('data-i'), ww = k && WD[k]; if (ww && ww.L == L) ix.push(ww.i) }
          ix.forEach(function (j) { if ((row[j] || KH[j]) && K[q].indexOf(j) < 0) K[q].push(j) });
        });
      });
    });
    ks.sort(function (p, q) { var a = ORD.indexOf(p), b = ORD.indexOf(q); a = a < 0 ? 99 : a; b = b < 0 ? 99 : b; return a - b || K[p][0] - K[q][0] });
    var gh = GH.filter(function (g) { return g.L == L });
    var bf = []; row.forEach(function (w) { if (w && w.E.o) w.E.o.forEach(function (o) { if (/Бошқа фикр/.test(o[0])) bf.push([w, o[1]]) }) });
    if (!ks.length && !gh.length && !bf.length) return '';
    var ty = [];
    (TT[L] || []).forEach(function (t) { var m = String(t[1]).match(/Жумлатун (исмийя|феълийя|таажжуб)/), v = t.st || (m && m[1]); if (v && ty.indexOf(v) < 0) ty.push(v) });
    var n = ks.length + (gh.length ? 1 : 0) + bf.length;
    var o = '<div class="nqb' + (OPN[L] ? ' op' : '') + '" data-l="' + L + '"><div class="nq-h" role="button" aria-expanded="' + !!OPN[L] + '"><span>Қоидалар (' + n + ')</span><span class="nq-v"></span>' +
      (ty.length ? '<span class="fgt">' + ty.join(' · ') + '</span>' : '') + '</div>';
    if (ks.length) {
      ks.forEach(function (q) {
        var ix = K[q].sort(function (a, b) { return a - b }), runs = [], cur = null;
        ix.forEach(function (i) { if (cur && i - cur[cur.length - 1] <= 1) cur.push(i); else { cur = [i]; runs.push(cur) } });
        var T = QT[q], more = T[1].slice(1);
        o += '<div class="nq-r" data-q="' + q + '"><div class="nq-m"><div class="nq-t">' + arw(NM[q] || T[0]) + '</div><div class="nq-c">' +
          runs.map(function (r) { var hz = r.filter(function (i) { return KH[i] }).map(function (i) { return GH.indexOf(KH[i]) }), wi = r.filter(function (i) { return !KH[i] }); return '<span data-w="' + wi.join(',') + '"' + (hz.length ? ' data-h="' + hz.join(',') + '"' : '') + '>' + r.map(function (i) { return KH[i] ? '<span class="nq-hz">' + esc(KH[i].t) + '</span>' : chipW(row[i]) }).join(' ') + '</span>' }).join('') +
          '</div></div><span class="nq-g"></span><div class="nq-k">' + qf(T[1][0] || '') + (more.length ? '<div><span class="nq-more">Батафсил ▾</span><ul hidden>' + more.map(function (s) { return '<li>' + qf(s) + '</li>' }).join('') + '</ul></div>' : '') + '</div></div>';
      });
    }
    if (gh.length) {
      o += '<div class="nq-r" data-hz="1"><div class="nq-m"><div class="nq-t">Ҳазф</div><div class="nq-c">' + gh.map(function (g) { return '<span class="nq-hz">' + esc(g.t) + '</span>' }).join('') +
        '</div></div><span class="nq-g"></span><div class="nq-k"><b>Ҳазф</b> — гапда тушиб қолган (маҳзуф), лекин маъно ва эъробда бор сўз. Матнда ўз ўрнида кичик ва хира кўрсатилади.' +
        gh.map(function (g) { return '<div>• <span class="ar">' + esc(g.t) + '</span> — ' + arw(g.why) + '</div>' }).join('') + '</div></div>';
    }
    bf.forEach(function (b, n) {
      o += '<div class="nq-r nq-bf" data-b="' + n + '" data-w="' + b[0].i + '"><div class="nq-m"><div class="nq-t">⚖️ Бошқа фикр</div><div class="nq-c"><span>' + chipW(b[0]) + '</span></div></div><span class="nq-g"></span><div class="nq-k">' + arw(b[1]) + '</div></div>';
    });
    return o + '</div>';
  }
  function boxes() {
    [].forEach.call(tx.querySelectorAll('.nqb'), function (b) { b.remove() });
    [].forEach.call(lines(), function (ln, L) {
      if (getComputedStyle(ln).display == 'none') return;
      var h = box(L); if (!h) return;
      var trs = ln.querySelectorAll('.tr'), tr = trs[trs.length - 1];
      var d = document.createElement('div'); d.innerHTML = h; var b = d.firstChild;
      if (tr) tr.parentNode.insertBefore(b, tr.nextSibling); else ln.appendChild(b);
      /* quti bosilishi — o'zida (shell.js «abzas bosilsa o'qiydi» ishlamasin) */
      b.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var mo = ev.target.closest('.nq-more'); if (mo) { var ul = mo.nextElementSibling; if (ul) { ul.hidden = !ul.hidden; mo.textContent = ul.hidden ? 'Батафсил ▾' : 'Йиғиш ▴' } return }
        if (ev.target.closest('.nq-k')) return;
        if (ev.target.closest('.nq-h')) {
          var op = !b.classList.contains('op'); clr(); b.classList.toggle('op', op);
          OPN[b.getAttribute('data-l')] = op; b.firstChild.setAttribute('aria-expanded', op); return;
        }
        var r = ev.target.closest('.nq-r'); if (r) nqOn(r); else clr();
      });
    });
  }
  function nqOn(r) {
    var on = r.classList.contains('on'); clr(); if (on || !tartib()) return;
    var b = r.closest('.nqb'), L = +b.getAttribute('data-l'), ln = r.closest('.ln'), row = LW[L];
    r.classList.add('on'); ykI();
    TXC = getComputedStyle(tx).color; MU = getComputedStyle(document.documentElement).getPropertyValue('--mu').trim() || '#8a8f8a';
    var c = tx.getBoundingClientRect(), h = '', G2 = [];
    if (r.dataset.hz) GH.filter(function (g) { return g.L == L }).forEach(function (g) { G2.push([g.e]) });
    else if (r.dataset.q) [].forEach.call(r.querySelectorAll('.nq-c>span[data-w]'), function (s) { G2.push(s.getAttribute('data-w').split(',').map(function (i) { return row[+i] && row[+i].e }).concat((s.getAttribute('data-h') || '').split(',').map(function (h) { return h !== '' && GH[+h] && GH[+h].e })).filter(Boolean)) });
    else if (r.dataset.w) G2.push([row[+r.dataset.w].e]);
    G2.forEach(function (ws) { frOn(ws) });
    G2.forEach(function (ws) {
      if (!ws.length) return; var fc = colOf(ws[ws.length - 1]);
      ws.forEach(function (x) { x.classList.add('t3f'); YF.push(x) });
      h += pieces(rows(ws), c, fc);
    });
    YS.insertAdjacentHTML('beforeend', h); if (ln) ln.classList.add('t3dim');
  }

  /* ===================== belgilar ===================== */
  var LGV = { cm: '--cm', cx: '--cx', co: '--co', cb: '--nb', cn: '--nn', cj: '--nj', jh: '--nh', cf: '--cf', cd: '--nd', cz: '--nz' };
  var LGT = { cm: '<b>Мубтадо</b> — гап нима ҳақида (كَانَ ва إِنَّ нинг исми ҳам). Раф қилинган (аломати — замма).', cx: '<b>Хабар</b> — мубтадо ҳақида нима дейилади (كَانَ ва إِنَّ нинг хабари ҳам).',
    co: '<b>Фоил, ноиби фоил</b> — ишни ким қилди. Раф қилинган (замма).', cb: '<b>Мафъулун биҳ</b> — иш нимага тушди. Насб қилинган (фатҳа).',
    cn: '<b>Мансуб</b> — мафъулун биҳдан бошқа насб қилинганлар: мафъулун мутлақ, ҳол, зарф, тамйиз… (фатҳа).', cj: '<b>Мажрур</b> — жар ҳарфидан кейинги исм ёки музофун илайҳ. Жар қилинган (касра).',
    jh: '<b>Жар ҳарфи</b> — ўзидан кейинги исмни жар қилади.', cz: '<b>كَانَ, إِنَّ ва синглилари</b> — мубтадо ва хабарга кириб, бирини исми, бирини хабари қилади.', cf: '<b>Феъл</b> — иш-ҳаракат.', cd: '<b>Насб / жазм ҳарфи</b> — музориъ феълни насб ёки жазм қилади.' };
  var GRP = [['Раф', ['cm', 'cx', 'co']], ['Насб', ['cb', 'cn']], ['Жар', ['cj', 'jh']], ['Феъл', ['cf', 'cd', 'cz']]];
  var LEX = { cm: 'الطَّالِبُ', cx: 'مُجْتَهِدٌ', co: 'الطَّالِبُ', cb: 'الْكِتَابَ', cn: 'سَرِيعاً', cj: 'الْبَيْتِ', jh: 'فِي', cf: 'قَرَأَ', cd: 'لَنْ ، لَمْ', cz: 'كَانَ ، إِنَّ' };
  function has(c) { return !!tx.querySelector('.q3.n-' + c) || (c == 'co' && !!tx.querySelector('.t3y')) }
  function legend() {
    var lg = document.getElementById('lg'); if (!lg) return;
    lg.classList.add('t3lg');
    var z = GRP.map(function (g) { var cs = g[1].filter(has); return cs.length ? '<span><em>' + g[0] + '</em>' + cs.map(function (c) { return '<i style="background:var(' + LGV[c] + ')"></i>' }).join('') + '</span>' : '' }).join('');
    lg.innerHTML = '<button class="lg-z" type="button" aria-label="Белгилар">' + z + '<b>ⓘ</b></button><div class="lg-t" hidden></div>';
  }
  function lgEx(c) {
    if (c == 'jh') { var u = []; [].forEach.call(tx.querySelectorAll('.q3.n-jh'), function (e) { var t = e.textContent.trim(); if (u.indexOf(t) < 0 && u.length < 3) u.push(t) }); return u.join(' ، ') }
    var e = tx.querySelector('.q3.q3m.n-' + c) || tx.querySelector('.q3.n-' + c); return e ? e.textContent.replace(/[:،.؟!]+$/, '').trim() : (LEX[c] || '');
  }
  function lgOff() { [].forEach.call(tx.querySelectorAll('.lgh,.lgd'), function (e) { e.classList.remove('lgh', 'lgd') }); var t = document.querySelector('#lg .lg-t'); if (t) t.hidden = true }
  function lgOn(c) {
    lgOff(); clr();
    [].forEach.call(tx.querySelectorAll('.ws span[data-i]'), function (e) {
      if (getComputedStyle(e.closest('.ln')).display == 'none') return;
      var q = e.querySelectorAll('.q3.n-' + c + (c == 'co' ? ',.t3y' : ''));
      if (q.length) [].forEach.call(q, function (z) { z.classList.add('lgh') }); else e.classList.add('lgd');
    });
    var t = document.querySelector('#lg .lg-t'); if (t) { t.innerHTML = LGT[c]; t.hidden = false }
  }
  function sheet() {
    var R = function (c, t, sm) { var on = has(c); return '<div class="r' + (on ? '' : ' off') + '" data-c="' + c + '"><i style="background:var(' + LGV[c] + ')"></i><div class="t">' + t + '<small>' + sm + '</small></div><span class="a" style="color:var(' + LGV[c] + ')">' + (on ? lgEx(c) : LEX[c]) + '</span></div>' },
      I = function (ic, t, sm, a) { return '<div class="r"><i class="ic" style="width:auto;height:auto;background:none">' + ic + '</i><div class="t">' + t + '<small>' + sm + '</small></div><span class="a">' + (a || '') + '</span></div>' };
    var o = document.createElement('div'); o.className = 't3sh-o'; var w = document.createElement('div'); w.className = 't3sh';
    w.innerHTML = '<div class="hb"></div><div class="hd"><h3>Белгилар</h3><button class="x" type="button" aria-label="Ёпиш">✕</button></div>' +
      '<h4>Раф қилинганлар <em>— аломати замма</em></h4>' + R('cm', 'Мубтадо', 'гап нима ҳақида; كَانَ ва إِنَّ нинг исми') + R('cx', 'Хабар', 'мубтадо ҳақида нима дейилади') + R('co', 'Фоил, ноиби фоил', 'ишни ким қилди') +
      '<h4>Насб қилинганлар <em>— аломати фатҳа</em></h4>' + R('cb', 'Мафъулун биҳ', 'иш нимага тушди') + R('cn', 'Мансуб', 'мафъулун мутлақ, ҳол, зарф…') +
      '<h4>Жар қилинганлар <em>— аломати касра</em></h4>' + R('cj', 'Мажрур', 'жар ҳарфидан кейин, музофун илайҳ') + R('jh', 'Жар ҳарфи', 'ўзидан кейинги исмни жар қилади') +
      '<h4>Феъл</h4>' + R('cf', 'Феъл', 'иш-ҳаракат') + R('cd', 'Насб / жазм ҳарфи', 'музориъ феълни ўзгартиради') + R('cz', 'كَانَ, إِنَّ ва синглилари', 'мубтадо ва хабарга киради') +
      '<h4>Белгилар</h4>' + I('▢', 'Рамка', 'бир неча сўз бирга битта вазифада: масалан, жар ва мажрур — хабар; босилганда кўринади', '<span class="fr">فِي الْبَيْتِ</span>') +
      I('┆', 'Узуқ чизиқ', 'тушиб қолган (маҳзуф) сўз', '<span class="hz">كَائِنٌ</span>') +
      '<h4>Қандай ишлатилади</h4>' + I('👆', 'Бир босиш', 'бўлак рамкада, боғланган сўзга чизиқ ва номи') + I('✋', 'Босиб туриш', 'сўзнинг тўлиқ таҳлили') + I('▤', 'Гап остидаги қоида', 'босинг — сўзлар ёнади, қоида очилади') + I('↑', 'Ҳозирги жой', 'аудио ўқиётган жойга қайтиш');
    var cl = function () { o.remove(); w.remove() }; o.onclick = cl; w.querySelector('.x').onclick = cl;
    w.addEventListener('click', function (ev) { var r = ev.target.closest('.r[data-c]:not(.off)'); if (!r) return; cl(); lgOn(r.getAttribute('data-c')) });
    document.body.appendChild(o); document.body.appendChild(w);
  }

  /* ===================== 3-qavat: so'z oynasi (kitob tartibida) ===================== */
  var ACAT = [['h', /^(مرفوع|منصوب|مجرور|مجزوم)/], ['a', /^وعلام/], ['m', /^(متعلق|والجار)/], ['y', /^والفاعل/], ['v2', /^(وهو|وهي)$/]];
  function arPieces(s) {
    var ws = String(s || '').replace(/\.\s*$/, '').split(/\s+/).filter(Boolean), P = [], cur = { c: 'v', w: [] }, brk = false;
    ws.forEach(function (w, n) {
      var b = bare(w), nb = bare(ws[n + 1] || ''), c = null;
      for (var z = 0; z < ACAT.length; z++) if (ACAT[z][1].test(b)) { c = ACAT[z][0]; break }
      if (!c && /^مبني/.test(b) && nb != 'للمجهول') c = 'b';
      if (!c && (b == 'في' || b == 'لا') && /^محل/.test(nb)) c = 'o';
      if (c && c != cur.c) { if (cur.w.length) P.push(cur); cur = { c: c, w: [] } }
      cur.w.push(w); brk = /،$/.test(w);
    });
    if (cur.w.length) P.push(cur);
    P.forEach(function (p) { p.s = p.w.join(' ').replace(/،$/, '') });
    return P;
  }
  function uzCat(s) {
    if (/(раф|насб|жар|жазм) қилинган/.test(s)) return 'h';
    if (/^аломати\s/.test(s)) return 'a';
    if (/мабний/.test(s) && !/мабний эмас/.test(s)) return 'b';
    if (/ўринда$|ўрин йўқ/.test(s)) return 'o';
    if (/мутааллиқ|шибҳи жумла бўлиб/.test(s)) return 'm';
    if (/мустатир замир|^у фоил/.test(s)) return 'y';
    return null;
  }
  var LBL = { h: 'Ҳукми', a: 'Аломати', b: 'Бино', o: 'Ўрни' };
  /* «Таржимада» qutisi (12.12.2026, foydalanuvchi: «ham ustida shunday ko'rinib tursa, bosib tursa nima uchun unday bo'lishi ichiga yozilgan» → «Hop»):
     IRB yozuvida tj: «сифат» | «ҳол» — matn bitta qolipdan, oxirida «Шу ерда: «oyna ma'nosi» → «pilla ma'nosi»» (window.SZ) */
  var TJM = {
    'сифат': 'сифат бўлган феъл ўзбекчада сифатдош билан берилади: музорий → «-адиган», мозий → «-ган».',
    'ҳол': 'ҳол бўлган феъл ўзбекчада равишдош билан берилади: «-иб» (ёки «-ган ҳолда»).'
  };
  function tjMatn(k, t) {
    var q = k.split('-'), sz = ((window.SZ || {})[q[0]] || [])[+q[1]] || '', o = '';
    try { o = (typeof window.get == 'function' && (window.get(k) || {}).mn) || '' } catch (x) {}
    sz = String(sz).replace(/[{}<>\[\]]/g, '').replace(/\|/g, ' ').replace(/(^|\s)\+(\s|$)/g, ' ').trim();
    o = String(o).replace(/<[^>]*>/g, '').trim();
    return TJM[t] + (sz ? ' Шу ерда: ' + (o && o != sz ? '«' + o + '» → ' : '') + '«' + sz + '».' : '');
  }
  function zt(k) {
    var w = WD[k]; if (!w) return null;
    var E = w.E, A = (E.a || []).filter(function (p) { return p[0] }), J = (E.a || []).filter(function (p) { return !p[0] }), useA = A.length == w.rows.length;
    var parts = [], B = [], N = [], yz = null;
    w.rows.forEach(function (r, z) {
      var ss = r.u.split(/,\s+/), steps = [], P = useA ? arPieces(A[z][1]) : [], used = {};
      function arOf(c) { var o = P.filter(function (p) { return p.c == c || (c == 'v' && p.c == 'v2') }); o.forEach(function (p) { used[P.indexOf(p)] = 1 }); return o.map(function (p) { return p.s }).join('، ') }
      var harf = r.k == 'h', typ = harf || r.k == 'f' || r.k == 'z';
      ss.forEach(function (s, n) {
        var c = uzCat(s);
        if (n == 0) {
          var m = s.match(TYP);
          if (m) { steps.push(['Тури', m[1], arOf('v')]); steps.push(['Вазифаси', s.slice(m[0].length), '']) }
          else steps.push([typ ? 'Тури' : 'Вазифаси', s, arOf('v')]);
          return;
        }
        if (c == 'm') { var lm = B[B.length - 1], tm = s.replace(/^ўзи\s+/, ''); if (lm && lm[0] == 'Мутааллиқ' && lm.z === z) lm[1] += ', ' + tm; else { var nb = ['Мутааллиқ', tm, arOf('m')]; nb.z = z; B.push(nb) } return }
        if (c == 'y') { var y = (w.yz || ''); if (!yz) yz = { a: y, s: [] }; yz.s.push(s); return }
        if (c && LBL[c]) { steps.push([LBL[c], c == 'a' ? s.replace(/^аломати\s+/, '') : s, arOf(c)]); return }
        if (steps.length) steps[steps.length - 1][1] += ', ' + s; else steps.push(['Изоҳ', s, '']);
      });
      /* qolgan arabcha bo'laklar — oxirgi qadamga */
      var left = P.filter(function (p, i) { return !used[i] && p.c != 'm' && p.c != 'y' }).map(function (p) { return p.s }).join('، ');
      if (left && steps.length) { var ls = steps[steps.length - 1]; ls[2] = (ls[2] ? ls[2] + '، ' : '') + left }
      var mm = P.filter(function (p) { return p.c == 'm' }).map(function (p) { return p.s }).join('، ');
      if (mm && !B.some(function (b) { return b[0] == 'Мутааллиқ' && b[2] })) { var bm = B.filter(function (b) { return b[0] == 'Мутааллиқ' })[0]; if (bm) bm[2] = mm; else B.push(['Мутааллиқ', '', mm]) }
      var yy = P.filter(function (p) { return p.c == 'y' }).map(function (p) { return p.s }).join('، ');
      if (yy && yz) yz.ar = yy;
      parts.push({ a: r.t, c: (w.segc && w.segc[z]) || w.mc, s: steps });
    });
    if (yz) parts.push({ a: yz.a, c: w.yzc || 'co', s: [['Тури', (yz.s[0] || '').replace(/^тагида\s+/, '').replace(/\s*бор бўлиб$/, ''), yz.ar || ''], ['Вазифаси', (yz.s[1] || 'фоил').replace(/^у\s+/, ''), '']] });
    w.nrows.forEach(function (u) {
      if (/шибҳи жумла бўлиб/.test(u)) { var bm = B.filter(function (b) { return b[0] == 'Мутааллиқ' })[0]; if (bm && !bm[1]) bm[1] = u; else if (!bm) B.push(['Мутааллиқ', u, '']) }
      else if (/маҳзуф/.test(u)) B.push(['Ҳазф', u, ''])
      else if (/жумла/.test(u)) B.push(['Жумла', u, J.length ? J[0][1] : ''])
      else N.push(u);
    });
    if (E.jm && !B.some(function (b) { return b[0] == 'Жумла' })) B.push(['Жумла', E.jm, J.length ? J[J.length - 1][1] : '']);
    if (E.tj && TJM[E.tj]) B.push(['Таржимада', tjMatn(k, E.tj), '']);  // sifat/hol jumla fe'li o'zbekchada qaysi shaklda (docs/qoidalar/tarjima.md 4)
    var mi = w.rows[w.mi], vz = mi ? cap(seg0(mi.u)) : '';
    return { vz: vz, parts: parts, b: B, n: N };
  }
  /* Raf qilingan muzori: sababi (10-darsdagi ibora) — nasb / jazm / jarda «X сабаб …» yozuvning o'zida bor, rafda yo'q edi (27.12.2026) */
function rafM() { return tl('уни насб ёки жазм қилувчи сўз йўқ', 'нет слова, ставящего его в насб или джазм') }
  function rafS(p, q) { return q[0] == 'Ҳукми' && /^раф қилинган/.test(q[1]) && p.s[0] && /музорий феъли/.test(p.s[0][1]) }
  /* --- qator → kitob (27.12.2026; foydalanuvchi: «sarfga tegishli joyini sarf kitobga, nahvga tegishli joyini nahv kitobga yo'naltiradigan bo'lsa-chi»,
     «to'liqroq ma'lumot bo'lishini xohlayapman») --- yorlig'i yashil «›» qator bosilsa: qisqasi shu yerda, tugmasi — to'lig'iga.
     Ma'lumot: qoida — sahifadagi QT; fe'l shakllari, bobi, «Сарф» manzili va tayyor «Татбиқ» darslari — data/soz-kitob.json (src/build/mavzu_hisob.py). */
  var RUS = /\/ru\d+\.html$/.test(location.pathname), DRS = ((location.pathname.match(/(?:^|\/)(?:ru)?(\d+)\.html$/) || [])[1]) || '', SK = null, KRT = [];
  function tl(u, r) { return RUS ? '\u2063' + r + '\u2063' : u }   /* U+2063 — ru.js o'girmaydi */
  fetch('data/soz-kitob.json').then(function (x) { return x.json() }).then(function (j) {
    SK = j; var sh = document.getElementById('sh'), e = window.OPK;   /* ma'lumot kelguncha ochilgan oyna */
    if (sh && sh.classList.contains('on') && e && !e.classList.contains('t3h') && !document.querySelector('#sb .zs.lk.on')) qatorlar(e.getAttribute('data-i'));
  }).catch(function () { });
  if (RUS) { var rc = document.createElement('style'); rc.textContent = '#sb.zk .zo-uz .zs{grid-template-columns:22px 92px 1fr!important}'; document.head.appendChild(rc) }   /* «Положение ›» sig'sin */
  var BOBN = { 1: 'ضَرَبَ – يَضْرِبُ', 2: 'نَصَرَ – يَنْصُرُ', 3: 'فَتَحَ – يَفْتَحُ', 4: 'سَمِعَ – يَسْمَعُ', 5: 'حَسِبَ – يَحْسِبُ', 6: 'كَرُمَ – يَكْرُمُ',
    'Ифъол': 'بَابُ الْإِفْعَالِ', 'Тафъил': 'بَابُ التَّفْعِيلِ', 'Муфоъала': 'بَابُ الْمُفَاعَلَةِ', 'Инфиъол': 'بَابُ الِانْفِعَالِ', 'Ифтиъол': 'بَابُ الِافْتِعَالِ', 'Тафаъъул': 'بَابُ التَّفَعُّلِ', 'Тафоъул': 'بَابُ التَّفَاعُلِ', 'Истифъол': 'بَابُ الِاسْتِفْعَالِ', 'Фаълала': 'بَابُ الْفَعْلَلَةِ' };
  var VK = [[/^(музоф бўлиб )?маҳзуф мубтадо/, 'MUBXAB'], [/нинг (иккинчи )?(исми|хабари)/, 0], [/ноиби фоил/, 'NAIB'], [/маътуф/, 'ATF'], [/мафъулун мутлақ/, 'MUTLAQ'], [/зарф/, 'ZARF'], [/мафъулун биҳ/, 'MAFUL'], [/музофун илайҳ/, 'IDAFA'],
    [/мубтадо|хабар/, 'MUBXAB'], [/фоил/, 'FAIL'], [/мажрур/, 'JARR'], [/сифат/, 'SIFAT'], [/бадал/, 'BADAL'], [/ҳол/, 'HAL'], [/тамйиз/, 'TAMYIZ'], [/мунодо/, 'NIDA'], [/таъкид/, 'TAKID']];
  var TK = [[/бошлаш феъли/, 'SHURU'], [/ноқис/, 'KANA'], [/таъкид, насб ва масдар/, 'ANNA'], [/таъкид ва насб/, 'INNA'], [/шарт ҳарфи/, 'SHART'], [/вовул ҳол/, 'WAWHAL'], [/жар ҳарфи/, 'JARR'], [/атф ҳарфи/, 'ATF'], [/фасл/, 'FASL'], [/мунфасил замир/, 'DAMIR'], [/муттасил замир|мустатир замир/, 'PRON'], [/исм ишора/, 'ISHARA'], [/истифҳом/, 'ISTIF'],
    [/мавсул/, 'MAWSUL'], [/наҳий ҳарфи/, 'NAHY'], [/жазм ҳарфи/, 'JAZM'], [/насб ва масдар/, 'NASB'], [/истиқбол/, 'SIN'], [/нидо ҳарфи/, 'NIDA'], [/зоида/, 'ZAID'], [/истидрок ва насб/, 'LAKINNA'], [/таҳқиқ|тақлил/, 'QAD'], [/виқоя/, 'WIQ']];
  var NSX = [[/^(ليس|لست|لسن|لسنا)/, 'LAYSA'], [/^لكن/, 'LAKINNA'], [/^لعل/, 'LAALLA'], [/^لا$/, 'LANAFI'], [/^ان$/, 'INNA'],
    [/^[وف]?(كان|كن|يكون|يكن|تكون|تكن|اكون|اكن|نكون|نكن|كون|اصبح|يصبح|تصبح|صار|يصير|تصير|ظل|يظل|تظل|بات|يبيت|امسى|يمسي|اضحى|عاد|زال|يزال|تزال|دام|ليس)/, 'KANA'], [/^(اخذ|بدا|جعل|شرع|طفق)/, 'SHURU']];
  function topK(a, s) {
    for (var i = 0; i < a.length; i++) if (a[i][0].test(s)) {
      if (a[i][1]) return a[i][1];
      var b = bare((s.match(/[\u0600-\u06FF]+/) || [''])[0]);   /* «X нинг исми / хабари» — nosixning o'ziga qarab */
      for (var j = 0; j < NSX.length; j++) if (NSX[j][0].test(b)) return NSX[j][1];
      return 'MUBXAB';
    }
    return '';
  }
  function qB(s) { return arw(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') }
  var AL = {
    'раф': ['R', 'Асли — **замма**. Ўрнига: таснияда ا, жам музаккар солим ва беш исмда و, афъоли хамсада ن сақланади.', 'Основной признак — **дамма**. Вместо неё: в двойственном числе ا, в целом мн. ч. муж. рода и в пяти именах و, в пяти глаголах сохраняется ن.', 'Раф', 'раф\''],
    'насб': ['N', 'Асли — **фатҳа**. Ўрнига: тасния ва жам музаккар солимда ي, жам муаннас солимда касра, беш исмда ا, афъоли хамсада ن тушади.', 'Основной признак — **фатха**. Вместо неё: в двойственном и целом мн. ч. муж. рода ي, в целом мн. ч. жен. рода касра, в пяти именах ا, в пяти глаголах ن опускается.', 'Насб', 'насба'],
    'жар': ['J', 'Асли — **касра**. Ўрнига: тасния, жам музаккар солим ва беш исмда ي, ғайри мунсарифда фатҳа.', 'Основной признак — **касра**. Вместо неё: в двойственном, целом мн. ч. муж. рода и в пяти именах ي, в гайр мунсариф фатха.', 'Жар', 'джарра'],
    'жазм': ['Z', 'Асли — **сукун**. Ўрнига: охиридаги иллат ҳарфи ёки афъоли хамсадаги ن тушади.', 'Основной признак — **сукун**. Вместо него: опускается слабая буква в конце или ن в пяти глаголах.', 'Жазм', 'джазма']
  };
  /* alomat matni → nahv.html dagi qator kaliti */
  function alK(v) {
    v = v.replace(/\([^)]*\)/g, ' ');
    if (/^[^,;]*(ҳазф|туш)/.test(v)) return 'hazf'; if (/^(нун|ن)/.test(v.trim())) return 'nun';
    v = v.split(/[,;—]/)[0]; var ub = v.match(/(?:ўринбосар|ўрнига(?: келган)?)\s+(.+)/); if (ub) v = ub[1];   /* «касрага ўринбосар фатҳа» — фатҳа */
    var m = /замма|дамма/.test(v) ? 'zamma' : /фатҳа|фатха/.test(v) ? 'fatha' : /касра/.test(v) ? 'kasra' : /сукун/.test(v) ? 'sukun' : '';
    return m || ({ 'و': 'vov', 'ي': 'yo', 'ا': 'alif', 'ن': 'nun' })[(v.match(/[ويان](?![\u0600-\u06FF])/) || [])[0]] || '';
  }
  function alH(p) {
    var h = ((p.s.filter(function (z) { return z[0] == 'Ҳукми' })[0] || [])[1] || '').match(/(раф|насб|жар|жазм) қилинган/), a = (p.s.filter(function (z) { return z[0] == 'Аломати' })[0] || [])[1] || '';
    return h ? { t: h[1], u: AL[h[1]][0] + (alK(a) ? ':' + alK(a) : '') } : null;
  }
  function felK(k) {
    var F = SK && DRS && SK.d[DRS] && SK.f[SK.d[DRS][k]]; if (!F) return '';
    var bn = /^\d$/.test(F[4]) ? tl(F[4] + '-боб', F[4] + '-й баб') : tl(F[4] + ' боби', 'Баб'), ms = F[3].split('،')[0];
    return '<div class="kt">' + bn + ' <span class="ar">' + BOBN[F[4]] + '</span>' + (F[5] ? '<small>' + tl(F[5], '') + '</small>' : '') + '</div><div class="ks">' +
      [[tl('Мозий', 'Мады'), F[0]], [tl('Музорий', 'Мудари\''), F[1]], [tl('Амр', 'Амр'), F[2]], [tl('Масдар', 'Масдар'), ms]].filter(function (y) { return y[1] }).map(function (y) { return '<span><span class="ar">' + esc(y[1]) + '</span><small>' + y[0] + '</small></span>' }).join('') + '</div>' +
      (F[4] == '1' && /^و/.test(F[0]) && !/^.[\u064B-\u0652]*و/.test(F[1]) ? '<div>' + arw(tl('Музорийда аввалидаги و тушади:', 'В мудари\' начальная و выпадает:')) + '</div><div class="ar kz" dir="rtl">' + F[1].charAt(0) + '\u064E' + 'و\u0652' + F[1].slice(2) + ' ← ' + F[1] + '</div>' : '') +
      (F[6] && !RUS ? '<a class="kb" href="sarf.html#' + F[6] + '">Сарф: тўлиқ тусланиши ›</a>' : '');   /* «Сарф», «Татбиқ» ruschasi yo'q */
  }
  function krt(p, q, k) {
    var L = q[0], v = q[1], fe = /феъли/.test((p.s[0] || [])[1] || ''), c = '';
    if (L == 'Тури' && /феъли/.test(v) && !/ноқис/.test(v)) return k ? felK(k) : '';
    if (L == 'Тури') c = topK(TK, v); else if (L == 'Вазифаси') c = topK(VK, v);
    else if (L == 'Ҳукми' && fe) c = /^раф/.test(v) ? 'MUDRAF' : /насб/.test(v) ? 'NASB' : /жазм/.test(v) ? (/наҳ[ий]/.test(v) ? 'NAHY' : 'JAZM') : '';
    else if (L == 'Аломати') { var h = alH(p); if (!h) return ''; var A = AL[h.t]; return '<div class="kt">' + tl(A[3] + ' аломатлари', 'Признаки ' + A[4]) + '</div><div>' + (RUS ? '\u2063' : '') + qB(A[RUS ? 2 : 1]) + '</div><a class="kb" href="nahv.html#' + h.u + '">' + tl('Эъроб аломатлари жадвали ›', 'Таблица признаков и\'раба ›') + '</a>' }
    if (c && window.QT && !QT[c]) c = ({ INNA: 'ANNA', ANNA: 'INNA', JAZM: 'LAMJ' })[c] || c;
    var T = c && window.QT && QT[c]; if (!T) return '';
    return '<div class="kt">' + arw(NM[c] || T[0]) + '</div><div>' + qB(T[1][0]) + '</div>' + (T[1].length > 1 ? '<span class="km" role="button">Батафсил ▾</span><ul hidden>' + T[1].slice(1).map(function (z) { return '<li>' + qB(z) + '</li>' }).join('') + '</ul>' : '') +
      (SK && SK.k[c] && !RUS ? '<a class="kb" href="qoidalar.html#d' + SK.k[c] + '">«Татбиқ» китоби: ' + SK.k[c] + '-дарс ›</a>' : '');
  }
  /* karta faqat bosilganda DOM ga qo'yiladi (yashirin matn «.tk» ni o'qiydigan kodni chalg'itmasin) */
  document.addEventListener('click', function (ev) {
    var t = ev.target; if (!t.closest || !t.closest('#sb')) return;
    var km = t.closest('.zk-k .km'); if (km) { var u = km.nextElementSibling; u.hidden = !u.hidden; km.textContent = u.hidden ? 'Батафсил ▾' : 'Йиғиш ▴'; return }
    if (t.closest('.zk-k .kb')) { var e = window.OPK; if (e && e.getAttribute('data-i')) try { sessionStorage.setItem('zk-qayt', JSON.stringify({ p: location.pathname, k: e.getAttribute('data-i'), t: Date.now(), r: tartib() ? 1 : 0 })) } catch (x) { } return }
    var z = t.closest('.zs.lk'); if (!z) return; var on = z.classList.contains('on');
    [].forEach.call(document.querySelectorAll('#sb .zk-k'), function (y) { y.previousElementSibling.classList.remove('on'); y.previousElementSibling.setAttribute('aria-expanded', 'false'); y.remove() });
    if (on) return;
    z.classList.add('on'); z.setAttribute('aria-expanded', 'true');
    var d = document.createElement('div'); d.className = 'zk-k'; d.innerHTML = KRT[+z.getAttribute('data-q')] || ''; z.insertAdjacentElement('afterend', d);
    requestAnimationFrame(function () { var sb = document.getElementById('sb'), a = d.getBoundingClientRect().bottom - sb.getBoundingClientRect().bottom + 14; if (a > 0) sb.scrollBy({ top: Math.min(a, z.getBoundingClientRect().top - sb.getBoundingClientRect().top - 8), behavior: 'smooth' }) });
  });
  /* kitobdan qaytganda — o'sha so'zning oynasi */
  addEventListener('pageshow', function (ev) {
    var q = null; try { q = JSON.parse(sessionStorage.getItem('zk-qayt') || 'null'); sessionStorage.removeItem('zk-qayt') } catch (x) { }
    if (!q || q.p != location.pathname || ev.persisted || Date.now() - q.t > 36e5) return;
    var nv = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type;
    if (nv != 'back_forward' && !/\/(sarf|nahv|qoidalar)\.html/.test(document.referrer)) return;
    setTimeout(function () {
      if (q.r && !tartib() && typeof window.bol == 'function') window.bol();
      setTimeout(function () { var e = tx.querySelector('.ws span[data-i="' + q.k + '"]'); if (!e) return; e.scrollIntoView({ block: 'center' }); window.op(e) }, 350);
    }, 400);
  });
  function ztH(Z, soz, k) {
    KRT = [];
    var m = Z.parts.length > 1, o = '';
    Z.parts.forEach(function (p, i) {
      o += '<div class="zp' + (i ? '' : ' z1') + '">' + (m && !(i == 0 && soz && bare(p.a) == bare(soz)) ? '<div class="zph"><span class="ar" style="color:var(' + (p.c == 'cz' ? '--nz' : LGV[p.c] || '--tx') + ')">' + esc(p.a) + '</span></div>' : '') +
        p.s.map(function (q, n) { var kk = krt(p, q, k), kn = kk ? KRT.push(kk) - 1 : 0; return '<div class="zs' + (kk ? ' lk" role="button" aria-expanded="false" data-q="' + kn : '') + '"><i>' + (n + 1) + '</i><span class="l">' + q[0] + '</span><span class="v"><span class="u2">' + arw(q[1]) + '</span>' + (q[2] ? '<span class="a2">' + esc(q[2]) + '</span>' : '') + (rafS(p, q) ? '<span class="ng">' + rafM() + '</span>' : '') + '</span></div>' }).join('') + '</div>';
    });
    Z.b.forEach(function (q) { o += '<div class="zb"><b>' + q[0] + ':</b> ' + arw(q[1]) + (q[2] ? '<span class="a2">' + esc(q[2]) + '</span>' : '') + '</div>' });
    if (Z.n.length) o += '<div class="zn">' + Z.n.map(function (z) { return '↳ ' + arw(z) }).join('<br>') + '</div>';
    return o;
  }
  /* oyna tepasida so'z turgan gap — bir qator, bosilgan so'z o'rtada (oyna matnni yopadi; 27.12.2026) */
  function gapQ(el, sb) {
    var ln = el.closest('.ln'), cl = sb.querySelector('.zo-cl'), old = sb.querySelector('.zg'); if (old) old.remove();
    sb.classList.add('zk'); if (!ln || !cl) return;
    var W = [].filter.call(ln.querySelectorAll('.ws span[data-i],.ws span.t3h'), function (e) { return e === el || !e.classList.contains('t3h') });
    if (W.length < 2) return
    var d = document.createElement('div'); d.className = 'zg'; d.lang = 'ar';
    d.innerHTML = W.map(function (e) {
      var k = e.getAttribute('data-i'), t = '';
      try { var g = k && window.get(k); t = g ? g.v + (g.pu || '') : '' } catch (x) { }
      return '<span' + (e === el ? ' class="zga' + (k ? '' : ' zgh') + '"' : '') + '>' + esc(t || vtE(e)) + '</span>';
    }).join(' ');
    cl.insertAdjacentElement('afterend', d);
    var a = d.querySelector('.zga'), r = d.getBoundingClientRect(), q = a.getBoundingClientRect();
    if (d.scrollWidth <= d.clientWidth + 1) d.classList.add('zgq'); else d.scrollLeft += (q.left + q.width / 2) - (r.left + r.width / 2);
  }
  /* alohida turgan jar harfi (مِنْ الدُّوَلِ): mutaalliq kitoblardagidek majrur yozuvida — harf oynasida ham shu quti chiqadi
     (09.12.2026, foydalanuvchi: «min ni bosgandaham chiqish kerak … qayerga mutaalliqligi ichida yo'q») */
  function harfM(k, Z) {
    var w = WD[k]; if (!w || !w.harf || !/^жар ҳарфи/.test((w.rows[0] || {}).u || '')) return;
    if (Z.b.some(function (q) { return q[0] == 'Мутааллиқ' })) return;
    var row = LW[w.L] || [], g = (G[w.L] || []).filter(function (g) { return g[3] == 's' && g[0] <= w.i && g[1] >= w.i })[0];
    for (var i = w.i + 1; i < row.length; i++) {
      var x = row[i]; if (!x || x.harf) continue; /* مِنْ أَنْ … — harflardan o'tib, birinchi so'zgacha (TKG bo'lagi ichida — oxirigacha) */
      if (i > w.i + 1 && !(g && i <= g[1]) && row.slice(w.i + 1, i).some(function (y) { return y && !y.harf })) break;
      var Z2 = zt(x.k), m = Z2 && Z2.b.filter(function (q) { return q[0] == 'Мутааллиқ' })[0];
      if (!m) { var u = x.nrows.filter(function (u) { return /мутааллиқ/.test(u) && !/маътуф/.test(u) })[0]; if (u) m = ['Мутааллиқ', u, ''] }
      if (m) { Z.b.unshift(m); return m }
    }
    if (g) { var gm = ['Мутааллиқ', g[2], '']; Z.b.unshift(gm); return gm } /* majrurda yozilmagan bo'lsa — TKG bo'lagi yozuvi */
  }
  function qatorlar(k, Z) {
    if (!Z) { Z = zt(k); if (!Z) return; harfM(k, Z) }
    var sb = document.getElementById('sb'), uz = sb && sb.querySelector('.zo-uz'); if (uz) uz.innerHTML = ztH(Z, (sb.querySelector('.zo-mid .big') || {}).textContent, k);
  }
  if (typeof window.op == 'function') {
    var op0 = window.op;
    window.op = function (el) {
      var r = op0.apply(this, arguments);
      try {
        var k = el.getAttribute('data-i'), Z = zt(k), sb = document.getElementById('sb'); if (!Z || !sb) return r;
        var hm = harfM(k, Z);
        qatorlar(k, Z);
        var ma = Z.parts.map(alH).filter(Boolean)[0]; if (ma) sb.setAttribute('data-al', ma.u); else sb.removeAttribute('data-al');   /* holat yorlig'i — nahv.html dagi aniq qatorga (shell.js) */
        var za = sb.querySelector('.zo-ar'); if (hm && hm[2] && za) za.insertAdjacentHTML('beforeend', '<div>' + esc(hm[2].replace(/[.،]?\s*$/, '.')) + '</div>');
        var hk = sb.querySelector('.hk'); if (hk && Z.vz) hk.insertAdjacentHTML('afterbegin', '<span class="t3vz">' + esc(Z.vz) + '</span> ');
        gapQ(el, sb);
      } catch (e) { }
      return r;
    };
  }

  /* ===================== mahzuf so'z: bosish va oyna =====================
     09.12.2026, foydalanuvchi: «kainunni bosib tursa chiqmayapti … u haqida ham malumot bo'lishi kerak» → «To'g'irlab chiq».
     Ma'lumot qo'lda yozilmaydi — TKG / IRB yozuvidan avtomat: turi, vazifasi, hukmi (so'zning o'z harakatidan), hazfi, unga mutaalliq. */
  var AW = '[؀-ۿً-ْٰ]+';
  var GJ = { R: ['раф қилинган', 'مَرْفُوعٌ', 'مَرْفُوعَةٌ'], N: ['насб қилинган', 'مَنْصُوبٌ', 'مَنْصُوبَةٌ'], J: ['жар қилинган', 'مَجْرُورٌ', 'مَجْرُورَةٌ'] };
  var GB = { 'َ': ['фатҳага мабний', 'مَبْنِيٌّ عَلَى الْفَتْحِ'], 'ُ': ['заммага мабний', 'مَبْنِيٌّ عَلَى الضَّمِّ'], 'ِ': ['касрага мабний', 'مَبْنِيٌّ عَلَى الْكَسْرِ'], 'ْ': ['сукунга мабний', 'مَبْنِيٌّ عَلَى السُّكُونِ'] };
  var GM = { 'هذا': 'бу', 'هذه': 'бу', 'ذلك': 'ана у', 'تلك': 'ана у', 'انا': 'мен', 'انت': 'сен', 'هو': 'у', 'هي': 'у', 'نحن': 'биз', 'هم': 'улар' };
  /* kitob iborasi (93-dars): «мазмун тушунарли бўлгани боис … маҳзуф (олиб ташланган)» */
  var HZJ = ['жоиз — мазмун тушунарли бўлгани боис олиб ташланган', 'حُذِفَ جَوَازًا لِدَلَالَةِ الْكَلَامِ عَلَيْهِ'];
  function ghEnd(t) { if (/َانِ$/.test(t)) return 'R';  /* tasniya (كَائِنَانِ) — oxirgi kasra ن niki, raf alomati ا (27.12.2026) */ if (/ُونَ$/.test(t)) return 'R';   /* كَائِنُونَ — жамъ музаккар солим, раф аломати و (18-dars, 23.12.2026) */
    var c = String(t).replace(/ا$/, '').slice(-1); return c == 'ٌ' || c == 'ُ' ? 'R' : c == 'ً' || c == 'َ' ? 'N' : c == 'ٍ' || c == 'ِ' ? 'J' : '' }
  function ghInfo(o) {
    if (o.I) return o.I;
    var t = o.t, bt = bare(t), d = String(o.why || ''), I = o.I = { typ: 'x', own: '', ownL: '', j: '', s: [] }, m;
    if (o.kind == 'm') {
      I.typ = 'mub'; I.lab = 'мубтадо'; I.mn = GM[bt] || '';
      var tur = /^(انا|انت|هو|هي|نحن|هم|انتم|هن)$/.test(bt) ? ['мунфасил замир', 'ضَمِيرٌ مُنْفَصِلٌ'] : /^(هذا|هذه|ذلك|تلك|هؤلاء|اولئك)$/.test(bt) ? ['исм ишора', 'اسْمُ إِشَارَةٍ'] : null;
      if (tur) I.s.push(['Тури', tur[0], tur[1]]);
      I.s.push(['Вазифаси', 'мубтадо', 'مُبْتَدَأٌ']);
      if (tur) { var bn = GB[/[اْ]$/.test(t) ? 'ْ' : t.slice(-1)]; if (bn) I.s.push(['Бино', bn[0], bn[1]]); I.s.push(['Ўрни', 'раф ўринда', 'فِي مَحَلِّ رَفْعٍ']) }
      else { I.j = 'R'; I.s.push(['Ҳукми', GJ.R[0], GJ.R[1]]) }
      I.s.push(['Ҳазфи', HZJ[0], HZJ[1]]);
      return I;
    }
    if (/феъл/.test(d)) {
      I.typ = 'fel'; I.lab = 'феъл';
      if (/ْ$/.test(t) && /^ا/.test(bt)) {
        I.mn = 'боргин';
        I.s.push(['Тури', 'амр феъли', 'فِعْلُ أَمْرٍ'], ['Бино', GB['ْ'][0], GB['ْ'][1]], ['Фоили', 'вожиб ҳолдаги أَنْتَ мустатир замир', 'وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ وُجُوبًا تَقْدِيرُهُ: أَنْتَ']);
      } else {
        var FZ = { 'ا': ['أَنَا', 'вожиб', 'وُجُوبًا', 'бораман'], 'ن': ['نَحْنُ', 'вожиб', 'وُجُوبًا', 'борамиз'] }[bt.charAt(0)];
        I.j = ghEnd(t); I.mn = FZ ? FZ[3] : '';
        I.s.push(['Тури', 'музорий феъл', 'فِعْلٌ مُضَارِعٌ']);
        if (GJ[I.j]) I.s.push(['Ҳукми', GJ[I.j][0], GJ[I.j][1]]);
        if (FZ) I.s.push(['Фоили', FZ[1] + ' ҳолдаги ' + FZ[0] + ' мустатир замир', 'وَالْفَاعِلُ ضَمِيرٌ مُسْتَتِرٌ ' + FZ[2] + ' تَقْدِيرُهُ: ' + FZ[0]]);
      }
      if (!/^(اذهب)$/.test(bt)) I.mn = '';
      I.s.push(['Ҳазфи', HZJ[0], HZJ[1]]);
      return I;
    }
    /* كَائِنٌ، مَوْجُودٌ… — shibhi jumla mutaalliq bo'lgan umumiy borliq (كَوْنٌ عَامٌّ) */
    var kw = /^كائن/.test(bt) ? ['исм фоъил', 'اسْمُ فَاعِلٍ مِنْ «كَانَ» التَّامَّةِ', 'бор бўлган'] : /^موجود/.test(bt) ? ['исм мафъул', 'اسْمُ مَفْعُولٍ', 'мавжуд'] : /^مستقر/.test(bt) ? ['исм фоъил', 'اسْمُ فَاعِلٍ', 'турган'] : null;
    I.j = ghEnd(t);
    if (kw) { I.mn = kw[2]; I.s.push(['Тури', kw[0], kw[1]]) }
    var rl = '', vz = '', vzA = '';
    if ((m = d.match(new RegExp('^(' + AW + ') нинг (?:маҳзуф )?(иккинчи )?(?:маҳзуф )?сифати'))) || /маҳзуф сифат/.test(d)) {
      rl = 's'; I.own = m ? m[1] : ''; I.ownL = 'мавсуф';
      vz = I.own ? I.own + ' нинг ' + (m[2] ? 'иккинчи ' : '') + 'сифати' : 'сифат';
      vzA = 'صِفَةٌ' + (m && m[2] ? ' ثَانِيَةٌ' : '') + (I.own ? ' لِـ«' + I.own + '»' : '');
    } else if ((m = d.match(new RegExp('^(' + AW + ') дан маҳзуф ҳол'))) || /маҳзуф ҳол/.test(d)) {
      rl = 'h'; I.own = m ? m[1] : ''; I.ownL = 'соҳиби ҳол';
      vz = I.own ? I.own + ' дан ҳол' : 'ҳол'; vzA = 'حَالٌ' + (I.own ? ' مِنْ «' + I.own + '»' : '');
    } else if (/хабар/.test(d)) {
      rl = 'x'; var muq = /муқаддам|олдинга ўтган/.test(d);
      if ((m = d.match(new RegExp('^маҳзуф мубтадо (' + AW + ') нинг')))) { I.mubX = m[1]; I.ownL = 'мубтадо'; vz = 'маҳзуф мубтадо ' + m[1] + ' нинг хабари'; vzA = 'خَبَرٌ لِمُبْتَدَإٍ مَحْذُوفٍ' }
      else if (/^маҳзуф мубтадо нинг/.test(d)) { vz = 'маҳзуф мубтадонинг хабари'; vzA = 'خَبَرٌ لِمُبْتَدَإٍ مَحْذُوفٍ' }
      else if ((m = d.match(new RegExp('^(' + AW + ') нинг (?:олдинга ўтган )?(?:маҳзуф )?хабари')))) { I.own = m[1]; vz = m[1] + ' нинг хабари' + (muq ? ' муқаддам' : ''); vzA = 'خَبَرٌ' + (muq ? ' مُقَدَّمٌ' : '') + ' لِـ«' + m[1] + '»' }
      else { vz = 'хабар' + (muq ? ' муқаддам' : ''); vzA = 'خَبَرٌ' + (muq ? ' مُقَدَّمٌ' : '') }
    }
    I.lab = { s: 'сифат', h: 'ҳол', x: 'хабар' }[rl] || 'маҳзуф';
    if (vz) I.s.push(['Вазифаси', vz, vzA]);
    if (GJ[I.j]) I.s.push(['Ҳукми', GJ[I.j][0] + (rl == 's' ? ', мавсуфига эргашиб' : ''), GJ[I.j][rl == 's' || rl == 'h' ? 2 : 1]]);
    I.s.push(['Ҳазфи', kw ? 'вожиб — умумий борлиқни билдиради' : HZJ[0], kw ? 'حُذِفَ وُجُوبًا لِأَنَّهُ كَوْنٌ عَامٌّ' : HZJ[1]]);
    return I;
  }
  function ghGrp(o) {
    if (!o.grp) return [];
    var b = o.grp[1], row = LW[o.L] || [];
    while (row[b] && row[b].harf && row[b + 1]) b++;   /* bo'lak yolg'iz jar harfida tugasa (TKG [i, i]) — majruri bilan (70-dars فِي) */
    return grpWords(o.L, o.grp[0], b);
  }
  /* so'zning to'liq harakatli yozuvi (Ҳаракат o'chiq bo'lsa ham) */
  function vt(w) { try { var g = typeof window.get == 'function' && window.get(w.k); if (g && g.v) return g.v } catch (e) { } return wt(w.e) }
  function vtE(e) { var k = e && e.getAttribute && e.getAttribute('data-i'); return k && WD[k] ? vt(WD[k]) : e ? (e.classList.contains('t3h') ? e.textContent : wt(e)) : '' }
  /* bosganda: o'z ramkasi + sim — mavsufga (sohibi holga, mubtadoga) va unga mutaalliq shibhi jumlaga.
     Kana / mubtado bilan bog'langan mahzuf (o.rel) — avvalgidek (18.11.2026 qarori) */
  function ghRels() {
    GH.forEach(function (o) {
      if (o.rel) return;
      var I = ghInfo(o), tg = [], tl = [], w = null;
      if (I.own) { w = findTxt(o.L, o.i, I.own); if (w && w.e !== o.e) { tg.push(w.e); tl.push(I.ownL) } }
      else if (I.mubX) { var gm = GH.filter(function (x) { return x.L == o.L && x.kind == 'm' && bare(x.t) == bare(I.mubX) })[0]; if (gm) { tg.push(gm.e); tl.push(I.ownL) } }
      var ws = ghGrp(o).map(function (x) { return x.e });
      if (ws.length) { tg.push(ws); tl.push('мутааллиқ') }
      o.rel2 = { src: [o.e], tg: tg, tl: tl, tgf: true, lab: I.lab };
    });
  }
  /* gapning faraziy ko'rinishi: mahzuf o'z joyida qavsda, yonida bog'langan so'zlar (kitob 92: الطَّالِبُ (كَائِنٌ) فِي الْفَصْلِ) */
  function ghFaraz(o, ws) {
    var I = ghInfo(o), row = LW[o.L] || [], a = ws[0].i, b = ws[ws.length - 1].i, lo = a, hi = b, an = [];
    if (I.own) { var ow = findTxt(o.L, o.i, I.own); if (ow) an.push(ow.i) }
    an.forEach(function (i) { if (Math.abs(i - a) <= 5 || Math.abs(i - b) <= 5) { lo = Math.min(lo, i); hi = Math.max(hi, i) } });
    if (!an.length && I.lab == 'хабар') {   /* xabar: eng yaqin mubtado / ism (oldida yoki keyinida, 3 so'zgacha), yonidagi كَانَ / إِنَّ bilan */
      var mb = null;
      var mq = /муқаддам|олдинга ўтган/.test(String(o.why || ''));   /* xabar muqaddam — mubtado keyinida */
      for (var d = 1; d <= 3 && !mb; d++) (mq ? [b + d, a - d] : [a - d, b + d]).forEach(function (i) { var w = row[i]; if (!mb && w && w.mc == 'cm' && !w.tob) mb = w });
      if (mb) { lo = Math.min(lo, mb.i); hi = Math.max(hi, mb.i); if (row[lo - 1] && row[lo - 1].mc == 'cz') lo--; else if (row[lo] && row[lo].mc != 'cz' && row[hi + 1] && row[hi + 1].mc == 'cz') hi++ }
      else if (row[a - 1] && row[a - 1].mc == 'cz') lo = a - 1;
    }
    var out = [], nw = 0;
    /* shu joyda mahzuf mubtado ham bo'lsa (وَ(الْأَمْرُ) هَكَذَا) — u ham qavsda, oldin */
    var gm = GH.filter(function (x) { return x !== o && x.L == o.L && x.i == o.i && x.kind == 'm' })[0], hz = (gm ? '(' + gm.t + ') ' : '') + '(' + o.t + ')';
    for (var i = lo; i <= hi; i++) {
      var w = row[i]; if (!w) continue;
      var t = vt(w).replace(/[:،.؟!]+$/, ''); nw++;
      if (i == o.i) {
        var p0 = w.rows.length > 1 && w.rows[0].k == 'h' && /^[وف]/.test(bare(w.rows[0].t)) ? w.rows[0].t : '';   /* «وَ» li so'zda mahzuf «وَ» dan keyin */
        if (p0 && t.indexOf(p0) == 0) { out.push(p0 + hz + ' ' + t.slice(p0.length)); continue }
        out.push(hz);
      }
      out.push(t);
    }
    return nw ? out.join(' ') : '';
  }
  function ghZ(o) {
    var I = ghInfo(o), B = [], N = [];
    var ws = ghGrp(o);
    if (ws.length && o.kind != 'm') {
      /* 09.12.2026, foydalanuvchi: «bizni kitobda tarkib qilganda qanday aytilishini olsang bo'ladi … faqat arabcha tarkib turibdi» —
         qutida majrur / zarf yozuvidagi o'zbekcha kitob iborasi («жар ва мажрур шибҳи жумла бўлиб, … га мутааллиқ»), ostida arabchasi */
      var ar = '', uz = '';
      ws.forEach(function (w) {
        (w.E.a || []).forEach(function (p) { if (!ar) arPieces(p[1]).forEach(function (q) { if (!ar && q.c == 'm') ar = q.s }) });
        if (!uz) uz = w.nrows.concat(w.rows.map(function (r) { return r.u })).filter(function (u) { return /мутааллиқ/.test(u) && !/маътуф/.test(u) }).map(function (u) { return u.replace(/^.*?ўзи (шибҳи жумла бўлиб)/, '$1') })[0] || '';   /* zarf qatoridan — «ўзи шибҳи жумла бўлиб …» qismi */
      });
      if (!uz && o.grp) uz = String(o.grp[2]).replace(/^шибҳи жумла — ?/, 'шибҳи жумла бўлиб, ');
      var gt = ws.map(function (w) { return vt(w).replace(/[:،.؟!]+$/, '') }).join(' ');
      uz = uz.replace(/^[؀-ۿً-ْٰ\s]+—\s*/, '');
      B.push(['Унга мутааллиқ', gt + (uz ? ' — ' + uz : ''), ar]);
      /* kitob (54, 92-darslar): shibhi jumla yolg'iz to'liq ma'no bermaydi — mahzufga mutaalliq; «жумланинг фаразан кўриниши» */
      if (I.typ == 'x') N.push('шибҳи жумла (яъни жумлага ўхшаш) ёлғиз ўзидан тўлиқ маъно бермайди, шунинг учун аслида маҳзуф ' + o.t + ' га мутааллиқ (яъни тааллуқли) бўлади');
      var fz = ghFaraz(o, ws); if (fz) N.push('Гапнинг фаразан кўриниши: ' + fz);
    }
    if (o.kind == 'm') {
      var xe = o.rel && o.rel.tg && o.rel.tg[0], xg = o.grp && GH.filter(function (x) { return x.grp === o.grp && x.kind == 'k' })[0];
      var xt = xg ? xg.t : xe ? vtE(xe) : (LW[o.L][o.i] ? vt(LW[o.L][o.i]) : '');
      if (xt) B.push(['Хабари', xt.replace(/[:،.؟!]+$/, ''), '']);
      if (o.u) N.push(o.u);
    }
    return { vz: cap(I.lab), parts: [{ a: o.t, c: '', s: I.s }], b: B, n: N, j: I.j };
  }
  function ghOp(g) {
    var o = GH[+g.getAttribute('data-h')], sb = document.getElementById('sb'), sh = document.getElementById('sh'); if (!o || !sb || !sh) return;
    var I = ghInfo(o), Z = ghZ(o), j = Z.j, JN = window.JN || {};
    window.OPK = g; sb.removeAttribute('data-al');
    [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') });
    /* arabcha e'rob jumlasi: vazifa + hukm, bino + o'rni — bo'shliq bilan; qolganlari vergul bilan */
    var arT = '', pv = '';
    I.s.forEach(function (q) { if (!q[2]) return; arT += arT ? ((q[0] == 'Ҳукми' && pv == 'Вазифаси') || (q[0] == 'Ўрни' && pv == 'Бино') ? ' ' : '، ') + q[2] : q[2]; pv = q[0] });
    var ar = '<div><b>' + esc(o.t) + ':</b> ' + esc(arT) + '.</div>' + Z.b.filter(function (q) { return q[2] }).map(function (q) { return '<div>' + esc(q[2].replace(/[.،]?\s*$/, '.')) + '</div>' }).join('');
    var w0 = LW[o.L] && LW[o.L][o.i], gt = w0 && typeof window.gtype == 'function' ? window.gtype(w0.k) : '';
    sb.innerHTML = '<button type="button" class="zo-cl" onclick="zoCl()" aria-label="Ёпиш">✕</button><div class="zo-hd"><button type="button" class="zo-nv" onclick="zoNav(-1)" aria-label="Олдинги сўз">‹</button><div class="zo-mid"><div class="big"><b class="c' + j + ' t3hz">' + esc(o.t) + '</b></div>' + (I.mn ? '<div class="mnl">' + esc(I.mn) + '</div>' : '') + '</div><button type="button" class="zo-nv" onclick="zoNav(1)" aria-label="Кейинги сўз">›</button></div>' +
      '<div class="hk"><span class="t3vz">' + esc(Z.vz) + '</span> <span class="c' + (j || 'M') + '">● ' + (j ? JN[j] || GJ[j][0] : 'мабний') + '</span> <span class="t3hzt">маҳзуф</span></div>' +
      '<div class="tk"><div class="zo-tkh"><i>📘 Таркиб</i><span class="zo-til"><button type="button" data-l="uz" onclick="zoTil(this.dataset.l)">Ўзбекча</button><button type="button" data-l="ar" onclick="zoTil(this.dataset.l)">Арабча</button></span></div><div class="zo-uz">' + ztH(Z) + '</div><div class="zo-ar irb">' + ar + '</div>' + (gt ? '<div class="jt">' + esc(gt) + '</div>' : '') + '</div>';
    sh.classList.add('on'); g.classList.add('on'); gapQ(g, sb);
    if (typeof window.zoVis == 'function') window.zoVis(g);
  }
  /* ‹ › va surish: mahzuf so'z ham navbatda (faqat Таркибda ko'rinadi) */
  if (typeof window.zoNav == 'function') {
    var zn0 = window.zoNav;
    window.zoNav = function (d) {
      var L = tartib() ? [].slice.call(tx.querySelectorAll('.ws span[data-i],.ws span.t3h')) : [], i = L.indexOf(window.OPK);
      if (i < 0) return zn0(d);
      var e = L[i + d]; if (!e) return;
      if (e.classList.contains('t3h')) ghOp(e); else window.op(e);
    };
  }
  /* bosib turish (450 ms, sahifadagi so'zlar kabi) va kontekst menyusi */
  (function () {
    var tm = null, cur = null, lg = false, x0 = 0, y0 = 0;
    function gh(ev) { return tartib() && ev.target.closest && ev.target.closest('.ws span.t3h') }
    tx.addEventListener('pointerdown', function (ev) { var g = gh(ev); if (!g) return; cur = g; lg = false; x0 = ev.clientX; y0 = ev.clientY; clearTimeout(tm); tm = setTimeout(function () { lg = true; ghOp(g) }, 450) });
    tx.addEventListener('pointermove', function (ev) { if (cur && (Math.abs(ev.clientX - x0) > 12 || Math.abs(ev.clientY - y0) > 12)) { clearTimeout(tm); cur = null } });
    ['pointerup', 'pointercancel'].forEach(function (n) { tx.addEventListener(n, function () { clearTimeout(tm); cur = null }) });
    tx.addEventListener('contextmenu', function (ev) { var g = gh(ev); if (!g) return; ev.preventDefault(); if (!lg) { clearTimeout(tm); lg = true; cur = null; ghOp(g) } lg = false });
  })();

  /* ===================== «Ҳозирги жой» va audio ===================== */
  var au = document.querySelector('audio'), NB = document.createElement('button');
  NB.className = 't3now'; NB.type = 'button'; document.body.appendChild(NB);
  NB.addEventListener('click', function () { var e = tx.querySelector('.ws span.pl'); if (!e) return; window.uScr = 0; e.scrollIntoView({ block: 'center', behavior: 'smooth' }); NB.classList.remove('on') });
  function nowChk() {
    var p1 = document.getElementById('p1'), e = tx.querySelector('.ws span.pl');
    if (!au || au.paused || !e || (p1 && p1.classList.contains('hide'))) { NB.classList.remove('on'); return }
    var r = e.getBoundingClientRect();
    var top = 100, bot = innerHeight - 230;
    if (r.bottom < top) { NB.textContent = '↑ Ҳозирги жой'; NB.classList.add('on') }
    else if (r.top > bot) { NB.textContent = '↓ Ҳозирги жой'; NB.classList.add('on') }
    else NB.classList.remove('on');
  }
  if (au) {
    au.addEventListener('play', function () { tx.classList.add('apl') });
    au.addEventListener('pause', function () { tx.classList.remove('apl'); NB.classList.remove('on') });
    au.addEventListener('ended', function () { tx.classList.remove('apl'); NB.classList.remove('on') });
    if (!au.paused) tx.classList.add('apl');
    setInterval(nowChk, 600);
    addEventListener('scroll', function () { setTimeout(nowChk, 50) }, { passive: true });
  }
  /* ===================== bo'sh joy — bekor qilish; ▶ — shu gapni o'qish (18.11.2026, sinov) ===================== */
  /* shell.js da abzasning bo'sh joyi bosilsa gap o'qilardi — bu darsda u o'rniga belgilangan narsa bekor bo'ladi */
  tx.addEventListener('click', function (ev) {
    if (ev.target.closest('.ws span,.ts,[data-i],button,a,input,select,textarea,label,.sheet,.zo,.nqb,.t3c')) return;
    if (!ev.target.closest('.ln')) return;
    ev.stopPropagation();
    clr(); lgOff();
    [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on'), function (x) { x.classList.remove('on') });
  }, true);
  function lnStart(L) { var st = null; (window.TM || []).forEach(function (w) { if (w[0] === L && (st === null || w[2] < st)) st = w[2] }); return st }
  /* gap oxiri: keyingi gap boshigacha; «ЎЗ» yoqilgan bo'lsa o'zbekcha tarjimasi ham o'qiladi */
  function lnEnd(L, st) {
    var e = st, nx = null, uz = !!document.querySelector('.pbar .uzb.on');
    (window.TM || []).forEach(function (w) {
      if (w[0] === L) e = Math.max(e, w[3]);
      else if (w[2] > st && w[2] < 1e5 && (nx === null || w[2] < nx)) nx = w[2];
    });
    if (uz) return nx !== null ? nx - 0.1 : 1e9;
    return nx !== null ? Math.min(nx - 0.05, e + 0.4) : e + 0.4;
  }
  function curL() { var e = tx.querySelector('.ws span.pl'), ln = e && e.closest('.ln'); return ln ? [].indexOf.call(lines(), ln) : -1 }
  function plBtns() {
    [].forEach.call(tx.querySelectorAll('.t3pl,.t3gn'), function (b) { b.remove() });
    [].forEach.call(lines(), function (ln, L) {
      if (getComputedStyle(ln).display == 'none') return;
      /* gap raqami (09.12.2026): o'ng yuqori burchakda — gap boshida; raqam = gap tartibi (#gN, data-i); 0 (1-kitobdagi «حِوَارٌ» sarlavhasi) — raqamsiz */
      if (L) { var n = document.createElement('span'); n.className = 't3gn'; n.textContent = L; ln.appendChild(n) }
      if (lnStart(L) === null) return;
      var b = document.createElement('button'); b.type = 'button'; b.className = 't3pl'; b.setAttribute('data-l', L); b.setAttribute('aria-label', 'Шу гапни тинглаш');
      b.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
      ln.appendChild(b);
    });
    plState();
  }
  function plState() {
    var L = au && !au.paused ? curL() : -1;
    [].forEach.call(tx.querySelectorAll('.t3pl'), function (b) {
      var on = +b.getAttribute('data-l') === L; if (b.classList.contains('on') === on) return;
      b.classList.toggle('on', on);
      b.innerHTML = on ? '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>' : '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    });
  }
  tx.addEventListener('click', function (ev) {
    var b = ev.target.closest('.t3pl'); if (!b || !au) return;
    ev.stopPropagation();
    var L = +b.getAttribute('data-l');
    if (!au.paused && curL() === L) { au.pause(); return }
    var st = lnStart(L); if (st === null) return;
    if (typeof window.setLoop === 'function') window.setLoop(-1);
    if ('stopAt' in window) window.stopAt = null;
    window.uScr = 0;
    /* 19.11.2026 (foydalanuvchi): karta ▶ — faqat shu kartani o'qib to'xtaydi; davomi — pastdagi ▶ */
    var en = lnEnd(L, st);
    var go = function () { window.progSeek = true; au.currentTime = Math.max(0, st - 0.05); if ('stopAt' in window) window.stopAt = en };
    if (au.readyState >= 1) go(); else au.addEventListener('loadedmetadata', function f() { au.removeEventListener('loadedmetadata', f); go() });
    if (au.paused) { var p = au.play(); if (p && p.catch) p.catch(function () { }) }
  }, true);
  if (au) ['play', 'pause', 'ended', 'timeupdate'].forEach(function (n) { au.addEventListener(n, plState) });

  /* ===================== hodisalar ===================== */
  tx.addEventListener('click', function (ev) {
    var sh = document.getElementById('sh'); if (sh && sh.classList.contains('on')) return;
    var lb = ev.target.closest('.t3c'); if (lb) { if (lb.t3) lb.t3.scrollIntoView({ block: 'center', behavior: 'smooth' }); return }
    /* 09.12.2026 (foydalanuvchi: «Unda tuzat»): Таркиб o'chiq paytda so'z, har doim tarjima bo'lagi (.ts) —
       bosishdan oldin yashil bo'lgan bo'lsa, yana bosilsa belgi o'chadi (hl() pointerup da qayta qo'ygani ham) */
    var w = ev.target.closest('.ts') || (tartib() ? null : ev.target.closest('.ws span[data-i]'));
    if (w) {
      if (w === PD && PDon && Date.now() - ONt > 300) { PDon = false; yop(); return }
      if (!PDon || w !== PD) ONt = Date.now();
      if (!tartib()) return;
    }
    if (!tartib()) return;
    var g = ev.target.closest('.ws span.t3h');
    var e = g ? null : ev.target.closest('.ws span[data-i]');
    /* 09.12.2026 (foydalanuvchi): belgilangan so'z yana bosilsa — belgi o'chadi (ramka, sim, yashil fon);
       bog'langan so'z yoki boshqa so'z bosilsa — o'shanga o'tadi; tez ikki bosish (300 ms) — yopilmaydi */
    var t = g || e;
    if (t && t === ACT) { if (Date.now() - ACTt > 300) yop(); return }
    if (g) { var o = GH[+g.getAttribute('data-h')]; show(o && (o.rel || o.rel2) ? o.rel || o.rel2 : { src: [g], tg: [], lab: o ? (o.kind == 'm' ? 'маҳзуф мубтадо' : 'маҳзуф') : 'маҳзуф' }); ACT = g; ACTt = Date.now(); return }
    if (e) { lgOff(); show(RELS[e.getAttribute('data-i')]); ACT = e; ACTt = Date.now(); return }
    clr();
  });
  /* bosish boshlanganda so'z / tarjima bo'lagi belgilanganmidi — hl() pointerup da belgini qo'yib ulguradi */
  var PD = null, PDon = false, ONt = 0;
  tx.addEventListener('pointerdown', function (ev) { PD = ev.target.closest('.ts,.ws span[data-i]'); PDon = !!PD && PD.classList.contains('on') }, true);
  function yop() {
    clr(); lgOff();
    [].forEach.call(document.querySelectorAll('.ws span.on,.ts.on,.sx-r.on'), function (x) { x.classList.remove('on') });
  }
  document.addEventListener('click', function (ev) {
    if (ev.target.closest('#lg .lg-z')) { clr(); lgOff(); sheet(); return }
    if (!ev.target.closest('#lg .lg-t') && !ev.target.closest('.t3sh')) lgOff();
    if (!ev.target.closest('#tx,#bl,#tg,#tt')) clr();   /* rejim tugmalari (Таркиб, Ҳаракат, Таржима) tanlovni o'chirmaydi — 18.12.2026 */
  });

  /* ===================== yig'ish ===================== */
  function deco3() {
    clr();
    analyse(); paint(); ghosts(); jx(); frames(); relations(); ghRels(); boxes(); legend(); plBtns(); qator(1); rowFix();
  }
  /* 18.12.2026 (foydalanuvchi: «tarjimada bitta so'zni bosgandan keyin tarkibga o'tganda ham o'sha so'z bosilib turishi kerak … O'chib qolyapti» → «Qil»):
     qayta joylashda (shrift, o'lcham, rejim) tanlangan so'z ramka va simi bilan qayta chiziladi — avval o'chib ketardi */
  function relayout() { var a = ACT, c = CUR, t = ACTt; clr(); qator(); rowFix(); if (a && a.isConnected && tartib()) { show(c); ACT = a; ACTt = t } }
  /* «Таржима»da (Таркиб o'chiq) bosilgan so'z — Таркибга o'tganda (yoki Ҳаракат almashganda) Таркибda bosilgandek: ramka, sim, bog'langan so'z;
     tarjima bo'lagi bosilgan bo'lsa — uning birinchi so'zi. Yana bosilsa — o'chadi (ACTt = 0). */
  function tanlov() {
    if (!tartib() || ACT) return;
    var e = tx.querySelector('.ws span[data-i].on'); if (!e) return;
    lgOff(); ACT = e; ACTt = 0; CUR = RELS[e.getAttribute('data-i')];
  }
  function wrap(n, f) { var o = window[n]; if (typeof o != 'function') return; window[n] = function () { var r = o.apply(this, arguments); f(); return r } }
  wrap('build', deco3);
  wrap('bol', function () { clr(); qator(); lgOff(); tanlov(); requestAnimationFrame(function () { if (ACT) relayout(); else rowFix() }) });
  wrap('tog', function () { tanlov(); if (ACT) requestAnimationFrame(relayout) });
  wrap('fz', function () { requestAnimationFrame(relayout) });
  wrap('tab', function () { clr(); lgOff() });
  deco3();
  var lw = 0;
  if (window.ResizeObserver) new ResizeObserver(function () { if (tx.clientWidth != lw) { lw = tx.clientWidth; requestAnimationFrame(relayout) } }).observe(tx);
  /* yozuv kattaligi (Aa, ikki barmoq bilan) yoki shrift o'zgarsa — qatorlar qayta hisoblanadi */
  if (window.ResizeObserver) { var prb = document.createElement('span'), pw0 = 0; prb.id = 't3prb'; prb.textContent = 'الْجَامِعَاتِ'; prb.setAttribute('aria-hidden', 'true'); tx.parentNode.appendChild(prb);
    new ResizeObserver(function () { var w = prb.offsetWidth; if (w && w != pw0) { pw0 = w; requestAnimationFrame(relayout) } }).observe(prb) }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { QB++; requestAnimationFrame(relayout) });
  window.T3 = { ghOp: ghOp, again: function () { if (CUR) show(CUR, true) }, WD: function () { return WD }, RELS: function () { return RELS }, GH: function () { return GH }, FR: function () { return FR }, zt: zt, show: show, relayout: relayout, qator: qator };
})();
