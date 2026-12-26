// plans.mjs — from the CUES table: one motion plan per chunk (out/plans/cN.json) + src/cue-checks.json (every cue, audited from its block's start, + the CTA)
import fs from "fs";
const src = fs.readFileSync("src/kit/vrcues.ts", "utf8");
const CUES = eval("(" + src.match(/CUES = (\{[\s\S]*?\}) as const/)[1] + ")");
const AT = eval("(" + src.match(/AT = (\{[\s\S]*?\}) as const/)[1] + ")");
const S = (n, title, peakMs, world, hero, supports, move, note, cam, mv) => {
  const k = CUES["s" + n], r = (id) => ({ cue: k[id][0], after: k[id][2] });
  return { n, title, peakFrame: Math.round(peakMs * 0.03), world, hero, supports, move, note, camera: [r(cam)],
    movers: mv.map(([what, at, off, durMs]) => typeof at === "number" ? { what, ms: at, offsetMs: off, durMs } : { what, ...r(at), offsetMs: off, durMs }) };
};
const P = {
 1: [
  S(1, "The lens finds the small print", 6500, "ink", "AstraZeneca's real July slide", ["magnifier", "ringed words"], "NEW: lens-runs-to-the-footnote", "the glass starts on >$5bn, travels down the page with the camera, runs back along the footnote and stops on 'non-risk adjusted'", "small",
    [["number ringed", "five", -160, 420], ["glass travels down", "small", -900, 1000], ["glass runs back", "small", 560, 900], ["phrase ringed", "not", -40, 460]]),
  S(2, "The number stands on small print", 9900, "red", "the >$5bn block", ["paper strip: not adjusted for risk"], "fall-and-squash", "the block lands on a strip of paper laid over a gap; it sags, then snaps on 'matter more'", "phrase",
    [["block lands", "one", -340, 340], ["paper sags", "phrase", 0, 700], ["paper snaps, block drops", "matter", -60, 380]]),
  S(3, "The drug", 13600, "ink", "volrustomig vial on a lit plinth", ["AstraZeneca plate"], "spotlight-finds-empty", "the vial lands in the light; push in on the name", "vol", [["vial lands", "drug", -340, 340]]),
  S(4, "The slide in the room", 20800, "paper", "the real July slide on a meeting-room screen", ["two rings"], "push-in-on-claim", "from the back of the room into the slide; rings on volrustomig, then on its tier", "still",
    [["volrustomig ringed", "still", -60, 460], ["tier ringed", "five", -160, 460]]),
  S(5, "Four floors go dark", 23700, "ink", "a hospital cut open: four trials", ["December 22, 2026"], "NEW: floors-go-dark", "the lung floor is already dark (August); the other three go out one by one", "closed", [["floors go dark", "closed", -460, 570]]),
  S(6, "One tool, two brakes", 35000, "paper", "a T cell held by two brakes", ["the two-jaw tool", "volrustomig"], "NEW: tool-lifts-two-brakes", "a two-jaw tool slides in, lifts PD-1 on its word, CTLA-4 on its word; the cell turns", "brakes",
    [["tool slides in", "one", -200, 760], ["vial lands", "two", -300, 340], ["PD-1 lifts", "pd1", -80, 420], ["CTLA-4 lifts", "ctla", 60, 420], ["cell turns", "brakes", 0, 1500]])],
 2: [
  S(7, "Already on the shelf", 38200, "red", "a pharmacy fridge", ["PD-1 drug", "CTLA-4 drug"], "fall-and-squash", "one vial lands, back to two", "drugs", [["PD-1 drug lands", 36450, -340, 340], ["CTLA-4 drug lands", "drugs", -400, 340]]),
  S(8, "The dose goes up", 43000, "paper", "a patient in a drip chair", ["three CTLA-4 bags", "side-effects dial"], "NEW: bags-stack-dial-climbs", "bags land on the pole one by one; on 'hard' the side-effects dial climbs", "hard",
    [["bag 2 lands", "higher", -300, 340], ["bag 3 lands", "higher", 80, 340], ["sign lands", "blocking", -340, 340], ["dial climbs", "hard", -760, 700]]),
  S(9, "The hope", 47000, "ink", "a control desk with two sliders", ["the hope"], "NEW: slider-pushes-up", "one slider is pushed to the top, the other barely rises", "side", [["push goes up", "push", -80, 900], ["side effects rise a little", "side", 0, 700]]),
  S(10, "Four trials, one falls", 48900, "paper", "the hospital by day", ["four late-stage trials"], "building-springs-up", "floors light one by one; camera goes to lung, whose light goes out", "lung", [["floors light", "four", -100, 980], ["lung goes dark", "fell", -80, 160]]),
  S(11, "The committee looks", 57800, "ink", "a review-room screen", ["committee from behind", "tumor cell without PD-L1"], "NEW: cell-slides-off-screen", "two cells on the screen; the one with PD-L1 slides off, the bare one takes the screen", "lacked", [["committee sits up", "comm", -420, 620], ["bare cell takes the screen", "lacked", -60, 800]]),
  S(12, "Two bars", 67600, "red", "two high-jump bars", ["volrustomig + chemo", "dashed expected paths"], "NEW: path-under-the-bar", "back from the vial to two bars marked Keytruda + chemo; the expected paths pass under both", "unl", [["path 1", "hold", -1100, 1000], ["path 2", "ext", -1300, 900]])],
 3: [
  S(13, "No rival bar", 73400, "paper", "one high-jump stand", ["volrustomig", "no rival drug to beat"], "crane-lifts-engine", "the bar marked 'a rival drug?' lifts out of the frame", "no", [["bar lifts away", "no", -900, 800]]),
  S(14, "Two rooms", 78500, "red", "two clinic rooms cut open", ["volrustomig drip", "observation"], "label-prints", "the light comes on in the drip room, then in the room where a doctor only watches", "obs", [["room 1 lights", "got", -120, 160], ["room 2 lights", "obs", -420, 160]]),
  S(15, "The sealed check", 85800, "ink", "a sealed envelope: futility check", ["program switch", "result not published"], "NEW: sealed-envelope-throws-switch", "the envelope lands on the programme's files; the switch goes to off; camera goes to the seal, which stays shut", "hasnt",
    [["envelope lands", "check", -420, 340], ["switch goes off", "helped", 160, 420], ["plate rises", "hasnt", -160, 420]]),
  S(16, "The last floors", 90000, "paper", "the hospital, two floors still lit", ["the last two are ending too"], "camera-pull-to-icon", "callback to scene 5 and 10: tight on the two lit floors; each goes dark on its word; back to the whole building", "ending", [["cervical dark", "cerv", 120, 160], ["mesothelioma dark", "meso", 60, 160]])],
 4: [
  S(17, "Back to 2022", 98000, "ink", "real footage: gloved hands hold a chest X-ray to a window", ["one small lung cancer study", "reported by OncLive"], "push-in-on-claim", "slow push into the footage; one line at a time", "small", [["2022 lands", "y22", -240, 260], ["study line lands", "small", -240, 260]]),
  S(18, "Nine scans and ten scans", 108600, "paper", "two lit film viewers", ["5 of 9 / 3 of 10", "chemo bag for everyone"], "timers-turn-red", "tumors shrink on 5 of 9 scans; back to the second viewer, 3 of 10; a chemo bag comes down between them", "three",
    [["5 tumors shrink", "five", -260, 960], ["second viewer lands", "three", -800, 340], ["3 tumors shrink", "three", -260, 740], ["chemo comes down", "every", 0, 700]]),
  S(19, "Fourteen chairs empty", 113700, "red", "twenty drip chairs", ["14 of 20 stopped treatment", "on the 1,500 mg dose"], "NEW: chairs-empty", "fourteen of twenty chairs empty one after another", "n20", [["chairs empty", "n14", -60, 1900]]),
  S(20, "Half the dose, 895 people", 119800, "ink", "volrustomig, half full", ["750 mg", "895 people in a hall"], "tight-to-wide-reveal", "tight as the vial drops to half; back to a lecture hall with exactly 895 people", "n895", [["vial drops to half", "half", -220, 700], ["hall fills", "n895", -1300, 800]])],
 5: [
  S(21, "Two tapes on one ruler", 127300, "paper", "a ruler with two measuring tapes", ["overlap band", "our reading"], "ruler-to-the-ceiling", "each result is pulled out as its 95% range; a red band marks how much they overlap", "never", [["tape 1", "five", -500, 700], ["tape 2", "three", -460, 700], ["overlap band", "never", -200, 600]]),
  S(22, "The folded map", 137400, "ink", "a road map, folded", ["if things go right", "if they don't"], "NEW: map-unfolds-the-other-road", "the good road draws to >$5bn; the lower half unfolds and shows the road that ends at the water", "leaves", [["road, leg 1", "fore", 0, 1000], ["road, leg 2", "figure", 0, 900], ["road reaches the sign", "earn", -700, 900], ["map unfolds", "leaves", -260, 900]]),
  S(23, "The shelf gives way", 143900, "paper", "two shelves, two forecast tiers", ["May 2024", "September 2026"], "slice-falls-out", "a trapdoor opens on 'cut' and the vial drops from >$5bn to $3-5bn", "cut", [["trapdoor opens, vial drops", "cut", -40, 580]]),
  S(24, "The empty plinth", 146600, "ink", "the plinth of scene 3", ["December: gone"], "pillar-sinks", "callback to scene 3: the vial sinks into the plinth and the light goes out", "three", [["vial sinks", "three", 160, 960]]),
  S(25, "The missing stub", 152400, "red", "a boarding pass to peak sales", ["blank stub: odds of getting there"], "NEW: stub-docks-blank", "the pass slides in without its stub; the stub docks on 'partner', and it is blank", "odds", [["pass slides in", 147270, 250, 700], ["stub docks", "partner", -420, 620]]),
  S(26, "Not on this slide", 154400, "paper", "the real July slide, whole", ["no odds anywhere on this slide"], "callback-grows-back", "callback to scene 1: the whole page, nothing ringed; one line lands", "slide", [["line lands", "slide", -240, 260]])],
 6: [
  S(27, "Same two brakes, another drug", 162700, "ink", "the T cell and its brakes", ["cadonilimab", "three approved uses in China"], "NEW: tool-swapped-for-another", "callback to scene 6: volrustomig's tool leaves and the brakes close; cadonilimab's tool drops in and lifts both; camera goes to the shelf where three cartons land", "three",
    [["volrustomig's tool leaves", "idea", -200, 900], ["cadonilimab lands", "cado", -280, 340], ["tool docks", "hits", -860, 800], ["both brakes lift", "two", -100, 520], ["cartons land", "three", -600, 740]]),
  S(28, "The jaw swaps", 171000, "red", "the two-jaw tool", ["rilvegostomig", "TIGIT jaw"], "split-to-chip", "the CTLA-4 jaw slides off, a TIGIT jaw slides on", "swaps", [["vial lands", "ril", -440, 340], ["CTLA-4 jaw off", "swaps", 60, 800], ["TIGIT jaw on", "target", -640, 720]]),
  S(29, "The same small print", 176600, "paper", "AstraZeneca's real October slide", ["rings on rilvegostomig and its tier", "magnifier"], "callback-grows-back", "callback to scene 1: another slide, the glass finds the same phrase", "same", [["drug ringed", 171340, 460, 460], ["tier ringed", "tier", -200, 460], ["glass comes in", "same", -860, 900], ["phrase ringed", "same", 40, 420]]),
  S(30, "Bile duct, second half of 2027", 181900, "ink", "a liver and its bile duct", ["2027 calendar, July to December lit"], "pages-flip-away", "tight on the duct; back as a 2027 calendar lands; the second half lights month by month", "exp", [["duct lights", "bile", -200, 800], ["calendar lands", "exp", -140, 340], ["months light", "second", -200, 610]]),
  S(31, "No date", 188200, "paper", "the sealed envelope: volrustomig results", ["release-date tag, blank side"], "door-sign-flips-blank", "callback to scene 15: the envelope is still sealed; the release-date tag tied to it turns over, and its other side is blank", "share", [["envelope lands", "results", -340, 340], ["tag turns over", "gives", -560, 480]])],
};
fs.mkdirSync("out/plans", { recursive: true });
const KIT = { 1: "vr1", 2: "vr2", 3: "vr3", 4: "vr4", 5: "vr5", 6: "vr6" };
for (const [c, scenes] of Object.entries(P)) fs.writeFileSync(`out/plans/c${c}.json`, JSON.stringify({ composition: "Volrustomig", chunk: +c, kit: [`src/kit/${KIT[c]}.tsx`, "src/kit/vr0.tsx"], scenes }, null, 1));
const rows = [];
for (const [s, o] of Object.entries(CUES)) for (const [id, [phrase, expect, after]] of Object.entries(o)) rows.push({ label: `${s} ${id}`, phrase, after, expect, blockFrom: AT[s] });
const W = JSON.parse(fs.readFileSync("src/timeline.json", "utf8")).words.filter((w) => w.startMs >= AT.cta);
console.log("CTA words:", W.map((w) => `${w.raw}@${w.startMs}`).join(" "));
const ex = (p) => { const f = p.toLowerCase().replace(/[^a-z ]/g, "").split(" "); const i = W.findIndex((w, i) => f.every((x, k) => (W[i + k]?.raw ?? "").toLowerCase().replace(/[^a-z]/g, "") === x)); return W[i]?.startMs; };
for (const [l, p] of [["headline", "every week,"], ["sub", "Catalyst Brief"], ["button", "free. The"], ["link", "this video."], ["tail", "Signal over"]]) rows.push({ label: "cta " + l, phrase: p, after: AT.cta, expect: ex(p), blockFrom: AT.cta });
fs.writeFileSync("src/cue-checks.json", JSON.stringify(rows, null, 1)); fs.writeFileSync("src/flow-checks.json", "[]");

// PLAN.md tables: rewritten below the marker on every run
const words = JSON.parse(fs.readFileSync("src/timeline.json", "utf8")).words, ids = Object.keys(AT);
const all = Object.values(P).flat(), sec = (m) => (m / 1000).toFixed(1);
const row = all.map((x) => { const a = AT["s" + x.n], b = AT[ids[ids.indexOf("s" + x.n) + 1]], m = x.movers[0], big = x.movers.at(-1); return `| ${x.n} | ${sec(a)}-${sec(b)} | ${words.filter((w) => w.startMs >= a - 60 && w.startMs < b - 60).map((w) => w.raw).join(" ")} | ${x.hero}: ${x.note} | ${big.what}${big.cue ? ` on "${big.cue}"` : ""} |`; });
const tbl = all.map((x) => `| ${x.n} | ${x.world} | ${x.hero} | ${x.supports.join(" · ")} | ${x.move} | "${x.camera[0].cue}" |`);
const plan = fs.readFileSync("PLAN.md", "utf8").split("\n## Beat table")[0].trimEnd();
fs.writeFileSync("PLAN.md", `${plan}\n\n## Beat table\n| # | time (s) | VO | on screen | last hit |\n|---|---|---|---|---|\n${row.join("\n")}\n\n## Scene table\n| # | world | hero | supports | move | camera on |\n|---|---|---|---|---|---|\n${tbl.join("\n")}\n`);
