// KIT · al1 — S1 a syringe falls onto a bathroom scale that reads $150M · S3 two scales, two people: the needle runs 22 marks on one, 2 on the other
import React from "react";
import { useMs } from "./core";
import { useP3, useZ } from "./camera";
import type { Win } from "./elora";
import { Scatter, useSpringX } from "./v2style";
import { full, Lbl, Scene, Svg } from "./ml0";
import { cl, K, lerp, line, P, pr, R, Ruler, Scale, Syringe } from "./al0";
import { C } from "./alcues";

const Tiles: React.FC<{ fill: string; edge: string; hi: string; size?: number }> = ({ fill, edge, hi, size = 216 }) => (
  <g>{Array.from({ length: 11 * 8 }, (_, i) => { const x = -324 + (i % 8) * size, y = -216 + Math.floor(i / 8) * size; return <g key={i}><rect x={x + 4} y={y + 4} width={size - 8} height={size - 8} rx={10} fill={fill} stroke={edge} strokeWidth={3} /><path d={`M ${x + 18} ${y + 16} H ${x + size - 40}`} stroke={hi} strokeWidth={5} strokeLinecap="round" /></g>; })}</g>
);

// ── S1 (red) ──
export const Hook: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ(), p3 = useP3();
  const set = sp(-330, 11, 150, 0.8); //                                          the scale is landing on frame 0
  const tD = C.s1.drug, f = pr(ms, tD - 420, 420), hit = ms < tD ? 0 : 1 - sp(tD, 7, 190, 0.7); // the syringe comes down from the camera side
  return (
    <Scene from={from} to={to}>
      <div style={{ ...full, transform: z(-90) || undefined }}><Svg><Tiles fill="#e01c28" edge="#a90f19" hi="rgba(255,255,255,0.22)" /></Svg></div>
      <div style={{ ...full, ...p3, transformOrigin: "540px 930px", transform: `${z(lerp(520, 0, set))}scale(${1 - 0.045 * hit})` }}>
        <Svg><g transform="translate(540 930)"><Scale w={910} h={960} win={330}><text x={0} y={-160} textAnchor="middle" style={line(250, P)} fill={P}>$150M</text></Scale></g></Svg>
      </div>
      {f > 0 ? <>
        <Svg><ellipse cx={552} cy={1160} rx={330 * f} ry={52 * f} transform="rotate(-24 552 1160)" fill="rgba(0,0,0,0.42)" style={{ filter: "blur(14px)" }} /></Svg>
        <div style={{ ...full, transformOrigin: "540px 1130px", transform: `${z(lerp(1250, 30, f * f))}rotate(${lerp(46, 0, f)}deg) scale(${1 - 0.05 * hit})` }}><Svg><Syringe x={540} y={1130} rot={-24} s={1.12} /></Svg></div>
      </> : null}
      <Scatter x={540} y={1200} t={tD} n={8} seed={4} />
      <Lbl y={282} text="up front" at={C.s1.upfront + 40} size={128} color={P} />
      <Lbl y={1440} text="obesity drug" at={C.s1.drug + 60} size={104} color={P} />
      <Lbl y={1542} text="from China" at={C.s1.drug + 400} size={104} color={P} />
    </Scene>
  );
};

// ── S3 (paper) ── both scales are the same object; only the needle differs. One tick = 1% of body weight
const SW = 860, SH = 640, WN = 290;
/** two bare feet, seen by the person standing on the scale: toes up, trouser hems at the heels */
const FOOT = "M -50 -70 C -44 -104 44 -112 62 -72 C 74 -40 62 -6 54 26 C 48 56 50 90 38 124 H -36 C -48 90 -38 50 -44 10 C -48 -18 -56 -44 -50 -70 Z";
const TOES = [[-34, -112, 25, 32], [4, -118, 16, 24], [31, -110, 14.5, 21], [53, -95, 13, 18.5], [70, -74, 11.5, 16]];
const Feet: React.FC = () => (
  <g>
    <defs><linearGradient id="alSk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3cfae" /><stop offset="0.6" stopColor="#deaa82" /><stop offset="1" stopColor="#b77f59" /></linearGradient><linearGradient id="alJn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5c7fa3" /><stop offset="1" stopColor="#2b4560" /></linearGradient></defs>
    {[-1, 1].map((s) => (
      <g key={s} transform={`translate(${s * 128} 158) scale(${s * 1.02} 1.02) rotate(6)`}>
        <g transform="translate(9 13)" fill="rgba(0,0,0,0.42)"><path d={FOOT} />{TOES.map(([x, y, a, c], i) => <ellipse key={i} cx={x} cy={y} rx={a} ry={c} />)}</g>
        {TOES.map(([x, y, a, c], i) => <g key={i}><ellipse cx={x} cy={y} rx={a} ry={c} fill="url(#alSk)" stroke="#a56f4b" strokeWidth={3} /><rect x={x - a * 0.5} y={y - c * 0.78} width={a} height={c * 0.62} rx={a * 0.42} fill="#fbe6d8" /></g>)}
        <path d={FOOT} fill="url(#alSk)" stroke="#a56f4b" strokeWidth={3} />
        <path d="M -30 -68 C -24 -30 -20 0 -18 36 M 0 -74 C 0 -40 0 -20 -2 10 M 26 -70 C 22 -40 18 -20 14 4" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.28} />
        <path d="M -78 92 C -70 62 70 62 80 92 L 92 176 C 60 196 -60 196 -90 176 Z" fill="url(#alJn)" stroke="#1d3247" strokeWidth={4} /><path d="M -72 108 C -56 82 58 82 74 108" fill="none" stroke="#c89a56" strokeWidth={4} strokeDasharray="10 7" />
      </g>
    ))}
  </g>
);
const OnScale: React.FC<{ y: number; step: number; v: number; name: string; nameAt: number; fig: string; figAt: number; red?: boolean }> = ({ y, step, v, name, nameAt, fig, figAt, red }) => {
  const ms = useMs(), sp = useSpringX(), z = useZ(), p3 = useP3();
  const f = pr(ms, step - 360, 360), hit = ms < step ? 0 : 1 - sp(step, 8, 190, 0.7), q = ms < figAt - 90 ? 0 : sp(figAt - 90, 7, 240, 0.6);
  const top = y - SH / 2 + SW * 0.05;
  return (
    <div style={{ ...full, ...p3, transformOrigin: `540px ${y}px`, transform: `scale(${1 - 0.03 * hit})` }}>
      <Svg><g transform={`translate(540 ${y})`}><Scale w={SW} h={SH} win={WN}><Ruler y={-SH / 2 + SW * 0.05 + 62} half={322} v={v} /></Scale></g></Svg>
      {f > 0 ? <div style={{ ...full, transformOrigin: `540px ${y + 120}px`, transform: `${z(lerp(1100, 24, f * f))}` }}><Svg><g transform={`translate(540 ${y + 12}) scale(0.94)`}><Feet /></g></Svg></div> : null}
      <div style={{ position: "absolute", left: 172, top: top + 180, width: 480, height: 84, overflow: "hidden" }}>
        {name.split("|").map((t, i) => <div key={i} style={{ position: "absolute", left: 0, top: i * 42 + (name.includes("|") ? 0 : 16), ...line(name.includes("|") ? 40 : 50, i ? "#c3ccd1" : P), transform: `translateY(${90 * (1 - pr(ms, nameAt, 200))}px)` }}>{t}</div>)}
      </div>
      {q > 0 ? <div style={{ position: "absolute", right: 164, top: top + 160, ...line(116, red ? "#ff5a63" : P), transformOrigin: "100% 60%", transform: `scale(${lerp(0.4, 1, q)})`, opacity: cl(q * 3) }}>{fig}</div> : null}
    </div>
  );
};
export const TwoScales: React.FC<Win> = ({ from, to }) => {
  const sp = useSpringX(), ms = useMs();
  const swing = (t: number, n: number) => (ms < t ? 0 : n * sp(t, 13, 90, 0.9));
  return (
    <Scene from={from} to={to}>
      <Svg><Tiles fill="#edf2f4" edge="#ccd6db" hi="#ffffff" /></Svg>
      <OnScale y={712} step={C.s3.trial} v={swing(C.s3.n22 - 260, 22)} name="highest dose, 9 mg" nameAt={C.s3.reached} fig="22%" figAt={C.s3.n22 + 60} red />
      <OnScale y={1408} step={C.s3.chinese} v={swing(C.s3.n2 - 160, 2)} name="placebo" nameAt={C.s3.against + 100} fig="2%" figAt={C.s3.n2 + 60} />
      <Lbl y={226} text="Phase 3, adults in China" at={C.s3.phase + 120} size={80} color={K} out={C.s3.average - 60} />
      <Lbl y={222} text="Average weight loss" at={C.s3.average + 200} size={80} color={K} />
      <Lbl y={304} text="at 52 weeks" at={C.s3.n22 + 1000} size={76} color={R} />
    </Scene>
  );
};
