#!/bin/bash
# 104-darsni manbadan qayta yig'ish (sahifa + lug'at + синхрон); boshqa darslarga tegmaydi.  yig104.sh [uzt]
set -e
R=/home/claude/arab-tili; S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad
cd $R; for d in d104 site hdr listen; do mkdir -p $S/$d; cp -r src/build/scratchpad/$d/. $S/$d/; done; cp tarkib3.js $S/site/
rm -f 104.html
(cd $S/d104 && python3 gen104.py | tail -4)
(cd $S/site && OUT=$S/out2 python3 build.py > /tmp/b104.log 2>&1 || { tail -5 /tmp/b104.log; exit 1; }; tail -c 200 /tmp/b104.log)
cp $S/out2/104.html 104.html; rm -f a104-*.mp3; cp $S/out2/a104-*.mp3 .; mkdir -p src/build/outputs/lesson104; cp /mnt/user-data/outputs/lesson104/index.html src/build/outputs/lesson104/
[ -f src/build/scratchpad/a104/voc104.py ] && bash src/build/scratchpad/a104/voc104.sh
[ -f src/build/scratchpad/d104/sinx104.py ] && python3 src/build/scratchpad/d104/sinx104.py && python3 src/build/sinxron_tekshir.py 104 --yoz | tail -12
[ -f src/build/scratchpad/d104/savol104.py ] && (cd src/build/scratchpad/d104 && python3 savol104.py | tail -1) && python3 src/build/savol_tuzat.py 104 | tail -1
node src/build/qt.js | tail -1; python3 src/build/ajrat.py | tail -3
if [ "$1" = uzt ]; then python3 src/build/scratchpad/listen/uzt96.py 104 --fin; fi
