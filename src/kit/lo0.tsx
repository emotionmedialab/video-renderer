// KIT · lo0 — the cast of the Lohypto LONG (16:9, 2026-12-25): one look each (PLAN.md). No timing here, except the proof page's ring progress passed in.
import React from "react";
import { Img, staticFile } from "remotion";
import { useP3, useZ } from "./camera";
import { abs, full } from "./fd0";
import { Grad, K, P, R, T } from "./gz0";
import { Organ } from "./cap0";
import { DISPLAY } from "./core";
export { Organ };

export const DefsL: React.FC = () => (
  <defs>
    <radialGradient id="loW" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f2f4f5" /><stop offset="1" stopColor="#b9c1c6" /></radialGradient>
    <radialGradient id="loY" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff3b8" /><stop offset="0.6" stopColor="#f3cf52" /><stop offset="1" stopColor="#b98a17" /></radialGradient>
    <radialGradient id="loO" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffe0ad" /><stop offset="0.55" stopColor="#f59a2c" /><stop offset="1" stopColor="#a9560a" /></radialGradient>
    <radialGradient id="loWa" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#e8f7ff" /><stop offset="0.55" stopColor="#6fb8e4" /><stop offset="1" stopColor="#2b6d9c" /></radialGradient>
    <radialGradient id="loKi" cx="0.62" cy="0.28" r="0.95"><stop offset="0" stopColor="#d9836f" /><stop offset="0.5" stopColor="#a5473b" /><stop offset="1" stopColor="#5c1e1b" /></radialGradient>
    <radialGradient id="loAd" cx="0.4" cy="0.2" r="1"><stop offset="0" stopColor="#ffe3a0" /><stop offset="0.55" stopColor="#dba23c" /><stop offset="1" stopColor="#8a5a12" /></radialGradient>
    <radialGradient id="loBr" cx="0.36" cy="0.25" r="0.95"><stop offset="0" stopColor="#f9d3cd" /><stop offset="0.55" stopColor="#dc9b95" /><stop offset="1" stopColor="#945551" /></radialGradient>
    <Grad id="loHg" c={["#8f999f", "#ffffff", "#d5dbdf", "#747d83"]} /><Grad id="loCase" c={["#3a4046", "#5c646b", "#2a2e32"]} /><Grad id="loWood" c={["#8d6544", "#b98a60", "#6e4b30"]} /><Grad id="loVes" c={["#e2555c", "#a8141e", "#6b0a11"]} v />
  </defs>
);
/** THE DRUG, face on: white round tablet with its L (Lohypto 50 mg) or yellow with BX (Baxfendy 2 mg) */
export const Tablet: React.FC<{ x: number; y: number; r: number; bax?: boolean; rot?: number; plain?: string }> = ({ x, y, r, bax, rot = 0, plain }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 100})`}>
    <circle cx={5} cy={9} r={100} fill="rgba(0,0,0,0.3)" /><circle r={100} fill={plain ?? (bax ? "url(#loY)" : "url(#loW)")} stroke={bax ? "#a67a12" : "#a7b0b6"} strokeWidth={4} /><circle r={80} fill="none" stroke={bax ? "#c79a28" : "#ccd3d7"} strokeWidth={4} />
    {plain ? null : <g><text x={0} y={bax ? 30 : 38} textAnchor="middle" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: bax ? 82 : 112, letterSpacing: "-0.04em" }} fill={bax ? "#a27611" : "#9aa4ab"}>{bax ? "BX" : "L"}</text></g>}
    <path d="M -70 -36 Q -48 -74 -6 -80" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
  </g>
);
/** the same tablet lying flat, seen from the side and a little above */
export const TabletFlat: React.FC<{ x: number; y: number; r: number; bax?: boolean; tone?: [string, string] }> = ({ x, y, r, bax, tone }) => { const c = tone ?? (bax ? ["#f7dc74", "#b98a17"] : ["#ffffff", "#b3bcc2"]); return <g transform={`translate(${x} ${y}) scale(${r / 100})`}><ellipse cx={6} cy={40} rx={108} ry={18} fill="rgba(0,0,0,0.3)" /><path d="M -100 -10 V 14 Q -90 44 0 46 Q 90 44 100 14 V -10 Z" fill={c[1]} /><ellipse cy={-10} rx={100} ry={36} fill={c[0]} stroke={c[1]} strokeWidth={4} />{tone ? null : <text x={0} y={bax ? 6 : 8} textAnchor="middle" transform="scale(1 0.42)" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: bax ? 62 : 84 }} fill={bax ? "#a27611" : "#9aa4ab"}>{bax ? "BX" : "L"}</text>}</g>; };
/** THE COLUMN: a mercury manometer. Tube from y=foot-150 (value lo) up `h` px (value hi). v = reading. Ticks every `step` */
export const colY = (foot: number, h: number, lo: number, hi: number, v: number) => foot - 150 - (h * (v - lo)) / (hi - lo);
export const Column: React.FC<{ x: number; foot: number; h: number; lo: number; hi: number; v: number; step?: number; nums?: number; red?: [number, number]; grey?: [number, number] }> = ({ x, foot, h, lo, hi, v, step = 10, nums = 20, red, grey }) => {
  const y = (q: number) => colY(foot, h, lo, hi, q), top = y(hi) - 60, n = Math.round((hi - lo) / step);
  return (
    <g>
      <ellipse cx={x} cy={foot + 6} rx={220} ry={18} fill="rgba(0,0,0,0.42)" /><path d={`M ${x - 200} ${foot} L ${x - 170} ${foot - 56} H ${x + 170} L ${x + 200} ${foot} Z`} fill="url(#loCase)" stroke="#1c1f22" strokeWidth={4} />
      <rect x={x - 118} y={top} width={236} height={foot - 50 - top} rx={26} fill="url(#loCase)" stroke="#1c1f22" strokeWidth={4} /><rect x={x - 100} y={top + 18} width={200} height={foot - 86 - top} rx={16} fill="#f6f4ec" /><rect x={x - 100} y={top + 18} width={200} height={10} fill="rgba(0,0,0,0.12)" />
      {Array.from({ length: n + 1 }, (_, i) => { const q = lo + i * step, big = q % nums === 0; return <g key={i}><rect x={x + 26} y={y(q) - 2} width={big ? 32 : 18} height={4} fill="#3b4045" />{big ? <text x={x - 38} y={y(q) + 10} textAnchor="end" style={{ fontFamily: DISPLAY, fontWeight: 700, fontSize: 28, letterSpacing: "-0.03em" }} fill="#3b4045">{q}</text> : null}</g>; })}
      <rect x={x - 21} y={top + 34} width={42} height={foot - 130 - top - 34} rx={21} fill="#20262a" /><rect x={x - 15} y={y(v)} width={30} height={foot - 128 - y(v)} rx={4} fill="url(#loHg)" />
      {grey && grey[1] > grey[0] ? <rect x={x - 15} y={y(grey[1])} width={30} height={y(grey[0]) - y(grey[1])} fill="#7d878e" /> : null}{red && red[1] > red[0] ? <rect x={x - 15} y={y(red[1])} width={30} height={y(red[0]) - y(red[1])} fill={R} /> : null}
      <ellipse cx={x} cy={y(v)} rx={15} ry={6} fill="#fff" /><path d={`M ${x - 11} ${top + 54} V ${foot - 170}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.42} />
      <circle cx={x} cy={foot - 112} r={34} fill="url(#loHg)" stroke="#5f686e" strokeWidth={5} />
    </g>
  );
};
export const Brain: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M 40 96 Q 58 150 52 196 H 84 Q 92 140 88 92 Z" fill="#b97a74" /><path d="M 60 88 Q 112 70 150 92 Q 158 138 108 142 Q 66 140 60 88 Z" fill="#c4847e" stroke="#7d423e" strokeWidth={5} />{[0, 1, 2].map((i) => <path key={i} d={`M 72 ${102 + i * 12} Q 112 ${90 + i * 14} 148 ${106 + i * 9}`} stroke="#7d423e" strokeWidth={4} fill="none" />)}
    <path d="M -168 40 Q -200 -10 -168 -52 Q -164 -112 -104 -120 Q -66 -166 -6 -150 Q 52 -170 94 -132 Q 152 -124 164 -70 Q 200 -30 176 20 Q 172 74 118 82 Q 74 112 26 92 Q -8 112 -40 88 Q -86 104 -112 76 Q -160 78 -168 40 Z" fill="url(#loBr)" stroke="#7d423e" strokeWidth={6} />
    <path d="M -148 -20 Q -108 -52 -78 -22 Q -52 6 -88 32 M -96 -100 Q -62 -84 -72 -52 M -20 -138 Q -46 -98 -8 -76 Q 32 -54 2 -20 Q -30 6 6 40 M 72 -124 Q 44 -88 80 -66 Q 118 -44 88 -10 M 152 -52 Q 122 -26 144 2 Q 154 34 112 46 M -124 58 Q -96 38 -62 60 M 46 24 Q 74 6 86 40 Q 90 66 62 76" fill="none" stroke="#8f514d" strokeWidth={9} strokeLinecap="round" /><path d="M -130 -74 Q -96 -122 -44 -128" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} /></g>
);
/** a kidney, ~320×500, its hilum facing left; `cap` = the adrenal gland on top */
export const Kidney: React.FC<{ x: number; y: number; s?: number; flip?: boolean; cap?: boolean; cut?: boolean }> = ({ x, y, s = 1, flip, cap, cut }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M 40 -244 C 190 -260 224 -70 200 40 C 176 196 66 276 -50 244 C -134 216 -124 132 -72 90 C -30 54 -30 -8 -66 -50 C -122 -114 -98 -232 40 -244 Z" fill="url(#loKi)" stroke="#4a1614" strokeWidth={6} />
    {cut ? <g><path d="M 44 -196 C 150 -206 176 -60 158 34 C 138 154 60 220 -30 198 C -80 182 -76 134 -34 100 C 12 62 14 -14 -28 -62 C -70 -112 -50 -186 44 -196 Z" fill="#e7a793" />{[[-2, -140, -62], [74, -96, -28], [104, 0, 4], [82, 100, 36], [4, 164, 74]].map(([a, b, q], i) => <path key={i} transform={`translate(${a} ${b}) rotate(${q})`} d="M -46 0 Q 0 -44 44 -34 V 34 Q 0 44 -46 0 Z" fill="#9c3a34" stroke="#6b201d" strokeWidth={4} />)}<path d="M -96 20 Q -50 -14 -10 10 Q 24 20 -8 40 Q -50 62 -96 44 Z" fill="#f4d9a8" stroke="#b98a4c" strokeWidth={4} /></g> : null}
    <path d="M 70 -216 Q 160 -204 176 -90" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.32} />
    {cap ? <g><path d="M -86 -226 Q -40 -330 60 -352 Q 172 -342 198 -200 Q 150 -252 60 -256 Q -20 -258 -86 -226 Z" fill="url(#loAd)" stroke="#6f470c" strokeWidth={6} /><path d="M -10 -286 Q 50 -324 118 -302" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.5} /></g> : null}
  </g>
);
/** THE EVENT BOARD, 760×520, centred on (x, y): heart and brain windows, a readout under each. `lit` 0..1; readouts are blank by default (blank = nobody has counted, never 0) */
export const Board: React.FC<{ x: number; y: number; s?: number; lit?: number | [number, number]; a?: string; b?: string; lamp?: string }> = ({ x, y, s = 1, lit = 1, a = "heart attacks", b = "strokes", lamp = "#5a6167" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-372} y={-248} width={760} height={520} rx={34} fill="rgba(0,0,0,0.35)" /><rect x={-380} y={-260} width={760} height={520} rx={34} fill="url(#loCase)" stroke="#8b949a" strokeWidth={6} />{[[-344, -224], [344, -224], [-344, 224], [344, 224]].map(([p, q]) => <circle key={`${p}${q}`} cx={p} cy={q} r={9} fill="#aeb7bd" />)}
    {[-180, 180].map((d, i) => { const li = typeof lit === "number" ? lit : lit[i]; return <g key={d}><rect x={d - 158} y={-206} width={316} height={250} rx={20} fill={li > 0.5 ? "#f4f1e8" : "#22272b"} />{i ? <Brain x={d - 4} y={-92} s={0.62} /> : <Organ x={d} y={-82} s={0.52} />}<rect x={d - 158} y={-206} width={316} height={250} rx={20} fill="#14181b" opacity={0.75 * (1 - li)} /><rect x={d - 158} y={64} width={316} height={92} rx={12} fill="#0c0e10" stroke="#7b858c" strokeWidth={4} />{[-1, 0, 1].map((k) => <rect key={k} x={d + k * 92 - 36} y={78} width={72} height={64} rx={6} fill="#171b1e" stroke="#30373c" strokeWidth={3} />)}<T x={d} y={212} size={46} color={P}>{i ? b : a}</T></g>; })}
    <circle cx={0} cy={-228} r={13} fill={lamp} stroke="#1c1f22" strokeWidth={4} /></g>
);
export const Ball: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 24, o = 1 }) => <g opacity={o}><circle cx={x + 2} cy={y + 4} r={r} fill="rgba(0,0,0,0.25)" /><circle cx={x} cy={y} r={r} fill="url(#loO)" stroke="#8a4708" strokeWidth={2.5} /></g>;
export const Drop: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M 0 -30 Q 26 4 22 16 Q 16 34 0 34 Q -16 34 -22 16 Q -26 4 0 -30 Z" fill="url(#loWa)" stroke="#24618c" strokeWidth={3} /><path d="M -10 8 Q -10 20 0 24" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} /></g>;
export const Salt: React.FC<{ x: number; y: number; s?: number; o?: number; rot?: number }> = ({ x, y, s = 1, o = 1, rot = 12 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}><path d="M -18 -8 L 0 -20 L 18 -8 V 14 L 0 24 L -18 14 Z" fill="#ffffff" stroke="#8b969d" strokeWidth={3} /><path d="M -18 -8 L 0 4 L 18 -8 M 0 4 V 24" stroke="#8b969d" strokeWidth={3} fill="none" /><path d="M -18 -8 L 0 4 V 24 L -18 14 Z" fill="#cfd8dd" /></g>;
/** a hand-drawn ring round a run of words, corners round, so a long line is never cut through */
export const RingR: React.FC<{ x: number; y: number; w: number; h: number; p: number; sw?: number; c?: string }> = ({ x, y, w, h, p, sw = 6, c = R }) => { const r = h / 2; return p > 0 ? <path d={`M ${x + r} ${y + 2} L ${x + w - r} ${y - 3} Q ${x + w + 4} ${y} ${x + w} ${y + r} Q ${x + w} ${y + h} ${x + w - r} ${y + h + 2} L ${x + r} ${y + h - 2} Q ${x - 3} ${y + h} ${x} ${y + r} Q ${x} ${y} ${x + r + 26} ${y - 2}`} fill="none" stroke={c} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 2`} /> : null; };
export type Mk = { x0: number; y0: number; x1: number; y1: number; p: number; c?: string; hl?: boolean };
/** A REAL PAGE (never altered): image cropped from the PDF at y0..y1 pt; (x, y) = its top left on stage, k = px per pt. Marks are given in PDF points */
export const Proof: React.FC<{ src: string; x: number; y: number; k: number; y0: number; y1: number; marks: Mk[]; w?: number; round?: boolean; fade?: number }> = ({ src, x, y, k, y0, y1, marks, w = 612, round, fade }) => {
  const z = useZ(), p3 = useP3();
  return (
    <div style={{ ...full, ...p3, transform: z(0) || undefined }}>
      <div style={{ ...abs(x + 12, y + 18), width: w * k, height: (y1 - y0) * k, background: "rgba(0,0,0,0.45)", filter: "blur(18px)" }} />
      <Img src={staticFile(src)} style={{ ...abs(x, y), width: w * k, height: (y1 - y0) * k, borderRadius: round ? 12 : 4 }} />
      {fade ? <div style={{ ...abs(x, y + (y1 - y0) * k - fade), width: w * k, height: fade, background: "linear-gradient(180deg, rgba(255,255,255,0), #ffffff 70%)" }} /> : null}
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{marks.map((m, i) => m.hl ? <rect key={i} x={x + m.x0 * k} y={y + (m.y0 - y0) * k} width={(m.x1 - m.x0) * k * m.p} height={(m.y1 - m.y0) * k} fill={R} opacity={0.24} /> : <RingR key={i} x={x + m.x0 * k - 7} y={y + (m.y0 + 2.4 - y0) * k} w={(m.x1 - m.x0) * k + 14} h={(m.y1 - m.y0 - 2.8) * k} p={m.p} sw={4} c={m.c} />)}</svg>
    </div>
  );
};
