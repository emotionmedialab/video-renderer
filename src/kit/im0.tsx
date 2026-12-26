// KIT · im0 — the cast of the intismeran FACTORY long-form (16:9, 2026-12-24): one look each, never changes. No timing here.
import React from "react";
import { clamp01 } from "./core";
import { EASE } from "./plusone";
import { Grad, K, L, P, R, T } from "./gz0";

export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const Defs0: React.FC = () => (
  <defs>
    <Grad id="imGl" c={["#c9d2d8", "#ffffff", "#e9eff2", "#a3aeb5"]} /><Grad id="imSt" c={["#7f868c", "#f3f5f6", "#c3c9cd", "#6c7277"]} /><Grad id="imDk" c={["#4b5157", "#2a2d31", "#141517"]} /><Grad id="imRd" c={["#ff6a71", "#F4212D", "#a50f18"]} /><Grad id="imFl" c={["#ff8d92", "#f04a53", "#b5121b"]} /><Grad id="imGr" c={["#9aa1a7", "#6a7177", "#40464b"]} />
    <Grad id="imV" c={["#aeb6bb", "#6d757b", "#3a3f44"]} v /><radialGradient id="imTu" cx="0.36" cy="0.3" r="0.9"><stop offset="0" stopColor="#a5727c" /><stop offset="0.45" stopColor="#5d2f3c" /><stop offset="1" stopColor="#26101a" /></radialGradient>
    <radialGradient id="imLt"><stop offset="0" stopColor="#fff3cf" stopOpacity={0.85} /><stop offset="1" stopColor="#fff3cf" stopOpacity={0} /></radialGradient>
  </defs>
);
/** a room: wall + floor, both lit from the top left, drawn far past the frame so a push never finds an edge */
export const Room: React.FC<{ id: string; wall: [string, string]; floor: [string, string]; y: number; z?: number; children?: React.ReactNode }> = ({ id, wall, floor, y, z = -160, children }) => (
  <L z={z}><defs><Grad id={`${id}w`} c={wall} v /><Grad id={`${id}f`} c={floor} v /></defs><rect x={-900} y={-700} width={3720} height={y + 702} fill={`url(#${id}w)`} /><rect x={-900} y={y} width={3720} height={1200} fill={`url(#${id}f)`} />{children}</L>
);
/** the patient's mark: seven bars, a different pattern per patient `seed` */
export const Mark: React.FC<{ x: number; y: number; w: number; h: number; seed: number }> = ({ x, y, w, h, seed }) => (
  <g>{Array.from({ length: 7 }, (_, i) => { const u = w / 7, a = rnd(seed * 13 + i * 7); return <rect key={i} x={x + i * u} y={y + h * (1 - (0.35 + 0.65 * a))} width={u * 0.62} height={h * (0.35 + 0.65 * a)} rx={u * 0.2} fill={rnd(seed * 31 + i * 3) > 0.52 ? R : "#8d959b"} />; })}</g>
);
/** THE DOSE: a 200×400 glass vial, foot at (x, foot). fill 0..1 liquid · label 0..1 wraps on · seed = whose · name = printed on the label · tone grey = placebo */
export const Dose: React.FC<{ x: number; foot: number; s?: number; fill?: number; label?: number; seed?: number; name?: string; placebo?: boolean; shadow?: boolean; rot?: number; cap?: boolean }> = ({ x, foot, s = 1, fill = 1, label = 1, seed = 3, name, placebo, shadow = true, rot = 0, cap = true }) => (
  <g transform={`translate(${x} ${foot}) rotate(${rot}) scale(${s}) translate(-100 -400)`}>
    {shadow ? <ellipse cx={104} cy={402} rx={118} ry={13} fill="rgba(0,0,0,0.38)" /> : null}
    <path d="M 62 66 H 138 V 94 Q 196 106 196 152 V 376 Q 196 400 172 400 H 28 Q 4 400 4 376 V 152 Q 4 106 62 94 Z" fill="url(#imGl)" fillOpacity={fill > 0 ? 1 : 0.34} stroke="#8d989f" strokeWidth={5} />
    {cap ? null : <path d="M 62 66 H 138 V 94 H 62 Z" fill="#dfe6ea" fillOpacity={0.3} />}
    {fill > 0 ? <path d={`M 11 ${388 - 218 * fill} Q 100 ${400 - 218 * fill} 189 ${388 - 218 * fill} V 374 Q 189 393 170 393 H 30 Q 11 393 11 374 Z`} fill={placebo ? "#dfe8ec" : "url(#imFl)"} opacity={placebo ? 1 : 0.86} /> : null}
    <path d="M 24 132 V 366" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={fill > 0 ? 0.75 : 0.5} /><path d="M 180 150 V 180" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
    {cap ? <g><rect x={46} y={0} width={108} height={36} rx={11} fill={placebo ? "url(#imGr)" : "url(#imRd)"} /><rect x={42} y={34} width={116} height={34} rx={6} fill="url(#imSt)" /></g> : <rect x={50} y={54} width={100} height={16} rx={7} fill="#cfd8dd" stroke="#8d989f" strokeWidth={3} />}
    {label > 0 ? <g><clipPath id={`imlb${Math.round(x)}-${Math.round(foot)}-${seed}`}><rect x={2} y={190} width={196 * label} height={142} /></clipPath><g clipPath={`url(#imlb${Math.round(x)}-${Math.round(foot)}-${seed})`}><rect x={4} y={194} width={192} height={134} fill="#ffffff" stroke="#c4cacf" strokeWidth={3} />
      {name ? <T x={100} y={244} size={35} color={K}>{name}</T> : null}{placebo ? <T x={100} y={274} size={42} color={K}>placebo</T> : <Mark x={34} y={name ? 262 : 214} w={136} h={name ? 50 : 92} seed={seed} />}</g></g> : null}
  </g>
);
/** the tumor: a dark uneven nodule, radius ~100 at s=1 */
export const Nodule: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -92 8 Q -104 -46 -58 -66 Q -34 -104 16 -84 Q 62 -96 78 -50 Q 112 -18 88 26 Q 86 74 34 78 Q -4 106 -44 78 Q -92 70 -92 8 Z" fill="url(#imTu)" stroke="#1c0b12" strokeWidth={5} />
    {[[-40, -30, 20], [30, -40, 15], [44, 22, 22], [-26, 36, 17], [4, 0, 12]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#8d5564" opacity={0.6} />)}<path d="M -62 -40 Q -36 -78 8 -70" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} /></g>
);
/** the sample jar: 220×260, foot at (x, foot) */
export const Jar: React.FC<{ x: number; foot: number; s?: number }> = ({ x, foot, s = 1 }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-110 -260)`}><ellipse cx={112} cy={262} rx={124} ry={12} fill="rgba(0,0,0,0.35)" /><path d="M 12 56 H 208 V 234 Q 208 260 182 260 H 38 Q 12 260 12 234 Z" fill="url(#imGl)" stroke="#7d888f" strokeWidth={4} /><path d="M 20 96 Q 110 108 200 96 V 232 Q 200 252 180 252 H 40 Q 20 252 20 232 Z" fill="#f4d3c9" opacity={0.8} />
    <Nodule x={110} y={178} s={0.68} /><rect x={0} y={0} width={220} height={60} rx={14} fill="#f7f8f8" stroke="#a9b0b5" strokeWidth={4} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${20 + i * 20} 10 V 50`} stroke="#c9cfd3" strokeWidth={5} />)}<path d="M 32 82 V 226" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75} /></g>
);
export const BloodTube: React.FC<{ x: number; foot: number; s?: number }> = ({ x, foot, s = 1 }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-45 -300)`}><path d="M 8 50 H 82 V 262 Q 82 300 45 300 Q 8 300 8 262 Z" fill="url(#imGl)" stroke="#7d888f" strokeWidth={4} /><path d="M 13 120 H 77 V 260 Q 77 294 45 294 Q 13 294 13 260 Z" fill="#8c1420" /><rect x={0} y={0} width={90} height={56} rx={10} fill="#7d5bb0" stroke="#4e3575" strokeWidth={3} /><path d="M 22 74 V 256" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.65} /></g>
);
/** KEYTRUDA: a grey infusion bag, hung from (x, top); 240×400 at s=1 */
export const KBag: React.FC<{ x: number; top: number; s?: number; rot?: number; fill?: number }> = ({ x, top, s = 1, rot = 0, fill = 1 }) => (
  <g transform={`translate(${x} ${top}) rotate(${rot}) scale(${s})`}><path d="M 0 -18 V 12" stroke="#9aa0a6" strokeWidth={9} strokeLinecap="round" /><path d="M -118 34 Q -118 6 -90 6 H 90 Q 118 6 118 34 L 122 336 Q 122 376 80 382 H -80 Q -122 376 -122 336 Z" fill="url(#imGl)" stroke="#7d888f" strokeWidth={4} />
    <path d={`M -114 ${364 - 250 * fill} Q 0 ${376 - 250 * fill} 114 ${364 - 250 * fill} L 116 334 Q 116 370 78 375 H -78 Q -116 370 -116 334 Z`} fill="#b9c8d2" /><path d="M -118 34 Q -118 6 -90 6 H 90 Q 118 6 118 34 L 119 74 H -119 Z" fill="url(#imGr)" /><rect x={-104} y={164} width={208} height={106} rx={8} fill="#fff" stroke="#c4cacf" strokeWidth={3} /><T x={0} y={233} size={46} color={K}>Keytruda</T><path d="M -100 96 Q -102 220 -106 326" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.65} /><rect x={-9} y={380} width={18} height={34} rx={5} fill="#aeb8bf" /></g>
);
export const Pole0: React.FC<{ x: number; top: number; foot: number }> = ({ x, top, foot }) => (
  <g><ellipse cx={x} cy={foot + 4} rx={92} ry={11} fill="rgba(0,0,0,0.4)" /><rect x={x - 6} y={top} width={12} height={foot - top - 16} fill="url(#imSt)" /><path d={`M ${x - 46} ${top + 16} Q ${x - 46} ${top} ${x - 26} ${top} H ${x + 26} Q ${x + 46} ${top} ${x + 46} ${top + 16}`} fill="none" stroke="#c3c8cc" strokeWidth={9} strokeLinecap="round" /><path d={`M ${x} ${foot - 34} L ${x - 78} ${foot - 10} M ${x} ${foot - 34} L ${x + 78} ${foot - 10}`} stroke="#8c9197" strokeWidth={12} strokeLinecap="round" />{[-78, 0, 78].map((d) => <circle key={d} cx={x + d} cy={foot - 6} r={10} fill="#2b2e31" stroke="#9aa0a6" strokeWidth={3} />)}</g>
);
/** a patient seated in a reclining infusion chair, side on, facing right. 520×520 at s=1, floor at (x, foot) */
export const SK = ["#d9ab90", "#a8704f", "#eccab4", "#7f5640"], TOP = ["#5f7f9c", "#7a8b6f", "#93789b", "#a3763f"];
export const Seated: React.FC<{ x: number; foot: number; s?: number; who?: number; empty?: boolean }> = ({ x, foot, s = 1, who = 0, empty }) => (
  <g transform={`translate(${x} ${foot}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={250} ry={16} fill="rgba(0,0,0,0.38)" /><rect x={-120} y={-52} width={250} height={34} rx={10} fill="url(#imDk)" /><rect x={-130} y={-22} width={280} height={18} rx={8} fill="#6c7277" />
    <path d="M -232 -432 Q -256 -470 -214 -484 Q -172 -492 -158 -452 L -74 -190 H 150 Q 184 -190 188 -156 L 236 -42 Q 240 -20 214 -20 Q 196 -20 188 -40 L 150 -116 H -96 Q -134 -118 -146 -150 Z" fill="url(#imV)" stroke="#2b2f33" strokeWidth={5} /><path d="M -206 -446 L -112 -164" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.3} />
    {empty ? null : <g><path d="M -92 -214 Q -60 -236 0 -228 L 134 -222 Q 166 -218 172 -190 L 222 -60 L 186 -46 L 130 -168 H -40 Q -90 -168 -92 -214 Z" fill="#39424d" /><path d="M 182 -62 L 224 -72 L 262 -46 Q 268 -32 250 -30 H 196 Z" fill="#e9ecee" />
      <path d="M -150 -392 Q -106 -420 -72 -392 L -28 -214 Q -40 -186 -84 -194 Q -108 -198 -116 -226 Z" fill={TOP[who % 4]} /><path d="M -108 -372 Q -80 -388 -66 -352 L -34 -272 L 78 -262 Q 98 -258 94 -242 Q 90 -230 74 -232 L -56 -240 Q -74 -244 -82 -264 Z" fill={TOP[who % 4]} stroke="rgba(0,0,0,0.22)" strokeWidth={4} /><ellipse cx={92} cy={-248} rx={22} ry={13} fill={SK[who % 4]} />
      <path d="M -134 -404 L -92 -420 L -96 -452 H -138 Z" fill={SK[who % 4]} /><ellipse cx={-112} cy={-484} rx={42} ry={50} fill={SK[who % 4]} /><path d={who % 2 ? "M -160 -470 Q -168 -548 -104 -544 Q -66 -540 -68 -508 Q -108 -520 -122 -494 Q -128 -440 -152 -430 Z" : "M -156 -474 Q -164 -544 -106 -540 Q -70 -536 -70 -504 Q -112 -514 -124 -486 L -136 -470 Z"} fill={who % 3 ? "#2a201c" : "#8d8a87"} /><path d="M -72 -484 L -62 -472 L -72 -466 Z" fill={SK[who % 4]} /></g>}
  </g>
);
/** a drip line between two points with a slack belly */
export const Drip: React.FC<{ a: [number, number]; b: [number, number]; p?: number }> = ({ a, b, p = 1 }) => p > 0 ? <path d={`M ${a[0]} ${a[1]} C ${a[0]} ${a[1] + 150}, ${b[0] + 40} ${b[1] + 90}, ${b[0]} ${b[1]}`} fill="none" stroke="#dfe7eb" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} /> : null;

// ── THE FILLING LINE (S1, S23): belt top at y 790 · nozzle tower at 1180 · sample seat at 470 ─────────────────────────────────────
export const LINE = { belt: 790, nozzle: 1180, seat: 440, seatY: 470 };
export const Belt: React.FC<{ y: number; shift: number; x0?: number; x1?: number }> = ({ y, shift, x0 = -400, x1 = 2320 }) => (
  <g><rect x={x0} y={y} width={x1 - x0} height={26} rx={10} fill="#33383d" /><rect x={x0} y={y} width={x1 - x0} height={7} fill="#6d757b" />{Array.from({ length: Math.ceil((x1 - x0) / 80) }, (_, i) => <rect key={i} x={x0 + ((i * 80 + shift) % (x1 - x0) + (x1 - x0)) % (x1 - x0)} y={y + 9} width={8} height={15} fill="#111315" />)}
    <rect x={x0} y={y + 26} width={x1 - x0} height={56} fill="url(#imSt)" />{Array.from({ length: Math.ceil((x1 - x0) / 150) }, (_, i) => <g key={i}><circle cx={x0 + 60 + i * 150} cy={y + 54} r={17} fill="#4b5157" stroke="#22262a" strokeWidth={4} /><circle cx={x0 + 60 + i * 150} cy={y + 54} r={5} fill="#c9cfd3" /></g>)}{Array.from({ length: Math.ceil((x1 - x0) / 520) }, (_, i) => <rect key={i} x={x0 + 180 + i * 520} y={y + 82} width={44} height={400} fill="url(#imDk)" />)}</g>
);
/** the filler: a steel tower whose needle drops by `dip` px; `lamp` colour; feed pipe from the sample seat fills with `feed` 0..1 */
export const Filler: React.FC<{ dip: number; lamp: string; feed: number; seatLit: number }> = ({ dip, lamp, feed, seatLit }) => {
  const x = LINE.nozzle, sx = LINE.seat, sy = LINE.seatY, pipe = `M ${sx} ${sy + 26} V 640 H 800 V 196 H ${x - 130}`;
  return (
    <g>
      <path d={pipe} fill="none" stroke="#5a6167" strokeWidth={46} strokeLinejoin="round" /><path d={pipe} fill="none" stroke="#cfd6da" strokeWidth={32} strokeLinejoin="round" /><path d={pipe} fill="none" stroke="#33383d" strokeWidth={18} strokeLinejoin="round" />{feed > 0 ? <path d={pipe} fill="none" stroke="#7fd08a" strokeWidth={18} strokeLinejoin="round" pathLength={1} strokeDasharray={`${feed} 2`} /> : null}
      <g transform={`translate(0 ${dip})`}><rect x={x - 20} y={290} width={40} height={60} fill="url(#imSt)" /></g><rect x={x - 200} y={70} width={400} height={330} rx={30} fill="url(#imSt)" stroke="#5f656a" strokeWidth={5} /><rect x={x - 200} y={318} width={400} height={26} fill="#8b9197" opacity={0.7} /><rect x={x - 148} y={120} width={190} height={120} rx={14} fill="#17191b" stroke="#5f656a" strokeWidth={6} /><path d={`M ${x - 130} 190 h 40 l 16 -34 l 26 60 l 18 -26 h 54`} fill="none" stroke={lamp} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" /><circle cx={x + 118} cy={180} r={36} fill={lamp} stroke="#33383d" strokeWidth={8} /><path d={`M ${x + 98} 166 q 12 -16 28 -12`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.8} />
      <rect x={x + 240 - 40} y={230} width={56} height={760} fill="url(#imDk)" /><g transform={`translate(0 ${dip})`}><rect x={x - 46} y={330} width={92} height={74} fill="url(#imDk)" /><path d={`M ${x - 34} 400 H ${x + 34} L ${x + 9} 462 V 520 H ${x - 9} V 462 Z`} fill="url(#imSt)" stroke="#5f656a" strokeWidth={3} /></g>
      <path d={`M ${x - 60} 400 L ${x - 330} 800 H ${x + 330} L ${x + 60} 400 Z`} fill="#ffe7b0" opacity={0.13} /><ellipse cx={x} cy={792} rx={330} ry={22} fill="#ffe7b0" opacity={0.2} /><ellipse cx={sx} cy={sy - 60} rx={230} ry={190} fill="url(#imLt)" opacity={seatLit} /><path d={`M ${sx - 150} ${sy + 20} H ${sx + 150} L ${sx + 118} ${sy + 74} H ${sx - 118} Z`} fill="url(#imSt)" stroke="#5f656a" strokeWidth={4} /><ellipse cx={sx} cy={sy + 20} rx={150} ry={22} fill="#d9dfe2" stroke="#5f656a" strokeWidth={4} /><ellipse cx={sx} cy={sy + 20} rx={116} ry={15} fill="#22262a" />
    </g>
  );
};
/** one message: a wavy ribbon of `n` pieces from x0 to x1; piece i is present when `on(i)` > 0 */
export const ribbonY = (x: number, y: number, a: number, len: number) => y + Math.sin((x / len) * Math.PI * 2) * a;
export const Pieces: React.FC<{ x0: number; x1: number; y: number; n: number; a?: number; len?: number; r?: number }> = ({ x0, x1, y, n, a = 46, len = 520, r = 17 }) => <>{Array.from({ length: n }, (_, i) => { const x = x0 + ((x1 - x0) * i) / (n - 1); return <Piece key={i} x={x} y={ribbonY(x, y, a, len)} r={r} rot={(Math.atan2(ribbonY(x + 4, y, a, len) - ribbonY(x, y, a, len), 4) * 180) / Math.PI} />; })}</>;
export const Piece: React.FC<{ x: number; y: number; r?: number; rot?: number; grey?: boolean }> = ({ x, y, r = 17, rot = 0, grey }) => <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-r * 0.95} y={-r} width={r * 1.9} height={r * 2} rx={r * 0.45} fill={grey ? "url(#imGr)" : "url(#imRd)"} stroke={grey ? "#33383d" : "#7c0a12"} strokeWidth={2.5} /><rect x={-r * 0.6} y={-r * 0.72} width={r * 1.1} height={r * 0.36} rx={r * 0.16} fill="#fff" opacity={0.5} /></g>;
/** dots of an impact: gone in 450ms */
export const Burst: React.FC<{ ms: number; at: number; x: number; y: number; c?: string; n?: number; r?: number }> = ({ ms, at, x, y, c = P, n = 9, r = 150 }) => { const q = clamp01((ms - at) / 450); return q <= 0 || q >= 1 ? null : <g>{Array.from({ length: n }, (_, i) => { const a = Math.PI * (1.05 + (0.9 * i) / (n - 1)); return <circle key={i} cx={x + Math.cos(a) * r * EASE(q)} cy={y + Math.sin(a) * r * 0.7 * EASE(q) + 60 * q * q} r={11 * (1 - q)} fill={c} />; })}</g>; };
/** a person from the waist up, facing us, 300×420 at s=1, waist at (x, foot). `seed` prints the patient's mark on a badge; `coat` = a doctor */
export const Person: React.FC<{ x: number; foot: number; s?: number; who?: number; seed?: number; coat?: boolean }> = ({ x, foot, s = 1, who = 0, seed, coat }) => (
  <g transform={`translate(${x} ${foot}) scale(${s})`}>
    <path d="M -150 0 V -120 Q -150 -210 -56 -222 H 56 Q 150 -210 150 -120 V 0 Z" fill={coat ? "#f3f6f7" : TOP[who % 4]} stroke="rgba(0,0,0,0.18)" strokeWidth={4} /><path d="M 96 -160 V 0 M -96 -160 V 0" stroke="rgba(0,0,0,0.16)" strokeWidth={5} />
    {coat ? <g><path d="M -46 -222 L 0 -110 L 46 -222 Z" fill="#7fa3bd" /><path d="M -56 -224 L 0 -90 V 0 M 56 -224 L 0 -90" stroke="#b9c3c8" strokeWidth={6} fill="none" /><path d="M -34 -222 Q -46 -120 -10 -104 M 34 -222 Q 50 -150 34 -110" stroke="#2b2f33" strokeWidth={7} fill="none" strokeLinecap="round" /><circle cx={34} cy={-104} r={13} fill="url(#imSt)" stroke="#2b2f33" strokeWidth={4} /></g> : null}
    <path d="M -30 -214 V -262 H 30 V -214 Q 0 -186 -30 -214 Z" fill={SK[who % 4]} /><path d="M -30 -248 Q 0 -222 30 -248 V -262 H -30 Z" fill="rgba(0,0,0,0.14)" /><ellipse cx={0} cy={-322} rx={62} ry={74} fill={SK[who % 4]} /><circle cx={-62} cy={-318} r={12} fill={SK[who % 4]} /><circle cx={62} cy={-318} r={12} fill={SK[who % 4]} />
    <path d={who % 2 ? "M -66 -300 Q -84 -410 0 -412 Q 84 -410 66 -300 Q 62 -356 20 -362 Q -40 -366 -66 -300 Z" : "M -64 -326 Q -72 -404 0 -406 Q 72 -404 64 -326 Q 54 -364 0 -366 Q -54 -364 -64 -326 Z"} fill={who % 3 ? "#2a201c" : "#8d8a87"} />
    <circle cx={-23} cy={-318} r={6} fill="#231a17" /><circle cx={23} cy={-318} r={6} fill="#231a17" /><path d="M -20 -282 Q 0 -270 20 -282" fill="none" stroke="#6e4435" strokeWidth={5} strokeLinecap="round" /><path d="M -34 -334 h 20 M 14 -334 h 20" stroke="#4a352c" strokeWidth={5} strokeLinecap="round" />
    {seed != null ? <g><rect x={-62} y={-150} width={124} height={82} rx={8} fill="#fff" stroke="#c4cacf" strokeWidth={3} /><Mark x={-46} y={-138} w={96} h={58} seed={seed} /></g> : null}
  </g>
);
/** a graduated cylinder, 250 wide, 100% at foot-540. level 0..1 */
export const cylY = (foot: number, v: number) => foot - 26 - 540 * v;
export const Cyl: React.FC<{ x: number; foot: number; level: number; red?: boolean; ticks?: number }> = ({ x, foot, level, red, ticks = 1 }) => (
  <g><ellipse cx={x} cy={foot + 8} rx={190} ry={18} fill="rgba(0,0,0,0.45)" /><path d={`M ${x - 170} ${foot + 6} L ${x - 140} ${foot - 20} H ${x + 140} L ${x + 170} ${foot + 6} Z`} fill="url(#imSt)" stroke="#5f656a" strokeWidth={4} />
    <path d={`M ${x - 122} ${foot - 636} V ${foot - 40} Q ${x - 122} ${foot - 18} ${x - 100} ${foot - 18} H ${x + 100} Q ${x + 122} ${foot - 18} ${x + 122} ${foot - 40} V ${foot - 636}`} fill="#dfe9ee" fillOpacity={0.14} stroke="#cfdbe1" strokeWidth={7} strokeLinecap="round" />
    <path d={`M ${x - 116} ${cylY(foot, level)} V ${foot - 42} Q ${x - 116} ${foot - 24} ${x - 98} ${foot - 24} H ${x + 98} Q ${x + 116} ${foot - 24} ${x + 116} ${foot - 42} V ${cylY(foot, level)} Z`} fill={red ? "url(#imFl)" : "#a9b8c2"} /><ellipse cx={x} cy={cylY(foot, level)} rx={116} ry={15} fill={red ? "#ff9a9e" : "#d3dee5"} />
    <ellipse cx={x} cy={foot - 636} rx={126} ry={17} fill="none" stroke="#cfdbe1" strokeWidth={7} />{ticks > 0 ? Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${x + 114} ${cylY(foot, i / 10)} h ${-(i % 5 ? 30 : 56) * ticks}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />) : null}<path d={`M ${x - 92} ${foot - 590} V ${foot - 90}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.38} /></g>
);
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
