// every cue of the reel in one place: spoken onsets from timeline.words (kit/core cueMs). A cue that is not found throws.
import { cueMs } from "./core";
const q = (phrase: string, after: number): number => {
  const v = cueMs(phrase, after);
  if (v == null) throw new Error(`cue not found: ${phrase}`);
  return v;
};
export const C = {
  s1: { n150: q("$150 million", 0), upfront: q("upfront for", 0), obesity: q("obesity drug", 0), drug: q("drug from", 0), china: q("China. That's", 0) },
  s2: { abbvie: q("AbbVie, licensing", 4700), licensing: q("licensing a", 4700), drug: q("drug from", 4700), from: q("from Raynovent", 4700), ray: q("Raynovent. In", 4700) },
  s3: { phase: q("Phase 3", 8400), trial: q("trial of", 8400), chinese: q("Chinese adults", 8400), average: q("average weight", 8400), loss: q("loss reached", 8400), reached: q("reached about", 8400), n22: q("22% at", 8400), weeks: q("weeks against", 8400), against: q("against about", 8400), n2: q("2% on", 14600), placebo: q("placebo. It", 8400) },
  s4: { it: q("It wasn't", 17300), only: q("only one", 17300), one: q("one that", 17300), that: q("that week", 17300), week: q("week. Pfizer", 17300) },
  s5: { pfizer: q("Pfizer signed", 19400), hitgen: q("HitGen to", 19400), discover: q("discover new", 19400), fresh: q("new drugs", 19400), drugs: q("drugs, potentially", 19400), potentially: q("potentially worth", 19400), n250: q("$250 million", 19400), per: q("per program", 19400) },
  s6: { italy: q("Italy's Menarini", 27100), menarini: q("Menarini took", 27100), took: q("took rights", 27100), rights: q("rights in", 27100), n47: q("47 countries", 27100), countries: q("countries to", 27100) },
  s7: { reflux: q("reflux drug", 30900), drug: q("drug already", 30900), already: q("already sold", 30900), sold: q("sold in", 30900), south: q("South Korea", 30900), korea: q("Korea. So", 30900) },
  s8: { deal: q("deal bought", 33800), late: q("late-stage data", 33800), data: q("data. One", 33800), bought2: q("bought early", 33800), early: q("early discovery", 33800), discovery: q("discovery. One", 33800), bought3: q("bought a", 38000), drug: q("drug already", 38000), already: q("already on", 38000), on: q("on the", 38000), market: q("market. Same", 38000), same: q("Same region", 38000), region: q("region three", 38000), three: q("three different", 38000), different: q("different needs", 38000) },
  s9: { we: q("We track", 43600), subscribe: q("Subscribe free", 43600), free: q("free. Signal", 43600), noise: q("noise.", 43600) },
};
