// KIT · al2 — one globe: S2 it turns from AbbVie to Raynovent and the drug crosses · S4 it dives to the coast, three dated lights · S8 the three deals stand on the coast, then the view pulls back to the whole ball
import React from "react";
import { useMs } from "./core";
import type { Win } from "./elora";
import { useSpringX } from "./v2style";
import { Deep, Lbl, Scene, Svg } from "./ml0";
import { at, CHENGDU, CHICAGO, cl, COAST, Globe, GUANGDONG, io, Jar, K, KoreaSign, lerp, line, P, PinkTablet, pr, R, Ruler, Scale, SEOUL, Syringe, type View } from "./al0";
import { C } from "./alcues";

const mix = (a: View, b: View, q: number): View => ({ lon: lerp(a.lon, b.lon, q), lat: lerp(a.lat, b.lat, q), r: a.r * Math.pow(b.r / a.r, q), x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q) });
/** a name board on a post stuck in the ball: grows out of its place, gone when the place turns away */
const Board: React.FC<{ v: View; place: [number, number]; text: string; w: number; t: number; red?: boolean; dx?: number }> = ({ v, place, text, w, t, red, dx = 0 }) => {
  const ms = useMs(), sp = useSpringX(), s = at(v, ...place);
  const q = ms < t - 200 ? 0 : sp(t - 200, 11, 170, 0.7), k = q * cl(s.up / 0.16);
  if (k <= 0.01) return null;
  return (
    <g transform={`translate(${s.x} ${s.y}) scale(${k})`}>
      <ellipse rx={20} ry={9} fill="rgba(0,0,0,0.5)" />
      <path d="M 0 0 V -150" stroke="#69757d" strokeWidth={14} strokeLinecap="round" /><path d="M -3 -2 V -150" stroke="#dfe6ea" strokeWidth={5} strokeLinecap="round" />
      <g transform={`translate(${dx} -196)`}>
        <rect x={-w / 2} y={-52} width={w} height={112} rx={20} fill={red ? "#8f0d15" : "#8b959b"} /><rect x={-w / 2} y={-60} width={w} height={112} rx={20} fill={red ? R : P} />
        <text y={19} textAnchor="middle" style={line(66, red ? P : K)} fill={red ? P : K}>{text}</text>
      </g>
    </g>
  );
};

// ── S2 (ink) ──
const HOME: View = { lon: -88, lat: 34, r: 470, x: 540, y: 900 };
const PACIFIC: View = { lon: -174, lat: 40, r: 470, x: 540, y: 900 };
export const Turn: React.FC<Win> = ({ from, to }) => {
  const ms = useMs();
  const v = mix(HOME, PACIFIC, io(pr(ms, C.s2.licensing, 860)));
  // the drug crosses the Pacific on an arc from Raynovent to AbbVie
  const q = 0.54 * io(pr(ms, C.s2.from + 120, 620)), n = 44;
  const path = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n, a = [GUANGDONG, CHICAGO].map(([lo, la]) => [Math.cos(la * D) * Math.cos(lo * D), Math.cos(la * D) * Math.sin(lo * D), Math.sin(la * D)]);
    const w = Math.acos(a[0][0] * a[1][0] + a[0][1] * a[1][1] + a[0][2] * a[1][2]), s0 = Math.sin((1 - t) * w) / Math.sin(w), s1 = Math.sin(t * w) / Math.sin(w), m = a[0].map((c, k) => c * s0 + a[1][k] * s1);
    return at(v, Math.atan2(m[1], m[0]) / D, Math.asin(m[2]) / D, 1 + 0.34 * Math.sin(Math.PI * t));
  });
  const k = q * n, i = Math.min(n - 1, Math.floor(k)), u = k - i, sx = lerp(path[i].x, path[i + 1].x, u), sy = lerp(path[i].y, path[i + 1].y, u), rot = Math.atan2(path[i + 1].y - path[i].y, path[i + 1].x - path[i].x) / D;
  return (
    <Scene from={from} to={to}>
      <Deep at={from - 260} z0={-1500}>
        <Svg>
          <Globe v={v} tone="ink" />
          {q > 0 ? <path d={path.slice(0, i + 1).map((p, j) => `${j ? "L" : "M"} ${p.x} ${p.y}`).join(" ") + ` L ${sx} ${sy}`} fill="none" stroke={R} strokeWidth={9} strokeLinecap="round" /> : null}
          {q > 0 ? <Syringe x={sx} y={sy} rot={rot} s={0.42} /> : null}
          <Board v={v} place={CHICAGO} text="AbbVie" w={290} t={C.s2.abbvie} dx={lerp(0, -70, io(pr(ms, C.s2.licensing, 860)))} />
          <Board v={v} place={GUANGDONG} text="Raynovent" w={390} t={C.s2.from + 60} dx={150} red />
        </Svg>
      </Deep>
      <Lbl y={1452} text="AbbVie’s rights exclude mainland" at={C.s2.licensing + 200} size={62} color={P} />
      <Lbl y={1516} text="China, Hong Kong, Macao, Taiwan" at={C.s2.licensing + 320} size={62} color={P} />
    </Scene>
  );
};
const D = Math.PI / 180;

// ── S4 (ink) ── the same ball, dived into
const Light: React.FC<{ v: View; place: [number, number]; t: number; text: string; side: 1 | -1 }> = ({ v, place, t, text, side }) => {
  const ms = useMs(), sp = useSpringX(), s = at(v, ...place), q = ms < t - 160 ? 0 : sp(t - 160, 9, 190, 0.6);
  return q <= 0 ? null : (
    <g transform={`translate(${s.x} ${s.y})`}>
      <defs><radialGradient id="alGlow"><stop offset="0" stopColor="#ff4650" stopOpacity={0.75} /><stop offset="1" stopColor="#ff4650" stopOpacity={0} /></radialGradient></defs>
      <g transform={`scale(${q})`}><circle r={150} fill="url(#alGlow)" /><circle r={34} fill={R} stroke="#fff" strokeWidth={9} /><circle cx={-9} cy={-10} r={8} fill="#fff" opacity={0.9} /></g>
      <g opacity={cl(q * 2)} transform={`translate(${side * 64} 0) scale(${Math.min(1.06, q)})`}><rect x={side > 0 ? 0 : -216} y={-46} width={216} height={92} rx={18} fill={K} /><text x={side * 108} y={22} textAnchor="middle" style={line(62, P)} fill={P}>{text}</text></g>
    </g>
  );
};
export const Dive: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), v = mix({ ...PACIFIC, lon: -222, lat: 32 }, { ...COAST, lon: COAST.lon - 360 }, io(pr(ms, from + 60, 640)));
  return (
    <Scene from={from} to={to}>
      <Svg>
        <Globe v={v} tone="ink" />
        <Light v={v} place={GUANGDONG} t={C.s4.only + 20} text="Dec 21" side={-1} />
        <Light v={v} place={SEOUL} t={C.s4.only - 230} text="Dec 17" side={-1} />
        <Light v={v} place={CHENGDU} t={C.s4.only + 270} text="Dec 23" side={1} />
      </Svg>
      <Lbl y={226} text="Three deals, seven days" at={C.s4.it + 160} size={92} color={P} />
    </Scene>
  );
};

// ── S8 (red) ── object, buyer and stage per place; then the whole ball
const Stand: React.FC<{ v: View; place: [number, number]; t: number; who: string; what: string; whatAt: number; whatOut?: number; dx?: number; dy?: number; out: number; children: React.ReactNode }> = ({ v, place, t, who, what, whatAt, whatOut, dx = 0, dy = 0, out, children }) => {
  const ms = useMs(), sp = useSpringX(), s = at(v, ...place), k = Math.max(0.64, v.r / COAST.r);
  const f = pr(ms, t - 320, 320), hit = ms < t ? 0 : 1 - sp(t, 7, 200, 0.6), o = 1 - pr(ms, out, 160);
  if (f <= 0) return null;
  const txt = (y: number, text: string, size: number, at0: number, w: number, bg: string, fg: string, gone = out) => { const q = ms < at0 - 160 ? 0 : sp(at0 - 160, 11, 190, 0.6); return q > 0 ? <g transform={`translate(0 ${y}) scale(${Math.min(1.05, q)})`} opacity={o * (1 - pr(ms, gone, 160))}><rect x={-w / 2} y={-size * 0.66} width={w} height={size * 1.32} rx={size * 0.28} fill={bg} /><text y={size * 0.35} textAnchor="middle" style={line(size, fg)} fill={fg}>{text}</text></g> : null; };
  return (
    <g transform={`translate(${s.x + dx * k} ${s.y + dy * k}) scale(${k})`}>
      <ellipse rx={150 * f} ry={24 * f} fill="rgba(0,0,0,0.35)" />
      <g transform={`translate(0 ${-900 * (1 - f * f)}) scale(${1 + 0.1 * hit} ${1 - 0.1 * hit})`}>{children}</g>
      {txt(54, who, 58, t + 160, who.length * 34 + 56, K, P)}
      {what.split("|").map((w, i) => <React.Fragment key={i}>{txt(128 + i * 62, w, 50, whatAt + i * 60, w.length * 25 + 44, P, K, whatOut)}</React.Fragment>)}
    </g>
  );
};
export const OnTheCoast: React.FC<Win> = ({ from, to }) => {
  const ms = useMs(), back: View = { lon: 115, lat: -15, r: 0.86 * COAST.r, x: 540, y: 620 + 0.86 * COAST.r };
  const v = mix(COAST, back, io(pr(ms, C.s8.same - 330, 640)));
  const out = C.s8.same - 340;
  return (
    <Scene from={from} to={to}>
      <Svg>
        <Globe v={v} tone="red" />
        <Stand v={v} place={SEOUL} t={C.s8.bought3} who="Menarini" what="drug sold|in Korea" whatAt={C.s8.already} out={out}>
          <path d="M 0 0 V -110" stroke="#5d666c" strokeWidth={20} strokeLinecap="round" /><KoreaSign x={0} y={-215} s={0.82} />
          <PinkTablet x={0} y={-34} s={0.42} />
        </Stand>
        <Stand v={v} place={CHENGDU} t={C.s8.bought2} who="Pfizer" what="early|discovery" whatAt={C.s8.early} whatOut={C.s8.bought3} dx={-16} dy={-60} out={out}><Jar x={0} y={0} s={0.84} solid /></Stand>
        <Stand v={v} place={GUANGDONG} t={C.s8.deal + 100} who="AbbVie" what="late-stage|data" whatAt={C.s8.late} whatOut={C.s8.bought2} out={out}>
          <g transform="translate(0 -146) scale(0.34)"><Scale w={860} h={860} win={264}><Ruler y={-860 / 2 + 43 + 96} half={340} v={22} nums={false} /></Scale><Syringe x={0} y={180} rot={-24} s={0.98} /></g>
        </Stand>
      </Svg>
      <Lbl y={222} text="Same region" at={C.s8.region + 170} size={150} color={P} />
      <Lbl y={384} text="three different needs" at={C.s8.different} size={104} color={P} />
    </Scene>
  );
};
