// ─────────────────────────────────────────────────────────────────────────
// KIT · iso4 — Isomorphic Labs long-form, chunk 4 (1:31–1:58, "The partners"). One ink block, one floor:
//  S14 the rail: the $5B block (NOV 2026) lands at the far end; on "partners" two partner pucks (LILLY, NOVARTIS)
//      drop at the JAN 2024 end, ahead of it; the camera pushes in on them ("they came first").
//  S15 the $5B block sinks away; a red $45M UP FRONT coin thumps onto LILLY; on "up to" a balloon (UP TO $1.7B)
//      rises off it on its string and the camera chases it up.
//  S16 the camera trucks to NOVARTIS; its $37.5M coin thumps; its smaller balloon (UP TO $1.2B) lowers in from
//      above until its string meets the coin; on "three" three +1 PROGRAM tags clip onto the string.
//  S17 the camera pulls back over both; a CEILINGS slab drops above them and both balloons rise and stop against it.
// Claim limits: milestones are UP TO and paid only if programs perform; no other figure.
// ─────────────────────────────────────────────────────────────────────────
import React from "react";
import { AbsoluteFill } from "remotion";
import { clamp01, COLORS, useMs } from "./core";
import { at, lerp, useK, type Cued, type Win } from "./elora";
import { EASE, fadeOut } from "./plusone";
import { label } from "./inovio";
import { useP3, useZ } from "./camera";
import { Scatter, useDropX, useSpringX } from "./v2style";
import { G_STONE, G_WHITE, Puck } from "./argenx1v2b";
import { G_RED, shadow } from "./summit1";

const abs = (left: number, top: number, extra: React.CSSProperties = {}): React.CSSProperties => ({ position: "absolute", left, top, ...extra });

export const DEAL = {
  floor: 900, railY: 935, railX: 960, railW: 1640,
  blockX: 1500, blockW: 280, blockH: 340,
  xs: [600, 1080], names: ["LILLY", "NOVARTIS"], puckW: 240, puckH: 110,
  cashW: 210, cashH: 80, cash: ["$45M", "$37.5M"],
  r: [170, 143], by: [360, 390], up: ["$1.7B", "$1.2B"], // balloon radius / resting centre (≈ area ∝ the ceiling)
  tagYs: [585, 635, 685], slabX: 840, slabW: 1320, slabH: 130, slabBottom: 160,
};
const cashTop = DEAL.floor - DEAL.puckH - DEAL.cashH; // where each string is tied

export const Balloon: React.FC<{ x: number; y: number; r: number; s: number; up: string; id: string; top?: string; bottom?: string }> = ({ x, y, r, s, up, id, top = "UP TO", bottom = "IN MILESTONES" }) => (
  <div style={{ ...abs(x - r, y - r), width: 2 * r, height: 2 * r, transform: `scale(${s})` }}>
    <svg width={2 * r} height={2 * r + 24} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id={`bl${id}`} cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#e6e6e6" /><stop offset="1" stopColor="#a9a9a9" /></radialGradient>
      </defs>
      <circle cx={r} cy={r} r={r} fill={`url(#bl${id})`} />
      <path d={`M${r - 14} ${2 * r + 18} L${r} ${2 * r - 4} L${r + 14} ${2 * r + 18} Z`} fill="#bdbdbd" />
    </svg>
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
      <div style={label(COLORS.ink, r * 0.15)}>{top}</div>
      <div style={{ ...label(COLORS.ink, r * 0.4), letterSpacing: 0 }}>{up}</div>
      <div style={label(COLORS.ink, r * 0.13)}>{bottom}</div>
    </div>
  </div>
);

export const Deals: React.FC<Win & {
  then: Cued; partners: Cued; lilly: Cued; c1: Cued; b1: Cued; c2: Cued; b2: Cued; three: Cued; ceil: Cued; paid: Cued;
}> = ({ from, to, then, partners, lilly, c1, b1, c2, b2, three, ceil, paid }) => {
  const ms = useMs();
  const k = useK();
  const z = useZ();
  const p3 = useP3();
  const sp = useSpringX();
  const drop = useDropX();
  const tT = at(then, 91150, from);
  const tP = at(partners, 92390, from, tT + 600);
  const tL = at(lilly, 94200, from, tP + 1200);
  const tC = [at(c1, 97050, from, tL + 1200), at(c2, 104350, from, tL + 8000)];
  const tB = [at(b1, 99270, from, tC[0] + 900), at(b2, 106700, from, tC[1] + 900)];
  const t3 = at(three, 111680, from, tB[1] + 2000);
  const tCe = at(ceil, 114860, from, t3 + 1500);
  const tUp = at(paid, 115250, from, tCe + 380);
  if (ms < from || ms > to + 320) return null;

  const blockIn = drop(tT, 500, 400);
  const sink = EASE(k(tL, 500)); //                      the $5B block retires back into depth
  const press = ms < tUp ? 0 : sp(tUp, 11, 170, 0.7); //    both balloons rise to the ceiling and stop
  const slab = drop(tCe - 360, 700, 360);
  return (
    <AbsoluteFill style={{ opacity: fadeOut(ms, to + 300), ...p3 }}>
      {/* the rail: the floor everything sits on; JAN 2024 is printed on its face under the partner pucks */}
      <Puck x={DEAL.railX} y={DEAL.railY} w={DEAL.railW} h={70} d={160} r={20} front={G_STONE} side="#7d7d7d">
        <div style={{ position: "relative", width: DEAL.railW, height: 70 }}>
          <div style={{ ...abs((DEAL.xs[0] + DEAL.xs[1]) / 2 - (DEAL.railX - DEAL.railW / 2) - 150, 18), width: 300, textAlign: "center", ...label(COLORS.ink, 30) }}>JAN 2024</div>
        </div>
      </Puck>

      {/* the $5B block at the far (late) end: NOV 2026 */}
      {blockIn.on && sink < 1 ? (
        <div style={{ position: "absolute", inset: 0, ...p3, opacity: 1 - clamp01((sink - 0.6) / 0.4),
          transformOrigin: `${DEAL.blockX}px ${DEAL.floor}px`, transform: `translateZ(${-1600 * sink}px) translateY(${blockIn.dy}px) scale(${blockIn.sx}, ${blockIn.sy})` }}>
          <div style={shadow(DEAL.blockX, DEAL.floor + 4, DEAL.blockW * 1.1, 0.4)} />
          <Puck x={DEAL.blockX} y={DEAL.floor - DEAL.blockH / 2} w={DEAL.blockW} h={DEAL.blockH} d={200} r={34} front={G_RED} side="#9e1119">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={label(COLORS.paper, 84)}>$5B</div>
              <div style={label(COLORS.paper, 22)}>SERIES C</div>
              <div style={label("rgba(255,255,255,0.75)", 22)}>NOV 2026</div>
            </div>
          </Puck>
        </div>
      ) : null}

      {DEAL.xs.map((x, i) => {
        const P = drop(tP - 360 + i * 140, 700, 360); //       the two partner pucks: one drop, staggered
        const C = drop(tC[i] - 360, 700, 360); //            the red up-front coin thumps onto the puck
        // the balloon: Lilly's rises off its coin (inflating as it goes); Novartis's lowers in from above
        const b = ms < tB[i] ? 0 : sp(tB[i], 12, 110, 0.9);
        const r = DEAL.r[i];
        const rest = lerp(DEAL.by[i], DEAL.slabBottom + r, press);
        const y = i === 0 ? lerp(cashTop - r * 0.3, rest, b) : lerp(-420, rest, b);
        const s = i === 0 ? lerp(0.3, 1, clamp01(b * 1.6)) : 1;
        const bottom = y + r * s + 18 * s;
        const strEnd = i === 0 ? cashTop : ms >= tUp ? cashTop : Math.min(cashTop, bottom + (cashTop - (DEAL.by[1] + r + 18)));
        return (
          <React.Fragment key={i}>
            {P.on ? (
              <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${x}px ${DEAL.floor}px`, transform: `${z(20)}translateY(${P.dy}px) scale(${P.sx}, ${P.sy})` }}>
                <div style={shadow(x, DEAL.floor + 4, DEAL.puckW * 1.1, 0.4)} />
                <Puck x={x} y={DEAL.floor - DEAL.puckH / 2} w={DEAL.puckW} h={DEAL.puckH} d={160} r={50} front={G_WHITE} side="#9a9a9a">
                  <div style={label(COLORS.ink, 36)}>{DEAL.names[i]}</div>
                </Puck>
              </div>
            ) : null}
            {P.on ? <Scatter x={x} y={DEAL.floor} t={tP + i * 140} seed={40 + i} n={5} color={COLORS.paper} zz={60} /> : null}
            {C.on ? (
              <div style={{ position: "absolute", inset: 0, ...p3, transformOrigin: `${x}px ${DEAL.floor - DEAL.puckH}px`, transform: `${z(40)}translateY(${C.dy}px) scale(${C.sx}, ${C.sy})` }}>
                <Puck x={x} y={cashTop + DEAL.cashH / 2} w={DEAL.cashW} h={DEAL.cashH} d={60} r={40} front={G_RED} side="#9e1119">
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1 }}>
                    <div style={label(COLORS.paper, 34)}>{DEAL.cash[i]}</div>
                    <div style={label("rgba(255,255,255,0.8)", 16)}>UP FRONT</div>
                  </div>
                </Puck>
              </div>
            ) : null}
            {C.on ? <Scatter x={x} y={cashTop + DEAL.cashH} t={tC[i]} seed={50 + i} n={5} color="#F4212D" zz={70} /> : null}
            {b > 0 ? (
              <div style={{ position: "absolute", inset: 0, ...p3, transform: z(70) || undefined }}>
                <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
                  <path d={`M${x} ${bottom} Q ${x + 14} ${(bottom + strEnd) / 2} ${x} ${strEnd}`} fill="none" stroke="#d9d9d9" strokeWidth={4} />
                </svg>
                <Balloon x={x} y={y} r={r} s={s} up={DEAL.up[i]} id={DEAL.names[i]} />
              </div>
            ) : null}
          </React.Fragment>
        );
      })}

      {/* Novartis's extra programs: three tags clip onto its string, one after another (one action) */}
      {DEAL.tagYs.map((ty, j) => {
        const p = EASE(k(t3 + j * 150, 320));
        if (p <= 0) return null;
        const x = DEAL.xs[1];
        const dy = lerp(DEAL.by[1], DEAL.slabBottom + DEAL.r[1], press) - DEAL.by[1]; // ride the string up with the balloon
        return (
          <div key={j} style={{ position: "absolute", inset: 0, ...p3, transform: `${z(90)}translateY(${dy * (1 - (ty - 560) / 180)}px) translateZ(${lerp(-700, 0, p)}px)` }}>
            <div style={{ ...abs(x + 4, ty - 2), width: 26, height: 4, background: "#d9d9d9" }} />
            <div style={{ ...abs(x + 28, ty - 20), padding: "6px 14px", borderRadius: 14, background: G_WHITE, ...label(COLORS.ink, 20), boxShadow: "0 6px 12px rgba(0,0,0,0.4)" }}>+1 PROGRAM</div>
          </div>
        );
      })}

      {/* the ceiling: a slab drops above both balloons; they rise and stop against it */}
      {slab.on ? (
        <div style={{ position: "absolute", inset: 0, ...p3, transform: `${z(80)}translateY(${slab.dy}px)` }}>
          <Puck x={DEAL.slabX} y={DEAL.slabBottom - DEAL.slabH / 2} w={DEAL.slabW} h={DEAL.slabH} d={140} r={28} front={G_STONE} side="#7d7d7d">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <div style={label(COLORS.ink, 50)}>CEILINGS</div>
              <div style={label(COLORS.ink, 22)}>PAID ONLY IF THE PROGRAMS PERFORM</div>
            </div>
          </Puck>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
