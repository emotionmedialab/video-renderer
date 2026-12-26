// KIT · ml0 — Merck Lipfendra REEL (9:16, 2026-12-21): helpers + drawings shared by ml1–ml4.
// Objects from the label / registry (FACTS.md): Lipfendra = white oval tablet, rosuvastatin = capsule, LDL = yellow particle.
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { lerp, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { useDropX, useSpringX } from "./v2style";
import { LineDrop } from "./jnjtype";
import { Puck } from "./argenx1v2b";
import { G_RED } from "./summit1";

export const R = COLORS.accent, K = COLORS.ink, P = COLORS.paper;
export const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
export const full: React.CSSProperties = { position: "absolute", inset: 0 };
export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", ...style }}>{children}</svg>
);

/** a block's frame: nothing outside its window, fades at the end */
export const Scene: React.FC<Win & { children: React.ReactNode }> = ({ from, to, children }) => {
  const ms = useMs(), p3 = useP3();
  if (ms < from - 50 || ms > to + 10) return null;
  return <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to) }}>{children}</AbsoluteFill>;
};
/** falls from above and LANDS at `at`, squashing on (ox, oy) */
export const Fall: React.FC<{ at: number; ox: number; oy: number; h?: number; fall?: number; zz?: number; soft?: number; children: React.ReactNode }> = ({ at, ox, oy, h = 1400, fall = 340, zz = 0, soft = 0.4, children }) => {
  const drop = useDropX(), p3 = useP3(), z = useZ();
  const f = drop(at - fall, h, fall);
  if (!f.on) return null;
  return <div style={{ ...full, ...p3, transformOrigin: `${ox}px ${oy}px`, transform: `${z(zz)}translateY(${f.dy}px) scale(${1 + (f.sx - 1) * soft}, ${1 + (f.sy - 1) * soft})` }}>{children}</div>;
};
/** flies through depth from `z0` (behind the stage, or the camera side when positive), settled about 450ms after `at` */
export const Deep: React.FC<{ at: number; z0?: number; zz?: number; children: React.ReactNode }> = ({ at, z0 = -2400, zz = 0, children }) => {
  const ms = useMs(), sp = useSpringX(), p3 = useP3(), z = useZ();
  if (ms < at) return null;
  return <div style={{ ...full, ...p3, transform: z(lerp(z0, zz, sp(at, 14, 150, 0.7))) || undefined }}>{children}</div>;
};
/** on-screen text is 15% smaller than first drawn (Nel, 2026-12-21); small lines stop at 46px */
export const small = (size: number) => Math.max(Math.min(size, 46), Math.round(size * 0.85));
/** a centred line that drops into its own clipped box and lands ON `at` */
export const Lbl: React.FC<{ y: number; text: string; at: number; size: number; color: string; out?: number; zz?: number }> = ({ y: y0, text, at, size: drawn, color, out, zz = 60 }) => {
  const size = small(drawn), y = y0 + (drawn - size) * 0.66; // stays centred on its seat
  const ms = useMs(), z = useZ();
  if (ms < at - 240 || (out != null && ms > out + 160)) return null;
  return (
    <div style={{ ...abs(-100, y), width: 1280, height: size * 1.32, overflow: "hidden", display: "flex", justifyContent: "center", opacity: out != null ? Math.max(0, Math.min(1, 1 - (ms - out) / 150)) : 1, transform: z(zz) || undefined }}>
      <LineDrop text={text} t={at - 240} size={size} color={color} />
    </div>
  );
};
export const SoftShadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.35 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 36, borderRadius: "50%", background: "rgba(0,0,0,0.5)", filter: "blur(12px)", opacity: o }} />
);

/** Lipfendra: white oval film-coated tablet 300×170, centred on (x, y) */
export const Tablet: React.FC<{ x: number; y: number; s?: number; rot?: number; dim?: number }> = ({ x, y, s = 1, rot = 0, dim = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} style={dim ? { filter: `brightness(${1 - dim})` } : undefined}>
    <defs>
      <linearGradient id="mlTabF" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f4f4f2" /><stop offset="1" stopColor="#d4d4d0" /></linearGradient>
      <linearGradient id="mlTabS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#bdbdb9" /><stop offset="0.4" stopColor="#dcdcd8" /><stop offset="1" stopColor="#8f8f8b" /></linearGradient>
    </defs>
    <path d="M -150 -14 V 22 A 150 66 0 0 0 150 22 V -14 Z" fill="url(#mlTabS)" />
    <ellipse cy={-14} rx={150} ry={66} fill="url(#mlTabF)" stroke="#c9c9c5" strokeWidth={2} />
    <ellipse cy={-16} rx={120} ry={46} fill="none" stroke="#dadad6" strokeWidth={5} />
    <path d="M -104 -42 Q -58 -66 10 -68" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.95} />
  </g>
);
/** rosuvastatin as a capsule (the trial's form), 320×130, centred on (x, y) */
export const Capsule: React.FC<{ x: number; y: number; s?: number; rot?: number; dim?: number }> = ({ x, y, s = 1, rot = 0, dim = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} style={dim ? { filter: `brightness(${1 - dim})` } : undefined}>
    <defs>
      <linearGradient id="mlCapA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8c8c8c" /><stop offset="0.3" stopColor="#5d5d5d" /><stop offset="1" stopColor="#2c2c2c" /></linearGradient>
      <linearGradient id="mlCapB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0f0f0" /><stop offset="0.35" stopColor="#c9c9c9" /><stop offset="1" stopColor="#8a8a8a" /></linearGradient>
    </defs>
    <path d="M -10 -58 H 102 A 58 58 0 0 1 102 58 H -10 Z" fill="url(#mlCapB)" />
    <path d="M 14 -65 H -95 A 65 65 0 0 0 -95 65 H 14 Z" fill="url(#mlCapA)" />
    <path d="M 14 -65 V 65" stroke="#222" strokeWidth={3} opacity={0.5} />
    <path d="M -104 -38 H 2" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.45} />
    <path d="M 30 -34 H 106" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.85} />
  </g>
);
/** the two joined: one oval tablet, white half + grey half */
export const ComboPill: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <clipPath id="mlHalf"><rect x={0} y={-140} width={200} height={280} /></clipPath>
      <linearGradient id="mlComb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a9a9a" /><stop offset="1" stopColor="#4c4c4c" /></linearGradient>
    </defs>
    <Tablet x={0} y={0} />
    <g clipPath="url(#mlHalf)">
      <path d="M -150 -14 V 22 A 150 66 0 0 0 150 22 V -14 Z" fill="#333" />
      <ellipse cy={-14} rx={150} ry={66} fill="url(#mlComb)" />
      <ellipse cy={-16} rx={120} ry={46} fill="none" stroke="#9c9c9c" strokeWidth={5} />
    </g>
  </g>
);
/** an LDL particle: a yellow ball with its surface beads */
export const Ldl: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <defs><radialGradient id="mlLdl" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#f2c84b" /><stop offset="1" stopColor="#b07c12" /></radialGradient></defs>
    <circle r={100} fill="url(#mlLdl)" />
    {Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, d = 16 + i * 3.4; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={7} fill="#fff3c4" opacity={0.55} />; })}
  </g>
);

// ── the seven-day pill organizer (S4 fills it, S7 opens it empty), centred at y ──
export const ORG = { w: 924, h: 230, d: 60, cell: 124, n: 7 };
export const orgX = (i: number) => 540 + (i - 3) * ORG.cell;
/** `lid(i)` 0 = shut, 1 = open; omit it for an organizer drawn already open */
export const Organizer: React.FC<{ y: number; lid?: (i: number) => number; children?: React.ReactNode }> = ({ y, lid, children }) => {
  const z = useZ(), p3 = useP3();
  return (
    <div style={{ ...full, ...p3 }}>
      <SoftShadow x={540} y={y + ORG.h / 2 - 6} w={900} o={0.5} />
      <Puck x={540} y={y} w={ORG.w} h={ORG.h} d={ORG.d} r={40} front={G_RED} side="#8f0e15" />
      {Array.from({ length: ORG.n }, (_, i) => (
        <div key={i} style={{ ...abs(orgX(i) - 54, y - 92), width: 108, height: 184, borderRadius: 22, background: "linear-gradient(180deg, #5f0a10 0%, #8f1119 55%, #b3161f 100%)", boxShadow: "inset 0 10px 18px rgba(0,0,0,0.55)", transform: z(32) || undefined }} />
      ))}
      {lid ? Array.from({ length: ORG.n }, (_, i) => <div key={i} style={{ ...abs(orgX(i) - 54, y - 82), width: 108, textAlign: "center", ...line(52, "#ffd5d7"), transform: z(36) || undefined }}>{"SMTWTFS"[i]}</div>) : null}
      {children}
      {lid ? Array.from({ length: ORG.n }, (_, i) => {
        const o = lid(i);
        return (
          <div key={i} style={{ ...abs(orgX(i) - 56, y - 96), width: 112, height: 192, borderRadius: 24, transformOrigin: "50% 0%", transform: `${z(40)}rotateX(${o * 172}deg)`,
            background: o > 0.5 ? "linear-gradient(180deg, #cfcfcf, #f2f2f2)" : "linear-gradient(160deg, #ffffff 0%, #ededed 60%, #c9c9c9 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            {o < 0.5 ? <span style={line(64, K)}>{"SMTWTFS"[i]}</span> : null}
          </div>
        );
      }) : null}
    </div>
  );
};
