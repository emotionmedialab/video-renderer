// KIT · hn4 — S10 the black label box drops round the spray · S11 S2's case: the lid starts down and stops · S12 S1's timers: the fifteen go back, the other 85 come forward
import React from "react";
import { clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { line } from "./inovio";
import { EASE_IO } from "./plusone";
import { useSpringX } from "./v2style";
import { Deep, full, K, Lbl, P, R, Scene, SoftShadow, Svg } from "./ml0";
import { GRID, MoneyCase, seat, Sprayer, Timer, TimerDefs } from "./hn0";
import { S2Y, Table } from "./hn1";
import { C } from "./hncues";

// ── S10 (paper) ── all three risks in the box (label), the two the VO names last
export const Boxed: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ();
  const m = ms < C.s10.and - 60 ? 0 : Math.min(1.02, sp(C.s10.and - 60, 14, 120, 0.8));
  return (
    <Scene from={from} to={to}>
      <Deep at={from + 60}>
        <SoftShadow x={lerp(540, 370, m)} y={998} w={300} o={0.35} />
        <Svg><Sprayer x={lerp(540, 370, m)} y={765} s={0.98} /></Svg>
      </Deep>
      {m > 0 ? (
        <div style={{ ...full, transformOrigin: "720px 1010px", transform: `${z(12)}scale(${m})` }}>
          <SoftShadow x={720} y={998} w={270} o={0.35} />
          <Svg>
            <defs><linearGradient id="hnAmb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a84a0c" /><stop offset="0.25" stopColor="#f39a3d" /><stop offset="0.7" stopColor="#d9701a" /><stop offset="1" stopColor="#8a3a08" /></linearGradient></defs>
            <rect x={618} y={585} width={204} height={74} rx={14} fill="#f2f2f2" stroke="#a9a9a9" strokeWidth={4} />
            <path d="M 632 660 H 808 Q 832 660 832 686 V 986 Q 832 1010 808 1010 H 632 Q 608 1010 608 986 V 686 Q 608 660 632 660 Z" fill="url(#hnAmb)" />
            <rect x={608} y={752} width={224} height={160} fill="#fff" />
            <text x={720} y={849} textAnchor="middle" style={line(52, K)} fill={K}>opioid</text>
          </Svg>
        </div>
      ) : null}
      <Deep at={C.s10.boxed - 330} z0={1500} zz={30}>
        <Svg><rect x={112} y={270} width={856} height={1270} rx={10} fill="none" stroke="#000" strokeWidth={30} /></Svg>
      </Deep>
      <Lbl y={335} text="Boxed warning" at={C.s10.warning} size={100} color={K} />
      {/* the three risks, ruled off from each other, in red (Nel, 12-21) */}
      {[[1072, C.s10.including - 80], [1202, C.s10.addiction - 180], [1332, C.s10.use - 140]].map(([y, t]) => (
        <div key={y} style={{ position: "absolute", left: 190, top: y, width: 700 * EASE_IO(clamp01((ms - t) / 300)), height: 4, borderRadius: 2, background: "#b9b9b9", transform: z(60) || undefined }} />
      ))}
      <Lbl y={1092} text="dependence, withdrawal" at={C.s10.including + 160} size={70} color={R} />
      <Lbl y={1222} text="misuse and addiction" at={C.s10.addiction + 60} size={70} color={R} />
      <Lbl y={1352} text="danger with opioids" at={C.s10.use + 100} size={70} color={R} />
    </Scene>
  );
};

// ── S11 (red) ── same table, same case; nothing has changed hands
export const NotClosed: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ();
  const k = ms < C.s11.hasnt + 120 ? 0 : sp(C.s11.hasnt + 120, 12, 90, 0.9);
  return (
    <Scene from={from} to={to}>
      <Table y={S2Y.table} />
      <Deep at={from + 40} zz={20}>
        <SoftShadow x={540} y={S2Y.table - 14} w={840} o={0.6} />
        <Svg><MoneyCase y={S2Y.hinge} deg={lerp(100, 50, k)} /></Svg>
      </Deep>
      <div style={{ ...full, transform: z(40) || undefined }}>
        <Lbl y={300} text="Deal not closed yet" at={C.s11.closed + 195} size={112} color={P} />
        <Lbl y={1535} text="closing expected early 2027" at={C.s11.early + 60} size={74} color={P} />
      </div>
    </Scene>
  );
};

// ── S12 (ink) ── S1's seats
export const Other85: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), z = useZ(), p3 = useP3(), sp = useSpringX();
  const back = EASE_IO(clamp01((ms - C.s12.bet + 100) / 600));
  const k = ms < C.s12.other - 60 ? 0 : sp(C.s12.other - 60, 13, 110, 0.8);
  const inn = sp(from + 40, 15, 120, 0.8);
  const t = (i: number, flip: number, dim = 0) => { const p = seat(i); return <Timer key={i} x={p.x} y={p.y} s={GRID.s * (1 - 0.25 * Math.min(1, dim / 0.6))} a={p.a} flip={flip} dim={dim} />; };
  return (
    <Scene from={from} to={to}>
      <div style={{ ...full, ...p3, transform: z(lerp(-1800, 0, inn)) || undefined }}>
        <div style={full}><Svg><TimerDefs />{Array.from({ length: 15 }, (_, i) => t(i, 1, 0.6 * back))}</Svg></div>
        <div style={{ ...full, transform: z(70 * k) || undefined }}><Svg><TimerDefs />{Array.from({ length: 85 }, (_, i) => t(i + 15, 0))}</Svg></div>
      </div>
      <Lbl y={240} text="15 in 100" at={C.s12.n15 + 160} size={190} color={R} out={C.s12.bet - 60} />
      <Lbl y={450} text="episodes get treated" at={C.s12.n15 + 420} size={84} color={P} out={C.s12.bet - 60} />
      <Lbl y={235} text="The bet is on" at={C.s12.bet + 300} size={104} color={P} />
      <Lbl y={370} text="the other 85" at={C.s12.n85 + 60} size={176} color={P} />
    </Scene>
  );
};
