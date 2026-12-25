#!/bin/bash
# 88-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d88 lq site hdr listen; do cp -r src/build/scratchpad/$d/. $S/$d/; done; cp tarkib3.js $S/site/; cp align/out/c88.*.json $S/ 2>/dev/null || true
rm -f 88.html
(cd $S/d88 && python3 gen88.py | tail -2)
(cd $S/site && OUT=$S/out2 python3 build.py | tail -c 60)
cp $S/out2/88.html 88.html; rm -f a88-*.mp3; cp $S/out2/a88-*.mp3 .; cp /mnt/user-data/outputs/lesson88/index.html src/build/outputs/lesson88/
bash src/build/scratchpad/d88/voc88.sh
python3 src/build/scratchpad/d88/sinx88.py; python3 src/build/sinxron_tekshir.py 88 --yoz | tail -3
(cd src/build/scratchpad/d88 && python3 savol88.py | tail -1); python3 src/build/savol_tuzat.py 88 | tail -1; node src/build/qt.js | tail -1; python3 src/build/ajrat.py | tail -1
# UZT (ЎЗ) — Eshitish tayyor bo'lgach
[ -f $S/listen/uzt88.json ] && (cd $S/listen && python3 uzt96.py 88 --fin | tail -1) && (cd $R && python3 src/build/ajrat.py | tail -1)
