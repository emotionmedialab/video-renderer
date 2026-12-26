// Every spoken cue of the Gilead Zenddmya LONG: [phrase, expected ms, search from ms]. Blocks and camera keys read them
// through `t()`; scripts/plans.mjs builds src/cue-checks.json and the motion plans from this table. Two-word phrases (prefix traps).
import { cue } from "./core";
export const CUES = {
  s1: { n76: ["76 percent, or", 40, 0], n61: ["61 percent? Both", 1820, 0], both: ["Both numbers", 3470, 0], same: ["same trial.", 6650, 0], update: ["Gilead's latest", 8400, 0], label: ["on the FDA", 11070, 0] },
  s3: { therapy: ["therapy is", 12750, 12100], zen: ["Zenddmya, approved", 14130, 12100], week: ["this week", 15570, 12100], myeloma: ["multiple myeloma.", 16300, 12100], fight: ["fight with", 19340, 12100], drug: ["drug it", 20180, 12100] },
  s4: { dec: ["December 21st,", 21950, 21300], granted: ["granted Zenddmya", 23450, 21300], accel: ["accelerated approval.", 24710, 21300] },
  s5: { car: ["CAR T", 27110, 26300], collect: ["collect a", 28880, 26300], cells: ["immune cells,", 30050, 26300], engineer: ["engineer them", 31260, 26300], hunt: ["hunt the", 31960, 26300], ret: ["return them", 33330, 26300], single: ["single infusion.", 34150, 26300] },
  s6: { adults: ["for adults", 35800, 35150], back: ["came back", 37190, 35150], stopped: ["stopped responding", 38050, 35150], three: ["three earlier", 39910, 35150], types: ["three specific", 42360, 41000], drug: ["drug types.", 43140, 41000], specific: ["specific drug", 42660, 41000] },
  s7: { got: ["got full", 45120, 44150], control: ["control of", 45830, 44150], buying: ["buying its", 47010, 44150], arc: ["Arcellx, in", 48230, 44150], b78: ["$7.8 billion.", 49970, 44150] },
  s8: { now: ["Now, the", 52600, 52150], scores: ["two scores.", 53250, 52150], label: ["On the label,", 54480, 52150], n95: ["95 percent", 55570, 52150], n113: ["113 patients", 56430, 52150], responded: ["responded. 61", 58090, 52150], n61: ["61 percent", 59430, 58500], complete: ["complete response,", 60720, 58500], tests: ["standard tests", 62330, 58500], signs: ["signs of", 64430, 58500] },
  s9: { label: ["label estimates", 66150, 65600], half: ["half of", 67360, 65600], two: ["two years", 69000, 65600] },
  s10: { earlier: ["Earlier this", 70740, 70150], longer: ["longer follow-up,", 72960, 70150], n117: ["117 patients.", 74180, 70150], indep: ["independent committee", 76510, 70150], complete: ["complete responses", 78120, 70150], n76: ["76 percent.", 79580, 70150] },
  s11: { label: ["label uses", 81540, 80980], fda: ["FDA's own", 82300, 80980], check: ["check of", 82900, 80980], calls: ["committee's calls.", 83720, 80980] },
  s12: { sources: ["sources don't", 85570, 84950], gap: ["the gap,", 86640, 84950], when: ["when you", 87510, 84950], ask: ["ask which", 89300, 84950] },
  s13: { rival: ["rival is", 91410, 90750], carv: ["Carvykti, from", 91830, 90750], jnj: ["Johnson and", 93660, 92900], legend: ["and Legend.", 94140, 90750], approved: ["approved for", 95690, 90750], some: ["some patients", 96490, 90750], one: ["one earlier", 97910, 90750] },
  s13b: { sold: ["sold nearly", 99670, 99150], b2: ["$2 billion", 100320, 99150], world: ["worldwide in", 101410, 99150], nine: ["nine months", 102630, 99150] },
  s14: { best: ["best argument", 105310, 104100], safety: ["safety. Carvykti's", 106560, 104100], carv: ["Carvykti's boxed", 107380, 104100], strongest: ["strongest, includes", 109670, 104100], park: ["parkinsonism and", 111080, 104100], gut: ["gut inflammation.", 112680, 104100], neither: ["Neither is", 114090, 104100], zen: ["Zenddmya's boxed", 114780, 104100] },
  s15: { says: ["Gilead says", 116790, 116330], seen: ["seen no", 117720, 116330], park: ["parkinsonism in", 118150, 116330], n400: ["400 patients,", 119760, 116330], cases: ["no cases", 121280, 116330], gut: ["gut condition", 122240, 116330] },
  s16: { safer: ["safer doesn't", 124170, 123450], gentle: ["mean gentle.", 125130, 123450], zen: ["Zenddmya has", 126340, 123450], own: ["own, covering", 128150, 123450], five: ["five risks.", 129300, 123450], immune: ["immune overreaction,", 131760, 123450], nerve: ["nerve and", 133390, 123450], low: ["low blood", 136040, 123450], second: ["second blood", 137370, 123450], most: ["Most patients", 139280, 123450], best: ["best-known CAR", 141153, 123450] },
  s17: { cyto: ["cytokine release", 143100, 142650], syn: ["syndrome. Severe", 143920, 142650], severe: ["Severe cases", 145100, 142650], one: ["1 percent,", 146960, 145000], patient: ["one patient", 148300, 142650] },
  s18: { cheaper: ["cheaper option", 150370, 149450], list: ["list price", 152410, 149450], n618: ["$618,000, about", 153240, 149450], n46: ["$46,000 above", 155710, 149450], above: ["above Carvykti.", 157090, 149450] },
  s19: { take: ["our take.", 159030, 158200], isnt: ["This isn't", 159940, 158200], ko: ["knockout. No", 160750, 158200] },
  s19b: { h2h: ["head-to-head trial", 161980, 161450], weighing: ["weighing a", 164940, 161450], cleaner: ["cleaner warning", 165590, 161450], longer: ["longer record.", 167940, 161450] },
  s20: { analysts: ["Analysts at", 169260, 168850], leerink: ["Leerink expect", 170850, 168850], split: ["split this", 171990, 168850], evenly: ["about evenly.", 173190, 168850] },
  s21: { watch: ["watch one", 174220, 173550], imm: ["iMMagine-3. It", 175790, 173550], tests: ["tests Zenddmya", 177360, 173550], one: ["one to", 179360, 178800], earlier: ["earlier treatments,", 180240, 173550], standard: ["standard drug", 181680, 173550] },
  s22: { fda: ["FDA is", 183800, 183180], counting: ["counting on", 184330, 183180], confirm: ["confirm that", 185320, 183180] },
  s23: { works: ["it works,", 187930, 187320], take: ["take the", 189120, 187320], earlier: ["much earlier", 190960, 187320], doesnt: ["it doesn't,", 193190, 187320], approval: ["approval could", 194480, 187320] },
} as const;
type C = readonly [string, number, number];
export const t = (c: C) => cue(c[0], c[1], c[2]);
/** scene starts (each wipe sits in the measured pause before its first line) */
export const AT = { s1: 0, s3: 12100, s4: 21300, s5: 26300, s6: 35150, s7: 44150, s8: 52150, s9: 65600, s10: 70150, s11: 80980, s12: 84950, s13: 90750, s13b: 99150, s14: 104100, s15: 116330, s16: 123450, s17: 142650,
  s18: 149450, s19: 158200, s19b: 161450, s20: 168850, s21: 173550, s22: 183180, s23: 187320, cta: 196100 } as const;
