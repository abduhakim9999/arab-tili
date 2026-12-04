#!/bin/sh
# main ga yozadigan ish («joyla», sinov.sh) uchun band-belgi (repo ildizidan). Chatlar parallel ishlaydi — har chat o'z
# ish/<nom> tarmog'ida (05.12.2026 dan «tayyor tizimi», docs/texnik/01-sayt-joylash.md) — bu belgi uni to'xtatmaydi.
#   sh src/build/lock.sh check   — kim ishlayapti? (3 soatdan eski belgi hisobga olinmaydi)
#   sh src/build/lock.sh on "izoh" — ish boshlandi;   sh src/build/lock.sh off — ish tugadi
# Belgi `ish-belgi` tarmog'idagi WORKING.txt (14.11.2026: main ga har push Vercel'ning kunlik chegarasini yeydi).
# 05.12.2026: yozish src/build/ish.py orqali — majburiy push yo'q (ish-belgi dagi ISHLAR.md ro'yxati o'chib ketmasin), rad etilsa qayta.
exec python3 "$(dirname "$0")/ish.py" belgi "$@"
