// every cue of the reel in one place: spoken onsets from timeline.words (kit/core cueMs). A cue that is not found throws.
import { cueMs } from "./core";
const q = (phrase: string, after: number): number => {
  const v = cueMs(phrase, after);
  if (v == null) throw new Error(`cue not found: ${phrase}`);
  return v;
};
export const C = {
  s1: { about: q("about 15", 0), n15: q("15 get", 0), get: q("get treated", 0) },
  s2: { harmony: q("Harmony Biosciences", 5900), agreed: q("agreed to", 5900), pay: q("pay $585", 5900), n585: q("$585 million", 5900), million: q("million for", 5900), maker: q("maker of", 5900) },
  s3: { neurelis: q("Neurelis. Its", 13400), nasal: q("nasal spray", 13400), spray: q("spray, Valtoco", 13400), valtoco: q("Valtoco, is", 13400) },
  s4: { clusters: q("clusters of", 18100), seizures: q("seizures, in", 18100) },
  s5: { people: q("people with", 19800), epilepsy: q("epilepsy aged", 19800), aged: q("aged 2", 19800), two: q("2 and", 19800) },
  s6: { sold: q("sold $311", 22600), n311: q("$311 million", 22600), y2025: q("2025. So", 22600), upfront: q("upfront price", 22600), price: q("price is", 22600), under: q("under 2", 22600), two: q("2 years", 22600), years: q("years of", 22600) },
  s7: { up: q("Up to", 30600), n550: q("$550 million", 30600), million: q("million more", 30600), depends: q("depends on", 30600), hitting: q("hitting targets", 30600), targets: q("targets. Why", 30600) },
  s8: { why: q("Why now", 34500), now: q("now? Harmony", 34500), harmony: q("Harmony sells", 34500), one: q("one drug", 34500), narco: q("narcolepsy. Its", 34500), own: q("own epilepsy", 34500), epilepsy: q("epilepsy drug", 34500), phase: q("Phase 3", 34500), expected: q("expected in", 34500), mid: q("mid-2027. This", 34500) },
  s9: { gets: q("gets Harmony", 43500), harmony: q("Harmony to", 43500), epilepsy: q("epilepsy doctors", 43500), doctors: q("doctors first", 43500), first: q("first. Valtoco", 43500) },
  s10: { boxed: q("boxed warning", 46900), warning: q("warning, including", 46900), including: q("including for", 46900), addiction: q("addiction and", 46900), and: q("and use", 46900), use: q("use with", 46900), opioids: q("opioids. And", 46900) },
  s11: { deal: q("deal hasn't", 52150), hasnt: q("hasn't closed", 52150), closed: q("closed. Harmony", 52150), early: q("early in", 52150), y2027: q("2027. 15", 52150) },
  s12: { n15: q("15 in", 56700), bet: q("bet is", 56700), other: q("other 85", 56700), n85: q("85. More", 56700) },
};
