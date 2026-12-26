// KIT · hn1 — S1 a hundred episodes, fifteen treated · S2 the open case, and the company it would pay for · S3 its name lights up, then the spray comes out of its door
import React from "react";
import { clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { line } from "./inovio";
import { EASE_IO } from "./plusone";
import { Scatter, useSpringX } from "./v2style";
import { abs, Fall, full, K, Lbl, P, R, Scene, SoftShadow, Svg } from "./ml0";
import { GRID, Building, MoneyCase, seat, Sprayer, Timer, TimerDefs } from "./hn0";
import { C } from "./hncues";

// ── S1 (ink) ──
export const Hundred: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), z = useZ(), p3 = useP3(), sp = useSpringX();
  return (
    <Scene from={from} to={to}>
      <div style={{ ...abs(0, 254), width: 1080, textAlign: "center", transform: z(30) || undefined }}>
        <div style={line(120, P)}>About <span style={{ color: R }}>15</span> in 100</div>
        <div style={{ ...line(68, P), marginTop: 22 }}>acute seizure episodes</div>
        <div style={{ ...line(68, P), marginTop: 10 }}>get treated, says Harmony</div>
      </div>
      {/* rows come from the camera side, one after another; under way on frame 0 */}
      {Array.from({ length: 10 }, (_, r) => {
        const q = Math.min(1.01, sp(-800 + r * 130, 16, 130, 0.8));
        return q > 0 ? (
          <div key={r} style={{ ...full, ...p3, transform: z(lerp(1300, 0, q)) || undefined }}>
            <Svg><TimerDefs />{Array.from({ length: 10 }, (_, c) => {
              const i = r * 10 + c, p = seat(i);
              return <Timer key={c} x={p.x} y={p.y} s={GRID.s} a={p.a} flip={i < 15 ? EASE_IO(clamp01((ms - C.s1.about - i * 38) / 300)) : 0} />;
            })}</Svg>
          </div>
        ) : null;
      })}
    </Scene>
  );
};

// ── S2 (red) ── the case stays on Harmony's side of the table: agreed, not paid
export const S2Y = { hinge: 1140, table: 1476 };
export const Table: React.FC<{ y: number }> = ({ y }) => (
  <>
    <div style={{ ...abs(-400, y), width: 1880, height: 1000, background: "linear-gradient(180deg, #b3121c 0%, #7d0b12 100%)" }} />
    <div style={{ ...abs(-400, y), width: 1880, height: 14, background: "#ff6a71" }} />
  </>
);
export const Agreed: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), p3 = useP3(), z = useZ();
  const deg = 100 * (ms < C.s2.pay - 260 ? 0 : sp(C.s2.pay - 260, 13, 110, 0.8));
  const g = EASE_IO(clamp01((ms - C.s2.maker + 520) / 480)); //  the case steps back to its side, so the plant has room
  const b = ms < C.s2.maker - 60 ? 0 : Math.min(1, sp(C.s2.maker - 60, 13, 140, 0.8)); // never lifts off the table
  return (
    <Scene from={from} to={to}>
      <Table y={S2Y.table} />
      <Fall at={C.s2.harmony} ox={540} oy={S2Y.table} soft={0.5}>
        <div style={{ ...full, ...p3, transformOrigin: `540px ${S2Y.table}px`, transform: `${z(20)}translateX(${-262 * g}px) scale(${lerp(1, 0.56, g)})` }}>
          <SoftShadow x={540} y={S2Y.table - 14} w={840} o={0.6} />
          <Svg><MoneyCase y={S2Y.hinge} deg={deg} /></Svg>
        </div>
      </Fall>
      {b > 0 ? (
        <div style={{ ...full, transform: z(20) || undefined, clipPath: `inset(0 0 ${1920 - S2Y.table}px 0)` }}>
          <Svg><g transform={`translate(0 ${620 * (1 - b)})`}><Building x={806} y={S2Y.table} s={0.76} /></g></Svg>
        </div>
      ) : null}
      <Lbl y={240} text="$585M" at={C.s2.n585} size={290} color={P} />
      <Lbl y={560} text="upfront, agreed" at={C.s2.million} size={88} color={P} />
    </Scene>
  );
};

// ── S3 (paper) ──
export const Spray: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ();
  const up = sp(from + 120, 13, 130, 0.8);
  const out = ms < C.s3.nasal - 60 ? 0 : sp(C.s3.nasal - 60, 15, 90, 0.9); //  out of the door, toward the camera
  const gone = clamp01((ms - C.s3.nasal + 80) / 260);
  const e = Math.min(1.02, out);
  return (
    <Scene from={from} to={to}>
      {gone < 1 ? (
        <div style={{ ...full, opacity: 1 - gone, transform: `${z(-260 * gone)}translateY(${900 * (1 - up)}px)` }}>
          <SoftShadow x={540} y={1318} w={820} o={0.4} />
          <Svg><Building x={570} y={1340} s={1.4} lit={EASE_IO(clamp01((ms - C.s3.neurelis + 160) / 300))} /></Svg>
        </div>
      ) : null}
      {out > 0 ? (
        <>
          <SoftShadow x={540} y={1196} w={lerp(60, 520, e)} o={0.35} />
          <Svg><Sprayer x={lerp(486, 540, e)} y={lerp(1240, 800, e)} s={lerp(0.3, 1.66, e)} /></Svg>
        </>
      ) : null}
      <Lbl y={1270} text="Valtoco" at={C.s3.valtoco - 220} size={170} color={K} />
      <Lbl y={1455} text="nasal spray" at={C.s3.spray + 90} size={80} color="#5f5f5f" />
      <Scatter x={540} y={1200} t={C.s3.spray + 60} color="#bdbdbd" />
    </Scene>
  );
};
