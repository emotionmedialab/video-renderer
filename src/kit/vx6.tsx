// KIT · vx6 — chunk 6 (2:24–2:59): S19 the sign flips, S20 the sockets named (callback to vx1's seats), S21 doses drop, S22 the added stair, S23 the bridge stops short.
import React from "react";
import { abs, c, clamp01, COLORS, DARK, EASE, EASE_IO, Face, Fall, G_GREY, G_INK, G_RED, G_STONE, G_WHITE, KIDNEY, label, Layer, lerp, PathSolid, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, Vial, type Win } from "./vx";
import { Disc, PL, Plinth } from "./vx1";
import { Slam } from "./ryb1b";

// S19 (paper) ─ "Here is how we see it. The February date decides whether Vertex can enter this market. It does not settle how strong its case is."
const G19 = { x: 960, floor: 880 };
export const Flip: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tHere = c("how we", from), tFeb = c("February date", from), tDec = c("decides whether", from), tVer = c("Vertex can", from), tMk = c("market.", from), tNot = c("does not", from);
  const bar = ms < tDec - 100 ? 0 : sp(tDec - 100, 11, 140);
  const f = ms < tNot ? 0 : sp(tNot, 12, 110), deg = 180 * f;
  return (
    <Scene from={from} to={to}>
      <Fall t={tFeb - 120} x={960} floor={420} h={700}>
        {[-380, 380].map((o) => <Puck key={o} x={960 + o} y={130} w={16} h={180} d={16} r={8} front="#8a8a8a" side="#6a6a6a" />)}
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "960px 290px", transform: `rotateX(${deg}deg)` }}>
          <Puck x={960} y={290} w={1080} h={230} d={56} r={44} front={G_INK} side={deg > 90 ? DARK : SIDE_I}><Face rows={[["DECISION DUE BY FEB 28", 72], [ms >= tDec ? "DECIDES: MARKET ENTRY" : " ", 52]]} color={COLORS.paper} gap={16} /></Puck>
          <div style={{ ...abs(960 - 540, 290 - 115), width: 1080, height: 230, borderRadius: 44, background: G_RED, transform: "translateZ(-29px) rotateX(180deg)", backfaceVisibility: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}><Face rows={[["FEB 28 DOES NOT SETTLE", 72], ["HOW STRONG THE CASE IS", 58]]} color={COLORS.paper} gap={14} /></div>
        </div>
      </Fall>
      <Fall t={tHere + 60} x={960} floor={G19.floor}><Puck x={960} y={G19.floor + 14} w={1640} h={34} d={180} r={17} front={G_STONE} side={SIDE_W} /></Fall>
      <Fall t={tVer} x={420} floor={G19.floor - 4} dust="#8a8a8a"><div style={shadow(420, G19.floor, 220, 0.3)} /><Vial x={420} base={G19.floor - 4} name="Vertex" s={1.02} /></Fall>
      {bar > 0 ? <Layer style={{ transform: `translateY(${lerp(600, 0, bar)}px)` }}>
        <Puck x={760} y={G19.floor - 120} w={90} h={240} d={90} r={24} front={G_INK} side={SIDE_I} />
        <Puck x={950} y={G19.floor - 190} w={440} h={50} d={40} r={25} front="repeating-linear-gradient(90deg,#1a1a1a 0 70px,#ffffff 70px 140px)" side="#777" style={{ transform: "translateZ(60px)" }} />
      </Layer> : null}
      <Fall t={tMk} x={1480} floor={G19.floor - 4} dust="#8a8a8a"><div style={shadow(1480, G19.floor, 460, 0.3)} /><Puck x={1480} y={G19.floor - 174} w={420} h={340} d={160} r={24} front={G_WHITE} side={SIDE_W}><div style={{ marginTop: 70, ...label(COLORS.ink, 72) }}>MARKET</div></Puck><Puck x={1480} y={G19.floor - 300} w={470} h={100} d={220} r="30px 30px 50px 50px" front="repeating-linear-gradient(90deg,#2b2b2b 0 67px,#f3f3f3 67px 134px)" side="#444" /></Fall>
    </Scene>
  );
};

// S20 (ink) ─ the S2 plinths return on their seats and the discs are named. "If povetacicept is cleared, it would arrive with an early marker, next to two drugs with two-year results."
export const Named: React.FC<Win> = ({ from, to }) => {
  const tPo = c("povetacicept is", from), tCl = c("cleared, it", from), tMk = c("marker, next", from), tTwo = c("two drugs", from), tRes = c("two-year results", from);
  return (
    <Scene from={from} to={to}>
      <Fall t={tPo} x={PL.xs[2]} floor={PL.floor} dust={COLORS.paper}><Plinth x={PL.xs[2]} /><Vial x={PL.xs[2]} base={PL.top} name="povetacicept" s={1.1} /></Fall>
      <Say x={PL.xs[2]} y={94} t={tCl} text="IF CLEARED" size={60} color={COLORS.paper} />
      <Disc x={PL.xs[2]} t={tMk} rows={[["EARLY", 31], ["MARKER", 31]]} front={G_GREY} side="#555" color={COLORS.ink} />
      {[0, 1].map((i) => (
        <React.Fragment key={i}>
          <Fall t={tTwo + i * 160} x={PL.xs[i]} floor={PL.floor} dust={COLORS.paper}><Plinth x={PL.xs[i]} /><Vial x={PL.xs[i]} base={PL.top} name={["Voyxact", "Trutakna"][i]} s={1.1} /></Fall>
          <Disc x={PL.xs[i]} t={tRes + 180 + i * 160} rows={[["2-YEAR", 33], ["RESULT", 33]]} />
        </React.Fragment>
      ))}
    </Scene>
  );
};

// S21 (paper) ─ "Its schedule, every four weeks, beats Trutakna's weekly dose, but Voyxact already matches it."
const D21 = { xs: [400, 960, 1520], top: 250, cell: 60, w: 480, h: 330 };
export const Doses: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tS = c("schedule, every", from), tFour = c("four weeks,", from), tBe = c("beats Trutakna's", from), tWe = c("weekly dose", from), tV = c("Voyxact already", from), tM = c("matches it", from);
  const tIn = [tS, tBe, tV], tDose = [tFour, tWe, tM];
  return (
    <Scene from={from} to={to}>
      {D21.xs.map((x, i) => {
        const p = ms < tIn[i] - 160 ? 0 : sp(tIn[i] - 160, 12, 140);
        if (p <= 0) return null;
        const n = i === 1 ? 4 : 1;
        return (
          <Layer key={i}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${x}px 450px`, transform: `rotateY(${lerp(-92, 0, p)}deg)` }}>
              <Puck x={x} y={450} w={500} h={560} d={50} r={40} front={G_INK} side={SIDE_I}>
                <div style={{ position: "relative", width: 500, height: 560 }}>
                  <div style={{ position: "absolute", top: 26, width: "100%", textAlign: "center", ...label(COLORS.paper, 54) }}>{["povetacicept", "Trutakna", "Voyxact"][i]}</div>
                  {Array.from({ length: 28 }, (_, d) => <div key={d} style={{ ...abs(40 + (d % 7) * D21.cell, 130 + Math.floor(d / 7) * 98), width: 50, height: 84, borderRadius: 14, background: "#f1f1f1" }} />)}
                </div>
              </Puck>
            </div>
            {Array.from({ length: n }, (_, j) => {
              const q = clamp01((ms - (tDose[i] - 300 + j * 130)) / 300);
              return q > 0 ? <Layer key={j} zz={lerp(700, 30, EASE(q))}><Puck x={x - 250 + 40 + 25} y={450 - 280 + 130 + j * 98 + 42} w={40} h={40} d={8} r="50%" front={G_RED} side={DARK} /></Layer> : null;
            })}
          </Layer>
        );
      })}
      {D21.xs.map((x, i) => <Say key={i} x={x} y={770} t={tDose[i] + 120} text={["EVERY 4 WEEKS", "WEEKLY", "EVERY 4 WEEKS"][i]} size={60} color={COLORS.ink} />)}
      <Say x={D21.xs[0]} y={852} t={tFour + 120} text="PLANNED" size={38} color="#6b6b6b" />
    </Scene>
  );
};

// S22 (red) ─ "If approval comes, read the label first. Required IgG monitoring would add a step for doctors."
const ST = { x0: 470, w: 330, floor: 880, h: 130 };
export const Stair: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tIf = c("approval comes", from), tRead = c("read the", from), tLab = c("label first", from), tReq = c("Required IgG", from), tMon = c("monitoring would", from), tAdd = c("add a", from), tStep = c("step for", from);
  const out = tReq - 160;
  const unroll = EASE_IO(k(tRead - 60, 520));
  const lens = ms < tLab - 60 ? 0 : sp(tLab - 60, 11, 140);
  const hop = clamp01((ms - (tStep - 120)) / 520);
  const base = ST.floor - ST.h, dx = lerp(ST.x0, ST.x0 + ST.w * 1.0, EASE_IO(hop)), dy = lerp(base, base - ST.h, EASE_IO(hop)) - 70 * Math.sin(Math.PI * hop);
  const doc = ms < tReq ? 0 : sp(tReq, 11, 150);
  return (
    <Scene from={from} to={to}>
      <Fall t={tIf} x={960} floor={860} out={out} dust={COLORS.paper}>
        <Layer zz={10}><div style={{ ...abs(960 - 330, 250), width: 660, height: 600, transformOrigin: "50% 0%", transform: `scaleY(${Math.max(0.02, unroll)})`, background: "linear-gradient(180deg,#ffffff,#e6e6e6)", borderRadius: "0 0 24px 24px", boxShadow: "0 16px 30px rgba(0,0,0,0.3)" }}>
          <div style={{ textAlign: "center", marginTop: 70, ...label(COLORS.ink, 76) }}>THE LABEL</div>
          {[0, 1, 2, 3, 4].map((i) => <div key={i} style={{ ...abs(80, 200 + i * 74), width: i === 2 ? 0 : 500 - (i % 2) * 90, height: 26, borderRadius: 13, background: "#cfcfcf" }} />)}
          <div style={{ ...abs(0, 338), width: 660, textAlign: "center", ...label(COLORS.ink, 44) }}>IgG MONITORING?</div>
        </div></Layer>
        <Puck x={960} y={230} w={760} h={90} d={90} r={45} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 40)}>IF APPROVED</div></Puck>
      </Fall>
      {lens > 0 && ms < out + 200 ? <Layer zz={90} style={{ transform: `translate(${lerp(900, 0, lens)}px, ${lerp(300, 0, lens)}px)`, opacity: 1 - EASE(k(out, 180)) }}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}><line x1={1180} y1={690} x2={1370} y2={860} stroke="#151515" strokeWidth={44} strokeLinecap="round" /><ellipse cx={960} cy={612} rx={250} ry={130} fill="rgba(255,255,255,0.12)" stroke="#151515" strokeWidth={26} /></svg></Layer> : null}
      {doc > 0 ? <Layer style={{ transform: `translateY(${lerp(800, 0, doc)}px)` }}>
        <Puck x={ST.x0} y={ST.floor - ST.h / 2} w={ST.w} h={ST.h} d={200} r={22} front={G_WHITE} side={SIDE_W}><div style={label(COLORS.ink, 46)}>PRESCRIBE</div></Puck>
        <Puck x={ST.x0 + ST.w * 2} y={ST.floor - ST.h * 1.5} w={ST.w} h={ST.h * 3} d={200} r={22} front={G_WHITE} side={SIDE_W}><div style={label(COLORS.ink, 46)}>FOLLOW UP</div></Puck>
        <Layer zz={110} style={{ transform: `translate(${dx}px, ${dy}px)` }}>
          <Puck x={0} y={-110} w={150} h={220} d={60} r="75px 75px 20px 20px" front={G_STONE} side={SIDE_W}><svg width={150} height={220}><path d="M48 40 Q48 110 75 110 Q102 110 102 40" stroke="#222" strokeWidth={9} fill="none" /><circle cx={75} cy={126} r={14} fill="#222" /></svg></Puck>
          <Puck x={0} y={-275} w={110} h={110} d={70} r="50%" front={G_INK} side={SIDE_I} />
        </Layer>
      </Layer> : null}
      <Fall t={tMon} x={ST.x0 + ST.w} floor={ST.floor} dust={COLORS.paper}><Puck x={ST.x0 + ST.w} y={ST.floor - ST.h} w={ST.w} h={ST.h * 2} d={200} r={22} front={G_INK} side={SIDE_I}><Face rows={[["IgG", 54], ["MONITORING", 46], ["IF REQUIRED", 36]]} color={COLORS.paper} gap={12} /></Puck></Fall>
      <Say x={800} y={90} t={tAdd} text="WOULD ADD A STEP" size={84} color={COLORS.paper} />
    </Scene>
  );
};

// S23 (ink) ─ "After that, wait for RAINIER's two-year result. That will show whether the early marker carries through to the kidney."
const BR = { lx: 360, rx: 1560, deck: 640, floor: 900 };
export const Bridge: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tW = c("wait for", from), tR = c("RAINIER's two-year", from), tY = c("two-year result", from), tShow = c("show whether", from), tMk = c("early marker", from), tCar = c("carries through", from), tTo = c("to the", c("through to", from));
  const len = 520 * EASE_IO(k(tCar - 60, 760));
  const side = ms < tShow - 100 ? 0 : sp(tShow - 100, 11, 150);
  return (
    <Scene from={from} to={to}>
      <Fall t={tR} x={960} floor={790} out={tShow - 400} dust={COLORS.paper}>
        <div style={shadow(960, 796, 820, 0.6)} />
        <Puck x={960} y={530} w={760} h={500} d={240} r={50} front={G_WHITE} side={SIDE_W}><Face rows={[["RAINIER", 130], [ms >= tY ? "TWO-YEAR RESULT" : " ", 64, COLORS.accent], [ms >= tY ? "STILL TO COME" : " ", 48, "#6b6b6b"]]} gap={22} /></Puck>
      </Fall>
      <Say y={96} t={tW} text="THEN WAIT FOR" size={84} color={COLORS.paper} out={tShow - 400} />
      {side > 0 ? <Layer style={{ transform: `translateY(${lerp(700, 0, side)}px)` }}>
        {[BR.lx, BR.rx].map((x) => <Puck key={x} x={x} y={(BR.deck + BR.floor) / 2 + 30} w={420} h={BR.floor - BR.deck} d={170} r={30} front={G_STONE} side="#7d7d7d" />)}
        <PathSolid id="vxK3" x={BR.rx - 10} y={BR.deck + 30 - 188} w={460} h={600} d={60} path={KIDNEY} front={["#ffffff", "#e0e0e0", "#a9a9a9"]} side="#777" style={{ transform: "scale(0.66)" }}><div style={{ ...abs(90, 250), width: 370, textAlign: "center", ...label(COLORS.ink, 62) }}>KIDNEY</div></PathSolid>
      </Layer> : null}
      <Fall t={tMk} x={BR.lx} floor={BR.deck + 30} dust={COLORS.paper}><Puck x={BR.lx} y={BR.deck - 110} w={330} h={270} d={90} r="50%" front={G_RED} side={DARK}><Face rows={[["EARLY", 64], ["MARKER", 64]]} color={COLORS.paper} /></Puck></Fall>
      {len > 0 ? <Puck x={BR.lx + 210 + len / 2} y={BR.deck + 60} w={len} h={60} d={150} r={12} front={G_GREY} side="#4a4a4a" /> : null}
      {ms >= tTo - 60 ? <Layer zz={60}><div style={{ ...abs(1130, 430), width: 240, display: "flex", justifyContent: "center" }}><Slam t={tTo - 60}><div style={{ ...label(COLORS.paper, 230), lineHeight: 1 }}>?</div></Slam></div></Layer> : null}
    </Scene>
  );
};
