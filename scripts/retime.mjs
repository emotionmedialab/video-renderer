// ⚠️ PER-VIDEO — EDIT THE PINS TABLE. Ships EMPTY. Even empty it is a CHECK: it exits 1
// and lists every pair of words whisper stacked on one onset, which you then pin.
// retime.mjs — pin word onsets that whisper AND snap-onsets got wrong, read off the
// VO's WAVEFORM (not the transcript). Run AFTER snap-onsets, BEFORE align:
//
//   transcribe -> fix-mishears -> snap-onsets src/silences.json -> retime -> align
//
// Why it exists (Novartis x BoomRay, 2026-09-26): anchor-audit reported 106/106 words
// "on a whisper token start" — TRUE, and useless, because the TOKENS were wrong. Three
// failure shapes snap-onsets cannot see or makes worse:
//   1. A token that starts just BEFORE a silence ("That's" at 2.00, silence 2.08-2.75):
//      snap only moves starts INSIDE a silence, so it is never touched.
//   2. A sentence-final word snapped BACK to the silence START ("read?" 35.64 -> 34.78,
//      "Brief." -> 50.75). The silence start is where the word ENDS, so the snap parks
//      its onset late — or, for "The read?", on the wrong side of the pause entirely.
//   3. Drift inside continuous speech ("Novartis" at 36.08 when it starts at 36.95);
//      no silence is involved, so nothing flags it.
// 27 pins on a 54.7s VO. The ones that mattered: a section opener 0.9s early, the
// emphasis phrase ~0.5s early, and two stacked words collapsed onto one onset.
//
// HOW TO READ ONSETS — the 50ms RMS profile. Speech resumes where the level jumps
// from ~-75 to ~-25 dB; a word boundary inside speech is a dip (~-35 to -55 dB):
//
//   ffmpeg -hide_banner -nostats -ss 33.8 -to 37.4 -i public/vo/vo.mp3 \
//     -af "asetnsamples=2205,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level" \
//     -f null - 2>&1 | grep -o "RMS_level=.*"
//
// (2205 samples = 50ms at 44.1kHz; each printed line is the next 50ms window from -ss.)
//
// The silences JSON snap-onsets needs ([startSec,endSec] pairs), from the same VO:
//   ffmpeg -i public/vo/vo.mp3 -af silencedetect=noise=-35dB:d=0.15 -f null - 2>&1
//   -> pair each silence_start with the next silence_end.
//
// Each pin: [token index in src/vo-words.json, the text it must carry (guard), new
// start ms]. The guard makes a stale index fail loudly instead of retiming the wrong
// word. Idempotent: re-running with the same table writes the same result.
// Then run anchor-audit.mjs — and scrub, because an audit of token starts cannot tell
// you the token was right.

import { readFileSync, writeFileSync } from "fs";
const F = "src/vo-words.json";
const v = JSON.parse(readFileSync(F, "utf8"));

const PINS = [
  // [index, "text", startMs],  // why: the silence / dip you read it from
[13, "year.", 6619],  // sentence-final parked at silence start (was 6805)
  [16, "up", 8350],  // waveform: were-up burst ends 8.45
  [17, "almost", 8620],  // after 8.45-8.6 dip
  [19, "So", 10400],  // head after silence 9.74-10.39 (was 10520)
  [30, "Because", 15650],  // head after silence 15.06-15.65 (was 15880)
  [37, "Its", 18700],  // head after silence 18.19-18.72 (was 18860)
  [40, "Belén", 20000],  // head after silence 19.80-19.97 (was 20170)
  [64, "Last", 28950],  // head after silence 28.41-28.97 (was 29260)
  [66, "close", 29950],  // head after silence 29.68-29.91 (was 30440)
  [92, "a", 39700],  // head after silence 39.50-39.67 (was 39960)
  [94, "based", 40600],  // head after silence 40.36-40.61 (was 40940)
  [98, "That", 42650],  // head after silence 42.16-42.67 (was 42880)
  [106, "premium", 45500],  // head after silence 45.25-45.51 (was 46010)
  [126, "At", 54200],  // head after silence 53.59-54.24 (was 54380)
  [136, "or", 58450],  // head after silence 58.24-58.44 (was 58180)
  [137, "brensocatib.", 58650],  // rms: or brensocatib 58.4-59.25
  [138, "It", 59650],  // head after silence 59.14-59.68 (was 59820)
  [171, "for", 73600],  // rms: for it. 73.55-73.9 before the pause
  [172, "it.", 73750],  // rms
  [173, "Brinsupri", 74350],  // first loud bin after 73.9-74.3 pause
  [187, "DPP-1", 78200],  // head after silence 78.01-78.17 (was 78320)
  [192, "inflammation", 80662],  // spread collapse (was 80254)
  [199, "the", 83386],  // spread collapse (was 83294)
  [200, "main", 83478],  // spread collapse (was 83294)
  [203, "on", 84400],  // head after silence 84.14-84.39 (was 84590)
  [243, "year.", 102827],  // sentence-final parked at silence start (was 102970)
  [260, "It", 110850],  // head after silence 110.40-110.85 (was 111030)
  [268, "Then", 116350],  // head after silence 115.83-116.37 (was 116640)
  [286, "but", 123800],  // head after silence 123.57-123.81 (was 123920)
  [291, "Sanofi", 125450],  // head after silence 125.23-125.45 (was 125590)
  [299, "We", 129100],  // head after silence 128.39-129.09 (was 129200)
  [309, "Insmed.", 132329],  // sentence-final parked at silence start (was 132409)
  [334, "InSmed", 142250],  // head after silence 142.00-142.28 (was 142400)
  [358, "So,", 152850],  // head after silence 152.29-152.82 (was 152960)
  [375, "bought", 158300],  // head after silence 158.05-158.33 (was 158020)
  [376, "already", 158650],  // rms: bought 158.25-158.55, already from 158.65
  [377, "selling,", 159100],  // rms
  [388, "Insmed's", 163950],  // head after silence 163.76-163.99 (was 163710)
  [394, "and", 166450],  // head after silence 166.18-166.47 (was 166680)
  [404, "off.", 169576],  // sentence-final parked at silence start (was 169614)
  [419, "needs", 177150],  // head after silence 176.95-177.16 (was 177340)
  [429, "year.", 180881],  // sentence-final parked at silence start (was 180982)
];

for (const [i, text, ms] of PINS) {
  if (v[i].text !== text) { console.error(`GUARD FAIL [${i}] expected ${text}, got ${v[i].text}`); process.exit(1); }
  console.log(`  [${i}] ${text.padEnd(14)} ${v[i].start} -> ${ms}`);
  v[i].start = ms;
}
// ends: each word ends where the next starts (keeps the last word's own end)
for (let i = 0; i < v.length - 1; i++) v[i].end = Math.max(v[i].start, Math.min(v[i].end, v[i + 1].start));
for (const [i] of PINS) if (i > 0) v[i - 1].end = Math.min(v[i - 1].end, v[i].start);
// STRICTLY increasing: two words on one onset is a collapse, not a timing.
const mono = v.every((w, i) => i === 0 || w.start > v[i - 1].start);
console.log(`${PINS.length} pin(s). strictly increasing starts: ${mono ? "YES" : "NO — FIX"}`);
if (!mono) {
  v.forEach((w, i) => { if (i && w.start <= v[i - 1].start) console.log(`  collapse: [${i - 1}] ${v[i - 1].text} ${v[i - 1].start} | [${i}] ${w.text} ${w.start}`); });
  process.exit(1);
}
// NEAR-collapses: whisper stacks a short word on its neighbour a few ms apart ("A"/"gap" 8ms,
// "If"/"weekly" 7ms, "New"/"England" 2ms on the Onswik horizontal, 2026-09-27). Strictly
// increasing passes them, yet the second word is really 100-300ms later. Listed, not fatal:
// pin the ones that carry a cue (read the dip in rms-strip), leave the rest.
const near = v.map((w, i) => (i && w.start - v[i - 1].start < 80 ? i : -1)).filter((i) => i > 0);
if (near.length) {
  console.log(`  ${near.length} near-collapse(s) <80ms — pin any that carry a cue:`);
  near.forEach((i) => console.log(`    [${i - 1}] ${v[i - 1].text} ${v[i - 1].start} | [${i}] ${v[i].text} ${v[i].start} (+${v[i].start - v[i - 1].start}ms)`));
}
writeFileSync(F, JSON.stringify(v, null, 2));
