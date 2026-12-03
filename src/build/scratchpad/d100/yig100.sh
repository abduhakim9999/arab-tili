#!/bin/bash
# 100-dars: gen -> outputs -> build -> 100.html -> savol_tuzat -> qt.js -> t3tekshir
set -e
S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad; R=/home/claude/arab-tili
cd $S/d100 && python3 gen100.py | tail -1
cp /mnt/user-data/outputs/lesson100/index.html $R/src/build/outputs/lesson100/index.html
cp $R/src/build/scratchpad/site/build.py $R/src/build/scratchpad/site/index.tpl.html $S/site/; mkdir -p $R/src/build/outputs/lesson100
rm -rf $S/out2; cd $S/site && OUT=$S/out2 timeout 900 python3 build.py > /tmp/build100.log 2>&1 || { tail -5 /tmp/build100.log; exit 1; }
cd $R; cp $S/out2/100.html 100.html
python3 src/build/savol_tuzat.py 100 | tail -1
node src/build/qt.js | tail -1
python3 src/build/t3tekshir.py 100 | tail -3
