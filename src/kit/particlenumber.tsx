// ─────────────────────────────────────────────────────────────────────────
// KIT · particlenumber — ParticleNumber: ~1,600 dots fly in from depth and gather into ONE hero figure ($800M, 68%,
// 2027), all glyphs at once (S5: never letter by letter). On the cue they hand over in one frame to the crisp figure
// (real text, sharp at 4K), it squashes once, the underline draws (the scene's one red), the label lands whole
// (`LineDrop`), then EVERYTHING HOLDS STILL: no drift, twinkle, shimmer or loop (M2b, M6, §6).
// Technique from the milestone-reveal skill (sample the figure's filled pixels once on an offscreen canvas, after the
// font loads; draw the dots on one canvas, most of them on the glyphs). Added 2026-12-17, approved by Nel, untested.
// Rules: money / % / dates only (a COUNT gets countable dots, E4). Max once per video, hero figure only
// (motion-audit FAILs a second use). `figure` is the LANDING: the dots arrive by its onset (M5), ~1.5s before it.
// ⚠️ Determinism: start positions come from Remotion `random()`, never Math.random() (shard-safe).
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, random } from "remotion";
import { clamp01, COLORS, DISPLAY, TRACK, useAccent, useMs, useWorld } from "./core";
import { at, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { line } from "./inovio";
import { LineDrop } from "./jnjtype";
import { useSpringX } from "./v2style";
import { FORMAT, TYPE } from "../style";

const ASSEMBLE = 1500; // ms of travel before the landing
const STEP = 2; // sampling grid (px)

type Shape = { x0: number; base: number; top: number; w: number; r: number; dots: { tx: number; ty: number; sx: number; sy: number; d: number }[] };

export const ParticleNumber: React.FC<Win & {
  figure: { text: string } & Cued; // the hero figure, exactly as sourced; its cue is the LANDING
  label: { text: string } & Cued; // lands whole after the underline
  x?: number; y?: number; size?: number; labelSize?: number; n?: number; seed?: string;
}> = ({ from, to, figure, label, x = FORMAT.width / 2, y = FORMAT.height / 2 - 40, size = TYPE.stat, labelSize, n = 1600, seed = "pn" }) => {
  const ms = useMs();
  const sp = useSpringX();
  const world = useWorld();
  const RED = useAccent(); // white in the red world (S7)
  const INK = world === "paper" ? COLORS.ink : COLORS.paper;
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const [handle] = React.useState(() => delayRender("ParticleNumber: font + figure sampling"));
  const [shape, setShape] = React.useState<Shape | null>(null);
  const font = `700 ${size}px "${DISPLAY}"`;

  // Sample the figure's filled pixels ONCE, after the font has loaded (else the shape is a fallback font's).
  React.useEffect(() => {
    document.fonts.load(font).then(() => {
      const c = document.createElement("canvas");
      const ctx = c.getContext("2d", { willReadFrequently: true }); // same pixels on every seek (milestone-reveal)
      if (!ctx) throw new Error("ParticleNumber: no 2d context");
      ctx.font = font;
      ctx.letterSpacing = `${parseFloat(TRACK.display) * size}px`; // same tracking as the crisp figure
      const m = ctx.measureText(figure.text);
      const w = Math.ceil(m.width), asc = m.fontBoundingBoxAscent, desc = m.fontBoundingBoxDescent;
      c.width = w + 40; c.height = Math.ceil(asc + desc) + 40;
      ctx.font = font;
      ctx.letterSpacing = `${parseFloat(TRACK.display) * size}px`;
      ctx.fillStyle = "#000";
      ctx.fillText(figure.text, 20, 20 + asc);
      const px = ctx.getImageData(0, 0, c.width, c.height).data;
      const x0 = x - w / 2, base = y + (asc - desc) / 2; // the figure centred on (x, y)
      const filled: [number, number][] = [];
      for (let j = 0; j < c.height; j += STEP) for (let i = 0; i < c.width; i += STEP) {
        if (px[(j * c.width + i) * 4 + 3] > 128) filled.push([x0 + i - 20, base + j - 20 - asc]);
      }
      if (!filled.length) throw new Error(`ParticleNumber: "${figure.text}" sampled no pixels`);
      const r = Math.sqrt((filled.length * STEP * STEP) / n / Math.PI) * 1.25; // dots cover the glyphs: no grey figure
      const dots = Array.from({ length: n }, (_, i) => {
        const [tx, ty] = filled[Math.floor(random(`${seed}-pick-${i}`) * filled.length)];
        // the start: near the vanishing point, spread wide, small (far away) — it flies straight in, no spin
        return { tx, ty, sx: x + (random(`${seed}-sx-${i}`) - 0.5) * 1400, sy: y + (random(`${seed}-sy-${i}`) - 0.5) * 800, d: random(`${seed}-d-${i}`) * 0.35 };
      });
      // line-box top of the crisp figure, so its glyphs sit exactly where the dots land (line-height 1.04)
      const top = base - ((size * 1.04 - (asc + desc)) / 2 + asc);
      setShape({ x0, base, top, w, r, dots });
      continueRender(handle);
    }).catch((err) => cancelRender(err));
  }, [font, figure.text, x, y, size, n, seed, handle]);

  const tLand = at(figure, from + ASSEMBLE, from);
  const tStart = Math.max(from, tLand - ASSEMBLE);
  const tLine = tLand + 150; // the underline starts while the figure is still settling (M1b)
  const tLabel = at(label, tLand + 700, from, tLine + 400);
  const landed = ms >= tLand;

  // The dots, one canvas, drawn per frame; gone at the handover (M7: no residue).
  React.useLayoutEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (!shape || landed || ms < tStart) return;
    const dur = tLand - tStart;
    ctx.fillStyle = INK;
    for (const d of shape.dots) {
      const p = clamp01((ms - tStart - d.d * dur) / (dur * 0.65));
      if (p <= 0) continue;
      const e = EASE(p);
      const s = 0.25 + 0.75 * e; // grows as it nears (depth)
      ctx.globalAlpha = clamp01(p * 4);
      ctx.beginPath();
      ctx.arc(d.sx + (d.tx - d.sx) * e, d.sy + (d.ty - d.sy) * e, shape.r * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, [ms, shape, landed, tStart, tLand, INK]);

  if (ms < from - 100 || ms > to + 320) return null;
  const sq = landed ? 1 - sp(tLand, 7, 200, 0.6) : 0; // one squash that stops within ~0.6s (M2b)
  const u = EASE(clamp01((ms - tLine) / 450));
  const ls = labelSize ?? Math.round(size * 0.24);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to) }}>
      <canvas ref={canvas} width={FORMAT.width} height={FORMAT.height} style={{ position: "absolute", inset: 0 }} />
      {shape && landed ? (
        <>
          <div style={{ ...line(size, INK), letterSpacing: TRACK.display, position: "absolute", left: shape.x0, top: shape.top,
            transformOrigin: `50% ${shape.base - shape.top}px`, transform: `scale(${1 + 0.05 * sq}, ${1 - 0.1 * sq})` }}>{figure.text}</div>
          <div style={{ position: "absolute", left: shape.x0, top: shape.base + size * 0.16, width: shape.w, height: Math.max(6, size * 0.045),
            borderRadius: size, background: RED, transformOrigin: "0 50%", transform: `scaleX(${u})` }} />
          <div style={{ position: "absolute", left: x, top: shape.base + size * 0.32, transform: "translateX(-50%)" }}>
            <LineDrop text={label.text} t={tLabel} size={ls} color={INK} />
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
