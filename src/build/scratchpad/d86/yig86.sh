#!/bin/bash
# 86-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d86 lq site hdr listen; do cp -r src/build/scratchpad/$d/. $S/$d/; done; cp tarkib3.js $S/site/; cp align/out/c86.*.json $S/ 2>/dev/null || true
rm -f 86.html
(cd $S/d86 && python3 gen86.py | tail -2)
(cd $S/site && OUT=$S/out2 python3 build.py | tail -c 60)
cp $S/out2/86.html 86.html; rm -f a86-*.mp3; cp $S/out2/a86-*.mp3 .; cp /mnt/user-data/outputs/lesson86/index.html src/build/outputs/lesson86/
bash src/build/scratchpad/d86/voc86.sh
python3 src/build/scratchpad/d86/sinx86.py; python3 src/build/sinxron_tekshir.py 86 --yoz | tail -3
(cd src/build/scratchpad/d86 && python3 savol86.py | tail -1); python3 src/build/savol_tuzat.py 86 | tail -1; node src/build/qt.js | tail -1; python3 src/build/ajrat.py | tail -1
