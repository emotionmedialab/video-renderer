// KIT · sg1 — chunk 1 (0:00–0:15.6): S1 the FDA hatch spits the carton back, S2 the coin rolls to F2G's door,
// S3 the rail and the one blank TRIAL block (spine: S12 returns to the same seats).
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win , Pop } from "./sg";

import { KType, Scatter } from "./v2style";

// ═ the FDA booth: a white kiosk with an ink sign header and a framed hatch at counter level; S11, S15 return to these seats
export const FDA = { x: 1390, floor: 790, w: 440, h: 430, hatchY: 700, hatchW: 280, hatchH: 170 };
export const Booth: React.FC<{ shut?: number; rows?: [string, number][]; shutFront?: string }> = ({ shut = 0, rows = [["Sent back", 40], ["2023", 34]], shutFront = G_RED }) => (
  <>
    <div style={shadow(FDA.x, FDA.floor + 6, FDA.w * 1.1, 0.5)} />
    <Puck x={FDA.x} y={FDA.floor - FDA.h / 2} w={FDA.w} h={FDA.h} d={180} r={40} front={G_STONE} side={SIDE_W}>
      <div style={{ position: "relative", width: FDA.w, height: FDA.h }}>
        <div style={{ ...abs(FDA.w / 2 - FDA.hatchW / 2 - 18, FDA.hatchY - (FDA.floor - FDA.h) - FDA.hatchH / 2 - 18), width: FDA.hatchW + 36, height: FDA.hatchH + 36, borderRadius: 30,
          background: "linear-gradient(155deg,#d9d9d9,#a9a9a9)" }} />
        <div style={{ ...abs(FDA.w / 2 - FDA.hatchW / 2, FDA.hatchY - (FDA.floor - FDA.h) - FDA.hatchH / 2), width: FDA.hatchW, height: FDA.hatchH, borderRadius: 18, overflow: "hidden",
          background: "radial-gradient(circle at 50% 70%, #3a3a3a, #0c0c0c)", boxShadow: "inset 0 12px 20px rgba(0,0,0,0.8)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: FDA.hatchH * shut, background: shutFront, overflow: "hidden", display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            {shut >= 1 && rows.length ? <div style={{ paddingBottom: 26 }}><Face rows={rows} color={COLORS.paper} gap={8} /></div> : null}
          </div>
        </div>
      </div>
    </Puck>
    <Puck x={FDA.x} y={FDA.floor - FDA.h - 60} w={FDA.w + 60} h={120} d={200} r={30} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 80)}>FDA</div></Puck>
  </>
);
/** a white drug carton (centre x, bottom y) */
export const Carton: React.FC<{ x: number; base: number; name?: string; w?: number }> = ({ x, base, name = "Drug", w = 230 }) => (
  <Puck x={x} y={base - 70} w={w} h={140} d={120} r={18} front={G_WHITE} side="#9a9a9a">
    <div style={{ position: "relative", width: w, height: 140 }}>
      <div style={{ ...abs(0, 22), width: w, height: 34, background: COLORS.accent }} />
      <div style={{ ...abs(0, 70), width: w, display: "flex", justifyContent: "center" }}><div style={label(COLORS.ink, 34)}>{name}</div></div>
    </div>
  </Puck>
);

// S1 ─ "In 2023, the FDA turned this drug down."  (hook: the year lands first, then counter, carton, booth; the shutter slams and the carton tumbles back)
const S1 = { counterY: 790, cartonX0: 520, cartonIn: 1290, cartonOut: 600 };
export const Hatch: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const t23 = c("2023,", from), tFda = c("FDA", from), tTurn = c("turned", from), tDown = c("down.", from);
  const tSpit = tTurn + 160; // rides the shutter's slam (M3); "down." is too late for the F6 hold
  const slideIn = EASE_IO(k(tFda + 100, tTurn - tFda - 100)); // the carton rides to the hatch once the booth has landed
  const shut = EASE(k(tTurn, 160));
  const spit = sp(tSpit, 13, 210); // shoved back out, skids with one overshoot
  const x = ms < tSpit ? lerp(S1.cartonX0, S1.cartonIn, slideIn) : lerp(S1.cartonIn, S1.cartonOut, spit);
  const tumble = ms < tSpit ? 0 : -16 * Math.sin(Math.PI * clamp01(k(tSpit, 520))); // tips back once as it skids, lands flat
  void tDown;
  return (
    <Scene from={from} to={to}>
      <Layer zz={60}><div style={{ ...abs(150, 150), width: 760 }}><KType text="2023" t={0} size={230} color={COLORS.paper} /></div></Layer>
      <Fall t={380} x={960} floor={S1.counterY + 40} h={500} dust={COLORS.paper}>
        <Puck x={900} y={S1.counterY + 22} w={1300} h={44} d={220} r={22} front={G_INK} side={SIDE_I} />
      </Fall>
      <Fall t={tFda} x={FDA.x} floor={FDA.floor} dust={COLORS.paper}><Booth shut={shut} rows={[["Sent back", 46]]} /></Fall>
      <Fall t={1250} x={S1.cartonX0} floor={S1.counterY} h={600}>
        <Layer zz={20} style={{ transformOrigin: `${S1.cartonX0}px ${S1.counterY}px`, transform: `translateX(${x - S1.cartonX0}px) rotateZ(${tumble}deg)` }}>
          <div style={shadow(S1.cartonX0, S1.counterY + 4, 320, 0.45)} />
          <Carton x={S1.cartonX0} base={S1.counterY} w={300} />
        </Layer>
      </Fall>
      {ms >= tSpit ? <Scatter x={S1.cartonOut - 150} y={S1.counterY - 10} t={tSpit + 160} seed={3} color={COLORS.paper} zz={80} /> : null}
    </Scene>
  );
};

// S2 ─ "This week, Shionogi agreed to pay $800 million upfront for the company that makes it."
export const S2 = { floor: 800, shiX: 470, coinX0: 470, coinMid: 900, coinR: 150, bldX: 1300 };
/** F2G's small building: body + pitched roof + door (centre x, floor y) */
export const Building: React.FC<{ x: number; floor: number; name?: string; s?: number }> = ({ x, floor, name = "F2G", s = 1 }) => {
  const w = 300 * s, h = 250 * s;
  return (
    <>
      <div style={shadow(x, floor + 6, w * 1.2, 0.35)} />
      <Puck x={x} y={floor - h / 2} w={w} h={h} d={170 * s} r={22 * s} front={G_STONE} side={SIDE_W}>
        <div style={{ position: "relative", width: w, height: h }}>
          <div style={{ ...abs(0, 34 * s), width: w, display: "flex", justifyContent: "center" }}><div style={label(COLORS.ink, 54 * s)}>{name}</div></div>
          <div style={{ ...abs(w / 2 - 44 * s, h - 120 * s), width: 88 * s, height: 120 * s, borderRadius: `${30 * s}px ${30 * s}px 0 0`, background: "linear-gradient(180deg,#4a4a4a,#1a1a1a)" }} />
        </div>
      </Puck>
      <Puck x={x} y={floor - h - 40 * s} w={w + 40 * s} h={80 * s} d={190 * s} r={40 * s} front={G_INK} side={SIDE_I} />
    </>
  );
};
export const Coin: React.FC<{ x: number; y: number; r: number; rot?: number; rows: [string, number][]; front?: string; side?: string; color?: string }> = ({
  x, y, r, rot = 0, rows, front = G_RED, side = DARK, color = COLORS.paper,
}) => (
  <Puck x={x} y={y} w={r * 2} h={r * 2} d={44} r="50%" front={front} side={side} style={{ transform: `rotateZ(${rot}deg)` }}>
    <div style={{ width: r * 1.6, height: r * 1.6, borderRadius: "50%", border: `5px solid rgba(255,255,255,0.35)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Face rows={rows} color={color} gap={6} />
    </div>
  </Puck>
);
export const Payment: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tWeek = from + 400, tShi = c("Shionogi", from), tPay = c("$800", from), tUp = c("upfront", from), tCo = c("company", from);
  // "$800": the coin springs up out of Shionogi's block and hangs above it; "company": it hops across and lands FLUSH on F2G's roof (C13)
  const blockH = 340, blockTop = S2.floor - blockH;
  const restY = blockTop - S2.coinR - 16;
  const rise = sp(tPay, 11, 180);
  const hop = k(tCo, 620), hp = EASE_IO(hop);
  const roofTop = S2.floor - 250 - 80;
  const cx = ms < tCo ? S2.shiX : lerp(S2.shiX, S2.bldX, hp);
  const cy = ms < tCo ? lerp(blockTop + S2.coinR, restY, rise) : lerp(restY, roofTop - S2.coinR, hp) - 110 * Math.sin(Math.PI * hp);
  const land = tCo + 620;
  const behind = ms < tPay + 140; // starts behind the block, then sits in front
  return (
    <Scene from={from} to={to}>
      <Fall t={tWeek} x={S2.bldX} floor={S2.floor} dust="#8a8a8a"><Building x={S2.bldX} floor={S2.floor} /></Fall>
      {ms >= tPay ? (
        <Layer zz={behind ? -200 : 30}>
          <Coin x={cx} y={cy} r={S2.coinR} rows={ms >= tUp ? [["$800M", 76], ["upfront", 32]] : [["$800M", 76]]} />
        </Layer>
      ) : null}
      <Fall t={tShi} x={S2.shiX} floor={S2.floor} dust="#8a8a8a" zz={-120}>
        <div style={shadow(S2.shiX, S2.floor + 6, 470, 0.4)} />
        <Puck x={S2.shiX} y={S2.floor - blockH / 2} w={420} h={blockH} d={200} r={50} front={G_INK} side={SIDE_I}><Face rows={[["Shionogi", 62]]} color={COLORS.paper} /></Puck>
      </Fall>
      {ms >= land - 80 ? <Layer zz={52}><Puck x={S2.bldX} y={roofTop - 18} w={150} h={36} d={70} r={18} front={G_INK} side={SIDE_I} /></Layer> : null}
      {ms >= land ? <Scatter x={S2.bldX} y={roofTop} t={land} seed={5} n={6} color="#8a8a8a" zz={80} /> : null}
    </Scene>
  );
};

// ═ the SPINE rail: two halves with a gap; S12 returns to these seats (K2)
export const RAIL = { y: 640, l: [300, 820] as const, r: [1100, 1620] as const, gapX: 960, blockW: 260, blockH: 200, tabX: 560 };
export const RailHalves: React.FC<{ q?: number; crossT?: number; spread?: number }> = ({ q = 1, crossT, spread = 0 }) => (
  <>
    {[RAIL.l, RAIL.r].map(([a, b], i) => (
      <Puck key={i} x={(a + b) / 2} y={RAIL.y + 40} w={b - a} h={80} d={160} r={24} front={G_WHITE} side="#9a9a9a" style={{ transform: `translate(${i ? spread : -spread}px, ${lerp(500, 0, q)}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {i === 0 && crossT !== undefined ? (
            <Pop t={crossT}><svg width={48} height={48} viewBox="0 0 80 80" style={{ display: "block" }}><path d="M14 14 L66 66 M66 14 L14 66" stroke={COLORS.ink} strokeWidth={16} strokeLinecap="round" /></svg></Pop>
          ) : null}
          <div style={label(COLORS.ink, 46)}>{i === 0 ? "2023" : "2026"}</div>
        </div>
      </Puck>
    ))}
  </>
);
export const TrialBlock: React.FC<{ rows: [string, number][]; front?: string; side?: string; color?: string }> = ({ rows, front = G_INK, side = SIDE_I, color = COLORS.paper }) => (
  <Puck x={RAIL.gapX} y={RAIL.y + 80 - RAIL.blockH / 2} w={RAIL.blockW} h={RAIL.blockH} d={170} r={30} front={front} side={side}><Face rows={rows} color={color} gap={8} /></Puck>
);
/** the white olorofim tablet (round, side-on) */
export const Tablet: React.FC<{ x: number; base: number; r?: number; name?: string }> = ({ x, base, r = 95, name = "olorofim" }) => (
  <Puck x={x} y={base - r * 0.55} w={r * 2} h={r * 1.1} d={r * 2} r={r * 0.55} front={G_WHITE} side="#a8a8a8"><div style={label(COLORS.ink, r * 0.34)}>{name}</div></Puck>
);
// S3 ─ "The drug is olorofim. What changed in between is one trial."
export const Cross: React.FC<{ x: number; base: number; color?: string; s?: number }> = ({ x, base, color = COLORS.ink, s = 1 }) => (
  <Puck x={x} y={base - 70 * s} w={140 * s} h={140 * s} d={40} r="50%" front={color === COLORS.ink ? G_INK : G_WHITE} side={color === COLORS.ink ? SIDE_I : "#9a9a9a"}>
    <svg width={80 * s} height={80 * s} viewBox="0 0 80 80"><path d="M14 14 L66 66 M66 14 L14 66" stroke={color === COLORS.ink ? COLORS.paper : COLORS.ink} strokeWidth={14} strokeLinecap="round" /></svg>
  </Puck>
);
export const OneTrial: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tOlo = c("olorofim.", from), tWhat = c("What changed", from), tBetween = c("in between", from), tOne = c("one trial.", from);
  const rail = sp(from + 120, 12, 170);
  // "in between": the two years pull apart and open the gap; "one trial.": the block slams in and they clamp back onto it
  const spread = Math.max(-6, 80 * EASE(k(tBetween, 300)) * (ms < tOne ? 1 : 1 - sp(tOne, 12, 170)));
  return (
    <Scene from={from} to={to}>
      <RailHalves q={rail} crossT={tWhat} spread={spread} />
      <Layer style={{ transform: `translateX(${-spread}px)` }}>
        <Fall t={tOlo} x={RAIL.tabX} floor={RAIL.y} h={700} dust={COLORS.paper}><Layer zz={40}><Tablet x={RAIL.tabX} base={RAIL.y} /></Layer></Fall>
      </Layer>
      <Layer style={{ transform: `translateX(${spread}px)` }}>
        <Fall t={tBetween + 400} x={1360} floor={RAIL.y} h={700} dust={COLORS.paper}>
          <Layer zz={40}><Coin x={1360} y={RAIL.y - 110} r={110} rows={[["$800M", 46]]} front={G_WHITE} side="#9a9a9a" color={COLORS.ink} /></Layer>
        </Fall>
      </Layer>
      <Fall t={tOne} x={RAIL.gapX} floor={RAIL.y + 80} h={800} dust={COLORS.paper}>
        <TrialBlock rows={[["Trial", 60]]} />
      </Fall>
    </Scene>
  );
};
