#!/bin/bash
# 104-dars lug'ati to'liq zanjiri (voc103.sh namunasi)
cd /home/claude/arab-tili; B=src/build
python3 $B/scratchpad/a104/voc104.py | tail -1
python3 $B/ajrat.py >/dev/null 2>&1
python3 $B/scratchpad/a104/voc104.py --mz | tail -1
for s in lugat_jar lugat_misol lugat_harf lugat_belgi; do echo "== $s"; python3 $B/$s.py 2>&1 | grep -A3 "^104 \|104-dars\|XATO\|xato\|Error\|DIQQAT" | cut -c1-300; done
git checkout -q -- $(git diff --name-only | grep -E '^[0-9]+\.html|outputs/lesson|src/ru/' | grep -v '104' ) 2>/dev/null
python3 $B/ajrat.py 2>&1 | grep -v "^ *$" | tail -5
