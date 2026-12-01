// stills.mjs — contact sheets of mid-move frames: node scripts/stills.mjs out/x.png ms1 ms2 ... (max 12, 640px tiles). One bundle.
import path from "node:path"; import fs from "node:fs"; import { spawnSync } from "node:child_process";
import { bundle } from "@remotion/bundler"; import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
const [out, ...list] = process.argv.slice(2); const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const b = await openBrowser("chrome"); const composition = await selectComposition({ serveUrl, id: "VertexGap", puppeteerInstance: b, port: 3150 });
fs.rmSync("out/_st", { recursive: true, force: true }); fs.mkdirSync("out/_st", { recursive: true });
let i = 0; for (const ms of list) await renderStill({ serveUrl, composition, frame: Math.min(composition.durationInFrames - 1, Math.round(ms * 0.03)), output: `out/_st/${String(i++).padStart(2, "0")}.png`, scale: 1 / 3, puppeteerInstance: b, port: 3150 });
await b.close({ silent: true }); const cols = list.length < 3 ? list.length : 3;
const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", "out/_st/%02d.png", "-vf", `tile=${cols}x${Math.ceil(list.length / cols)}:padding=6`, "-frames:v", "1", out]); console.log(r.status === 0 ? "ok " + out : r.stderr.toString());
