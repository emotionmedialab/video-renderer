// writes src/cue-checks.json from every c("...") in vx1–vx6 (exact match, resolved from the block's window) so cue-audit can re-check them
import fs from "node:fs";
const W = JSON.parse(fs.readFileSync("src/timeline.json")).words, n = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const seen = new Set(), rows = []; let bad = 0;
for (const f of [1, 2, 3, 4, 5, 6].map((i) => `src/kit/vx${i}.tsx`)) for (const m of fs.readFileSync(f, "utf8").matchAll(/c\("([^"]+)", from/g)) {
  const p = m[1].split(/\s+/).map(n), hits = W.map((_, i) => i).filter((i) => p.every((t, q) => n(W[i + q]?.raw ?? "") === t));
  if (!hits.length) { bad++; console.log("MISS", f, m[1]); continue; }
  for (const i of hits) { const k = m[1] + i; if (!seen.has(k)) { seen.add(k); rows.push({ label: f.slice(8, 11), phrase: m[1], after: W[i].startMs, expect: W[i].startMs }); } }
}
fs.writeFileSync("src/cue-checks.json", JSON.stringify(rows)); console.log(rows.length, "cue rows,", bad, "missing");
