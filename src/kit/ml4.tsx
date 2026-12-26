// KIT · ml4 — S13 a tablet press makes one pill of two (investigational) · S14 the pair beats the one again; the size of the win is an empty place
import React from "react";
import { clamp01, useMs } from "./core";
import { useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { EASE_IO } from "./plusone";
import { Scatter, useSpringX } from "./v2style";
import { Capsule, ComboPill, Deep, full, Lbl, P, Scene, Svg, Tablet } from "./ml0";
import { DUEL, Pair } from "./ml1";
import { NoNumber } from "./ml3";
import { C } from "./mlcues";

// ── S13 (ink) ── the die's top is at y 1025; the punch comes down from above
const DIE = { top: 1025, well: 380 };
export const Press: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX();
  const tD = C.s13.both - 120, hit = C.s13.single + 120;
  const q1 = clamp01((ms - tD) / 360), q2 = clamp01((ms - tD - 300) / 360);
  const down = ms < hit - 260 ? 0 : ms < hit ? Math.pow((ms - hit + 260) / 260, 2) : 1 - EASE_IO(clamp01((ms - hit - 130) / 420));
  const up = ms < hit + 330 ? 0 : Math.min(1.04, sp(hit + 330, 11, 110, 0.8));
  const thump = ms < hit ? 0 : 16 * (1 - Math.min(1, sp(hit, 8, 200, 0.6)));
  const foot = lerp(470, DIE.top + 30, down), w2 = DIE.well / 2;
  return (
    <Scene from={from} to={to}>
      <Deep at={from + 60}>
        <div style={{ ...full, transform: `translateY(${thump}px)` }}>
          <Svg>
            <defs><linearGradient id="mlSteel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#5b5b5b" /><stop offset="0.3" stopColor="#f2f2f2" /><stop offset="0.65" stopColor="#a5a5a5" /><stop offset="1" stopColor="#474747" /></linearGradient></defs>
            <ellipse cx={540} cy={DIE.top} rx={450} ry={64} fill="#c9c9c9" />
            <ellipse cx={540} cy={DIE.top} rx={w2 + 14} ry={44} fill="#7d7d7d" />
            <ellipse cx={540} cy={DIE.top + 4} rx={w2} ry={38} fill="#141414" />
            {/* the two drugs are tossed into the die, one from each side */}
            {ms >= tD && ms < hit ? <Tablet x={lerp(-200, 540, q1)} y={lerp(760, DIE.top - 10, q1) - 260 * Math.sin(Math.PI * q1)} s={0.8} rot={-200 * (1 - q1)} /> : null}
            {ms >= tD + 300 && ms < hit ? <Capsule x={lerp(1280, 540, q2)} y={lerp(760, DIE.top - 76, q2) - 260 * Math.sin(Math.PI * q2)} s={0.8} rot={200 * (1 - q2)} /> : null}
            {up > 0 ? <ComboPill x={540} y={lerp(DIE.top + 120, 800, up)} s={lerp(0.9, 1.5, Math.min(1, up))} /> : null}
            {/* the die's front hides what is still in the well */}
            <path d={`M ${540 - w2 - 14} ${DIE.top} A ${w2 + 14} 44 0 0 0 ${540 + w2 + 14} ${DIE.top} L 990 ${DIE.top} A 450 64 0 0 1 90 ${DIE.top} Z`} fill="#c9c9c9" />
            <path d={`M 90 ${DIE.top} A 450 64 0 0 0 990 ${DIE.top} V ${DIE.top + 170} A 450 64 0 0 1 90 ${DIE.top + 170} Z`} fill="url(#mlSteel)" />
          </Svg>
        </div>
      </Deep>
      <Deep at={C.s13.merck - 330} zz={20}>
        <Svg>
          <rect x={470} y={200} width={140} height={foot - 300} fill="url(#mlSteel)" />
          <rect x={250} y={170} width={580} height={76} rx={22} fill="url(#mlSteel)" />
          <path d={`M 372 ${foot - 130} Q 372 ${foot - 144} 386 ${foot - 144} H 694 Q 708 ${foot - 144} 708 ${foot - 130} V ${foot - 20} A 168 34 0 0 1 372 ${foot - 20} Z`} fill="url(#mlSteel)" />
        </Svg>
      </Deep>
      <Scatter x={540} y={DIE.top} t={hit} n={8} color="#e8e8e8" />
      <Lbl y={1330} text="One daily pill" at={C.s13.daily + 60} size={140} color={P} />
      <Lbl y={1485} text="investigational" at={C.s13.single + 270} size={84} color={P} />
    </Scene>
  );
};

// ── S14 (red) ── S3 seats again
export const ByHowMuch: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), z = useZ(), sp = useSpringX();
  const t1 = C.s14.beat + 160, k = clamp01((ms - t1) / 560);
  const go = EASE_IO(clamp01((ms - t1 + 320) / 320));
  const b = { x: lerp(540, 800, k), y: lerp(DUEL.oneY, 2300, k * k) - 200 * Math.sin(Math.PI * k), rot: 300 * k };
  const tN = C.s14.hear - 60, out = ms < tN ? 0 : Math.min(1, sp(tN, 15, 120, 0.8));
  return (
    <Scene from={from} to={to}>
      <Deep at={from + 40}>
        {k < 1 ? <Svg><Tablet x={b.x} y={b.y} s={DUEL.s} rot={b.rot} /></Svg> : null}
        <div style={{ ...full, transform: z(70) || undefined }}><Svg><Pair y={lerp(lerp(DUEL.pairY, DUEL.oneY - 120, go), 860, out)} s={1.2} /></Svg></div>
      </Deep>
      <Scatter x={540} y={DUEL.oneY} t={t1} seed={5} />
      <Lbl y={520} text="Two pills beat one" at={C.s14.one + 200} size={104} color={P} out={C.s14.how - 120} />
      {ms >= tN ? <Deep at={tN + 120}><Svg><NoNumber y={1240} s={1.15} color={P} /></Svg></Deep> : null}
      <Lbl y={1470} text="By how much?" at={C.s14.how + 160} size={124} color={P} />
    </Scene>
  );
};
