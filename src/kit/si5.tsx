// KIT · si5 — chunk 5 (2:09.1–2:43.4, "Our reading"): S20 the deal card tumbles over from Insmed to Sanofi, S21 the lungs
// build (windpipe draws, lobes inflate) and two ink pins plant (asthma, COPD), S22 two red pins plant (bronchiectasis, MAC)
// and a band drops in from depth around all four, S23 a one-legged stand (Dupixent) gets its second leg (Insmed) slid in.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_I, useVx, DARK, type Win } from "./si";

const SIDE_W = "#9a9a9a";

// S20 ─ "We think this deal says more about Sanofi than about Insmed."
// The card tumbles over its long (horizontal) axis with a lift and a contact thump: not a spot flip.
const CD = { x: 960, y: 580, w: 680, h: 360 };
const face: React.CSSProperties = { position: "absolute", left: CD.x - CD.w / 2, top: CD.y - CD.h / 2, width: CD.w, height: CD.h, borderRadius: 34, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, backfaceVisibility: "hidden", boxShadow: "0 30px 50px rgba(0,0,0,0.45)" };
export const CardFlips: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tDeal = c("deal", from), tSays = c("more", from), tSan = c("Sanofi", from);
  const turn = EASE_IO(k(tSan, 600));
  const lift = Math.sin(turn * Math.PI) * 160;
  const land = ms >= tSan + 600 ? sp(tSan + 600, 9, 240) : 0;
  const thump = land > 0 ? 1 - 0.05 * Math.sin(Math.min(1, land) * Math.PI) : 1;
  // at rest the transform is exactly identity on each face (0deg / 180deg+180deg): no leftover yaw
  const rot = turn >= 1 ? 180 : turn * 180;
  return (
    <Scene from={from} to={to}>
      <Fall t={tDeal} x={CD.x} floor={CD.y + CD.h / 2} h={900} dust={COLORS.paper}>
        <Layer zz={20}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${CD.x}px ${CD.y}px`, transform: `translateZ(${lift}px) rotateX(${rot}deg) scale(${thump})` }}>
            {/* two real faces, each with its back hidden: the text is never seen mirrored */}
            <div style={{ ...face, background: G_WHITE }}>
              <div style={label("#666", 40)}>the deal</div>
              <div style={label(COLORS.ink, 120)}>Insmed</div>
            </div>
            <div style={{ ...face, background: G_RED, transform: "rotateX(180deg)" }}>
              <div style={label("#ffd9da", 40)}>the deal</div>
              <div style={label(COLORS.paper, 120)}>Sanofi</div>
            </div>
          </div>
        </Layer>
      </Fall>
      <div style={{ ...abs(CD.x - 600, CD.y - CD.h / 2 - 150), width: 1200, display: "flex", justifyContent: "center", transform: "translateZ(60px)" }}>
        <Pop t={tSays}><div style={label("#cfcfcf", 50)}>Says more about Sanofi than Insmed</div></Pop>
      </div>
    </Scene>
  );
};

// ═ the lungs: two rounded lobes and a windpipe, a soft solid (SVG with lit gradients).
// pipe 0..1 draws the windpipe down; lobes 0..1+ inflates the two lobes from the windpipe's foot.
const LG = { x: 960, y: 560, s: 1 };
export const Lungs: React.FC<{ x?: number; y?: number; s?: number; tone?: "paper" | "ink"; pipe?: number; lobes?: number }> = ({ x = LG.x, y = LG.y, s = LG.s, tone = "paper", pipe = 1, lobes = 1 }) => {
  const lobe = tone === "paper" ? ["#d9d9d9", "#8c8c8c"] : ["#5a5a5a", "#2c2c2c"];
  const stem = tone === "paper" ? "#9a9a9a" : "#777";
  return (
    <svg width={760 * s} height={640 * s} viewBox="-380 -320 760 640" style={{ position: "absolute", left: x - 380 * s, top: y - 320 * s, overflow: "visible", filter: "drop-shadow(0 22px 24px rgba(0,0,0,0.3))" }}>
      <defs>
        <radialGradient id={`lobe-${tone}`} cx="40%" cy="30%" r="80%"><stop offset="0%" stopColor={lobe[0]} /><stop offset="100%" stopColor={lobe[1]} /></radialGradient>
      </defs>
      <rect x={-40} y={-300} width={80} height={150 * pipe} rx={30} fill={stem} />
      {lobes > 0 ? (
        <g transform={`translate(0 -160) scale(${lobes}) translate(0 160)`}>
          <path d="M -40 -170 C -70 -200 -150 -230 -230 -190 C -330 -130 -350 60 -330 200 C -315 290 -230 310 -150 280 C -80 255 -50 200 -50 120 L -50 -120 Z" fill={`url(#lobe-${tone})`} />
          <path d="M 40 -170 C 70 -200 150 -230 230 -190 C 330 -130 350 60 330 200 C 315 290 230 310 150 280 C 80 255 50 200 50 120 L 50 -120 Z" fill={`url(#lobe-${tone})`} />
          <path d="M 0 -160 L -110 -40 M 0 -160 L 110 -40" stroke={stem} strokeWidth={30} strokeLinecap="round" fill="none" />
        </g>
      ) : null}
    </svg>
  );
};
// ═ a pin planted in the lungs: a round head on a short needle; its plate sits fully OFF the lungs with a leader line.
// Dupixent (ink) and Insmed (red) pins are mixed across both lobes: colour carries the meaning, not the side.
type PinDef = { x: number; y: number; side: -1 | 1; text: string; sub?: string };
const PINS: Record<"asthma" | "copd" | "bron" | "mac", PinDef> = {
  asthma: { x: 780, y: 530, side: -1, text: "asthma" },
  copd: { x: 1170, y: 690, side: 1, text: "COPD", sub: "Dupixent: first US biologic, 2024" },
  bron: { x: 1150, y: 530, side: 1, text: "bronchiectasis" },
  mac: { x: 760, y: 690, side: -1, text: "MAC lung disease" },
};
const EDGE_L = LG.x - 380, EDGE_R = LG.x + 380; // plates start beyond the lungs' outline
const Pin: React.FC<{ p: PinDef; t: number; red?: boolean; short?: boolean; bare?: boolean }> = ({ p, t, red, short, bare }) => {
  const { ms, k, sp } = useVx();
  if (ms < t - 300) return null;
  const d = EASE(k(t - 300, 300));
  const land = ms >= t ? sp(t, 9, 240) : 0;
  const sq = land > 0 ? 1 - 0.18 * Math.sin(Math.min(1, land) * Math.PI) : 1;
  const lab = bare ? 0 : clamp01((ms - t) / 200);
  const hy = p.y - 78;
  const lineX0 = p.side < 0 ? EDGE_L : p.x + 30, lineX1 = p.side < 0 ? p.x - 30 : EDGE_R;
  const sub = short ? undefined : p.sub;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${lerp(-500, 0, d)}px) translateZ(60px) scale(1, ${sq})`, transformOrigin: `${p.x}px ${p.y}px` }}>
        <div style={{ ...abs(p.x - 4, p.y - 60), width: 8, height: 60, borderRadius: 4, background: "#555" }} />
        <Puck x={p.x} y={hy} w={58} h={58} d={34} r="50%" front={red ? G_RED : G_INK} side={red ? DARK : SIDE_I} />
      </div>
      <div style={{ ...abs(lineX0, hy - 3), width: lineX1 - lineX0, height: 6, borderRadius: 3, background: red ? COLORS.accent : "#8a8a8a", opacity: lab, transform: "translateZ(62px)" }} />
      <div style={{ ...abs(p.side < 0 ? EDGE_L - 20 - 600 : EDGE_R + 20, hy - 60), width: 600, height: 120, display: "flex", alignItems: "center", justifyContent: p.side < 0 ? "flex-end" : "flex-start", opacity: lab, transform: "translateZ(70px)" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: p.side < 0 ? "flex-end" : "flex-start", background: red ? G_RED : COLORS.paper, padding: "6px 18px", borderRadius: 12, boxShadow: "0 10px 20px rgba(0,0,0,0.25)" }}>
          <div style={label(red ? COLORS.paper : COLORS.ink, 42)}>{p.text}</div>
          {sub ? <div style={label("#555", 28)}>{sub}</div> : null}
        </div>
      </div>
    </>
  );
};

// S21 ─ "Dupixent already took Sanofi into the lungs. It treats asthma, and in 2024 it became the first biologic approved in the US for COPD."
export const LungsPinsInk: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tDup = c("Dupixent", from), tLungs = c("lungs.", from), tAsthma = c("asthma,", from), tFirst = c("first biologic", from);
  const pipe = EASE(k(tLungs - 700, 300));
  const grow = EASE(k(tLungs - 400, 400));
  const pop = ms >= tLungs ? sp(tLungs, 8, 220) : 0;
  const lobes = grow * (1 + (pop > 0 ? 0.06 * Math.sin(Math.min(1, pop) * Math.PI) : 0));
  const lineOut = 1 - clamp01((ms - (tAsthma - 300)) / 250); // the lead-in retires as the first pin drops (F4)
  return (
    <Scene from={from} to={to}>
      {lineOut > 0 ? (
        <div style={{ ...abs(260, 150), width: 1400, display: "flex", justifyContent: "center", transform: "translateZ(40px)", opacity: lineOut }}>
          <Pop t={tDup}><div style={label(COLORS.ink, 54)}>Dupixent took Sanofi into the lungs</div></Pop>
        </div>
      ) : null}
      {pipe > 0 ? <Layer zz={10}><Lungs pipe={pipe} lobes={lobes} /></Layer> : null}
      <Layer zz={20}>
        <Pin p={PINS.asthma} t={tAsthma} />
        <Pin p={PINS.copd} t={tFirst} />
      </Layer>
    </Scene>
  );
};

// S22 ─ "Insmed adds two more lung diseases where infection and inflammation keep doing harm. Sanofi itself says the deal broadens its presence in respiratory disease."
const BD = { x: 160, y: 190, w: 1600, h: 710 };
export const LungsPinsRed: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tTwo = c("two", from), tResp = c("respiratory", from);
  // the band drops in from depth and lands ON "respiratory", then the lungs take the thump
  const drop = EASE(k(tResp - 450, 450));
  const land = ms >= tResp ? sp(tResp, 9, 260) : 0;
  const thump = land > 0 ? Math.sin(Math.min(1, land) * Math.PI) : 0;
  return (
    <Scene from={from} to={to}>
      {/* the same lungs and ink pins, in the same seats (callback from S21) */}
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${thump * 10}px)` }}>
        <Layer zz={10}><Lungs /></Layer>
        <Layer zz={20}>
          {/* S21's plates retire at the cut; the two red pins share one "Insmed" tag (the VO never names the diseases) */}
          <Pin p={PINS.asthma} t={from - 1000} bare />
          <Pin p={PINS.copd} t={from - 1000} bare />
          <Pin p={PINS.bron} t={tTwo} red bare />
          <Pin p={PINS.mac} t={tTwo + 400} red bare />
        </Layer>
      </div>
      <div style={{ ...abs(EDGE_R + 30, 540), transform: "translateZ(70px)" }}>
        <Pop t={c("diseases", from)}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: G_RED, padding: "8px 22px", borderRadius: 14 }}>
            <div style={{ width: 30, height: 30, borderRadius: 15, background: COLORS.paper }} />
            <div style={label(COLORS.paper, 46)}>Insmed</div>
          </div>
        </Pop>
      </div>
      {drop > 0 ? (
        <Layer zz={30}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "960px 560px", transform: `translateZ(${lerp(900, 80, drop)}px) scale(${1 + 0.03 * thump})`, opacity: clamp01(drop * 3) }}>
            <div style={{ ...abs(BD.x, BD.y), width: BD.w, height: BD.h, borderRadius: 120, border: `12px solid ${COLORS.paper}`, boxSizing: "border-box" }} />
            {/* the quote is the band's own label, seated on its top stroke */}
            <div style={{ ...abs(BD.x, BD.y - 34), width: BD.w, display: "flex", justifyContent: "center" }}>
              <div style={{ ...label(COLORS.ink, 40), background: COLORS.paper, padding: "8px 26px", borderRadius: 14 }}>Sanofi: broadens its presence in respiratory</div>
            </div>
          </div>
        </Layer>
      ) : null}
    </Scene>
  );
};

// S23 ─ "So this is not a replacement for Dupixent. It is a second leg in the same territory, bought already selling, so the revenue arrives before the exclusivity runs out."
const ST = { x: 960, top: 340, w: 900, th: 70, floor: 860, legW: 230, legDX: 250 };
export const SecondLeg: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tNot = c("not", from), tSecond = c("second leg", from), tSell = c("already selling,", from), tRev = c("revenue", from);
  const slide = EASE(k(tSecond, 700));
  const land = ms >= tSecond + 700 ? sp(tSecond + 700, 9, 220) : 0;
  const bump = land > 0 ? Math.sin(Math.min(1, land) * Math.PI) * 6 : 0;
  const legH = ST.floor - (ST.top + ST.th / 2);
  const legY = ST.top + ST.th / 2 + legH / 2;
  const leg1X = ST.x - ST.legDX;
  const leg2X = lerp(2400, ST.x + ST.legDX, slide);
  return (
    <Scene from={from} to={to}>
      <Fall t={tNot} x={ST.x} floor={ST.floor} h={900} dust={COLORS.paper}>
        <Layer zz={10}>
          <div style={shadow(ST.x, ST.floor + 6, ST.w, 0.35)} />
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${-bump}px)` }}>
            <Puck x={ST.x} y={ST.top} w={ST.w} h={ST.th} d={260} r={22} front={G_WHITE} side={SIDE_W}>
              <div style={label(COLORS.ink, 40)}>Sanofi in the lungs</div>
            </Puck>
          </div>
          <Puck x={leg1X} y={legY} w={ST.legW} h={legH} d={110} r={26} front={G_INK} side={SIDE_I}>
            <div style={label(COLORS.paper, 38)}>Dupixent</div>
          </Puck>
        </Layer>
      </Fall>
      {slide > 0 ? (
        <Layer zz={10}>
          <div style={shadow(leg2X, ST.floor + 6, 260, 0.35)} />
          <Puck x={leg2X} y={legY} w={ST.legW} h={legH} d={110} r={26} front={G_WHITE} side={SIDE_W}>
            <div style={label(COLORS.ink, 38)}>Insmed</div>
          </Puck>
        </Layer>
      ) : null}
      {/* one plate beside the Insmed leg: "already selling", then its consequence */}
      <div style={{ ...abs(ST.x + ST.legDX + ST.legW / 2 + 40, ST.top + 160), width: 440, transform: "translateZ(60px)" }}>
        <Pop t={tSell}>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, background: COLORS.paper, padding: "12px 22px", borderRadius: 14 }}>
            <div style={label(COLORS.accent, 44)}>already selling</div>
            <div style={{ ...label(COLORS.ink, 34), whiteSpace: "normal", lineHeight: 1.2, opacity: clamp01((ms - tRev) / 200) }}>revenue before Dupixent's exclusivity ends</div>
          </div>
        </Pop>
      </div>
    </Scene>
  );
};
