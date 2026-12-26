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

const PINS = [ // read off a second transcription of each stretch and the 50ms level strip (2026-12-26)
  [366, "So", 147800],
  [367, "when", 147940],
  [368, "you", 148170],
  [369, "see", 148360],
  [370, "a", 148570],
  [371, "peak", 148660],
  [372, "sales", 148840],
  [373, "number,", 149180],
  [388, "None", 155084],
  [389, "of", 155280],
  [390, "this", 155440],
  [391, "proves", 155770],
  [392, "the", 156260],
  [393, "idea", 156500],
  [394, "is", 156830],
  [395, "dead.", 156990],
  [396, "Akeso's", 157500],
  [397, "cadonilimab", 157950],
  [398, "hits", 158870],
  [399, "the", 159190],
  [400, "same", 159430],
  [401, "two", 159790],
  [402, "targets,", 159990],
  [403, "and", 160800],
  [404, "it", 160940],
  [405, "has", 161100],
  [406, "three", 161360],
  [407, "approved", 161770],
  [408, "uses", 162200],
  [409, "in", 162500],
  [410, "China.", 162620],
  [411, "AstraZeneca", 163400],
  [412, "also", 164270],
  [413, "has", 164460],
  [414, "another", 164620],
  [415, "two-in-one", 165100],
  [416, "antibody,", 165660],
  [417, "rilvegostomig,", 166600],
  [425, "TIGIT.", 170870],
  [426, "In", 171800],
  [427, "October,", 172050],
  [456, "And", 182762],
  [457, "the", 182880],
  [458, "volrustomig", 183030],
  [459, "results", 183800],
  [460, "themselves?", 184200],
  [461, "AstraZeneca", 185300],
  [462, "says", 186040],
  [463, "it", 186290],
  [464, "will", 186420],
  [465, "share", 186600],
  [466, "them,", 186900],
  [467, "but", 187393],
  [468, "gives", 187580],
  [469, "no", 187870],
  [470, "date.", 188040],
  [471, "If", 188950],
  [472, "you'd", 189060],
  [488, "by", 193500],
  [489, "email", 193680],
  [473, "like", 189160],
  [474, "someone", 189350],
  [475, "to", 189620],
  [476, "read", 189770],
  [477, "the", 189960],
  [478, "footnotes", 190100],
  [359, "Three", 145080],
  [360, "months", 145270],
  [361, "later.", 145560],
  [362, "The", 146285],
  [363, "drug", 146430],
  [364, "was", 146720],
  [365, "gone.", 146900],
  [383, "That", 153250],
  [384, "slide", 153440],
  [385, "didn't", 153720],
  [386, "give", 154000],
  [387, "any.", 154230],
  [442, "Late-stage", 177300],
  [443, "data", 177800],
  [444, "in", 178010],
  [445, "bile", 178130],
  [446, "duct", 178380],
  [122, "cancer", 50900],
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
