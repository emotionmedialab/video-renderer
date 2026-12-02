// ─────────────────────────────────────────────────────────────────────────
// KIT · shio1 — Shionogi × F2G REEL (9:16), chunk 1, 2026-12-02. House style 11-16 (MOTION-RULES §0).
//  S1 tower (red)   "$800 million upfront… $1.55 billion in total." → an ink $800M block falls and squashes on the
//                    floor; on "$1.55" a white section grows up out of its top while the camera pulls back; UP TO
//                    $1.55B / IN TOTAL lands above the whole tower. Heights are to scale (800 : 750).
//  S2 buy (ink)     "Shionogi just agreed to buy UK biotech F2G, for full control of a late-stage antifungal called
//                    olorofim." → the SHIONOGI slab drops in; the F2G pod rises on its UK plinth; on "full control" the
//                    pod is pulled up and seats flush under the slab (camera cranes with it); on "antifungal" a capsule
//                    slides out of the pod toward the camera and OLOROFIM prints on it (camera pushes in).
//  S3 target (paper) "Its global Phase 3 OASIS trial hit its primary endpoint in invasive aspergillosis." → a target
//                    board rises on its stand; on "hit" a dart flies from the camera into the bull (camera follows);
//                    PRIMARY ENDPOINT prints over the board; the plate reads PHASE 3 · OASIS / INVASIVE ASPERGILLOSIS.
// Canvas 1080×1920; chrome band 0–112; key content above y 1632.
// On-screen limits (FACTS.md): $800M upfront · UP TO $1.55B (a ceiling) · agreed, not closed · OASIS met its primary
// endpoint (non-inferiority: never "beat") · olorofim is oral and unapproved.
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
import { G_RED, WType } from "./summit1";
import { LineDrop } from "./jnjtype";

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

// ══════════════════════════════════════════════════════════════════════════
// The deal TOWER (S1; called back in S4 on the same seats: MOTION-RULES K2). 1,000px = $1.55B.
// ══════════════════════════════════════════════════════════════════════════
const PX = 1000 / 1550;
export const TOWER = { x: 540, floor: 1500, w: 520, d: 120, base: 800 * PX, h150: 150 * PX, h600: 600 * PX };
export const TOP_Y = TOWER.floor - TOWER.base - TOWER.h150 - TOWER.h600; // ≈ 500
export const TOWER_CAM = { close: { z: 420, y: -260 }, wide: { z: 0, y: 40 } };

export const BaseBlock: React.FC<{ front: string; side: string; ink: string; tFig: number; tUp: number }> = ({ front, side, ink, tFig, tUp }) => {
  const T = TOWER;
  return (
    <Puck x={T.x} y={T.floor - T.base / 2} w={T.w} h={T.base} d={T.d} r={44} front={front} side={side}>
      <Stack gap={4}>
        <WType text="$800M" t={tFig} size={118} color={ink} />
        <Print t={tUp}><div style={line(52, ink)}>upfront</div></Print>
      </Stack>
    </Puck>
  );
};

export const Tower: React.FC<Win & { fig: Cued; up: Cued; total: Cued; billion: Cued }> = ({ from, to, fig, up, total, billion }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const T = TOWER;
  const tF = at(fig, 100, from);
  const tU = at(up, 1680, from);
  const tG = at(total, 2862, from, tU + 600); //            the white section grows on "$1.55"
  const tL = at(billion, 3880, from, tG + 500); //          UP TO $750M prints on the white section on "billion" (F6: holds ≥1s before the wipe)
  if (ms > to + 320) return null;
  const bd = drop(-300, 1300, 400); //                       the block is already falling on frame 0: it lands on "$800"
  const grow = Math.max(0, sp(tG, 12, 120));
  const hTop = (T.h150 + T.h600) * grow;
  const baseTop = T.floor - T.base;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Shadow x={T.x} y={T.floor - 16} w={700} />
      {bd.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.x}px ${T.floor}px`, transform: `translateY(${bd.dy}px) scale(${bd.sx}, ${bd.sy})` }}>
          <BaseBlock front={G_INK} side="#151515" ink={COLORS.paper} tFig={tF} tUp={tU} />
          {hTop > 2 ? (
            <Puck x={T.x} y={baseTop - hTop / 2 + 2} w={T.w} h={hTop + 4} d={T.d} r={44} front={G_WHITE} side="#a9a9a9">
              <Print t={tL}><Stack gap={0}><div style={line(40, "#555")}>up to</div><div style={line(96, COLORS.ink)}>$750M</div><div style={line(34, "#555")}>on milestones</div></Stack></Print>
            </Puck>
          ) : null}
        </div>
      ) : null}
      <Centre y={TOP_Y - 330} z={z(T.d / 2 + 20)}>
        <Stack gap={0}>
          <LineDrop text="up to" t={tG + 380} size={60} color={COLORS.paper} />
          <WType text="$1.55B" t={tG + 380} size={150} color={COLORS.paper} />
          <LineDrop text="in total" t={tG + 380} size={56} color={COLORS.paper} />
        </Stack>
      </Centre>
      <Scatter x={T.x} y={T.floor} t={tF} seed={2} n={6} color={COLORS.paper} zz={T.d} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S2 BUY (ink). Settled: SHIONOGI slab with the F2G pod seated under it · the OLOROFIM capsule (hero, its one red half).
// ══════════════════════════════════════════════════════════════════════════
export const BUY = { x: 540, slabY: 330, slabW: 640, slabH: 170, podD: 300, podY: 1180, plinthY: 1420, seatY: 330 + 85 + 40 + 150 }; // 40px air between slab, pod and bottle (Nel, 12-02)
export const BUY_CAM = { crane: { y: 160, z: 60 }, push: { y: 80, z: 110 } };

/** the drug's pill bottle (centre x, bottom y): a white body with the name printed on it and a coloured cap */
export const BOTTLE = { w: 330, h: 330, capW: 240, capH: 96 };
export const Bottle: React.FC<{ x: number; base: number; cap: string; capSide: string; name: string; tName: number; s?: number }> = ({
  x, base, cap, capSide, name, tName, s = 1,
}) => {
  const p3 = useP3();
  const B = BOTTLE;
  return (
    <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${x}px ${base}px`, transform: s !== 1 ? `scale(${s})` : undefined }}>
      <Puck x={x} y={base - B.h / 2} w={B.w} h={B.h} d={150} r={60} front={G_WHITE} side="#a9a9a9">
        <Print t={tName}><div style={line(54, COLORS.ink)}>{name}</div></Print>
      </Puck>
      <Puck x={x} y={base - B.h - 14} w={B.capW - 40} h={30} d={110} r={12} front={G_GREY} side="#6a6a6a" />
      <Puck x={x} y={base - B.h - 26 - B.capH / 2} w={B.capW} h={B.capH} d={130} r={26} front={cap} side={capSide} />
    </div>
  );
};
export const BOTTLE_TOP = BOTTLE.h + 26 + BOTTLE.capH; //    base → top of the cap
const BOT_BASE = BUY.seatY + BUY.podD / 2 + 40 + BOTTLE_TOP; //  the bottle hangs under the seated pod with 40px air

export const Buy: React.FC<Win & { shio: Cued; uk: Cued; f2g: Cued; control: Cued; anti: Cued; nameMs: number }> = ({ from, to, shio, uk, f2g, control, anti, nameMs }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const drop = useDropX();
  const B = BUY;
  const tS = at(shio, 5733, from);
  const tUk = at(uk, 7280, from, tS + 700);
  const tF = at(f2g, 8530, from, tUk + 500);
  const tC = at(control, 9970, from, tF + 600); //           the pod seats under the slab on "control"
  const tA = at(anti, 11470, from, tC + 800); //             the capsule slides out on "antifungal"
  const tN = Math.max(nameMs, tA + 300);
  if (ms > to + 320) return null;
  const sd = drop(tS - 380, 900, 380); //                     the slab LANDS on "Shionogi"
  const rise = sp(tUk, 12, 120);
  const pull = sp(tC - 450, 13, 110, 0.9); //                 the pull leads "control" so the seat lands on it
  const podY = lerp(B.podY, B.seatY, pull);
  const cap = sp(tA, 12, 110);
  const capZ = lerp(-400, 40, Math.min(1, cap));
  const capY = lerp(B.seatY, BOT_BASE, Math.min(1, cap));
  const seatT = tC - 450 + 380;
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      {/* the UK plinth + the F2G pod, rising from below the frame */}
      {ms >= tUk ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(900, 0, rise)}px)` }}>
          {pull < 0.98 ? (
            <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${900 * pull}px)` }}>
              {/* the plinth retires: it sinks away as the pod is pulled up (rides the pull, one move) */}
              <Puck x={B.x} y={B.plinthY} w={420} h={110} d={90} r={36} front={G_GREY} side="#5a5a5a">
                <div style={line(44, COLORS.ink)}>UK biotech</div>
              </Puck>
            </div>
          ) : null}
          <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${podY - B.podY}px)` }}>
            <Puck x={B.x} y={B.podY} w={B.podD} h={B.podD} d={110} r="50%" front={G_WHITE} side="#9c9c9c">
              <WType text="F2G" t={tF} size={110} color={COLORS.ink} />
            </Puck>
          </div>
        </div>
      ) : null}
      {/* the bottle: drops out of the seated pod, comes forward and hangs flush under it */}
      {ms >= tA ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(capZ)}translateY(${capY - BOT_BASE}px)` }}>
          <Bottle x={B.x} base={BOT_BASE} cap={G_RED} capSide="#8f0e15" name="olorofim" tName={tN} />
        </div>
      ) : null}
      {/* the SHIONOGI slab */}
      {sd.on ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${B.x}px ${B.slabY + B.slabH / 2}px`,
          transform: `${z(70)}translateY(${sd.dy}px) scale(${sd.sx}, ${sd.sy})` }}>
          <Puck x={B.x} y={B.slabY} w={B.slabW} h={B.slabH} d={100} r={B.slabH / 2} front={G_WHITE} side="#9c9c9c">
            <div style={line(84, COLORS.ink)}>shionogi</div>
          </Puck>
        </div>
      ) : null}
      <Scatter x={B.x} y={B.slabY + B.slabH / 2} t={seatT} seed={4} n={6} color={COLORS.paper} zz={140} />
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S3 TARGET (paper). Settled: the target board with the dart in its red bull (hero) · PRIMARY ENDPOINT · the trial plate.
// ══════════════════════════════════════════════════════════════════════════
export const TGT = { x: 540, y: 830, D: 620, plateY: 1400, labelY: 400 };
export const TGT_CAM = { push: { z: 200, y: 60 } };
const RINGS: [number, string, string][] = [[1, G_INK, "#151515"], [0.74, G_WHITE, "#a9a9a9"], [0.5, G_GREY, "#5a5a5a"], [0.26, G_RED, "#8f0e15"]];

export const Target: React.FC<Win & { its: Cued; phase: Cued; hit: Cued; primary: Cued; invasive: Cued }> = ({ from, to, its, phase, hit, primary, invasive }) => {
  const ms = useMs();
  const p3 = useP3();
  const z = useZ();
  const sp = useSpringX();
  const k = useK();
  const T = TGT;
  const tI = at(its, 13752, from);
  const tP = at(phase, 14310, from, tI + 400);
  const tH = at(hit, 15740, from, tP + 800); //               the dart lands ON "hit": its flight leads the word
  const tE = at(primary, 16300, from, tH + 400);
  const tV = at(invasive, 17490, from, tE + 600);
  if (ms > to + 320) return null;
  const rise = sp(tI, 12, 110);
  const fly = EASE(k(tH - 420, 420)); //                      420ms from the camera plane into the bull
  const landed = ms >= tH;
  const wob = landed ? Math.sin(((ms - tH) / 1000) * 2 * Math.PI * 6) * 9 * Math.max(0, 1 - (ms - tH) / 500) : 0; // stops in 0.5s
  const thump = landed ? Math.max(0, 1 - sp(tH, 8, 220, 0.6)) * -14 : 0; //   the board takes the hit (surface, not frame)
  return (
    <AbsoluteFill style={{ ...p3, opacity: fadeOut(ms, to + 300) }}>
      <Centre y={T.labelY - 70} z={z(40)}>
        <Print t={tE}><div style={line(64, COLORS.ink)}>primary endpoint</div></Print>
      </Centre>
      <div style={{ ...p3, position: "absolute", inset: 0, transform: `translateY(${lerp(1100, 0, rise)}px)` }}>
        {/* stand: post + foot, then the plate */}
        <Puck x={T.x} y={(T.y + T.plateY) / 2} w={60} h={T.plateY - T.y} d={50} r={18} front={G_GREY} side="#5a5a5a" />
        <Puck x={T.x} y={T.plateY} w={760} h={190} d={90} r={40} front={G_INK} side="#151515">
          <Stack gap={8}>
            <Print t={tP}><div style={line(54, COLORS.paper)}>phase 3 · OASIS</div></Print>
            <Print t={tV}><div style={line(40, "#d9d9d9")}>invasive aspergillosis</div></Print>
          </Stack>
        </Puck>
        <div style={{ ...p3, position: "absolute", inset: 0, transform: `${z(10 + thump)}` }}>
          {RINGS.map(([s, f, sd], i) => (
            <div key={i} style={{ ...p3, position: "absolute", inset: 0, transform: z(i * 14) || undefined }}>
              <Puck x={T.x} y={T.y} w={T.D * s} h={T.D * s} d={i === 0 ? 70 : 14} r="50%" front={f} side={sd} />
            </div>
          ))}
        </div>
      </div>
      {/* the dart: from the camera plane into the bull, nose first; a short wobble on impact that stops */}
      {ms >= tH - 420 ? (
        <div style={{ ...p3, position: "absolute", inset: 0, transformOrigin: `${T.x}px ${T.y}px`,
          transform: `${z(lerp(1300, 110, fly) + thump)}translate(${lerp(60, 0, fly)}px, ${lerp(50, 0, fly)}px) rotate(${wob}deg)` }}>
          <Dart x={T.x} y={T.y} />
        </div>
      ) : null}
      <Scatter x={T.x} y={T.y} t={tH} seed={6} n={6} color={COLORS.ink} zz={130} />
    </AbsoluteFill>
  );
};

/** a dart stuck in the board, seen from the side: tip at (x, y), shaft and flights out toward the lower right */
const DART_A = 38; //                                         degrees below horizontal
const Dart: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <div style={{ position: "absolute", left: x, top: y - 18, width: 210, height: 36, transformOrigin: "0 50%", transform: `rotate(${DART_A}deg)` }}>
    <div style={{ position: "absolute", left: 0, top: 13, width: 40, height: 10, borderRadius: 5, background: "#8a8a8a" }} />
    <div style={{ position: "absolute", left: 30, top: 4, width: 90, height: 28, borderRadius: 14, background: G_INK }} />
    <div style={{ position: "absolute", left: 116, top: 12, width: 50, height: 12, borderRadius: 6, background: "#3b3b3b" }} />
    <div style={{ position: "absolute", left: 150, top: -24, width: 62, height: 84, background: "#a8a8a8", clipPath: "polygon(0 42%, 100% 0, 78% 50%, 100% 100%, 0 58%)" }} />
  </div>
);
