// ─────────────────────────────────────────────────────────────────────────
// KIT · spr3 — Sanofi pipeline reset REEL (9:16), chunk 3, 2026-12-15. House style 11-16.
//  S8 seesaw (red)   "The money in play is up to 0.8 billion euros a year … redeployed by 2029. Note the wording: redeployed to
//                     R&D, or to margin expansion. It does not all have to go back into science." → a brass coin lands on the
//                     pivot of a seesaw; two crates spring up at its ends; it tips to R&D, then to Margin, then settles level:
//                     the split is not decided.
//  S9 tap (ink+footage) "Our take, and it is only a take: the bigger change is not what Sanofi stops. It is where Sanofi expects
//                     its next medicines to come from." → a "What Sanofi stops" plate slides off; a tap swings in from off-frame;
//                     a red drop forms at its mouth and hangs (pending: the next medicines have not arrived).
//  S10 flasks (paper) "… a roughly 50-50 split between programs it invents and programs it brings in through deals, with a renewed
//                     focus on China." → two flasks: the left fills from below (in-house); a deals canister swings in and pours
//                     the right one to the same line; a China tag drops onto the right neck.
// On-screen limits (FACTS.md): "Up to" · "a year" · "by 2029" · no € sign (inferred, not printed on the slide) · R&D or margin, no
// split given · ~50-50 · China focus · "Our take" is labelled as opinion.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, EASE_IO, fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, WType } from "./summit1";
import { Centre, Shadow } from "./ab1";
import { Reg } from "./reg";
import { G_BRASS } from "./spr1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const GREY_TXT = "#5c5c5c";
const WHITE_SOFT = "rgba(255,255,255,0.86)";

// ══════════════════════════════════════════════════════════════════════════
// S8 SEESAW (red). Down the axis: figure → coin on the pivot → beam with R&D / Margin crates → fulcrum.
// Settled: the level seesaw with the coin on its pivot (hero) · "Up to 0.8bn / a year, by 2029".
// ══════════════════════════════════════════════════════════════════════════
// S8 FORK (red), 16:9, replaces the seesaw (Nel 2026-12-16: "awkward, change it"). Drawn in 1920×1080 coordinates.
// A hopper pours coins onto a flap that sends them to one of two trays: R&D or Margin. On "redeployed" five coins run to
// R&D; on "margin expansion" the flap swings and five run to Margin. No split ratio is drawn (none is published):
// equal stacks, the point is that the money can go either way. Settled: hopper + flap + two trays (hero) · the figure.
export const FORK = { x: 1300, hopTop: 150, mouthY: 330, flapY: 420, flapL: 260, flapAng: 25, trayY: 800, trayDx: 260, trayW: 330, trayH: 110, coinW: 124, coinH: 38, step: 22 };
export const SEE_CAM = { push: { z: 80, y: 40 } };
const ForkCoin: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Puck x={x} y={y} w={FORK.coinW} h={FORK.coinH} d={20} r="50%" front={G_BRASS} side="#6e500d">
    <div style={{ position: "absolute", inset: 7, borderRadius: "50%", boxShadow: "inset 0 0 0 3px rgba(110,80,13,0.45)" }} />
  </Puck>
);
export const Fork: React.FC<Win & { bn: Cued; redeployed: Cued; rd: Cued; margin: Cued; doesNot: Cued }> = ({ from, to, bn, redeployed, rd, margin, doesNot }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const F = FORK;
  const tBn = at(bn, 70650, from);
  const tRe = at(redeployed, 74020, from, tBn + 900);
  void rd; //                                                 "R&D, or" is said over the five coins already in the R&D tray
  const tMa = at(margin, 79950, from, tRe + 2500);
  void doesNot; //                                            "it does not all go back into science" is said over the settled frame
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const swing = ms >= tMa - 150 ? Math.min(1.06, sp(tMa - 150, 9, 170)) : 0;
  const ang = lerp(-F.flapAng, F.flapAng, swing); //          negative = left end down (to R&D)
  // ten coins: five after "redeployed" (to R&D), five after the flap has swung (to Margin)
  const emit = [0, 1, 2, 3, 4].map((i) => tRe + 150 + i * 420).concat([0, 1, 2, 3, 4].map((i) => tMa + 350 + i * 300));
  const coinAt = (te: number, side: number, j: number) => {
    const u = ms - te;
    const rad = (F.flapAng * Math.PI) / 180;
    const endX = F.x + side * (F.flapL / 2 - 20) * Math.cos(rad), endY = F.flapY - 22 + (F.flapL / 2 - 20) * Math.sin(rad);
    const restY = F.trayY - F.trayH / 2 - F.coinH / 2 - j * F.step;
    if (u < 200) { const p = u / 200; return { x: F.x, y: lerp(F.mouthY, F.flapY - 22, p * p) }; }
    if (u < 420) { const p = EASE((u - 200) / 220); return { x: lerp(F.x, endX, p), y: lerp(F.flapY - 22, endY, p) }; }
    const p = clamp01((u - 420) / 380);
    return { x: lerp(endX, F.x + side * F.trayDx, EASE_IO(p)), y: lerp(endY, restY, p * p) };
  };
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Centre y={400} z={z(30)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <Print t={tBn}><div style={line(60, WHITE_SOFT)}>Up to</div></Print>
            <WType text="0.8bn/yr" t={tBn} size={140} color={COLORS.paper} />
          </div>
          <Print t={tRe}><div style={line(46, WHITE_SOFT)}>redeployed by 2029</div></Print>
        </div>
      </Centre>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        {/* the hopper: a funnel that narrows to the mouth */}
        <div style={{ position: "absolute", left: F.x - 170, top: F.hopTop, width: 340, height: F.mouthY - F.hopTop,
          clipPath: "polygon(0 0, 100% 0, 63% 100%, 37% 100%)", background: "linear-gradient(90deg, #8f8f8f 0%, #f2f2f2 45%, #bdbdbd 100%)" }} />
        <div style={{ position: "absolute", left: F.x - 170, top: F.hopTop - 10, width: 340, height: 20, borderRadius: 10, background: "#2a2a2a" }} />
        {/* the two trays */}
        {[-1, 1].map((s) => (
          <React.Fragment key={s}>
            <Shadow x={F.x + s * F.trayDx} y={F.trayY + F.trayH / 2 - 6} w={F.trayW} o={0.35} />
            <Puck x={F.x + s * F.trayDx} y={F.trayY} w={F.trayW} h={F.trayH} d={90} r={26} front={G_WHITE} side="#8a8a8a">
              <div style={line(48, COLORS.ink)}>{s < 0 ? "R&D" : "Margin"}</div>
            </Puck>
          </React.Fragment>
        ))}
        {/* equal stacks are not a ratio: the deck gives no split (FACTS #13), so say so once Margin has filled */}
        <div style={{ position: "absolute", left: F.x - 400, width: 800, top: F.trayY + F.trayH / 2 + 30, display: "flex", justifyContent: "center" }}>
          <Print t={tMa + 2100}><div style={line(38, WHITE_SOFT)}>Split not disclosed</div></Print>
        </div>
        {/* the coins */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(30) || undefined }}>
          {emit.map((te, i) => {
            if (ms < te) return null;
            const side = i < 5 ? -1 : 1;
            const c = coinAt(te, side, i % 5);
            return <ForkCoin key={i} x={c.x} y={c.y} />;
          })}
        </div>
        {/* the flap on its pivot */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(40) || undefined }}>
          <div style={{ position: "absolute", left: F.x - F.flapL / 2, top: F.flapY - 13, width: F.flapL, height: 26, borderRadius: 13, transform: `rotate(${ang}deg)`,
            background: "linear-gradient(180deg, #4a4a4a, #1a1a1a)" }} />
          <div style={{ position: "absolute", left: F.x - 20, top: F.flapY - 20, width: 40, height: 40, borderRadius: 20, background: "radial-gradient(circle at 35% 35%, #f5f5f5, #9a9a9a)" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S9 TAP (ink, over lab footage). Settled: the tap with a red drop hanging at its mouth (hero) · "Our take" · the caption.
// ══════════════════════════════════════════════════════════════════════════
export const TAP = { pivotX: 920, pipeY: 720, pipeH: 96, mouthX: 540, spoutH: 230, plateY: 960 };
export const TAP_CAM = { crane: { y: 60 } };
export const Tap: React.FC<Win & { take: Cued; bigger: Cued; stops: Cued; where: Cued; expects: Cued }> = ({ from, to, take, bigger, stops, where, expects }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const k = useK();
  const T = TAP;
  const tTake = at(take, 84300, from);
  const tBig = at(bigger, 87430, from, tTake + 1500);
  const tStops = at(stops, 89490, from, tBig + 1200);
  const tWhere = at(where, 90400, from, tStops + 500);
  const tDrop = at(expects, 91210, from, tWhere + 700);
  if (ms < from - 100 || ms > to + 320) return null;
  const plateIn = sp(tBig - 200, 11, 150);
  const plateOut = EASE_IO(k(tStops, 450)); //          the "what it stops" plate slides off left …
  const swing = ms >= tWhere ? sp(tWhere, 9, 110, 0.8) : 0; // … and the tap swings in on "where"
  const ang = lerp(92, 0, swing);
  const drop = EASE(k(tDrop, 700));
  const mouthY = T.pipeY + T.spoutH;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={360} tx={500} ty={480}>
      <Centre y={330} z={z(30)}>
        <Print t={tTake}>
          <div style={{ padding: "12px 34px", borderRadius: 40, background: COLORS.accent, ...line(48, COLORS.paper) }}>Our take</div>
        </Print>
      </Centre>
      </Reg>
      <Reg cx={700} cy={860} tx={1450} ty={620} s={1.1}>
      {/* the plate: what Sanofi stops */}
      {ms >= tBig - 200 && plateOut < 1 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(40)}translateX(${-1100 * plateOut}px) translateY(${(1 - Math.min(1, plateIn)) * -500}px)`,
          opacity: clamp01(plateIn * 4) }}>
          <Puck x={540} y={T.plateY} w={620} h={190} d={60} r={30} front={G_WHITE} side="#8a8a8a">
            <div style={line(54, COLORS.ink)}>What Sanofi stops</div>
          </Puck>
        </div>
      ) : null}
      {/* the tap swings down about a pivot off the right edge */}
      {ms >= tWhere ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(30) || undefined }}>
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.pivotX}px ${T.pipeY}px`, transform: `rotate(${ang}deg)` }}>
            <Puck x={(T.mouthX + T.pivotX) / 2} y={T.pipeY} w={T.pivotX - T.mouthX + T.pipeH} h={T.pipeH} d={90} r={T.pipeH / 2} front={G_GREY} side="#3d3d3d" />
            <Puck x={T.mouthX} y={T.pipeY + T.spoutH / 2} w={T.pipeH} h={T.spoutH} d={90} r={T.pipeH / 2} front={G_GREY} side="#3d3d3d" />
            <Puck x={T.mouthX} y={mouthY - 6} w={T.pipeH + 30} h={30} d={90} r={15} front={G_INK} side="#111" />
            <Puck x={740} y={T.pipeY - T.pipeH / 2 - 30} w={70} h={70} d={60} r="50%" front={G_INK} side="#111" />
            <Puck x={T.pivotX} y={T.pipeY} w={70} h={170} d={100} r={20} front={G_INK} side="#111" />
          </div>
        </div>
      ) : null}
      {/* the drop forms at the mouth and hangs: the next medicines are still to come */}
      {ms >= tDrop ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(50) || undefined }}>
          <div style={{ ...abs(T.mouthX - 34, mouthY + 4), width: 68, height: 92 * drop, borderRadius: "50% 50% 50% 50% / 38% 38% 62% 62%",
            background: "radial-gradient(circle at 38% 62%, #ff8d93 0%, #ec1c24 45%, #8a0d13 100%)" }} />
        </div>
      ) : null}
      {/* a local shade under the spout, so nothing in the footage reads as the drop's target */}
      <div style={{ ...abs(T.mouthX - 300, mouthY + 60), width: 600, height: 520, background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 70%)" }} />
      </Reg>
      <Reg cx={540} cy={1360} tx={500} ty={600}>
      <Centre y={1300} z={z(30)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <Print t={tWhere + 250}><div style={line(52, COLORS.paper)}>Where the next medicines</div></Print>
          <Print t={tWhere + 450}><div style={line(52, COLORS.paper)}>come from</div></Print>
        </div>
      </Centre>
      </Reg>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S10 FLASKS (paper). Down the axis: figure → two flasks level → base plates. Settled: both flasks filled to one line (hero) ·
// "~50-50 / invented · brought in" · the China tag on the right neck.
// ══════════════════════════════════════════════════════════════════════════
export const FLASK = { xs: [540 - 215, 540 + 215], bodyY: 1290, body: 330, neckW: 110, neckH: 190, level: 0.5 };
export const FLASK_CAM = { push: { z: 70, y: 30 } };
const Flask: React.FC<{ x: number; fill: number; color: string; label: string; t: number }> = ({ x, fill, color, label, t }) => {
  const F = FLASK;
  const neckY = F.bodyY - F.body / 2 - F.neckH / 2 + 26;
  return (
    <>
      <Shadow x={x} y={F.bodyY + F.body / 2 + 70} w={300} o={0.25} />
      <Puck x={x} y={neckY} w={F.neckW} h={F.neckH} d={50} r={24} front="linear-gradient(90deg, #dfe4e6 0%, #ffffff 40%, #cfd5d8 100%)" side="#9aa3a7" />
      <Puck x={x} y={F.bodyY} w={F.body} h={F.body} d={60} r="50%" front="linear-gradient(135deg, #ffffff 0%, #e6eaec 55%, #c3cacd 100%)" side="#9aa3a7">
        <div style={{ position: "absolute", inset: 10, borderRadius: "50%", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: `${fill * F.level * 100}%`, background: color }} />
        </div>
      </Puck>
      <Puck x={x} y={F.bodyY + F.body / 2 + 46} w={330} h={84} d={60} r={22} front={G_INK} side="#111">
        <Print t={t}><div style={line(46, COLORS.paper)}>{label}</div></Print>
      </Puck>
    </>
  );
};
export const Flasks: React.FC<Win & { split: Cued; invents: Cued; brings: Cued; focus: Cued }> = ({ from, to, split, invents, brings, focus }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const F = FLASK;
  const tSplit = at(split, 95410, from);
  const tInv = at(invents, 97460, from, tSplit + 900);
  const tBr = at(brings, 98730, from, tInv + 900);
  const tFoc = at(focus, 100900, from, tBr + 1500);
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const fillL = EASE_IO(k(tInv, 900));
  // a "Deals" hopper slides in over the right neck, pours straight down from its own mouth, then slides away (retires)
  const cIn = EASE_IO(k(tBr - 350, 450));
  const cOut = EASE_IO(k(tBr + 1350, 450));
  const fillR = EASE_IO(k(tBr + 350, 900));
  const pouring = ms > tBr + 300 && ms < tBr + 1300;
  const rx = F.xs[1];
  const neckTop = F.bodyY - F.body / 2 - F.neckH + 26;
  const tag = drop(tFoc - 300, 600, 300);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={400} tx={560} ty={360}>
      <Centre y={320} z={z(30)}>
        <WType text="~50-50" t={tSplit} size={150} color={COLORS.ink} />
      </Centre>
      </Reg>
      <Reg cx={540} cy={1093} tx={1300} ty={380} s={0.8}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <Flask x={F.xs[0]} fill={fillL} color={G_INK} label="In-house" t={tInv} />
        <Flask x={rx} fill={fillR} color={G_RED} label="Via deals" t={tBr} />
        {/* the pour: a red stream from the canister lip into the right neck */}
        {pouring ? <div style={{ ...abs(rx - 10, neckTop - 92), width: 20, height: F.neckH + F.body * (1 - F.level * fillR) + 22, borderRadius: 10, background: "#ec1c24",
          transform: z(10) || undefined }} /> : null}
      </div>
      {ms >= tBr - 350 && cOut < 1 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(60)}translate(${lerp(560, 0, cIn) + cOut * 600}px, 0px)` }}>
          <Puck x={rx} y={neckTop - 170} w={230} h={120} d={80} r={28} front={G_GREY} side="#3d3d3d">
            <div style={line(40, COLORS.paper)}>Deals</div>
          </Puck>
          <Puck x={rx} y={neckTop - 100} w={60} h={34} d={50} r={10} front={G_INK} side="#111" />
        </div>
      ) : null}
      </Reg>
      <Reg cx={540} cy={660} tx={560} ty={580}>
      {/* the China tag drops onto the right neck */}
      {ms >= tFoc - 300 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(70)}translateY(${tag.dy}px)` }}>
          <Puck x={540} y={660} w={420} h={96} d={40} r={26} front={G_WHITE} side="#9a9a9a" style={{ filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.12))" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
              <div style={line(34, GREY_TXT)}>Renewed focus:</div><div style={line(44, COLORS.ink)}>China</div>
            </div>
          </Puck>
        </div>
      ) : null}
      </Reg>
    </AbsoluteFill>
  );
};
