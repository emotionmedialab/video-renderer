// ─────────────────────────────────────────────────────────────────────────
// KIT · arife2 — BioNTech founders → Arife SE SHORT (9:16), chunk 2, 2026-11-29. House style 11-16 (MOTION-RULES §0).
//  S4 trade (paper)  "BioNTech will hand selected mRNA technology to Arife in exchange for a minority stake." → the red
//                     mRNA capsule drops from the BIONTECH block into Arife's disc; a thin wedge of the disc flies back up.
//  S5 split (ink)    "The vaccine franchise stays at the parent. The frontier bets move next door." → callback to the S2
//                     buildings (same seats, K2): a VACCINES vial lands on BioNTech's roof; red bet chips hop next door.
//  S6 tables (red)   "One founder duo, two mRNA cap tables, 20 minutes' walk apart." → the duo drops; two cap-table
//                     discs spring out above and below it, then move further apart. Screen says SAME CITY · MAINZ only
//                     (the 20-minute walk is not in the source).
// Canvas 1080×1920; chrome band 0–112; key content above y 1632.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, Vial } from "./summit1";
import { LineDrop } from "./jnjtype";
import { PathSolid } from "./pfb1v2";
import { Building, Centre, CITY, Person, Shadow } from "./arife1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const INK3: [string, string, string] = ["#5a5a5a", "#3b3b3b", "#222"];

// ══════════════════════════════════════════════════════════════════════════
// S4 TRADE (paper). Settled: the BIONTECH block over the ARIFE disc with the red mRNA capsule seated on it (hero) ·
// the wedge sitting flush on the block's top, MINORITY STAKE IN ARIFE printed on the block's face (Nel 11-29: the loose
// wedge + floating label between the two objects read badly; the stake now sits ON the holder, label on its face, C9/C12).
// Stacked down the vertical axis (F11): giver above, receiver below.
// The wedge is visibly less than half the disc (no % is given in the source, so none is printed).
// ══════════════════════════════════════════════════════════════════════════
export const TRADE = { bx: 540, by: 600, bw: 520, bh: 300, bd: 120, cx: 540, cy: 1250, R: 200, dd: 90, capX: 495, capY: 1135, apexTo: [425, 450] as const,
  ctrl: [1190, 250] as const };
export const TRADE_CAM = { pull: { y: 90, z: -120 } };
const D = TRADE.R * 2, c = TRADE.R;
const P1 = [c + TRADE.R * Math.cos(-Math.PI / 6), c + TRADE.R * Math.sin(-Math.PI / 6)];
const P2 = [c + TRADE.R * Math.cos(Math.PI / 6), c + TRADE.R * Math.sin(Math.PI / 6)];
const WEDGE = `M${c},${c} L${P1[0]},${P1[1]} A${TRADE.R},${TRADE.R} 0 0 1 ${P2[0]},${P2[1]} Z`;
const REST = `M${c},${c} L${P2[0]},${P2[1]} A${TRADE.R},${TRADE.R} 0 1 1 ${P1[0]},${P1[1]} Z`;

export const Trade: React.FC<Win & { bnt: Cued; hand: Cued; mrna: Cued; arife: Cued; exchange: Cued; minority: Cued }> = ({
  from, to, bnt, hand, mrna, arife, exchange, minority,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const T = TRADE;
  const tB = at(bnt, 26010, from);
  const tH = at(hand, 26700, from, tB + 500);
  const tM = at(mrna, 27600, from, tH + 600);
  const tA = at(arife, 29060, from, tM + 800);
  const tE = at(exchange, 29640, from, tA + 500);
  const tS = at(minority, 30350, from, tE + 600);
  if (ms > to + 320) return null;
  const blk = sp(tB - 250, 12, 130); //                       the block springs in from depth
  const disc = sp(tH - 150, 12, 120); //                      the disc springs in from depth below
  const hangY = T.by + T.bh / 2 + 70; //                      the capsule slides out under the block and hangs there
  const pop = sp(tM - 150, 12, 140);
  const fall = drop(tA - 420, T.capY - hangY, 420); //         falls into the disc, landing ON "Arife"
  const capY = fall.on ? T.capY + fall.dy : lerp(T.by, hangY, pop);
  // the wedge arcs up, turning -30° so its lower straight edge lies flat, and lands ON the block's top (pivot = its apex,
  // the disc centre, pre-transform). Path = a quadratic Bézier whose control point sits right of and above the block, so
  // the wedge swings round the block's right side and comes down onto its top, never through it (11-29 mid-flight still).
  // Damped near-critical: an overshoot carried it past the paper card's top edge, which clips it.
  const fl = Math.min(1, sp(tE, 20, 110));
  const bz = (a: number, b: number, cc: number) => (1 - fl) * (1 - fl) * a + 2 * fl * (1 - fl) * cc + fl * fl * b;
  const wx = bz(T.cx, T.apexTo[0], T.ctrl[0]) - T.cx;
  const wy = bz(T.cy, T.apexTo[1], T.ctrl[1]) - T.cy;
  const wr = lerp(0, -30, fl);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the BIONTECH block */}
      {ms >= tB - 250 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.bx}px ${T.by}px`, transform: z(lerp(-1800, 0, Math.min(1, blk))) }}>
          <Shadow x={T.bx} y={T.by + T.bh / 2 - 4} w={600} />
          <Puck x={T.bx} y={T.by} w={T.bw} h={T.bh} d={T.bd} r={56} front={G_INK} side="#151515">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <div style={line(96, COLORS.paper)}>BIONTECH</div>
              <Print t={tS}><div style={label(COLORS.paper, 34)}>MINORITY STAKE IN ARIFE</div></Print>
            </div>
          </Puck>
        </div>
      ) : null}
      {/* the mRNA capsule: behind the block until it slides out, then in front of the disc */}
      {ms >= tM - 150 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.capX}px ${capY + 45}px`,
          transform: `${z(fall.on ? T.dd / 2 + 30 : -T.bd)}scale(${fall.sx}, ${fall.sy})` }}>
          <Puck x={T.capX} y={capY} w={190} h={90} d={60} r={45} front={G_RED} side="#8f0e15">
            <div style={label(COLORS.paper, 38)}>mRNA</div>
          </Puck>
        </div>
      ) : null}
      {/* the ARIFE disc: the rest + the wedge (one outline until the wedge leaves) */}
      {ms >= tH - 150 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.cx}px ${T.cy}px`, transform: z(lerp(-1800, 0, Math.min(1, disc))) }}>
          <Shadow x={T.cx} y={T.cy + T.R - 10} w={420} />
          <PathSolid id="arifeRest" x={T.cx} y={T.cy} w={D} h={D} d={T.dd} path={REST} front={INK3} side="#151515">
            <div style={{ ...abs(0, T.R + 70), width: D, display: "flex", justifyContent: "center" }}>
              <div style={line(72, COLORS.paper)}>ARIFE</div>
            </div>
          </PathSolid>
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.cx}px ${T.cy}px`,
            transform: `${z(fl > 0 ? 40 : 0)}translate(${wx}px, ${wy}px) rotate(${wr}deg)` }}>
            <PathSolid id="arifeWedge" x={T.cx} y={T.cy} w={D} h={D} d={T.dd} path={WEDGE} front={INK3} side="#151515" />
          </div>
        </div>
      ) : null}
      <Scatter x={T.capX} y={T.capY + 45} t={tA} seed={7} n={6} color={COLORS.ink} zz={T.dd} />
      <Scatter x={T.apexTo[0] + T.R / 2} y={T.apexTo[1]} t={tE + 420} seed={8} n={6} color={COLORS.ink} zz={T.bd} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S5 SPLIT (ink). Callback (K2): the S2 city returns on the SAME seats, already standing (K1: the building names say
// why it is back). Settled: the two buildings (hero) · the VACCINES vial on BioNTech's roof · FRONTIER BETS, with the
// red chips now in front of Arife. K3: Arife's red name goes ink; the red moves to the chips.
// ══════════════════════════════════════════════════════════════════════════
export const SPLIT = { chipD: 112, chipY: 1300, chipsFrom: [235, 335, 435] as const, chipsTo: [675, 775, 875] as const, labelX: 770, labelY: 545 };
export const SPLIT_CAM = { push: { z: 70, x: -40 } };
const slabTop = CITY.slab.y - CITY.slab.h / 2;
const roofY = slabTop + 20 - CITY.bnt.h;

export const Split: React.FC<Win & { stays: Cued; parent: Cued; frontier: Cued; bets: Cued }> = ({ from, to, stays, parent, frontier, bets }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const tS = at(stays, 33280, from);
  const tP = at(parent, 34000, from, tS + 600);
  const tF = at(frontier, 34880, from, tP + 600);
  const tB = at(bets, 35450, from, tF + 400);
  if (ms > to + 320) return null;
  const C = CITY, S = SPLIT;
  const city = sp(from - 50, 12, 120); //                      the city springs back in from depth on its old seats
  const vial = drop(tS - 600, 900, 600); //                    the vial lands on BioNTech's roof ON "stays"
  const pop = sp(tP - 100, 11, 160); //                        the chips pop up out of the slab in front of BioNTech
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${C.slab.y}px`, transform: z(lerp(-1600, 0, Math.min(1, city))) }}>
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(-60) }}>
          <Building x={C.bnt.x} base={slabTop + 20} w={C.bnt.w} h={C.bnt.h} rows={6} name={<div style={line(64, COLORS.ink)}>BIONTECH</div>} />
          <Building x={C.arife.x} base={slabTop + 20} w={C.arife.w} h={C.arife.h} rows={3} name={<div style={line(60, COLORS.ink)}>ARIFE SE</div>} />
          {vial.on ? (
            <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${C.bnt.x}px ${roofY}px`,
              transform: `${z(20)}translateY(${vial.dy}px) scale(${vial.sx}, ${vial.sy})` }}>
              <Vial x={C.bnt.x} base={roofY} name="VACCINES" />
            </div>
          ) : null}
        </div>
        <Puck x={C.slab.x} y={C.slab.y} w={C.slab.w} h={C.slab.h} d={C.slab.d} r={40} front={G_INK} side="#111">
          <div style={line(76, COLORS.paper)}>MAINZ</div>
        </Puck>
        {/* the frontier-bet chips: hop one after another from BioNTech's door to Arife's (one move, 110ms stagger) */}
        {ms >= tP - 100
          ? S.chipsFrom.map((x0, i) => {
              const h = clamp01(k(tB + i * 110, 720));
              const x = lerp(x0, S.chipsTo[i], EASE(h));
              const y = S.chipY - Math.sin(Math.PI * h) * 300;
              const s = Math.min(1, pop);
              return (
                <div key={i} style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${x}px ${S.chipY + S.chipD / 2}px`, transform: `${z(C.slab.d / 2 + 40)}scale(${s})` }}>
                  <Puck x={x} y={y} w={S.chipD} h={S.chipD} d={34} r="50%" front={G_RED} side="#8f0e15">
                    <div style={{ width: S.chipD - 30, height: S.chipD - 30, borderRadius: "50%", boxShadow: "inset 0 0 0 6px rgba(255,255,255,0.55)" }} />
                  </Puck>
                </div>
              );
            })
          : null}
        {/* the label sits over Arife, where the bets are going */}
        <div style={{ ...abs(S.labelX - 300, S.labelY), width: 600, display: "flex", justifyContent: "center" }}>
          <LineDrop text="FRONTIER BETS" t={tF} size={62} color={COLORS.paper} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6 TABLES (red). Settled: two cap-table discs, BIONTECH above and ARIFE below (hero) · the founder duo between them
// on their SAME CITY · MAINZ plate. "one duo, two cap tables": the tables spring out of the duo, then part further.
// A cap table is drawn as a donut chart with blank grey slices (no numbers: none are sourced).
// ══════════════════════════════════════════════════════════════════════════
export const TABLES = { x: 540, D: 340, top: 470, bot: 1330, topFar: 380, botFar: 1420, duoX: [440, 640] as const, foot: 1060, plateY: 1092 };
export const TABLES_CAM = { pull: { z: -120 } };

const CapTable: React.FC<{ x: number; y: number; name: string }> = ({ x, y, name }) => {
  const Dd = TABLES.D;
  return (
    <Puck x={x} y={y} w={Dd} h={Dd} d={60} r="50%" front={G_WHITE} side="#a5a5a5">
      <div style={{ width: Dd - 40, height: Dd - 40, borderRadius: "50%", background: "conic-gradient(#d9d9d9 0 38%, #bdbdbd 38% 64%, #e8e8e8 64% 100%)",
        display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: Dd - 130, height: Dd - 130, borderRadius: "50%", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={label(COLORS.ink, name.length > 6 ? 34 : 44)}>{name}</div>
        </div>
      </div>
    </Puck>
  );
};

export const Tables: React.FC<Win & { duo: Cued; two: Cued; cap: Cued; apart: Cued }> = ({ from, to, duo, two, cap, apart }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const T = TABLES;
  const tD = at(duo, 37860, from);
  const tT = at(two, 38340, from, tD + 400);
  const tC = at(cap, 39020, from, tT + 500);
  const tA = at(apart, 40290, from, tC + 800);
  if (ms > to + 320) return null;
  const d = drop(tD - 380, 1000, 380); //                     the duo + plate land ON "duo"
  const out = sp(tT - 120, 12, 120); //                       the tables spring out of the duo, one up, one down
  const part = sp(tA, 13, 100); //                            "… apart": they move further apart (the camera pulls back)
  const ty = lerp(T.foot - 180, lerp(T.top, T.topFar, part), out);
  const by = lerp(T.foot - 180, lerp(T.bot, T.botFar, part), out);
  const s = lerp(0.3, 1, Math.min(1, out));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {ms >= tT - 120 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(-40) }}>
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.x}px ${ty}px`, transform: `scale(${s})` }}>
            <CapTable x={T.x} y={ty} name="BIONTECH" />
          </div>
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.x}px ${by}px`, transform: `scale(${s})` }}>
            <CapTable x={T.x} y={by} name="ARIFE" />
          </div>
        </div>
      ) : null}
      {d.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.x}px ${T.plateY + 30}px`, transform: `${z(60)}translateY(${d.dy}px) scale(${d.sx}, ${d.sy})` }}>
          {T.duoX.map((x, i) => <Person key={i} x={x} foot={T.foot} />)}
          <Puck x={T.x} y={T.plateY} w={480} h={64} d={50} r={32} front={G_INK} side="#151515">
            <Print t={tC}><div style={label(COLORS.paper, 30)}>SAME CITY · MAINZ</div></Print>
          </Puck>
        </div>
      ) : null}
      <Scatter x={T.x} y={T.plateY + 30} t={tD} seed={9} n={6} color={COLORS.paper} zz={60} />
    </AbsoluteFill>
  );
};
