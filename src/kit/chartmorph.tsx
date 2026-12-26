// ─────────────────────────────────────────────────────────────────────────
// KIT · chartmorph — ChartMorph (move `chart-morph`): the SAME sourced values shown as bars, then as a drawn line.
// On `bars` the bars rise from the baseline (springs that stop). On `morph` each bar slims to nothing, left to right,
// while a line DRAWS through their tops; each dot lands as the line reaches it; the last dot is the one red. On `tag`
// the last value lands whole above it (`LineDrop`). Then everything holds still. Flat: no fill, no glow (E3/E4: the
// values never change, so the viewer trusts the switch). The values must be the VO's own sourced numbers.
// From motion-effects 05 "Chart morph", adapted 2026-12-17: no soft fill, no hold "life", no return/loop (M2b, §6).
// big: yes only if the camera follows the line (C3). Approved by Nel 2026-12-17, untested.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useAccent, useMs, useWorld } from "./core";
import { at, type Cued, type Win } from "./elora";
import { EASE, EASE_IO, fadeOut } from "./plusone";
import { label as labelStyle } from "./inovio";
import { LineDrop } from "./jnjtype";
import { useSpringX } from "./v2style";
import { FORMAT } from "../style";

const DRAW = 900; // ms for the line to draw end to end
/** inverse of the cubic in-out ease: the time fraction at which the drawn line reaches a length fraction */
const easeInv = (v: number) => (v < 0.5 ? Math.cbrt(v / 4) : 1 - Math.cbrt(2 * (1 - v)) / 2);

export const ChartMorph: React.FC<Win & {
  values: { label: string; value: number }[]; max?: number;
  bars: Cued; morph: Cued; tag: { text: string } & Cued;
  x?: number; y?: number; w?: number; h?: number;
}> = ({ from, to, values, max, bars, morph, tag, x = 360, y = 260, w = 1200, h = 520 }) => {
  const ms = useMs();
  const sp = useSpringX();
  const INK = useWorld() === "paper" ? COLORS.ink : COLORS.paper;
  const RED = useAccent();
  if (ms < from - 100 || ms > to + 320) return null;
  const n = values.length;
  const top = max ?? Math.max(...values.map((v) => v.value));
  const base = y + h, cw = w / n, bw = cw * 0.5;
  const pts = values.map((v, i) => [x + (i + 0.5) * cw, base - (v.value / top) * h] as const);
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const len = segs.reduce((a, b) => a + b, 0);
  const at01 = pts.map((_, i) => segs.slice(0, i).reduce((a, b) => a + b, 0) / (len || 1)); // where the line reaches each dot

  const tBars = at(bars, from + 300, from);
  const tMorph = at(morph, tBars + 2000, from, tBars + 800);
  const tDraw = tMorph + 250;
  const tTag = at(tag, tDraw + DRAW + 300, from, tDraw + DRAW);
  const P = EASE_IO(clamp01((ms - tDraw) / DRAW));
  const last = pts[n - 1];
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to) }}>
      <svg width={FORMAT.width} height={FORMAT.height} style={{ position: "absolute", inset: 0 }}>
        <rect x={x} y={base} width={w} height={4} rx={2} fill={INK} />
        {pts.map(([px, py], i) => {
          const g = Math.min(1.1, sp(tBars + i * 60, 12, 170)); // rise
          const slim = 1 - EASE(clamp01((ms - tMorph - i * 80) / 300)); // leaves (M7)
          const bh = (base - py) * g, ww = bw * slim;
          return ww > 0.5 && bh > 0 ? <rect key={i} x={px - ww / 2} y={base - bh} width={ww} height={bh} rx={Math.min(10, ww / 2)} fill={INK} /> : null;
        })}
        {P > 0 ? (
          <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"
            strokeDasharray={len} strokeDashoffset={len * (1 - P)} />
        ) : null}
        {pts.map(([px, py], i) => {
          const s = sp(tDraw + DRAW * easeInv(at01[i]), 11, 200); // lands as the line reaches it
          const r = (i === n - 1 ? 16 : 11) * s;
          return r > 0.2 ? <circle key={i} cx={px} cy={py} r={r} fill={i === n - 1 ? RED : INK} /> : null;
        })}
      </svg>
      {values.map((v, i) => (
        <div key={i} style={{ ...labelStyle(INK), position: "absolute", left: x + i * cw, width: cw, top: base + 18, textAlign: "center",
          opacity: clamp01((ms - tBars - i * 60) / 200) }}>{v.label}</div>
      ))}
      <div style={{ position: "absolute", left: last[0], top: last[1] - 110, transform: "translateX(-50%)" }}>
        <LineDrop text={tag.text} t={tTag} size={64} color={RED} />
      </div>
    </AbsoluteFill>
  );
};
