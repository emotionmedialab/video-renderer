// ─────────────────────────────────────────────────────────────────────────
// KIT · ab2 — Abbott Amulet 360 REEL (9:16), chunk 2, 2026-12-04. House style 11-16 (MOTION-RULES §0).
//  S5 clots (paper)   "Atrial fibrillation untreated carries a 4-5% annual stroke risk. Most of those clots form in the
//                      left atrial appendage." → 100 dots fly in as a grid; on "4-5%" four turn red and drop out of it;
//                      on "Most" the camera trucks down with them to the open appendage (S2's tissue, same screen seat)
//                      rising from depth; on "clots" the red dots fall through the mouth and pool in the pouch.
//  S6 year (ink)      "Through one year… over 98% free from ischemic stroke. Over 99% with no significant pericardial
//                      effusion." → the sealed pouch (Amulet in, clots behind the disc) sits small; on "Through" 12
//                      month beads drop in clockwise from the camera side and close a ring round it; two plates land
//                      with their figures on "98%" and "99%".
//  S7 seal + rival (red) "A tighter seal is the pitch to electrophysiologists… and Abbott's challenge to Watchman just got
//                      sharper." → a face-on disc; its outer and inner seal rings cinch tight one after the other; then
//                      two bars grow (Abbott short, Watchman long, market leader) and a point stamps onto Abbott's bar.
// Canvas 1080×1920; chrome band 0–112. Labels in sentence case. On-screen limits (FACTS.md): "about 4–5% a year" is
// expected risk without treatment · effusion "requiring intervention" (never "significant") · Watchman = market leader,
// no share numbers, no "lead" for Abbott.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { WType } from "./summit1";
import { PathSolid } from "./pfb1v2";
import { Centre, DISC, DiscFace, HEART_DX, SEAL, Stack, Tissue } from "./ab1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const GREY_TXT = "#5c5c5c";
const DOT_INK = "#3b3b3b";

// where four clots pool inside the pouch, relative to its wall top
export const POOL: [number, number][] = [[536, 452], [572, 452], [554, 420], [590, 422]];

// ══════════════════════════════════════════════════════════════════════════
// S5 CLOTS (paper). Settled: the open pouch with four red clots pooled in it (hero) · "left atrial appendage /
// where most clots form". Before the truck: the grid (hero) · the risk label block.
// ══════════════════════════════════════════════════════════════════════════
export const CLOTS = { cx: 540, cy: 640, step: 52, r: 17, labelY: 220, shift: 460, dropY: 150 };
export const CLOTS_CAM = { truck: { y: -460 } };
const RED_IDX = [96, 97, 98, 99];

export const Clots: React.FC<Win & { arriveMs: number; untreated: Cued; pct: Cued; annual: Cued; most: Cued; clots: Cued; form: Cued }> = ({
  from, to, arriveMs, untreated, pct, annual, most, clots, form,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const k = useK();
  const sp = useSpringX();
  const C = CLOTS;
  const tU = at(untreated, 26340, from);
  const tP = at(pct, 27600, from, tU + 500);
  const tA = at(annual, 28720, from, tP + 600);
  const tM = at(most, 30347, from, tA + 800);
  const tC = at(clots, 30870, from, tM + 320);
  const tF = at(form, 31260, from, tC + 360);
  if (ms > to + 320) return null;
  const wallTop = SEAL.wallTop + C.shift;
  const rise = sp(tM, 13, 120);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the risk label block (scrolls out of frame with the grid on the truck) */}
      <Centre y={C.labelY} z={z(30)}>
        <Stack gap={8}>
          <Print t={tU}><div style={line(52, COLORS.ink)}>Untreated atrial fibrillation</div></Print>
          <Print t={tA}><div style={line(44, GREY_TXT)}>About 4–5% stroke risk a year</div></Print>
        </Stack>
      </Centre>
      {/* 100 patients: dots fly in from depth into a 10 × 10 grid */}
      {Array.from({ length: 100 }, (_, i) => {
        const c = i % 10, r = Math.floor(i / 10);
        const tx = C.cx + (c - 4.5) * C.step, ty = C.cy + (r - 4.5) * C.step;
        const p = EASE(k(arriveMs + 420 * ((i * 37) % 100) / 100, 420));
        if (p <= 0) return null;
        const red = RED_IDX.includes(i) && ms >= tP;
        let x = lerp(tx, C.cx + ((i * 53) % 100 - 50) * 18, 1 - p), y = lerp(ty, C.cy + ((i * 71) % 100 - 50) * 22, 1 - p);
        let zz = lerp(-2200, 0, p);
        if (red) {
          const j = RED_IDX.indexOf(i);
          const f = clamp(k(tP + 60 * j, 340)); //               drop out of the grid on "4-5%"
          y = ty + C.dropY * f * f;
        }
        return <div key={i} style={{ ...abs(x - C.r, y - C.r), width: C.r * 2, height: C.r * 2, borderRadius: 7,
          background: red ? COLORS.accent : DOT_INK, opacity: 1 - EASE(k(tM, 450)), transform: z(zz + (red ? 50 : 0)) || undefined }} />;
      })}
      {/* the appendage: rises from depth as the camera trucks down to it */}
      {ms >= tM ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-700, 0, Math.min(1, rise))) || undefined, opacity: Math.min(1, rise * 4) }}>
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateX(${HEART_DX}px)` }}>
            <Tissue id="ab-tissue5" wallTop={wallTop} />
            {/* four clots form in the pouch on "clots" */}
            {POOL.map(([px, py], j) => { const g = sp(tC + 90 * j, 10, 200); if (g <= 0) return null;
              return <div key={j} style={{ ...abs(px - 17, wallTop + py - 17), width: 34, height: 34, borderRadius: "50%", background: COLORS.accent,
                transform: `${z(60)}scale(${Math.max(0.01, g)})` }} />; })}
          </div>
          <Centre y={wallTop - SEAL.chamber + SEAL.tissueH + 30} z={z(40)}>
            <Stack gap={4}>
              <Print t={tF}><div style={line(50, COLORS.ink)}>Left atrial appendage</div></Print>
              <Print t={tF + 200}><div style={line(40, GREY_TXT)}>Where most clots form</div></Print>
            </Stack>
          </Centre>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// ══════════════════════════════════════════════════════════════════════════
// S6 YEAR (ink). Settled: a calendar pad showing "1 year" (hero) · plate "Over 98%" · plate "Over 99%".
// On "Through" its month pages flip away fast, Month 1 → Month 11, and it lands on "1 year".
// ══════════════════════════════════════════════════════════════════════════
export const YEAR = { cx: 540, cy: 720, padW: 520, padH: 500, flip: 62, plateW: 860, plateH: 168, plate1: 1190, plate2: 1405, figW: 370 };
export const YEAR_CAM = { push: { z: 80, y: -10 } };

const Plate: React.FC<{ y: number; fig: string; l1: string; l2: string; tFig: number; tTxt: number }> = ({ y, fig, l1, l2, tFig, tTxt }) => (
  <Puck x={YEAR.cx} y={y} w={YEAR.plateW} h={YEAR.plateH} d={90} r={YEAR.plateH / 2} front={G_WHITE} side="#8f8f8f">
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", paddingLeft: 60 }}>
      <div style={{ width: YEAR.figW, display: "flex" }}><WType text={fig} t={tFig} size={76} color={COLORS.ink} /></div>
      <Print t={tTxt}><div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div style={line(34, COLORS.ink)}>{l1}</div><div style={line(34, GREY_TXT)}>{l2}</div>
      </div></Print>
    </div>
  </Puck>
);

const pageText = (i: number) => (i < 11 ? { big: String(i + 1), small: i === 0 ? "month" : "months" } : { big: "1", small: "year" });
const Page: React.FC<{ i: number }> = ({ i }) => {
  const t = pageText(i);
  return (
    <div style={{ position: "absolute", inset: 0, borderRadius: 30, background: G_WHITE, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...line(200, COLORS.ink), lineHeight: 1 }}>{t.big}</div>
      <div style={line(56, GREY_TXT)}>{t.small}</div>
    </div>
  );
};

export const Year: React.FC<Win & { arriveMs: number; through: Cued; p98: Cued; free: Cued; p99: Cued; no: Cued }> = ({ from, to, arriveMs, through, p98, free, p99, no }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const k = useK();
  const sp = useSpringX();
  const drop = useDropX();
  const Y = YEAR;
  const tT = at(through, 33670, from);
  const t98 = at(p98, 34990, from, tT + 700);
  const tFr = at(free, 35650, from, t98 + 400);
  const t99 = at(p99, 38020, from, tFr + 800);
  const tNo = at(no, 38960, from, t99 + 400);
  if (ms > to + 320) return null;
  const inP = sp(arriveMs, 13, 120);
  const d1 = drop(t98 - 380, 900, 380), d2 = drop(t99 - 380, 900, 380);
  const n = ms < tT ? 0 : Math.min(11, Math.floor((ms - tT) / Y.flip) + 1); // pages gone
  const flipP = ms < tT ? 0 : n >= 11 ? clamp(k(tT + 10 * Y.flip, 240)) : ((ms - tT) % Y.flip) / Y.flip;
  const outgoing = n >= 11 ? 10 : n - 1; //                                the page now flipping away
  const top = Y.cy - Y.padH / 2, left = Y.cx - Y.padW / 2;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, inP))) || undefined, opacity: Math.min(1, inP * 4) }}>
        <Puck x={Y.cx} y={Y.cy} w={Y.padW} h={Y.padH} d={70} r={30} front={G_WHITE} side="#8f8f8f">
          <div style={{ position: "absolute", inset: 0 }}><Page i={n} /></div>
        </Puck>
        {ms >= tT && flipP < 1 ? (
          <div style={{ ...abs(left, top), width: Y.padW, height: Y.padH, transformOrigin: "50% 0%", backfaceVisibility: "hidden", transform: `${z(40)}rotateX(${lerp(0, 110, EASE(flipP))}deg)`, opacity: 1 - flipP * 0.6 }}>
            <Page i={Math.max(0, outgoing)} />
          </div>
        ) : null}
        <div style={{ ...abs(Y.cx - 170, top - 26), width: 340, height: 52, borderRadius: 26, background: G_INK, border: "4px solid #444", boxSizing: "border-box", transform: z(80) || undefined }} />
      </div>
      <Scatter x={Y.cx} y={top} t={tT + 11 * Y.flip + 200} seed={6} n={6} color={COLORS.paper} zz={150} />
      {d1.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${Y.cx}px ${Y.plate1 + Y.plateH / 2}px`, transform: `${z(20)}translateY(${d1.dy}px) scale(${d1.sx}, ${d1.sy})` }}>
          <Plate y={Y.plate1} fig="Over 98%" l1="free from" l2="ischemic stroke" tFig={t98} tTxt={tFr} />
        </div>
      ) : null}
      {d2.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${Y.cx}px ${Y.plate2 + Y.plateH / 2}px`, transform: `${z(20)}translateY(${d2.dy}px) scale(${d2.sx}, ${d2.sy})` }}>
          <Plate y={Y.plate2} fig="Over 99%" l1="no pericardial effusion" l2="requiring intervention" tFig={t99} tTxt={tNo} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S7 SEAL + RIVAL (red). Part A settled: the face-on disc with both rings cinched (hero) · "tighter seal" ·
// "pitched to electrophysiologists". Part B settled: the two bars with the point on Abbott's (hero) · the two bar faces.
// Red world: emphasis in ink/white (S7).
// ══════════════════════════════════════════════════════════════════════════
export const RIVAL = { cx: 540, discY: DISC.y, D: DISC.D, left: 130, barH: 150, wY: 780, aY: 1120, wW: 700, aW: 700, tipW: 150 };
export const RIVAL_CAM = { whip: { y: 0, z: 0 }, push: { x: 0, y: 0, z: 120 } };
const TIP = "M10 18 Q4 8 16 6 L136 66 Q150 75 136 84 L16 144 Q4 142 10 132 L40 75 Z";

const Bar: React.FC<{ y: number; w: number; grow: number; front: string; side: string; children?: React.ReactNode }> = ({ y, w, grow, front, side, children }) => {
  const ww = Math.max(RIVAL.barH, w * grow);
  return (
    <Puck x={RIVAL.cx} y={y} w={ww} h={RIVAL.barH} d={100} r={26} front={front} side={side}>
      {grow > 0.85 ? children : null}
    </Puck>
  );
};

export const Rival: React.FC<Win & { arriveMs: number; tighter: Cued; seal: Cued; isMs: number; ep: Cued; leaveMs: number; abbott: Cued; watchMs: number; tipMs: number }> = ({
  from, to, arriveMs, tighter, seal, isMs, ep, leaveMs, abbott, watchMs, tipMs,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const k = useK();
  const sp = useSpringX();
  const R = RIVAL;
  const tT = at(tighter, 42250, from);
  const tS = at(seal, 42510, from, tT + 250);
  const tE = at(ep, 43690, from, isMs + 500);
  const tAb = at(abbott, 45530, from, leaveMs + 200);
  if (ms > to + 320) return null;
  const inP = sp(arriveMs, 13, 120);
  const c1 = sp(tT, 9, 200, 0.6), c2 = sp(tS, 9, 200, 0.6);
  const leave = EASE(k(leaveMs, 300));
  const gA = sp(tAb, 13, 110), gW = sp(watchMs, 13, 110);
  const tip = sp(tipMs, 9, 210, 0.6);
  const ring = (d: number, th: number) => ({ ...abs(R.cx - d / 2, R.discY - d / 2), width: d, height: d, borderRadius: "50%", border: `${th}px solid ${COLORS.ink}`, boxSizing: "border-box" as const });
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* part A: the disc and its two seal rings */}
      {leave < 1 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, inP)) - 1200 * leave) || undefined, opacity: Math.min(1, inP * 4) * (1 - leave) }}>
          <DiscFace rot={0} />
          {ms >= tT ? <div style={{ ...ring(lerp(880, R.D + 40, Math.min(1.08, c1)), 26), transform: z(50) || undefined }} /> : null}
          {ms >= tS ? <div style={{ ...ring(lerp(560, 300, Math.min(1.08, c2)), 20), transform: z(50) || undefined }} /> : null}
          <Centre y={R.discY - R.D / 2 - 190} z={z(30)}><WType text="Tighter seal" t={isMs} size={92} color={COLORS.paper} /></Centre>
          <Centre y={R.discY + R.D / 2 + 70} z={z(30)}>
            <Stack gap={2}><Print t={tE}><div style={line(46, COLORS.paper)}>Pitched to</div></Print>
              <Print t={tE + 150}><div style={line(46, COLORS.paper)}>electrophysiologists</div></Print></Stack>
          </Centre>
        </div>
      ) : null}
      {/* part B: Abbott's short bar, Watchman's long bar, the point stamped onto Abbott's */}
      {ms >= tAb ? (
        <>
          <Bar y={R.wY} w={R.wW} grow={Math.max(0, gW)} front={G_INK} side="#151515">
            <div style={line(46, COLORS.paper)}>Watchman · market leader</div>
          </Bar>
          <Bar y={R.aY} w={R.aW} grow={Math.max(0, gA)} front={G_WHITE} side="#9a9a9a">
            <div style={line(52, COLORS.ink)}>Abbott</div>
          </Bar>
          {ms >= tipMs ? (
            <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(900, 0, Math.min(1, tip))) || undefined }}>
              <PathSolid id="ab-tip" x={R.cx} y={R.aY - R.barH / 2 - R.tipW / 2 + 14} w={R.tipW} h={R.tipW} d={100} path={TIP}
                front={["#ffffff", "#f1f1f1", "#cfcfcf"]} side="#9a9a9a" style={{ transform: "rotate(-90deg)" }} />
            </div>
          ) : null}
          <Scatter x={R.cx} y={R.aY - R.barH / 2} t={tipMs + 260} seed={9} n={6} color={COLORS.paper} zz={150} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
