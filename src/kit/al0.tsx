// KIT · al0 — three Asia licensing deals REEL (9:16, 2026-12-24): the cast shared by al1–al3. Limits: FACTS.md "Drawing limits".
// Globe = land only, one colour, no borders · Scale = bathroom scale from above · Syringe = the route (device not stated) · Jar = nothing found yet · KoreaSign = lit pharmacy sign
import React from "react";
import land from "../land.json";
import { line } from "./inovio";
import { lerp } from "./elora";
import { K, P, R } from "./ml0";

export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const pr = (ms: number, t0: number, d: number) => cl((ms - t0) / d);
export const io = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const outq = (t: number) => 1 - (1 - t) * (1 - t);

// ── the globe ── orthographic: centre (lon, lat), radius r, seated at (x, y)
export type View = { lon: number; lat: number; r: number; x: number; y: number };
const D = Math.PI / 180;
/** screen seat of a place; `h` lifts it off the surface (1 = on it); `up` = how much it faces us (< 0: behind) */
export const at = (v: View, lon: number, lat: number, h = 1) => {
  const a = (lon - v.lon) * D, p = lat * D, q = v.lat * D;
  return { x: v.x + v.r * h * Math.cos(p) * Math.sin(a), y: v.y - v.r * h * (Math.cos(q) * Math.sin(p) - Math.sin(q) * Math.cos(p) * Math.cos(a)), up: Math.sin(q) * Math.sin(p) + Math.cos(q) * Math.cos(p) * Math.cos(a) };
};
const inside = (ring: number[][], x: number, y: number) => ring.reduce((c, a, i) => { const b = ring[(i + 1) % ring.length]; return (a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] ? !c : c; }, false);
/** one path per land mass. A mass that covers the point opposite the view winds round the whole rim, so the disc is subtracted from it (even-odd) */
const landPaths = (v: View) => { const lo = ((((v.lon + 180) % 360) + 540) % 360) - 180, la = -v.lat, disc = `M ${v.x - v.r} ${v.y} a ${v.r} ${v.r} 0 1 0 ${2 * v.r} 0 a ${v.r} ${v.r} 0 1 0 ${-2 * v.r} 0 Z`; return (land as number[][][]).map((ring) => {
  let seen = false;
  const pts = ring.map(([lo, la]) => {
    const s = at(v, lo, la);
    if (s.up >= 0) { seen = true; return `${s.x.toFixed(1)} ${s.y.toFixed(1)}`; }
    const dx = s.x - v.x, dy = s.y - v.y, l = Math.hypot(dx, dy) || 1; // behind the ball: held on its rim
    return `${(v.x + (dx / l) * v.r).toFixed(1)} ${(v.y + (dy / l) * v.r).toFixed(1)}`;
  });
  return seen ? `M ${pts.join(" L ")} Z${inside(ring, lo, la) ? ` ${disc}` : ""}` : "";
}).filter(Boolean); };
const grid = (v: View) => {
  const run = (f: (i: number) => [number, number], n: number) => { let d = "", on = false; for (let i = 0; i <= n; i++) { const s = at(v, ...f(i)); if (s.up > 0) { d += `${on ? "L" : "M"} ${s.x.toFixed(1)} ${s.y.toFixed(1)} `; on = true; } else on = false; } return d; };
  return [...Array.from({ length: 24 }, (_, k) => run((i) => [k * 15, -80 + i * 4], 40)), ...Array.from({ length: 11 }, (_, k) => run((i) => [i * 4, -75 + k * 15], 90))].join(" ");
};
const SEA = {
  ink: { a: "#1f4256", b: "#102836", c: "#050d13", land: "#6f8c9b", edge: "#a9c0cc", rim: "#a9cbe0", grid: "rgba(255,255,255,0.09)" },
  red: { a: "#7d0c14", b: "#5f080f", c: "#350408", land: "#ee2d39", edge: "#ff8f95", rim: "#ffb9bd", grid: "rgba(255,255,255,0.13)" },
};
export const Globe: React.FC<{ v: View; tone: keyof typeof SEA }> = ({ v, tone }) => {
  const c = SEA[tone], lands = landPaths(v);
  return (
    <g>
      <defs>
        <radialGradient id={`alSea${tone}`} gradientUnits="userSpaceOnUse" cx={v.x - v.r * 0.3} cy={v.y - v.r * 0.35} r={v.r * 1.35}><stop offset="0" stopColor={c.a} /><stop offset="0.5" stopColor={c.b} /><stop offset="1" stopColor={c.c} /></radialGradient>
        <radialGradient id="alShade" gradientUnits="userSpaceOnUse" cx={v.x - v.r * 0.32} cy={v.y - v.r * 0.38} r={v.r * 1.4}><stop offset="0" stopColor="#000" stopOpacity={0} /><stop offset="0.6" stopColor="#000" stopOpacity={0.08} /><stop offset="1" stopColor="#000" stopOpacity={0.62} /></radialGradient>
        <clipPath id="alBall"><circle cx={v.x} cy={v.y} r={v.r} /></clipPath>
      </defs>
      <circle cx={v.x} cy={v.y} r={v.r + 14} fill={c.rim} opacity={0.16} />
      <circle cx={v.x} cy={v.y} r={v.r} fill={`url(#alSea${tone})`} />
      <g clipPath="url(#alBall)">
        <path d={grid(v)} fill="none" stroke={c.grid} strokeWidth={2.5} />
        <g transform={`translate(${v.r * 0.004} ${v.r * 0.007})`} fill="rgba(0,0,0,0.4)" fillRule="evenodd">{lands.map((d, i) => <path key={i} d={d} />)}</g>
        <g fill={c.land} stroke={c.edge} strokeWidth={2} strokeLinejoin="round" fillRule="evenodd">{lands.map((d, i) => <path key={i} d={d} />)}</g>
        <circle cx={v.x} cy={v.y} r={v.r} fill="url(#alShade)" />
      </g>
      <circle cx={v.x} cy={v.y} r={v.r} fill="none" stroke={c.rim} strokeWidth={3} opacity={0.6} />
    </g>
  );
};
export const GUANGDONG: [number, number] = [113.4, 23.1], CHENGDU: [number, number] = [104.07, 30.67], SEOUL: [number, number] = [127, 37.5], CHICAGO: [number, number] = [-88, 42];
/** the close view of the coast, shared by S4 and S8 */
export const COAST: View = { lon: 115, lat: 30.5, r: 2150, x: 540, y: 1010 };

// ── the syringe ── lies along x, needle to the right, 700 long, centred on (0, 0)
export const Syringe: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <linearGradient id="alBar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#dbe7ee" /><stop offset="1" stopColor="#8fa3b0" /></linearGradient>
      <linearGradient id="alLiq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe4f5" /><stop offset="0.5" stopColor="#7fc1de" /><stop offset="1" stopColor="#3f86a8" /></linearGradient>
      <linearGradient id="alRod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fafafa" /><stop offset="1" stopColor="#9aa1a6" /></linearGradient>
    </defs>
    <rect x={-330} y={-15} width={230} height={30} rx={6} fill="url(#alRod)" stroke="#7b848a" strokeWidth={2.5} />
    <rect x={-352} y={-52} width={26} height={104} rx={11} fill="url(#alRod)" stroke="#7b848a" strokeWidth={2.5} />
    <path d="M 226 0 H 356" stroke="#5f686e" strokeWidth={8} strokeLinecap="round" /><path d="M 226 -1.5 H 354" stroke="#eef2f4" strokeWidth={3.5} strokeLinecap="round" />
    <path d="M 186 -26 L 234 -13 V 13 L 186 26 Z" fill="#c9d3d9" stroke="#7b848a" strokeWidth={2.5} />
    <rect x={-150} y={-50} width={340} height={100} rx={18} fill="url(#alBar)" stroke="#6d7c86" strokeWidth={4} />
    <rect x={-74} y={-42} width={256} height={84} rx={12} fill="url(#alLiq)" />
    <rect x={-104} y={-43} width={34} height={86} rx={9} fill="#2b2f33" />
    <rect x={-168} y={-78} width={26} height={156} rx={12} fill="url(#alRod)" stroke="#7b848a" strokeWidth={2.5} />
    {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${-44 + i * 20} 42 v ${i % 5 ? -16 : -30}`} stroke="#24485a" strokeWidth={3.5} />)}
    <path d="M -128 -32 H 166" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} />
  </g>
);

// ── the bathroom scale, from above ── w × h, centred on (0, 0); its dark window is WIN of the way down
export const Scale: React.FC<{ w: number; h: number; win: number; children?: React.ReactNode }> = ({ w, h, win, children }) => {
  const m = w * 0.05, mt = -h / 2 + m + win + m * 0.8, mh = h / 2 - m - mt;
  return (
    <g>
      <defs>
        <linearGradient id="alSc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#e6eaec" /><stop offset="1" stopColor="#b4bcc1" /></linearGradient>
        <linearGradient id="alMat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#474d52" /><stop offset="1" stopColor="#2b2f33" /></linearGradient>
        <linearGradient id="alWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#05080a" /><stop offset="1" stopColor="#1c262c" /></linearGradient>
      </defs>
      <rect x={-w / 2 + 10} y={-h / 2 + 26} width={w} height={h} rx={w * 0.09} fill="rgba(0,0,0,0.3)" style={{ filter: "blur(16px)" }} />
      <rect x={-w / 2} y={-h / 2 + 12} width={w} height={h} rx={w * 0.09} fill="#868f95" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.09} fill="url(#alSc)" stroke="#fff" strokeWidth={4} />
      <rect x={-w / 2 + m} y={mt} width={w - 2 * m} height={mh} rx={w * 0.05} fill="url(#alMat)" />
      {Array.from({ length: Math.floor(mh / 26) - 1 }, (_, i) => <path key={i} d={`M ${-w / 2 + m * 1.9} ${mt + 26 * (i + 1)} H ${w / 2 - m * 1.9}`} stroke="#5d656b" strokeWidth={5} strokeLinecap="round" />)}
      <rect x={-w / 2 + m} y={-h / 2 + m} width={w - 2 * m} height={win} rx={w * 0.04} fill="url(#alWin)" stroke="#8f989e" strokeWidth={5} />
      {children}
      <path d={`M ${-w / 2 + m * 1.7} ${-h / 2 + m * 1.35} H ${w / 2 - m * 5}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.2} />
    </g>
  );
};
/** the window's ruler: one tick = 1%, 0 to −30, the needle at −v */
export const Ruler: React.FC<{ y: number; half: number; v: number; nums?: boolean }> = ({ y, half, v, nums = true }) => {
  const x = (p: number) => -half + (p / 30) * 2 * half;
  return (
    <g>
      {Array.from({ length: 31 }, (_, i) => <path key={i} d={`M ${x(i)} ${y} v ${i % 10 ? (i % 5 ? 28 : 40) : 54}`} stroke={i <= v && i > 0 ? R : "#dfe6ea"} strokeWidth={i % 10 ? 5 : 8} strokeLinecap="round" />)}
      {nums ? [0, 10, 20, 30].map((n) => <text key={n} x={x(n)} y={y - 14} textAnchor="middle" style={line(38, "#c3ccd1")} fill="#c3ccd1">{n ? `${n}%` : "0"}</text>) : null}
      <path d={`M ${x(v)} ${y - 6} V ${y + 72}`} stroke={R} strokeWidth={13} strokeLinecap="round" /><circle cx={x(v)} cy={y + 78} r={14} fill={R} />
    </g>
  );
};

// ── the empty bell jar on its plinth ── foot at (0, 0), 1 unit = 100px at s 1; 300 wide, 400 tall
export const Jar: React.FC<{ x: number; y: number; s?: number; solid?: boolean }> = ({ x, y, s = 1, solid }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="alPl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#e4e8ea" /><stop offset="1" stopColor="#9da7ad" /></linearGradient>
      <linearGradient id="alGl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#eaf6fb" stopOpacity={0.85} /><stop offset="0.25" stopColor="#cfe5ef" stopOpacity={0.35} /><stop offset="0.75" stopColor="#bcd8e5" stopOpacity={0.35} /><stop offset="1" stopColor="#7fa3b5" stopOpacity={0.75} /></linearGradient>
    </defs>
    <ellipse cx={0} cy={0} rx={165} ry={26} fill="rgba(0,0,0,0.28)" />
    <path d="M -130 -150 V -8 A 130 26 0 0 0 130 -8 V -150 Z" fill="url(#alPl)" stroke="#8d979d" strokeWidth={3} />
    <ellipse cx={0} cy={-150} rx={150} ry={32} fill="#8d979d" /><ellipse cx={0} cy={-158} rx={150} ry={32} fill="#f7f9fa" stroke="#b9c2c7" strokeWidth={3} />
    {solid ? <path d="M -112 -164 V -300 A 112 112 0 0 1 112 -300 V -164 A 112 24 0 0 1 -112 -164 Z" fill="#e6f1f6" opacity={0.9} /> : null}
    <path d="M -112 -164 V -300 A 112 112 0 0 1 112 -300 V -164 A 112 24 0 0 1 -112 -164 Z" fill="url(#alGl)" stroke="#6f8794" strokeWidth={5} />
    <circle cx={0} cy={-428} r={17} fill="#dce6eb" stroke="#6f8794" strokeWidth={5} />
    <path d="M -84 -190 V -296 A 84 84 0 0 1 -34 -374" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.95} />
  </g>
);

// ── the Korean pharmacy sign (the syllable for "medicine", drawn so the render farm needs no Hangul font) ── 300 square, centred
export const KoreaSign: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => {
  const c = on > 0.5 ? "#ffffff" : "#6e5a5a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id="alLit" cx="0.4" cy="0.32" r="0.9"><stop offset="0" stopColor="#ff6a70" /><stop offset="0.55" stopColor="#f4212d" /><stop offset="1" stopColor="#b80f19" /></radialGradient>
        <radialGradient id="alHalo" cx="0.5" cy="0.5" r="0.5"><stop offset="0.45" stopColor="#ff4650" stopOpacity={0.6} /><stop offset="1" stopColor="#ff4650" stopOpacity={0} /></radialGradient>
      </defs>
      <circle r={300} fill="url(#alHalo)" opacity={on} />
      <circle cy={9} r={158} fill="#3a3f43" /><circle r={158} fill="#e9edef" /><circle r={142} fill={on > 0.5 ? "url(#alLit)" : "#3a2a2c"} />
      <g fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round">
        <circle cx={-38} cy={-42} r={33} /><path d="M 40 -92 V 14 M 40 -58 H 78 M 40 -24 H 78 M -48 44 H 42 V 96" />
      </g>
    </g>
  );
};
/** tegoprazan: a plain light-pink oblong film-coated tablet, 480 × 200 */
export const PinkTablet: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="alPk" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#ffe9ea" /><stop offset="0.5" stopColor="#f8c6ca" /><stop offset="1" stopColor="#dd969d" /></linearGradient>
      <linearGradient id="alPs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#c7848b" /><stop offset="0.45" stopColor="#e3a3a9" /><stop offset="1" stopColor="#a8646b" /></linearGradient>
    </defs>
    <rect x={-240} y={-66} width={480} height={184} rx={92} fill="url(#alPs)" />
    <rect x={-240} y={-104} width={480} height={184} rx={92} fill="url(#alPk)" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} />
    <rect x={-206} y={-78} width={412} height={132} rx={66} fill="none" stroke="#efb1b7" strokeWidth={6} />
    <path d="M -168 -66 Q -140 -84 -90 -84 H 40" stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none" opacity={0.9} />
  </g>
);
export { K, P, R, lerp, line };
