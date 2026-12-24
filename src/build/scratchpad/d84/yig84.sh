#!/bin/bash
# 84-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d84 lq site hdr listen; do cp -r src/build/scratchpad/$d/. $S/$d/; done; cp tarkib3.js $S/site/; cp align/out/c84.*.json $S/ 2>/dev/null || true
rm -f 84.html
(cd $S/d84 && python3 gen84.py | tail -2)
(cd $S/site && OUT=$S/out2 python3 build.py | tail -c 60)
cp $S/out2/84.html 84.html; rm -f a84-*.mp3; cp $S/out2/a84-*.mp3 .; cp /mnt/user-data/outputs/lesson84/index.html src/build/outputs/lesson84/
bash src/build/scratchpad/d84/voc84.sh
python3 src/build/scratchpad/d84/sinx84.py; python3 src/build/sinxron_tekshir.py 84 --yoz | tail -3
(cd src/build/scratchpad/d84 && python3 savol84.py | tail -1); python3 src/build/savol_tuzat.py 84 | tail -1; node src/build/qt.js | tail -1; python3 src/build/ajrat.py | tail -1
[ "$1" = uzt ] && python3 src/build/scratchpad/listen/uzt96.py 84 --fin   # «ЎЗ» — sahifa qayta yig'ilgach
