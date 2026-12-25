#!/bin/bash
# 103-dars lug'ati to'liq zanjiri (voc87.sh namunasi)
cd /home/claude/arab-tili; B=src/build
python3 $B/scratchpad/a103/voc103.py | tail -1
python3 $B/ajrat.py >/dev/null 2>&1
python3 $B/scratchpad/a103/voc103.py --mz | tail -1
python3 - <<P
import json
p="src/build/lugat-moziy.json"; M=json.load(open(p)); M["5200"]=["(...ни ...га) айлантирди"]; open(p,"w").write(json.dumps(M,ensure_ascii=False,indent=0)+"\n")
P
for s in lugat_jar lugat_misol lugat_harf lugat_belgi; do echo "== $s"; python3 $B/$s.py 2>&1 | grep -A3 "^103 \|103-dars\|XATO\|xato\|Error" | cut -c1-300; done
git checkout -q -- $(git diff --name-only | grep -E '^[0-9]+\.html|outputs/lesson|src/ru/' | grep -v '103' ) 2>/dev/null
python3 $B/ajrat.py 2>&1 | grep -v "^ *$" | tail -5
