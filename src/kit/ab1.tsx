// ─────────────────────────────────────────────────────────────────────────
// KIT · ab1 — Abbott Amulet 360 REEL (9:16), chunk 1, 2026-12-04. House style 11-16 (MOTION-RULES §0).
//  S1 hook (red)      "96.3%." → the Amulet's round disc (face-on) is already rolling in on its edge at frame 0; it
//                      rocks to rest and 96.3% stands up on its face. (S7 returns to this disc, same seat: K2.)
//  S2 seal (paper)    "…complete left atrial appendage closure… VERITAS pivotal trial." → a cut-away left atrium with
//                      the appendage pouch hanging off its floor, the mouth open (red band); on "complete" the Amulet
//                      comes in from the camera side and hangs over the mouth; on "closure" it plugs in, disc flush.
//  S3 sites (ink)     "More than 450 patients. More than 30 hospitals. Across the US, Canada, and Europe." → a patient
//                      wristband hinges up carrying 450+; it leaves, and 30 hospitals spring up in offset rows on a
//                      ground slab that prints US · Canada · Europe.
//  S4 turntable (red) "FDA approved Abbott's Amulet 360 on December 1. The first Amulet landed in 2021. This is the next
//                      generation." → Amulet 360 drops onto a turntable base whose face flips to its approval; on "The
//                      first" the table turns and the grey 2021 Amulet comes round to the front (face rides to 2021);
//                      leading "next" it turns back to the 360.
// Canvas 1080×1920; chrome band 0–112; key content above y 1632. Labels in SENTENCE case (brand-library Type).
// On-screen limits (FACTS.md): 96.3% = complete closure · at 1 year · on TEE · "FDA approved" never "cleared" ·
// 2021 = first US Amulet.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, useMs } from "./core";
import { useP3, useZ } from "./camera";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { line } from "./inovio";
import { Print } from "./ryb1b";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_GREY, G_INK, G_WHITE, Puck } from "./argenx1v2b";
import { WType } from "./summit1";
import { PathSolid } from "./pfb1v2";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });
export const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 1 }) => (
  <div style={{ ...abs(x - w / 2, y), width: w, height: 40, borderRadius: "50%", background: "rgba(0,0,0,0.24)", filter: "blur(12px)", opacity: o }} />
);
export const Centre: React.FC<{ y: number; children: React.ReactNode; z?: string }> = ({ y, children, z }) => (
  <div style={{ ...abs(0, y), width: 1080, display: "flex", justifyContent: "center", transform: z || undefined }}>{children}</div>
);
export const Stack: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 6 }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap }}>{children}</div>
);
const GREY_TXT = "#5c5c5c";

// ══════════════════════════════════════════════════════════════════════════
// The AMULET (side view, upright): disc on top, waist, lobe below. `base` = the lobe's bottom edge.
// ══════════════════════════════════════════════════════════════════════════
export const AM = { discW: 240, discH: 36, waistW: 40, waistH: 46, lobeW: 150, lobeH: 120 };
export const AM_DISC = AM.lobeH + AM.waistH + AM.discH / 2; //   base → disc centre (184)
export const Amulet: React.FC<{ x: number; base: number; old?: boolean; s?: number }> = ({ x, base, old, s = 1 }) => {
  const front = old ? G_GREY : G_WHITE;
  const side = old ? "#5f5f5f" : "#2a2a2a"; //              the 360 gets an ink edge so it reads on paper and red (Nel, watch 1)
  // The one sourced physical difference (release): the 360's lobe is "more conformable" → rounder, softer lobe;
  // the previous generation's lobe is drawn boxier.
  const lobeW = (old ? AM.lobeW - 10 : AM.lobeW + 20) * s, lobeR = (old ? 14 : 62) * s;
  return (
    <>
      <Puck x={x} y={base - (AM.lobeH / 2) * s} w={lobeW} h={AM.lobeH * s} d={110 * s} r={lobeR} front={front} side={side} />
      <Puck x={x} y={base - (AM.lobeH + AM.waistH / 2) * s} w={AM.waistW * s} h={(AM.waistH + 8) * s} d={36 * s} r={14 * s} front={front} side={side} />
      <Puck x={x} y={base - AM_DISC * s} w={AM.discW * s} h={AM.discH * s} d={120 * s} r={(AM.discH / 2) * s} front={front} side={side} />
    </>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// The DISC face-on (S1, called back in S7 on the same seat). A rim ring and a hub mark make the roll visible.
// ══════════════════════════════════════════════════════════════════════════
export const DISC = { x: 540, y: 900, D: 560 };
export const DiscFace: React.FC<{ rot: number; children?: React.ReactNode }> = ({ rot, children }) => {
  const D = DISC.D;
  return (
    <Puck x={DISC.x} y={DISC.y} w={D} h={D} d={70} r="50%" front={G_WHITE} side="#9a9a9a">
      <div style={{ position: "absolute", inset: 26, borderRadius: "50%", border: "6px solid #d2d2d2", transform: `rotate(${rot}deg)` }}>
        <div style={{ ...abs(D / 2 - 26 - 3 - 14, -16), width: 28, height: 28, borderRadius: "50%", background: "#c4c4c4" }} />
        {Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, rr = 230, c = D / 2 - 32;
          return <div key={i} style={{ ...abs(c + Math.sin(a) * rr - 7, c - Math.cos(a) * rr - 7), width: 14, height: 14, borderRadius: "50%", background: "#d6d6d6" }} />; })}
      </div>
      {children}
    </Puck>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S1 HOOK (red). Settled: the disc with 96.3% on its face (hero).
// ══════════════════════════════════════════════════════════════════════════
export const HOOK_CAM = { push: { z: 200, y: 30 } };
export const Hook: React.FC<Win & { figMs: number }> = ({ from, to, figMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const sp = useSpringX();
  if (ms > to + 320) return null;
  const roll = sp(-90, 12, 130); //                        rolling in from the right edge on frame 0; rocks once and rests
  const x = lerp(1500, DISC.x, roll);
  const rot = ((x - DISC.x) / (DISC.D / 2)) * (180 / Math.PI); // rolling without slipping
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Shadow x={x} y={DISC.y + DISC.D / 2 - 18} w={420} />
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateX(${x - DISC.x}px)` }}>
        <DiscFace rot={rot}>
          <WType text="96.3%" t={figMs} size={150} color={COLORS.ink} />
        </DiscFace>
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2 SEAL (paper). Settled: the cut-away atrium + appendage with the Amulet plugged in (hero) · the closure label
// block (96.3% complete closure / at 1 year, on TEE · VERITAS pivotal trial) · "Left atrial appendage".
// Tissue local frame: chamber 0–300, floor (wall) 300–390 with the mouth channel at x 325–475, pouch below to 870.
// Canvas: x 140–940, chamber top 420, floor top (wallTop) 720.
// ══════════════════════════════════════════════════════════════════════════
export const SEAL = { x: 540, wallTop: 720, chamber: 300, tissueW: 800, tissueH: 870, labelY: 190, cavL: 465, cavR: 615 };
const SEAL_SHIFT = 120; //                                  the S2 group sits centred in the frame (review 2)
export const SEAL_BASE = SEAL.wallTop - 18 + AM_DISC; //  disc centre 702 (flush on the floor) → lobe base 886
export const SEAL_CAM = { start: { y: -60 }, crane: { y: 60 }, push: { z: 200, y: 100 } };
export const TISSUE = "M300 390 V250 C300 120, 390 25, 560 22 C700 20, 800 100, 800 230 V345 Q800 390 760 390 H500 C540 470, 560 560, 540 650 C524 730, 470 800, 420 850 C396 874, 362 866, 360 834 C356 770, 330 700, 312 620 C296 540, 290 460, 300 390 Z";
export const CAVITY = "M325 390 V250 C325 150, 400 62, 560 56 C680 52, 750 120, 750 230 V300 H475 V390 C510 470, 526 560, 510 645 C496 720, 450 782, 412 818 C396 832, 386 826, 386 806 C382 750, 358 690, 344 615 C330 540, 322 465, 325 390 Z";
export const HEART_DX = -145; //                            the heart group shifts left so the faint heart outline sits centred
const HEART = "M50 88 C20 66 0 48 0 26 C0 10 12 0 26 0 C37 0 46 6 50 16 C54 6 63 0 74 0 C88 0 100 10 100 26 C100 48 80 66 50 88 Z";
/** the tissue (atrium + appendage, cut open) with its floor top at `wallTop`, inside a faint whole-heart outline */
export const Tissue: React.FC<{ id: string; wallTop: number }> = ({ id, wallTop }) => (<>
  <svg width={880} height={800} viewBox="-2 -2 104 94" style={{ position: "absolute", left: SEAL.x + 145 - 440, top: wallTop - SEAL.chamber - 60 }}>
    <path d={HEART} fill="rgba(128,128,128,0.08)" stroke="rgba(128,128,128,0.32)" strokeWidth={0.6} />
  </svg>
  <PathSolid id={id} x={SEAL.x} y={wallTop - SEAL.chamber + SEAL.tissueH / 2} w={SEAL.tissueW} h={SEAL.tissueH} d={90} path={TISSUE}
    front={["#f7f7f7", "#e2e2e2", "#c2c2c2"]} side="#9b9b9b">
    <svg width={SEAL.tissueW} height={SEAL.tissueH} style={{ position: "absolute", inset: 0 }}><path d={CAVITY} fill="#8a8a8a" /></svg>
  </PathSolid>
</>);

export const Seal: React.FC<Win & { arriveMs: number; complete: Cued; atrial: Cued; closure: Cued; veritas: Cued }> = ({ from, to, arriveMs, complete, atrial, closure, veritas }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const S = SEAL;
  const tIn = at(complete, 4330, from); //                  the Amulet comes in from the camera side on "complete"
  const tAt = at(atrial, 5260, from, tIn + 500); //          the pouch is named on "atrial"
  const tC = at(closure, 6080, from, tIn + 900); //         it plugs in on "closure"
  const tV = at(veritas, 7490, from, tC + 600); //          the trial name prints on "VERITAS"
  if (ms > to + 320) return null;
  const rise = sp(arriveMs, 12, 120);
  const fly = sp(tIn, 13, 120, 0.9);
  const snap = sp(tC, 9, 220, 0.6);
  const hover = -175; //                                    the lobe hangs clear above the red mouth until "closure"
  const dy = ms < tIn ? 0 : lerp(-260, hover, Math.min(1, fly)) + (ms >= tC ? -hover * snap : 0);
  const dz = ms < tIn ? 1400 : lerp(1400, 0, Math.min(1, fly));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300), transform: `translateY(${SEAL_SHIFT}px)` }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateX(${HEART_DX}px)` }}>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: z(lerp(-500, 0, Math.min(1, rise))) || undefined, opacity: Math.min(1, rise * 4) }}>
        <Tissue id="ab-tissue2" wallTop={S.wallTop} />
        {/* the open mouth: a red band the disc must cover */}
        <div style={{ ...abs(S.cavL - 6, S.wallTop - 14), width: S.cavR - S.cavL + 12, height: 14, borderRadius: 7, background: COLORS.accent, transform: z(50) || undefined }} />
      </div>
      {ms >= tIn ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(dz + 70)}translateY(${dy}px)` }}>
          {/* red glow behind the device so it reads against the white wall (Nel, watch 1) */}
          <div style={{ ...abs(S.x - 230, SEAL_BASE - 330), width: 460, height: 460, borderRadius: "50%", background: "radial-gradient(circle, rgba(242,32,48,0.42) 0%, rgba(242,32,48,0.18) 45%, rgba(242,32,48,0) 70%)", transform: z(10) || undefined }} />
          <Amulet x={S.x} base={SEAL_BASE} />
        </div>
      ) : null}
      <Scatter x={S.x} y={S.wallTop} t={tC + 120} seed={5} n={6} color="#8a8a8a" zz={190} />
      <Centre y={S.wallTop - S.chamber + S.tissueH + 30} z={z(40)}>
        <Print t={tAt}><div style={line(46, GREY_TXT)}>Left atrial appendage</div></Print>
      </Centre>
      </div>
      <Centre y={S.labelY} z={z(40)}>
        <Stack gap={10}>
          <div style={{ display: "flex", gap: 18, alignItems: "baseline" }}>
            <WType text="96.3%" t={tC + 320} size={84} color={COLORS.accent} />
            <WType text="complete closure" t={tC + 440} size={58} color={COLORS.ink} />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Print t={tC + 640}><div style={line(34, GREY_TXT)}>At 1 year, on TEE</div></Print>
            <Print t={tV}><div style={line(34, COLORS.ink)}>· VERITAS pivotal trial</div></Print>
          </div>
        </Stack>
      </Centre>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3 SITES (ink, footage behind). Before "30": the wristband (hero). Settled: 30 hospitals in offset rows (hero) ·
// "30+ hospitals" · the ground slab's regions line.
// ══════════════════════════════════════════════════════════════════════════
export const SITES = { cx: 540, bandY: 860, bandW: 840, bandH: 124, rows: [760, 885, 1010], gx: 82, slabY: 1190, labelY: 520 };
export const SITES_CAM = { close: { z: 140, y: 20 }, wide: { z: 0, y: 0 } };

const SPOTS: [number, number][] = [[631,671],[423,674],[507,709],[722,735],[375,737],[271,737],[610,768],[818,774],[308,808],[745,815],[514,818],[609,838],[398,857],[250,859],[876,865],[479,891],[329,898],[711,905],[596,914],[831,926],[242,942],[399,955],[501,961],[720,972],[597,992],[798,997],[308,1010],[395,1029],[543,1048],[671,1061]];
const HOUSE = "M12 46 L46 10 Q52 4 58 10 L92 46 Q96 50 96 56 V106 Q96 116 86 116 H18 Q8 116 8 106 V56 Q8 50 12 46 Z";
const Hospital: React.FC<{ id: string; x: number; y: number }> = ({ id, x, y }) => (
  <PathSolid id={id} x={x} y={y} w={84} h={98} d={44} path={HOUSE} front={["#ffffff", "#ededed", "#c9c9c9"]} side="#8f8f8f"
    style={{ transform: "scale(0.86)" }}>
    <div style={{ ...abs(28, 50), width: 40, height: 40 }}>
      <div style={{ ...abs(13, 0), width: 14, height: 40, borderRadius: 4, background: COLORS.ink }} />
      <div style={{ ...abs(0, 13), width: 40, height: 14, borderRadius: 4, background: COLORS.ink }} />
    </div>
  </PathSolid>
);

/** a hospital patient wristband, flat: strap with a snap cap at the left and a row of adjustment holes at the right */
const Wristband: React.FC<{ tFig: number }> = ({ tFig }) => {
  const S = SITES;
  return (
    <Puck x={S.cx} y={S.bandY} w={S.bandW} h={S.bandH} d={34} r={S.bandH / 2} front={G_WHITE} side="#9a9a9a">
      <div style={{ ...abs(34, S.bandH / 2 - 38), width: 64, height: 76, borderRadius: 14, border: `10px solid ${COLORS.ink}`, boxSizing: "border-box" }} />
      <div style={{ ...abs(62, S.bandH / 2 - 30), width: 8, height: 60, borderRadius: 4, background: COLORS.ink }} />
      <div style={{ ...abs(116, 16), width: 500, height: S.bandH - 32, borderRadius: 14, border: "3px solid #d6d6d6", boxSizing: "border-box" }} />
      {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ ...abs(S.bandW - 66 - i * 30, S.bandH / 2 - 8), width: 16, height: 16, borderRadius: "50%", background: "#bdbdbd", boxShadow: "inset 0 3px 3px rgba(0,0,0,0.25)" }} />)}
      <div style={{ marginRight: 108 }}><WType text="450+ patients" t={tFig} size={68} color={COLORS.ink} /></div>
    </Puck>
  );
};

export const Sites: React.FC<Win & { bandMs: number; n450: Cued; leaveMs: number; n30: Cued; hosp: Cued; across: Cued }> = ({ from, to, bandMs, n450, leaveMs, n30, hosp, across }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const k = useK();
  const sp = useSpringX();
  const S = SITES;
  const t450 = at(n450, 9960, from);
  const t30 = at(n30, 12240, from) - 260; //                the sweep leads "30" so the hospitals stand by "hospitals"
  const tH = at(hosp, 12400, from, t30 + 200);
  const tA = at(across, 13483, from, tH + 600);
  if (ms > to + 320) return null;
  const hinge = sp(bandMs, 11, 150);
  const leave = EASE(k(leaveMs, 320));
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* 450 patients: the wristband hinges up off the floor, then leaves toward the camera */}
      {ms >= bandMs && leave < 1 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, opacity: 1 - leave, transformOrigin: `${S.cx}px ${S.bandY + S.bandH / 2}px`,
          transform: `${z(900 * leave)}rotateX(${lerp(-88, 0, hinge)}deg)` }}>
          <Wristband tFig={t450} />
        </div>
      ) : null}
      {/* 30 hospitals spring up in offset rows on a ground slab */}
      {ms >= t30 ? (
        <>
          <Puck x={S.cx} y={S.slabY} w={800} h={130} d={80} r={28} front={G_WHITE} side="#8f8f8f"
            style={{ transform: `translateY(${lerp(500, 0, Math.min(1, sp(t30 - 200, 13, 130)))}px)` }}>
            <Print t={tA}><div style={line(52, COLORS.ink)}>US · Canada · Europe</div></Print>
          </Puck>
          {Array.from({ length: 30 }, (_, i) => {
            const [x, y] = SPOTS[i];
            const p = sp(t30 + Math.hypot(x - S.cx, (y - 865) * 1.4) * 0.9, 10, 200);
            if (p <= 0) return null;
            return (
              <div key={i} style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${x}px ${y + 48}px`,
                transform: `${z(lerp(-300, 0, Math.min(1, p)))}translateY(${lerp(120, 0, Math.min(1, p))}px) scale(${Math.max(0.01, p)})` }}>
                <Hospital id={`ab-h${i}`} x={x} y={y} />
              </div>
            );
          })}
          <Centre y={S.labelY} z={z(40)}><WType text="30+ hospitals" t={tH} size={96} color={COLORS.paper} /></Centre>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S4 TURNTABLE (red). Settled: the turntable with Amulet 360 in front, 2021 behind (hero) · the base face.
// The two Amulets stand on an orbit (radius R) above the base; the face content rides the turn (front side = 360).
// Red world: emphasis in ink/white (S7).
// ══════════════════════════════════════════════════════════════════════════
export const TURN = { x: 540, baseY: 1200, baseW: 700, baseH: 196, R: 170, s360: 1.5, s21: 1.25 };
export const TURN_CAM = { start: { y: -80 }, push: { z: 150, y: -110 }, back: { z: 0, y: -80 } };

export const Turntable: React.FC<Win & { dropMs: number; amulet: Cued; dec: Cued; first: Cued; y2021: Cued; backMs: number }> = ({
  from, to, dropMs, amulet, dec, first, y2021, backMs,
}) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const T = TURN;
  const tLand = dropMs + 380;
  const tName = at(amulet, 17610, from, tLand + 500);
  const tDate = at(dec, 18960, from, tName + 600);
  const tFirst = at(first, 20400, from);
  const tConf = backMs + 420; //                             "More conformable lobe" prints once the 360 is back in front
  const t21 = at(y2021, 21820, from, tFirst + 900);
  if (ms > to + 320) return null;
  const nd = drop(dropMs, 1000, 380);
  const flip0 = Math.min(1, sp(tLand + 60, 12, 140)); //   the blank ink face flips to the approval
  const turn = Math.min(1.04, sp(tFirst, 12, 120)) + Math.min(1.04, sp(backMs, 12, 120)); // 0 → 1 → 2 (half turns)
  const a = turn * Math.PI; //                             the 360 sits at angle a, the 2021 Amulet at a + π
  const baseTop = T.baseY - T.baseH / 2;
  const seat = (ang: number) => ({ x: T.x + Math.sin(ang) * T.R, zz: Math.cos(ang) * T.R });
  const s360 = seat(a), s21 = seat(a + Math.PI);
  const faceDeg = turn * 180; //                           the face turns with the table
  const showBack = Math.round(turn) % 2 === 1;
  const faceRot = faceDeg - Math.round(turn) * 180;
  const face360 = (
    <Stack gap={6}>
      <Print t={tName}><div style={line(66, COLORS.ink)}>Amulet 360</div></Print>
      <div style={{ display: "flex", gap: 12 }}>
        <div style={line(34, COLORS.ink)}>FDA approved</div>
        <Print t={tDate}><div style={line(34, GREY_TXT)}>· Dec 1, 2026</div></Print>
      </div>
      <Print t={tConf}><div style={line(34, COLORS.ink)}>More conformable lobe</div></Print>
    </Stack>
  );
  const face21 = (
    <Stack gap={6}>
      <Print t={t21}><div style={line(66, COLORS.ink)}>2021</div></Print>
      <div style={line(40, COLORS.ink)}>First US Amulet</div>
    </Stack>
  );
  const devices = [
    { key: "360", ...s360, el: nd.on ? (
      <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${s360.x}px ${baseTop}px`, transform: `translateY(${nd.dy}px) scale(${nd.sx}, ${nd.sy})` }}>
        <Amulet x={s360.x} base={baseTop} s={T.s360} />
      </div>) : null },
    { key: "21", ...s21, el: ms >= tFirst ? <Amulet x={s21.x} base={baseTop} old s={T.s21} /> : null },
  ].sort((p, q) => p.zz - q.zz);
  const pcy = baseTop - 42;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Shadow x={T.x} y={T.baseY + T.baseH / 2 - 14} w={760} />
      <div style={{ ...p3, position: "absolute", inset: 0, }}>
        <div style={{ ...abs(T.x - 320, pcy - 64), width: 640, height: 128, borderRadius: "50%", background: "linear-gradient(180deg,#f4f4f4,#d4d4d4)", boxShadow: "0 18px 0 #7d7d7d" }} />
        {Array.from({ length: 12 }, (_, i) => { const g = a + (i * Math.PI) / 6; if (Math.cos(g) < 0.05) return null;
          return <div key={i} style={{ ...abs(T.x + Math.sin(g) * 296 - 5, pcy + Math.cos(g) * 54 + 12), width: 10, height: 10, borderRadius: "50%", background: "#9a9a9a" }} />; })}
        <div style={{ ...abs(T.x - 22, pcy - 9), width: 44, height: 18, borderRadius: "50%", background: G_INK }} />
      </div>
      <Puck x={T.x} y={T.baseY} w={T.baseW} h={T.baseH} d={140} r={T.baseH / 2} front={G_INK} side="#151515">
        <div style={{ position: "absolute", inset: 0, perspective: 900 }}>
          <div style={{ position: "absolute", inset: 0, transform: `rotateY(${faceRot}deg)` }}>
            <div style={{ position: "absolute", inset: 0, borderRadius: T.baseH / 2, display: "flex", alignItems: "center", justifyContent: "center",
              background: flip0 < 0.5 ? G_INK : G_WHITE, transform: `rotateX(${flip0 < 0.5 ? flip0 * 180 : (flip0 - 1) * 180}deg)` }}>
              {flip0 < 0.5 ? null : showBack ? face21 : face360}
            </div>
          </div>
        </div>
      </Puck>
      {devices.map((d) => (
        <div key={d.key} style={{ ...p3, position: "absolute", inset: 0, transform: z(d.zz + 20) || undefined, opacity: Math.max(0, Math.min(1, (d.zz + 0.92 * T.R) / (0.25 * T.R))) }}>{d.el}</div>
      ))}
      <Scatter x={T.x} y={baseTop} t={tLand} seed={3} n={6} color={COLORS.paper} zz={200} />
    </AbsoluteFill>
  );
};
