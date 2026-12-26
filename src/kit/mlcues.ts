// every cue of the reel in one place: spoken onsets from timeline.words (kit/core cueMs). A cue that is not found throws.
import { cueMs } from "./core";
const q = (phrase: string, after: number): number => {
  const v = cueMs(phrase, after);
  if (v == null) throw new Error(`cue not found: ${phrase}`);
  return v;
};
export const C = {
  s1: { high: q("high cholesterol", 0), chol: q("cholesterol and", 0), not: q("not know", 0) },
  s2: { about: q("About 86", 2500), n86: q("86 million", 2500), adults: q("adults have", 4000), have: q("have it", 5000) },
  s3: { merck: q("Merck just", 6000), two: q("two pills", 6150), against: q("against one", 6150), one: q("one. One", 6150) },
  s4: { lip: q("Lipfendra, a", 9400), a: q("a daily", 9400), daily: q("daily pill", 9400), approved: q("approved in", 9400), july: q("July. It", 9400) },
  s5: { blocks: q("blocks a", 14200), protein: q("protein called", 14200), pcsk9: q("PCSK9. The", 14200) },
  s6: { other: q("other is", 17480), statin: q("statin, rosuvastatin", 17480), rosu: q("rosuvastatin. The", 17480) },
  s7: { phase: q("Phase 3", 20650), trial: q("trial took", 20650), n996: q("996 adults", 20650), werent: q("weren't on", 20650), chol: q("cholesterol medicine", 20650) },
  s8: { week: q("week 8", 26720), pair: q("pair lowered", 26720), lowered: q("lowered LDL", 26720), ldl: q("LDL, the", 26720), bad: q("bad cholesterol", 26720), more: q("more than", 31080), either: q("either pill", 31080), alone: q("alone. That", 31080) },
  s9: { all: q("all four", 34100), four: q("four statin", 34100), statin: q("statin doses", 34100), doses: q("doses. What's", 34100) },
  s10: { missing: q("missing is", 36250), how: q("how much", 36250), more: q("more. Merck", 36250), merck: q("Merck hasn't", 36250), number: q("number yet", 36250) },
  s11: { measured: q("measured cholesterol", 40350), chol: q("cholesterol, not", 40350), not: q("not heart", 40350), heart: q("heart attacks", 40350), separate: q("separate trial", 40350), trial: q("trial is", 40350), still: q("still working", 40350) },
  s13: { next: q("Next, Merck", 45820), merck: q("Merck is", 45820), both: q("both drugs", 45820), drugs: q("drugs in", 45820), single: q("single daily", 45820), daily: q("daily pill", 45820), pill: q("pill. So", 45820) },
  s14: { two: q("two pills", 50120), beat: q("beat one", 50120), one: q("one. Now", 50120), hear: q("hear by", 50120), how: q("how much", 50120), much: q("much. Five", 50120) },
};
