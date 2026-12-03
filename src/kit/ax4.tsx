// KIT · ax4 — chunk 4 (0:55.7–1:18.9): S10 154 patients pour onto the trial board, S11 two in three, S12 active + dummy labels go blank,
// S13 the grip gauge returns (S5 seats) and the "no worse than IVIg" bar drops onto its dial.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win } from "./ax";
import { DrugVial, IVBag } from "./ax1";
import { GAUGE, Gauge } from "./ax2";

// ═ the trial stands: 154 patients seated on 11 tiers of 14 (S18 returns to these seats)
export const STANDS = { x: 960, cols: 14, rows: 11, sx: 56, front: 900, rise: 52, w: 880, dx: 0 };
const tierTop = (r: number) => STANDS.front - (r + 1) * STANDS.rise;
const tierS = (r: number) => 1 - r * 0.035; // back rows sit further away: narrower, smaller pawns
export const seatXY = (i: number) => {
  const col = i % STANDS.cols, row = Math.floor(i / STANDS.cols), sc = tierS(row);
  return [STANDS.x + (col - (STANDS.cols - 1) / 2) * STANDS.sx * sc, tierTop(row) + 6, sc] as const;
};
export const Pawn: React.FC<{ x: number; y: number; color?: string; s?: number; o?: number }> = ({ x, y, color = "#3a3a3a", s = 1, o = 1 }) => (
  // (x, y) = the pawn's feet
  <div style={{ ...abs(x - 14 * s, y - 40 * s), width: 28 * s, height: 40 * s, opacity: o }}>
    <div style={{ position: "absolute", left: 7 * s, top: 0, width: 14 * s, height: 14 * s, borderRadius: "50%", background: color }} />
    <div style={{ position: "absolute", left: 0, top: 16 * s, width: 28 * s, height: 22 * s, borderRadius: `${14 * s}px ${14 * s}px ${5 * s}px ${5 * s}px`, background: color }} />
  </div>
);
/** stepped stands (bleachers), back tier first; each riser its own shade with a lit tread; seat(i) renders seat i */
export const Stands: React.FC<{ seat: (i: number) => React.ReactNode; dark?: boolean }> = ({ seat, dark = false }) => (
  <>
    <div style={shadow(STANDS.x, STANDS.front + 6, STANDS.w * 1.05, 0.45)} />
    {Array.from({ length: STANDS.rows }, (_, k) => {
      const r = STANDS.rows - 1 - k, top = tierTop(r), w = STANDS.w * tierS(r);
      const odd = r % 2 === 1;
      const front = dark ? (odd ? "linear-gradient(180deg,#4a4a4a,#2a2a2a)" : "linear-gradient(180deg,#3a3a3a,#1c1c1c)") : odd ? "linear-gradient(180deg,#e4e4e4,#c4c4c4)" : "linear-gradient(180deg,#f6f6f6,#d6d6d6)";
      return (
        <React.Fragment key={r}>
          <Puck x={STANDS.x} y={top + STANDS.rise / 2 + 4} w={w} h={STANDS.rise - 8} d={90} r={10} front={front} side={dark ? "#111" : "#9a9a9a"} />
          <div style={{ ...abs(STANDS.x - w / 2, top - 4), width: w, height: 8, borderRadius: 4, background: dark ? "#6a6a6a" : "#ffffff", transform: "translateZ(46px)" }} />
          <div style={{ position: "absolute", inset: 0, transform: "translateZ(50px)" }}>{Array.from({ length: STANDS.cols }, (_, cI) => seat(r * STANDS.cols + cI))}</div>
        </React.Fragment>
      );
    })}
  </>
);

// S10 ─ "The trial is called EMPASSION. It enrolled 154 adults."
export const Enrolled: React.FC<Win> = ({ from, to }) => {
  const { ms } = useVx();
  const tCalled = c("called", from), tEnr = c("enrolled", from), t154 = c("154", from);
  const POUR = 600;
  return (
    <Scene from={from} to={to}>
      <Say y={150} t={tCalled} text="EMPASSION trial" size={64} color={COLORS.paper} />
      <Fall t={from + 300} x={STANDS.x} floor={STANDS.front} h={900} dust={COLORS.paper}>
        <Layer zz={20}>
          <Stands seat={(i) => {
            const t0 = tEnr + (POUR * i) / 154;
            if (ms < t0) return null;
            const p = EASE(clamp01((ms - t0) / 140));
            const [x, y, sc] = seatXY(i);
            return <Pawn key={i} x={x} y={y - 60 * (1 - p)} o={p} s={sc} color="#2a2a2a" />;
          }} />
        </Layer>
      </Fall>
      <div style={{ ...abs(STANDS.x + STANDS.w / 2 + 50, 520), width: 400 }}>
        <Pop t={t154}><div style={label(COLORS.paper, 96)}>154</div></Pop>
        <Pop t={t154}><div style={label("rgba(255,255,255,0.72)", 44)}>adults</div></Pop>
      </div>
    </Scene>
  );
};

// S11 ─ "Two in three got empasiprubart, the rest got IVIg."
const TrioPawn: React.FC<{ x: number; floor: number; front: string; side: string }> = ({ x, floor, front, side }) => (
  <>
    <div style={shadow(x, floor + 4, 220, 0.3)} />
    <Puck x={x} y={floor - 110} w={200} h={220} d={110} r="100px 100px 36px 36px" front={front} side={side} />
    <Puck x={x} y={floor - 290} w={130} h={130} d={110} r="50%" front={front} side={side} />
  </>
);
export const TwoInThree: React.FC<Win> = ({ from, to }) => {
  const { ms } = useVx();
  // F6: the last move lands on "the rest" so it holds ~1s before the wipe
  const tTwo = c("Two in three", from), tEmp = c("empasiprubart,", from), tRest = c("the rest", from) - 40;
  const FLOOR = 700, xs = [640, 900, 1260];
  const red = (i: number) => i < 2 && ms >= tEmp;
  const ink = (i: number) => i === 2 && ms >= tRest;
  return (
    <Scene from={from} to={to}>
      {xs.map((x, i) => (
        <Fall key={i} t={tTwo + i * 110} x={x} floor={FLOOR} h={800} dust="#9a9a9a">
          <Layer zz={30}><TrioPawn x={x} floor={FLOOR} front={red(i) ? G_RED : ink(i) ? G_INK : G_STONE} side={red(i) ? DARK : ink(i) ? SIDE_I : SIDE_W} /></Layer>
        </Fall>
      ))}
      {/* the S1 objects return: the drug's vial lands in front of the pair, the IVIg bag is lowered beside the third */}
      <Fall t={tEmp - 200} x={360} floor={FLOOR} h={800} dust="#9a9a9a">
        <Layer zz={50}><div style={shadow(360, FLOOR + 4, 260, 0.4)} /><DrugVial x={360} base={FLOOR} name="empasiprubart" s={1.1} size={24} /></Layer>
      </Fall>
      <Fall t={tRest - 200} x={1520} floor={760} h={700}>
        <Layer zz={40}>
          <div style={{ ...abs(1516, -900), width: 8, height: 900 + 760 - 46 - 280 - 44 + 10, background: "#bdbdbd", borderRadius: 4 }} />
          <IVBag x={1520} base={760} s={1} />
        </Layer>
      </Fall>
    </Scene>
  );
};

// S12 ─ "Every patient received both an active drug and a dummy, so no one could tell which arm they were in."
const Tag: React.FC<{ x: number; y: number; text: string; flip: number }> = ({ x, y, text, flip }) => {
  // sits on the object's label panel; flips about its vertical axis, the back face shows "?"
  const back = flip > 0.5;
  const rot = back ? lerp(-90, 0, (flip - 0.5) * 2) : lerp(0, 90, flip * 2);
  return (
    <div style={{ ...abs(x - 100, y - 36), width: 200, height: 72, borderRadius: 14, background: back ? COLORS.paper : COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center",
      transform: `rotateY(${rot}deg)`, boxShadow: "0 3px 0 rgba(0,0,0,0.25)" }}>
      <div style={label(back ? COLORS.ink : COLORS.paper, 40)}>{back ? "?" : text}</div>
    </div>
  );
};
export const Masked: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tEvery = c("Every patient", from), tBoth = c("both", from), tActive = c("active drug", from), tDummy = c("dummy,", from), tTell = c("tell", from);
  const flip = EASE_IO(k(tTell - 250, 600));
  const FLOOR = 840, VX = 700, BX = 1220, TOP = 390, VS = 0.9, BS = 0.85;
  const vTag = TOP - 240 * VS + 70 * VS + 40 * VS, bTag = TOP - 46 * BS - 280 * BS + 0.2 * 280 * BS + 32 * BS;
  const tube = EASE_IO(k(tBoth + 250, 400));
  // tubes: vial bottom and bag port -> a Y joint -> one line into the patient's arm
  const J = { x: 960, y: 470 }, ARM = { x: 1048, y: 720 };
  const vTube = `M ${VX} ${TOP + 24} C ${VX} ${J.y}, ${J.x - 120} ${J.y}, ${J.x} ${J.y}`;
  const bTube = `M ${BX} ${TOP} C ${BX} ${J.y}, ${J.x + 120} ${J.y}, ${J.x} ${J.y}`;
  const aTube = `M ${J.x} ${J.y} C ${J.x + 150} ${J.y}, ${ARM.x + 40} ${ARM.y - 150}, ${ARM.x} ${ARM.y}`;
  const dash = (d: number) => ({ strokeDasharray: d, strokeDashoffset: d * (1 - tube) });
  return (
    <Scene from={from} to={to}>
      <Fall t={tEvery} x={960} floor={FLOOR} h={800} dust={COLORS.paper}><Layer zz={30}><TrioPawn x={960} floor={FLOOR} front={G_STONE} side={SIDE_W} /></Layer></Fall>
      <Layer zz={25}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d={vTube} fill="none" stroke="#cfcfcf" strokeWidth={10} strokeLinecap="round" style={dash(420)} />
          <path d={bTube} fill="none" stroke="#cfcfcf" strokeWidth={10} strokeLinecap="round" style={dash(420)} />
          <path d={aTube} fill="none" stroke="#cfcfcf" strokeWidth={12} strokeLinecap="round" style={dash(200)} />
          {tube > 0.95 ? <circle cx={J.x} cy={J.y} r={14} fill="#cfcfcf" /> : null}
        </svg>
      </Layer>
      <Fall t={tBoth - 200} x={VX} floor={TOP} h={700}>
        <Layer zz={30}>
          <Puck x={VX} y={TOP + 12} w={260} h={24} d={80} r={10} front="linear-gradient(180deg,#e8e8e8,#9a9a9a)" side="#6a6a6a" />
          <DrugVial x={VX} base={TOP} name="" s={VS} />
        </Layer>
      </Fall>
      <Fall t={tBoth} x={BX} floor={TOP} h={700}>
        <Layer zz={30}>
          <div style={{ ...abs(BX - 4, -900), width: 8, height: 900 + TOP - 46 * BS - 280 * BS - 44 * BS + 10, background: "#bdbdbd", borderRadius: 4 }} />
          <IVBag x={BX} base={TOP} name="" s={BS} />
        </Layer>
      </Fall>
      <Layer zz={70}>
        {ms >= tActive ? <Pop t={tActive}><Tag x={VX} y={vTag} text="active" flip={flip} /></Pop> : null}
        {ms >= tDummy ? <Pop t={tDummy}><Tag x={BX} y={bTag} text="dummy" flip={flip} /></Pop> : null}
      </Layer>
      <div style={{ ...abs(0, 905), width: 1920, display: "flex", justifyContent: "center" }}><Pop t={tTell + 450}><div style={label("rgba(255,255,255,0.72)", 40)}>blinded, double-dummy</div></Pop></div>
    </Scene>
  );
};

// S13 ─ "The main goal was narrow: show that grip strength after 24 weeks was no worse than on IVIg."
export const IVIG_LEVEL = 0.5;
export const SetBar: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tGoal = c("goal", from), tWeeks = c("24 weeks", from), tNo = c("no worse", from);
  const markQ = EASE(k(tNo, 420));
  return (
    <Scene from={from} to={to}>
      <Fall t={tGoal} x={GAUGE.x} floor={GAUGE.y + GAUGE.r + 300} h={900} dust={COLORS.paper}>
        <Layer zz={30}><Gauge val={0} needle={false} mark={IVIG_LEVEL} markQ={markQ} /></Layer>
      </Fall>
      {/* the bar's tag: what the mark is (the needle below it is just "not yet measured") */}
      <div style={{ ...abs(GAUGE.x - 200, GAUGE.y - GAUGE.r - 110), width: 400, display: "flex", justifyContent: "center" }}>
        <Pop t={tNo + 260}><div style={{ padding: "6px 22px", borderRadius: 14, background: COLORS.ink }}><div style={label(COLORS.paper, 44)}>IVIg</div></div></Pop>
      </div>
      <div style={{ ...abs(140, 330), width: 760, display: "flex", flexDirection: "column", gap: 18 }}>
        <Pop t={tWeeks}><div style={label(COLORS.paper, 64)}>main goal · week 24</div></Pop>
      </div>
    </Scene>
  );
};
void G_INK; void G_RED; void lerp;
