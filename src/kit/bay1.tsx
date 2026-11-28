// ─────────────────────────────────────────────────────────────────────────
// KIT · bay1 — Bayer × Hansoh SHORT (9:16), chunk 1, 2026-11-29. House style 11-16 (MOTION-RULES §0).
//  S1 stair (red)    "$150 million, upfront, for a drug still in Phase 1." → the ink $150M coin hangs close to camera;
//                     a PHASE 1·2·3 staircase rises, the coin hops off and drops onto the FIRST step (camera pulls back).
//  S2a turntable (ink) "Bayer just licensed HS-20122 from Hansoh Pharma" → a round platter with BAYER below; the vial
//                     drops onto its top seat; HANSOH lands above; the platter turns 180° and carries the vial to Bayer.
//  S2b ADC (paper)   "a bispecific antibody-drug conjugate, targeting EGFR and c-MET, in advanced solid tumors" → a
//                     two-pronged carrier drops; a red payload clicks on; the tumour cell rises; EGFR / c-MET print by
//                     its sockets; the carrier latches both; the payload sinks into the cell.
//  S3a globe (ink)   "Hansoh keeps Greater China. Bayer gets the rest." → a globe spins in; the red GREATER CHINA wedge
//                     lifts out (HANSOH); the rest drops (BAYER · EVERYWHERE ELSE).
//  S3b stair callback (paper) "Up to $3.1 billion in milestones, plus tiered royalties." → the S1 staircase returns with
//                     the $150M UPFRONT coin on step 1; a red UP TO $3.1B slab lands on the TOP step; MILESTONES and
//                     + ROYALTIES print on it.
// Canvas 1080×1920; chrome band 0–112; key content above y 1632.
// On-screen limits (11-27 caption, Verification block): $150M upfront · Phase 1 · up to $3.1B milestones + tiered
// royalties · ex-Greater China · EGFR/c-MET bispecific ADC. Never shown: "last year", "18 months" (GSK deal is 2023).
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, Vial, WType } from "./summit1";
import { LineDrop } from "./jnjtype";
import { PathSolid } from "./pfb1v2";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.24)", filter: "blur(12px)", opacity: o }} />
);
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => (
  <div style={{ ...abs(0, y), width: 1080, display: "flex", justifyContent: "center" }}>{children}</div>
);
const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 6 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap }}>{children}</div>
);

// ══════════════════════════════════════════════════════════════════════════
// The PHASE staircase + the $150M coin (S1, called back in S3b on the same seats: MOTION-RULES K2)
// ══════════════════════════════════════════════════════════════════════════
export const STAIR = { xs: [240, 540, 840], w: 300, tops: [1240, 1040, 840], floor: 1460, d: 110, coinD: 280, coinDep: 56, hookX: 540, hookY: 600 };
const COIN_REST = { x: STAIR.xs[0], y: STAIR.tops[0] - STAIR.coinD / 2 };
export const STAIR_CAM = { hook: { z: 500, y: 230 }, wide: { z: 0, y: 0 } };

const CoinFace: React.FC<{ tFig: number; tUp: number }> = ({ tFig, tUp }) => (
  <Stack gap={4}>
    <WType text="$150M" t={tFig} size={78} color={COLORS.paper} />
    <Print t={tUp}><div style={line(30, COLORS.paper)}>UPFRONT</div></Print>
  </Stack>
);

const Steps: React.FC<{ front: string; side: string; ink: string; dim: string }> = ({ front, side, ink, dim }) => (
  <>
    {STAIR.xs.map((x, i) => {
      const h = STAIR.floor - STAIR.tops[i];
      return (
        <Puck key={i} x={x} y={STAIR.tops[i] + h / 2} w={STAIR.w - 8} h={h} d={STAIR.d} r={26} front={front} side={side}>
          <div style={{ position: "absolute", top: 62, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
            <div style={line(46, i === 0 ? ink : dim)}>{`PHASE ${i + 1}`}</div>
          </div>
        </Puck>
      );
    })}
  </>
);

export const Stair: React.FC<Win & { fig: Cued; up: Cued; drug: Cued; hopMs: number }> = ({ from, to, fig, up, drug, hopMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const k = useK();
  const tA = -260; //                                       the coin is already landing on frame 0 ("$150" at 90ms)
  const tF = at(fig, 90, from, -120);
  const tU = at(up, 2800, from);
  const tS = at(drug, 4040, from, tU + 500); //            the staircase rises on "drug"
  const tH = Math.max(hopMs, tS + 260); //                  the coin hops off as the stair settles (M1b)
  if (ms > to + 320) return null;
  const S = STAIR;
  const a = sp(tA, 11, 120);
  const rise = sp(tS, 12, 110);
  // the hop: sideways first (ease-out) and a small lift, then a straight fall onto step 1 (it never crosses step 2's face)
  const hx = EASE(k(tH, 340));
  const fallP = clamp01((ms - tH - 300) / 360);
  const lift = Math.sin(Math.PI * clamp01((ms - tH) / 300)) * 50;
  const cx = lerp(S.hookX, COIN_REST.x, hx);
  const cy = ms < tH ? S.hookY : ms < tH + 300 ? S.hookY - lift : lerp(S.hookY, COIN_REST.y, fallP * fallP);
  const roll = (cx - S.hookX) / (S.coinD / 2) * (180 / Math.PI); // rolls as it travels sideways
  const landT = tH + 660;
  const sq = ms >= landT ? 1 - sp(landT, 7, 210, 0.6) : 0; //   squash once on landing, then still
  const thump = ms >= landT ? Math.max(0, 1 - sp(landT, 8, 220, 0.6)) * 10 : 0; // step 1 dips under the impact
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {ms >= tS ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(1100, 0, rise)}px)` }}>
          <Shadow x={540} y={S.floor - 14} w={900} />
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${thump}px)` }}>
            <Steps front={G_WHITE} side="#a5a5a5" ink={COLORS.ink} dim="#a3a3a3" />
          </div>
        </div>
      ) : null}
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${cx}px ${cy + S.coinD / 2}px`,
        transform: `${z(lerp(-2200, S.d / 2 + 40, Math.min(1, a)))}translate(${cx - S.hookX}px, ${cy - S.hookY}px) scale(${1 + 0.08 * sq}, ${1 - 0.1 * sq})` }}>
        <Puck x={S.hookX} y={S.hookY} w={S.coinD} h={S.coinD} d={S.coinDep} r="50%" front={G_INK} side="#151515"
          style={{ transform: `rotate(${ms < tH + 340 ? roll : 0}deg)` }}>
          <div style={{ transform: `rotate(${ms < tH + 340 ? -roll : 0}deg)` }}><CoinFace tFig={tF} tUp={tU} /></div>
        </Puck>
      </div>
      <Scatter x={COIN_REST.x} y={S.tops[0]} t={landT} seed={3} n={6} color={COLORS.paper} zz={S.d} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2a TURNTABLE (ink). Settled: the white platter (hero) with the HS-20122 vial on Bayer's side · HANSOH · BAYER.
// ══════════════════════════════════════════════════════════════════════════
export const TURN = { x: 540, y: 940, D: 820, d: 70, seat: 200, vialHalf: 157, hansohY: 400, bayerY: 1490 };
export const TURN_CAM = { crane: { y: -60, z: 40 } };

const Plate: React.FC<{ text: string; t: number; y: number }> = ({ text, t, y }) => (
  <Centre y={y}><LineDrop text={text} t={t} size={92} color={COLORS.paper} /></Centre>
);

export const Turntable: React.FC<Win & { bayer: Cued; drug: Cued; from_: Cued; hansoh: Cued }> = ({ from, to, bayer, drug, from_, hansoh }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tB = at(bayer, 6050, from);
  const tD = at(drug, 7300, from, tB + 700);
  const tF = at(from_, 8400, from, tD + 600);
  const tH = at(hansoh, 8600, from, tF + 180);
  if (ms < tB || ms > to + 320) return null;
  const T = TURN;
  const a = sp(tB, 12, 120);
  const turn = sp(tH, 13, 70, 0.9); //                     one half-turn, a small overshoot back, still
  const rz = 180 * turn;
  const th = ((-90 + rz) * Math.PI) / 180;
  const vx = T.x + T.seat * Math.cos(th), vy = T.y + T.seat * Math.sin(th);
  const vd = drop(tD - 340, 700, 340); //                  the vial lands ON "HS-20122" (pin leads it, M5)
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Plate text="HANSOH" t={tF} y={T.hansohY - 50} />
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.x}px ${T.y}px`, transform: `${z(lerp(-1800, 0, Math.min(1, a)))}` }}>
        <Shadow x={T.x} y={T.y + T.D / 2 - 6} w={700} />
        <Puck x={T.x} y={T.y} w={T.D} h={T.D} d={T.d} r="50%" front={G_WHITE} side="#9c9c9c" style={{ transform: `rotate(${rz}deg)` }}>
          <div style={{ position: "relative", width: T.D, height: T.D }}>
            {[-1, 1].map((s) => (
              <div key={s} style={{ ...abs(T.D / 2 - 120, T.D / 2 + s * T.seat - 120), width: 240, height: 240, borderRadius: "50%",
                background: "radial-gradient(circle at 50% 40%, #e2e2e2 0%, #c9c9c9 70%)", boxShadow: "inset 0 10px 18px rgba(0,0,0,0.18)" }} />
            ))}
            <div style={{ ...abs(T.D / 2 - 40, T.D / 2 - 40), width: 80, height: 80, borderRadius: "50%", background: G_GREY }} />
          </div>
        </Puck>
        {vd.on ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${vx}px ${vy + T.vialHalf}px`,
            transform: `${z(T.d / 2 + 40)}translateY(${vd.dy}px) scale(${vd.sx}, ${vd.sy})` }}>
            <Vial x={vx} base={vy + T.vialHalf} name="HS-20122" />
          </div>
        ) : null}
      </div>
      <Plate text="BAYER" t={tB} y={T.bayerY - 50} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2b ADC (paper). Settled: the two-pronged carrier latched into the tumour cell's two sockets, its red payload sunk
// inside (hero) · EGFR · c-MET. MOTION-RULES E3: the mechanism is drawn as what it does (two keys, two locks, a cargo).
// ══════════════════════════════════════════════════════════════════════════
export const ADC = { x: 540, bodyY: 600, bw: 380, bh: 150, bd: 90, prongDx: 110, pw: 74, ph: 120, pay: 116,
  cellY: 1290, cellD: 640, sockY: 1030, labelY: 1128, dip: 0 };
export const ADC_CAM = { push: { z: 190, y: -150 } };
const prongBottom0 = ADC.bodyY + ADC.bh / 2 + ADC.ph - 10;
const LATCH = ADC.sockY + 22 - prongBottom0; //            how far the carrier travels to seat both prongs

export const AdcLatch: React.FC<Win & { bis: Cued; conj: Cued; target: Cued; egfr: Cued; and_: Cued; cmet: Cued; adv: Cued }> = ({
  from, to, bis, conj, target, egfr, and_, cmet, adv,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tB = at(bis, 10480, from);
  const tC = at(conj, 12160, from, tB + 700);
  const tT = at(target, 13250, from, tC + 700);
  const tE = at(egfr, 13750, from, tT + 400);
  const tM = at(and_, 14110, from, tE + 300); //           c-MET's label prints on "and", so the latch owns "c-MET"
  const tL = at(cmet, 14450, from, tM + 300);
  const tP = at(adv, 15850, from, tL + 700);
  if (ms > to + 320) return null;
  const A = ADC;
  const cd = drop(tB - 340, 900, 340); //                  the carrier lands on "bispecific"
  const pay = sp(tC, 12, 120);
  const cell = sp(tT, 12, 100);
  const latch = sp(tL, 14, 120, 0.8);
  const sink = sp(tP, 13, 90, 0.9);
  const dy = LATCH * latch;
  const payX = A.x, payY0 = A.bodyY + A.bh / 2 + A.pay / 2 - 6;
  const payY = lerp(payY0 + dy, A.cellY + 20, sink);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the tumour cell, rising from below the frame */}
      {ms >= tT ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(1000, 0, cell)}px)` }}>
          <Puck x={A.x} y={A.cellY} w={A.cellD} h={A.cellD} d={80} r="50%" front={G_WHITE} side="#b0b0b0">
            <div style={{ position: "relative", width: A.cellD, height: A.cellD }}>
              {[-1, 1].map((s) => (
                <div key={s} style={{ ...abs(A.cellD / 2 + s * A.prongDx - 48, A.sockY - (A.cellY - A.cellD / 2) - 48), width: 96, height: 96, borderRadius: 22,
                  background: "radial-gradient(circle at 50% 40%, #3a3a3a 0%, #1b1b1b 75%)", boxShadow: "inset 0 10px 18px rgba(0,0,0,0.6)" }} />
              ))}
              <div style={{ ...abs(A.cellD / 2 - 110, A.cellD / 2 + 10), width: 220, height: 220, borderRadius: "50%",
                background: "radial-gradient(circle at 45% 40%, #e6e6e6 0%, #c3c3c3 80%)", boxShadow: "inset 0 8px 14px rgba(0,0,0,0.12)" }} />
            </div>
          </Puck>
          <div style={{ ...abs(A.x - A.prongDx - 120, A.labelY), width: 240, display: "flex", justifyContent: "center", transform: z(44) || undefined }}>
            <Print t={tE}><div style={line(46, COLORS.ink)}>EGFR</div></Print>
          </div>
          <div style={{ ...abs(A.x + A.prongDx - 120, A.labelY), width: 240, display: "flex", justifyContent: "center", transform: z(44) || undefined }}>
            <Print t={tM}><div style={line(46, COLORS.ink)}>c-MET</div></Print>
          </div>
        </div>
      ) : null}
      {/* the red payload: flies in from depth, clicks under the carrier, rides the latch, then sinks into the cell */}
      {ms >= tC ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${payX}px ${payY}px`,
          transform: `${z(lerp(-1600, 60, Math.min(1, pay)))}translate(0px, ${payY - payY0}px)` }}>
          <Puck x={payX} y={payY0} w={A.pay} h={A.pay} d={60} r="50%" front={G_RED} side="#8f0e15" />
        </div>
      ) : null}
      {/* the carrier: body + two prongs (bispecific), one group */}
      {cd.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${A.x}px ${A.bodyY + A.bh / 2}px`,
          transform: `${z(70)}translateY(${cd.dy + dy}px) scale(${cd.sx}, ${cd.sy})` }}>
          {[-1, 1].map((s) => (
            <Puck key={s} x={A.x + s * A.prongDx} y={A.bodyY + A.bh / 2 + A.ph / 2 - 10} w={A.pw} h={A.ph} d={60} r={20} front={G_INK} side="#151515" />
          ))}
          <Puck x={A.x} y={A.bodyY} w={A.bw} h={A.bh} d={A.bd} r={70} front={G_INK} side="#151515" />
        </div>
      ) : null}
      <Scatter x={payX} y={payY0} t={tC + 450} seed={5} n={5} color={COLORS.ink} zz={90} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3a GLOBE (ink). Settled: the red GREATER CHINA wedge lifted above (HANSOH), the rest of the globe below
// (BAYER · EVERYWHERE ELSE). The territory split is enacted: one piece leaves the globe.
// ══════════════════════════════════════════════════════════════════════════
export const GLOBE = { x: 540, y: 960, R: 300, a1: -90, a2: 0, lift: 230, dropY: 150 };
export const GLOBE_CAM = { crane: { y: -70, z: 50 } };
const pt = (a: number, r: number, c: number) => [c + r * Math.cos((a * Math.PI) / 180), c + r * Math.sin((a * Math.PI) / 180)];
const G = GLOBE, GW = G.R * 2;
const [w1x, w1y] = pt(G.a1, G.R, G.R), [w2x, w2y] = pt(G.a2, G.R, G.R);
const WEDGE = `M${G.R} ${G.R} L${w1x} ${w1y} A${G.R} ${G.R} 0 0 1 ${w2x} ${w2y} Z`;
const REST = `M${G.R} ${G.R} L${w2x} ${w2y} A${G.R} ${G.R} 0 1 1 ${w1x} ${w1y} Z`;
const Meridians: React.FC<{ clip: string; id: string }> = ({ clip, id }) => (
  <svg width={GW} height={GW} viewBox={`0 0 ${GW} ${GW}`} style={{ position: "absolute", inset: 0 }}>
    <defs><clipPath id={id}><path d={clip} /></clipPath></defs>
    <g clipPath={`url(#${id})`} fill="none" stroke="rgba(0,0,0,0.10)" strokeWidth={6}>
      <ellipse cx={G.R} cy={G.R} rx={G.R * 0.45} ry={G.R} />
      <ellipse cx={G.R} cy={G.R} rx={G.R} ry={G.R * 0.38} />
      <line x1={0} y1={G.R} x2={GW} y2={G.R} />
    </g>
  </svg>
);

export const Globe: React.FC<Win & { hansoh: Cued; greater: Cued; bayerMs: number }> = ({ from, to, hansoh, greater, bayerMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tH = at(hansoh, 17600, from);
  const tG = at(greater, 18500, from, tH + 600);
  const tB = Math.max(bayerMs, tG + 700);
  if (ms < tH || ms > to + 320) return null;
  const a = sp(tH, 12, 110);
  const lift = sp(tG, 12, 120);
  const drop = sp(tB, 12, 120);
  const spin = lerp(-120, 0, Math.min(1, a));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${G.x}px ${G.y}px`, transform: `${z(lerp(-1800, 0, Math.min(1, a)))}rotate(${spin}deg)` }}>
        {/* the rest of the globe → Bayer */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${G.dropY * drop}px)` }}>
          <Shadow x={G.x} y={G.y + G.R - 8} w={520} o={0.9} />
          <PathSolid id="globeRest" x={G.x} y={G.y} w={GW} h={GW} d={70} path={REST} front={["#ffffff", "#f1f1f1", "#cfcfcf"]} side="#9c9c9c">
            <Meridians clip={REST} id="mRest" />
            <div style={{ ...abs(0, G.R + 20), width: G.R * 1.55, display: "flex", justifyContent: "center", paddingLeft: G.R * 0.22 }}>
              <Print t={tB}><Stack gap={2}><div style={line(70, COLORS.ink)}>BAYER</div><div style={line(28, "#6b6b6b")}>EVERYWHERE ELSE</div></Stack></Print>
            </div>
          </PathSolid>
        </div>
        {/* the GREATER CHINA wedge → Hansoh */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(10)}translateY(${-G.lift * lift}px)` }}>
          <PathSolid id="globeWedge" x={G.x} y={G.y} w={GW} h={GW} d={70} path={WEDGE} front={["#ff6a71", "#F4212D", "#b5121b"]} side="#8f0e15">
            <div style={{ ...abs(G.R + 20, G.R * 0.42), width: G.R * 0.78, display: "flex", justifyContent: "center" }}>
              <Print t={tG}><Stack gap={2}><div style={line(40, COLORS.paper)}>HANSOH</div><div style={line(24, COLORS.paper)}>GREATER CHINA</div></Stack></Print>
            </div>
          </PathSolid>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3b STAIR CALLBACK (paper). Same seats as S1 (K2): the staircase returns with the $150M UPFRONT coin on step 1; a red
// UP TO $3.1B slab lands on the TOP step and prints MILESTONES / + ROYALTIES. K1: paid now on step 1, the rest later up top.
// K3: the coin stays ink; the new payoff takes the red.
// ══════════════════════════════════════════════════════════════════════════
export const SLAB = { x: STAIR.xs[2], w: 300, h: 270, d: 80 };
export const STAIR2_CAM = { close: { z: 150, y: 60 }, wide: { z: 0, y: 0 } };

export const StairBack: React.FC<Win & { arriveMs: number; fig: Cued; miles: Cued; royMs: number }> = ({ from, to, arriveMs, fig, miles, royMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tF = at(fig, 21850, from, arriveMs + 300);
  const tM = at(miles, 23440, from, tF + 700);
  const tR = Math.max(royMs, tM + 500);
  if (ms < arriveMs || ms > to + 320) return null;
  const S = STAIR;
  const rise = sp(arriveMs, 12, 120);
  const sd = drop(tF - 340, 900, 340); //                    the slab LANDS on "$3.1" (pin leads it)
  const slabY = S.tops[2] - SLAB.h / 2;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(1100, 0, rise)}px)` }}>
        <Shadow x={540} y={S.floor - 14} w={900} o={0.7} />
        <Steps front={G_GREY} side="#5f5f5f" ink={COLORS.paper} dim="#dcdcdc" />
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(S.d / 2 + 40) || undefined }}>
          <Puck x={COIN_REST.x} y={COIN_REST.y} w={S.coinD} h={S.coinD} d={S.coinDep} r="50%" front={G_INK} side="#151515">
            <CoinFace tFig={-1} tUp={-1} />
          </Puck>
        </div>
        {sd.on ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${SLAB.x}px ${S.tops[2]}px`,
            transform: `${z(S.d / 2 + 30)}translateY(${sd.dy}px) scale(${sd.sx}, ${sd.sy})` }}>
            <Puck x={SLAB.x} y={slabY} w={SLAB.w} h={SLAB.h} d={SLAB.d} r={34} front={G_RED} side="#8f0e15">
              <Stack gap={2}>
                <div style={line(30, COLORS.paper)}>UP TO</div>
                <div style={line(84, COLORS.paper)}>$3.1B</div>
                <Print t={tM}><div style={{ ...line(28, COLORS.paper), marginTop: 6 }}>MILESTONES</div></Print>
                <Print t={tR}><div style={line(28, COLORS.paper)}>+ ROYALTIES</div></Print>
              </Stack>
            </Puck>
          </div>
        ) : null}
      </div>
      <Scatter x={SLAB.x} y={S.tops[2]} t={tF} seed={8} n={6} color={COLORS.ink} zz={S.d} />
    </AbsoluteFill>
  );
};
