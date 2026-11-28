// ─────────────────────────────────────────────────────────────────────────
// KIT · bay2 — Bayer × Hansoh SHORT (9:16), chunk 2, 2026-11-29. House style 11-16 (MOTION-RULES §0).
//  S4 slot (red)     "In October, Roche paid Hansoh $400 million up front … GSK paid $185 million last year." → the HANSOH
//                     box drops in; the ROCHE coin flies in, $400M lands on it, it drops through the slot on "up front";
//                     the GSK coin flies in and $185M lands (it stays). No dates on screen (GSK's deal is 2023).
//  S5 giants (paper) "Three Western giants, three Chinese ADCs, inside 18 months." → three ink pillars slam down
//                     (ROCHE · GSK · BAYER); an ADC vial springs up under each; the camera pushes in on "inside".
//  S6 finish (ink)   "The next wave of cancer medicines is being built in Shanghai and Suzhou. The clinical finishing
//                     happens in Leverkusen." → a vial lands on the SHANGHAI · SUZHOU plinth, its red cap slams on;
//                     a LEVERKUSEN plinth rises far away; the vial flies down into depth to it, the camera flying with it.
// Canvas 1080×1920; chrome band 0–112; key content above y 1632.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill, Easing } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, Vial, WType } from "./summit1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.24)", filter: "blur(12px)", opacity: o }} />
);
const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 6 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap }}>{children}</div>
);
const EASE_IO = Easing.inOut(Easing.cubic);

// ══════════════════════════════════════════════════════════════════════════
// S4 SLOT (red). Settled: the white HANSOH box (hero) with the GSK $185M coin hovering over its slot (support). The Roche
// coin has already gone in through the slot ("paid Hansoh").
// ══════════════════════════════════════════════════════════════════════════
export const SLOT = { x: 540, y: 1250, w: 700, h: 440, d: 200, coinD: 300, coinDep: 56, hoverY: 790 };
export const SLOT_CAM = { crane: { y: -70, z: 50 } };
const SLOT_TOP = SLOT.y - SLOT.h / 2;

const PayCoin: React.FC<{ name: string; fig: string; tFig: number }> = ({ name, fig, tFig }) => (
  <Puck x={SLOT.x} y={SLOT.hoverY} w={SLOT.coinD} h={SLOT.coinD} d={SLOT.coinDep} r="50%" front={G_INK} side="#151515">
    <Stack gap={2}>
      <div style={line(40, COLORS.paper)}>{name}</div>
      <WType text={fig} t={tFig} size={80} color={COLORS.paper} />
    </Stack>
  </Puck>
);

export const Slot: React.FC<Win & { into: Cued; roche: Cued; hansoh: Cued; f400: Cued; upfront: Cued; gsk: Cued; f185: Cued }> = ({
  from, to, into, roche, hansoh, f400, upfront, gsk, f185,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tI = at(into, 26180, from);
  const tR = at(roche, 27070, from, tI + 600);
  const tH = at(hansoh, 27790, from, tR + 400);
  const tF = at(f400, 28280, from, tH + 250);
  const tU = at(upfront, 29650, from, tF + 600);
  const tG = at(gsk, 32190, from, tU + 900);
  const t1 = at(f185, 32650, from, tG + 420);
  if (ms < tI - 380 || ms > to + 320) return null;
  const S = SLOT;
  const box = drop(tI - 380, 1100, 380); //                  the box LANDS on "In" and squashes
  const rIn = sp(tR, 12, 120);
  const fallP = clamp01((ms - tU) / 420);
  const rGone = ms > tU + 420;
  const rY = lerp(0, SLOT_TOP + S.coinD / 2 + 40 - S.hoverY, fallP * fallP); // drops straight through the slot
  const thump = ms >= tU + 420 ? Math.max(0, 1 - sp(tU + 420, 8, 220, 0.6)) * 12 : 0;
  const gIn = sp(tG, 12, 110);
  const gArc = Math.min(1, gIn);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the HANSOH box: its front face hides a coin once the coin is below the slot */}
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${S.x}px ${S.y + S.h / 2}px`,
        transform: `translateY(${box.dy + thump}px) scale(${box.sx}, ${box.sy})` }}>
        <Shadow x={S.x} y={S.y + S.h / 2 - 12} w={720} />
        {/* the slot: a dark opening along the top edge */}
        <Puck x={S.x} y={SLOT_TOP} w={S.coinD + 70} h={34} d={S.d - 40} r={17} front="#141414" side="#0b0b0b" />
        {/* the Roche coin, inside the box's depth (z 0) so the front face covers it as it drops in */}
        {ms >= tR && !rGone ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(lerp(-1800, 0, Math.min(1, rIn)))}translateY(${rY - box.dy - thump}px)` }}>
            <PayCoin name="ROCHE" fig="$400M" tFig={tF} />
          </div>
        ) : null}
        <Puck x={S.x} y={S.y} w={S.w} h={S.h} d={S.d} r={60} front={G_WHITE} side="#a5a5a5">
          <Print t={tH}><div style={line(110, COLORS.ink)}>HANSOH</div></Print>
        </Puck>
      </div>
      <Scatter x={S.x} y={SLOT_TOP} t={tU + 420} seed={9} n={6} color={COLORS.paper} zz={S.d / 2} />
      {/* the GSK coin: arcs in from the right and hovers over the slot (it stays) */}
      {ms >= tG ? (
        <div style={{ ...p3, position: "absolute", inset: 0,
          transform: `${z(lerp(-900, 0, gArc))}translate(${lerp(700, 0, gArc)}px, ${-Math.sin(Math.PI * gArc) * 160}px)` }}>
          <PayCoin name="GSK" fig="$185M" tFig={t1} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S5 GIANTS (paper). Settled: three ink pillars ROCHE · GSK · BAYER, an ADC vial under each (hero) — one row of names,
// one row of ADC labels. E4: "three … three" is countable on screen. No "18 months" on screen.
// ══════════════════════════════════════════════════════════════════════════
export const GIANT = { xs: [275, 540, 805], w: 220, h: 400, top: 500, d: 110, vialBase: 1390, stagger: 320 };
export const GIANT_CAM = { push: { z: 80, y: -20 } };
const NAMES = ["ROCHE", "GSK", "BAYER"];

export const Giants: React.FC<Win & { three: Cued; three2: Cued }> = ({ from, to, three, three2 }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tA = at(three, 35600, from);
  const tB = at(three2, 37510, from, tA + 3 * GIANT.stagger);
  if (ms > to + 320) return null;
  const Gi = GIANT;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {Gi.xs.map((x, i) => {
        const d = drop(tA - 380 + i * Gi.stagger, 1000, 380); // each pillar LANDS on its own beat, one after another
        if (!d.on) return null;
        return (
          <div key={i} style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${x}px ${Gi.top + Gi.h}px`,
            transform: `translateY(${d.dy}px) scale(${d.sx}, ${d.sy})` }}>
            <Shadow x={x} y={Gi.top + Gi.h - 14} w={230} o={0.8} />
            <Puck x={x} y={Gi.top + Gi.h / 2} w={Gi.w} h={Gi.h} d={Gi.d} r={40} front={G_INK} side="#151515">
              <div style={line(52, COLORS.paper)}>{NAMES[i]}</div>
            </Puck>
          </div>
        );
      })}
      {Gi.xs.map((x, i) => {
        const t = tB + i * Gi.stagger;
        if (ms < t) return null;
        const v = sp(t, 12, 130); //                            each vial springs up from below the frame
        return (
          <div key={`v${i}`} style={{ ...p3, position: "absolute", inset: 0, transform: `${z(30)}translateY(${lerp(900, 0, v)}px)` }}>
            <Shadow x={x} y={Gi.vialBase - 14} w={190} o={0.7} />
            <Vial x={x} base={Gi.vialBase} name="ADC" />
            {/* the red cap: the one emphasis — these three are the Chinese ADCs */}
            <Puck x={x} y={Gi.vialBase - 290} w={140} h={56} d={60} r={16} front={G_RED} side="#8f0e15" />
          </div>
        );
      })}
      {Gi.xs.map((x, i) => <Scatter key={`s${i}`} x={x} y={Gi.top + Gi.h} t={tA + i * Gi.stagger} seed={11 + i} n={5} color={COLORS.ink} zz={Gi.d} />)}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6 FINISH (ink, over a dark lab-automation scrim). Settled: the finished vial (red cap) on the far LEVERKUSEN plinth,
// reached by flying down into depth. The distance IS the claim: built in one place, finished in another.
// ══════════════════════════════════════════════════════════════════════════
export const FIN = { x: 540, plinthY: 1400, pw: 560, ph: 220, pd: 120, far: -2400, flyDur: 1000 };
const VIAL_BASE = FIN.plinthY - FIN.ph / 2;

const Plinth: React.FC<{ text: string; t: number }> = ({ text, t }) => (
  <Puck x={FIN.x} y={FIN.plinthY} w={FIN.pw} h={FIN.ph} d={FIN.pd} r={40} front={G_WHITE} side="#9c9c9c">
    <Print t={t}><div style={line(44, COLORS.ink)}>{text}</div></Print>
  </Puck>
);

export const Finish: React.FC<Win & { next: Cued; medicines: Cued; built: Cued; shanghai: Cued; clinical: Cued; finishing: Cued }> = ({
  from, to, next, medicines, built, shanghai, clinical, finishing,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tN = at(next, 41280, from);
  const tM = at(medicines, 42610, from, tN + 700);
  const tB = at(built, 43730, from, tM + 600);
  const tS = at(shanghai, 44220, from, tB + 300);
  const tC = at(clinical, 45860, from, tS + 800);
  const tF = at(finishing, 46330, from, tC + 300);
  if (ms > to + 320) return null;
  const nearIn = sp(tN, 12, 110);
  const vd = drop(tM - 340, 900, 340); //                     the vial lands on "medicines"
  const cap = drop(tB - 340, 700, 340); //                    the red cap slams on, on "built"
  const farIn = sp(tC, 12, 110);
  const fly = EASE_IO(clamp01((ms - tF) / FIN.flyDur)); //    the same curve the camera uses (kit/camera EASE): it flies WITH the vial
  const vz = FIN.far * fly;
  const hop = Math.sin(Math.PI * fly) * 160;
  const landT = tF + FIN.flyDur;
  const sq = ms >= landT ? 1 - sp(landT, 7, 210, 0.6) : 0;
  const nearGone = -vz > 1150; //                              the near plinth has passed below the frame
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the far LEVERKUSEN plinth, deep in z */}
      {ms >= tC ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(FIN.far)}translateY(${lerp(700, 0, farIn)}px)` }}>
          <Plinth text="LEVERKUSEN" t={tC} />
        </div>
      ) : null}
      {/* the near SHANGHAI · SUZHOU plinth */}
      {ms >= tN && !nearGone ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(900, 0, nearIn)}px)` }}>
          <Shadow x={FIN.x} y={FIN.plinthY + FIN.ph / 2 - 14} w={560} o={0.8} />
          <Plinth text="SHANGHAI · SUZHOU" t={tS} />
        </div>
      ) : null}
      {/* the vial + its red cap: one group from the cap on */}
      {vd.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${FIN.x}px ${VIAL_BASE}px`,
          transform: `${z(vz + FIN.pd / 2 + 30)}translateY(${vd.dy - hop}px) scale(${vd.sx * (1 + 0.08 * sq)}, ${vd.sy * (1 - 0.1 * sq)})` }}>
          <Vial x={FIN.x} base={VIAL_BASE} name="ADC" />
          {cap.on ? (
            <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${FIN.x}px ${VIAL_BASE - 262}px`,
              transform: `${z(4)}translateY(${cap.dy}px) scale(${cap.sx}, ${cap.sy})` }}>
              <Puck x={FIN.x} y={VIAL_BASE - 290} w={140} h={56} d={60} r={16} front={G_RED} side="#8f0e15" />
            </div>
          ) : null}
        </div>
      ) : null}
      <Scatter x={FIN.x} y={VIAL_BASE - 262} t={tB} seed={14} n={5} color={COLORS.paper} zz={FIN.pd} />
    </AbsoluteFill>
  );
};
