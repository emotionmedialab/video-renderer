// ─────────────────────────────────────────────────────────────────────────
// KIT · lilly2 — Lilly × LoQus23 SHORT (9:16), chunk 2, 2026-11-26. House style 11-16 (MOTION-RULES §0).
//  S5 door (ink)     "It has never been dosed in a human. A clinical trial application is expected by the end of the year."
//                     → a HUMAN TRIALS door rises, shut; NEVER DOSED prints on it; a CTA key arcs in and stops just short of
//                     the red keyhole (expected, not filed); EXPECTED · END OF 2026 drops.
//  S6 balance (red)  "The signal is the price. Preclinical MSH3 is now valued against clinical-stage comparables…" → a
//                     balance tilted under the $725M brick; a grey CLINICAL-STAGE brick drops on the empty pan and the beam levels.
//  S7 bidding (ink)  "which means Huntington's just entered active bidding." → a HUNTINGTON'S lot rises; bid paddles pop up.
// Canvas 1080×1920; chrome band 0–112; key content above y 1632.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useEnt, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, WType } from "./summit1";
import { LineDrop } from "./jnjtype";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.24)", filter: "blur(12px)", opacity: o }} />
);
const Centre: React.FC<{ y: number; children: React.ReactNode }> = ({ y, children }) => (
  <div style={{ ...abs(0, y), width: 1080, display: "flex", justifyContent: "center" }}>{children}</div>
);

// ══════════════════════════════════════════════════════════════════════════
// S5 DOOR (ink). Settled: the shut HUMAN TRIALS door, NEVER DOSED on its face, the CTA key stopped short of its red keyhole
// (hero) · EXPECTED · END OF 2026.
// ══════════════════════════════════════════════════════════════════════════
export const DOOR = { x: 470, y: 900, w: 440, h: 700, d: 70, frameW: 520, frameH: 760, hole: { dx: 150, dy: 110, r: 28 }, gap: 46, tagY: 1440 };
export const DOOR_CAM = { crane: { y: -40, z: 70 } };
const holeX = DOOR.x + DOOR.hole.dx, holeY = DOOR.y + DOOR.hole.dy;
const KEY = { shaft: 190, shaftH: 34, bow: 150 }; //   key points LEFT, its tip stops `gap` px short of the keyhole

const Key: React.FC = () => {
  const tip = holeX + DOOR.gap, bowX = tip + KEY.shaft + KEY.bow / 2 - 14;
  return (
    <>
      <Puck x={tip + KEY.shaft / 2} y={holeY} w={KEY.shaft} h={KEY.shaftH} d={28} r={17} front={G_WHITE} side="#9c9c9c" />
      <Puck x={tip + 30} y={holeY + 30} w={26} h={30} d={24} r={6} front={G_WHITE} side="#9c9c9c" />
      <Puck x={tip + 74} y={holeY + 30} w={26} h={30} d={24} r={6} front={G_WHITE} side="#9c9c9c" />
      <Puck x={bowX} y={holeY} w={KEY.bow} h={KEY.bow} d={40} r="50%" front={G_WHITE} side="#9c9c9c">
        <div style={line(46, COLORS.ink)}>CTA</div>
      </Puck>
    </>
  );
};

export const Door: React.FC<Win & { it: Cued; dosed: Cued; app: Cued; expected: Cued }> = ({ from, to, it, dosed, app, expected }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const ent = useEnt();
  const sp = useSpringX();
  const tI = at(it, 27160, from);
  const tD = at(dosed, 28160, from, tI + 600);
  const tA = at(app, 29930, from, tD + 600);
  const tE = at(expected, 31050, from, tA + 600);
  if (ms > to + 320) return null;
  const D = DOOR;
  const e = ent(tI - 150, 600); //                     the door + frame rise out of depth, shut
  const k = sp(tA, 12, 95); //                          the key arcs in from top-right and stops short (one overshoot toward the lock)
  const kl = Math.min(1, k);
  const kx = lerp(700, 0, k), ky = lerp(-760, 0, kl) - Math.sin(kl * Math.PI) * 120, krz = lerp(70, 0, kl);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${D.x}px ${D.y}px`, transform: `${z(lerp(-1700, 0, Math.min(1, e)))}` }}>
        <Shadow x={D.x} y={D.y + D.frameH / 2 - 10} w={600} o={clamp01(e)} />
        {/* the frame */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(-30) }}>
          <Puck x={D.x} y={D.y - 20} w={D.frameW} h={D.frameH} d={40} r={22} front={G_GREY} side="#5e5e5e" />
        </div>
        {/* the door: shut, its sign on top, a red keyhole */}
        <Puck x={D.x} y={D.y} w={D.w} h={D.h} d={D.d} r={16} front={G_WHITE} side="#9c9c9c">
          <div style={{ position: "relative", width: D.w, height: D.h }}>
            {/* door panels: two recessed rectangles make it read as a door */}
            <div style={{ ...abs(50, 40), width: D.w - 100, height: 250, borderRadius: 10, boxShadow: "inset 0 0 0 5px rgba(0,0,0,0.08)" }} />
            <div style={{ ...abs(50, 420), width: D.w - 100, height: 240, borderRadius: 10, boxShadow: "inset 0 0 0 5px rgba(0,0,0,0.08)" }} />
            <div style={{ ...abs(0, 68), width: D.w, display: "flex", justifyContent: "center" }}>
              <div style={label("#6e6e6e", 32)}>HUMAN TRIALS</div>
            </div>
            <div style={{ ...abs(0, 128), width: D.w, display: "flex", justifyContent: "center" }}>
              <Print t={tD}><div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={line(64, COLORS.ink)}>NEVER</div><div style={line(64, COLORS.ink)}>DOSED</div>
              </div></Print>
            </div>
            <div style={{ ...abs(D.w / 2 + D.hole.dx - D.hole.r, D.h / 2 + D.hole.dy - D.hole.r), width: D.hole.r * 2, height: D.hole.r * 2, borderRadius: "50%", background: G_RED,
              boxShadow: "inset 0 6px 10px rgba(0,0,0,0.35)" }} />
          </div>
        </Puck>
      </div>
      {ms >= tA ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${holeX + DOOR.gap}px ${holeY}px`,
          transform: `${z(lerp(-800, D.d / 2 + 40, kl))}translate(${kx}px, ${ky}px) rotate(${krz}deg)` }}>
          <Key />
        </div>
      ) : null}
      <Centre y={D.tagY}><LineDrop text="EXPECTED · END OF 2026" t={tE} size={60} color={COLORS.paper} /></Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6 BALANCE (red). Settled: the level balance — the $725M brick (left) vs the grey CLINICAL-STAGE brick (right) (hero) · PRECLINICAL.
// Each beam end carries a short upright stem and a level pan (no strings); the bricks sit flush on the pans as the beam swings.
// ══════════════════════════════════════════════════════════════════════════
export const BAL = { x: 540, pivotY: 1040, arm: 270, beamH: 36, beamD: 50, tilt: 12, postH: 400, bw: 240, bh: 170, bd: 90, stemH: 70, panW: 280, panH: 24, labelY: 640 };
export const BAL_CAM = { push: { z: 70, y: 30 } };

export const Balance: React.FC<Win & { arriveMs: number; price: Cued; pre: Cued; against: Cued }> = ({ from, to, arriveMs, price, pre, against }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const ent = useEnt();
  const sp = useSpringX();
  const drop = useDropX();
  const tP = at(price, 34250, from, arriveMs + 600);
  const tPre = at(pre, 34950, from, tP + 500);
  const tA = at(against, 37240, from, tPre + 800);
  if (ms < arriveMs || ms > to + 320) return null;
  const B = BAL;
  const e = ent(arriveMs, 600);
  const fall = 340;
  const g = drop(tA - fall, 900, fall); //               pin leads "against": the grey brick LANDS on the word, squashes, never leaves the pan
  const lv = sp(tA, 9, 110); //                          on impact the beam swings level (one overshoot, then still)
  const ang = lerp(-B.tilt, 0, lv); //                   negative = left end down (the brick side is heavy)
  const rad = (ang * Math.PI) / 180;
  const lx = B.x - B.arm * Math.cos(rad), ly = B.pivotY - B.arm * Math.sin(rad);
  const rx = B.x + B.arm * Math.cos(rad), ry = B.pivotY + B.arm * Math.sin(rad);
  // each beam end carries an upright stem and a level pan; the brick's bottom sits ON the pan's top face
  const panY = (y: number) => y - B.stemH; //                        the pan's centre, straight above the beam end
  const panTop = (y: number) => panY(y) - B.panH / 2;
  const Pan: React.FC<{ x: number; y: number }> = ({ x, y }) => (
    <>
      <Puck x={x} y={y - B.stemH / 2} w={24} h={B.stemH} d={24} r={12} front={G_WHITE} side="#9c9c9c" />
      <Puck x={x} y={panY(y)} w={B.panW} h={B.panH} d={60} r={12} front={G_WHITE} side="#9c9c9c" />
    </>
  );
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${B.x}px ${B.pivotY}px`, transform: `${z(lerp(-1800, 0, Math.min(1, e)))}` }}>
        <Shadow x={B.x} y={B.pivotY + B.postH - 10} w={420} o={clamp01(e)} />
        {/* post + foot */}
        <Puck x={B.x} y={B.pivotY + B.postH / 2} w={56} h={B.postH} d={50} r={28} front={G_WHITE} side="#9c9c9c" />
        <Puck x={B.x} y={B.pivotY + B.postH} w={300} h={50} d={60} r={25} front={G_WHITE} side="#9c9c9c" />
        {/* beam */}
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${B.x}px ${B.pivotY}px`, transform: `${z(30)}rotate(${ang}deg)` }}>
          <Puck x={B.x} y={B.pivotY} w={B.arm * 2 + 40} h={B.beamH} d={B.beamD} r={18} front={G_WHITE} side="#9c9c9c" />
        </div>
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(70) }}>
          <Puck x={B.x} y={B.pivotY} w={64} h={64} d={30} r="50%" front={G_INK} side="#151515" />
        </div>
        {/* the two pans ride the beam ends and stay level */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(30) }}>
          <Pan x={lx} y={ly} />
          <Pan x={rx} y={ry} />
        </div>
        {/* left: the $725M brick sitting on its pan */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(30) }}>
          <Puck x={lx} y={panTop(ly) - B.bh / 2} w={B.bw} h={B.bh} d={B.bd} r={30} front={G_INK} side="#151515">
            <WType text="$725M" t={tP} size={74} color={COLORS.paper} />
          </Puck>
        </div>
        {/* right: the grey CLINICAL-STAGE brick falls onto its beam end */}
        {g.on ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${rx}px ${panTop(ry)}px`, transform: `${z(30)}translateY(${ms >= tA ? 0 : g.dy}px) scale(${g.sx}, ${g.sy})` }}>
            <Puck x={rx} y={panTop(ry) - B.bh / 2} w={B.bw} h={B.bh} d={B.bd} r={30} front={G_GREY} side="#5e5e5e">
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={label(COLORS.ink, 30)}>CLINICAL-</div><div style={label(COLORS.ink, 30)}>STAGE</div>
              </div>
            </Puck>
          </div>
        ) : null}
      </div>
      <Scatter x={rx} y={panTop(ry)} t={tA} seed={8} n={6} color={COLORS.paper} zz={90} />
      <div style={{ ...abs(B.x - B.arm - 200, B.labelY), width: 400, display: "flex", justifyContent: "center" }}>
        <Print t={tPre}><div style={line(50, COLORS.paper)}>PRECLINICAL</div></Print>
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S7 BIDDING (ink). Settled: the HUNTINGTON'S lot (hero) · two raised bid paddles.
// ══════════════════════════════════════════════════════════════════════════
export const BID = { x: 540, y: 820, w: 640, h: 300, d: 110, padY: 1290, padXs: [330, 750] as const, padR: 120, stick: 260 };
export const BID_CAM = { pull: { z: -150, y: -40 } };

const Paddle: React.FC<{ x: number; y: number; red: boolean }> = ({ x, y, red }) => {
  const P = BID;
  return (
    <>
      <Puck x={x} y={y + P.padR + P.stick / 2 - 10} w={44} h={P.stick} d={36} r={22} front={G_WHITE} side="#9c9c9c" />
      <Puck x={x} y={y} w={P.padR * 2} h={P.padR * 2} d={40} r="50%" front={red ? G_RED : G_WHITE} side={red ? "#8f0e15" : "#9c9c9c"}>
        <div style={line(120, red ? COLORS.paper : COLORS.ink)}>?</div>
      </Puck>
    </>
  );
};

export const Bidding: React.FC<Win & { hd: Cued; p1: Cued; p2: Cued }> = ({ from, to, hd, p1, p2 }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tH = at(hd, 39850, from);
  const t1 = at(p1, 40680, from, tH + 500);
  const t2 = at(p2, 41040, from, t1 + 340);
  if (ms > to + 320) return null;
  const P = BID;
  const lot = sp(tH - 250, 11, 120); //                   pin leads "Huntington's": the lot rises out of the floor
  const a = sp(t1, 10, 150), b = sp(t2, 10, 150); //      each paddle shoots up from below the frame, one overshoot
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {ms >= tH - 250 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${P.x}px ${P.y}px`, transform: `${z(lerp(-1500, 0, Math.min(1, lot)))}` }}>
          <Shadow x={P.x} y={P.y + P.h / 2} w={620} o={clamp01(lot)} />
          <Puck x={P.x} y={P.y} w={P.w} h={P.h} d={P.d} r={60} front={G_WHITE} side="#9c9c9c">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={label("#6e6e6e", 36)}>LOT</div>
              <div style={line(84, COLORS.ink)}>HUNTINGTON'S</div>
            </div>
          </Puck>
        </div>
      ) : null}
      {[a, b].map((p, i) => (ms >= [t1, t2][i] ? (
        <div key={i} style={{ ...p3, position: "absolute", inset: 0, transform: `${z(60)}translateY(${lerp(1000, 0, p)}px)` }}>
          <Paddle x={P.padXs[i]} y={P.padY} red={i === 1} />
        </div>
      ) : null))}
    </AbsoluteFill>
  );
};
