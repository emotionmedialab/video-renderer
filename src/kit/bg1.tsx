// ─────────────────────────────────────────────────────────────────────────
// KIT · bg1 — Biogen litifilimab REEL (9:16), chunk 1, 2026-12-05. House style 11-16 (MOTION-RULES §0).
//  S1 hook (red)    "Over 1,100 patients… Two Phase 3 trials… Both missed." → 1,110 patient dots fly in through depth and
//                    assemble into one block; on "Two" it splits at the 549th dot into two blocks (549 / 561); leading
//                    "Both" both blocks tip back flat on their bottom edges with a thump; "Both missed." drops.
//  S2 cards (paper) "On December 3rd, Biogen read out three Phase 3 lupus studies for litifilimab. TOPAZ 1 and TOPAZ 2,
//                    both in systemic lupus," → three face-down result cards cascade down and squash, stacked; on "TOPAZ 1"
//                    / "TOPAZ 2" the top two flip over to their names; "Systemic lupus" prints on both faces. The third card
//                    stays face-down (AMETHYST comes in chunk 2).
//  S3 miss (ink)    "both missed the week 52 primary endpoint. Placebo ran hotter than it did in the Phase 2 LILAC study."
//                    → two balls (TOPAZ-1, TOPAZ-2) arc up at a high bar and fall back short of it; the bar retires and a
//                    thermometer rises from depth; on "hotter" its column climbs; a lower "Phase 2 LILAC" tick prints.
// Canvas 1080×1920; chrome band 0–112; key content between y 200 and 1640. Labels in sentence case.
// On-screen limits (FACTS.md): 1,110 = TOPAZ-1 549 + TOPAZ-2 561 · SRI-4 at week 52 (no response rates: not public) ·
// "higher placebo responses" than LILAC (no %).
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
import { G_RED, WType } from "./summit1";
import { LineDrop } from "./jnjtype";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y - 20), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.26)", filter: "blur(12px)", opacity: o }} />
);
export const Centre: React.FC<{ y: number; children: React.ReactNode; z?: string }> = ({ y, children, z }) => (
  <div style={{ ...abs(0, y), width: 1080, display: "flex", justifyContent: "center", transform: z || undefined }}>{children}</div>
);
const GREY_TXT = "#5c5c5c";
const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };

// ══════════════════════════════════════════════════════════════════════════
// S1 HOOK (red). Settled: two fallen dot blocks (hero) · "1,100+ patients" · "Both missed."
// The grid is 30 dots wide; dots 0–548 = TOPAZ-1 (549), 549–1109 = TOPAZ-2 (561): one grid cut at the 549th dot.
// ══════════════════════════════════════════════════════════════════════════
export const HOOK = { cols: 30, n: 1110, nA: 549, pitch: 17, r: 6, cy: 960, figY: 236, lineY: 1290, gap: 70 };
export const HOOK_CAM = { push: { z: 190, y: 70 } };
const ROWS = Math.ceil(HOOK.n / HOOK.cols); //                     37
const GW = HOOK.cols * HOOK.pitch, GH = ROWS * HOOK.pitch; //      510 × 629
const DOT_FILL = "url(#bg1-dot)";

/** one group of dots as a plane, hinged at its bottom edge (`hingeY`, canvas y). `tip` 0→1 = stands → lies back flat. */
const DotPlane: React.FC<{ from: number; to: number; dy: number; tip: number; deg: number; asm: (i: number) => [number, number, number] }> = ({ from, to, dy, tip, deg, asm }) => {
  const p3 = useP3();
  const x0 = 540 - GW / 2, y0 = HOOK.cy - GH / 2;
  const rowA = Math.floor(from / HOOK.cols), rowB = Math.floor((to - 1) / HOOK.cols);
  const top = y0 + rowA * HOOK.pitch + dy, h = (rowB - rowA + 1) * HOOK.pitch;
  const dots: React.ReactNode[] = [];
  for (let i = from; i < to; i++) {
    const [ox, oy, s] = asm(i);
    const cx = (i % HOOK.cols) * HOOK.pitch + HOOK.pitch / 2 + ox;
    const cy = (Math.floor(i / HOOK.cols) - rowA) * HOOK.pitch + HOOK.pitch / 2 + oy;
    if (s > 0.01) dots.push(<circle key={i} cx={cx} cy={cy} r={HOOK.r * s} fill={DOT_FILL} />);
  }
  return (
    <div style={{ ...p3, ...abs(x0, top), width: GW, height: h, transformOrigin: "50% 100%", transform: `rotateX(${-deg * tip}deg)` }}>
      <svg width={GW} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id="bg1-dot" cx="0.35" cy="0.3" r="0.75">
            <stop offset="0%" stopColor="#ffffff" /><stop offset="60%" stopColor="#f1f1f1" /><stop offset="100%" stopColor="#c9c9c9" />
          </radialGradient>
        </defs>
        {dots}
      </svg>
    </div>
  );
};

export const Hook: React.FC<Win & { patients: Cued; two: Cued; tipMs: number; both: Cued }> = ({ from, to, patients, two, tipMs, both }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tP = at(patients, 2060, from); //                    the block has assembled by "patients"
  const tTwo = at(two, 3150, from); //                       it splits on "Two"
  const tBoth = at(both, 5133, from, tipMs + 300); //         "Both missed." drops on "Both"
  if (ms > to + 320) return null;
  // assembly: each dot flies in from a scattered spot in depth; staggered by a per-dot delay, all landed by ~0.8s
  const asm = (i: number): [number, number, number] => {
    const d = rnd(i) * 400; //                                  per-dot delay (ms) from frame 0
    const k = EASE(clamp01((ms + 120 - d) / 500));
    const a = rnd(i + 3000) * Math.PI * 2, R = 500 + rnd(i + 6000) * 700;
    return [Math.cos(a) * R * (1 - k), Math.sin(a) * R * (1 - k), k];
  };
  const split = sp(tTwo, 11, 170);
  const dy = HOOK.gap * Math.min(1.15, split);
  const tip = ms < tipMs ? 0 : EASE(clamp01((ms - tipMs) / 420));
  const thump = ms >= tipMs + 420 ? sp(tipMs + 420, 6, 220, 0.6) : 0; //   a short settle on the floor after the slam
  const hingeA = HOOK.cy - GH / 2 + (Math.floor((HOOK.nA - 1) / HOOK.cols) + 1) * HOOK.pitch - dy;
  const hingeB = HOOK.cy + GH / 2 + dy;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Centre y={HOOK.figY} z={z(60)}>
        <div style={{ display: "flex", gap: 22, alignItems: "baseline" }}>
          <WType text="1,100+" t={from + 560} size={128} color={COLORS.paper} />
          <WType text="patients" t={tP - 260} size={76} color={COLORS.paper} />
        </div>
      </Centre>
      {tip > 0.6 ? <><Shadow x={540} y={hingeA} w={560} o={tip} /><Shadow x={540} y={hingeB} w={560} o={tip} /></> : null}
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${-6 * (1 - Math.min(1, thump)) * (ms >= tipMs + 420 ? 1 : 0)}px)` }}>
        <DotPlane from={0} to={HOOK.nA} dy={-dy} tip={tip} deg={64} asm={asm} />
        <DotPlane from={HOOK.nA} to={HOOK.n} dy={dy} tip={ms < tipMs + 110 ? 0 : EASE(clamp01((ms - tipMs - 110) / 420))} deg={48} asm={asm} />
      </div>
      <Scatter x={540} y={hingeB} t={tipMs + 520} seed={3} n={7} color={COLORS.paper} zz={80} />
      <Centre y={HOOK.lineY} z={z(60)}>
        <LineDrop text="Both missed." t={tBoth} size={92} color={COLORS.paper} />
      </Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2 CARDS (paper). Settled: three stacked cards, top two face-up TOPAZ-1 / TOPAZ-2 with "Systemic lupus", the third
// face-down (hero) · "litifilimab" (the date retires when it lands, F4). Chunk 2 flips the third card to AMETHYST (K2).
// ══════════════════════════════════════════════════════════════════════════
export const CARDS = { x: 540, ys: [660, 960, 1260] as const, w: 760, h: 240, d: 56, dateY: 270, fall: 900 };
export const CARDS_CAM = { start: { y: -50 }, crane: { y: 30 } };

const CardBack: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: G_GREY, display: "flex", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: CARDS.w - 64, height: CARDS.h - 64, borderRadius: 22, border: "5px solid rgba(255,255,255,0.35)", backgroundImage: "radial-gradient(rgba(255,255,255,0.32) 22%, transparent 24%)", backgroundSize: "34px 34px", backgroundPosition: "center" }} />
  </div>
);
const CardFace: React.FC<{ name: string; tSub: number }> = ({ name, tSub }) => (
  <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: G_WHITE, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
    <div style={line(88, COLORS.ink)}>{name}</div>
    <Print t={tSub}><div style={line(40, GREY_TXT)}>Systemic lupus</div></Print>
  </div>
);

export const Cards: React.FC<Win & { arriveMs: number; dec: Cued; three: Cued; drug: Cued; t1: Cued; t2: Cued; sle: Cued }> = ({ from, to, arriveMs, dec, three, drug, t1, t2, sle }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const drop = useDropX();
  const sp = useSpringX();
  const tDec = at(dec, 6650, from, arriveMs);
  const tThree = at(three, 8560, from);
  const tDrug = at(drug, 10730, from);
  const t1m = at(t1, 12049, from);
  const t2m = at(t2, 12930, from, t1m + 600);
  const tSle = at(sle, 13840, from, t2m + 500);
  if (ms > to + 320) return null;
  const flips = [t1m, t2m, Infinity];
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Centre y={CARDS.dateY} z={z(40)}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <div style={{ opacity: ms < tDrug ? 1 : 1 - clamp01((ms - tDrug) / 300) }}><Print t={tDec}><div style={line(56, COLORS.ink)}>Dec 3, 2026</div></Print></div>
          <Print t={tDrug}><div style={line(60, COLORS.accent)}>litifilimab</div></Print>
        </div>
      </Centre>
      {CARDS.ys.map((y, i) => {
        const t0 = tThree - 380 + i * 130; //                    a cascade that lands on "three"
        const d = drop(t0, CARDS.fall + i * 120, 380);
        if (!d.on) return null;
        const f = ms < flips[i] ? 0 : Math.min(1, sp(flips[i], 12, 150));
        const ang = 180 * f;
        const showFace = f >= 0.5;
        return (
          <React.Fragment key={i}>
            <Shadow x={CARDS.x} y={y + CARDS.h / 2 + 14} w={CARDS.w * 0.86} o={clamp01(1 - Math.abs(d.dy) / 500)} />
            <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${d.dy}px)` }}>
              <div style={{ ...p3, ...abs(CARDS.x - CARDS.w / 2, y - CARDS.h / 2), width: CARDS.w, height: CARDS.h, transformOrigin: "50% 100%",
                transform: `scale(${d.sx}, ${d.sy})` }}>
                <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: "50% 50%", transform: `${z(120 * Math.sin(Math.PI * f))}rotateX(${showFace ? ang - 180 : ang}deg)` }}>
                  <Puck x={CARDS.w / 2} y={CARDS.h / 2} w={CARDS.w} h={CARDS.h} d={CARDS.d} r={34} front="transparent" side="#9a9a9a">
                    {showFace ? <CardFace name={i === 0 ? "TOPAZ-1" : "TOPAZ-2"} tSub={tSle} /> : <CardBack />}
                  </Puck>
                </div>
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3 MISS (ink, footage behind). Part 1 settled: the bar on its posts (hero) + two balls back on the floor ·
// "Week 52 primary endpoint". Part 2 settled: the thermometer with its column high (hero) · "Placebo response" ·
// "Phase 2 LILAC" tick.
// ══════════════════════════════════════════════════════════════════════════
export const BAR = { y: 470, w: 720, h: 44, postW: 40, floor: 1170, slabH: 50, ballD: 200, ballXs: [390, 690] as const, peakY: 640, front: 130, labelY: 370 };
export const MISS_CAM = { push: { z: 150, y: 0 }, crane: { y: 60 } };
export const THERMO = { x: 540, top: 380, tubeW: 128, tubeH: 800, bulbD: 250, high: 720, lilac: 860, labelY: 255 };

const Ball: React.FC<{ x: number; y: number; name: string; red?: boolean }> = ({ x, y, name, red }) => (
  <Puck x={x} y={y} w={BAR.ballD} h={BAR.ballD} d={70} r="50%" front={red ? G_RED : G_WHITE} side={red ? "#8e0f17" : "#8f8f8f"}>
    <div style={{ ...line(30, red ? COLORS.paper : COLORS.ink), letterSpacing: 0 }}>{name}</div>
  </Puck>
);

/** the high bar on two posts over a floor slab — S3 and the S4 callback share these seats (K2) */
export const BarRig: React.FC<{ light?: boolean }> = ({ light }) => {
  const post = light ? "#9a9a9a" : "#6a6a6a";
  const xs = [540 - BAR.w / 2 + BAR.postW / 2, 540 + BAR.w / 2 - BAR.postW / 2];
  return (
    <>
      <Puck x={540} y={BAR.floor + BAR.slabH / 2} w={BAR.w + 160} h={BAR.slabH} d={40} r={24} front={light ? G_GREY : G_INK} side={light ? "#7a7a7a" : "#1a1a1a"} />
      {xs.map((x, i) => (
        <Puck key={i} x={x} y={(BAR.y + BAR.floor) / 2} w={BAR.postW} h={BAR.floor - BAR.y} d={40} r={16} front={light ? G_GREY : G_INK} side={post} />
      ))}
      <Puck x={540} y={BAR.y} w={BAR.w + 40} h={BAR.h} d={60} r={22} front={G_RED} side="#8e0f17" />
    </>
  );
};

/** a ball's arc: from the floor up toward `peak` and back, with a damped bounce on landing */
export const arcY = (ms: number, t0: number, floorY: number, peakY: number, up = 520) => {
  if (ms < t0) return floorY;
  const p = (ms - t0) / (2 * up);
  if (p < 1) return floorY - (floorY - peakY) * (1 - (2 * p - 1) ** 2);
  const b = (ms - t0 - 2 * up) / 1000;
  return floorY - 70 * Math.max(0, Math.exp(-6 * b) * Math.abs(Math.sin(9 * b)));
};

export const Miss: React.FC<Win & { missed: Cued; week: Cued; primary: Cued; placebo: Cued; hotter: Cued; than: Cued }> = ({ from, to, missed, week, primary, placebo, hotter, than }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const tMiss = at(missed, 16130, from); //                   both balls launch on "missed"
  const tWeek = at(week, 17120, from); //                    the bar label prints on "52", after the balls have peaked
  const tPrim = at(primary, 17520, from); //                 "Not met" prints on "primary"
  const tPla = at(placebo, 19024, from); //                   the thermometer rises from depth on "Placebo"
  const tHot = at(hotter, 19650, from, tPla + 400); //         its column climbs on "hotter"
  const tTick = tPla + 360; //                                the LILAC level prints as the tube lands, before the climb (leads its word)
  const tThan = at(than, 20120, from, tHot + 420); //          the "Phase 3" tag prints at the column top on "than it did…"
  if (ms > to + 320) return null;
  const leave = 18900; //                                      part 1 retires leading "Placebo" (F6: "Not met" holds ≥1s)
  const ballFloor = BAR.floor + BAR.front - BAR.ballD / 2; //   they rest on the floor IN FRONT of the slab, outside the post line
  const rise = sp(tPla, 12, 120); //                         rises from depth on "Placebo"
  const fill = ms < tHot ? 0 : Math.min(1.04, sp(tHot, 14, 110));
  const colTop = lerp(THERMO.lilac + 120, THERMO.high, fill); //   starts below the LILAC tick, ends one modest step above it
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {ms < leave + 340 ? (
        <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, leave + 320) }}>
          <BarRig />
          {BAR.ballXs.map((x, i) => {
            const y = arcY(ms, tMiss + i * 160, ballFloor, BAR.peakY);
            return <React.Fragment key={i}>
              <Shadow x={x} y={BAR.floor + BAR.front - 4} w={170} o={clamp01(1 - (ballFloor - y) / 500)} />
              <div style={{ ...p3, position: "absolute", inset: 0, transform: z(160) || undefined }}><Ball x={x} y={y} name={i === 0 ? "TOPAZ-1" : "TOPAZ-2"} /></div>
            </React.Fragment>;
          })}
          <Centre y={BAR.labelY - 60} z={z(40)}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <Print t={tWeek}><div style={line(52, COLORS.paper)}>Week 52 primary endpoint</div></Print>
              <Print t={tPrim}><div style={line(52, COLORS.accent)}>Not met</div></Print>
            </div>
          </Centre>
        </AbsoluteFill>
      ) : null}
      {ms >= tPla ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-900, 0, Math.min(1, rise))) || undefined, opacity: clamp01(rise * 4) }}>
          {/* bulb + tube (glass), the red column inside, rising */}
          <Puck x={THERMO.x} y={THERMO.top + THERMO.tubeH / 2} w={THERMO.tubeW} h={THERMO.tubeH} d={70} r={64} front="linear-gradient(90deg, #d9d9d9 0%, #ffffff 40%, #bdbdbd 100%)" side="#7d7d7d">
            <div style={{ ...abs(THERMO.tubeW / 2 - 32, colTop - THERMO.top), width: 64, height: THERMO.top + THERMO.tubeH - colTop + 40, borderRadius: 32, background: G_RED }} />
          </Puck>
          <Puck x={THERMO.x} y={THERMO.top + THERMO.tubeH + THERMO.bulbD / 2 - 40} w={THERMO.bulbD} h={THERMO.bulbD} d={90} r="50%" front="linear-gradient(155deg, #ffffff 0%, #e6e6e6 50%, #b9b9b9 100%)" side="#7d7d7d">
            <div style={{ width: THERMO.bulbD - 56, height: THERMO.bulbD - 56, borderRadius: "50%", background: G_RED }} />
          </Puck>
          {/* the LILAC tick: a short bar across the tube, its label on a plate beside it */}
          {ms >= tPla ? (
            <div style={{ ...p3, position: "absolute", inset: 0, transform: z(60) || undefined }}>
              <div style={{ ...abs(THERMO.x - 110, THERMO.lilac - 7), width: 220, height: 14, borderRadius: 7, background: COLORS.paper }} />
              <div style={{ ...abs(0, THERMO.lilac - 26), width: THERMO.x - 130, display: "flex", justifyContent: "flex-end" }}>
                <Print t={tTick}><div style={line(44, COLORS.paper)}>Phase 2 LILAC</div></Print>
              </div>
              <div style={{ ...abs(THERMO.x + 100, colTop - 26) }}>
                <Print t={tThan}><div style={line(44, COLORS.paper)}>Phase 3</div></Print>
              </div>
            </div>
          ) : null}
          <Centre y={THERMO.labelY} z={z(40)}>
            <Print t={tPla + 80}><div style={line(56, COLORS.paper)}>Placebo response</div></Print>
          </Centre>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
