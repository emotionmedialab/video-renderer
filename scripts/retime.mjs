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
  [8, "This", 4050],  // first loud bin after 'down.'
  [27, "What", 12500],  // loud 12.5 after pause
  [46, "It", 21250],  // loud 21.25 after pause
  [56, "Blood", 25000],  // loud 25.0
  [61, "people", 27600],  // dip 27.45, loud 27.6
  [65, "One", 29400],  // loud 29.4 after pause
  [75, "cases", 33300],  // dip 33.25
  [76, "a", 33440],  // dip 33.40
  [77, "year.", 33500],  // speech ends 33.75, a/year stacked past the pause
  [78, "Most", 34300],  // loud 34.30 after 0.5s pause
  [103, "the", 42750],  // loud 42.75
  [104, "drug", 42900],  // dip 42.85
  [111, "or", 45000],  // loud 45.0
  [150, "In", 60300],  // loud 60.3
  [176, "It", 70050],  // loud 70.05
  [182, "AmBisome", 72300],  // loud 72.3
  [188, "couldn't", 75000],  // dip 74.95
  [189, "take", 75350],  // dip 75.30
  [190, "an", 75600],  // dip 75.55
  [191, "azole.", 75700],  // take/an stacked
  [192, "At", 76650],  // loud 76.65
  [243, "Since", 97700],  // loud 97.7
  [261, "$800", 104250],  // loud 104.25 after pause
  [270, "Of", 109500],  // loud 109.5
  [279, "and", 113850],  // after the 113.65-113.8 pause, not before it
  [280, "up", 113990],  // and/up/to packed
  [281, "to", 114080],  // packed
  [296, "Here", 120650],  // loud 120.65
  [324, "The", 130200],  // loud 130.2
  [336, "If", 134950],  // loud 134.95
  [365, "First,", 146850],  // loud 146.85
  [376, "Then", 151600],  // loud 151.6 (whisper 320ms late)
  [396, "Catalyst", 159500],  // The/Catalyst stacked
  [407, "at", 163400],  // after dip 163.25-163.35
  [408, "thecatalystbrief.com.", 163550],  // dip 163.5
  [409, "Signal", 165650],  // loud 165.65 after pause
  [410, "over", 165950],  // dip 165.90
  [411, "noise.", 166200],  // dip 166.15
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
