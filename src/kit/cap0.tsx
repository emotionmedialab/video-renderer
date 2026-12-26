// KIT · cap0 — shared helpers + drawings for the Capricor deramiocel LONG (16:9), 2026-12-21.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { useDropX, useSpringX } from "./v2style";
import { LineDrop } from "./jnjtype";
import { abs, full } from "./fd0";

export const R = COLORS.accent, K = COLORS.ink, P = COLORS.paper;
export const FLOOR_P = "linear-gradient(180deg, #dedede, #b9b9b9)", FLOOR_R = "linear-gradient(180deg, #c9141f, #a50f18)", FLOOR_I = "linear-gradient(180deg, #2b2b2b, #0c0c0c)";

/** a block's frame: nothing outside its window, fades at the end */
export const Scene: React.FC<Win & { children: React.ReactNode }> = ({ from, to, children }) => {
  const ms = useMs(), p3 = useP3();
  if (ms < from - 50 || ms > to + 10) return null;
  return <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to) }}>{children}</AbsoluteFill>;
};
/** falls from above and LANDS at `at`, squashing on (ox, oy) */
export const Fall: React.FC<{ at: number; ox: number; oy: number; h?: number; fall?: number; zz?: number; soft?: number; children: React.ReactNode }> = ({ at, ox, oy, h = 1000, fall = 340, zz = 0, soft = 0.4, children }) => {
  const drop = useDropX(), p3 = useP3(), z = useZ();
  const f = drop(at - fall, h, fall);
  if (!f.on) return null;
  return <div style={{ ...full, ...p3, transformOrigin: `${ox}px ${oy}px`, transform: `${z(zz)}translateY(${f.dy}px) scale(${1 + (f.sx - 1) * soft}, ${1 + (f.sy - 1) * soft})` }}>{children}</div>;
};
/** flies in from deep behind the stage, settled about 450ms after `at` */
export const Deep: React.FC<{ at: number; zz?: number; children: React.ReactNode }> = ({ at, zz = 0, children }) => {
  const ms = useMs(), sp = useSpringX(), p3 = useP3(), z = useZ();
  if (ms < at) return null;
  const k = sp(at, 14, 150, 0.7);
  return <div style={{ ...full, ...p3, transform: z(lerp(-2400, zz, k)) || undefined }}>{children}</div>;
};
/** Nel, 2026-12-21: on-screen text a little smaller. Only what is above 48px shrinks, the biggest the most; small lines stay readable on a phone */
const small = (s: number, k: number) => (s <= 48 ? s : 48 + (s - 48) * k);
/** a centred line that drops into its own clipped box and lands ON `at` (never falls through what is above it) */
export const Lbl: React.FC<{ x: number; y: number; text: string; at: number; size: number; color: string; zz?: number; out?: number; raw?: boolean }> = ({ x, y: y0, text, at, size: s0, color, zz = 60, out, raw }) => {
  const ms = useMs(), z = useZ(), size = raw ? s0 : small(s0, 0.7), y = y0 + (s0 - size) * 0.65;
  if (ms < at - 240 || (out != null && ms > out + 160)) return null;
  return (
    <div style={{ ...abs(x - 900, y), width: 1800, height: size * 1.3, overflow: "hidden", display: "flex", justifyContent: "center", opacity: out != null ? Math.max(0, Math.min(1, 1 - (ms - out) / 150)) : 1, transform: z(zz) || undefined }}>
      <LineDrop text={text} t={at - 240} size={size} color={color} />
    </div>
  );
};
export const Txt: React.FC<{ size: number; color: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ size, color, children, style }) => <div style={{ ...line(small(size, 0.8), color), textAlign: "center", ...style }}>{children}</div>;

/** the drug: a glass vial with a cap and its name on the label. 220×400 units, foot at (x, foot) */
export const Vial: React.FC<{ x: number; foot: number; s?: number; name?: string; grey?: boolean }> = ({ x, foot, s = 1, name = "deramiocel", grey }) => (
  <g transform={`translate(${x} ${foot}) scale(${s}) translate(-110 -400)`}>
    <defs>
      <linearGradient id="cpGlass" x1="0" x2="1"><stop offset="0" stopColor="#d5dade" /><stop offset="0.25" stopColor="#ffffff" /><stop offset="0.8" stopColor="#dfe4e7" /><stop offset="1" stopColor="#a9b0b5" /></linearGradient>
      <linearGradient id="cpCap" x1="0" x2="1"><stop offset="0" stopColor="#8f0f17" /><stop offset="0.35" stopColor="#ff5a63" /><stop offset="1" stopColor="#a5121a" /></linearGradient>
      <linearGradient id="cpMetal" x1="0" x2="1"><stop offset="0" stopColor="#7d7d7d" /><stop offset="0.35" stopColor="#f2f2f2" /><stop offset="1" stopColor="#767676" /></linearGradient>
    </defs>
    <rect x={54} y={0} width={112} height={34} rx={10} fill={grey ? "#6f6f6f" : "url(#cpCap)"} /><rect x={50} y={32} width={120} height={34} rx={6} fill="url(#cpMetal)" />
    <path d="M 70 66 H 150 V 92 Q 212 104 212 150 V 376 Q 212 400 188 400 H 32 Q 8 400 8 376 V 150 Q 8 104 70 92 Z" fill="url(#cpGlass)" stroke="#8b9297" strokeWidth={3} />
    <path d="M 14 176 H 206 V 374 Q 206 394 186 394 H 34 Q 14 394 14 374 Z" fill={grey ? "#dcdcdc" : "#f3c9c4"} opacity={0.75} />
    <path d="M 30 130 V 360" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
    <rect x={8} y={206} width={204} height={118} fill="#ffffff" stroke="#c6c6c6" strokeWidth={2} /><rect x={8} y={206} width={204} height={14} fill={grey ? "#6f6f6f" : R} />
    <text x={110} y={280} textAnchor="middle" style={{ ...line(33, K) }} fill={K}>{name}</text>
  </g>
);

/** the heart as an organ: two lobes, aorta and vessels. 360×420 units, centred on (x, y) */
export const Organ: React.FC<{ x: number; y: number; s?: number; tone?: "red" | "grey" }> = ({ x, y, s = 1, tone = "red" }) => {
  const c = tone === "red" ? ["#ff7a80", "#d81f2a", "#8f0e15", "#b8323a"] : ["#d9d9d9", "#a8a8a8", "#7c7c7c", "#8f8f8f"];
  const id = `cpH${tone}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-180 -220)`}>
      <defs><radialGradient id={id} cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor={c[0]} /><stop offset="0.55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></radialGradient></defs>
      <path d="M 158 150 V 70 Q 160 24 206 24 Q 254 26 254 78 V 120" fill="none" stroke={c[3]} strokeWidth={46} strokeLinecap="round" />
      <path d="M 190 30 V 2 M 222 34 V 6" stroke={c[3]} strokeWidth={17} strokeLinecap="round" />
      <path d="M 96 150 V 50" stroke={tone === "red" ? "#6d7f9c" : "#969696"} strokeWidth={38} strokeLinecap="round" />
      <path d="M 120 118 Q 40 120 26 206 Q 14 300 96 372 Q 150 418 196 424 Q 262 410 310 330 Q 356 238 318 164 Q 282 104 214 122 Q 166 134 120 118 Z" fill={`url(#${id})`} />
      <path d="M 190 140 Q 150 230 196 410 M 168 250 Q 120 260 92 300 M 180 300 Q 238 290 272 250" fill="none" stroke={c[2]} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      <path d="M 70 190 Q 60 230 72 270" fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.4} />
    </g>
  );
};
export const Cell: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g><circle cx={x} cy={y} r={r} fill="#f59a9f" stroke="#c2303a" strokeWidth={r * 0.14} /><circle cx={x + r * 0.12} cy={y + r * 0.08} r={r * 0.42} fill="#9c1620" /><circle cx={x - r * 0.4} cy={y - r * 0.42} r={r * 0.16} fill="#fff" opacity={0.8} /></g>
);
