// ─────────────────────────────────────────────────────────────────────────
// KIT · spr1 — Sanofi pipeline reset REEL (9:16), chunk 1, 2026-12-15. House style 11-16 (MOTION-RULES §0).
//  S1 hook (red)     "6 out of 12 … have not met expectations … from Sanofi itself" → a two-shelf rack of 12 flagship
//                     capsules drops in; on "have not met" six of them sink behind the shelf and their lamps go dark;
//                     on "Sanofi" a plate hinges down: "Sanofi's own count".
//  S2 slide (paper)  "It sits on a slide … strategy update. So what does a drugmaker this size do …?" → a projector
//                     roller drops; on "slide" the screen unrolls with the 6-of-12 row on it; on "out loud" a red ? lands.
//  S4 vise (ink)     "On December 9th, it narrowed. … eight core areas. Now it names three: …" → grey jaws close in on a
//                     platform; eight pucks drop; on "Now" the jaws squeeze, five drop through, three slide together and
//                     their names print on their faces.
//  S5a coins (red)   "Its target is … around 80% of pipeline investment into those three." → a 10-coin stack drops; on
//                     "80%" eight coins arc over and HOVER above the three pucks (a target: never landed); two stay.
//  S5b pipe (paper)  "the clinical pipeline has already shrunk … from 77 projects to 61." → a glass pipe of 77 beads
//                     shrinks; 16 beads spill out of its end; 77 → 61.
// HORIZONTAL (-h, 2026-12-16): drawn in portrait coordinates, each group re-seated on 1920×1080 by <Reg>.
// On-screen limits (FACTS.md): 6 of 12 = Sanofi's own count · ~80% = TARGET · 77 → 61 = clinical projects, 2026.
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
import { Centre, Shadow, Stack } from "./ab1";
import { Reg } from "./reg";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
const GREY_TXT = "#5c5c5c";
const WHITE_SOFT = "rgba(255,255,255,0.86)";

/** a capsule standing upright, bottom at `base` */
export const Capsule: React.FC<{ x: number; base: number; s?: number; grey?: boolean }> = ({ x, base, s = 1, grey }) => (
  <Puck x={x} y={base - 75 * s} w={74 * s} h={150 * s} d={56 * s} r={37 * s} front={grey ? G_GREY : G_WHITE} side={grey ? "#5f5f5f" : "#8f8f8f"}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: "50%", borderRadius: `${37 * s}px ${37 * s}px 0 0`,
      background: grey ? "#8a8a8a" : "linear-gradient(155deg, #4a4a4a 0%, #2a2a2a 100%)" }} />
  </Puck>
);
/** the six flagship programs Sanofi says have not met expectations (which six is not public: the pattern is ours) */
export const MISSED = [1, 4, 5, 6, 8, 11];

// ══════════════════════════════════════════════════════════════════════════
// S1 HOOK (red). Settled: the rack (hero: 6 capsules standing, 6 lamps dark) · "6 of 12" · "Sanofi's own count".
// ══════════════════════════════════════════════════════════════════════════
export const RACK = { x: 540, shelves: [1090, 1460], w: 840, plateH: 160, dx: 124 };
export const RACK_CAM = { open: { z: -260 }, push: { z: 90, y: -40 } };
export const Hook: React.FC<Win & { six: Cued; twelve: Cued; have: Cued; expect: Cued; count: Cued; sanofi: Cued }> = ({
  from, to, six, twelve, have, expect, count, sanofi,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const tSix = at(six, 100, from);
  const tTw = at(twelve, 900, from, tSix + 300);
  const tHave = at(have, 5450, from);
  void expect; //                                           "expectations" is the sink in progress
  const tCount = at(count, 7380, from, tHave + 900);
  const tSan = at(sanofi, 8600, from, tCount + 300);
  if (ms > to + 320) return null;
  const d = drop(from, 1100, 420); //                       the rack falls in on frame 0 and squashes on the shelf line
  const sink = EASE_IO(k(tHave, 650)); //                   six capsules sink behind the shelf plate together (one move)
  void tSan; //                                             "Sanofi itself" is said over the settled plate
  const hinge = sp(tCount, 12, 150); //                      the plate hinges down on "count" (F6: ≥1s settled before the wipe)
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={440} tx={520} ty={560}>
      <Centre y={250} z={z(40)}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30 }}>
          <WType text="6" t={tSix} size={190} color={COLORS.paper} />
          <WType text="of 12" t={tTw} size={150} color={COLORS.paper} />
        </div>
      </Centre>
      <Centre y={455} z={z(30)}>
        <Print t={tTw + 250}><div style={line(56, WHITE_SOFT)}>flagship programs</div></Print>
      </Centre>
      {ms >= tCount ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(60) || undefined }}>
          <div style={{ ...abs(540 - 330, 590), width: 660, height: 120, transformOrigin: "50% 0%", transform: `perspective(1400px) rotateX(${lerp(-92, 0, hinge)}deg)` }}>
            <Puck x={330} y={60} w={660} h={120} d={30} r={26} front={G_WHITE} side="#9a9a9a">
              <div style={line(56, COLORS.ink)}>Sanofi's own count</div>
            </Puck>
          </div>
        </div>
      ) : null}
      </Reg>
      <Reg cx={540} cy={1260} tx={1330} ty={590} s={0.92}>
      {/* the rack: two shelves of six */}
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${d.dy}px)` }}>
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `540px ${RACK.shelves[1] + RACK.plateH}px`, transform: `scale(${d.sx}, ${d.sy})` }}>
          <Shadow x={RACK.x} y={RACK.shelves[1] + RACK.plateH - 14} w={800} o={0.5} />
          {RACK.shelves.map((top, row) => (
            <React.Fragment key={row}>
              {Array.from({ length: 6 }, (_, c) => {
                const i = row * 6 + c;
                const x = RACK.x + (c - 2.5) * RACK.dx;
                const down = MISSED.includes(i) ? sink * 152 : 0;
                return (
                  <div key={i} style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${down}px)` }}>
                    <Capsule x={x} base={top + 6} />
                  </div>
                );
              })}
              {/* the shelf plate sits in front: a sinking capsule goes behind it */}
              <div style={{ ...p3, position: "absolute", inset: 0, transform: z(70) || undefined }}>
                <Puck x={RACK.x} y={top + RACK.plateH / 2} w={RACK.w} h={RACK.plateH} d={60} r={30} front={G_WHITE} side="#8f8f8f">
                  {Array.from({ length: 6 }, (_, c) => {
                    const i = row * 6 + c;
                    const off = MISSED.includes(i) && sink > 0.6;
                    return <div key={c} style={{ ...abs(RACK.w / 2 + (c - 2.5) * RACK.dx - 17, 98), width: 34, height: 34, borderRadius: "50%",
                      background: off ? "#3a3a3a" : "radial-gradient(circle at 35% 35%, #ffffff 0%, #d9d9d9 70%)", boxShadow: off ? "none" : "0 0 0 4px #e3e3e3" }} />;
                  })}
                </Puck>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
      </Reg>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2 SLIDE (paper). Settled: the screen with the 6-of-12 row (hero) · "Sanofi strategy update" · the red ?.
// ══════════════════════════════════════════════════════════════════════════
export const SCREEN = { x: 540, rollY: 360, w: 820, h: 600, captionY: 820, qY: 1300 };
export const SCREEN_CAM = { open: { y: 90, z: -140 }, crane: { y: 0, z: -60 }, push: { z: 70, y: -40 } };
export const Slide: React.FC<Win & { slide: Cued; strategy: Cued; what: Cued }> = ({ from, to, slide, strategy, what }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const S = SCREEN;
  const tSl = at(slide, 10480, from);
  const tSt = at(strategy, 12070, from, tSl + 500);
  const tQ = at(what, 13520, from, tSt + 600) - 380; //       the ? lands ON "what" (the question opens), so it falls 380ms before
  if (ms < from - 100 || ms > to + 320) return null;
  const roll = drop(from, 700, 380);
  const un = Math.max(0, sp(tSl, 13, 110));
  const h = S.h * Math.min(1.04, un);
  const q = drop(tQ, 900, 380);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={660} tx={740} ty={540}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${roll.dy}px)` }}>
        {/* the screen face hangs from the roller and unrolls down */}
        {h > 2 ? (
          <Puck x={S.x} y={S.rollY + 20 + h / 2} w={S.w - 50} h={h} d={10} r={8} front="linear-gradient(180deg, #fbfbfb 0%, #ededed 100%)" side="#bdbdbd" clip
            style={{ boxShadow: "0 0 0 3px #d4d4d4" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: S.h, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 70, gap: 40 }}>
              <div style={{ display: "flex", gap: 18 }}>
                {Array.from({ length: 12 }, (_, i) => (
                  <div key={i} style={{ width: 38, height: 80, borderRadius: 19, background: MISSED.includes(i) ? "#c9c9c9" : "linear-gradient(180deg, #3a3a3a 50%, #e9e9e9 50%)",
                    boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.12)" }} />
                ))}
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={line(50, COLORS.ink)}>Flagship programs:</div>
                <div style={{ ...line(50, COLORS.accent), marginTop: 10 }}>have not met expectations</div>
              </div>
            </div>
            {/* the weighted bottom bar rides the unrolling edge */}
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 24, background: "linear-gradient(180deg, #4a4a4a, #222)" }} />
          </Puck>
        ) : null}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(30) || undefined }}>
          <Puck x={S.x} y={S.rollY} w={S.w} h={56} d={56} r={28} front={G_INK} side="#1c1c1c" />
        </div>
      </div>
      <Centre y={S.captionY} z={z(20)}>
        <Print t={tSt}><div style={line(46, GREY_TXT)}>Sanofi's own strategy update</div></Print>
      </Centre>
      </Reg>
      <Reg cx={540} cy={1320} tx={1440} ty={560}>
      {ms >= tQ ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(80)}translateY(${q.dy}px)` }}>
          <Shadow x={S.x} y={S.qY + 120} w={220} />
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${S.x}px ${S.qY + 120}px`, transform: `scale(${q.sx}, ${q.sy})` }}>
            <Puck x={S.x} y={S.qY} w={230} h={230} d={70} r={48} front={G_RED} side="#8e0f17">
              <div style={line(180, COLORS.paper)}>?</div>
            </Puck>
          </div>
        </div>
      ) : null}
      <Scatter x={S.x} y={S.qY + 110} t={tQ + 380} seed={3} n={6} color="#9a9a9a" zz={120} />
      </Reg>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S4 VISE (ink, section 2). Settled: the three pucks with their names (hero) · "3 core areas" · the jaws (part of hero).
// ══════════════════════════════════════════════════════════════════════════
export const VISE = { x: 540, top: 1280, w: 860, jawOut: 1100, jawIn: 418, jawSqueeze: 388, dx: 94, keep: [1, 4, 6] };
/** the three core-area pucks' settled seats (S4 → S5a callback, K2) */
export const CORE = { xs: [540 - 232, 540, 540 + 232], w: 212, h: 250, base: 1280 };
export const CORE_NAMES: [string, string?][] = [["Immunology"], ["Rare", "diseases"], ["Vaccines"]];
export const VISE_CAM = { wide: { z: -130, y: 0 }, push: { z: 55, y: 30 } };
export const CoreName: React.FC<{ lines: [string, string?]; t: number; size?: number }> = ({ lines, t, size = 28 }) => {
  const k = useK();
  const p = EASE(k(t, 380));
  return (
    <div style={{ clipPath: `inset(0 ${100 - 100 * p}% 0 0)`, textAlign: "center" }}>
      {lines.filter(Boolean).map((l) => <div key={l} style={line(size, COLORS.ink)}>{l}</div>)}
    </div>
  );
};
export const Vise: React.FC<Win & { december: Cued; narrowed: Cued; eight: Cued; now: Cued; immunology: Cued; rare: Cued; vaccines: Cued }> = ({
  from, to, december, narrowed, eight, now, immunology, rare, vaccines,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const k = useK();
  const V = VISE;
  const tDec = at(december, 17610, from);
  const tNar = at(narrowed, 19050, from, tDec + 400);
  const t8 = at(eight, 22190, from, tNar + 600);
  const tNow = at(now, 23350, from, t8 + 700);
  const tNames = [at(immunology, 25136, from, tNow + 900), at(rare, 26130, from, tNow + 1300), Math.min(at(vaccines, 27420, from, tNow + 1700), 26500)]; // pin: leads "vaccines" 0.9s (M4)
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const jawIn = sp(tNar, 11, 160); //                       the jaws slide in from off-frame on "narrowed"
  const squeeze = sp(tNow, 9, 200); //                      and squeeze on "Now"
  const jawX = lerp(V.jawOut, V.jawIn, Math.min(1, jawIn)) + (ms >= tNow ? (V.jawSqueeze - V.jawIn) * squeeze : 0);
  const slide = EASE_IO(k(tNow + 220, 620)); //             the kept three slide together (riding the squeeze, M3)
  const decOut = clamp01(1 - (ms - (t8 - 300)) / 250);
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={460} tx={960} ty={185}>
      <Centre y={400} z={z(30)}>
        <div style={{ opacity: ms < t8 - 300 ? 1 : decOut }}>
          <WType text="December 9" t={tDec} size={120} color={COLORS.paper} />
        </div>
      </Centre>
      <Centre y={400} z={z(30)}>
        {ms >= t8 && ms < tNow ? <div style={{ display: "flex", gap: 26, alignItems: "baseline" }}>
          <WType text="8" t={t8} size={130} color={COLORS.paper} /><WType text="core areas" t={t8 + 120} size={90} color={WHITE_SOFT} />
        </div> : null}
        {ms >= tNow ? <div style={{ display: "flex", gap: 26, alignItems: "baseline" }}>
          <WType text="3" t={tNow} size={130} color={COLORS.accent} /><WType text="core areas" t={tNow} size={90} color={COLORS.paper} />
        </div> : null}
      </Centre>
      </Reg>
      <Reg cx={540} cy={1150} tx={960} ty={570} s={1.3}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-700, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <Shadow x={V.x} y={V.top + 70} w={900} o={0.6} />
        {/* the eight pucks */}
        {Array.from({ length: 8 }, (_, i) => {
          const keepIdx = V.keep.indexOf(i);
          const x0 = V.x + (i - 3.5) * V.dx;
          const dr = drop(t8 + i * 55, 1000, 360);
          if (ms < t8 + i * 55) return null;
          if (keepIdx < 0) {
            const fall = ms < tNow + 120 ? 0 : (((ms - tNow - 120) / 1000) ** 2) * 2600; // through the opening trapdoors
            if (fall > 260) return null; // 16:9: gone before the wordmark band
            return (
              <div key={i} style={{ ...p3, position: "absolute", inset: 0, transform: `${fall > 0 ? z(120) : ""}translateY(${dr.dy + fall}px)`, opacity: clamp01(1 - fall / 260) }}>
                <Puck x={x0} y={V.top - 70} w={84} h={140} d={70} r={26} front={G_WHITE} side="#8a8a8a" />
              </div>
            );
          }
          const x = lerp(x0, CORE.xs[keepIdx], slide);
          const w = lerp(84, CORE.w, slide), h = lerp(140, CORE.h, slide);
          return (
            <div key={i} style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${dr.dy}px)` }}>
              <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${x}px ${V.top}px`, transform: `scale(${dr.sx}, ${dr.sy})` }}>
                <Puck x={x} y={V.top - h / 2} w={w} h={h} d={80} r={30} front={G_WHITE} side="#8a8a8a">
                  {slide >= 1 ? <CoreName lines={CORE_NAMES[keepIdx]} t={tNames[keepIdx]} /> : null}
                </Puck>
              </div>
            </div>
          );
        })}
        {/* the platform sits in front of the falling five's path */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(60) || undefined }}>
          <Puck x={V.x} y={V.top + 36} w={V.w} h={72} d={90} r={36} front={G_STONE_DARK} side="#6f6f6f" />
        </div>
        {/* the jaws */}
        {[-1, 1].map((s) => (
          <div key={s} style={{ ...p3, position: "absolute", inset: 0, transform: z(20) || undefined }}>
            <Puck x={V.x + s * jawX} y={V.top - 160} w={70} h={320} d={110} r={20} front={G_GREY} side="#444" />
          </div>
        ))}
      </div>
      </Reg>
    </AbsoluteFill>
  );
};
const G_STONE_DARK = "linear-gradient(155deg, #e9e9e9 0%, #cfcfcf 55%, #a9a9a9 100%)";

// ══════════════════════════════════════════════════════════════════════════
// S5a TARGET (red). Down the axis: figure → hovering tray with the 8-coin stack → the three pucks → the two left, "the rest".
// Settled: tray + stack hovering over all three (hero; a target: it never lands, and it sits over the TRIO, so no per-area
// split is drawn) · "~80% / of pipeline investment · target" · "the rest".
// ══════════════════════════════════════════════════════════════════════════
export const G_BRASS = "linear-gradient(155deg, #ffe7a0 0%, #d9a92e 55%, #8a6512 100%)";
export const COINS = { x: 540, trayY: 800, trayW: 740, baseY: 1300, coinW: 150, coinH: 46, step: 30, swing: 400 };
export const TRIO = { xs: [540 - 250, 540, 540 + 250], w: 238, h: 238, base: 1190 };
export const COINS_CAM = { push: { z: 90, y: 20 } };
/** a coin seen from above at an angle: an ellipse face with a rim, stacked in `step` px */
export const Coin: React.FC<{ x: number; y: number; grey?: boolean }> = ({ x, y, grey }) => (
  <Puck x={x} y={y} w={COINS.coinW} h={COINS.coinH} d={24} r="50%" front={grey ? G_GREY : G_BRASS} side={grey ? "#5a5a5a" : "#6e500d"}>
    <div style={{ position: "absolute", inset: 9, borderRadius: "50%", boxShadow: `inset 0 0 0 4px ${grey ? "rgba(0,0,0,0.18)" : "rgba(110,80,13,0.45)"}` }} />
  </Puck>
);
export const Target: React.FC<Win & { target: Cued; pct: Cued; pipeline: Cued; three: Cued }> = ({ from, to, target, pct, pipeline, three }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const k = useK();
  const C = COINS;
  const tT = at(target, 28690, from);
  const tP = at(pct, 29960, from, tT + 500);
  const tPipe = at(pipeline, 30560, from, tP + 300);
  void three; //                                            "those three" is said over the settled frame
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const tray = sp(tT - 300, 9, 130); //                     the tray drops in on "target" and stops on a spring, hovering
  const fly = EASE_IO(k(tP, 800)); //                       the top 8 coins fly up round the side of the trio onto it
  const settle = sp(tP + 800, 9, 200);
  const trayTop = C.trayY - 22;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={540} cy={340} tx={540} ty={540}>
      <Centre y={230} z={z(30)}>
        <Stack gap={4}>
          <WType text="~80%" t={tP} size={170} color={COLORS.paper} />
          <Print t={tPipe}><div style={line(48, WHITE_SOFT)}>of pipeline investment · target</div></Print>
        </Stack>
      </Centre>
      </Reg>
      <Reg cx={540} cy={924} tx={1320} ty={540} s={0.9}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        {TRIO.xs.map((x, a) => (
          <React.Fragment key={a}>
            <Shadow x={x} y={TRIO.base - 14} w={190} o={0.35} />
            <Puck x={x} y={TRIO.base - TRIO.h / 2} w={TRIO.w} h={TRIO.h} d={80} r="50%" front={G_WHITE} side="#8a8a8a">
              <CoreName lines={CORE_NAMES[a]} t={from} size={34} />
            </Puck>
          </React.Fragment>
        ))}
        {/* the tray's shadow falls across the trio's tops: it hovers, it has not landed */}
        {ms >= tT - 300 ? <div style={{ ...abs(C.x - 330, TRIO.base - TRIO.h - 30), width: 660, height: 26, borderRadius: "50%", background: "rgba(0,0,0,0.25)", filter: "blur(9px)",
          opacity: Math.min(1, tray) }} /> : null}
      </div>
      {ms >= tT - 300 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(50)}translateY(${lerp(-700, 0, tray)}px)` }}>
          <Puck x={C.x} y={C.trayY} w={C.trayW} h={44} d={60} r={22} front={G_WHITE} side="#8a8a8a" />
        </div>
      ) : null}
      {/* the 10-coin stack: 2 stay at the base, 8 fly to the tray */}
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(70) || undefined }}>
        {Array.from({ length: 10 }, (_, j) => {
          const y0 = C.baseY - C.coinH / 2 - j * C.step;
          if (j < 2) return <Coin key={j} x={C.x} y={y0} grey={fly >= 1} />;
          const y1 = trayTop - C.coinH / 2 - (j - 2) * C.step + (fly >= 1 ? (1 - settle) * -14 : 0);
          // out to the right, up past the trio and the tray's end, then in: never across a solid
          const out = EASE_IO(clamp01(fly / 0.3)) * (1 - EASE_IO(clamp01((fly - 0.7) / 0.3)));
          const up = EASE_IO(clamp01((fly - 0.2) / 0.55));
          return <Coin key={j} x={C.x + out * C.swing} y={lerp(y0, y1, up)} />;
        })}
      </div>
      </Reg>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S5b PIPE (paper). A flanged pipe: the main run holds 61 beads (8 full columns + 5), the end SEGMENT holds 16 (7 + 7 + 2).
// On "shrunk" the end segment unbolts and drops away with its 16 (one move); a cap slides onto the open end (rides it).
// Settled: the shorter pipe (hero) · "Clinical pipeline, 2026" · "77 → 61 projects in the clinic".
// ══════════════════════════════════════════════════════════════════════════
export const PIPE = { left: 116, y: 900, h: 240, rows: 7, dx: 66, dy: 26, bead: 21, mainCols: 9, segCols: 3, labelY: 620, figY: 1170 };
export const PIPE_CAM = { push: { z: 90, y: -60 } };
const PipeRun: React.FC<{ x: number; w: number }> = ({ x, w }) => {
  const P = PIPE;
  return <Puck x={x + w / 2} y={P.y} w={w} h={P.h} d={40} r={30} front="linear-gradient(180deg, #9aa3a7 0%, #f4f7f8 20%, #dfe5e7 55%, #a7b0b4 88%, #7f888c 100%)" side="#7f888c" />; // r 30, not h/2: a full pill pushed the corner beads out of the glass (Nel 12-16)
};
const Glass: React.FC<{ x: number; w: number }> = ({ x, w }) => {
  const P = PIPE;
  const z = useZ();
  return <div style={{ ...abs(x, P.y - P.h / 2), width: w, height: P.h, borderRadius: 30, transform: z(60) || undefined,
    background: "linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.05) 38%, rgba(255,255,255,0) 62%, rgba(255,255,255,0.25) 100%)",
    boxShadow: "inset 0 0 0 4px #b8c1c5" }} />;
};
const Flange: React.FC<{ x: number }> = ({ x }) => {
  const z = useZ();
  return <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(30) || undefined }}>
    <Puck x={x} y={PIPE.y} w={34} h={PIPE.h + 50} d={70} r={17} front={G_INK} side="#1c1c1c" />
  </div>;
};
const Bead: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const z = useZ();
  return <div style={{ ...abs(x - PIPE.bead / 2, y - PIPE.bead / 2), width: PIPE.bead, height: PIPE.bead, borderRadius: "50%",
    background: "radial-gradient(circle at 35% 32%, #6a6a6a 0%, #2b2b2b 70%)", transform: z(30) || undefined }} />;
};
export const Pipe: React.FC<Win & { clinical: Cued; shrunk: Cued }> = ({ from, to, clinical, shrunk }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const k = useK();
  const P = PIPE;
  const tCl = at(clinical, 33480, from);
  const tSh = at(shrunk, 35390, from, tCl + 600);
  const tFig = tCl + 450; //                                "77" arrives with the label and ticks to 61 as the segment drops,
  //                                                          leading "from 77 projects to 61" so 61 holds ≥1.5s before the wipe (M4 pin)
  if (ms < from - 100 || ms > to + 320) return null;
  const rise = sp(from, 12, 120);
  const mainW = P.mainCols * P.dx + 30, segW = P.segCols * P.dx + 26;
  const segX = P.left + mainW;
  const fallT = Math.max(0, (ms - tSh) / 1000);
  const segDy = 2400 * fallT * fallT, segRot = Math.min(14, fallT * 30);
  const gone = Math.round(16 * clamp01((ms - tSh - 80) / 420));
  const cap = sp(tSh + 450, 11, 190);
  const slide = ms >= tSh + 450 ? Math.min(1, sp(tSh + 450, 10, 170)) * (segW / 2) : 0; // the shorter run settles back to centre
  const col = (c: number, r: number, x0: number) => ({ x: x0 + 15 + P.dx / 2 + c * P.dx, y: P.y - ((P.rows - 1) * P.dy) / 2 + r * P.dy });
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Reg cx={548} cy={830} tx={680} ty={540} s={1.05}>
      <Centre y={P.labelY} z={z(20)}>
        <Print t={tCl}><div style={line(54, GREY_TXT)}>Clinical pipeline, 2026</div></Print>
      </Centre>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-600, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateX(${slide}px)` }}>
        <Shadow x={P.left + (mainW + segW) / 2} y={P.y + P.h / 2 + 18} w={mainW + segW - 60} o={0.22} />
        {/* main run: 61 */}
        <PipeRun x={P.left} w={mainW} />
        {Array.from({ length: 61 }, (_, i) => { const c = col(Math.floor(i / P.rows), i % P.rows, P.left); return <Bead key={i} x={c.x} y={c.y} />; })}
        <Glass x={P.left} w={mainW} />
        <Flange x={P.left} />
        {/* the end segment: 16, unbolts and drops away whole */}
        {segDy < 1500 ? (
          <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${segX}px ${P.y}px`, transform: `translateZ(${-500 * Math.min(1, fallT * 2)}px) translateY(${segDy}px) rotate(${segRot}deg)` }}>
            <PipeRun x={segX} w={segW} />
            {Array.from({ length: 16 }, (_, i) => { const c = col(Math.floor(i / P.rows), i % P.rows, segX + (segW - (P.segCols - 1) * P.dx) / 2 - 15 - P.dx / 2); return <Bead key={i} x={c.x} y={c.y} />; })}
            <Glass x={segX} w={segW} />
            <Flange x={segX + segW} />
          </div>
        ) : null}
        {/* the joint flange stays on the main run until the segment has left, then a cap slides onto the open end */}
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateX(${ms >= tSh + 450 ? lerp(140, 0, Math.min(1, cap)) : 0}px)`,
          opacity: ms >= tSh && ms < tSh + 450 ? 0 : 1 }}>
          <Flange x={segX} />
        </div>
        </div>
      </div>
      </Reg>
      <Reg cx={540} cy={1290} tx={1420} ty={540} s={0.9}>
      {/* the count is the beads: 77 ticks to 61 as the segment drops (E4) */}
      <Centre y={P.figY} z={z(40)}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26 }}>
          {gone > 0 ? <div style={line(110, GREY_TXT)}>77 →</div> : null}
          <WType text={String(77 - gone)} t={tFig} size={170} color={gone >= 16 ? COLORS.accent : COLORS.ink} />
        </div>
      </Centre>
      <Centre y={P.figY + 200} z={z(30)}>
        <Print t={tFig + 150}><div style={line(48, GREY_TXT)}>projects in the clinic</div></Print>
      </Centre>
      </Reg>
    </AbsoluteFill>
  );
};
