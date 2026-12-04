// ─────────────────────────────────────────────────────────────────────────
// KIT · iso1 — Isomorphic Labs $5B Series C long-form, chunk 1 (0:00–0:31, "The gap" + "The money" opening).
// V2 house style (MOTION-RULES §0): rounded solids (`Puck`), lit gradients, whole-word type, springs that stop.
//  S1 Hook      (ink)   — a $5B stack of five $1B cash pucks falls and squashes; a hollow 0 ring rolls in across
//                         the slab and stops; RAISED / IN HUMAN TRIALS print on the slab under each.
//  S2 Account   (paper) — the ISOMORPHIC LABS block drops; its own release sheet pops up out of its top.
//  S3 Gap       (red)   — the S1 pair returns on its seats (white now, S7); on "gap" the slab cracks and the halves
//                         slide apart into a canyon; the camera pushes in on the gap.
//  S4 Company   (ink)   — the block lands on the slab; an ALPHABET-BACKED plinth rises out of it and lifts the block;
//                         AI DRUG DESIGN prints; a red NOBEL medal drops onto the plinth; the name prints under it.
//  S5 Rounds    (paper) — three cash columns fall onto a timeline rail, heights to scale ($0.6B / $2.1B / $5B).
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Print } from "./ryb1b";
import { useP3, useZ } from "./camera";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_STONE, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, shadow } from "./summit1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

// ── shared objects ──
/** one $1B cash bundle: a rounded slab, seen front-on (centre x, centre y) */
export const Bundle: React.FC<{ x: number; y: number; w: number; h: number; tone: "red" | "white"; children?: React.ReactNode }> = ({ x, y, w, h, tone, children }) => (
  <Puck x={x} y={y} w={w} h={h} d={70} r={h / 2} front={tone === "red" ? G_RED : G_WHITE} side={tone === "red" ? "#8f0e15" : "#9a9a9a"}>{children}</Puck>
);
/** the hollow zero: a white ring whose hole shows the world behind it (`hole` = the world colour) */
export const ZeroRing: React.FC<{ x: number; y: number; r: number; hole: string }> = ({ x, y, r, hole }) => (
  <Puck x={x} y={y} w={r * 2} h={r * 2} d={70} r="50%" side="#8a8a8a"
    front={`radial-gradient(circle at 50% 50%, ${hole} 0 49%, #cfcfcf 50%, #ffffff 62%, #f1f1f1 78%, #a9a9a9 100%)`} />
);
/** the company: a rounded ink block with its name (centre x, centre y) */
export const IsoBlock: React.FC<{ x: number; y: number; s?: number; sub?: React.ReactNode }> = ({ x, y, s = 1, sub }) => (
  <Puck x={x} y={y} w={640 * s} h={300 * s} d={110} r={60 * s} front={G_INK} side="#1b1b1b">
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 * s }}>
      <div style={label(COLORS.paper, 62 * s)}>ISOMORPHIC LABS</div>
      {sub}
    </div>
  </Puck>
);

// ══════════════════════════════════════════════════════════════════════════
// S1 (ink) — "$5 billion raised. Zero drugs in human trials."
// Settled: the $5B stack (left) and the hollow 0 ring (right) on one slab (hero) / RAISED / IN HUMAN TRIALS.
// ══════════════════════════════════════════════════════════════════════════
export const GAP = { floor: 800, stackX: 600, ringX: 1320, bw: 400, bh: 86, step: 92, n: 5, ringR: 200, slabW: 1560, slabH: 120 };
const stackY = (i: number) => GAP.floor - GAP.bh / 2 - 4 - i * GAP.step; //   i = 0 bottom … 4 top

export const Hook: React.FC<Win & { stack: Cued; raised: Cued; zero: Cued; trials: Cued }> = ({ from, to, stack, raised, zero, trials }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const drop = useDropX();
  const tSt = at(stack, 700, from); //                     the stack lands on "billion" (a pin that leads the voice)
  const tR = at(raised, 1760, from, tSt + 500);
  const tZ = at(zero, 2800, from, tR + 500);
  const tT = at(trials, 3230, from, tZ + 200);
  if (ms < from || ms > to + 320) return null;

  const S = drop(tSt - 420, 900, 420);
  // the ring rolls in from the right edge ON "Zero" and stops 600ms later
  const rollP = EASE(k(tZ, 600));
  const ringX = lerp(2300, GAP.ringX, rollP);
  const ringY = GAP.floor - GAP.ringR;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the slab both numbers stand on; its face carries the two labels */}
      <Puck x={960} y={GAP.floor + GAP.slabH / 2} w={GAP.slabW} h={GAP.slabH} d={180} r={40} front={G_INK} side="#151515">
        <div style={{ position: "relative", width: GAP.slabW, height: GAP.slabH }}>
          <div style={{ ...abs(GAP.stackX - (960 - GAP.slabW / 2) - 300, 38), width: 600, display: "flex", justifyContent: "center" }}>
            {ms >= tR ? <Print t={tR}><div style={label(COLORS.paper, 40)}>RAISED</div></Print> : null}
          </div>
          <div style={{ ...abs(GAP.ringX - (960 - GAP.slabW / 2) - 300, 38), width: 600, display: "flex", justifyContent: "center" }}>
            {ms >= tT ? <Print t={tT}><div style={label(COLORS.paper, 40)}>IN HUMAN TRIALS</div></Print> : null}
          </div>
        </div>
      </Puck>

      {/* the $5B stack: five $1B bundles, one group, falls and squashes onto the slab */}
      {S.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${GAP.stackX}px ${GAP.floor}px`, transform: `${z(30)}translateY(${S.dy}px) scale(${S.sx}, ${S.sy})` }}>
          <div style={shadow(GAP.stackX, GAP.floor - 2, GAP.bw * 1.05, 0.55)} />
          {Array.from({ length: GAP.n }, (_, i) => (
            <Bundle key={i} x={GAP.stackX} y={stackY(i)} w={GAP.bw} h={GAP.bh} tone="red">
              {i === GAP.n - 1 ? <div style={line(66, COLORS.paper)}>$5B</div> : <div style={label("rgba(255,255,255,0.75)", 24)}>$1B</div>}
            </Bundle>
          ))}
        </div>
      ) : null}
      <Scatter x={GAP.stackX} y={GAP.floor} t={tSt} seed={1} n={7} color="#F4212D" zz={60} />

      {/* the hollow 0: rolls across the slab and stops */}
      {rollP > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(30) || undefined }}>
          <div style={shadow(ringX, GAP.floor - 2, GAP.ringR * 1.6, 0.5)} />
          <ZeroRing x={ringX} y={ringY} r={GAP.ringR} hole={COLORS.ink} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2 (paper) — "That is Isomorphic Labs right now, by its own account."
// Settled: the ISOMORPHIC LABS block (hero) / its release sheet standing up out of its top.
// ══════════════════════════════════════════════════════════════════════════
export const ACC = { x: 960, y: 640, blockH: 300, sheetW: 600, sheetH: 400, tuck: 70 };

export const Account: React.FC<Win & { block: Cued; sheet: Cued }> = ({ from, to, block, sheet }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const drop = useDropX();
  const sp = useSpringX();
  const tB = at(block, 5970, from);
  const tSh = at(sheet, 7840, from, tB + 700);
  if (ms < from || ms > to + 320) return null;

  const B = drop(tB - 380, 900, 380);
  const blockTop = ACC.y - ACC.blockH / 2;
  // the sheet springs up out of the block's top (it starts hidden behind the block)
  const up = ms < tSh - 250 ? 0 : sp(tSh - 250, 9, 190, 0.7);
  const sheetRestY = blockTop - ACC.sheetH / 2 + ACC.tuck;
  const sheetY = lerp(ACC.y, sheetRestY, up);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {B.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${ACC.x}px ${ACC.y + ACC.blockH / 2}px`, transform: `translateY(${B.dy}px) scale(${B.sx}, ${B.sy})` }}>
          <div style={shadow(ACC.x, ACC.y + ACC.blockH / 2 + 8, 660, 0.25)} />
          {/* the release sheet sits BEHIND the block, so it rises out of the block's top edge */}
          {up > 0 ? (
            <div style={{ position: "absolute", inset: 0, ...p3, transform: z(-40) || undefined }}>
              <Puck x={ACC.x} y={sheetY} w={ACC.sheetW} h={ACC.sheetH} d={10} r={18} front={G_WHITE} side="#c9c9c9" style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.18)" }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18, marginTop: -ACC.tuck }}>
                  <div style={label(COLORS.grayText, 26)}>COMPANY RELEASE · NOV 17, 2026</div>
                  <div style={line(84, COLORS.ink)}>$5B raised</div>
                  <div style={{ width: 440, height: 4, borderRadius: 2, background: "#dcdcdc" }} />
                  <div style={{ ...line(40, COLORS.ink, 400), textAlign: "center" }}>Stage set for clinical entry</div>
                </div>
              </Puck>
            </div>
          ) : null}
          <IsoBlock x={ACC.x} y={ACC.y} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3 (red) — "And the gap between those two numbers is the whole story."
// Settled: the canyon between the two slab halves (hero) / the white $5B stack / the white 0 ring.
// ══════════════════════════════════════════════════════════════════════════
export const SPLIT = { shift: 150, canyonW: 380 };

export const Gap: React.FC<Win & { gap: Cued }> = ({ from, to, gap }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const tG = at(gap, 9850, from);
  if (ms < from || ms > to + 320) return null;

  // the slab cracks at its middle and the halves slide apart, each carrying its number
  const open = ms < tG - 200 ? 0 : sp(tG - 200, 12, 150, 0.8);
  const dx = SPLIT.shift * open;
  const halfW = GAP.slabW / 2;
  const half = (side: -1 | 1) => (
    <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateX(${side * dx}px)` }}>
      <Puck x={960 + side * halfW / 2} y={GAP.floor + GAP.slabH / 2} w={halfW - 4} h={GAP.slabH} d={180} r={40} front={G_STONE} side="#9a9a9a">
        <div style={label(COLORS.ink, 40)}>{side < 0 ? "RAISED" : "IN HUMAN TRIALS"}</div>
      </Puck>
      {side < 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(30) || undefined }}>
          <div style={shadow(GAP.stackX, GAP.floor - 2, GAP.bw * 1.05, 0.4)} />
          {Array.from({ length: GAP.n }, (_, i) => (
            <Bundle key={i} x={GAP.stackX} y={stackY(i)} w={GAP.bw} h={GAP.bh} tone="white">
              {i === GAP.n - 1 ? <div style={line(66, COLORS.ink)}>$5B</div> : <div style={label("rgba(0,0,0,0.45)", 24)}>$1B</div>}
            </Bundle>
          ))}
        </div>
      ) : (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(30) || undefined }}>
          <div style={shadow(GAP.ringX, GAP.floor - 2, GAP.ringR * 1.6, 0.4)} />
          <ZeroRing x={GAP.ringX} y={GAP.floor - GAP.ringR} r={GAP.ringR} hole={COLORS.accent} />
        </div>
      )}
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the canyon: a deep ink well that opens between the halves */}
      {open > 0.02 ? (
        <div style={{ ...abs(960 - dx + 4, GAP.floor - 6), width: Math.max(0, dx * 2 - 8), height: 1080 - GAP.floor + 6,
          background: "linear-gradient(180deg, #2a0306 0%, #000 70%)", borderRadius: "18px 18px 0 0" }} />
      ) : null}
      {half(-1)}
      {half(1)}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S4 (ink) — "Start with the money. Isomorphic is the Alphabet-backed AI drug design company, led by Nobel
// laureate Demis Hassabis."
// Settled: the ISOMORPHIC block on the ALPHABET-BACKED plinth (hero) / the red NOBEL medal / its name line.
// ══════════════════════════════════════════════════════════════════════════
export const CO = { x: 960, slabTop: 880, blockH: 300, plinthH: 250, plinthW: 1160, medalX: 1380, medalR: 112 };

export const Company: React.FC<Win & { block: Cued; backed: Cued; design: Cued; nobel: Cued; name: Cued }> = ({ from, to, block, backed, design, nobel, name }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const drop = useDropX();
  const sp = useSpringX();
  const tB = at(block, 14207, from);
  const tBk = at(backed, 15250, from, tB + 700);
  const tD = at(design, 16300, from, tBk + 600);
  const tN = at(nobel, 18160, from, tD + 600);
  const tNm = at(name, 18910, from, tN + 400);
  if (ms < from || ms > to + 320) return null;

  const B = drop(tB - 380, 900, 380);
  // the plinth rises out of the slab (behind the slab's front edge) and lifts the block with it
  const rise = ms < tBk - 300 ? 0 : sp(tBk - 300, 12, 140, 0.8);
  const lift = CO.plinthH * rise;
  const plinthTop = CO.slabTop - lift;
  const blockY = plinthTop - CO.blockH / 2;
  const M = drop(tN - 380, 760, 380);
  const medalY = plinthTop - CO.medalR - 4;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the plinth: ALPHABET-BACKED on its face, the name line under the medal */}
      {rise > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(-10) || undefined }}>
          <Puck x={CO.x} y={plinthTop + CO.plinthH / 2} w={CO.plinthW} h={CO.plinthH} d={200} r={30} front={G_STONE} side="#8d8d8d" style={{ alignItems: "flex-start" }}>
            <div style={{ position: "relative", width: CO.plinthW, height: CO.plinthH }}>
              <div style={{ ...abs(0, 44), width: CO.plinthW - 360, display: "flex", justifyContent: "center" }}>
                <div style={label(COLORS.ink, 44)}>ALPHABET-BACKED</div>
              </div>
              <div style={{ ...abs(CO.plinthW - 430, 50), width: 400, display: "flex", justifyContent: "center" }}>
                {ms >= tNm ? <Print t={tNm}><div style={{ ...label(COLORS.grayText, 30), textAlign: "center", lineHeight: 1.25 }}>DEMIS HASSABIS<br />CEO</div></Print> : null}
              </div>
            </div>
          </Puck>
        </div>
      ) : null}
      {/* the slab the block lands on (in front of the plinth's lower part) */}
      <Puck x={CO.x} y={CO.slabTop + 110} w={1500} h={220} d={220} r={40} front={G_INK} side="#151515" />

      {B.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${CO.x}px ${blockY + CO.blockH / 2}px`, transform: `${z(20)}translateY(${B.dy}px) scale(${B.sx}, ${B.sy})` }}>
          <IsoBlock x={CO.x - 200} y={blockY} sub={ms >= tD ? <Print t={tD}><div style={label("rgba(255,255,255,0.7)", 32)}>AI DRUG DESIGN</div></Print> : <div style={{ height: 38 }} />} />
        </div>
      ) : null}
      <Scatter x={CO.x - 200} y={CO.slabTop} t={tB} seed={3} n={7} color="#9a9a9a" zz={60} />

      {/* the NOBEL medal: a red disc with its ribbon, drops onto the plinth beside the block */}
      {M.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${CO.medalX}px ${plinthTop}px`, transform: `${z(40)}translateY(${M.dy}px) scale(${M.sx}, ${M.sy})` }}>
          {/* no ribbon: a V-shaped ribbon read as the letter V at board scale */}
          <Puck x={CO.medalX} y={medalY} w={CO.medalR * 2} h={CO.medalR * 2} d={34} r="50%" front={G_RED} side="#8f0e15">
            <div style={{ width: CO.medalR * 1.62, height: CO.medalR * 1.62, borderRadius: "50%", border: "5px solid rgba(255,255,255,0.55)",
              boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
              <div style={label(COLORS.paper, 32)}>NOBEL</div>
              <div style={label(COLORS.paper, 20)}>LAUREATE</div>
            </div>
          </Puck>
        </div>
      ) : null}
      <Scatter x={CO.medalX} y={plinthTop} t={tN} seed={5} n={6} color="#F4212D" zz={70} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S5 (paper) — "March 2025: $600 million. This May: $2.1 billion. And on November 17th, a $5 billion Series C."
// Settled: three cash columns on the timeline rail, heights to scale (hero) / the dates on the rail / the figures.
// ══════════════════════════════════════════════════════════════════════════
export const ROUNDS = { rail: 860, xs: [560, 960, 1360], w: 250, perB: 108, vals: [0.6, 2.1, 5], figs: ["$600M", "$2.1B", "$5B"],
  dates: ["MAR 2025", "MAY 2026", "NOV 17 · SERIES C"] };
export const roundTop = (i: number) => ROUNDS.rail - ROUNDS.vals[i] * ROUNDS.perB;

export const Rounds: React.FC<Win & { d1: Cued; c1: Cued; d2: Cued; c2: Cued; d3: Cued; c3: Cued }> = ({ from, to, d1, c1, d2, c2, d3, c3 }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const drop = useDropX();
  const tD = [at(d1, 20483, from), at(d2, 24960, from), at(d3, 27840, from)];
  const tC = [at(c1, 22100, from, tD[0] + 500), at(c2, 25430, from, tD[1] + 300), at(c3, 29480, from, tD[2] + 600)];
  if (ms < from || ms > to + 320) return null;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the timeline rail: each round's date prints on its face */}
      <Puck x={960} y={ROUNDS.rail + 50} w={1500} h={100} d={160} r={30} front={G_INK} side="#151515">
        <div style={{ position: "relative", width: 1500, height: 100 }}>
          {ROUNDS.xs.map((x, i) => (
            <div key={i} style={{ ...abs(x - 210 - 210, 30), width: 420, display: "flex", justifyContent: "center" }}>
              {ms >= tD[i] ? <Print t={tD[i]}><div style={label(i === 2 ? "#ff6a71" : COLORS.paper, 34)}>{ROUNDS.dates[i]}</div></Print> : null}
            </div>
          ))}
        </div>
      </Puck>
      {ROUNDS.xs.map((x, i) => {
        const h = ROUNDS.vals[i] * ROUNDS.perB;
        const C = drop(tC[i] - 400, 900, 400);
        if (!C.on) return null;
        const top = roundTop(i);
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${x}px ${ROUNDS.rail}px`, transform: `${z(20)}translateY(${C.dy}px) scale(${C.sx}, ${C.sy})` }}>
              <div style={shadow(x, ROUNDS.rail - 2, ROUNDS.w * 1.05, 0.3)} />
              <Puck x={x} y={top + h / 2} w={ROUNDS.w} h={h} d={90} r={Math.min(40, h / 2)} front={i === 2 ? G_RED : G_INK} side={i === 2 ? "#8f0e15" : "#1b1b1b"} />
              <div style={{ ...abs(x - 200, top - 112), width: 400, display: "flex", justifyContent: "center" }}>
                <div style={line(i === 2 ? 96 : 80, i === 2 ? COLORS.accent : COLORS.ink)}>{ROUNDS.figs[i]}</div>
              </div>
            </div>
            <Scatter x={x} y={ROUNDS.rail} t={tC[i]} seed={7 + i} n={6} color={i === 2 ? "#F4212D" : "#777"} zz={50} />
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};
