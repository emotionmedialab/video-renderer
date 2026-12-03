// KIT · ax — argenx empasiprubart long-form (2026-12-04): shared pieces of chunks ax1–ax7 (copied from sg.tsx).
import React from "react";
import { AbsoluteFill } from "remotion";
import timeline from "../timeline.json";
import { clamp01, COLORS, useMs } from "./core";
import { lerp, useK, type Win } from "./elora";
import { EASE, EASE_IO, fadeOut } from "./plusone";
import { label } from "./inovio";
import { useP3, useZ } from "./camera";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { shadow, WType } from "./summit1";

export { clamp01, COLORS, EASE, EASE_IO, lerp, label, shadow, WType };
export { G_GREY, G_INK, G_STONE, G_WHITE, Puck } from "./argenx1v2b";
export { G_RED, Vial } from "./summit1";
export { PathSolid } from "./pfb1v2";
export type { Win };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
/** the ms a phrase is spoken at or after `from`: EXACT word match, and it throws when the phrase is not there */
export const c = (phrase: string, from = 0): number => {
  const p = phrase.split(/\s+/).map(norm);
  const i = timeline.words.findIndex((w, j) => w.startMs >= from && p.every((t, q) => norm(timeline.words[j + q]?.raw ?? "") === t));
  if (i < 0) throw new Error(`cue not found: "${phrase}" after ${from}`);
  return timeline.words[i].startMs;
};

export const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
export const useVx = () => ({ ms: useMs(), k: useK(), z: useZ(), p3: useP3(), sp: useSpringX(), drop: useDropX() });

/** mounts a scene for its window and fades it at the end */
export const Scene: React.FC<Win & { children: React.ReactNode }> = ({ from, to, children }) => {
  const ms = useMs();
  const p3 = useP3();
  if (ms < from || ms > to + 320) return null;
  return <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>{children}</AbsoluteFill>;
};

/** children fall from `h` px and LAND at `t` on `floor` (squash, springs back, optional scatter); from `out` they sink back into depth and are gone */
export const Fall: React.FC<{ t: number; x: number; floor: number; h?: number; zz?: number; dust?: string; out?: number; children: React.ReactNode }> = ({
  t, x, floor, h = 900, zz = 0, dust, out, children,
}) => {
  const { ms, k, z, p3, drop } = useVx();
  const d = drop(t - 380, h, 380);
  const q = out === undefined ? 0 : EASE_IO(k(out, 420));
  if (!d.on || q >= 1) return null;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, ...p3, opacity: 1 - clamp01((q - 0.55) / 0.45), transformOrigin: `${x}px ${floor}px`,
        transform: `${z(zz)}translateY(${d.dy + 260 * q}px) translateZ(${-900 * q}px) scale(${d.sx}, ${d.sy})` }}>{children}</div>
      {dust && ms >= t ? <Scatter x={x} y={floor} t={t} seed={Math.round(x)} n={6} color={dust} zz={zz + 40} /> : null}
    </>
  );
};

/** a whole line of type centred on x, at top y; swings in at `t`, lifts away at `out` */
export const Say: React.FC<{ x?: number; y: number; t: number; text: string; size: number; color: string; out?: number; zz?: number }> = ({ x = 960, y, t, text, size, color, out, zz = 60 }) => {
  const { k, z } = useVx();
  const q = out === undefined ? 0 : EASE_IO(k(out, 320));
  if (q >= 1) return null;
  return (
    <div style={{ ...abs(x - 1000, y), width: 2000, display: "flex", justifyContent: "center", opacity: 1 - q, transform: `${z(zz)}translateY(${-120 * q}px)` }}>
      <WType text={text} t={t} size={size} color={color} />
    </div>
  );
};
/** centred lines on a solid's face */
export const Face: React.FC<{ rows: [string, number, string?][]; color?: string; gap?: number }> = ({ rows, color = COLORS.ink, gap = 8 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap, lineHeight: 1 }}>
    {rows.map(([t, s, col], i) => <div key={i} style={label(col ?? color, s)}>{t}</div>)}
  </div>
);
/** the whole layer at depth */
export const Layer: React.FC<{ zz?: number; style?: React.CSSProperties; children: React.ReactNode }> = ({ zz = 0, style, children }) => {
  const { z, p3 } = useVx();
  return <div style={{ position: "absolute", inset: 0, ...p3, ...style, transform: `${z(zz)}${style?.transform ?? ""}` || undefined }}>{children}</div>;
};

export const KIDNEY = "M250 20 C400 10 450 140 430 300 C415 460 350 590 230 580 C130 572 90 500 130 430 C165 370 165 330 130 280 C70 200 110 30 250 20Z"; // 460 × 600
export const DARK = "#9e1119", SIDE_W = "#9a9a9a", SIDE_I = "#151515";

/** a label lands WHOLE on its word: snaps in over 130ms (M5), no wipe, no per-letter reveal (S5) */
export const Pop: React.FC<{ t: number; children: React.ReactNode }> = ({ t, children }) => {
  const { ms, k } = useVx();
  if (ms < t) return <div style={{ visibility: "hidden" }}>{children}</div>;
  const p = EASE(k(t, 130));
  return <div style={{ opacity: p, transform: `scale(${lerp(0.82, 1, p)})` }}>{children}</div>;
};
