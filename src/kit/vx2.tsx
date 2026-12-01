// KIT · vx2 — chunk 2 (0:32–1:03): S5 the answer swells, S6 the ball rests between, S7 protein drips, S8 the slice falls out.
import React from "react";
import { abs, c, clamp01, COLORS, DARK, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, type Win } from "./vx";
import { Print, Slam } from "./ryb1b";
import { Scatter } from "./v2style";

// S5 (red) ─ "Late in the review, the FDA asked for information. It classified Vertex's answer as a major amendment. Vertex has not said what the question was."
const D5 = { floor: 800, qx: 540, ax: 1360 };
export const Amendment: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tIn = c("asked for", from), tAns = c("answer as", from), tMaj = c("major amendment", from), tAm = c("amendment.", from), tNot = c("not said", from), tQ = c("question was", from);
  const env = ms < tIn - 120 ? 0 : sp(tIn - 120, 13, 120);
  const grow = ms < tMaj ? 0 : sp(tMaj, 9, 170);
  const turn = 180 * EASE_IO(k(tNot, 620));
  const face = (back: boolean): React.CSSProperties => ({ ...abs(D5.qx - 230, D5.floor - 520), width: 460, height: 520, borderRadius: 26, display: "flex", alignItems: "center", justifyContent: "center", backfaceVisibility: "hidden",
    background: "linear-gradient(160deg, #ffffff, #e4e4e4)", boxShadow: "0 14px 30px rgba(0,0,0,0.3)", transform: back ? "rotateY(180deg)" : undefined });
  const layers = 7;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 560} x={960} floor={D5.floor + 60} h={700}>
        <Puck x={960} y={D5.floor + 30} w={1500} h={60} d={220} r={26} front={G_INK} side={SIDE_I} />
      </Fall>
      {env > 0 ? (
        <Layer zz={30} style={{ transform: `translateX(${lerp(-1400, 0, env)}px)` }}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${D5.qx}px 50%`, transform: `rotateY(${turn}deg)` }}>
            <div style={face(false)}><Face rows={[["FDA ASKS", 46], ["LATE REQUEST", 56], ["FOR INFORMATION", 46]]} gap={18} /></div>
            <div style={face(true)}>{ms >= tQ - 200 ? <Slam t={tQ - 200}><Face rows={[["THE QUESTION:", 46], ["NOT DISCLOSED", 50]]} gap={18} /></Slam> : null}</div>
          </div>
        </Layer>
      ) : null}
      <Fall t={tAns} x={D5.ax} floor={D5.floor} dust={COLORS.paper} zz={30}>
        {Array.from({ length: layers }, (_, i) => {
          const y = D5.floor - 34 - i * 62 * grow;
          return i === 0 || grow > 0 ? <Puck key={i} x={D5.ax + (i % 2 ? 10 : -6) * Math.min(1, grow)} y={y} w={540} h={60} d={170} r={16} front={i % 2 ? G_STONE : G_WHITE} side={SIDE_W}>
            {i === 0 ? <div style={label(COLORS.ink, 40)}>VERTEX'S ANSWER</div> : null}
          </Puck> : null;
        })}
        {ms >= tAm ? <Layer zz={110}><div style={{ ...abs(D5.ax - 300, D5.floor - 340), width: 600, display: "flex", justifyContent: "center" }}>
          <Slam t={tAm}><div style={{ background: G_INK, borderRadius: 18, padding: "20px 30px" }}><Face rows={[["MAJOR AMENDMENT", 54]]} color={COLORS.paper} /></div></Slam></div></Layer> : null}
      </Fall>
    </Scene>
  );
};

// S6 (ink) ─ "An extension is neither a rejection nor an approval."
const B6 = { cx: 960, cy: 250, R: 520, r: 74, a: 52 };
export const Bowl: React.FC<Win> = ({ from, to }) => {
  const { ms, k, drop } = useVx();
  const tEx = c("extension is", from), tRej = c("rejection nor", from), tApp = c("approval.", from);
  const swing = (t: number) => Math.sin(Math.PI * clamp01((ms - t) / 900));
  const a = 37 * (-swing(tRej - 450) + swing(tApp - 450)); // rolls up to each rim, always comes back
  const rad = (a * Math.PI) / 180, L = B6.R - 24 - B6.r;
  const d = drop(tEx - 380, 800, 380);
  const bx = B6.cx + Math.sin(rad) * L, by = B6.cy + Math.cos(rad) * L;
  const p = (deg: number, R: number) => `${B6.cx + Math.sin((deg * Math.PI) / 180) * R} ${B6.cy + Math.cos((deg * Math.PI) / 180) * R}`;
  const rim = 64;
  return (
    <Scene from={from} to={to}>
      <div style={shadow(960, B6.cy + B6.R + 40, 900, 0.6)} />
      <Layer>
        {[-40, -30, -20, -10, 0].map((dz) => (
          <svg key={dz} width={1920} height={1080} style={{ position: "absolute", inset: 0, transform: `translateZ(${dz}px)` }}>
            <defs><linearGradient id="vxB" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b4b4b4" /></linearGradient></defs>
            <path d={`M${p(-rim, B6.R)} A${B6.R} ${B6.R} 0 0 0 ${p(rim, B6.R)}`} fill="none" stroke={dz === 0 ? "url(#vxB)" : "#6f6f6f"} strokeWidth={48} strokeLinecap="round" />
          </svg>
        ))}
        {[["REJECTION", -1], ["APPROVAL", 1]].map(([t, s]) => (
          <Puck key={t as string} x={B6.cx + 675 * (s as number)} y={600} w={290} h={420} d={80} r={40} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 46)}>{t}</div></Puck>
        ))}
      </Layer>
      <Puck x={960} y={822} w={300} h={56} d={90} r={28} front={G_STONE} side="#6f6f6f" />
      {d.on ? (
        <Layer zz={20}>
          <div style={{ ...abs(bx - B6.r, by - B6.r + d.dy), width: B6.r * 2, height: B6.r * 2, borderRadius: "50%", background: "radial-gradient(circle at 35% 28%, #ff9a9e, #F4212D 55%, #8f0e15)", transform: `rotate(${a * 4}deg)` }} />
        </Layer>
      ) : null}
      {ms >= tEx ? <Scatter x={B6.cx} y={B6.cy + L + 60} t={tEx} seed={4} zz={60} /> : null}
      <Say y={B6.cy + 90} t={tEx} text="EXTENSION" size={96} color={COLORS.paper} />
    </Scene>
  );
};

// S7 (paper) ─ "The application rests on a trial called RAINIER, and on one early marker: protein leaking into the urine."
const S7 = { sx: 960, sy: 400, bx: 960, floor: 900 };
export const Leak: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp, z } = useVx();
  const tApp = c("application rests", from), tRest = c("rests on", from), tRai = c("RAINIER, and", from), tOne = c("one early", from), tMar = c("marker, protein", from), tPro = c("protein leaking", from), tUr = c("urine.", from);
  const rise = ms < tRest ? 0 : sp(tRest, 10, 150);
  const out = EASE_IO(k(tOne - 240, 420));
  const sag = ms >= tRest ? 18 * Math.sin(Math.PI * clamp01((ms - tRest - 160) / 320)) : 0;
  const beads = Array.from({ length: 10 }, (_, i) => ({ x: 681 + i * 62, t: tPro + 60 + ((i * 3) % 10) * 105 }));
  return (
    <Scene from={from} to={to}>
      {out < 1 ? (
        <Layer style={{ transform: `translateX(${-2000 * out}px)` }}>
          <Layer style={{ transform: `translateY(${lerp(600, 0, rise)}px)` }}>
            <div style={shadow(960, 886, 420, 0.3)} />
            <Puck x={960} y={670} w={330} h={420} d={130} r={40} front={G_INK} side={SIDE_I}>{ms >= tRai ? <Slam t={tRai}><Face rows={[["RAINIER", 66], ["PHASE 3 TRIAL", 32]]} color={COLORS.paper} gap={16} /></Slam> : null}</Puck>
          </Layer>
          <Fall t={tApp} x={960} floor={455}><Layer style={{ transform: `translateY(${sag}px)` }}><Puck x={960} y={360} w={1080} h={190} d={120} r={44} front={G_RED} side={DARK}><div style={label(COLORS.paper, 84)}>THE APPLICATION</div></Puck></Layer></Fall>
        </Layer>
      ) : null}
      <Fall t={tOne + 180} x={960} floor={S7.floor} h={1000} dust="#8a8a8a">
        <div style={shadow(960, S7.floor + 4, 700, 0.3)} />
        {/* the beaker */}
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d={`M640 500 L640 860 Q640 ${S7.floor} 680 ${S7.floor} L1240 ${S7.floor} Q1280 ${S7.floor} 1280 860 L1280 500`} fill="rgba(0,0,0,0.04)" stroke="#9a9a9a" strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
          <path d={`M650 660 L650 858 Q652 890 682 890 L1238 890 Q1268 890 1270 858 L1270 660 Z`} fill="#dcdcdc" />
        </svg>
        {/* the filter: a solid sieve bar with gaps */}
        {Array.from({ length: 11 }, (_, i) => <Puck key={i} x={650 + i * 62} y={S7.sy + 30} w={20} h={58} d={60} r={10} front={G_INK} side={SIDE_I} />)}
        <Puck x={1462} y={S7.sy + 30} w={300} h={84} d={70} r={28} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 38)}>FILTER</div></Puck>
      </Fall>
      {beads.map((b, i) => {
        const on = ms >= tMar - 60;
        const f = clamp01((ms - b.t) / 520);
        const rest = 862 - (i % 3) * 42;
        const y = S7.sy - 26 + (rest - (S7.sy - 26)) * f * f;
        const s = sp(tMar - 60 + i * 24, 11, 200);
        return on ? <div key={i} style={{ ...abs(b.x - 18, y - 18), width: 36, height: 36, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #ff8d92, #F4212D 60%, #a3121b)", transform: `${z(20)}scale(${s})` }} /> : null;
      })}
      <Say y={110} t={tMar - 60} text="EARLY MARKER: PROTEIN" size={84} color={COLORS.ink} />
      <div style={{ ...abs(660, 676), width: 600, display: "flex", justifyContent: "center", transform: z(90) || undefined }}><Print t={tUr - 120}><div style={label(COLORS.ink, 54)}>URINE</div></Print></div>
    </Scene>
  );
};

// S8 (ink) ─ "In an interim analysis of 199 patients, povetacicept cut that protein by 49.8% against placebo at week 36."
const S8 = { x: 500, w: 420, top: 190, floor: 870 };
export const Slice: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp, z } = useVx();
  const tInt = c("interim analysis", from), tN = c("199 patients", from), tPov = c("povetacicept cut", from), tCut = c("cut that", from), tFig = c("49.8% against", from), tPl = c("placebo at", from), tWk = c("week 36", from);
  const H = S8.floor - S8.top, cutH = H * 0.498, yCut = S8.top + cutH;
  const line = EASE_IO(k(tCut, 420));
  const f = clamp01((ms - tFig) / 760), slide = EASE(clamp01(f / 0.35)), g = Math.max(0, (f - 0.2) / 0.8);
  const swap = EASE_IO(k(tPov - 60, 420));
  return (
    <Scene from={from} to={to}>
      <Say y={80} t={tInt} text="INTERIM ANALYSIS" size={84} color={COLORS.paper} out={tPov - 160} />
      {swap < 1 && ms >= tN - 520 ? Array.from({ length: 199 }, (_, i) => {
        const p = EASE(k(tN - 520 + (i % 20) * 18 + Math.floor(i / 20) * 12, 420));
        return <div key={i} style={{ ...abs(960 - 10 * 56 + (i % 20) * 56 + 8, 240 + Math.floor(i / 20) * 46), width: 34, height: 34, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #fff, #bdbdbd 70%)",
          opacity: p * (1 - swap), transform: `translateZ(${lerp(900, 0, p) - 1400 * swap}px) translateY(${lerp(500, 0, p)}px)` }} />;
      }) : null}
      <Say y={740} t={tN} text="199 PATIENTS" size={110} color={COLORS.paper} out={tPov - 160} />
      <Fall t={tPov + 420} x={S8.x} floor={S8.floor} dust={COLORS.paper}>
        <div style={shadow(S8.x, S8.floor + 6, S8.w * 1.15, 0.6)} />
        <Puck x={S8.x} y={(yCut + S8.floor) / 2} w={S8.w} h={S8.floor - yCut} d={150} r="0 0 44px 44px" front={G_STONE} side="#8a8a8a"><Face rows={[["PROTEIN", 58], ["IN URINE", 58]]} /></Puck>
        {f < 1 ? (
          <Layer zz={f > 0 ? 40 : 0} style={{ transform: `translate(${-330 * slide}px, ${1500 * g * g}px) rotate(${-38 * g}deg)`, transformOrigin: `${S8.x - 200}px ${yCut}px` }}>
            <Puck x={S8.x} y={(S8.top + yCut) / 2} w={S8.w} h={cutH} d={150} r="44px 44px 0 0" front={G_STONE} side="#8a8a8a" />
          </Layer>
        ) : null}
        {line > 0 && f <= 0 ? <Layer zz={82}><div style={{ ...abs(S8.x - S8.w / 2, yCut - 5), width: S8.w * line, height: 10, background: COLORS.accent }} /></Layer> : null}
      </Fall>
      <Say x={1300} y={420} t={tPov + 420} text="povetacicept" size={110} color={COLORS.paper} out={tFig - 320} />
      <Say x={1300} y={250} t={tFig} text="49.8%" size={250} color={COLORS.accent} />
      <Say x={1300} y={530} t={tPl - 560} text="LOWER THAN PLACEBO" size={74} color={COLORS.paper} />
      <Say x={1300} y={650} t={tWk - 120} text="WEEK 36 · INTERIM · 199 PATIENTS" size={46} color="#bdbdbd" />
    </Scene>
  );
};
