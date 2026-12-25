#!/bin/bash
# 87-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d87 lq site hdr listen; do cp -r src/build/scratchpad/$d/. $S/$d/ 2>/dev/null || { mkdir -p $S/$d; cp -r src/build/scratchpad/$d/. $S/$d/; }; done; cp tarkib3.js $S/site/
rm -f 87.html
(cd $S/d87 && python3 gen87.py | tail -4)
(cd $S/site && OUT=$S/out2 python3 build.py | tail -c 300)
cp $S/out2/87.html 87.html; rm -f a87-*.mp3; cp $S/out2/a87-*.mp3 .; mkdir -p src/build/outputs/lesson87; cp /mnt/user-data/outputs/lesson87/index.html src/build/outputs/lesson87/
bash src/build/scratchpad/d87/voc87.sh
[ -f src/build/scratchpad/d87/sinx87.py ] && python3 src/build/scratchpad/d87/sinx87.py && python3 src/build/sinxron_tekshir.py 87 --yoz | tail -12
[ -f src/build/scratchpad/d87/savol87.py ] && (cd src/build/scratchpad/d87 && python3 savol87.py | tail -1) && python3 src/build/savol_tuzat.py 87 | tail -1
node src/build/qt.js | tail -1; python3 src/build/ajrat.py | tail -3
if [ "$1" = uzt ]; then python3 src/build/scratchpad/listen/uzt96.py 87 --fin; fi   # «ЎЗ» — sahifa qayta yig'ilgach
