"""Rotate option order so correct answers are evenly spread over A–D (new v1.1 items only).
Deterministic: target position cycles 0,1,2,3 in file order (offset by testlet so blocks vary)."""
import json, re, sys
for path in sys.argv[1:]:
    src = open(path, encoding="utf-8").read()
    pat = re.compile(r'options: (\[.*?\]), answer: (\d)', re.S)
    k = [0]
    def fix(m):
        opts = json.loads(m.group(1)); ans = int(m.group(2))
        target = k[0] % len(opts); k[0] += 1
        correct = opts[ans]
        rest = [o for i, o in enumerate(opts) if i != ans]
        rest.insert(target, correct)
        return f'options: {json.dumps(rest, ensure_ascii=False)}, answer: {target}'
    out = pat.sub(fix, src)
    open(path, "w", encoding="utf-8").write(out)
    print(path, k[0], "items")
