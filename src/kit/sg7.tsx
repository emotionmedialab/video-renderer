// KIT · sg7 — chunk 7 (2:10.2–end): S21 the OASIS piece hovers over the 2023 letter's socket (our read: unconfirmed, it never seats),
// S22 a ruler of years from 2001 to olorofim, S23 watch lamp 1 swivels on, S24 lamp 2 + the S18 $150M block returns (K2).
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_GREY, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, Pop, type Win } from "./sg";
import { Padlock } from "./sg6";

// S21 ─ "The bet is that OASIS answers the question the 2023 letter asked."  (the OASIS key hovers at the letter's sealed keyhole: our read, it never goes in)
const LET = { x: 860, y: 556, w: 640, h: 440, sealX: 1060, sealY: 636, sealR: 78, desk: 800 };
const OKey: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <>
    <Puck x={x + 150} y={y} w={150} h={150} d={34} r="50%" front={G_WHITE} side="#9a9a9a">
      <div style={{ width: 130, height: 130, borderRadius: "50%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}><div style={label(COLORS.ink, 28)}>OASIS</div><div style={label("#6b6b6b", 14)}>Our read</div></div>
    </Puck>
    <Puck x={x + 20} y={y} w={180} h={30} d={26} r={10} front={G_WHITE} side="#9a9a9a" />
    <Puck x={x - 40} y={y + 24} w={22} h={30} d={26} r={6} front={G_WHITE} side="#9a9a9a" />
    <Puck x={x - 2} y={y + 24} w={22} h={22} d={26} r={6} front={G_WHITE} side="#9a9a9a" />
  </>
);
export const PieceHovers: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tOasis = c("OASIS answers", from);
  const arc = EASE_IO(k(tOasis, 800));
  const bob = arc >= 1 ? -12 * (sp(tOasis + 800, 9, 180) - 1) : 0; // one small settle, then still: it HOVERS
  const hx = LET.sealX + 230, hy = LET.sealY - 120; // tip clears the card's edge by ~40px // off-axis: up and right of the keyhole, a clear gap
  const kx = lerp(1900, hx, arc), ky = lerp(200, hy, arc) - 120 * Math.sin(Math.PI * arc) + bob;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={LET.x} floor={LET.desk + 30} h={700} dust={COLORS.paper}>
        <Puck x={960} y={LET.desk + 22} w={1400} h={44} d={300} r={20} front="linear-gradient(180deg,#5a5a5a,#2a2a2a)" side="#151515" />
        <div style={shadow(LET.x, LET.desk, LET.w * 1.05, 0.5)} />
        <Puck x={LET.x} y={LET.y} w={LET.w} h={LET.h} d={14} r={14} front="linear-gradient(155deg,#ffffff,#f1f1f1 60%,#d4d4d4)" side="#bdbdbd">
          <div style={{ position: "relative", width: LET.w, height: LET.h }}>
            <div style={{ ...abs(44, 44) }}><Face rows={[["FDA · June 2023", 28]]} color="#6b6b6b" /></div>
            <div style={{ ...abs(44, 100), display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
              <div style={label(COLORS.ink, 48)}>More data</div><div style={label(COLORS.ink, 48)}>and analyses</div>
            </div>
            {[0, 1, 2].map((i) => <div key={i} style={{ ...abs(44, 260 + i * 34), width: 220 - i * 40, height: 12, borderRadius: 6, background: "#d9d9d9" }} />)}
          </div>
        </Puck>
        <Layer zz={14}>
          <Puck x={LET.sealX} y={LET.sealY} w={LET.sealR * 2} h={LET.sealR * 2} d={24} r="50%" front={G_RED} side={DARK}>
            <svg width={60} height={80} viewBox="0 0 60 80"><circle cx={30} cy={26} r={18} fill="#2a0a0c" /><path d="M20 36 L40 36 L36 74 L24 74 Z" fill="#2a0a0c" /></svg>
          </Puck>
        </Layer>
      </Fall>
      {arc > 0 ? (
        <Layer zz={130}>
          <div style={shadow(hx - 30, LET.sealY + 40, 220, 0.22 * arc)} />
          <OKey x={kx} y={ky} />
        </Layer>
      ) : null}
    </Scene>
  );
};

// S22 ─ "If it does, Shionogi says olorofim would be the first new mechanism against this infection in more than twenty years.
//        The last new class, the echinocandins, arrived in 2001."  (fly-through-track, made new: the camera pulls back along a ruler of years)
export const RULER = { y: 680, x0: 290, x1: 1460, y0: 2001, y1: 2026, stub: 190 };
const yx = (yr: number) => RULER.x0 + ((yr - RULER.y0) / (RULER.y1 - RULER.y0)) * (RULER.x1 - RULER.x0);
const Flag: React.FC<{ x: number; rows: [string, number, string?][]; w: number; h?: number; front?: string; side?: string; color?: string; extra?: React.ReactNode }> = ({ x, rows, w, h = 120, front = G_INK, side = SIDE_I, color = COLORS.paper, extra }) => (
  <>
    <Puck x={x} y={RULER.y - 150} w={14} h={260} d={14} r={6} front={G_INK} side={SIDE_I} />
    <Puck x={x} y={RULER.y - 330} w={w} h={h} d={40} r={20} front={front} side={side}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}><Face rows={rows} color={color} gap={4} />{extra}</div></Puck>
  </>
);
export const YearRuler: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tOlo = c("olorofim would", from), tFirst = c("first new mechanism", from), tEch = c("echinocandins,", from), tArr = c("arrived", from);
  const rise = sp(from + 80, 12, 170);
  return (
    <Scene from={from} to={to}>
      <Layer style={{ transform: `translateY(${lerp(500, 0, Math.min(1, rise))}px)` }}>
        <Puck x={(RULER.x0 + RULER.x1 + RULER.stub) / 2} y={RULER.y + 30} w={RULER.x1 - RULER.x0 + RULER.stub + 120} h={60} d={160} r={20} front={G_STONE} side={SIDE_W}>
          <div style={{ position: "relative", width: RULER.x1 - RULER.x0 + RULER.stub + 120, height: 60 }}>
            <div style={{ ...abs(60 + RULER.x1 - RULER.x0 + RULER.stub / 2 - 50, 26), width: 100, textAlign: "center", ...label(COLORS.ink, 22) }}>Next</div>
            {Array.from({ length: 26 }, (_, i) => {
              const big = i % 5 === 0 || i === 25;
              return (
                <React.Fragment key={i}>
                  <div style={{ ...abs(60 + (i * (RULER.x1 - RULER.x0)) / 25 - 2, 0), width: 4, height: big ? 26 : 14, background: COLORS.ink }} />
                  {big ? <div style={{ ...abs(60 + (i * (RULER.x1 - RULER.x0)) / 25 - 40, 28), width: 80, textAlign: "center", ...label(COLORS.ink, 20) }}>{2001 + i}</div> : null}
                </React.Fragment>
              );
            })}
          </div>
        </Puck>
      </Layer>
      <Fall t={tOlo} x={RULER.x1 + RULER.stub / 2} floor={RULER.y} h={700} dust="#9a9a9a">
        <Layer zz={40}><Flag x={RULER.x1 + RULER.stub / 2} w={440} h={170} rows={[["olorofim · IF APPROVED", 30]]} extra={<div style={{ height: 64 }}><Pop t={tFirst}><Face rows={[["Shionogi: first new", 26, "#d9d9d9"], ["mechanism in 20+ years", 26, "#d9d9d9"]]} color="#d9d9d9" gap={4} /></Pop></div>} /></Layer>
      </Fall>
      <Fall t={tEch} x={yx(2001)} floor={RULER.y} h={700} dust="#9a9a9a">
        <Layer zz={40}><Flag x={yx(2001)} w={360} front={G_WHITE} side="#9a9a9a" color={COLORS.ink}
          rows={[["Echinocandins", 30], ["Last new class · 2001", 20, "#4a4a4a"]]} /></Layer>
      </Fall>
      <div style={{ display: tArr < 0 ? "block" : "none" }} />
    </Scene>
  );
};

// ═ the watch lamps (S23 → S24 on the same seats, K2)
export const LAMP = { xs: [620, 1300], floor: 820, postH: 330, headR: 70 };
const Lamp: React.FC<{ x: number; on: number; plate: React.ReactNode }> = ({ x, on, plate }) => {
  const headY = LAMP.floor - LAMP.postH - 80;
  return (
    <>
      <Puck x={x} y={LAMP.floor - LAMP.postH / 2} w={26} h={LAMP.postH} d={26} r={10} front={G_INK} side={SIDE_I} />
      {/* a signal head: it swivels round from its plain back to its lens face, lit */}
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${x}px ${headY}px`, transform: `rotateY(${on < 0.5 ? lerp(180, 90, on * 2) : lerp(90, 0, (on - 0.5) * 2)}deg)` }}>
        <Puck x={x} y={headY} w={170} h={170} d={70} r={34} front="linear-gradient(155deg,#4a4a4a,#2a2a2a)" side="#111" style={{ outline: "4px solid #6a6a6a", borderRadius: 34 }}>
          {on >= 0.5 ? (
            <div style={{ position: "relative", width: 170, height: 170 }}>
              <div style={{ ...abs(25, 10), width: 120, height: 26, borderRadius: "14px 14px 4px 4px", background: "#111" }} />
              <div style={{ ...abs(35, 40), width: 100, height: 100, borderRadius: "50%", background: "radial-gradient(circle at 42% 38%, #ffffff, #f4f4f4 55%, #cfcfcf)", boxShadow: "0 0 0 6px #777" }} />
            </div>
          ) : null}
        </Puck>
      </div>
      <Puck x={x} y={LAMP.floor - 120} w={360} h={110} d={40} r={22} front={G_WHITE} side="#9a9a9a">{plate}</Puck>
    </>
  );
};
// S23 ─ "First, whether the refiling happens by year end, as F2G said."
export const WatchOne: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tRef = c("refiling", from), tEnd = c("year end,", from), tAns = c("FDA's answer.", from);
  const rise = sp(from + 80, 12, 170);
  const on1 = Math.min(1, sp(tEnd, 11, 170));
  return (
    <Scene from={from} to={to}>
      <Layer style={{ transform: `translateY(${lerp(600, 0, Math.min(1, rise))}px)` }}>
        <Puck x={960} y={LAMP.floor + 20} w={1300} h={40} d={220} r={20} front={G_INK} side={SIDE_I} />
        <Lamp x={LAMP.xs[0]} on={on1} plate={<Pop t={tRef}><Face rows={[["Refiling", 34], ["By year end · F2G", 20, ]]} color={COLORS.ink} gap={4} /></Pop>} />
        <Lamp x={LAMP.xs[1]} on={0} plate={<div style={label(COLORS.ink, 40)}>?</div>} />
      </Layer>
      <div style={{ display: tAns < 0 ? "block" : "none" }} />
    </Scene>
  );
};
// S24 ─ "Then the FDA's answer. The $150 million approval payment is the first sign of whether this bet pays off."
export const WatchTwo: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tAns = c("FDA's answer.", from), t150 = c("$150", from), tSign = c("first sign", from);
  const on2 = Math.min(1, sp(tAns, 11, 170));
  const lower = EASE(k(t150 - 300, 800));
  const by = lerp(-300, 176, lower);
  const bx = LAMP.xs[1];
  return (
    <Scene from={from} to={to}>
      <Puck x={960} y={LAMP.floor + 20} w={1300} h={40} d={220} r={20} front={G_INK} side={SIDE_I} />
      <Lamp x={LAMP.xs[0]} on={1} plate={<Face rows={[["Refiling", 34]]} color={COLORS.ink} />} />
      <Lamp x={LAMP.xs[1]} on={on2} plate={<Pop t={tAns}><Face rows={[["FDA answer", 34]]} color={COLORS.ink} /></Pop>} />
      {lower > 0 ? (
        <Layer zz={60}>
          {[-1, 1].map((d) => <div key={d} style={{ ...abs(bx + d * 140 - 3, -40), width: 6, height: by - 90 + 40, background: "#e6e6e6" }} />)}
          <Puck x={bx} y={by} w={380} h={180} d={120} r={28} front={G_GREY} side="#5e5e5e"><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}><Face rows={[["$150M", 58], ["On FDA approval", 22]]} color={COLORS.paper} gap={4} /><div style={{ height: 34 }}><Pop t={tSign}><div style={{ padding: "4px 14px", background: COLORS.ink, borderRadius: 10 }}><div style={label(COLORS.paper, 22)}>The first sign</div></div></Pop></div></div></Puck>
          <Padlock x={bx + 160} y={by + 130} s={0.7} />
        </Layer>
      ) : null}
    </Scene>
  );
};
