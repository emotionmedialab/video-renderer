// transcribe-split.mjs — transcribe.mjs, but cut at measured pauses and run in parallel. Usage: node scripts/transcribe-split.mjs 99.83 [more cut points in s]
import { transcribe, toCaptions } from "@remotion/install-whisper-cpp";
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const cuts = [0, ...process.argv.slice(2).map(Number), 1e4], dir = path.resolve("out/_w"); fs.mkdirSync(dir, { recursive: true });
// CONC jobs at once (default 1), THREADS each: more than the 6 real cores in total makes whisper crawl
const parts = [], conc = +(process.env.CONC ?? 1), th = process.env.THREADS ?? '4';
const one = async (a, i) => {
  const wav = path.join(dir, `p${i}.wav`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-ss", String(a), "-to", String(cuts[i + 1]), "-i", "public/vo/vo.src.mp3", "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", wav]);
  const o = await transcribe({ inputPath: wav, whisperPath: "C:\\rw\\whisper", whisperCppVersion: "1.5.5", model: "small.en", tokenLevelTimestamps: true, printOutput: false, additionalArgs: ["-t", th] });
  const w = [];
  for (const t of toCaptions({ whisperCppOutput: o }).captions) {
    const s = t.startMs + a * 1000, e = t.endMs + a * 1000;
    if (/^\s/.test(t.text) || !w.length) w.push({ text: t.text.trim(), start: Math.round(s), end: Math.round(e) });
    else { w.at(-1).text += t.text; w.at(-1).end = Math.round(e); }
  }
  parts[i] = w.filter((x) => x.text); console.log(`part ${i} done`);
};
const jobs = cuts.slice(0, -1).map((a, i) => [a, i]);
await Promise.all(Array.from({ length: conc }, async () => { for (let j; (j = jobs.shift()); ) await one(...j); }));
const words = parts.flat();
fs.writeFileSync("src/vo-words.json", JSON.stringify(words, null, 2)); fs.writeFileSync("src/vo-words.raw.json", JSON.stringify(words, null, 2));
console.log(words.length, "words, last ends", words.at(-1).end);
