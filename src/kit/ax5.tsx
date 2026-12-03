// KIT · ax5 — chunk 5 (1:18.9–1:51.5): S14 the needle swings past the IVIg bar, S15 the drug hops up from "no worse" to "better",
// S16 a patient-filled scale slides 10.56 points, S17 strength rises within a week and holds to week 24, S18 three pawns leave the board.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win } from "./ax";
import { DrugVial } from "./ax1";
void DrugVial;
import { GAUGE, Gauge } from "./ax2";
import { Pawn, seatXY, Stands, STANDS } from "./ax4";

// S14 ─ "It cleared that bar easily. Grip strength improved by 18.82 kilopascals more than on IVIg."
export const Cleared: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tCl = c("cleared", from), tMore = c("18.82", from);
  const val = lerp(0.04, 0.86, Math.min(1.06, sp(tCl + 250, 8, 150))); // passes the bar, lands near "easily."
  return (
    <Scene from={from} to={to}>
      <Layer zz={30}><Gauge val={val} mark={0.5} plate="" /></Layer>
      <div style={{ ...abs(GAUGE.x - 200, GAUGE.y - GAUGE.r - 110), width: 400, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "6px 22px", borderRadius: 14, background: COLORS.paper }}><div style={label(COLORS.ink, 44)}>IVIg</div></div>
      </div>
      <div style={{ ...abs(140, 360), width: 820, display: "flex", flexDirection: "column", gap: 16 }}>
        <Pop t={tMore}><div style={label(COLORS.paper, 84)}>grip +18.82 kPa vs IVIg</div></Pop>
      </div>
    </Scene>
  );
};

// S15 ─ "Then came the tests that asked whether it was better. It was better on grip, measured a second way."
// two grip bars in lanes: IVIg's ink bar sets the line; the new drug's red bar rises past it into the better zone, landing on "better."
const BR = { floor: 820, w: 260, ivX: 1180, dX: 760, ivH: 360, dH: 520 };
export const BarsPast: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tTests = c("tests", from), tBetter = c("better.", from), tGrip = c("grip,", from);
  const rise = Math.min(1.05, sp(tBetter - 420, 9, 150));
  const dH = lerp(BR.ivH * 0.9, BR.dH, rise);
  const lineY = BR.floor - BR.ivH;
  const zone = EASE(k(tBetter, 300));
  return (
    <Scene from={from} to={to}>
      <Fall t={tTests} x={960} floor={BR.floor} h={900} dust="#9a9a9a">
        <Layer zz={20}>
          <div style={shadow(960, BR.floor + 8, 900, 0.4)} />
          <Puck x={BR.ivX} y={BR.floor - BR.ivH / 2} w={BR.w} h={BR.ivH} d={160} r={22} front={G_INK} side={SIDE_I}><div style={{ ...label(COLORS.paper, 54), marginTop: BR.ivH - 110 }}>IVIg</div></Puck>
          <Puck x={BR.dX} y={BR.floor - dH / 2} w={BR.w} h={dH} d={160} r={22} front={G_RED} side={DARK}><div style={{ ...label(COLORS.paper, 46), marginTop: dH - 110 }}>new drug</div></Puck>
          <div style={{ ...abs(540, lineY - 3), width: 840, height: 0, borderTop: "6px dashed #2a2a2a", transform: "translateZ(90px)" }} />
          {/* the gap: a solid ink bracket from IVIg's line up to the drug bar's top */}
          <div style={{ ...abs(BR.dX + BR.w / 2 + 40, BR.floor - dH), width: 26, height: Math.max(0, dH - BR.ivH), borderTop: "8px solid #2a2a2a", borderBottom: "8px solid #2a2a2a", borderRight: "8px solid #2a2a2a", borderRadius: "0 8px 8px 0", opacity: zone, transform: "translateZ(90px)" }} />
        </Layer>
      </Fall>
      <div style={{ ...abs(0, 150), width: 1920, display: "flex", justifyContent: "center" }}><Pop t={tGrip}><div style={label(COLORS.ink, 54)}>better on grip, measured a second way</div></Pop></div>
    </Scene>
  );
};

// S16 ─ "It was better by 10.56 points on a disability scale that patients fill in themselves."
const CB = { x: 960, y: 560, w: 760, h: 760 };
export const Clipboard: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tFig = c("10.56", from), tPts = c("points", from), tFill = c("fill", from);
  const slide = Math.min(1.04, sp(tFig, 9, 150));
  const tick = EASE_IO(k(tFill, 380));
  const TX = 140, TW = 480, m0 = 0.32, m1 = 0.72; // marker moves right along the scale
  const mx = TX + TW * lerp(m0, m1, slide);
  return (
    <Scene from={from} to={to}>
      <Fall t={from} x={CB.x} floor={CB.y + CB.h / 2} h={900} dust={COLORS.paper}>
        <Layer zz={30}>
          <div style={shadow(CB.x, CB.y + CB.h / 2 + 6, CB.w * 1.05, 0.45)} />
          <Puck x={CB.x} y={CB.y} w={CB.w} h={CB.h} d={50} r={34} front="linear-gradient(155deg,#d9b98a,#b89363)" side="#8a6a40" />
          <Puck x={CB.x} y={CB.y + 30} w={CB.w - 80} h={CB.h - 110} d={10} r={14} front={G_WHITE} side="#bdbdbd" style={{ transform: "translateZ(30px)" }}>
            <div style={{ position: "relative", width: CB.w - 80, height: CB.h - 110 }}>
              <div style={{ ...abs(0, 60), width: CB.w - 80, display: "flex", justifyContent: "center", alignItems: "center", gap: 20 }}>
                <div style={{ width: 60, height: 60, borderRadius: 12, border: "6px solid #2a2a2a", position: "relative" }}>
                  <svg width={60} height={60} viewBox="0 0 64 64" style={{ position: "absolute", left: -6, top: -6 }}>
                    <path d="M12 34 L27 48 L54 14" fill="none" stroke={COLORS.accent} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={70} strokeDashoffset={70 * (1 - tick)} />
                  </svg>
                </div>
                <div style={label(COLORS.ink, 38)}>patient-filled disability scale</div>
              </div>
              <div style={{ ...abs(TX, 250), width: TW, height: 18, borderRadius: 9, background: "#d6d6d6" }} />
              {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ ...abs(TX + (TW * i) / 10 - 2, 238), width: 4, height: 42, borderRadius: 2, background: "#9a9a9a" }} />)}
              <div style={{ ...abs(TX + TW * m0, 250), width: Math.max(0, mx - (TX + TW * m0)), height: 18, borderRadius: 9, background: COLORS.accent }} />
              <div style={{ ...abs(mx - 26, 233), width: 52, height: 52, borderRadius: "50%", background: COLORS.accent, boxShadow: "0 4px 0 rgba(0,0,0,0.25)" }} />
              <div style={{ ...abs(0, 330), width: CB.w - 80, display: "flex", justifyContent: "center" }}><Pop t={tPts}><div style={label(COLORS.ink, 54)}>10.56 points better than IVIg</div></Pop></div>
            </div>
          </Puck>
          <Puck x={CB.x} y={CB.y - CB.h / 2 + 10} w={240} h={70} d={40} r={16} front="linear-gradient(180deg,#e8e8e8,#9a9a9a)" side="#6a6a6a" style={{ transform: "translateZ(40px)" }} />
        </Layer>
      </Fall>
      {ms < 0 ? <div>{clamp01(0)}</div> : null}
    </Scene>
  );
};

// S17 ─ "Argenx says the gains showed up within a week and held for all 24 weeks."
const HC = { x: 300, y: 260, w: 1320, h: 460 };
const holdY = (t: number) => HC.y + HC.h * (1 - (t < 1 / 24 ? lerp(0.2, 0.74, EASE(t * 24)) : 0.74 + 0.06 * (t - 1 / 24))); // rise in week 1, then holds
let HLEN = 0;
const HPATH = (() => {
  const pts: string[] = [];
  let px = 0, py = 0;
  for (let j = 0; j <= 240; j++) {
    const t = j / 240, x = HC.x + HC.w * t, y = holdY(t);
    if (j) HLEN += Math.hypot(x - px, y - py);
    px = x; py = y;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${pts.join("L")}`;
})();
const W1 = 0.25; // share of the path length covered by the week-1 rise (steep)
export const Holds: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tWithin = c("within", from), tWeek = c("a week", from), tHeld = c("held", from), tFor = c("for all", from);
  const draw = lerp(0, W1, EASE_IO(k(tWithin, 300))) + (1 - W1) * EASE_IO(k(tHeld, 500));
  const len = HLEN + 4;
  const ribbon = (stroke: string, w: number) => (
    <path d={HPATH} fill="none" stroke={stroke} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
  );
  return (
    <Scene from={from} to={to}>
      <Fall t={from} x={960} floor={HC.y + HC.h} h={700} dust={COLORS.paper}>
        <Layer zz={10}>
          <div style={{ ...abs(HC.x, HC.y + HC.h), width: HC.w, height: 8, borderRadius: 4, background: "rgba(255,255,255,0.7)" }} />
          <div style={{ ...abs(HC.x - 8, HC.y), width: 8, height: HC.h + 8, borderRadius: 4, background: "rgba(255,255,255,0.7)" }} />
          {Array.from({ length: 25 }, (_, i) => <div key={i} style={{ ...abs(HC.x + (HC.w * i) / 24 - 2, HC.y + HC.h + 8), width: 4, height: i % 4 === 0 ? 26 : 14, background: "rgba(255,255,255,0.7)" }} />)}
        </Layer>
      </Fall>
      <Layer zz={6}><svg width={1920} height={1080} style={{ position: "absolute", inset: 0, transform: "translate(8px, 14px)", filter: "blur(6px)" }}>{ribbon("rgba(0,0,0,0.25)", 18)}</svg></Layer>
      <Layer zz={34}><svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>{ribbon(COLORS.paper, 14)}</svg></Layer>
      <div style={{ ...abs(HC.x + 70, holdY(0.05) + 40), width: 700 }}><Pop t={tWeek}><div style={label(COLORS.paper, 46)}>argenx: gains within a week</div></Pop></div>
      <div style={{ ...abs(HC.x + HC.w - 700, holdY(1) + 40), width: 700, display: "flex", justifyContent: "flex-end" }}><Pop t={tFor}><div style={label(COLORS.ink, 46)}>held through week 24</div></Pop></div>
    </Scene>
  );
};

// S18 ─ "Only three of the 154 patients stopped treatment. Most side effects were mild to moderate."  (S10's stands, callback)
const LEAVERS = [23, 80, 129];
const SHIFT = -300;
export const Leavers: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tThree = c("three", from), tStop = c("stopped", from), tTreat = c("treatment.", from), tMild = c("mild", from);
  const out = EASE_IO(k(tStop, 500));
  return (
    <Scene from={from} to={to}>
      <Fall t={from} x={STANDS.x + SHIFT} floor={STANDS.front} h={800} dust="#9a9a9a">
        <Layer zz={20} style={{ transform: `translateX(${SHIFT}px)` }}>
          <Stands dark seat={(i) => {
            const [x, y, sc] = seatXY(i);
            const li = LEAVERS.indexOf(i);
            if (li < 0) return <Pawn key={i} x={x} y={y} s={sc} color="#e8e8e8" />;
            const tx = STANDS.x + STANDS.w / 2 + 120 + li * 90, ty = 520;
            return <Pawn key={i} x={lerp(x, tx, out)} y={lerp(y, ty, out) - 140 * Math.sin(Math.PI * out)} color={ms >= tThree ? COLORS.accent : "#e8e8e8"} s={lerp(sc, 1.8, out)} />;
          }} />
        </Layer>
      </Fall>
      <div style={{ ...abs(1150, 600), width: 720, display: "flex", flexDirection: "column", gap: 14 }}>
        <Pop t={tTreat}><div style={label(COLORS.ink, 58)}>3 of 154 discontinued</div></Pop>
        <Pop t={tMild}><div style={label("#6a6a6a", 38)}>most side effects mild to moderate</div></Pop>
      </div>
    </Scene>
  );
};
void G_RED; void G_WHITE; void SIDE_W;
