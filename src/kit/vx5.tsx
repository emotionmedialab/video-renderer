// KIT · vx5 — chunk 5 (1:56–2:24): S15 lifts to scale, S16 carts pull tape to scale, S17 the wall between / two submissions, S18 the track to two years.
// Slopes: annualised, mL/min/1.73 m² per year, through two years. Each chart holds ONE trial; nothing is compared across trials.
import React from "react";
import { abs, c, COLORS, DARK, EASE, EASE_IO, Face, Fall, G_GREY, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, type Win } from "./vx";
import { camPoseAt, type CamKey } from "./camera";
import { Slam } from "./ryb1b";
const UNIT = "mL/min/1.73 m² PER YEAR, OVER TWO YEARS";

// S15 (ink) ─ "On Voyxact, the yearly change was a gain of 0.3 points. On placebo, a loss of 4.2."   95 px a point
const L15 = { xs: [640, 1280], zero: 350, pt: 95, h: 150 };
export const Lifts: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tV = c("Voyxact, the", from), tY = c("yearly change", from), tG = c("gain of", from), tF1 = c("0.3 points", from), tP = c("placebo, a", from), tL = c("loss of", from), tF2 = c("4.2.", from);
  const dy = [-0.3 * L15.pt * (ms < tG ? 0 : sp(tG, 9, 150)), 4.2 * L15.pt * EASE_IO(k(tL - 60, 900))];
  const tt = [tV, tP];
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 420} x={960} floor={150} h={400}><Puck x={960} y={110} w={1150} h={76} d={120} r={38} front={G_STONE} side={SIDE_W}><div style={label(COLORS.ink, 40)}>KIDNEY FUNCTION, YEARLY CHANGE</div></Puck></Fall>
      <Layer zz={-20}><div style={{ ...abs(960 - 600, L15.zero - 3), width: 1200 * EASE(k(tY - 100, 420)), height: 6, background: "#7a7a7a" }} /></Layer>
      <Layer><div style={{ ...abs(220, L15.zero - 26), width: 120, textAlign: "right", opacity: ms >= tY ? 1 : 0, ...label("#bdbdbd", 48) }}>0</div></Layer>
      {L15.xs.map((x, i) => {
        const p = ms < tt[i] + (i ? -120 : 200) ? 0 : sp(tt[i] + (i ? -120 : 200), 11, 150);
        const y = L15.zero + dy[i];
        return p > 0 ? <Layer key={i} style={{ transform: `translateY(${lerp(-620, 0, p)}px)` }}>
          <div style={{ ...abs(x - 8, 146), width: 16, height: y - L15.h / 2 - 146 + 10, background: "linear-gradient(90deg,#d8d8d8,#8c8c8c)" }} />
          <Puck x={x} y={y} w={400} h={L15.h} d={110} r={34} front={i ? G_GREY : G_RED} side={i ? "#555" : DARK}><div style={label(COLORS.paper, 64)}>{["Voyxact", "Placebo"][i]}</div></Puck>
        </Layer> : null;
      })}
      <Say x={640} y={450} t={tF1} text="+0.3" size={170} color={COLORS.accent} />
      <Say x={1715} y={664} t={tF2} text="−4.2" size={160} color={COLORS.paper} />
      <Say x={640} y={870} t={tF1 + 420} text={UNIT} size={32} color="#bdbdbd" />
    </Scene>
  );
};

// S16 (paper) ─ "On Trutakna, a loss of 0.6. On placebo, a loss of 5.6."   200 px a point, to the left of zero
const C16 = { x0: 1560, pt: 200, ys: [400, 690] };
export const Carts: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tT = c("Trutakna, a", from), tL1 = c("loss of", from), tF1 = c("0.6.", from), tP = c("placebo, a", from), tL2 = c("loss of 5.6", from), tF2 = c("5.6.", from);
  const v = [0.6 * EASE_IO(k(tL1, 500)), 5.6 * EASE_IO(k(tL2 - 60, 1000))];
  const t0 = [tT, tP], tf = [tF1, tF2];
  return (
    <Scene from={from} to={to}>
      {[0, 1].map((i) => {
        const p = ms < t0[i] - 160 ? 0 : sp(t0[i] - 160, 11, 150);
        const y = C16.ys[i], x = C16.x0 - v[i] * C16.pt - 130;
        return p > 0 ? (
          <Layer key={i} style={{ transform: `translateY(${lerp(700, 0, p)}px)` }}>
            <Puck x={960} y={y + 124} w={1640} h={30} d={120} r={15} front={G_STONE} side={SIDE_W} />
            <Puck x={C16.x0 + 14} y={y + 20} w={28} h={190} d={60} r={14} front={G_INK} side={SIDE_I} />
            <div style={{ ...abs(C16.x0 + 50, y - 30), ...label(COLORS.ink, 70) }}>0</div>
            <Puck x={C16.x0 - (v[i] * C16.pt) / 2} y={y + 40} w={Math.max(2, v[i] * C16.pt)} h={44} d={14} r={0} front={i ? G_GREY : G_RED} side={i ? "#555" : DARK} />
            <div style={shadow(x, y + 112, 240, 0.3)} />
            <Puck x={x} y={y + 22} w={260} h={130} d={100} r={34} front={i ? G_GREY : G_RED} side={i ? "#555" : DARK}><div style={label(COLORS.paper, 46)}>{["Trutakna", "Placebo"][i]}</div></Puck>
            {[-70, 70].map((o) => <Puck key={o} x={x + o} y={y + 88} w={46} h={46} d={110} r="50%" front={G_INK} side={SIDE_I} />)}
          </Layer>
        ) : null;
      })}
      {[0, 1].map((i) => <Say key={i} x={C16.x0 - [0.6, 5.6][i] * C16.pt - 130 + (i ? 420 : -330)} y={C16.ys[i] - (i ? 130 : 20)} t={tf[i]} text={["−0.6", "−5.6"][i]} size={140} color={i ? COLORS.ink : COLORS.accent} />)}
      <Say y={90} t={tT + 300} text="KIDNEY FUNCTION, YEARLY CHANGE" size={60} color={COLORS.ink} />
      <Say y={876} t={tF1 + 300} text={UNIT} size={32} color="#6b6b6b" />
    </Scene>
  );
};

// S17 (red) ─ "These are separate trials, so the drugs cannot be ranked against each other. But both companies have now asked the FDA for full approval."
const S17 = { xs: [470, 1450], floor: 800 };
export const Wall: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tSep = c("separate trials", from), tRank = c("cannot be", from), tBut = c("but both", from), tCo = c("companies have", from), tAsk = c("asked the", from), tFda = c("FDA for", from), tFull = c("full approval", from);
  const out = tBut - 160;
  return (
    <Scene from={from} to={to}>
      {S17.xs.map((x, i) => (
        <Fall key={i} t={tSep + i * 150} x={x} floor={S17.floor} out={out} dust={COLORS.paper}>
          <div style={shadow(x, S17.floor + 6, 720, 0.35)} />
          <Puck x={x} y={610} w={660} h={380} d={160} r={190} front={G_WHITE} side={SIDE_W}><Face rows={i ? [["Trutakna", 96], ["ITS OWN TRIAL", 44, "#6b6b6b"]] : [["Voyxact", 96], ["ITS OWN TRIAL", 44, "#6b6b6b"]]} gap={20} /></Puck>
        </Fall>
      ))}
      <Fall t={tRank} x={960} floor={870} out={out} zz={40} dust={COLORS.paper}><Puck x={960} y={575} w={150} h={590} d={220} r={30} front={G_INK} side={SIDE_I} /></Fall>
      <Say x={960} y={110} t={tRank + 300} text="CANNOT BE RANKED" size={84} color={COLORS.paper} out={out} zz={180} />
      <Fall t={tCo} x={960} floor={900}>
        <div style={shadow(960, 906, 1400, 0.35)} />
        {[0, 1].map((i) => {
          const t = [tAsk, tFda + 100][i], p = EASE_IO(k(t - 100, 520)), s = ms < tCo + 200 ? 0 : 1;
          return s ? <Layer key={i} zz={-10} style={{ transform: `translateY(${lerp(-60, 215, p)}px)` }}><Puck x={[640, 1280][i]} y={360} w={420} h={320} d={30} r={22} front={G_WHITE} side={SIDE_W}><Face rows={[[["OTSUKA", "VERA"][i], 70], [["Voyxact", "Trutakna"][i], 44, "#6b6b6b"]]} gap={14} /></Puck></Layer> : null;
        })}
        <Puck x={960} y={745} w={1400} h={310} d={150} r={44} front={G_INK} side={SIDE_I}><Face rows={[["FDA", 70], [ms >= tFull - 80 ? "FULL APPROVAL: SUBMITTED" : " ", 62]]} color={COLORS.paper} gap={20} /></Puck>
      </Fall>
    </Scene>
  );
};

// S18 (ink) ─ "RAINIER is still running, still blinded. Its kidney function result comes at two years."
export const S18_CAM = (from: number): CamKey[] => [{ at: c("comes at", from), dur: 950, z: 2500, y: 190 }];
const POSTS = [-500, -1000, -1500, -2000];
export const Track: React.FC<Win> = ({ from, to }) => {
  const { ms, sp } = useVx();
  const tR = c("RAINIER is", from), tRun = c("running, still", from), tBl = c("blinded.", from), tKf = c("kidney function", from);
  const cam = camPoseAt(S18_CAM(from), ms).z;
  const roll = EASE_IO(Math.min(1, Math.max(0, (ms - (tRun - 200)) / 700)));
  const boxZ = lerp(160, -260, roll);
  const band = ms < tBl - 160 ? 0 : sp(tBl - 160, 10, 190);
  return (
    <Scene from={from} to={to}>
      {Array.from({ length: 14 }, (_, i) => -i * 250).map((zz) => (zz + cam < 1200 ? [-1, 1].map((s) => (
        <Puck key={`${zz}${s}`} x={960 + s * 420} y={860} w={26} h={26} d={236} r={13} front="#8a8a8a" side="#5c5c5c" style={{ transform: `translateZ(${zz}px)` }} />)) : null))}
      {POSTS.map((zz, i) => (zz + cam < 1100 ? [-1, 1].map((s) => <Puck key={`${i}${s}`} x={960 + s * 560} y={700} w={50} h={320} d={50} r={25} front={G_STONE} side="#777" style={{ transform: `translateZ(${zz}px)` }} />) : null))}
      {/* the far gate */}
      <Layer style={{ transform: "translateZ(-2700px) translateY(-220px)" }}>
        {[-1, 1].map((s) => <Puck key={s} x={960 + s * 560} y={780} w={110} h={1080} d={90} r={36} front={G_RED} side={DARK} />)}
        <Puck x={960} y={180} w={1260} h={270} d={100} r={50} front={G_RED} side={DARK}><Face rows={[["TWO YEARS", 92], [ms >= tKf ? "RAINIER KIDNEY RESULT:" : " ", 50], [ms >= tKf ? "STILL TO COME" : " ", 50]]} color={COLORS.paper} gap={16} /></Puck>
      </Layer>
      {boxZ + cam < 900 ? (
        <Fall t={tR + 120} x={960} floor={840} dust={COLORS.paper}>
          <Layer style={{ transform: `translateZ(${boxZ}px)` }}>
            <div style={shadow(960, 846, 620, 0.6)} />
            <Puck x={960} y={630} w={560} h={380} d={240} r={40} front={G_WHITE} side={SIDE_W}><div style={{ marginTop: -190, ...label(COLORS.ink, 92) }}>RAINIER</div></Puck>
            {[-180, 180].map((o) => <Puck key={o} x={960 + o} y={832} w={90} h={90} d={250} r="50%" front={G_INK} side={SIDE_I} />)}
            {band > 0 ? <Layer zz={130}><Puck x={960} y={680} w={600 * Math.min(1.04, band)} h={120} d={20} r={20} front={G_INK} side={SIDE_I}>{ms >= tBl ? <Slam t={tBl}><div style={label(COLORS.paper, 72)}>BLINDED</div></Slam> : null}</Puck></Layer> : null}
          </Layer>
        </Fall>
      ) : null}
    </Scene>
  );
};
