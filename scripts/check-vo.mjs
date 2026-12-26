// check-vo.mjs — does the voiceover say the script? Run after parse-script + transcribe, before fix-mishears.
// Compares src/beats.json (the script) with src/vo-words.json (Whisper). Single-word differences are listed for
// review (Whisper mishears drug names and writes numbers its own way). A run of 4+ missing or extra words, or a
// missing ending, exits 1: the take skipped or invented something.
import { readFileSync } from "fs";
const j = (f) => JSON.parse(readFileSync(f, "utf8"));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
const A = j("src/beats.json").flatMap((b) => b.text.split(/[\s—–-]+/)).map(norm).filter(Boolean);
const B = j("src/vo-words.json").flatMap((w) => w.text.split(/[\s—–-]+/)).map(norm).filter(Boolean);
if (!A.length || !B.length) { console.error("✗ script or transcript is empty"); process.exit(1); }

const L = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
for (let i = A.length - 1; i >= 0; i--)
  for (let k = B.length - 1; k >= 0; k--)
    L[i][k] = A[i] === B[k] ? L[i + 1][k + 1] + 1 : Math.max(L[i + 1][k], L[i][k + 1]);

const spans = [];
let i = 0, k = 0, cur = { miss: [], extra: [] };
const close = () => { if (cur.miss.length || cur.extra.length) spans.push(cur); cur = { miss: [], extra: [] }; };
while (i < A.length || k < B.length) {
  if (i < A.length && k < B.length && A[i] === B[k]) { close(); i++; k++; }
  else if (k >= B.length || (i < A.length && L[i + 1][k] >= L[i][k + 1])) cur.miss.push(A[i++]);
  else cur.extra.push(B[k++]);
}
const tail = cur.miss.length - cur.extra.length;
close();

let bad = 0;
for (const s of spans) {
  const gap = Math.abs(s.miss.length - s.extra.length);
  // Whisper writes a spoken number as one token ("$124"), so a figure may legitimately shrink a span.
  const hasNumber = [...s.miss, ...s.extra].some((w) => /\d/.test(w));
  const fail = gap >= (hasNumber ? 8 : 4);
  if (fail) bad++;
  console.log(`${fail ? "✗ FAIL  " : "  review"} script "${s.miss.join(" ")}" | heard "${s.extra.join(" ")}"`);
}
if (tail >= 2) { bad++; console.log(`✗ FAIL   the ending is missing (${tail} words)`); }
console.log(`${A.length} script words, ${L[0][0]} matched, ${spans.length} difference(s), ${bad} failure(s)`);
process.exit(bad ? 1 : 0);
