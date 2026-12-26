// contact sheets of stills at given ms: node scripts/shots.mjs out/x 1000 2000 …  → out/x-1.png, out/x-2.png (12 a sheet, under 2000px). One bundle, 4 stills at a time.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
const [out, ...ms] = process.argv.slice(2);
const t0 = Date.now(), port = +(process.env.PORT ?? 3171);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), enableCaching: false });
const b = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id: process.env.COMP ?? "Volrustomig", port, puppeteerInstance: b });
fs.mkdirSync("out/_s", { recursive: true });
const queue = [...ms];
await Promise.all([0, 1, 2, 3].map(async (n) => { for (let m; (m = queue.shift()); ) await renderStill({ composition, serveUrl, output: `out/_s/${m}.png`, frame: Math.round(+m * 0.03), scale: 0.34, puppeteerInstance: b, port: port + n }); }));
await b.close({ silent: true });
const w = 640, h = 360;
for (let s = 0; s * 12 < ms.length; s++) {
  const part = ms.slice(s * 12, s * 12 + 12), cols = Math.min(3, part.length);
  const tiles = part.map((m, i) => `[${i}:v]scale=${w}:${h},drawtext=fontfile='C\\:/Windows/Fonts/arialbd.ttf':text='${m}':fontsize=22:fontcolor=yellow:box=1:boxcolor=black:x=4:y=4[v${i}]`).join(";");
  const layout = part.map((_, i) => `${(i % cols) * w}_${Math.floor(i / cols) * h}`).join("|");
  const graph = part.length > 1 ? `${tiles};${part.map((_, i) => `[v${i}]`).join("")}xstack=inputs=${part.length}:layout=${layout}:fill=black` : tiles.replace("[v0]", "");
  const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...part.flatMap((m) => ["-i", `out/_s/${m}.png`]), "-filter_complex", graph, "-frames:v", "1", `${out}-${s + 1}.png`], { encoding: "utf8" });
  console.log(r.stderr || `${out}-${s + 1}.png`);
}
console.log(`${((Date.now() - t0) / 1000).toFixed(0)}s`);
