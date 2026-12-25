#!/bin/bash
# 89-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d89 lq site hdr listen; do cp -r src/build/scratchpad/$d/. $S/$d/; done; cp tarkib3.js $S/site/; cp align/out/cd89.*.json $S/ 2>/dev/null || true
rm -f 89.html
(cd $S/d89 && python3 gen89.py | tail -2)
(cd $S/site && OUT=$S/out2 python3 build.py | tail -c 60)
cp $S/out2/89.html 89.html; rm -f a89-*.mp3; cp $S/out2/a89-*.mp3 .; cp /mnt/user-data/outputs/lesson89/index.html src/build/outputs/lesson89/
bash src/build/scratchpad/d89/voc89.sh
python3 src/build/scratchpad/d89/sinx89.py; python3 src/build/sinxron_tekshir.py 89 --yoz | tail -3
[ -f src/build/scratchpad/d89/savol89.py ] && { (cd src/build/scratchpad/d89 && python3 savol89.py | tail -1); python3 src/build/savol_tuzat.py 89 | tail -1; }; node src/build/qt.js | tail -1; python3 src/build/ajrat.py | grep -v eslatma | tail -1
(cd src/build/scratchpad/listen && python3 uzt96.py 89 --fin)   # «ЎЗ» — sahifa qayta yig'ilgach
