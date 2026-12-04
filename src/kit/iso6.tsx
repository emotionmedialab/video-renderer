// ─────────────────────────────────────────────────────────────────────────
// KIT · iso6 — Isomorphic Labs long-form, chunk 6 (2:25–end).
//  S22 Tunnel   (red)   — a HUMAN TRIALS tunnel lands on a rail; the AI-designed molecule rolls into its mouth; an
//                         ordinary one rolls in beside it on "any other": the same trials.
//  S23 NowLater (ink)   — callback to the S15 deal: a PARTNER DEALS puck lands; a red MODEST CASH · NOW coin thumps on;
//                         a LARGE CEILINGS · LATER balloon rises off it.
//  S24 Question (paper) — a big ? block drops; coins fly at it and bounce off ("no funding round can answer"); an
//                         ISOMORPHIC column lifts the ? up; a DRUGS USUALLY column (no number) rises beside it.
//  S25 Canyon   (ink)   — callback to the S3 canyon, the SAME seats (K2): $5B stack | canyon | 0 ring. A FIRST HUMAN
//                         TRIAL pedestal springs up on the far side, WHO RUNS IT? prints; the camera flies across the
//                         canyon to it, then back to the $5B stack on "near side".
// Claim limits: no typical success-rate number; the $5B is the raise, nothing more.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label, line } from "./inovio";
import { Print } from "./ryb1b";
import { useP3, useZ } from "./camera";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_INK, G_STONE, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, shadow } from "./summit1";
import { Bundle, GAP, SPLIT, ZeroRing } from "./iso1";
import { Balloon } from "./iso4";
import { Molecule } from "./iso5";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

// ══════════════════════════════════════════════════════════════════════════
// S22 (red) — "An AI-designed molecule faces the same trials as any other drug."
// Settled: both molecules in the mouth of the HUMAN TRIALS tunnel (hero) / AI-DESIGNED · ANY OTHER DRUG on the rail.
// ══════════════════════════════════════════════════════════════════════════
export const TUN = { x: 960, floor: 800, w: 820, h: 520, mouthW: 560, mouthH: 380, mx: [850, 1070], railW: 1500, railY: 830 };

export const Tunnel: React.FC<Win & { tunnel: Cued; ai: Cued; other: Cued }> = ({ from, to, tunnel, ai, other }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const drop = useDropX();
  const tT = at(tunnel, 145100, from);
  const tA = at(ai, 146070, from, tT + 500);
  const tO = at(other, 147840, from, tA + 800);
  if (ms < from || ms > to + 320) return null;

  const T = drop(tT, 600, 400);
  const roll = (t: number, x0: number, x1: number) => {
    const p = EASE(k(t, 700));
    return { p, x: lerp(x0, x1, p), rot: ((x1 - x0) * p) / 1.6 };
  };
  const A = roll(tA, -200, TUN.mx[0]);
  const O = roll(tO, 2120, TUN.mx[1]);
  const top = TUN.floor - TUN.h;
  const mol = (R: { p: number; x: number; rot: number }, id: string) =>
    R.p > 0 ? (
      <div style={{ position: "absolute", inset: 0, ...p3, transform: z(190) || undefined }}>
        <Molecule x={R.x} y={TUN.floor - 120} s={0.95} rot={R.rot} atom="#e9e9e9" id={id} />
      </div>
    ) : null;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the rail, the two names printed on its face (AI-DESIGNED appears with its molecule, ANY OTHER DRUG with its) */}
      <Puck x={960} y={TUN.railY} w={TUN.railW} h={60} d={160} r={20} front={G_INK} side="#151515">
        <div style={{ position: "relative", width: TUN.railW, height: 60 }}>
          {A.p > 0.6 ? <div style={{ ...abs(TUN.mx[0] - (960 - TUN.railW / 2) - 260, 14), width: 260, textAlign: "right", ...label(COLORS.paper, 26) }}>AI-DESIGNED</div> : null}
          {O.p > 0.6 ? <div style={{ ...abs(TUN.mx[1] - (960 - TUN.railW / 2), 14), width: 300, textAlign: "left", ...label(COLORS.paper, 26) }}>ANY OTHER DRUG</div> : null}
        </div>
      </Puck>
      {/* the tunnel: a white arch block with a dark mouth, HUMAN TRIALS across its top */}
      {T.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${TUN.x}px ${TUN.floor}px`, transform: `translateY(${T.dy}px) scale(${T.sx}, ${T.sy})` }}>
          <Puck x={TUN.x} y={TUN.floor - TUN.h / 2} w={TUN.w} h={TUN.h} d={300} r={60} front={G_WHITE} side="#8f8f8f" clip>
            <div style={{ position: "absolute", left: (TUN.w - TUN.mouthW) / 2, bottom: 0, width: TUN.mouthW, height: TUN.mouthH,
              borderRadius: `${TUN.mouthW / 2}px ${TUN.mouthW / 2}px 0 0`, background: "radial-gradient(ellipse at 50% 100%, #000 0%, #1a1a1a 60%, #3a3a3a 100%)" }} />
            <div style={{ position: "absolute", left: 0, right: 0, top: 30, textAlign: "center", ...label(COLORS.ink, 46) }}>HUMAN TRIALS</div>
          </Puck>
        </div>
      ) : null}
      <div style={{ ...abs(0, top) }} />
      {mol(A, "ai")}
      {mol(O, "ot")}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S23 (ink) — "And the partner deals price that in: modest cash now, large ceilings later."
// Settled: the LARGE CEILINGS · LATER balloon (hero) / the red MODEST CASH · NOW coin / the PARTNER DEALS puck.
// ══════════════════════════════════════════════════════════════════════════
export const NL = { x: 960, floor: 880, puckW: 340, puckH: 120, cashW: 300, cashH: 96, r: 175, by: 330 };

export const NowLater: React.FC<Win & { deals: Cued; cash: Cued; later: Cued }> = ({ from, to, deals, cash, later }) => {
  const ms = useMs();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tD = at(deals, 149650, from);
  const tC = at(cash, 151450, from, tD + 900);
  const tL = at(later, 152820, from, tC + 800);
  if (ms < from || ms > to + 320) return null;

  const P = drop(tD, 600, 400);
  const C = drop(tC - 360, 700, 360);
  const b = ms < tL ? 0 : sp(tL, 12, 110, 0.9);
  const cashTop = NL.floor - NL.puckH - NL.cashH;
  const y = lerp(cashTop - NL.r * 0.3, NL.by, b);
  const s = lerp(0.3, 1, clamp01(b * 1.6));
  const bottom = y + NL.r * s + 18 * s;
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {P.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${NL.x}px ${NL.floor}px`, transform: `${z(20)}translateY(${P.dy}px) scale(${P.sx}, ${P.sy})` }}>
          <div style={shadow(NL.x, NL.floor + 4, NL.puckW * 1.1, 0.4)} />
          <Puck x={NL.x} y={NL.floor - NL.puckH / 2} w={NL.puckW} h={NL.puckH} d={160} r={56} front={G_WHITE} side="#9a9a9a">
            <div style={label(COLORS.ink, 36)}>PARTNER DEALS</div>
          </Puck>
        </div>
      ) : null}
      {C.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${NL.x}px ${NL.floor - NL.puckH}px`, transform: `${z(40)}translateY(${C.dy}px) scale(${C.sx}, ${C.sy})` }}>
          <Puck x={NL.x} y={cashTop + NL.cashH / 2} w={NL.cashW} h={NL.cashH} d={60} r={48} front={G_RED} side="#9e1119">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1, gap: 4 }}>
              <div style={label(COLORS.paper, 30)}>MODEST CASH</div>
              <div style={label("rgba(255,255,255,0.8)", 20)}>NOW</div>
            </div>
          </Puck>
        </div>
      ) : null}
      {C.on ? <Scatter x={NL.x} y={cashTop + NL.cashH} t={tC} seed={71} n={5} color="#F4212D" zz={70} /> : null}
      {b > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(70) || undefined }}>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <path d={`M${NL.x} ${bottom} Q ${NL.x + 14} ${(bottom + cashTop) / 2} ${NL.x} ${cashTop}`} fill="none" stroke="#d9d9d9" strokeWidth={4} />
          </svg>
          <Balloon x={NL.x} y={y} r={NL.r} s={s} up="CEILINGS" top="LARGE" bottom="LATER" id="nl" />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S24 (paper §question) — "That leaves one question no funding round can answer. When Isomorphic's molecules reach
// people, will they succeed more often than drugs usually do?"
// Settled: the ? on top of the ISOMORPHIC column (hero) / the DRUGS USUALLY column beside it (no number).
// ══════════════════════════════════════════════════════════════════════════
export const QU = { qx: 1140, floor: 860, qw: 300, qh: 300, colW: 300, colH: 300, refX: 740, refH: 520 };

export const Question: React.FC<Win & { q: Cued; coins: Cued; iso: Cued; usual: Cued }> = ({ from, to, q, coins, iso, usual }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tQ = at(q, 155140, from);
  const tC = at(coins, 155920, from, tQ + 600);
  const tI = at(iso, 158130, from, tC + 1200);
  const tU = at(usual, 162030, from, tI + 1500);
  if (ms < from || ms > to + 320) return null;

  const Q = drop(tQ - 360, 700, 360);
  const lift = ms < tI ? 0 : sp(tI, 12, 140, 0.8); //    the ISOMORPHIC column rises out of the floor and lifts the ?
  const colH = QU.colH * lift;
  const qBottom = QU.floor - colH;
  const ref = ms < tU ? 0 : sp(tU, 12, 140, 0.8);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the floor slab the columns rise out of */}
      <Puck x={960} y={QU.floor + 40} w={1300} h={80} d={200} r={24} front={G_STONE} side="#8a8a8a" />

      {/* the DRUGS USUALLY reference column: a known height, no number on it */}
      {ref > 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(10) || undefined }}>
          <Puck x={QU.refX} y={QU.floor - (QU.refH * ref) / 2} w={QU.colW} h={QU.refH * ref} d={160} r={30} front={G_INK} side="#151515" clip>
            <div style={{ position: "absolute", top: 34, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={label(COLORS.paper, 34)}>DRUGS</div>
              <div style={label(COLORS.paper, 34)}>USUALLY</div>
            </div>
          </Puck>
        </div>
      ) : null}

      {/* the ISOMORPHIC column */}
      {lift > 0.01 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(10) || undefined }}>
          <Puck x={QU.qx} y={QU.floor - colH / 2} w={QU.colW} h={colH} d={160} r={30} front={G_STONE} side="#8a8a8a" clip>
            <div style={{ position: "absolute", top: 30, left: 0, right: 0, textAlign: "center", ...label(COLORS.ink, 34) }}>ISOMORPHIC</div>
          </Puck>
        </div>
      ) : null}

      {/* the ? block */}
      {Q.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${QU.qx}px ${qBottom}px`, transform: `${z(20)}translateY(${Q.dy}px) scale(${Q.sx}, ${Q.sy})` }}>
          <div style={shadow(QU.qx, qBottom + 4, QU.qw * 1.1, 0.25)} />
          <Puck x={QU.qx} y={qBottom - QU.qh / 2} w={QU.qw} h={QU.qh} d={200} r={60} front={G_RED} side="#9e1119">
            <div style={line(230, COLORS.paper)}>?</div>
          </Puck>
        </div>
      ) : null}

      {/* coins fly in from the left, hit the ? and bounce off back into depth (one action, staggered) */}
      {[0, 1, 2].map((i) => {
        const t0 = tC + i * 120;
        const p = k(t0, 700);
        if (p <= 0 || p >= 1) return null;
        const hit = 0.45;
        const qLeft = QU.qx - QU.qw / 2 - 50;
        const y0 = qBottom - QU.qh / 2 - 60 + i * 60;
        const x = p < hit ? lerp(-150, qLeft, EASE(p / hit)) : lerp(qLeft, qLeft - 380, (p - hit) / (1 - hit));
        const y = p < hit ? y0 : y0 + 500 * Math.pow((p - hit) / (1 - hit), 2) - 140 * Math.sin(Math.PI * (p - hit) / (1 - hit));
        const zz = p < hit ? 40 : lerp(40, -900, (p - hit) / (1 - hit));
        return (
          <div key={i} style={{ ...abs(x - 50, y - 50), width: 100, height: 100, borderRadius: "50%", transform: `translateZ(${zz}px) rotate(${p * 540}deg)`,
            background: "radial-gradient(circle at 35% 30%, #fff 0%, #e2e2e2 55%, #9a9a9a 100%)", boxShadow: "0 6px 12px rgba(0,0,0,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center", ...label(COLORS.ink, 40) }}>$</div>
        );
      })}
      {ms >= tC ? <Scatter x={QU.qx - QU.qw / 2} y={qBottom - QU.qh / 2} t={tC + 315} seed={81} n={6} color={COLORS.ink} zz={80} /> : null}
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════════════════
// S25 (ink) — "The first clue will be its first drug in a human trial, and who runs it. Until then, every dollar
// raised sits on the near side of that answer."
// The S3 canyon at its S3 seats (split open): RAISED $5B stack | canyon | IN HUMAN TRIALS 0 ring. Settled (end): the camera
// on the $5B stack, the canyon beside it (hero) / the far pedestal FIRST HUMAN TRIAL · WHO RUNS IT?
// ══════════════════════════════════════════════════════════════════════════
export const CAN = { pedX: 1830, pedW: 250, pedH: 170 };
const stackY = (i: number) => GAP.floor - GAP.bh / 2 - 4 - i * GAP.step;

export const Canyon: React.FC<Win & { ped: Cued; who: Cued }> = ({ from, to, ped, who }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const tP = at(ped, 165470, from);
  const tW = at(who, 167510, from, tP + 800);
  if (ms < from || ms > to + 320) return null;

  const rise = EASE(k(from, 600)); //                      the two halves rise from depth, already apart (the S3 end state)
  const dx = SPLIT.shift;
  const halfW = GAP.slabW / 2;
  const pedP = ms < tP ? 0 : sp(tP, 10, 170, 0.7);
  const half = (side: -1 | 1) => (
    <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateX(${side * dx}px)` }}>
      <Puck x={960 + side * halfW / 2} y={GAP.floor + GAP.slabH / 2} w={halfW - 4} h={GAP.slabH} d={180} r={40} front={G_STONE} side="#9a9a9a">
        <div style={label(COLORS.ink, 40)}>{side < 0 ? "RAISED" : "IN HUMAN TRIALS"}</div>
      </Puck>
      {side < 0 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(30) || undefined }}>
          <div style={shadow(GAP.stackX, GAP.floor - 2, GAP.bw * 1.05, 0.4)} />
          {Array.from({ length: GAP.n }, (_, i) => (
            <Bundle key={i} x={GAP.stackX} y={stackY(i)} w={GAP.bw} h={GAP.bh} tone="white">
              {i === GAP.n - 1 ? <div style={line(66, COLORS.ink)}>$5B</div> : <div style={label("rgba(0,0,0,0.45)", 24)}>$1B</div>}
            </Bundle>
          ))}
        </div>
      ) : (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: z(30) || undefined }}>
          <div style={shadow(GAP.ringX, GAP.floor - 2, GAP.ringR * 1.6, 0.4)} />
          <ZeroRing x={GAP.ringX} y={GAP.floor - GAP.ringR} r={GAP.ringR} hole={COLORS.ink} />
        </div>
      )}
    </div>
  );
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      <div style={{ position: "absolute", inset: 0, ...p3, transform: `translateZ(${lerp(-1600, 0, rise)}px)`, opacity: clamp01(rise * 2) }}>
        <div style={{ ...abs(960 - dx + 4, GAP.floor - 6), width: dx * 2 - 8, height: 1080 - GAP.floor + 6,
          background: "linear-gradient(180deg, #2a0306 0%, #000 70%)", borderRadius: "18px 18px 0 0" }} />
        {half(-1)}
        {half(1)}
        {/* the far side's empty slot: a pedestal springs up beside the 0 ring */}
        {pedP > 0 ? (
          <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${CAN.pedX}px ${GAP.floor}px`, transform: `${z(40)}scale(${pedP})` }}>
            <Puck x={CAN.pedX} y={GAP.floor - CAN.pedH / 2} w={CAN.pedW} h={CAN.pedH} d={160} r={30} front={G_RED} side="#9e1119">
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={label(COLORS.paper, 24)}>FIRST HUMAN</div>
                <div style={label(COLORS.paper, 24)}>TRIAL</div>
                <div style={{ height: 26 }}>{ms >= tW ? <Print t={tW}><div style={label("rgba(255,255,255,0.85)", 20)}>WHO RUNS IT?</div></Print> : null}</div>
              </div>
            </Puck>
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
