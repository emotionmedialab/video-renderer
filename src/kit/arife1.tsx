// ─────────────────────────────────────────────────────────────────────────
// KIT · arife1 — BioNTech founders → Arife SE SHORT (9:16), chunk 1, 2026-11-29. House style 11-16 (MOTION-RULES §0).
//  S1 seed (red)    "Two co-founders. 120,000 euros of share capital. And a new name… Arife." → two founders drop in; the
//                    €120,000 coin drops between them; they step out and the ARIFE block rises under the coin, lifting it.
//  S2 city (ink)    "Uğur Şahin and Özlem Türeci founded Arife SE on September 1, 2026, in Mainz. The same city as
//                    BioNTech." → the Arife building springs up out of the ground; MAINZ prints; BioNTech's tower rises beside.
//  S3 seat (red)    "They will both leave BioNTech … Guido Oelkers from Sobi takes the CEO seat on February 1, 2027." →
//                    both founders hop out of the CEO chair; Oelkers walks in and jumps into it.
// Canvas 1080×1920; chrome band 0–112; key content above y 1632.
// On-screen limits (11-28 caption, article 2026-11-27): Sep 1, 2026 · Mainz · €120,000 share capital · both leave by
// end of 2026 · Oelkers (Sobi) CEO from Feb 1, 2027. "20 minutes' walk" is NOT sourced: never on screen.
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
import { WType } from "./summit1";
import { LineDrop } from "./jnjtype";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.24)", filter: "blur(12px)", opacity: o }} />
);
export const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => (
  <div style={{ ...abs(0, y), width: 1080, display: "flex", justifyContent: "center" }}>{children}</div>
);
/** fades + lifts a finished lead-in out over 300ms from `t` (F4: retire, don't dock) */
const useRetire = () => {
  const k = useK();
  return (t: number): React.CSSProperties => {
    const p = EASE(k(t, 300));
    return { opacity: 1 - p, transform: `translateY(${-60 * p}px)` };
  };
};

// ── a founder token: rounded body + round head, both rounded solids (feet at `foot`) ──
export const Person: React.FC<{ x: number; foot: number; ink?: boolean }> = ({ x, foot, ink }) => {
  const front = ink ? G_INK : G_WHITE, side = ink ? "#151515" : "#a5a5a5";
  const bw = 190, bh = 220, hd = 128;
  return (
    <>
      <Puck x={x} y={foot - bh / 2} w={bw} h={bh} d={64} r={`${bw / 2}px ${bw / 2}px 34px 34px`} front={front} side={side} />
      <Puck x={x} y={foot - bh - 14 - hd / 2} w={hd} h={hd} d={64} r="50%" front={front} side={side} />
    </>
  );
};
export const PERSON_H = 220 + 14 + 128;

// ══════════════════════════════════════════════════════════════════════════
// S1 SEED (red). Settled: the white ARIFE block (hero) with the ink €120,000 coin standing on it (support).
// The verb is "share capital": money the founders put in. The coin drops between them; the company rises under it.
// ══════════════════════════════════════════════════════════════════════════
export const SEED = { gy: 1250, fx: [200, 880] as const, coin: 420, coinD: 70, bx: 540, by: 1310, bw: 780, bh: 380, bd: 130 };
export const SEED_CAM = { push: { z: 110, y: -40 }, crane: { z: 0, y: -90 } };
const coinRest = SEED.gy - SEED.coin / 2; //                 on the floor line between the founders
const coinOnBlock = SEED.by - SEED.bh / 2 - SEED.coin / 2; //   standing on the block's top

export const Seed: React.FC<Win & { two: Cued; capital: Cued; share: Cued; and: Cued; rise: Cued; name: Cued }> = ({ from, to, two, capital, share, and, rise, name }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const tT = at(two, 140, from);
  const tC = at(capital, 1850, from, tT + 900);
  const tS = at(share, 4070, from, tC + 900);
  const tA = at(and, 5060, from, tS + 600);
  const tR = at(rise, 5440, from, tA + 250);
  const tN = at(name, 6200, from, tR + 500);
  if (ms > to + 320) return null;
  const S = SEED;
  const pr = sp(tT - 260, 12, 130); //                     the founders drop in from depth together, one overshoot
  const out = EASE(k(tA, 400)); //                         "And …": they step out to the sides, gone (M7)
  const coin = drop(tC - 380, 1300, 380); //               lands ON "120,000"
  const blk = sp(tR - 120, 12, 110); //                    the block rises from below the frame
  const blockDy = lerp(900, 0, blk);
  const blockTop = S.by - S.bh / 2 + blockDy;
  const cy = Math.min(coinRest, blockTop - S.coin / 2); //  the coin rides the block's top once it reaches it
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the two founders */}
      {ms >= tT - 260 && out < 1 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${S.gy}px`, transform: `${z(lerp(-1800, 0, Math.min(1, pr)))}` }}>
          {S.fx.map((x, i) => (
            <div key={i} style={{ ...p3, position: "absolute", inset: 0, transform: `translateX(${(i ? 1 : -1) * 760 * out}px)` }}>
              <Shadow x={x} y={S.gy - 14} w={220} />
              <Person x={x} foot={S.gy} />
            </div>
          ))}
        </div>
      ) : null}
      {/* the ARIFE block */}
      {ms >= tR - 120 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${blockDy}px)` }}>
          <Shadow x={S.bx} y={S.by + S.bh / 2 - 6} w={720} />
          <Puck x={S.bx} y={S.by} w={S.bw} h={S.bh} d={S.bd} r={60} front={G_WHITE} side="#a5a5a5">
            <WType text="ARIFE" t={tN} size={190} color={COLORS.red} />
          </Puck>
        </div>
      ) : null}
      {/* the €120,000 coin */}
      {coin.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${S.bx}px ${cy + S.coin / 2}px`,
          transform: `${z(S.bd / 2 + 20)}translateY(${coin.dy}px) scale(${coin.sx}, ${coin.sy})` }}>
          <Shadow x={S.bx} y={cy + S.coin / 2 - 20} w={300} />
          <Puck x={S.bx} y={cy} w={S.coin} h={S.coin} d={S.coinD} r="50%" front={G_INK} side="#151515">
            <div style={{ width: S.coin - 46, height: S.coin - 46, borderRadius: "50%", boxShadow: "inset 0 0 0 6px rgba(255,255,255,0.12)",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <WType text="€120,000" t={tC} size={74} color={COLORS.paper} />
              <Print t={tS}><div style={label(COLORS.paper, 32)}>SHARE CAPITAL</div></Print>
            </div>
          </Puck>
        </div>
      ) : null}
      <Scatter x={S.bx} y={coinRest + S.coin / 2} t={tC} seed={3} n={6} color={COLORS.paper} zz={S.bd} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2 CITY (ink). Settled: BioNTech's tower + the Arife building on the MAINZ slab (hero) · SEP 1, 2026 (support).
// "founded" → the building springs up out of the ground; "the same city as BioNTech" → the tower rises beside it while
// the Arife building steps right to make room (one move: the step rides the rise, M3).
// These seats return in chunk 2 (K2 callback): export them.
// ══════════════════════════════════════════════════════════════════════════
export const CITY = {
  slab: { x: 540, y: 1430, w: 1000, h: 130, d: 160 },
  arife: { x0: 540, x: 770, w: 300, h: 500 },
  bnt: { x: 330, w: 360, h: 760 },
  namesY: [300, 410] as const, dateY: 470,
};
export const CITY_CAM = { pull: { z: -130, y: -30 } };
const slabTop = CITY.slab.y - CITY.slab.h / 2;

/** a building: a tall rounded solid with its name on top and a window grid under it */
export const Building: React.FC<{ x: number; base: number; w: number; h: number; name: React.ReactNode; rows: number; ink?: boolean }> = ({ x, base, w, h, name, rows, ink }) => {
  const win = ink ? "rgba(255,255,255,0.16)" : "rgba(0,0,0,0.10)";
  return (
    <Puck x={x} y={base - h / 2} w={w} h={h} d={110} r={34} front={ink ? G_INK : G_WHITE} side={ink ? "#151515" : "#a5a5a5"}>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 40, gap: 30 }}>
        {name}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 56px)", gap: 22 }}>
          {Array.from({ length: rows * 3 }, (_, i) => <div key={i} style={{ width: 56, height: 56, borderRadius: 14, background: win }} />)}
        </div>
      </div>
    </Puck>
  );
};

export const City: React.FC<Win & { ugur: Cued; ozlem: Cued; founded: Cued; arife: Cued; date: Cued; mainz: Cued; same: Cued }> = ({
  from, to, ugur, ozlem, founded, arife, date, mainz, same,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const k = useK();
  const retire = useRetire();
  const tU = at(ugur, 7590, from);
  const tO = at(ozlem, 8450, from, tU + 400);
  const tF = at(founded, 9310, from, tO + 500);
  const tA = at(arife, 10030, from, tF + 500);
  const tD = at(date, 11270, from, tA + 600);
  const tM = at(mainz, 13650, from, tD + 800);
  const tB = at(same, 14640, from, tM + 600);
  if (ms > to + 320) return null;
  const C = CITY;
  const slabIn = sp(tF - 360, 12, 120); //                  the ground slab springs in from depth just before "founded"
  const up = sp(tF - 50, 11, 120); //                      the Arife building springs up out of the ground
  const tower = sp(tB - 200, 11, 110); //                   BioNTech's tower rises; Arife steps right with it
  const ax = lerp(C.arife.x0, C.arife.x, EASE(k(tB - 200, 700)));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the founders' names: lead-in lines, retire as the building rises (F4) */}
      <div style={{ ...abs(0, 0), width: 1080, height: 1920, ...retire(tF - 150) }}>
        <Centre y={C.namesY[0]}><LineDrop text="UĞUR ŞAHIN" t={tU} size={92} color={COLORS.paper} /></Centre>
        <Centre y={C.namesY[1]}><LineDrop text="ÖZLEM TÜRECI" t={tO} size={92} color={COLORS.paper} /></Centre>
      </div>
      {/* buildings: behind the slab, so they rise out of the ground */}
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(-60) }}>
        {ms >= tB - 200 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(C.bnt.h + 120, 0, tower)}px)` }}>
            <Building x={C.bnt.x} base={slabTop + 20} w={C.bnt.w} h={C.bnt.h} rows={6} ink={false}
              name={<div style={line(64, COLORS.ink)}>BIONTECH</div>} />
          </div>
        ) : null}
        {ms >= tF - 50 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(C.arife.h + 120, 0, up)}px)` }}>
            <Building x={ax} base={slabTop + 20} w={C.arife.w} h={C.arife.h} rows={3}
              name={<Print t={tA}><div style={line(60, COLORS.red)}>ARIFE SE</div></Print>} />
          </div>
        ) : null}
      </div>
      {/* the ground slab: MAINZ prints on its face on "in Mainz" */}
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${C.slab.y}px`, transform: z(lerp(-1600, 0, Math.min(1, slabIn))), opacity: ms >= tF - 360 ? 1 : 0 }}>
        <Puck x={C.slab.x} y={C.slab.y} w={C.slab.w} h={C.slab.h} d={C.slab.d} r={40} front={G_INK} side="#111">
          <Print t={tM}><div style={line(76, COLORS.paper)}>MAINZ</div></Print>
        </Puck>
      </div>
      <Centre y={C.dateY}><LineDrop text="SEP 1, 2026" t={tD} size={84} color={COLORS.paper} /></Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3 SEAT (red). Settled: the BioNTech CEO chair with Oelkers in it (hero) · GUIDO OELKERS / FROM SOBI · FEB 1, 2027.
// The chair is drawn in SIDE view (backrest, seat, post, base) so it reads as a chair without its label (E3).
// "leave" → both founders hop out to the left, gone; "takes the CEO seat" → the ink figure jumps into the seat.
// ══════════════════════════════════════════════════════════════════════════
export const CHAIR = { floor: 1500, backX: 400, backW: 120, backH: 470, seatX: 570, seatW: 420, seatH: 62, seatY: 1170, postH: 250, baseW: 380,
  standX: 880, guidoX0: 1400, plateY: [290, 400] as const, endY: 330, dateY: 1560 };
export const CHAIR_CAM = { push: { z: 120, y: -90 } };
const seatTop = CHAIR.seatY - CHAIR.seatH / 2;

const Chair: React.FC = () => {
  const C = CHAIR;
  return (
    <>
      <Shadow x={C.seatX} y={C.floor - 20} w={460} />
      <Puck x={C.seatX} y={C.floor - 26} w={C.baseW} h={52} d={90} r={26} front={G_WHITE} side="#a5a5a5" />
      <Puck x={C.seatX} y={C.seatY + C.seatH / 2 + C.postH / 2} w={50} h={C.postH} d={50} r={20} front={G_WHITE} side="#a5a5a5" />
      <Puck x={C.backX} y={seatTop - C.backH / 2 + 30} w={C.backW} h={C.backH} d={90} r={48} front={G_WHITE} side="#a5a5a5">
        <div style={{ position: "absolute", top: 60, ...line(46, COLORS.ink) }}>CEO</div>
      </Puck>
      <Puck x={C.seatX} y={C.seatY} w={C.seatW} h={C.seatH} d={120} r={30} front={G_WHITE} side="#a5a5a5">
        <div style={label(COLORS.ink, 30)}>BIONTECH</div>
      </Puck>
    </>
  );
};

export const Seat: React.FC<Win & { they: Cued; leave: Cued; end: Cued; guido: Cued; sobi: Cued; seat: Cued; feb: Cued }> = ({
  from, to, they, leave, end, guido, sobi, seat, feb,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const retire = useRetire();
  const tT = at(they, 16720, from);
  const tL = at(leave, 17530, from, tT + 500);
  const tE = at(end, 18720, from, tL + 700);
  const tG = at(guido, 20470, from, tE + 900);
  const tSo = at(sobi, 21590, from, tG + 600);
  const tSe = at(seat, 22850, from, tSo + 600);
  const tF = at(feb, 23410, from, tSe + 400);
  if (ms > to + 320) return null;
  const C = CHAIR;
  const g = sp(tT - 300, 12, 120); //                       chair + founders spring in from depth as one group
  // "leave": both founders hop out to the left in an arc, the seated one first (one move, 120ms stagger)
  const hop = (d: number) => clamp01(k(tL + d, 640));
  const hopX = (p: number) => -1500 * EASE(p), hopY = (p: number) => -260 * Math.sin(Math.PI * Math.min(1, p * 1.3));
  // Oelkers walks in from the right on his name, then jumps into the seat on "seat" (lands ON the word)
  const walk = sp(tG - 100, 13, 110);
  const jumpT0 = tSe - 480;
  const jp = clamp01(k(jumpT0, 480));
  const gx = jp > 0 ? lerp(C.standX, C.seatX, EASE(jp)) : lerp(C.guidoX0, C.standX, walk);
  const gFoot = jp > 0 ? lerp(C.floor, seatTop, jp) - 300 * Math.sin(Math.PI * jp) : C.floor;
  const land = drop(tSe, 0, 1); //                          a squash on landing (h=0: no fall, only the springy squash)
  const sx = jp >= 1 ? land.sx : 1, sy = jp >= 1 ? land.sy : 1;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...abs(0, 0), width: 1080, height: 1920, ...retire(tG - 300) }}>
        <Centre y={C.endY}><LineDrop text="BY END OF 2026" t={tE} size={92} color={COLORS.paper} /></Centre>
      </div>
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${C.floor}px`, transform: z(lerp(-1800, 0, Math.min(1, g))) }}>
        <Chair />
        {/* Şahin seated, Türeci standing beside: both hop out on "leave" */}
        {hop(0) < 1 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(70)}translate(${hopX(hop(0))}px, ${hopY(hop(0))}px)` }}>
            <Person x={C.seatX + 30} foot={seatTop} />
          </div>
        ) : null}
        {hop(120) < 1 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `translate(${hopX(hop(120))}px, ${hopY(hop(120))}px)` }}>
            <Shadow x={C.standX} y={C.floor - 16} w={220} />
            <Person x={C.standX} foot={C.floor} />
          </div>
        ) : null}
      </div>
      {/* Oelkers */}
      {ms >= tG - 100 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${gx}px ${gFoot}px`, transform: `${z(70)}scale(${sx}, ${sy})` }}>
          {jp <= 0 ? <Shadow x={gx} y={C.floor - 16} w={220} /> : null}
          <Person x={gx + (jp >= 1 ? 30 : 0) * 0} foot={gFoot} ink />
        </div>
      ) : null}
      <Scatter x={C.seatX} y={seatTop} t={tSe} seed={5} n={6} color={COLORS.paper} zz={120} />
      {/* name plate: one support, two rows */}
      <Centre y={C.plateY[0]}><LineDrop text="GUIDO OELKERS" t={tG} size={88} color={COLORS.paper} /></Centre>
      <Centre y={C.plateY[1]}><Print t={tSo}><div style={line(56, COLORS.ink)}>FROM SOBI</div></Print></Centre>
      <Centre y={C.dateY}><LineDrop text="FEB 1, 2027" t={tF} size={84} color={COLORS.paper} /></Centre>
    </AbsoluteFill>
  );
};
