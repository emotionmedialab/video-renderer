// KIT · si6 — chunk 6 (2:43.4–end, "The checkpoint"): S24 two sign-offs still to come (a ballot box lands, its "yes" ballot
// sticks halfway in the slot on its top; a seal hangs ABOVE the regulators' document, unstamped), S25 the S14 $400.1M
// quarter block returns and takes the heavy $41B deal weight; ghost steps rise beside it ("keep climbing").
import React from "react";
import { abs, c, COLORS, DARK, EASE, Fall, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_W, useVx, type Win } from "./si";

// S24 ─ "First, Insmed's shareholders have to vote yes, and regulators in the US and elsewhere have to sign off."
// A real ballot box: front face + a visible top surface (drawn in perspective) with the slot ON the top.
const BX = { x: 680, floor: 860, w: 460, h: 230, topH: 70 };
const BX_TOP = BX.floor - BX.h; // front face's top edge
const SLOT_Y = BX_TOP - BX.topH / 2;
const DC = { x: 1330, y: 660, w: 380, h: 400, zz: -200 };
const topFace = (half: "back" | "front"): React.CSSProperties => {
  const inset = 36;
  const y0 = half === "back" ? BX_TOP - BX.topH : SLOT_Y;
  const y1 = half === "back" ? SLOT_Y : BX_TOP;
  const f0 = half === "back" ? inset : inset / 2, f1 = half === "back" ? inset / 2 : 0;
  return {
    position: "absolute", left: BX.x - BX.w / 2, top: y0, width: BX.w, height: y1 - y0,
    background: half === "back" ? "linear-gradient(#f4f4f4, #e2e2e2)" : "linear-gradient(#e2e2e2, #d4d4d4)",
    clipPath: `polygon(${f0}px 0, ${BX.w - f0}px 0, ${BX.w - f1}px 100%, ${f1}px 100%)`,
  };
};
export const SignOffs: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tFirst = c("First,", from), tSh = c("shareholders", from), tYes = c("yes,", from), tReg = c("regulators", from), tUS = c("US", tReg);
  // the ballot falls and STOPS just above the slot, a visible gap: the vote is still to come
  const fall = Math.min(1, Math.max(0, (ms - (tYes - 380)) / 380)) ** 2;
  const bLand = ms >= tYes ? sp(tYes, 8, 200) : 0;
  const bOver = bLand > 0 ? Math.sin(Math.min(1, bLand) * Math.PI) * 10 : 0;
  const docIn = EASE(k(tReg, 600));
  // the seal drops to a hover ABOVE the page and settles once (no idle loop): the gap and its shadow say "not yet signed"
  const seal = EASE(k(tUS - 400, 400));
  const settle = ms >= tUS ? sp(tUS, 8, 200) : 0;
  const over = settle > 0 ? Math.sin(Math.min(1, settle) * Math.PI) * 10 : 0;
  const sealY = DC.y - DC.h / 2 - 120;
  return (
    <Scene from={from} to={to}>
      <div style={{ ...abs(260, 150), width: 1400, display: "flex", justifyContent: "center", transform: "translateZ(40px)" }}>
        <Pop t={tFirst}><div style={label(COLORS.paper, 58)}>Two sign-offs still to come</div></Pop>
      </div>
      <Fall t={tSh} x={BX.x} floor={BX.floor} h={900} zz={30} dust={COLORS.paper}>
        <Layer zz={30}>
          <div style={shadow(BX.x, BX.floor + 6, BX.w, 0.4)} />
          <div style={topFace("back")} />
          <div style={{ ...abs(BX.x - 120, SLOT_Y - 7), width: 240, height: 14, borderRadius: 7, background: "#1c1c1c" }} />
          {/* the ballot hangs just above the slot */}
          {ms >= tYes - 380 ? (
            <div style={{ ...abs(BX.x - 100, SLOT_Y - 60 - 150 + lerp(-700, 0, fall) + bOver), width: 200, height: 150, borderRadius: 12, background: G_RED, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 -6px 16px rgba(0,0,0,0.25)" }}>
              <div style={label(COLORS.paper, 54)}>YES</div>
            </div>
          ) : null}
          <div style={topFace("front")} />
          <div style={{ ...abs(BX.x - BX.w / 2, BX_TOP), width: BX.w, height: BX.h, borderRadius: "0 0 22px 22px", background: G_WHITE, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 24px 40px rgba(0,0,0,0.35)" }}>
            <div style={label(COLORS.ink, 44)}>Insmed shareholders</div>
          </div>
        </Layer>
      </Fall>
      {docIn > 0 ? (
        <Layer zz={DC.zz}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateX(${lerp(900, 0, docIn)}px)` }}>
            <Puck x={DC.x} y={DC.y} w={DC.w} h={DC.h} d={16} r={16} front={G_WHITE} side={SIDE_W}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                <div style={label(COLORS.ink, 46)}>Regulators</div>
                <div style={label("#666", 34)}>US and elsewhere</div>
                {/* a document: text lines and an empty signature line */}
                {[220, 180].map((w, i) => <div key={i} style={{ width: w, height: 8, borderRadius: 4, background: "#3a3a3a", opacity: 0.55 }} />)}
                <div style={{ display: "flex", alignItems: "flex-end", gap: 10, marginTop: 16 }}>
                  <div style={label("#3a3a3a", 30)}>×</div>
                  <div style={{ width: 200, height: 4, borderRadius: 2, background: "#3a3a3a" }} />
                </div>
              </div>
            </Puck>
            {/* folded corner */}
            <div style={{ ...abs(DC.x + DC.w / 2 - 64, DC.y - DC.h / 2), width: 64, height: 64, background: "linear-gradient(225deg, #000 50%, #cfcfcf 50%)", borderBottomLeftRadius: 10, transform: "translateZ(10px)" }} />
          </div>
        </Layer>
      ) : null}
      {seal > 0 ? (
        <Layer zz={DC.zz}>
          {/* its soft shadow falls on the page's top edge, well below the seal: a visible gap */}
          <div style={shadow(DC.x, DC.y - DC.h / 2 + 30, 170, 0.3 * seal)} />
          {/* a light scalloped wax seal, arriving through depth onto its hover seat (never down past the header) */}
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${over}px) translateZ(${lerp(1000, 60, seal)}px)`, opacity: Math.min(1, seal * 3) }}>
            <svg width={180} height={180} viewBox="-90 -90 180 180" style={{ position: "absolute", left: DC.x - 90, top: sealY - 90, overflow: "visible", filter: "drop-shadow(0 14px 16px rgba(0,0,0,0.5))" }}>
              <defs><radialGradient id="seal-g" cx="38%" cy="32%" r="75%"><stop offset="0%" stopColor="#ffffff" /><stop offset="100%" stopColor="#bdbdbd" /></radialGradient></defs>
              <path d={Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r = i % 2 ? 76 : 88; return `${i ? "L" : "M"} ${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join(" ") + " Z"} fill="url(#seal-g)" strokeLinejoin="round" stroke="#d6d6d6" strokeWidth={6} />
              <circle r={50} fill="none" stroke="#9a9a9a" strokeWidth={5} />
            </svg>
          </div>
        </Layer>
      ) : null}
    </Scene>
  );
};

// S25 ─ "After that, one number carries the deal: Brinsupri's quarterly sales. At $41 billion, Sanofi needs that launch to keep climbing well past its first year."
// Callback with context (K1, K3): the Jul–Sep 2026 block from S14 returns, now ink (the red world takes the payoff),
// and a heavy, narrow $41B weight lands on it: a weight on a block, not a plank on a post.
const QB = { x: 640, floor: 800, w: 380, h: 224 }; // same block as S14 ($400.1M × 0.56 px/M)
const SL = { w: 420, h: 200 };
const STEP = { w: 210, gap: 240, x0: QB.x + SL.w / 2 + 80 };
export const SlabOnTower: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tOne = c("one number", from), t41 = c("$41", from), tClimb = c("keep climbing", from);
  const rise = EASE(k(tOne, 500));
  const land = ms >= t41 ? sp(t41, 9, 240) : 0;
  const sq = land > 0 && land < 1 ? 1 - 0.12 * Math.sin(land * Math.PI) : 1; // recovers to exactly 1 (square at rest)
  const blockTop = QB.floor - QB.h * sq;
  return (
    <Scene from={from} to={to}>
      {rise > 0 ? (
        <Layer zz={20}>
          <div style={shadow(QB.x, QB.floor + 6, QB.w * 1.1, 0.4)} />
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${lerp(400, 0, rise)}px)`, opacity: Math.min(1, rise * 2) }}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${QB.x}px ${QB.floor}px`, transform: sq === 1 ? "none" : `scale(${2 - sq}, ${sq})` }}>
              <Puck x={QB.x} y={QB.floor - QB.h / 2} w={QB.w} h={QB.h} d={150} r={18} front={G_INK} side="#151515">
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                  <div style={label("#cfcfcf", 34)}>Brinsupri</div>
                  <div style={label(COLORS.paper, 64)}>$400.1M</div>
                  <div style={label(COLORS.paper, 32)}>Jul–Sep 2026</div>
                </div>
              </Puck>
            </div>
          </div>
        </Layer>
      ) : null}
      <Fall t={t41} x={QB.x} floor={blockTop} h={900} zz={30} dust={COLORS.paper}>
        <Layer zz={30}>
          <Puck x={QB.x} y={blockTop - SL.h / 2 - 6} w={SL.w} h={SL.h} d={300} r={30} front={G_WHITE} side={SIDE_W}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={label(COLORS.ink, 72)}>$41B</div>
              <div style={label("#555", 34)}>the deal</div>
            </div>
          </Puck>
        </Layer>
      </Fall>
      {/* solid stair treads rising right from the block's baseline: the climb Sanofi needs (no values) */}
      {[0, 1, 2].map((i) => {
        const up = EASE(k(tClimb + i * 260, 400));
        if (up <= 0) return null;
        const h = QB.h * (1.3 + i * 0.4) * up;
        const x = STEP.x0 + STEP.w / 2 + i * STEP.gap;
        return (
          <Layer key={i} zz={10}>
            <div style={shadow(x, QB.floor + 6, STEP.w, 0.3)} />
            <Puck x={x} y={QB.floor - h / 2} w={STEP.w} h={h} d={120} r={18} front={G_WHITE} side={SIDE_W}>
              {i === 0 && up > 0.9 ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={label(COLORS.ink, 26)}>needs to</div>
                  <div style={label(COLORS.accent, 26)}>keep climbing</div>
                </div>
              ) : null}
            </Puck>
          </Layer>
        );
      })}
    </Scene>
  );
};
