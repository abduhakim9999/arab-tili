#!/bin/bash
# 103-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi.  yig103.sh [uzt]
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d103 site hdr listen; do mkdir -p $S/$d; cp -r src/build/scratchpad/$d/. $S/$d/; done; cp tarkib3.js $S/site/
rm -f 103.html
(cd $S/d103 && python3 gen103.py | tail -4)
(cd $S/site && OUT=$S/out2 python3 build.py > /tmp/b103.log 2>&1 || { tail -5 /tmp/b103.log; exit 1; }; tail -c 200 /tmp/b103.log)
cp $S/out2/103.html 103.html; rm -f a103-*.mp3; cp $S/out2/a103-*.mp3 .; mkdir -p src/build/outputs/lesson103; cp /mnt/user-data/outputs/lesson103/index.html src/build/outputs/lesson103/
[ -f src/build/scratchpad/a103/voc103.py ] && bash src/build/scratchpad/a103/voc103.sh
[ -f src/build/scratchpad/d103/sinx103.py ] && python3 src/build/scratchpad/d103/sinx103.py && python3 src/build/sinxron_tekshir.py 103 --yoz | tail -12
[ -f src/build/scratchpad/d103/savol103.py ] && (cd src/build/scratchpad/d103 && python3 savol103.py | tail -1) && python3 src/build/savol_tuzat.py 103 | tail -1
node src/build/qt.js | tail -1; python3 src/build/ajrat.py | tail -3
if [ "$1" = uzt ]; then python3 src/build/scratchpad/listen/uzt96.py 103 --fin; fi
