// KIT · ml2 — S5 a ring closes round PCSK9 before it reaches the receptor · S6 a bottle tips out the capsule · S7 the organizer opens empty ·
// S8 the liver cell takes one LDL particle out of the blood (one particle, no comparison, no size of effect)
import React from "react";
import { clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { line } from "./inovio";
import { useSpringX } from "./v2style";
import { EASE_IO } from "./plusone";
import { Bust } from "./nk4";
import { Capsule, Deep, full, K, Lbl, Ldl, Organizer, P, Scene, SoftShadow, Svg } from "./ml0";
import { Pair } from "./ml1";
import { C } from "./mlcues";

// ── S5 (ink) ── the liver cell's surface with three LDL receptors; PCSK9 comes down at the middle one
const PK = { x: 540, y: 800, r: 118, R: 178, n: 13 };
const GAP = (2 * Math.PI * PK.R) / PK.n;
/** a bead's place on the chain's path: in from the left along the ring's foot, then round it */
const onPath = (d: number): [number, number] => {
  if (d < 0) return [PK.x + d, PK.y + PK.R];
  const a = Math.PI / 2 - d / PK.R;
  return [PK.x + Math.cos(a) * PK.R, PK.y + Math.sin(a) * PK.R];
};
export const RingCloses: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX();
  const tB = C.s5.protein - 60, tR = C.s5.pcsk9 - 520;
  const fall = ms < tB ? 0 : Math.min(1, sp(tB, 16, 120, 0.8));
  const py = lerp(-260, PK.y, fall);
  const total = PK.n * GAP - GAP; //                                     the first bead stops one gap short of the last
  const head = lerp(-700, total, EASE_IO(clamp01((ms - tR) / 900))); //   the first bead's distance along the path
  const shut = ms >= tR + 900;
  const c0 = shut ? "#8d8d8d" : "#ff8a90", c1 = shut ? "#4e4e4e" : "#b5121b";
  return (
    <Scene from={from} to={to}>
      <Deep at={from + 60}>
        <Svg>
          <defs>
            <linearGradient id="mlCell" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9705f" /><stop offset="0.3" stopColor="#93402f" /><stop offset="1" stopColor="#4d1c12" /></linearGradient>
          </defs>
          {[215, 540, 865].map((x) => { // an open cup on a stalk
            const y = 1340 + Math.abs(x - 540) * 0.1;
            return (
              <g key={x}>
                <path d={`M ${x} ${y + 120} V ${y - 60}`} stroke="#e0b44c" strokeWidth={34} strokeLinecap="round" />
                <path d={`M ${x - 92} ${y - 170} Q ${x - 84} ${y - 62} ${x} ${y - 62} Q ${x + 84} ${y - 62} ${x + 92} ${y - 170}`} fill="none" stroke="#e8bd55" strokeWidth={34} strokeLinecap="round" />
              </g>
            );
          })}
          <path d="M -200 1500 Q 540 1300 1280 1500 V 2200 H -200 Z" fill="url(#mlCell)" />
          <path d="M -200 1500 Q 540 1300 1280 1500" fill="none" stroke="#f0a897" strokeWidth={16} />
          <text x={540} y={1530} textAnchor="middle" style={line(58, P)} fill={P}>liver cell</text>
        </Svg>
      </Deep>
      <Svg>
        <defs>
          <radialGradient id="mlPk" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></radialGradient>
          <radialGradient id="mlBead" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#ececec" /><stop offset="1" stopColor="#9c9c9c" /></radialGradient>
        </defs>
        {fall > 0 ? (
          <g transform={`translate(${PK.x} ${py})`}>
            {[0.4, 1.7, 2.9, 4.1, 5.4].map((a) => <circle key={a} cx={Math.cos(a) * 92} cy={Math.sin(a) * 92} r={40} fill={c1} />)}
            <circle r={PK.r} fill="url(#mlPk)" />
            <text y={22} textAnchor="middle" style={line(68, P)} fill={P}>PCSK9</text>
          </g>
        ) : null}
        {ms >= tR ? Array.from({ length: PK.n }, (_, i) => {
          const [x, y] = onPath(head - i * GAP);
          return <circle key={i} cx={x} cy={y} r={GAP / 2 + 2} fill="url(#mlBead)" stroke="#8a8a8a" strokeWidth={2} />;
        }) : null}
      </Svg>
      <Lbl y={330} text="Lipfendra" at={C.s5.pcsk9 + 120} size={120} color={P} />
      <Lbl y={465} text="blocks PCSK9" at={C.s5.pcsk9 + 360} size={84} color={P} />
    </Scene>
  );
};

// ── S6 (paper) ──
export const BottleTips: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ(), p3 = useP3();
  const tT = C.s6.other - 160, tC = C.s6.statin - 330;
  const tip = ms < tT ? 0 : 128 * sp(tT, 12, 110, 0.8);
  const q = ms < tC ? 0 : Math.min(1.03, sp(tC, 12, 90, 0.8));
  return (
    <Scene from={from} to={to}>
      {q > 0 ? (
        <>
          <SoftShadow x={540} y={1168} w={lerp(0, 520, Math.min(1, q))} o={0.4} />
          <Svg><Capsule x={lerp(700, 540, q)} y={lerp(720, 1070, q)} s={lerp(0.5, 1.6, q)} rot={lerp(64, 0, q)} /></Svg>
        </>
      ) : null}
      <Deep at={from + 60}>
        <div style={{ ...full, ...p3, transformOrigin: "470px 520px", transform: `${z(40)}rotate(${tip}deg)` }}>
          <Svg>
            <defs><linearGradient id="mlAmb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a84a0c" /><stop offset="0.25" stopColor="#f39a3d" /><stop offset="0.7" stopColor="#d9701a" /><stop offset="1" stopColor="#8a3a08" /></linearGradient></defs>
            <rect x={370} y={300} width={200} height={54} rx={12} fill="#b85a14" />
            <rect x={392} y={296} width={156} height={20} rx={8} fill="#5d2604" />
            <path d="M 352 350 H 588 Q 610 350 610 376 V 730 Q 610 756 584 756 H 356 Q 330 756 330 730 V 376 Q 330 350 352 350 Z" fill="url(#mlAmb)" />
            <rect x={330} y={440} width={280} height={220} fill="#fbfbfb" />
            <rect x={330} y={440} width={280} height={30} fill="#5d5d5d" />
            {[[360, 510, 180], [360, 550, 210], [360, 590, 130]].map(([x, y, w]) => <rect key={y} x={x} y={y} width={w} height={16} rx={8} fill="#bdbdbd" />)}
            <path d="M 358 372 V 730" stroke="#ffd9a8" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
          </Svg>
        </div>
      </Deep>
      <Lbl y={1250} text="a statin" at={C.s6.statin + 160} size={92} color="#5f5f5f" />
      <Lbl y={1360} text="rosuvastatin" at={C.s6.rosu} size={150} color={K} />
    </Scene>
  );
};

// ── S7 (ink) ── the people who joined; the S4 organizer opens, and every day is empty
export const EmptyDays: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ(), p3 = useP3();
  const tP = C.s7.trial - 260, tO = C.s7.werent + 120;
  const up = ms < C.s7.werent - 200 ? 0 : 220 * Math.min(1, sp(C.s7.werent - 200, 15, 140, 0.7)); // room for the lids to open
  return (
    <Scene from={from} to={to}>
      {[150, 345, 540, 735, 930].map((x, i) => {
        const t0 = tP + i * 70, q = ms < t0 ? 0 : Math.min(1, sp(t0, 15, 140, 0.7));
        return q > 0 ? <div key={i} style={{ ...full, ...p3, transform: z(lerp(-2200, -30, q)) || undefined }}><Bust x={x} foot={950 - up} v={i} tone="white" s={1.35} body={120} /></div> : null;
      })}
      <Deep at={from + 60} z0={1000}>
        <Organizer y={1230} lid={(i) => { const t0 = tO + i * 90; return ms < t0 ? 0 : Math.min(1.03, sp(t0, 12, 150, 0.7)); }} />
      </Deep>
      <Lbl y={265} text="Phase 3 trial" at={C.s7.phase + 220} size={80} color={P} out={C.s7.werent - 360} />
      <Lbl y={360} text="996 adults" at={C.s7.n996 + 160} size={180} color={P} out={C.s7.werent - 360} />
      <Lbl y={1430} text="not on any" at={C.s7.chol + 60} size={88} color={P} />
      <Lbl y={1532} text="cholesterol medicine" at={C.s7.chol + 360} size={88} color={P} />
    </Scene>
  );
};

// ── S8 (paper) ── blood over the S5 liver cell: the pair lands, and one LDL particle leaves the blood through the freed receptor
const DOME = "M -200 1220 Q 540 1020 1280 1220 V 2200 H -200 Z";
export const IntoLiver: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX();
  const land = C.s8.lowered + 60;
  const drop = clamp01((ms - (land - 380)) / 380);
  const k = ms < land ? 0 : EASE_IO(clamp01((ms - land) / 620)); //      down into the cup, then both go into the cell
  const ly = lerp(820, 1300, k), cup = Math.max(1070, ly + 12);
  const py = ms < land ? lerp(-500, 605, drop * drop) : lerp(605, 740, Math.min(1, sp(land, 14, 120, 0.8)));
  return (
    <Scene from={from} to={to}>
      <Deep at={from + 60}>
        <Svg>
          <defs>
            <linearGradient id="mlBl2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d0f19" /><stop offset="0.35" stopColor="#cf2a35" /><stop offset="1" stopColor="#9c131e" /></linearGradient>
            <linearGradient id="mlCell2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d98674" /><stop offset="0.5" stopColor="#b0594a" /><stop offset="1" stopColor="#6f2e21" /></linearGradient>
          </defs>
          <rect x={-200} y={540} width={1480} height={900} fill="url(#mlBl2)" />
          <rect x={-200} y={522} width={1480} height={36} fill="#f0b3a8" />
          {[[130, 680, 18], [950, 660, -16], [110, 900, -12], [965, 890, 22]].map(([x, y, a], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse cy={7} rx={72} ry={48} fill="#6d0a12" /><ellipse rx={72} ry={48} fill="#e2404a" /><ellipse rx={34} ry={18} fill="#a3141e" /></g>
          ))}
          <path d={DOME} fill="url(#mlCell2)" />
          <path d="M -200 1220 Q 540 1020 1280 1220" fill="none" stroke="#f0a897" strokeWidth={16} />
          {/* the receptor of S5, open: it carries the particle in */}
          <path d={`M 540 ${cup + 130} V ${cup + 210}`} stroke="#e0b44c" strokeWidth={34} strokeLinecap="round" />
          <path d={`M 402 ${cup} Q 410 ${cup + 140} 540 ${cup + 140} Q 670 ${cup + 140} 678 ${cup}`} fill="none" stroke="#e8bd55" strokeWidth={34} strokeLinecap="round" />
          <Ldl x={540} y={ly} r={118} />
          {ms >= C.s8.ldl ? <text x={540} y={ly + 30} textAnchor="middle" style={line(88, K)} fill={K}>LDL</text> : null}
          <text x={855} y={1330} textAnchor="middle" style={line(58, P)} fill={P}>liver cell</text>
        </Svg>
        {ms >= land - 380 ? <Svg><Pair y={py} s={0.92} /></Svg> : null}
      </Deep>
      <Lbl y={215} text="Week 8" at={C.s8.week + 240} size={150} color={K} out={C.s8.ldl - 60} />
      <Lbl y={215} text="LDL lowered" at={C.s8.ldl + 260} size={130} color={K} />
      <Lbl y={365} text="the “bad” cholesterol" at={C.s8.bad + 60} size={80} color="#5f5f5f" />
    </Scene>
  );
};
