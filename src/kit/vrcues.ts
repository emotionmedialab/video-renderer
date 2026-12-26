// Every spoken cue of the volrustomig long-form: [phrase, expected ms, search from ms]. Read through `t()`; scripts/plans.mjs builds the audits from it.
import { cue } from "./core";
export const CUES = {
  s1: { five: ["$5 billion", 510, 0], small: ["small print", 3910, 0], not: ["not adjusted", 5462, 0], risk: ["risk. For", 6920, 0] },
  s2: { one: ["one cancer", 7980, 7090], phrase: ["phrase turned", 9510, 7090], matter: ["matter more", 10340, 7090], number: ["number. The", 11530, 7090] },
  s3: { drug: ["drug is", 12510, 11710], vol: ["volrustomig. In", 13140, 11710] },
  s4: { july: ["July, AstraZeneca's", 14780, 14070], still: ["still had", 16880, 14070], tier: ["tier, above", 18340, 14070], five: ["$5 billion", 19270, 14070] },
  s5: { dec: ["December 22nd,", 21960, 21320], closed: ["closed the", 24080, 21320], whole: ["whole program.", 24900, 21320] },
  s6: { one: ["one antibody", 27040, 25400], two: ["two jobs.", 28800, 25400], pd1: ["PD-1 and", 30890, 25400], ctla: ["CTLA-4, two", 31970, 25400], brakes: ["brakes on", 33480, 25400], cells: ["T cells.", 35000, 25400] },
  s7: { drugs: ["drugs against", 37390, 35730], both: ["both. But", 38270, 35730] },
  s8: { higher: ["higher doses,", 39230, 38520], blocking: ["blocking CTLA-4", 40360, 38520], hard: ["hard on", 42230, 38520], pat: ["patients. The", 42630, 38520] },
  s9: { hope: ["hope was", 43850, 43190], push: ["push harder", 44450, 43190], side: ["side effects", 45730, 43190], live: ["live with.", 47110, 43190] },
  s10: { four: ["Four late-stage", 47886, 47320], trials: ["trials followed.", 49240, 47320], lung: ["Lung cancer", 50594, 47320], fell: ["fell first.", 51250, 47320] },
  s11: { aug: ["August, an", 52830, 52140], comm: ["committee looked", 54020, 52140], tumors: ["tumors lacked", 55710, 52140], lacked: ["lacked a", 56050, 52140], pdl1: ["PD-L1. It", 57200, 52140] },
  s12: { vol: ["volrustomig plus", 59900, 58440], unl: ["unlikely to", 62140, 58440], key: ["Keytruda plus", 63270, 58440], hold: ["holding off", 65810, 58440], ext: ["extending life.", 67800, 58440] },
  s13: { head: ["head and", 69780, 68190], no: ["no rival", 72480, 68190], beat: ["beat. After", 73610, 68190] },
  s14: { chemo: ["chemoradiation, patients", 74720, 73640], got: ["got either", 76500, 73640], vol: ["volrustomig or", 77130, 73640], obs: ["observation. AstraZeneca", 78050, 73640] },
  s15: { planned: ["planned futility", 80230, 78690], check: ["check in", 81250, 78690], helped: ["helped decide", 82340, 78690], fate: ["fate. It", 84130, 78690], hasnt: ["hasn't said", 84900, 78690], found: ["found. The", 86416, 78690] },
  s16: { cerv: ["cervical cancer", 87250, 86440], meso: ["mesothelioma trials", 88490, 86440], ending: ["ending too.", 89970, 86440] },
  s17: { back: ["back to", 91080, 90310], y22: ["2022, and", 91560, 90310], promise: ["promise and", 94050, 90310], problem: ["problem. In", 95090, 90310], small: ["small lung", 96210, 90310], onc: ["OncLive, tumors", 98510, 90310] },
  s18: { resp: ["responded in", 99500, 98980], five: ["5 of", 100480, 98980], vol: ["volrustomig, against", 103340, 98980], three: ["3 of", 104870, 98980], every: ["Everyone also", 107093, 98980], chemo: ["chemotherapy. But", 108320, 98980] },
  s19: { high: ["high dose,", 110410, 109040], n14: ["14 of", 111280, 109040], n20: ["20 patients", 112020, 109040], stopped: ["stopped treatment.", 113450, 109040] },
  s20: { trial: ["trial used", 116360, 114380], half: ["half that", 117150, 114380], n895: ["895 people.", 119060, 114380] },
  s21: { five: ["5 against", 121760, 119980], three: ["3 is", 122610, 119980], good: ["good reason", 123110, 119980], run: ["run a", 124130, 119980], never: ["never a", 125610, 119980], expect: ["expect a", 127120, 119980] },
  s22: { fore: ["forecast didn't", 128640, 127640], figure: ["figure that", 131030, 127640], earn: ["earn if", 134540, 127640], right: ["right. It", 135510, 127640], leaves: ["leaves out", 136230, 127640], dont: ["don't. This", 137670, 127640] },
  s23: { dated: ["dated from", 138770, 137930], may: ["May 2024.", 139590, 137930], sep: ["September it", 141290, 137930], cut: ["cut to", 142350, 137930], three: ["3 and", 143140, 137930] },
  s24: { three: ["Three months", 145080, 144640], gone: ["gone. So", 146900, 144640] },
  s25: { see: ["see a", 148360, 147270], peak: ["peak sales", 148660, 147270], ask: ["ask for", 149520, 147270], partner: ["partner: the", 150520, 147270], odds: ["odds of", 151540, 147270] },
  s26: { slide: ["slide didn't", 153440, 152730], any: ["any. None", 154230, 152730] },
  s27: { idea: ["idea is", 156500, 154570], cado: ["cadonilimab hits", 157950, 154570], hits: ["hits the", 158870, 154570], two: ["two targets,", 159790, 154570], three: ["three approved", 161360, 154570], china: ["China. AstraZeneca", 162620, 154570] },
  s28: { another: ["another two-in-one", 164620, 162960], ril: ["rilvegostomig, which", 166600, 162960], swaps: ["swaps CTLA-4", 168180, 162960], target: ["target called", 169920, 162960], tigit: ["TIGIT. In", 170870, 162960] },
  s29: { oct: ["October it", 172050, 171340], tier: ["tier above", 173250, 171340], five: ["$5 billion,", 173930, 171340], same: ["same small", 175551, 171340] },
  s30: { bile: ["bile duct", 178130, 176930], exp: ["expected in", 179200, 176930], second: ["second half", 180200, 176930], y27: ["2027. And", 181200, 176930] },
  s31: { results: ["results themselves?", 183800, 182320], share: ["share them,", 186600, 182320], gives: ["gives no", 187580, 182320], no: ["no date.", 187870, 182320] },
} as const;
type C = readonly [string, number, number];
export const t = (c: C) => cue(c[0], c[1], c[2]);
/** scene starts: each wipe sits in the measured pause before its first line */
export const AT = { s1: 0, s2: 7090, s3: 11710, s4: 14070, s5: 21320, s6: 25400, s7: 35730, s8: 38520, s9: 43190, s10: 47320, s11: 52140, s12: 58440, s13: 68190, s14: 73640, s15: 78690, s16: 86440, s17: 90310, s18: 98980,
  s19: 109040, s20: 114380, s21: 119980, s22: 127640, s23: 137930, s24: 144640, s25: 147270, s26: 152730, s27: 154570, s28: 162960, s29: 171340, s30: 176930, s31: 182320, cta: 188680 } as const;
