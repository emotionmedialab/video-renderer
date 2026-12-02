// ─────────────────────────────────────────────────────────────────────────
// KIT · shio2 — Shionogi × F2G REEL (9:16), chunk 2, 2026-12-02. House style 11-16 (MOTION-RULES §0).
//  S4 tower callback (ink) "$150 million unlocks on FDA approval. Up to $600 million rides on U.S. sales." → the S1
//                    tower returns on its seats (K2) with its white section now cut into two locked slabs ($150M, $600M);
//                    on "unlocks" the $150M padlock springs open and falls, the slab turns red; on "rides" a U.S. SALES
//                    jack rises between the slabs and lifts the still-locked $600M slab (camera cranes up with it).
//  S5 not approved (red) "It is not approved anywhere yet." → the OLOROFIM capsule returns (K1: its name is on it; K3: its
//                    red half goes ink); a white tag swings in on a string from the chrome band: NOT APPROVED / ANYWHERE YET.
//  S6 years (ink + footage) "If it is, Shionogi says it would be the first new-mechanism drug for this infection in more than
//                    20 years." → the capsule drops onto the floor (red half back: the new payoff); SHIONOGI SAYS · IF APPROVED
//                    and FIRST NEW MECHANISM land above; on "in more" a column of 20 year discs telescopes up under it and
//                    lifts it (camera cranes up); MORE THAN 20 YEARS prints under the column.
// On-screen limits (FACTS.md): $150M on the first FDA approval · UP TO $600M on U.S. net sales (derived, never "will") ·
// not approved anywhere · "first new mechanism … in more than 20 years" is SHIONOGI'S claim and conditional on approval.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, WType } from "./summit1";
import { LineDrop } from "./jnjtype";
import { Bottle, BOTTLE_TOP, Centre, Shadow, Stack, TOWER } from "./shio1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

// ══════════════════════════════════════════════════════════════════════════
// S4 TOWER CALLBACK (ink). Settled: the tower (hero): grey $800M base · red $150M slab, unlocked · the U.S. SALES jack ·
// the $600M slab on top, still locked.
// ══════════════════════════════════════════════════════════════════════════
const T = TOWER;
const Y150 = T.floor - T.base - T.h150 / 2;
const JACK = 230; //                                         how far the jack lifts the $600M slab
const Y600 = T.floor - T.base - T.h150 - T.h600 / 2;
export const MONEY_CAM = { start: { z: 0, y: 40 }, crane: { z: 0, y: 330 } };
const LOCK = { dx: T.w / 2 + 60, w: 92, h: 84 };

const Padlock: React.FC<{ x: number; y: number; open: number }> = ({ x, y, open }) => (
  <>
    <div style={{ ...abs(x - 30, y - LOCK.h / 2 - 54 - 34 * open), width: 60, height: 70, borderRadius: "30px 30px 0 0",
      border: "14px solid #d6d6d6", borderBottom: "none", boxSizing: "border-box", transformOrigin: "100% 100%", transform: `rotate(${32 * open}deg)` }} />
    <Puck x={x} y={y} w={LOCK.w} h={LOCK.h} d={40} r={20} front={G_WHITE} side="#9c9c9c">
      <svg width={18} height={30} viewBox="0 0 18 30"><circle cx={9} cy={9} r={7} fill={COLORS.ink} /><path d="M5 13 L13 13 L11 29 L7 29 Z" fill={COLORS.ink} /></svg>
    </Puck>
  </>
);

export const MoneyTower: React.FC<Win & { arriveMs: number; f150: Cued; unlocks: Cued; fda: Cued; f600: Cued; rides: Cued; us: Cued; jackMs: number }> = ({
  from, to, arriveMs, f150, unlocks, fda, f600, rides, us, jackMs,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const t150 = at(f150, 19505, from, arriveMs + 250);
  const tU = at(unlocks, 20880, from, t150 + 600);
  const tF = at(fda, 21780, from, tU + 400);
  const t600 = at(f600, 23100, from, tF + 600);
  const tR = Math.max(jackMs, at(rides, 24290, from, t600 + 500) - 100); // the jack leads "rides" (F6)
  const tS = at(us, 24810, from, tR + 300); //   the label prints once the jack is up
  if (ms < arriveMs || ms > to + 320) return null;
  const rise = sp(arriveMs, 13, 130);
  const open = sp(tU, 12, 170, 0.6);
  const fall = Math.max(0, (ms - tU - 250) / 1000);
  const red = ms >= tU + 120;
  const jack = sp(tR, 13, 110, 0.9);
  const lift = JACK * jack;
  const lockY150 = Y150, lockX = T.x + LOCK.dx;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(1200, 0, rise)}px)` }}>
        <Shadow x={T.x} y={T.floor - 16} w={700} o={0.9} />
        {/* the $800M base returns blank (its idea is done: F2) and the crane takes it out of frame */}
        {jack < 0.99 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${900 * jack}px)` }}>
            <Puck x={T.x} y={T.floor - T.base / 2} w={T.w} h={T.base} d={T.d} r={44} front={G_GREY} side="#5a5a5a" />
          </div>
        ) : null}
        {/* $150M slab: white + locked, then red + open */}
        <Puck x={T.x} y={Y150} w={T.w} h={T.h150 - 6} d={T.d} r={30} front={red ? G_RED : G_WHITE} side={red ? "#8f0e15" : "#a9a9a9"}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <WType text="$150M" t={t150} size={58} color={red ? COLORS.paper : COLORS.ink} />
            <Print t={tF}><div style={line(30, red ? COLORS.paper : COLORS.ink)}>on FDA approval</div></Print>
          </div>
        </Puck>
        {/* the U.S. SALES jack, rising out of the $150M slab's top */}
        {lift > 1 ? (() => {
          const top150 = T.floor - T.base - T.h150;
          const plate = 30, cylMax = 96;
          const cylH = Math.min(cylMax, lift - plate); //  the cylinder rises first, then the ram extends out of it
          const ramH = Math.max(0, lift - plate - cylH);
          return (
            <>
              {/* hydraulic jack: a wide cylinder on the $150M slab (U.S. SALES), a thick chrome ram, a plate as wide as the slab it lifts */}
              {ramH > 0 ? (
                <Puck x={T.x} y={top150 - cylH - ramH / 2} w={130} h={ramH + 4} d={110} r={20} front="linear-gradient(90deg, #8a8a8a, #f4f4f4 45%, #9a9a9a)" side="#6a6a6a" />
              ) : null}
              {cylH > 0 ? (
                <Puck x={T.x} y={top150 - cylH / 2} w={300} h={cylH} d={120} r={22} front={G_INK} side="#151515">
                  {cylH >= cylMax - 1 ? <div style={line(32, COLORS.paper)}>U.S. sales</div> : null}
                </Puck>
              ) : null}
              <Puck x={T.x} y={top150 - lift + plate / 2} w={T.w} h={plate} d={T.d} r={12} front={G_INK} side="#151515" />
            </>
          );
        })() : null}
        {/* $600M slab: rides the jack, stays locked */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${-lift}px)` }}>
          <Puck x={T.x} y={Y600 - 3} w={T.w} h={T.h600 - 6} d={T.d} r={40} front={G_WHITE} side="#a9a9a9">
            <Stack gap={0}>
              <LineDrop text="up to" t={t600} size={48} color={COLORS.ink} />
              <WType text="$600M" t={t600} size={130} color={COLORS.ink} />
            </Stack>
          </Puck>
          <div style={{ ...p3, position: "absolute", inset: 0, transform: z(T.d / 2 + 10) || undefined }}>
            <Padlock x={lockX} y={Y600} open={0} />
          </div>
        </div>
        {/* the $150M padlock: springs open on "unlocks", then drops out of frame */}
        {fall < 1.4 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(T.d / 2 + 10)}translateY(${fall * fall * 1800}px) rotate(${fall * 40}deg)`, transformOrigin: `${lockX}px ${lockY150}px` }}>
            <Padlock x={lockX} y={lockY150} open={Math.min(1, open)} />
          </div>
        ) : null}
      </div>
      <Scatter x={lockX} y={lockY150} t={tU} seed={9} n={5} color={COLORS.paper} zz={T.d} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S5 NOT APPROVED (red). Settled: the OLOROFIM capsule (hero, red half now ink: K3) · the NOT APPROVED tag on its string.
// ══════════════════════════════════════════════════════════════════════════
export const TAG = { x: 540, hinge: 112, len: 760, w: 560, h: 220, base: 1500 };
export const TAG_CAM = { push: { z: 120, y: 40 } };

export const NotApproved: React.FC<Win & { arriveMs: number; not: Cued; anyMs: number }> = ({ from, to, arriveMs, not, anyMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tN = at(not, 26280, from, arriveMs + 200) - 250; //  the swing leads "not" so the tag hangs still as "approved" is said
  const tA = Math.max(anyMs, tN + 450);
  if (ms < arriveMs || ms > to + 320) return null;
  const a = sp(arriveMs, 12, 140);
  const swing = sp(tN, 9, 120, 0.8); //                       one swing down past rest, back once, still (M2b)
  const rz = lerp(-95, 0, swing);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(lerp(-1600, 0, Math.min(1, a)))}` }}>
        <Shadow x={TAG.x} y={TAG.base - 16} w={420} o={0.8} />
        <Bottle x={TAG.x} base={TAG.base} cap={G_INK} capSide="#151515" name="olorofim" tName={-1} />
      </div>
      {ms >= tN ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${TAG.x}px ${TAG.hinge}px`, transform: `${z(60)}rotate(${rz}deg)` }}>
          <div style={{ ...abs(TAG.x - 4, TAG.hinge), width: 8, height: TAG.len - TAG.h / 2 - 20, background: "#f2f2f2", borderRadius: 4 }} />
          <Puck x={TAG.x} y={TAG.hinge + TAG.len - 40} w={TAG.w} h={TAG.h} d={50} r={34} front={G_WHITE} side="#9c9c9c">
            <Stack gap={6}>
              <div style={line(70, COLORS.ink)}>not approved</div>
              <Print t={tA}><div style={line(40, "#555")}>anywhere yet</div></Print>
            </Stack>
          </Puck>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6 YEARS (ink, footage scrim behind). Settled: the capsule on top of a column of 20 year discs (hero) ·
// SHIONOGI SAYS · IF APPROVED / FIRST NEW MECHANISM · MORE THAN 20 YEARS.
// ══════════════════════════════════════════════════════════════════════════
export const YRS = { x: 540, floor: 1560, n: 20, dh: 24, gap: 12, dw: 360, s: 0.62, attY: 150 };
const COL_H = YRS.n * (YRS.dh + YRS.gap); //                  560px
export const YRS_CAM = { start: { z: 0, y: 0 }, crane: { z: 0, y: 60 } };

export const Years: React.FC<Win & { arriveMs: number; says: Cued; first: Cued; stackMs: number }> = ({ from, to, arriveMs, says, first, stackMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const tS = at(says, 29330, from, arriveMs + 500);
  const tF = at(first, 30420, from, tS + 600);
  const tY = Math.max(stackMs, tF + 800);
  if (ms < arriveMs || ms > to + 320) return null;
  const cd = drop(arriveMs, 1100, 380);
  const grow = sp(tY, 13, 100, 0.9);
  const colTop = YRS.floor - COL_H * grow;
  const lift = COL_H * grow;
  const red = ms >= tF;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Centre y={YRS.attY} z={z(30)}>
        <Stack gap={4}>
          <LineDrop text="shionogi says · if approved" t={tS} size={44} color="#cfcfcf" />
          <LineDrop text="first new mechanism" t={tF} size={70} color={COLORS.paper} />
          <Print t={tY + 500}><div style={line(38, "#cfcfcf")}>for invasive aspergillosis in 20+ years</div></Print>
        </Stack>
      </Centre>
      <Shadow x={YRS.x} y={YRS.floor - 16} w={460} o={0.9} />
      {/* the 20 year discs telescope up from the floor (one move, no spin) */}
      {grow > 0.002 ? Array.from({ length: YRS.n }, (_, i) => {
        const y = lerp(YRS.floor - YRS.dh / 2, YRS.floor - (i + 0.5) * (YRS.dh + YRS.gap), grow);
        return <Puck key={i} x={YRS.x} y={y} w={YRS.dw} h={YRS.dh} d={80} r={12} front={i % 5 === 4 ? G_WHITE : G_GREY} side="#5a5a5a" />;
      }) : null}
      {cd.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${YRS.x}px ${YRS.floor - lift}px`,
          transform: `${z(20)}translateY(${cd.dy - lift}px) scale(${cd.sx}, ${cd.sy})` }}>
          <Bottle x={YRS.x} base={YRS.floor} s={YRS.s} cap={red ? G_RED : G_INK} capSide={red ? "#8f0e15" : "#151515"} name="olorofim" tName={-1} />
        </div>
      ) : null}
      <Scatter x={YRS.x} y={colTop} t={tY + 380} seed={12} n={5} color={COLORS.paper} zz={60} />
    </AbsoluteFill>
  );
};
