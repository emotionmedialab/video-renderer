// ─────────────────────────────────────────────────────────────────────────
// KIT · spr2 — Sanofi pipeline reset REEL (9:16), chunk 2, 2026-12-15. House style 11-16.
//  S6a exit (ink)    "Two areas are on the way out. Oncology and non-rare neurology get no new pipeline investment while
//                     Sanofi reviews its strategic options for both." → two blocks rise before a lit doorway; on "way out"
//                     they slide back toward it and STOP short (not gone: under review); a bar slams down on them on "no
//                     new"; a tag swings in from the bar on "reviews".
//  S6b milestone (ink) "Cancer studies already running will be completed to their next milestone. Three of those programs
//                     are in Phase III." → a sled on a road that recedes to a flag; on "completed" it runs down the road and
//                     stops at the flag line as the camera follows; on "Three" three pucks pop up on it.
//  S7 blade (paper)  "In neurology, the line is sharper. … Alzheimer's and Parkinson's … deprioritized … Rare neurology is
//                     not part of the exit. It stays inside the rare diseases core." → a Neurology block lands; on "sharper"
//                     a blade drops and splits it; the big piece prints Alzheimer's · Parkinson's and on "deprioritized"
//                     sinks and greys; the small piece prints Rare neurology and on "stays" hops down onto the Rare
//                     diseases puck (S4's core, K1: its name is on its face).
// On-screen limits (FACTS.md): "under review" (no outcome) · no new pipeline investment · ongoing studies to next milestone ·
// 3 oncology programs in Phase III · the neurology exit = neurodegeneration (Alzheimer's, Parkinson's); rare neurology stays.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, EASE_IO, fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, WType } from "./summit1";
import { Centre, Shadow } from "./ab1";
import { Reg } from "./reg";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const GREY_TXT = "#5c5c5c";
const WHITE_SOFT = "rgba(255,255,255,0.86)";
const Face: React.FC<{ lines: string[]; size: number; color?: string; t?: number }> = ({ lines, size, color = COLORS.ink, t }) => {
  const k = useK();
  const p = t == null ? 1 : EASE(k(t, 380));
  return (
    <div style={{ clipPath: p >= 1 ? undefined : `inset(0 ${100 - 100 * p}% 0 0)`, textAlign: "center" }}>
      {lines.map((l) => <div key={l} style={{ ...line(size, color), lineHeight: 1.08 }}>{l}</div>)}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6a EXIT (ink), 16:9 side-on (Nel 2026-12-16: the front-on doorway read awkward, blocks over the frame). Drawn in 1920×1080.
// A floor runs left to right; a lit doorway stands at the right. Two crates drop onto the floor on "Two", slide toward the
// door on "way out" and stop short of it; "No new pipeline investment" lands across their tops on "no"; the tag
// "Strategic options under review" swings down over the doorway on "reviews". Settled: crates + door (hero) · bar · tag.
// ══════════════════════════════════════════════════════════════════════════
export const EXIT = { floorY: 800, doorX: 1420, doorW: 300, doorH: 470, bw: 260, bh: 200, xs: [330, 620], slide: 260, gap: 30 };
export const EXIT_CAM = { dolly: { z: 110, y: 0 }, crane: { z: 110, y: 0 } };
export const Exit: React.FC<Win & { two: Cued; way: Cued; oncology: Cued; nonRare: Cued; no: Cued; reviews: Cued }> = ({
  from, to, two, way, oncology, nonRare, no, reviews,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const E = EXIT;
  const tTwo = at(two, 38700, from);
  const tWay = at(way, 40130, from, tTwo + 600);
  void oncology; void nonRare; //                       names are on the crates from their first frame (F9)
  const tNo = at(no, 42990, from, tWay + 1200) - 300; //        the bar lands ON "no"
  const tRev = at(reviews, 45310, from, tNo + 900);
  if (ms < from - 100 || ms > to + 320) return null;
  const set = sp(from, 12, 110); //                          floor and door rise in with the scene
  const land = sp(tTwo - 250, 10, 170); //                   crates drop onto the floor on "Two"
  const slide = EASE_IO(k(tWay, 1000)) * E.slide; //          and slide toward the door, stopping short of it
  const bar = drop(tNo, 900, 300);
  const swing = sp(tRev, 7, 120, 0.8);
  const cy = E.floorY - E.bh / 2;
  const doorL = E.doorX - E.doorW / 2;
  const barX = E.xs[0] + slide + (E.xs[1] - E.xs[0]) / 2, barY = cy - E.bh / 2 - 46;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-500, 0, Math.min(1, set))) || undefined, opacity: clamp01(set * 3) }}>
        {/* the floor, with daylight spilling left out of the doorway */}
        <div style={{ ...abs(140, E.floorY), width: 1640, height: 22, borderRadius: 11, background: "linear-gradient(180deg, #3a3a3a, #1d1d1d)" }} />
        <div style={{ ...abs(doorL - 520, E.floorY - 30), width: 560, height: 60, borderRadius: "50%",
          background: "radial-gradient(ellipse at 100% 50%, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 70%)" }} />
        {/* the doorway: a grey frame, a lit opening, the leaf standing ajar */}
        <Puck x={E.doorX} y={E.floorY - E.doorH / 2} w={E.doorW + 60} h={E.doorH + 30} d={70} r={16} front={G_GREY} side="#3d3d3d">
          <div style={{ position: "absolute", left: 30, right: 30, top: 30, bottom: 0, borderRadius: "8px 8px 0 0",
            background: "linear-gradient(180deg, #ffffff 0%, #e9e9e9 60%, #bdbdbd 100%)", boxShadow: "inset 0 0 40px rgba(0,0,0,0.25)" }} />
        </Puck>
      </div>
      {/* the two crates */}
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${(1 - Math.min(1, land)) * -520}px)`, opacity: clamp01(land * 4) }}>
        {E.xs.map((x0, i) => (
          <React.Fragment key={i}>
            <Shadow x={x0 + slide} y={E.floorY - 6} w={E.bw + 20} o={0.55} />
            <Puck x={x0 + slide} y={cy} w={E.bw} h={E.bh} d={110} r={30} front={G_WHITE} side="#7f7f7f">
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 26, borderRadius: "30px 30px 0 0", background: G_RED }} />
              <div style={{ marginTop: 20 }}><Face lines={i === 0 ? ["Oncology"] : ["Non-rare", "neurology"]} size={42} /></div>
            </Puck>
          </React.Fragment>
        ))}
        {/* the bar slams down across both tops: no new investment */}
        {ms >= tNo ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(60)}translateY(${bar.dy}px)` }}>
            <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${barX}px ${barY + 46}px`, transform: `scale(${bar.sx}, ${bar.sy})` }}>
              <Puck x={barX} y={barY} w={570} h={92} d={60} r={46} front={G_INK} side="#111">
                <div style={line(34, COLORS.paper)}>No new pipeline investment</div>
              </Puck>
            </div>
          </div>
        ) : null}
        <Scatter x={barX} y={barY + 46} t={tNo + 300} seed={11} n={6} color="#bdbdbd" zz={120} />
      </div>
      {/* the tag swings down over the doorway */}
      {ms >= tRev ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(80) || undefined }}>
          <div style={{ ...abs(E.doorX - 240, 170), width: 480, height: 170, transformOrigin: "50% 0%", transform: `perspective(1600px) rotateX(${lerp(-88, 0, swing)}deg)` }}>
            <Puck x={240} y={80} w={480} h={140} d={30} r={26} front={G_WHITE} side="#9a9a9a">
              <div style={{ textAlign: "center" }}>
                <div style={line(40, COLORS.ink)}>Strategic options</div>
                <div style={{ ...line(40, COLORS.accent), marginTop: 4 }}>under review</div>
              </div>
            </Puck>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6b MILESTONE (ink). A real floor recedes from the near edge (y 1560) to the horizon; the flag stands at z -2100.
// Settled: the sled at the flag line with three red Phase III pucks on it (hero) · "3 in Phase III" · the flag.
// ══════════════════════════════════════════════════════════════════════════
export const ROAD = { x: 540, floorY: 1560, w: 640, len: 3000, flagZ: -2100, sledW: 500, sledH: 170, stopZ: -1960 };
export const ROAD_CAM = { follow: { z: 1700, y: -220 } };
export const Milestone: React.FC<Win & { cancer: Cued; completed: Cued; three: Cued }> = ({ from, to, cancer, completed, three }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const R = ROAD;
  const tC = at(cancer, 48440, from);
  const tGo = at(completed, 50380, from, tC + 900);
  const t3 = at(three, 52200, from, tGo + 1300);
  const tPh = t3 + 450; //                                  leads "in Phase III" so the page holds ≥1s before the wipe (F6, M4)
  if (ms < from - 100 || ms > to + 320) return null;
  const floor = sp(from, 13, 110);
  const sled = drop(tC - 380, 700, 380);
  const run = EASE_IO(k(tGo, 1150));
  const sz = lerp(0, R.stopZ, run);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={960} tx={1060} ty={540} s={0.75}>
      {/* the floor: a long strip laid back into the scene */}
      <div style={{ ...p3, position: "absolute", inset: 0, opacity: clamp01(floor * 3) }}>
        {/* laid as separate tiles: a single long plane vanishes whole once the riding camera passes its near end */}
        {Array.from({ length: R.len / 200 }, (_, i) => (
          <div key={i} style={{ ...abs(R.x - R.w / 2, R.floorY), width: R.w, height: 202, transformOrigin: "50% 0%", transform: `translateZ(${-i * 200}px) rotateX(90deg)`, opacity: clamp01((i * 200 + sz + 300) / 200),
            background: "#222", borderLeft: "8px solid #5a5a5a", borderRight: "8px solid #5a5a5a" }}>
            <div style={{ ...abs(R.w / 2 - 6, 45), width: 12, height: 110, borderRadius: 6, background: "#6d6d6d" }} />
          </div>
        ))}
        <div style={{ ...abs(R.x - R.w / 2, R.floorY), width: R.w, height: 20, transformOrigin: "50% 0%", transform: `translateZ(${R.flagZ + 10}px) rotateX(90deg)`, background: "#e9e9e9" }} />
        {/* the flag at the far line */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(R.flagZ) || undefined }}>
          <div style={{ ...abs(R.x + R.w / 2 - 30, R.floorY - 760), width: 22, height: 760, borderRadius: 11, background: "linear-gradient(90deg, #f2f2f2, #9d9d9d)" }} />
          <Puck x={R.x + R.w / 2 - 260} y={R.floorY - 640} w={480} h={200} d={16} r={16} front={G_WHITE} side="#9a9a9a">
            <div style={{ textAlign: "center" }}>
              <div style={line(54, COLORS.ink)}>Next</div>
              <div style={line(54, COLORS.ink)}>milestone</div>
            </div>
          </Puck>
        </div>
      </div>
      {/* the sled: the running cancer studies */}
      {ms >= tC - 380 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(sz)}translateY(${sled.dy}px)` }}>
          <Shadow x={R.x} y={R.floorY - 14} w={R.sledW} o={0.7} />
          <Puck x={R.x} y={R.floorY - R.sledH / 2} w={R.sledW} h={R.sledH} d={160} r={40} front={G_WHITE} side="#7f7f7f">
            <div style={{ textAlign: "center" }}>
              <div style={line(46, COLORS.ink)}>Ongoing</div>
              <div style={line(46, COLORS.ink)}>cancer studies</div>
            </div>
          </Puck>
          {/* three Phase III programs pop up on its top, flush (C12) */}
          {[-1, 0, 1].map((s, i) => {
            const t = t3 + i * 140;
            if (ms < t) return null;
            const p = sp(t, 9, 200);
            return (
              <div key={s} style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(60, 0, Math.min(1, p))}px)`, opacity: clamp01(p * 4) }}>
                <Puck x={R.x + s * 150} y={R.floorY - R.sledH - 60} w={130} h={130} d={80} r={30} front={G_RED} side="#7c0d14">
                  <div style={line(60, COLORS.paper)}>III</div>
                </Puck>
              </div>
            );
          })}
        </div>
      ) : null}
      </Reg>
      <Reg cx={540} cy={600} tx={470} ty={540} s={1.25}>
      {/* the type rides with the camera: it is placed where the camera ends, so it reads flat at full size */}
      <Centre y={290 - ROAD_CAM.follow.y} z={z(-ROAD_CAM.follow.z)}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
          <WType text="3" t={t3} size={110} color={COLORS.paper} />
          <WType text="in Phase III" t={t3 + 120} size={64} color={WHITE_SOFT} />
        </div>
      </Centre>
      <Centre y={470 - ROAD_CAM.follow.y} z={z(-ROAD_CAM.follow.z)}>
        <Print t={tPh}><div style={line(44, WHITE_SOFT)}>oncology programs</div></Print>
      </Centre>
      </Reg>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S7 BLADE (paper). Settled: the grey sunk piece (Alzheimer's · Parkinson's) · "Deprioritized · no new studies" · the
// Rare diseases puck with the Rare neurology piece on it (hero).
// ══════════════════════════════════════════════════════════════════════════
export const NEURO = { x: 430, y: 900, w: 760, h: 300, cut: 0.62, gap: 70, coreX: 1250, coreY: 1000, coreW: 420, coreH: 230 }; // 16:9: the core sits BESIDE the block
export const NEURO_CAM = { open: { z: -120 }, push: { z: 0, y: 0 }, crane: { z: 70, y: 0 } };
export const Blade: React.FC<Win & { neurology: Cued; sharper: Cued; alz: Cued; park: Cued; depri: Cued; noNew: Cued; rare: Cued; stays: Cued }> = ({
  from, to, neurology, sharper, alz, park, depri, noNew, rare, stays,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const N = NEURO;
  const tN = at(neurology, 55050, from) - 380; //           the block lands ON "neurology"
  const tS = at(sharper, 56780, from, tN + 900) - 250; //   the blade lands ON "sharper"
  const tA = at(alz, 58670, from, tS + 600);
  const tP = at(park, 59590, from, tA + 300);
  const tD = at(depri, 60930, from, tP + 400);
  const tNo = at(noNew, 62190, from, tD + 500);
  const tR = at(rare, 64080, from, tNo + 600);
  const tSt = at(stays, 66510, from, tR + 800) - 450; //   the hop lands ON "stays"
  if (ms < from - 100 || ms > to + 320) return null;
  const blk = drop(tN, 900, 380);
  const blade = clamp01((ms - (tS - 220)) / 220); //        a straight fall, no bounce
  const part = sp(tS + 30, 12, 200);
  const sink = EASE_IO(k(tD, 600));
  const core = sp(from + 200, 12, 120);
  const hop = clamp01((ms - tSt) / 450);
  const land = ms >= tSt + 450 ? 1 - sp(tSt + 450, 7, 220, 0.6) : 0;
  const wL = N.w * N.cut, wR = N.w * (1 - N.cut);
  const xL0 = N.x - N.w / 2 + wL / 2 - (ms >= tS ? part * N.gap * 0.6 : 0);
  const xL = xL0; // 16:9: the grey piece stays on its own seat (sliding to centre ran it under the small piece) //                        it sinks back onto the axis as it greys (one move)
  const xR0 = N.x + N.w / 2 - wR / 2 + (ms >= tS ? part * N.gap * 0.4 : 0);
  // the small piece hops on a parabola from its seat to the top of the Rare diseases puck (flush, C13)
  // down the right side first, then across UNDER the grey piece onto the core: it never crosses a solid
  const xR = lerp(xR0, N.coreX, EASE_IO(clamp01((hop - 0.5) / 0.5)));
  const topY = N.coreY - N.coreH / 2 - N.h * 0.56 / 2;
  const yR = lerp(N.y, topY, EASE_IO(clamp01(hop / 0.65))) - Math.sin(Math.PI * hop) * 60;
  const split = ms >= tS;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={790} cy={960} tx={960} ty={560} s={0.95}>
      {/* the Rare diseases core puck (S4's, named on its face) */}
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, core))) || undefined, opacity: clamp01(core * 4) }}>
        <Shadow x={N.coreX} y={N.coreY + N.coreH / 2 - 14} w={400} o={0.3} />
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${N.coreX}px ${N.coreY + N.coreH / 2}px`, transform: `scale(${1 + 0.06 * land}, ${1 - 0.08 * land})` }}>
          <Puck x={N.coreX} y={N.coreY} w={N.coreW} h={N.coreH} d={90} r={36} front={G_WHITE} side="#8a8a8a">
            <Face lines={["Rare diseases", "core"]} size={46} />
          </Puck>
        </div>
      </div>
      {/* the neurology block, whole until the blade, then two pieces */}
      {ms >= tN ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${blk.dy}px)` }}>
          {!split ? (
            <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${N.x}px ${N.y + N.h / 2}px`, transform: `scale(${blk.sx}, ${blk.sy})` }}>
              <Puck x={N.x} y={N.y} w={N.w} h={N.h} d={110} r={40} front={G_WHITE} side="#8a8a8a">
                <Face lines={["Neurology"]} size={76} />
              </Puck>
            </div>
          ) : (
            <>
              <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${sink * 110}px)` }}>
                <Puck x={xL} y={N.y} w={wL} h={N.h} d={110} r={40} front={sink > 0.5 ? "linear-gradient(155deg, #7a7a7a 0%, #5e5e5e 100%)" : G_WHITE} side={sink > 0.5 ? "#3d3d3d" : "#8a8a8a"}
>
                  <div>
                    <Face lines={["Alzheimer's /"]} size={48} t={tA} color={sink > 0.5 ? COLORS.paper : COLORS.ink} />
                    <Face lines={["Parkinson's"]} size={48} t={tP} color={sink > 0.5 ? COLORS.paper : COLORS.ink} />
                    <div style={{ marginTop: 10 }}><Print t={tD + 200}><div style={line(40, COLORS.paper)}>deprioritized</div></Print></div>
                  </div>
                </Puck>
              </div>
              <div style={{ ...p3, position: "absolute", inset: 0, transform: z(hop > 0 ? 40 : 0) || undefined }}>
                <Puck x={xR} y={yR} w={wR} h={lerp(N.h, N.h * 0.56, EASE(hop))} d={110} r={40} front={ms >= tR ? G_RED : G_WHITE} side={ms >= tR ? "#7c0d14" : "#8a8a8a"}>
                  <Face lines={["Rare", "neurology"]} size={42} t={tR} color={COLORS.paper} />
                </Puck>
              </div>
            </>
          )}
        </div>
      ) : null}
      {/* the blade falls through the cut line and is gone (M7) */}
      {ms >= tS - 220 && ms < tS + 500 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(140) || undefined }}>
          <div style={{ ...abs(N.x - N.w / 2 + wL - 9, lerp(-200, N.y - 40, blade) + (ms > tS ? ((ms - tS) / 500) * 1400 : 0)),
            width: 18, height: 420, borderRadius: 9, background: "linear-gradient(90deg, #f7f7f7, #8a8a8a)", boxShadow: "0 0 0 2px #6a6a6a" }} />
        </div>
      ) : null}
      <Scatter x={N.x - N.w / 2 + wL} y={N.y} t={tS} seed={13} n={6} color="#9a9a9a" zz={150} />
      <Scatter x={N.coreX} y={N.coreY - N.coreH / 2} t={tSt + 450} seed={17} n={6} color="#9a9a9a" zz={120} />
      </Reg>
    </AbsoluteFill>
  );
};
