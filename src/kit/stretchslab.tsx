// ─────────────────────────────────────────────────────────────────────────
// KIT · stretchslab — StretchSlab (move `stretch-slab`): a row of options with a rounded selector slab (`Puck`, S3, not a
// pill: brand-library rejects pill buttons). On each switch cue the slab's LEADING edge moves first and its trailing
// edge follows ~140ms behind, so it stretches long, then short as it lands (springs that stop, M2b). The labels the
// slab covers turn to the on-slab colour exactly where it sits (a clipped copy), so no label ever flips.
// From motion-effects 04 "Tabs → panels", adapted 2026-12-17: no speed lines (ghost trails, §6), no idle, no loop.
// Use for "switches from A to B" lines. big: no. Approved by Nel 2026-12-17, untested.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs, useWorld } from "./core";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { useSpringX } from "./v2style";
import { G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { FORMAT } from "../style";

const GREY = "#8a8a8a";

export const StretchSlab: React.FC<Win & {
  options: string[]; start?: number; // the option selected at `from`
  switches: ({ to: number } & Cued)[]; // one per spoken switch, in order, >= ~0.7s apart
  x?: number; y?: number; cellW?: number; h?: number; size?: number;
}> = ({ from, to, options, start = 0, switches, x = FORMAT.width / 2, y = FORMAT.height / 2, cellW = 360, h = 120, size = 56 }) => {
  const ms = useMs();
  const sp = useSpringX();
  const onPaper = useWorld() === "paper";
  if (ms < from - 100 || ms > to + 320) return null;
  const x0 = x - (options.length * cellW) / 2;
  const left = (i: number) => x0 + i * cellW + 10;
  const right = (i: number) => x0 + (i + 1) * cellW - 10;

  // the slab's edges: settled on the last switch already passed, stretching during the current one
  let prev = start, L = left(start), R = right(start), tPrev = from;
  for (const s of switches) {
    const t = at(s, tPrev + 1500, from, tPrev + 700);
    tPrev = t;
    if (ms < t) break;
    const lead = sp(t, 12, 180), trail = sp(t + 140, 12, 180);
    const goRight = s.to > prev;
    L = lerp(left(prev), left(s.to), goRight ? trail : lead);
    R = lerp(right(prev), right(s.to), goRight ? lead : trail);
    prev = s.to;
  }

  const rise = sp(from, 12, 150);
  const W = FORMAT.width;
  const row = (color: string) => options.map((o, i) => (
    <div key={i} style={{ ...line(size, color), position: "absolute", left: x0 + i * cellW, width: cellW, top: y - size * 0.55, textAlign: "center" }}>{o}</div>
  ));
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to) * clamp01(rise * 3), transform: `scale(${lerp(0.85, 1, Math.min(1, rise))})`, transformStyle: "preserve-3d" }}>
      <Puck x={(L + R) / 2} y={y} w={Math.max(h, R - L)} h={h} d={24} r={h / 2.6} front={onPaper ? G_INK : G_WHITE} side={onPaper ? "#111" : "#9a9a9a"} />
      <div style={{ position: "absolute", inset: 0, transform: "translateZ(14px)" }}>{row(GREY)}</div>
      <div style={{ position: "absolute", inset: 0, transform: "translateZ(14px)", clipPath: `inset(0 ${W - R}px 0 ${L}px)` }}>
        {row(onPaper ? COLORS.paper : COLORS.ink)}
      </div>
    </AbsoluteFill>
  );
};
