// ─────────────────────────────────────────────────────────────────────────
// KIT · nk1 — Novartis Khondaya REEL (9:16), chunk 1, 2026-12-19 (v2 after review r1). House style 11-16 (MOTION-RULES §0).
//  S1 lives in nk3 (the 1–4 million map, rebuilt on Nel's 2nd watch notes).
//  S2 (ink)  "Last week the FDA approved the first treatment for its severe form." → a white wall flies in from depth: one
//            slab with a real narrow doorway (frame, threshold, floor line); on "approved" the door leaf (with handle) swings
//            open toward the camera, light in the slit (red edges); the plate prints "First treatment for / severe / Sjögren's disease".
//  S3 (ink)  "Watch that word, severe." → the plate retires, the camera pushes in on the doorway, and a straight "severe" sign
//            swings down on its top hinge onto the lintel, over the narrow door (the slit's red edges hand the red to it).
// Canvas 1080×1920; chrome band 0–112. S11 calls back WALL (nk4).
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Scatter, useSpringX } from "./v2style";
import { G_GREY, G_WHITE, Puck } from "./argenx1v2b";
import { LineDrop } from "./jnjtype";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
export const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => (
  <div style={{ ...abs(0, y), width: 1080, display: "flex", justifyContent: "center" }}>{children}</div>
);
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.35)", filter: "blur(12px)", opacity: o }} />
);

/** the AI-disclosure line (16 rule 8): on screen inside the first 5s */
export const Synthetic: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const ms = useMs();
  if (ms < from || ms > to) return null;
  const o = clamp01((ms - from) / 200) * clamp01((to - ms) / 250);
  return <Centre y={1560}><div style={{ ...label("rgba(255,255,255,0.82)", 30), opacity: o }}>Synthetic voice</div></Centre>;
};

// ══════════════════════════════════════════════════════════════════════════
// THE WALL — one slab with a real doorway cut through it (every depth layer carries the hole, so the reveal shows
// depth). Wall 680×940 (centre x 540, top 560); doorway 180 wide from y 860 to the foot (1500).
// ══════════════════════════════════════════════════════════════════════════
export const WALL = { cx: 540, top: 560, w: 680, h: 940, d: 64, gap: 180, doorTop: 860, open: -46, signHinge: 680, signW: 360, signH: 112 };
export const WALL_CAM = { crane: { y: 40, z: 0 }, push: { x: 0, y: -180, z: 260 } };
const W = WALL;
const wallBottom = W.top + W.h;
const gapL = W.cx - W.gap / 2, gapR = W.cx + W.gap / 2;
const wx0 = W.cx - W.w / 2;
const rr = 30;
/** outer rounded rect minus the doorway (evenodd), in canvas coords */
const wallPath = () => {
  const x0 = wx0, x1 = wx0 + W.w, y0 = W.top, y1 = wallBottom;
  const outer = `M ${x0 + rr} ${y0} H ${x1 - rr} Q ${x1} ${y0} ${x1} ${y0 + rr} V ${y1 - rr} Q ${x1} ${y1} ${x1 - rr} ${y1} H ${x0 + rr} Q ${x0} ${y1} ${x0} ${y1 - rr} V ${y0 + rr} Q ${x0} ${y0} ${x0 + rr} ${y0} Z`;
  const hole = `M ${gapL} ${W.doorTop} H ${gapR} V ${y1 + 2} H ${gapL} Z`;
  return outer + " " + hole;
};

/** the wall + door at its seats. `open` 0..1 swings the leaf; `red` 0..1 = the slit's red edges; `sign` 0..1 = the S3 sign */
export const WallDoor: React.FC<{ open: number; red: number; sign?: number; signText?: string }> = ({ open, red, sign = 0, signText = "severe" }) => {
  const z = useZ();
  const p3 = useP3();
  const edge = `rgba(244,33,45,${red})`;
  const n = 10;
  const d = wallPath();
  return (
    <div style={{ position: "absolute", inset: 0, ...p3 }}>
      {/* the floor line the wall stands on, and its contact shadow */}
      <div style={{ ...abs(60, wallBottom), width: 960, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.28)" }} />
      <Shadow x={W.cx} y={wallBottom - 12} w={760} o={0.8} />
      {/* the light through the doorway: off-white, red at its two inner edges (the cover's slit) */}
      <div style={{ ...abs(gapL, W.doorTop), width: W.gap, height: wallBottom - W.doorTop, transform: z(-W.d / 2 - 4) || undefined,
        background: `linear-gradient(90deg, ${edge} 0%, #fff6f4 18%, #ffffff 50%, #fff6f4 82%, ${edge} 100%)` }} />
      {Array.from({ length: n }, (_, i) => (
        <svg key={i} width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transform: z(-W.d / 2 + (i * W.d) / n) || undefined }}>
          <path d={d} fillRule="evenodd" fill="#8f8f8f" />
        </svg>
      ))}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transform: z(W.d / 2) || undefined }}>
        <defs><linearGradient id="nkWall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="0.55" stopColor="#f0f0f0" /><stop offset="1" stopColor="#cdcdcd" /></linearGradient></defs>
        <path d={d} fillRule="evenodd" fill="url(#nkWall)" />
        {/* the door frame: a dark casing round the opening, and a threshold step at its foot */}
        <path d={`M ${gapL - 7} ${wallBottom} V ${W.doorTop - 7} H ${gapR + 7} V ${wallBottom}`} fill="none" stroke="#3a3a3a" strokeWidth={14} strokeLinejoin="round" />
        <rect x={gapL - 30} y={wallBottom - 16} width={W.gap + 60} height={16} rx={6} fill="#5a5a5a" />
      </svg>
      {/* the door leaf, hinged on the doorway's left jamb; negative rotateY swings it OUT, toward the camera, face showing */}
      <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${gapL}px ${W.doorTop}px`, transform: `${z(W.d / 2 + 2)}rotateY(${W.open * open}deg)` }}>
        <Puck x={W.cx} y={(W.doorTop + wallBottom - 16) / 2} w={W.gap - 8} h={wallBottom - 16 - W.doorTop - 4} d={20} r={6} front={G_GREY} side="#5f5f5f">
          <div style={{ position: "relative", width: W.gap - 8, height: wallBottom - 16 - W.doorTop - 4 }}>
            <div style={{ ...abs(W.gap - 8 - 40, (wallBottom - 16 - W.doorTop) / 2 - 30), width: 18, height: 64, borderRadius: 9, background: "linear-gradient(90deg, #2a2a2a, #555)" }} />
          </div>
        </Puck>
      </div>
      {/* S3: the "severe" sign swings down on its top hinge onto the lintel, flush and straight at rest */}
      {sign > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${W.cx}px ${W.signHinge}px`, transform: `${z(W.d / 2 + 14)}rotateX(${lerp(90, 0, Math.min(1, sign))}deg)` }}>
          <Puck x={W.cx} y={W.signHinge + W.signH / 2} w={W.signW} h={W.signH} d={24} r={20} front={G_WHITE} side="#8f8f8f">
            <div style={{ ...line(84, COLORS.accent) }}>{signText}</div>
          </Puck>
        </div>
      ) : null}
    </div>
  );
};

/** S2 + S3 in one block: the wall arrives, the door opens, the plate prints, then the sign swings down onto the lintel */
export const Approval: React.FC<Win & {
  last: Cued; fda: Cued; approved: Cued; first: Cued; severe: Cued; form: Cued; watch: Cued; word: Cued;
}> = ({ from, to, last, fda, approved, first, severe, form, watch, word }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tW = at(last, 3799, from) - 150; //               the wall flies in from depth on "Last week"
  const tF = at(fda, 4720, from, tW + 400); //             kicker "FDA approval · Dec 15"
  const tA = at(approved, 5120, from, tF + 300); //        the door swings open
  const t1 = at(first, 5900, from, tA + 500); //           plate line 1
  const t2 = at(severe, 7160, from, t1 + 500); //          "severe"
  const t3 = at(form, 7500, from, t2 + 250); //            "Sjögren's disease"
  const tWatch = at(watch, 8266, from, t3 + 400); //       the plate + kicker retire; the camera pushes in
  const tSign = at(word, 8780, from, tWatch + 400) - 250; //the sign swings down, flush by "word,"
  if (ms > to + 320) return null;
  const win = ms < tW ? 0 : Math.min(1, sp(tW, 13, 140, 0.7));
  const open = ms < tA ? 0 : sp(tA, 9, 150, 0.6); //       one overshoot, then still (M2b)
  const sign = ms < tSign ? 0 : sp(tSign, 12, 190, 0.6);
  const red = 1 - clamp01(sign * 1.5); //                   the slit's red hands over to the sign (one red per scene)
  const retire = clamp01((ms - tWatch) / 280);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {win > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(lerp(-2600, 0, win)) || undefined, opacity: clamp01(win * 4) }}>
          <WallDoor open={open} red={ms < tA ? 0 : red * clamp01((ms - tA) / 300)} sign={sign} />
        </div>
      ) : null}
      {retire < 1 ? (
        <div style={{ position: "absolute", inset: 0, transform: `${z(40)}translateY(${-60 * retire}px)`, opacity: 1 - retire }}>
          <Centre y={212}><LineDrop text="First treatment for" t={t1} size={62} color={COLORS.paper} /></Centre>
          <Centre y={304}><LineDrop text="severe" t={t2} size={104} color={COLORS.paper} /></Centre>
          <Centre y={462}><LineDrop text="Sjögren's disease" t={t3} size={62} color={COLORS.paper} /></Centre>
          <Centre y={1560}><LineDrop text="FDA approval · Dec 15" t={tF} size={46} color="#bdbdbd" /></Centre>
        </div>
      ) : null}
      <Scatter x={W.cx} y={W.signHinge + W.signH} t={tSign + 260} seed={7} color={COLORS.paper} />
    </AbsoluteFill>
  );
};
