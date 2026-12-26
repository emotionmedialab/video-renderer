// KIT · al3 — S5 down an aisle of molecule jars to an empty one · S6 one unlit pharmacy cross, pull back to 47 · S7 a counter in Seoul (footage): the tablet lands, the pharmacy sign lights up
import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { BrollVideo, useMs } from "./core";
import type { Win } from "./elora";
import { Scatter, useSpringX } from "./v2style";
import { Fall, Lbl, Scene, Svg } from "./ml0";
import { io, Jar, K, KoreaSign, lerp, P, PinkTablet, pr, R } from "./al0";
import { C } from "./alcues";

// ── S5 (paper) ── one pinhole camera walks the aisle (units: metres)
const HX = 1.12, FOC = 900, HOR = 960, EYE = 1.5, END = 19.2, SHELF = [0.3, 0.88, 1.46, 2.04, 2.62];
const JARS = Array.from({ length: 34 * 5 * 2 }, (_, i) => ({ side: i % 2 ? 1 : -1, lvl: Math.floor(i / 2) % 5, Z: 1.2 + Math.floor(i / 10) * 0.5, n: (i * 7 + Math.floor(i / 10) * 3) % 4 })).reverse();
const MOL = [[[0, 0], [16, -13], [31, 1]], [[0, 0], [17, 11], [33, -3], [15, -16]], [[4, -12], [18, 8], [32, -9]], [[2, 7], [16, -9], [31, 7], [17, 17]]];
const HUE = ["#4d7f9b", "#c08a3e", "#5f7f5a", "#7a6796"];
export const Aisle: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), thump = ms < C.s5.n250 + 60 ? 0 : 1 - sp(C.s5.n250 + 60, 7, 190, 0.7);
  const z = lerp(0, 3.4, io(pr(ms, C.s5.pfizer - 100, 760))) + lerp(0, 12.5, io(pr(ms, C.s5.discover - 120, 1300)));
  const p = (X: number, Y: number, Z: number): [number, number] => { const u = FOC / Math.max(0.12, Z - z); return [540 + X * u, HOR + (EYE - Y) * u]; };
  const poly = (pts: [number, number, number][]) => "M " + pts.map((q) => p(...q).map((v) => v.toFixed(1)).join(" ")).join(" L ") + " Z";
  const N = z + 0.12, F = 17.4, uE = FOC / (END - z);
  const [jx, jy] = p(0, 0, END - 0.9), uj = FOC / (END - 0.9 - z);
  return (
    <Scene from={from} to={to}>
      <Svg>
        <defs>
          <linearGradient id="alFl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2f4" /><stop offset="1" stopColor="#c2ccd2" /></linearGradient>
          <radialGradient id="alEnd" gradientUnits="userSpaceOnUse" cx={540} cy={HOR - 0.1 * uE} r={1.9 * uE}><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#eaf0f3" /><stop offset="1" stopColor="#c9d4da" /></radialGradient>
        </defs>
        <rect x={-200} y={0} width={1480} height={1920} fill="url(#alEnd)" />
        <path d={poly([[-6, 0, END], [6, 0, END], [6, 0, N], [-6, 0, N]])} fill="url(#alFl)" />
        {Array.from({ length: 20 }, (_, i) => i + 1).filter((Z) => Z > N + 0.1 && Z < END).map((Z) => { const [a, b] = p(-6, 0, Z), [c] = p(6, 0, Z); return <path key={Z} d={`M ${a} ${b} H ${c}`} stroke="#aab7be" strokeWidth={Math.min(6, 9 / (Z - z))} />; })}
        {N < F ? [-1, 1].map((s) => (
          <g key={s}>
            <path d={poly([[s * (HX + 0.34), 0, F], [s * (HX + 0.34), 3.2, F], [s * (HX + 0.34), 3.2, N], [s * (HX + 0.34), 0, N]])} fill="#52636e" />
            <path d={poly([[s * HX, 0, F], [s * HX, 3.2, F], [s * (HX + 0.34), 3.2, F], [s * (HX + 0.34), 0, F]])} fill="#93a2ab" />
          </g>
        )) : null}
        {N < F ? SHELF.flatMap((Y) => [-1, 1].map((s) => <path key={`${Y}${s}`} d={poly([[s * HX, Y, F], [s * (HX + 0.34), Y, F], [s * (HX + 0.34), Y, N], [s * HX, Y, N]])} fill={Y < EYE ? "#8797a1" : "#3f4e58"} />)) : null}
        {JARS.filter((j) => j.Z > z + 0.55 && j.Z < F).map((j) => {
          const [x, y] = p(j.side * (HX + 0.15), SHELF[j.lvl], j.Z), u = FOC / (j.Z - z), s = (u * 0.3) / 60;
          if (x < -160 || x > 1240 || y < -100 || y > 2100) return null;
          return (
            <g key={`${j.side}${j.lvl}${j.Z}`} transform={`translate(${x} ${y}) scale(${s})`}>
              <rect x={-29} y={-74} width={58} height={74} rx={10} fill="#e9f3f7" stroke="#8aa0ac" strokeWidth={2.5} /><rect x={-23} y={-86} width={46} height={14} rx={4} fill="#37474f" />
              <g transform="translate(-16 -40)">{MOL[j.n].map(([a, b], i, m) => i ? <path key={`l${i}`} d={`M ${m[i - 1][0]} ${m[i - 1][1]} L ${a} ${b}`} stroke="#5b6b74" strokeWidth={4} /> : null)}{MOL[j.n].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={i % 2 ? 6 : 8.5} fill={HUE[(j.n + i) % 4]} />)}</g>
              {s > 0.7 ? <path d="M -17 -14 v 10 M -11 -14 v 10 M -7 -14 v 10 M 0 -14 v 10 M 4 -14 v 10 M 11 -14 v 10 M 16 -14 v 10" stroke="#26323a" strokeWidth={2.6} /> : null}
              <path d="M -21 -62 V -22" stroke="#fff" strokeWidth={5} strokeLinecap="round" />
            </g>
          );
        })}
        {SHELF.flatMap((Y) => [-1, 1].map((s) => N < F ? <path key={`e${Y}${s}`} d={poly([[s * HX, Y, F], [s * HX, Y - 0.05, F], [s * HX, Y - 0.05, N], [s * HX, Y, N]])} fill="#d3dce1" /> : null))}
        <g transform={`translate(${jx} ${jy}) scale(${1 + 0.05 * thump} ${1 - 0.06 * thump})`}><Jar x={0} y={0} s={(uj * 0.47) / 100} /></g>
      </Svg>
      <Lbl y={218} text="Pfizer" at={C.s5.pfizer + 40} size={104} color={K} out={C.s5.n250 - 760} />
      <Lbl y={322} text="and HitGen" at={C.s5.hitgen} size={92} color={K} out={C.s5.n250 - 760} />
      <Lbl y={1318} text="still to be" at={C.s5.drugs + 260} size={74} color={K} />
      <Lbl y={1386} text="discovered" at={C.s5.drugs + 340} size={74} color={K} />
      <Lbl y={222} text="potential value, says HitGen" at={C.s5.n250 - 560} size={72} color={K} />
      <Lbl y={296} text="$250M+" at={C.s5.n250 + 60} size={230} color={R} />
      <Lbl y={536} text="per program" at={C.s5.n250 + 690} size={84} color={K} />
    </Scene>
  );
};

// ── S6 (ink) ── 47 signs, none of them lit: he has the rights, not yet the approvals
const ROWS = [7, 6, 7, 7, 7, 6, 7], CROSS = ROWS.flatMap((n, r) => Array.from({ length: n }, (_, i) => ({ x: (i - (n - 1) / 2) * 138, y: (r - 3) * 152 })));
const MID = CROSS.findIndex((c) => c.x === 0 && c.y === 0);
const PLUS = "M -18 -52 H 18 V -18 H 52 V 18 H 18 V 52 H -18 V 18 H -52 V -18 H -18 Z";
const Cross: React.FC = () => (
  <g>
    <path d={PLUS} transform="translate(5 8)" fill="#000" opacity={0.6} stroke="#000" strokeWidth={10} strokeLinejoin="round" />
    <path d={PLUS} fill="url(#alCr)" stroke="#8fa39a" strokeWidth={6} strokeLinejoin="round" />
    <path d={PLUS} transform="scale(0.7)" fill="none" stroke="#587266" strokeWidth={7} strokeLinejoin="round" /><path d={PLUS} transform="scale(0.38)" fill="none" stroke="#587266" strokeWidth={10} strokeLinejoin="round" />
    <path d="M -14 -49 H 14 M -49 -14 H -20" stroke="#dbe7e1" strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
  </g>
);
export const Crosses: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX();
  const w = io(pr(ms, C.s6.took - 60, 820)), s = lerp(5.4, 1, w), cy = lerp(960, 1050, w);
  const first = sp(C.s6.italy - 200, 11, 130, 0.8);
  return (
    <Scene from={from} to={to}>
      <Svg>
        <defs><linearGradient id="alCr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a5d54" /><stop offset="1" stopColor="#1f2a25" /></linearGradient><radialGradient id="alWl" cx="0.45" cy="0.4" r="0.8"><stop offset="0" stopColor="#343b41" /><stop offset="1" stopColor="#0c0e10" /></radialGradient></defs>
        <rect x={-200} y={-100} width={1480} height={2120} fill="url(#alWl)" />
        <g transform={`translate(540 ${cy}) scale(${s})`}>
          {Array.from({ length: 17 }, (_, r) => { const y = -640 + r * 76; return <g key={r} stroke="rgba(0,0,0,0.35)" strokeWidth={3}><path d={`M -640 ${y} H 640`} />{Array.from({ length: 9 }, (_, i) => { const x = -640 + i * 152 + (r % 2 ? 76 : 0); return <path key={i} d={`M ${x} ${y} v 76`} />; })}</g>; })}
          {CROSS.map((c, i) => {
            const d = Math.hypot(c.x, c.y), q = i === MID ? first : sp(C.s6.took + 60 + d * 0.95, 11, 200, 0.6);
            return q > 0.01 ? <g key={i} transform={`translate(${c.x} ${c.y}) scale(${q})`}><Cross /></g> : null;
          })}
        </g>
      </Svg>
      <Lbl y={226} text="Menarini, Italy" at={C.s6.italy + 200} size={104} color={P} out={C.s6.took + 60} />
      <Lbl y={226} text="Rights in 47 countries" at={C.s6.n47 + 40} size={104} color={P} />
      <Lbl y={352} text="not yet approved there" at={C.s6.n47 + 300} size={82} color={P} />
    </Scene>
  );
};

// ── S7 (ink, footage) ── Pexels 29918215: the Han river and Seoul at dusk
const TOP = 1250, SX = 780, TX = 296;
export const SeoulCounter: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX();
  const hang = sp(from - 60, 10, 110, 0.8), on = ms >= C.s7.sold ? 1 : 0;
  return (
    <Scene from={from} to={to}>
      <AbsoluteFill style={{ transform: "scale(1.3) translateY(60px)" }}>
        <Sequence from={Math.round(from * 0.03)} layout="none"><BrollVideo src={staticFile("broll/seoul-river.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} /></Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{ inset: -300, width: "auto", height: "auto", background: "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.5) 22%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.1) 100%)" }} />
      <Svg>
        <defs><linearGradient id="alCt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6f3ee" /><stop offset="1" stopColor="#c9c2b6" /></linearGradient><linearGradient id="alCf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d5a48" /><stop offset="1" stopColor="#2c231b" /></linearGradient></defs>
        <g transform={`translate(0 ${760 * (1 - hang)})`}><path d={`M ${SX} 760 V ${TOP + 180}`} stroke="#3e464b" strokeWidth={40} /><path d={`M ${SX - 6} 760 V ${TOP + 180}`} stroke="#9aa5ab" strokeWidth={14} /><KoreaSign x={SX} y={790} s={1.42} on={on} /></g>
        <path d={`M -300 ${TOP} H 1380 V ${TOP + 190} H -300 Z`} fill="url(#alCt)" /><rect x={-300} y={TOP + 190} width={1680} height={900} fill="url(#alCf)" /><rect x={-300} y={TOP + 190} width={1680} height={14} fill="rgba(0,0,0,0.35)" />
        {ms > C.s7.drug - 300 ? <ellipse cx={TX + 5} cy={TOP + 112} rx={280 * pr(ms, C.s7.drug - 300, 300)} ry={26} fill="rgba(60,40,30,0.45)" /> : null}
      </Svg>
      <Fall at={C.s7.drug} ox={TX} oy={TOP + 100} h={760} fall={320} zz={20}><Svg><PinkTablet x={TX} y={TOP - 14} s={0.95} /></Svg></Fall>
      <Scatter x={TX} y={TOP + 90} t={C.s7.drug} n={6} seed={9} color="#f8c6ca" />
      <Lbl y={1478} text="tegoprazan, for reflux" at={C.s7.drug + 160} size={82} color={P} />
      <Lbl y={226} text="Sold in South Korea" at={C.s7.sold + 330} size={104} color={P} />
      <Lbl y={344} text="since 2019" at={C.s7.south} size={84} color={P} />
    </Scene>
  );
};
