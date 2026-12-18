#!/bin/bash
# 102-dars: gen -> outputs -> build -> 102.html -> savol_tuzat -> qt.js -> t3tekshir
set -e
S=/tmp/claude-0/-home-claude/d13da55d-9a5a-5fc0-96fe-93eeb8284943/scratchpad; R=/home/claude/arab-tili
cd $S/d102 && python3 gen102.py | tail -1
cp /mnt/user-data/outputs/lesson102/index.html $R/src/build/outputs/lesson102/index.html
cp $R/src/build/scratchpad/site/build.py $R/src/build/scratchpad/site/index.tpl.html $S/site/; mkdir -p $R/src/build/outputs/lesson102
rm -rf $S/out2; cd $S/site && OUT=$S/out2 timeout 900 python3 build.py > /tmp/build102.log 2>&1 || { tail -5 /tmp/build102.log; exit 1; }
cd $R; cp $S/out2/102.html 102.html
python3 src/build/savol_tuzat.py 102 | tail -1
node src/build/qt.js | tail -1
python3 src/build/t3tekshir.py 102 | tail -3
