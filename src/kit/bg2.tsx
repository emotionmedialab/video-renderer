// ─────────────────────────────────────────────────────────────────────────
// KIT · bg2 — Biogen litifilimab REEL (9:16), chunk 2, 2026-12-05. House style 11-16 (MOTION-RULES §0).
//  S5 win (paper)   "AMETHYST, the cutaneous lupus trial, hit its week 24 primary endpoint with high statistical
//                    significance. Secondaries met." → the S2 cards are back on their seats (K2); the third card flips
//                    to AMETHYST / Cutaneous lupus; the TOPAZ cards fall away; the S3 bar rig rises from depth above the
//                    card; on "hit" the AMETHYST ball arcs up in front and lands ON the bar (the TOPAZ balls fell short:
//                    K2 completes the S3 move); "p = 0.0001" prints on its face; two small balls hop up beside it
//                    (secondaries), leading "Secondaries" (F6).
//  S6 safety (ink)  "Safety favored the drug." → the litifilimab vial stands; a shield hinges up from flat below it:
//                    "Fewer adverse events than placebo".
//  S7 gravity (red) "Biogen's Breakthrough Therapy designation in cutaneous lupus is now the center of gravity. The
//                    bigger systemic prize slipped out of view." → a big Systemic lupus block above a smaller Cutaneous
//                    lupus block; a Breakthrough Therapy medallion drops onto the cutaneous block; the camera pushes in
//                    on it on "center"; leading "slipped" the systemic block slides back into depth and leaves.
//  S8 shrink (ink)  "The commercial case shrank overnight." → a big coin on a plinth labelled "Commercial case" shrinks
//                    to under half its size, leading "shrank". No figure: FACTS #9 is a read.
// On-screen limits (FACTS.md): AMETHYST = CLE, CLASI-70 at week 24, p=0.0001 · lower rate of AEs vs placebo · BTD in CLE.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, clamp01, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { Vial } from "./summit1";
import { PathSolid } from "./pfb1v2";
import { arcY, BAR, CARDS, Centre, Shadow } from "./bg1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const GREY_TXT = "#5c5c5c";
const G_RED = "linear-gradient(155deg, #ff6a71 0%, #F4212D 55%, #b5121b 100%)";

// ══════════════════════════════════════════════════════════════════════════
// S5 WIN (paper). Settled: the bar rig with AMETHYST on top and two small balls beside it (hero) · the AMETHYST card
// (its seat from S2) · "Week 24 primary endpoint" on the floor slab. "p = 0.0001" prints on the ball (on the hero).
// The rig sits ABOVE card 3's seat (y 1260, top 1140): bar y 360, floor 980, slab bottom 1064.
// ══════════════════════════════════════════════════════════════════════════
export const WIN = { barY: 640, barH: 76, floor: 1240, slabH: 90, w: 760, postW: 40, ballD: 240, peakY: 200 };
export const WIN_CAM = { push: { z: 120, y: 120 } };
const ballRest = WIN.barY - WIN.barH / 2 - WIN.ballD / 2;

const Card: React.FC<{ y: number; face?: { name: string; sub?: React.ReactNode; dim?: boolean } }> = ({ y, face }) => (
  <Puck x={CARDS.x} y={y} w={CARDS.w} h={CARDS.h} d={CARDS.d} r={34} front={face ? G_WHITE : G_GREY} side="#9a9a9a">
    {face ? (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={line(88, face.dim ? "#9a9a9a" : COLORS.ink)}>{face.name}</div>
        {face.sub}
      </div>
    ) : (
      <div style={{ width: CARDS.w - 64, height: CARDS.h - 64, borderRadius: 22, border: "5px solid rgba(255,255,255,0.35)", backgroundImage: "radial-gradient(rgba(255,255,255,0.32) 22%, transparent 24%)", backgroundSize: "34px 34px", backgroundPosition: "center" }} />
    )}
  </Puck>
);

export const Amethyst: React.FC<Win & { amethyst: Cued; cutaneous: Cued; outMs: number; rigMs: number; hit: Cued; primary: Cued; high: Cued; hopMs: number }> = ({
  from, to, amethyst, cutaneous, outMs, rigMs, hit, primary, high, hopMs,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tA = at(amethyst, 22981, from); //                   card 3 flips on "AMETHYST"
  const tCut = at(cutaneous, 23810, from); //                "Cutaneous lupus" prints on its face
  const tHit = at(hit, 25440, from, rigMs + 400); //          the ball launches on "hit"
  const tPrim = at(primary, 26390, from); //                 the bar's face prints on "primary"
  const tHigh = at(high, 27660, from); //                    "p = 0.0001" prints on the ball on "high statistical"
  if (ms > to + 320) return null;
  // card 3 flip
  const f = ms < tA ? 0 : Math.min(1, sp(tA, 12, 150));
  const showFace = f >= 0.5;
  // TOPAZ cards fall away (down, out of frame) on outMs
  const out = ms < outMs ? 0 : clamp01((ms - outMs) / 460);
  const outDy = 1500 * out * out;
  // the rig rises from depth on rigMs
  const rise = sp(rigMs, 12, 120);
  // the AMETHYST ball comes in from above-left in front of the rig and drops ONTO the bar (never up through the frame):
  // it lands ON "hit" (settled by the word, M5)
  const fly = 520;
  const t0 = tHit - fly;
  let bx = 540, by = ballRest, bz = 0;
  if (ms < t0) { by = -400; }
  else if (ms < tHit) { const p = (ms - t0) / fly; bx = lerp(-160, 540, EASE(p)); by = lerp(ballRest - 520, ballRest, p * p); bz = lerp(220, 0, p); }
  const landT = tHit;
  const squash = ms >= landT ? 1 - sp(landT, 7, 220, 0.6) : 0;
  // card 3 retires as the rig rises (the ball carries the name from here): it falls away like the TOPAZ cards
  const cardOut = ms < rigMs - 150 ? 0 : clamp01((ms - rigMs + 150) / 460);
  // "Secondaries met": the floor slab flips over to its printed back, leading "Secondaries" (F6)
  const flip = ms < hopMs ? 0 : Math.min(1, sp(hopMs, 12, 150));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the TOPAZ cards (dimmed type: their story is told) */}
      {out < 1 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${outDy}px)` }}>
          <Card y={CARDS.ys[0]} face={{ name: "TOPAZ-1", dim: true }} />
          <Card y={CARDS.ys[1]} face={{ name: "TOPAZ-2", dim: true }} />
        </div>
      ) : null}
      {/* the rig rises above card 3 */}
      {ms >= rigMs ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-900, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${WIN.floor + WIN.slabH / 2}px`, transform: `rotateX(${flip >= 0.5 ? 180 * flip - 180 : 180 * flip}deg)` }}>
            <Puck x={540} y={WIN.floor + WIN.slabH / 2} w={WIN.w + 80} h={WIN.slabH} d={40} r={26} front={G_INK} side="#1a1a1a">
              {flip >= 0.5 ? <div style={line(48, COLORS.paper)}>Secondaries met</div> : null}
            </Puck>
          </div>
          {[540 - WIN.w / 2 + WIN.postW / 2, 540 + WIN.w / 2 - WIN.postW / 2].map((x, i) => (
            <Puck key={i} x={x} y={(WIN.barY + WIN.floor) / 2} w={WIN.postW} h={WIN.floor - WIN.barY} d={40} r={16} front={G_GREY} side="#9a9a9a" />
          ))}
          <Puck x={540} y={WIN.barY} w={WIN.w + 40} h={WIN.barH} d={60} r={30} front={G_INK} side="#1a1a1a">
            <Print t={tPrim}><div style={line(38, COLORS.paper)}>Week 24 primary endpoint</div></Print>
          </Puck>
          
          <div style={{ ...p3, position: "absolute", inset: 0, transform: z(bz + 30) || undefined }}>
            <Puck x={bx} y={by + (WIN.ballD / 2) * 0.12 * squash} w={WIN.ballD * (1 + 0.1 * squash)} h={WIN.ballD * (1 - 0.12 * squash)} d={80} r="50%" front={G_RED} side="#8e0f17">
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ ...line(36, COLORS.paper), letterSpacing: 0 }}>AMETHYST</div>
                <Print t={tHigh}><div style={{ ...line(32, COLORS.paper), letterSpacing: 0 }}>p = 0.0001</div></Print>
              </div>
            </Puck>
          </div>
          <Scatter x={540} y={WIN.barY - WIN.barH / 2} t={landT} seed={9} n={6} color={GREY_TXT} zz={80} />
        </div>
      ) : null}
      {/* card 3: back on its S2 seat, flips to AMETHYST */}
      {cardOut < 1 ? <div style={{ ...p3, ...abs(CARDS.x - CARDS.w / 2, CARDS.ys[2] - CARDS.h / 2 + 1500 * cardOut * cardOut), width: CARDS.w, height: CARDS.h }}>
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(120 * Math.sin(Math.PI * f))}rotateX(${showFace ? 180 * f - 180 : 180 * f}deg)` }}>
          <div style={{ ...p3, position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${CARDS.w / 2 - CARDS.x}px, ${CARDS.h / 2 - CARDS.ys[2]}px)` }}>
            <Card y={CARDS.ys[2]} face={showFace ? { name: "AMETHYST", sub: <Print t={tCut}><div style={line(40, GREY_TXT)}>Cutaneous lupus</div></Print> } : undefined} />
          </div>
        </div>
      </div> : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S6 SAFETY (ink). Settled: the vial with the shield standing in front of its base (hero) · the shield's line.
// ══════════════════════════════════════════════════════════════════════════
export const SAFE = { vialBase: 760, vialS: 1.35, shieldY: 1130, shieldW: 560, shieldH: 600 };
export const SAFE_CAM = { crane: { y: 60 } };
const SHIELD = "M280 0 C380 40 470 60 560 60 V280 C560 440 440 540 280 600 C120 540 0 440 0 280 V60 C90 60 180 40 280 0 Z";

export const Safety: React.FC<Win & { safety: Cued }> = ({ from, to, safety }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tS = at(safety, 31093, from); //                     the shield hinges up on "Safety"
  if (ms > to + 320) return null;
  const rise = sp(from, 12, 130);
  const hinge = ms < tS ? 0 : Math.min(1.04, sp(tS, 9, 170));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-900, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <Shadow x={540} y={SAFE.vialBase + 4} w={300} />
        <Vial x={540} base={SAFE.vialBase} name="litifilimab" s={SAFE.vialS} />
      </div>
      {ms >= tS ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(120) || undefined }}>
          <div style={{ ...p3, ...abs(540 - SAFE.shieldW / 2, SAFE.shieldY - SAFE.shieldH / 2), width: SAFE.shieldW, height: SAFE.shieldH,
            transformOrigin: "50% 100%", transform: `rotateX(${lerp(88, 0, hinge)}deg)` }}>
            <PathSolid id="bg2-shield" x={SAFE.shieldW / 2} y={SAFE.shieldH / 2} w={SAFE.shieldW} h={SAFE.shieldH} d={60} path={SHIELD}
              front={["#ffffff", "#f0f0f0", "#cfcfcf"]} side="#8f8f8f">
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, paddingBottom: 70 }}>
                <div style={line(54, COLORS.ink)}>Fewer adverse</div>
                <div style={line(54, COLORS.ink)}>events</div>
                <div style={line(46, COLORS.accent)}>than placebo</div>
              </div>
            </PathSolid>
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S7 GRAVITY (red). Settled (before "slipped"): Systemic lupus block (support) · Cutaneous lupus block with the
// Breakthrough Therapy medallion standing on it (hero). After: the hero alone, pushed in.
// ══════════════════════════════════════════════════════════════════════════
export const GRAV = { sleY: 580, sleW: 820, sleH: 300, cleY: 1240, cleW: 600, cleH: 230, medD: 300, fall: 600 };
export const GRAV_CAM = { push: { z: 200, y: -40 } };
const MED_Y = GRAV.cleY - GRAV.cleH / 2 - GRAV.medD / 2;

export const Gravity: React.FC<Win & { medMs: number; prizeMs: number }> = ({ from, to, medMs, prizeMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  if (ms > to + 320) return null;
  const rise = sp(from + 40, 12, 130);
  const slideIn = clamp01((ms - medMs) / 340); //               in from the right through the gap between the blocks (never across one)
  const mx = lerp(1500, 540, EASE(slideIn)), hop = -90 * Math.sin(Math.PI * slideIn);
  const landed = ms >= medMs + 340;
  const sq = landed ? 1 - sp(medMs + 340, 7, 220, 0.6) : 0;
  const m = { on: ms >= medMs, dy: hop, sx: 1 + 0.12 * sq, sy: 1 - 0.14 * sq };
  const slide = ms < prizeMs ? 0 : EASE(clamp01((ms - prizeMs) / 900));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-900, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        {slide < 1 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(-2600 * slide)}translateY(${-1150 * slide}px)` }}>
            <Shadow x={540} y={GRAV.sleY + GRAV.sleH / 2 + 10} w={GRAV.sleW * 0.85} o={1 - slide} />
            <Puck x={540} y={GRAV.sleY} w={GRAV.sleW} h={GRAV.sleH} d={110} r={48} front={G_WHITE} side="#9a9a9a">
              <div style={line(80, COLORS.ink)}>Systemic lupus</div>
            </Puck>
          </div>
        ) : null}
        <Shadow x={540} y={GRAV.cleY + GRAV.cleH / 2 + 10} w={GRAV.cleW * 0.85} />
        <Puck x={540} y={GRAV.cleY} w={GRAV.cleW} h={GRAV.cleH} d={110} r={44} front={G_WHITE} side="#9a9a9a">
          <div style={line(70, COLORS.ink)}>Cutaneous lupus</div>
        </Puck>
      </div>
      {m.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(40)}translate(${mx - 540}px, ${m.dy}px)` }}>
          <div style={{ ...p3, ...abs(540 - GRAV.medD / 2, MED_Y - GRAV.medD / 2), width: GRAV.medD, height: GRAV.medD, transformOrigin: "50% 100%", transform: `scale(${m.sx}, ${m.sy})` }}>
            <Puck x={GRAV.medD / 2} y={GRAV.medD / 2} w={GRAV.medD} h={GRAV.medD} d={60} r="50%" front={G_INK} side="#1a1a1a">
              <div style={{ position: "absolute", inset: 18, borderRadius: "50%", border: "6px solid rgba(255,255,255,0.85)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2 }}>
                <div style={{ ...line(26, "#c9c9c9"), letterSpacing: 2 }}>FDA</div>
                <div style={line(36, COLORS.paper)}>Breakthrough</div>
                <div style={line(36, COLORS.paper)}>Therapy</div>
              </div>
            </Puck>
          </div>
        </div>
      ) : null}
      <Scatter x={540} y={GRAV.cleY - GRAV.cleH / 2} t={medMs + 340} seed={4} n={6} color={COLORS.paper} zz={80} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S8 SHRINK (ink). Settled: a clear coin tube sized for nine with three brass coins left in it (hero) · "Commercial
// case" on the plate the tube stands on. On "case" the top six slide off as ONE block and drop out of frame (one mover).
// The tube's empty two-thirds carries "shrank" on the end frame (F9). No "$" or figure: FACTS #9 is a read.
// ══════════════════════════════════════════════════════════════════════════
export const COIN = { n: 9, keep: 3, w: 440, h: 72, gap: 4, base: 1280, fall: 820 };
export const COIN_CAM = { crane: { y: 50 } };
const BRASS = "linear-gradient(180deg, #f3d98b 0%, #c9a24a 50%, #8a6a22 100%)";

export const Shrink: React.FC<Win & { commercial: Cued; shrinkMs: number }> = ({ from, to, commercial, shrinkMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const sp = useSpringX();
  const tCom = at(commercial, 41640, from);
  if (ms > to + 320) return null;
  const rise = sp(from + 50, 12, 130);
  const pitch = COIN.h + COIN.gap;
  const top = COIN.base - COIN.n * pitch - 16; //               tube top: room for nine
  const tubeW = COIN.w + 44;
  const p = clamp01((ms - shrinkMs) / COIN.fall); //           the top six leave together: up over the rim, then right and down
  // lift straight up until the block clears the rim (never through the glass), then out to the right and down
  const lift = 480, q = clamp01((p - 0.35) / 0.65);
  const blockX = p < 0.35 ? 0 : 900 * EASE(q), blockY = p < 0.35 ? -lift * EASE(p / 0.35) : -lift + 1700 * q * q;
  const coin = (i: number, dx = 0, dy = 0) => (
    <Puck key={i} x={540 + dx} y={COIN.base - COIN.h / 2 - i * pitch + dy} w={COIN.w} h={COIN.h} d={70} r={COIN.h / 2} front={BRASS} side="#6e5418">
      <div style={{ width: COIN.w - 40, height: COIN.h - 22, borderRadius: 12, backgroundImage: "repeating-linear-gradient(90deg, rgba(70,48,8,0.45) 0 4px, transparent 4px 13px)" }} />
    </Puck>
  );
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(1000, 0, Math.min(1, rise))}px)` }}>
        <Shadow x={540} y={COIN.base + 106} w={(tubeW + 120) * 0.9} />
        {Array.from({ length: COIN.keep }, (_, i) => coin(i))}
        {p < 1 ? <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${COIN.base - COIN.keep * pitch}px`, transform: `translate(${blockX}px, ${blockY}px) rotate(${18 * q}deg)` }}>
          {Array.from({ length: COIN.n - COIN.keep }, (_, j) => coin(COIN.keep + j))}
        </div> : null}
        {/* the clear tube, in front of the coins; open at the top */}
        <div style={{ position: "absolute", left: 540 - tubeW / 2, top, width: tubeW, height: COIN.base - top + 6, borderRadius: "0 0 28px 28px",
          border: "5px solid rgba(255,255,255,0.55)", borderTop: "none", background: "linear-gradient(90deg, rgba(255,255,255,0.10), rgba(255,255,255,0.02) 40%, rgba(255,255,255,0.12))" }} />
        {/* the label plate the tube stands on (clear of the block's path over the rim) */}
        <Puck x={540} y={COIN.base + 56} w={tubeW + 120} h={92} d={50} r={24} front={G_WHITE} side="#8f8f8f">
          <Print t={tCom}><div style={line(52, COLORS.ink)}>Commercial case</div></Print>
        </Puck>
      </div>
    </AbsoluteFill>
  );
};
