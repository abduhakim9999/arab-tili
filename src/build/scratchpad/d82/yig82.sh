#!/bin/bash
# 82-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d82 lq site hdr listen; do cp -r src/build/scratchpad/$d/. $S/$d/; done; cp tarkib3.js $S/site/; cp align/out/c82.*.json $S/ 2>/dev/null || true
rm -f 82.html
(cd $S/d82 && python3 gen82.py | tail -2)
(cd $S/site && OUT=$S/out2 python3 build.py | tail -c 60)
cp $S/out2/82.html 82.html; rm -f a82-*.mp3; cp $S/out2/a82-*.mp3 .; cp /mnt/user-data/outputs/lesson82/index.html src/build/outputs/lesson82/
bash src/build/scratchpad/d82/voc82.sh
python3 src/build/scratchpad/d82/sinx82.py; python3 src/build/sinxron_tekshir.py 82 --yoz | tail -3
(cd src/build/scratchpad/d82 && python3 savol82.py | tail -1); python3 src/build/savol_tuzat.py 82 | tail -1; node src/build/qt.js | tail -1; python3 src/build/ajrat.py | tail -1
python3 src/build/scratchpad/listen/uzt96.py 82 --fin   # «ЎЗ» — sahifa qayta yig'ilgach
