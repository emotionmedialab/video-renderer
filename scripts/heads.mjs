// heads.mjs: every phrase head after a pause, against the first loud 50ms bin (> -34 dB) after that pause. Read-only.
import { readFileSync } from "fs";
const r = readFileSync("out/rms.txt", "utf8").trim().split(/\s+/).map((x) => (x === "-inf" ? -99 : +x)), w = JSON.parse(readFileSync("src/vo-words.json", "utf8")), sil = JSON.parse(readFileSync("src/silences.json", "utf8"));
for (const [a, b] of sil) {
  let i = Math.floor(b * 20) - 1; while (i < r.length && r[i] <= -34) i++;
  const loud = i * 50, near = w.map((x, k) => [Math.abs(x.start - loud), k]).sort((p, q) => p[0] - q[0])[0][1];
  const h = w.findIndex((x) => x.start >= a * 1000 - 20 ), k = h;
  if (k >= 0) console.log(`${(a * 1000) | 0}-${(b * 1000) | 0} loud ${loud} | [${k}] ${w[k].text} ${w[k].start} (${w[k].start - loud >= 0 ? "+" : ""}${w[k].start - loud}) prev ${w[k - 1]?.text}@${w[k - 1]?.start} next ${w[k + 1]?.text}@${w[k + 1]?.start}`);
}
