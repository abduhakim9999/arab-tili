#!/bin/bash
# 99-dars: gen -> outputs -> build -> 99.html -> savol_tuzat -> qt.js -> t3tekshir
set -e
S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad; R=/home/claude/arab-tili
cd $S/d99 && python3 gen99.py | tail -1
cp /mnt/user-data/outputs/lesson99/index.html $R/src/build/outputs/lesson99/index.html
cp $R/src/build/scratchpad/site/build.py $R/src/build/scratchpad/site/index.tpl.html $S/site/
rm -rf $S/out2; cd $S/site && OUT=$S/out2 timeout 900 python3 build.py > /tmp/build99.log 2>&1 || { tail -5 /tmp/build99.log; exit 1; }
cd $R; cp $S/out2/99.html 99.html
python3 src/build/savol_tuzat.py 99 | tail -1
node src/build/qt.js | tail -1
python3 src/build/t3tekshir.py 99 | tail -3
cd $R/src/build/scratchpad/listen && R=$R python3 uzt96.py 99 --fin | tail -1
