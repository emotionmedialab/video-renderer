// KIT · gz0 — shared drawings for the Gilead Zenddmya LONG (16:9), 2026-12-23. The cast (PLAN.md): one look each, never changes.
// No timing lives here: every block passes progress in. Canvas 1920×1080, chrome band y 984–1080.
import React from "react";
import { COLORS, useMs, clamp01 } from "./core";
import { useP3, useZ } from "./camera";
import { EASE, EASE_IO } from "./plusone";
import { line } from "./inovio";
import { full, svgFull } from "./fd0";

export const R = COLORS.accent, K = COLORS.ink, P = COLORS.paper;
/** one SVG layer at a depth: every scene is built from several, so a camera push has parallax */
export const L: React.FC<{ z?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ z: d = 0, children, style }) => {
  const z = useZ(), p3 = useP3();
  return <div style={{ ...full, ...p3, ...style, transform: `${z(d)}${style?.transform ?? ""}` || undefined }}><svg width={1920} height={1080} style={svgFull}>{children}</svg></div>;
};
/** eased progress 0→1 from t0 over dur; `io` = ease in and out */
export const useE = () => { const ms = useMs(); return (t0: number, dur: number, io = false) => (io ? EASE_IO : EASE)(clamp01((ms - t0) / dur)); };
export const T: React.FC<{ x: number; y: number; size: number; color: string; children: React.ReactNode; anchor?: "middle" | "start" | "end" }> = ({ x, y, size, color, children, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} style={line(size, color)} fill={color}>{children}</text>
);
export const Grad: React.FC<{ id: string; c: string[]; v?: boolean }> = ({ id, c, v }) => (
  <linearGradient id={id} x1="0" y1="0" x2={v ? "0" : "1"} y2={v ? "1" : "0.25"}>{c.map((s, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={s} />)}</linearGradient>
);

// ── THE MICROSCOPE: one slide, two eyepieces. Front-on, foot at y 930, centred on 960. The two views are at VIEW ─────────
export const VIEW = { l: { x: 420, y: 360 }, r: { x: 1500, y: 360 }, rad: 205 };
const EYE = { l: { x: 811, y: 306 }, r: { x: 1109, y: 306 } };
export const Microscope: React.FC<{ id: string; slide?: number; slideFill?: [string, string]; slideLabel?: string }> = ({ id, slide = 1, slideFill = ["#f3b5bb", "#f3b5bb"], slideLabel }) => (
  <g>
    <defs>
      <Grad id={`${id}M`} c={["#8b9096", "#f4f6f7", "#c6cbcf", "#7b8086"]} /><Grad id={`${id}D`} c={["#1d1f22", "#5b6067", "#2f3338", "#141517"]} />
      <Grad id={`${id}B`} c={["#eceff1", "#b9bec3", "#82878c"]} v />
      <radialGradient id={`${id}G`}><stop offset="0" stopColor="#fff6cf" stopOpacity={0.95} /><stop offset="1" stopColor="#fff6cf" stopOpacity={0} /></radialGradient>
    </defs>
    <ellipse cx={960} cy={934} rx={330} ry={20} fill="rgba(0,0,0,0.45)" />
    {/* arm behind, base in front */}
    <path d="M 900 880 V 560 Q 900 500 960 500 Q 1020 500 1020 560 V 880 Z" fill={`url(#${id}D)`} />
    <path d="M 690 930 V 890 Q 690 852 730 850 H 1190 Q 1230 852 1230 890 V 930 Z" fill={`url(#${id}B)`} stroke="#6d7277" strokeWidth={3} />
    <rect x={690} y={912} width={540} height={18} rx={6} fill="#62676c" />
    {/* lamp + glow under the stage */}
    <ellipse cx={960} cy={796} rx={150} ry={46} fill={`url(#${id}G)`} /><rect x={905} y={808} width={110} height={44} rx={10} fill={`url(#${id}D)`} /><ellipse cx={960} cy={808} rx={44} ry={9} fill="#fff3bd" />
    {/* stage, clips, slide */}
    <rect x={740} y={742} width={440} height={30} rx={8} fill={`url(#${id}M)`} stroke="#6d7277" strokeWidth={2} /><rect x={760} y={772} width={400} height={12} rx={4} fill="#3b3f44" />
    {slide > 0 ? <g transform={`translate(${(1 - slide) * 900} 0)`}>
      <rect x={800} y={724} width={320} height={18} rx={3} fill="#e8f4fb" stroke="#9db4c2" strokeWidth={2} /><rect x={870} y={726} width={90} height={13} fill={slideFill[0]} /><rect x={960} y={726} width={90} height={13} fill={slideFill[1]} />
      {slideLabel ? null : null}
    </g> : null}
    {/* focus knobs */}
    {[[866, -1], [1054, 1]].map(([x, s]) => <g key={x}><rect x={x - 26} y={640} width={52} height={78} rx={12} fill={`url(#${id}D)`} />{[0, 1, 2, 3].map((i) => <line key={i} x1={x - 18} x2={x + 18} y1={654 + i * 17} y2={654 + i * 17} stroke="#777d84" strokeWidth={3} />)}<rect x={x + s * 26 - 6} y={656} width={12} height={46} rx={5} fill="#90969c" /></g>)}
    {/* turret + objective pointing at the slide */}
    <ellipse cx={960} cy={596} rx={92} ry={30} fill={`url(#${id}D)`} />
    <g transform="rotate(24 960 590)"><rect x={938} y={606} width={44} height={74} rx={8} fill="#777d84" /></g><g transform="rotate(-24 960 590)"><rect x={938} y={606} width={44} height={74} rx={8} fill="#777d84" /></g>
    <path d="M 926 604 H 994 V 676 L 978 712 H 942 L 926 676 Z" fill={`url(#${id}M)`} stroke="#6d7277" strokeWidth={2} /><rect x={926} y={640} width={68} height={12} fill={R} />
    {/* head + two tubes */}
    <g transform="rotate(-27 900 470)"><rect x={860} y={300} width={84} height={190} rx={14} fill={`url(#${id}M)`} stroke="#6d7277" strokeWidth={2} /><rect x={848} y={268} width={108} height={56} rx={16} fill={`url(#${id}D)`} /><ellipse cx={902} cy={270} rx={44} ry={12} fill="#cfe9f7" /></g>
    <g transform="rotate(27 1020 470)"><rect x={976} y={300} width={84} height={190} rx={14} fill={`url(#${id}M)`} stroke="#6d7277" strokeWidth={2} /><rect x={964} y={268} width={108} height={56} rx={16} fill={`url(#${id}D)`} /><ellipse cx={1018} cy={270} rx={44} ry={12} fill="#cfe9f7" /></g>
    <path d="M 850 480 Q 850 430 900 430 H 1020 Q 1070 430 1070 480 V 540 Q 1070 584 1024 584 H 896 Q 850 584 850 540 Z" fill={`url(#${id}M)`} stroke="#6d7277" strokeWidth={3} />
    <path d="M 872 474 Q 874 450 900 450 H 990" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />
  </g>
);
/** what an eyepiece shows: a lit round field in a dark ring, joined to its tube by a cone of light. `p` 0..1 opens it; `blank` = nothing to read yet */
export const EyeView: React.FC<{ side: "l" | "r"; p: number; id: string; children?: React.ReactNode; blank?: boolean }> = ({ side, p, id, children, blank }) => {
  if (p <= 0) return null;
  const v = VIEW[side], e = EYE[side], s = side === "l" ? -1 : 1, rr = VIEW.rad * p;
  return (
    <g>
      <defs><radialGradient id={id} cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor={blank ? "#4b5056" : "#ffffff"} /><stop offset="0.7" stopColor={blank ? "#2c2f33" : "#fdf6ee"} /><stop offset="1" stopColor={blank ? "#17181a" : "#e7d8c9"} /></radialGradient>
        <linearGradient id={`${id}C`} gradientUnits="userSpaceOnUse" x1={e.x} y1={0} x2={v.x} y2={0}><stop offset="0" stopColor="#fff6cf" stopOpacity={0.75} /><stop offset="1" stopColor="#fff6cf" stopOpacity={0.12} /></linearGradient></defs>
      {blank ? null : <polygon points={`${e.x},${e.y - 36} ${e.x},${e.y - 4} ${v.x - s * 40},${v.y + rr} ${v.x - s * 40},${v.y - rr}`} fill={`url(#${id}C)`} opacity={p} />}
      <circle cx={v.x} cy={v.y + 10} r={rr + 16} fill="rgba(0,0,0,0.35)" /><circle cx={v.x} cy={v.y} r={rr + 16} fill="#17181a" stroke="#7b8086" strokeWidth={4} /><circle cx={v.x} cy={v.y} r={rr} fill={`url(#${id})`} />
      <g transform={`translate(${v.x} ${v.y}) scale(${p})`}>{children}</g>
    </g>
  );
};

// ── THE TWO BAGS: 240×420 units, hung from its slot at (x, top) ─────────────────────────────────────────────────────────
export const Bag: React.FC<{ x: number; top: number; s?: number; drug: "zen" | "carv" | "none"; name?: boolean; rot?: number; fill?: number }> = ({ x, top, s = 1, drug, name = true, rot = 0, fill = 1 }) => {
  const head = drug === "zen" ? ["#ff6a71", "#F4212D", "#a50f18"] : ["#8a9096", "#5d6369", "#33373b"], id = `gzb${drug}`;
  return (
    <g transform={`translate(${x} ${top}) rotate(${rot}) scale(${s})`}>
      <defs><Grad id={`${id}H`} c={head} /><Grad id={`${id}G`} c={["#dfe9ef", "#ffffff", "#f3f7f9", "#b9c6ce"]} /><Grad id={`${id}F`} c={["#f7b9bd", "#ee8f96", "#d8707a"]} v /></defs>
      <path d="M 0 -16 V 14" stroke="#9aa0a6" strokeWidth={9} strokeLinecap="round" />
      <path d="M -112 34 Q -112 6 -84 6 H 84 Q 112 6 112 34 L 120 330 Q 120 372 78 380 H -78 Q -120 372 -120 330 Z" fill={`url(#${id}G)`} stroke="#8d9aa3" strokeWidth={4} />
      <path d={`M -108 ${360 - 250 * fill} Q -50 ${348 - 250 * fill} 0 ${360 - 250 * fill} T 108 ${360 - 250 * fill} L 112 328 Q 112 364 76 372 H -76 Q -112 364 -112 328 Z`} fill={`url(#${id}F)`} />
      {[[-78, 318], [-40, 344], [10, 326], [58, 346], [86, 312], [-92, 140], [92, 150], [-60, 126], [66, 122]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#fbe1e3" stroke="#c4525d" strokeWidth={2} />)}
      <path d="M -112 34 Q -112 6 -84 6 H 84 Q 112 6 112 34 L 114 76 H -114 Z" fill={`url(#${id}H)`} /><rect x={-26} y={20} width={52} height={14} rx={7} fill="#1a1a1a" opacity={0.75} />
      <rect x={-94} y={160} width={188} height={136} rx={8} fill="#ffffff" stroke="#cfd4d8" strokeWidth={2} />
      {name && drug !== "none" ? <text x={0} y={216} textAnchor="middle" style={line(35, K)} fill={K}>{drug === "zen" ? "Zenddmya" : "Carvykti"}</text> : <rect x={-68} y={192} width={136} height={16} rx={8} fill="#c9ced2" />}
      <rect x={-68} y={240} width={136} height={9} rx={4} fill="#d5dade" /><rect x={-68} y={262} width={90} height={9} rx={4} fill="#d5dade" />
      <path d="M -98 60 Q -100 200 -104 320" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.65} />
      <rect x={-34} y={378} width={20} height={34} rx={5} fill="#aeb8bf" /><rect x={14} y={378} width={20} height={34} rx={5} fill="#aeb8bf" />
    </g>
  );
};
/** a drip pole on wheels, hook at (x, top), floor at foot; `roll` turns the wheels */
export const Pole: React.FC<{ x: number; top: number; foot: number; s?: number }> = ({ x, top, foot, s = 1 }) => (
  <g>
    <defs><Grad id="gzPole" c={["#7b8086", "#eef1f3", "#8c9197"]} /></defs>
    <ellipse cx={x} cy={foot + 6} rx={120 * s} ry={13 * s} fill="rgba(0,0,0,0.35)" />
    <rect x={x - 7 * s} y={top} width={14 * s} height={foot - top - 22 * s} fill="url(#gzPole)" />
    <path d={`M ${x - 60 * s} ${top + 22 * s} Q ${x - 60 * s} ${top} ${x - 34 * s} ${top} H ${x + 34 * s} Q ${x + 60 * s} ${top} ${x + 60 * s} ${top + 22 * s}`} fill="none" stroke="#c3c8cc" strokeWidth={10 * s} strokeLinecap="round" />
    <path d={`M ${x} ${foot - 40 * s} L ${x - 100 * s} ${foot - 12 * s} M ${x} ${foot - 40 * s} L ${x + 100 * s} ${foot - 12 * s}`} stroke="#8c9197" strokeWidth={14 * s} strokeLinecap="round" />
    {[-100, 0, 100].map((d) => <circle key={d} cx={x + d * s} cy={foot - 6 * s} r={12 * s} fill="#2b2e31" stroke="#9aa0a6" strokeWidth={3} />)}
  </g>
);
/** a bag riding its pole; everything scales from the floor point */
export const BagOnPole: React.FC<{ x: number; foot: number; s?: number; drug: "zen" | "carv" }> = ({ x, foot, s = 1, drug }) => (
  <g><Pole x={x} top={foot - 640 * s} foot={foot} s={s} /><Bag x={x} top={foot - 622 * s} s={s * 0.92} drug={drug} /></g>
);

// ── CELLS ──────────────────────────────────────────────────────────────────────────────────────────────────────────────
/** a T cell: pale blue; `hooks` 0..1 grows its red receptors (what engineering adds) */
export const TCell: React.FC<{ x: number; y: number; r: number; hooks?: number; rot?: number }> = ({ x, y, r, hooks = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 100})`}>
    <defs><radialGradient id="gzT" cx="0.36" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="0.35" stopColor="#cfe3f3" /><stop offset="1" stopColor="#6f97b8" /></radialGradient></defs>
    {hooks > 0 ? Array.from({ length: 9 }, (_, i) => <g key={i} transform={`rotate(${i * 40}) translate(0 ${-96}) scale(1 ${hooks})`}><path d="M 0 6 V -26 L -17 -50 M 0 -26 L 17 -50" fill="none" stroke={R} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>) : null}
    <circle r={100} fill="url(#gzT)" stroke="#4f7594" strokeWidth={6} /><path d="M -34 -14 Q -22 -60 26 -56 Q 78 -48 76 8 Q 72 66 18 70 Q -40 66 -34 -14 Z" fill="#6c8fc0" opacity={0.85} />{[[4, -26], [42, -14], [14, 14], [48, 26], [10, 46]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={15} ry={9} fill="#8fabd4" opacity={0.8} />)}
    <path d="M -68 -38 Q -46 -74 -8 -80" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
  </g>
);
/** a myeloma cell: an oval purple plasma cell, nucleus pushed to one side with its clock-face pattern */
export const Myeloma: React.FC<{ x: number; y: number; r: number; rot?: number }> = ({ x, y, r, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 100})`}>
    <defs><radialGradient id="gzMy" cx="0.36" cy="0.3" r="0.9"><stop offset="0" stopColor="#e9d3f2" /><stop offset="0.45" stopColor="#a978c4" /><stop offset="1" stopColor="#5e2f7d" /></radialGradient></defs>
    <ellipse rx={118} ry={92} fill="url(#gzMy)" stroke="#4a2166" strokeWidth={6} /><circle cx={42} cy={4} r={50} fill="#43195f" />
    {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={42 + 30 * Math.cos((a * Math.PI) / 180)} cy={4 + 30 * Math.sin((a * Math.PI) / 180)} r={9} fill="#8d5bab" />)}
    <path d="M -86 -30 Q -60 -66 -14 -70" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
  </g>
);

// ── PATIENTS, exactly n of them, inside a round field ──────────────────────────────────────────────────────────────────
/** seats of n small standing figures filling a circle of radius `rad`, ordered left to right (so a share reads as one block) */
export const seats = (n: number, rad: number): [number, number][] => {
  const w = Math.sqrt((Math.PI * rad * rad * 0.8) / n / 1.32), h = w * 1.32, all: [number, number][] = [];
  for (let j = -14; j <= 14; j++) for (let i = -20; i <= 20; i++) all.push([i * w + (j % 2 ? w / 2 : 0), j * h]);
  return all.sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, n).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
};
export const Fig: React.FC<{ x: number; y: number; h: number; fill: string; o?: number; dir?: number }> = ({ x, y, h, fill, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={o}><circle cy={-34} r={16} fill={fill} /><path d="M -22 8 V -4 Q -22 -15 -10 -15 H 10 Q 22 -15 22 -4 V 8 Q 22 14 16 14 H 13 V 44 Q 13 50 7 50 H -7 Q -13 50 -13 44 V 14 H -16 Q -22 14 -22 8 Z" fill={fill} /></g>
);
/** a round lit field of patients; `ink`/`red` = how many are dark (responded) and red (complete response) right now; `show` 0..1 brings them in */
export const Field: React.FC<{ cx: number; cy: number; r: number; n: number; ink: number; red: number; show: number; id: string }> = ({ cx, cy, r, n, ink, red, show, id }) => {
  const S = React.useMemo(() => seats(n, 100), [n]), k = r / 100, h = Math.sqrt((Math.PI * 8000) / n / 1.32) * 1.2 * k;
  return (
    <g>
      <defs><radialGradient id={id} cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.7" stopColor="#fdf6ee" /><stop offset="1" stopColor="#e2d2c2" /></radialGradient></defs>
      <circle cx={cx} cy={cy + 14} r={r + 26} fill="rgba(0,0,0,0.4)" /><circle cx={cx} cy={cy} r={r + 26} fill="#17181a" stroke="#7b8086" strokeWidth={5} /><circle cx={cx} cy={cy} r={r} fill={`url(#${id})`} />
      {S.map(([a, b], i) => { const q = clamp01(show * 2 - (i / n)); return q > 0 ? <Fig key={i} x={cx + a * k * 0.96} y={cy + b * k * 0.96} h={h * EASE(q)} fill={i < red ? R : i < ink ? "#2c2f33" : "#c3bbb2"} /> : null; })}
    </g>
  );
};

/** a hanging tag: string from (x, y), card below; swings with `rot` about the string's top */
export const Tag: React.FC<{ x: number; y: number; w: number; lines: string[]; rot?: number; ink?: boolean; size?: number; drop?: number }> = ({ x, y, w, lines, rot = 0, ink, size = 44, drop = 46 }) => (
  <g transform={`rotate(${rot} ${x} ${y})`}>
    <path d={`M ${x} ${y} V ${y + drop + 14}`} stroke={ink ? "#4c5156" : "#d7dbde"} strokeWidth={5} />
    <rect x={x - w / 2 + 6} y={y + drop + 8} width={w} height={34 + lines.length * size * 1.22} rx={14} fill="rgba(0,0,0,0.28)" />
    <rect x={x - w / 2} y={y + drop} width={w} height={34 + lines.length * size * 1.22} rx={14} fill={ink ? "#202326" : "#ffffff"} stroke={ink ? "#4c5156" : "#c6cbcf"} strokeWidth={3} />
    <circle cx={x} cy={y + drop + 14} r={8} fill={ink ? "#8b9197" : "#8b9197"} />
    {lines.map((s, i) => <T key={i} x={x} y={y + drop + 24 + size * (0.95 + i * 1.2)} size={size} color={ink ? P : K}>{s}</T>)}
  </g>
);
/** swing angle of something that arrives on a string and stops within ~700ms */
export const swing = (ms: number, t0: number, a = 24, dur = 700) => { const p = clamp01((ms - t0) / dur); return p >= 1 ? 0 : a * Math.cos(p * Math.PI * 3) * (1 - p) ** 1.6; };

/** a bundle of notes, w×h, top-left at (x, y) */
export const Bundle: React.FC<{ x: number; y: number; w: number; h: number; red?: boolean; o?: number }> = ({ x, y, w, h, red, o = 1 }) => (
  <g opacity={o}><rect x={x} y={y} width={w} height={h} rx={5} fill={red ? R : "#8fc48c"} stroke={red ? "#8f0f17" : "#467a45"} strokeWidth={2} /><rect x={x + 3} y={y + 3} width={Math.max(0, w - 6)} height={h * 0.3} rx={3} fill="#fff" opacity={0.32} />
    {w > 50 ? <rect x={x + w / 2 - 12} y={y} width={24} height={h} fill={red ? "#ffd9db" : "#f4f0dc"} opacity={0.95} /> : null}</g>
);
