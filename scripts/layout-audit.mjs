// layout-audit.mjs — THIS video: measures the real text boxes in the browser at three settled points per scene.
// Fails text that overlaps other text, leaves the frame, or enters the logo band. node scripts/layout-audit.mjs [part 0|1 of 2]
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
const part = process.argv[2], src = fs.readFileSync("src/kit/vrcues.ts", "utf8").match(/AT = \{([\s\S]*?)\}/)[1];
const at = [...src.matchAll(/(\w+): (\d+)/g)].map((m) => [m[1], +m[2]]);
let q = at.slice(0, -1).flatMap(([n, a], i) => { const b = at[i + 1][1]; return [0.45, 0.7].map((f) => [n, a + (b - a) * f]).concat([[n, b - 200]]); });
if (part) q = q.filter((_, i) => i % 2 === +part);
if (process.env.CONTROL) q = q.slice(0, 2); // proves the check can fail: adds one label that runs off the frame
const inputProps = process.env.CONTROL ? { control: true } : {};
const port = 3201 + 10 * +(part ?? 0), total = q.length;
const serveUrl = await bundle({ entryPoint: path.resolve("scripts/layout-entry.tsx"), enableCaching: false });
const b = await openBrowser("chrome"), composition = await selectComposition({ serveUrl, id: "Probe", inputProps, port, puppeteerInstance: b });
let texts = 0, seen = 0; const bad = [];
await Promise.all([0, 1, 2].map(async (w) => { for (let job; (job = q.shift()); ) {
  const [n, ms] = job; let got;
  await renderStill({ composition, inputProps, serveUrl, frame: Math.round(ms * 0.03), scale: 0.1, puppeteerInstance: b, port: port + w, onBrowserLog: (l) => { if (l.text.startsWith("PROBE")) got = JSON.parse(l.text.slice(5)).out; } });
  if (got) got = got.filter(([, x1, y1, x2, y2]) => x2 > 0 && x1 < 1920 && y2 > 0 && y1 < 1080); // fully off camera is not on screen
  if (!got) { bad.push(`${n} ${Math.round(ms)}: probe returned nothing`); continue; }
  seen++; texts += got.length;
  got.forEach(([s, x1, y1, x2, y2, cut], i) => {
    if (cut) bad.push(`${n} ${Math.round(ms)}: cut by its scene or card "${s}" ${[x1, y1, x2, y2]}`);
    if (x1 < 0 || y1 < 0 || x2 > 1920) bad.push(`${n} ${Math.round(ms)}: off frame "${s}" ${[x1, y1, x2, y2]}`);
    if (y2 > 1000 && x1 < 1040 && x2 > 880) bad.push(`${n} ${Math.round(ms)}: logo band "${s}" ${[x1, y1, x2, y2]}`);
    got.slice(i + 1).forEach(([s2, a1, b1, a2, b2]) => { const dx = Math.min(x2, a2) - Math.max(x1, a1), dy = Math.min(y2, b2) - Math.max(y1, b1), hgt = Math.min(y2 - y1, b2 - b1); if (dx > 4 && dy > hgt * 0.3) bad.push(`${n} ${Math.round(ms)}: "${s}" over "${s2}" by ${dx}x${dy}`); });
  });
} }));
await b.close({ silent: true });
console.log([...new Set(bad)].sort().join("\n")); console.log(`${bad.length ? "FAIL" : "PASS"}: ${seen}/${total} frames, ${texts} text boxes`);
process.exit(bad.length ? 1 : 0);
