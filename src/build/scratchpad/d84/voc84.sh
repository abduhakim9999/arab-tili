cd /home/claude/arab-tili; B=src/build
python3 $B/scratchpad/lq/kitob_hamma.py 84 | tail -1
python3 $B/ajrat.py >/dev/null 2>&1
python3 - <<'P'
import json,importlib.util
s=importlib.util.spec_from_file_location('k','src/build/scratchpad/lq/k84.py');m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
L=json.load(open('data/lugat.json'))['s'];p='src/build/lugat-moziy.json';M=json.load(open(p))
for r in L:
    if r['d']==84 and r['kn'] in m.MZK: M[str(r['id'])]=m.MZK[r['kn']]
open(p,'w').write(json.dumps(M,ensure_ascii=False,indent=0)+'\n')
P
python3 $B/scratchpad/lq/kitob_hamma.py 84 --mz | tail -1
for s in lugat_jar lugat_misol lugat_harf lugat_belgi; do echo "== $s"; python3 $B/$s.py 2>&1 | grep -A3 "^84 \|84-dars\|XATO\|xato" | cut -c1-300; done
git checkout -q -- $(git diff --name-only | grep -E '^[0-9]+\.html|outputs/lesson|src/ru/' | grep -v '84' ) 2>/dev/null
python3 $B/ajrat.py 2>&1 | grep -v "^ *$" | tail -5
