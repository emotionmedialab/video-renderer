// KIT · sg3 — chunk 3 (0:36.5–0:52.8): S7 the azole tablet rolls in and bounces off the dosing cup, S8 three bars swing shut across
// the tablet's gate, S9 the AmBisome drip runs to a patient and the kidney-risk tag swings in.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, KIDNEY, label, Layer, lerp, PathSolid, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win , Pop } from "./sg";

import { FlipFaces } from "./plusone";
import { Scatter } from "./v2style";
import { Person } from "./sg2";

/** the scored white azole tablet, face-on (centre x, bottom y) */
export const AzoleTab: React.FC<{ x: number; base: number; r?: number; rot?: number }> = ({ x, base, r = 95, rot = 0 }) => (
  <Puck x={x} y={base - r} w={r * 2} h={r * 2} d={70} r="50%" front={G_WHITE} side="#a8a8a8" style={{ transform: `rotateZ(${rot}deg)` }}>
    <div style={{ position: "relative", width: r * 2, height: r * 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ ...abs(r * 0.25, r - 3), width: r * 1.5, height: 6, borderRadius: 3, background: "#c4c4c4" }} />
      <div style={{ ...label(COLORS.ink, r * 0.34), marginTop: -r * 0.55 }}>Azole</div>
    </div>
  </Puck>
);

// S7 ─ "The first choice of treatment is an azole pill. But some patients can't take one."
const TABLE = { y: 800 };
const CUP = { x: 1200, floor: TABLE.y, w: 250, h: 170 };
const CUP_PATH = "M0 0 L250 0 L222 170 L28 170 Z";
const S7 = { r: 90, x0: -150, rest: 920, out: 560 };
export const AzoleCup: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tFirst = c("first choice", from), tTreat = c("treatment", from), tAzole = c("azole pill.", from), tBut = c("But some", from);
  const rollStart = tAzole - 580;
  const roll = EASE(k(rollStart, 580));
  const x1 = lerp(S7.x0, S7.rest, roll);
  // on "But": the tablet hops for the cup, clips the rim and is knocked back out (one bounce, then still)
  const hop = k(tBut, 700);
  const hx = hop < 0.45 ? lerp(S7.rest, CUP.x - 60, hop / 0.45) : lerp(CUP.x - 60, S7.out, EASE((hop - 0.45) / 0.55));
  const hy = hop < 0.45 ? -260 * Math.sin((Math.PI / 2) * (hop / 0.45)) : -260 * (1 - EASE((hop - 0.45) / 0.55)) - 50 * Math.sin(Math.PI * clamp01((hop - 0.75) / 0.25));
  const x = ms < tBut ? x1 : hx;
  const y = ms < tBut ? 0 : hy;
  const rot = ms < tBut ? (((x1 - S7.rest) / S7.r) * (180 / Math.PI)) % 360 : 0;
  const tSwap = tBut + 460; // the plate turns over as the tablet is knocked out (66% into the hop)
  const swap = EASE_IO(k(tSwap, 520));
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={960} floor={TABLE.y + 30} h={500} dust="#9a9a9a">
        <Puck x={960} y={TABLE.y + 18} w={1500} h={36} d={300} r={18} front="linear-gradient(180deg,#e9e9e9,#cfcfcf)" side="#9a9a9a" />
      </Fall>
      <Fall t={tFirst + 600} x={960} floor={300} h={500}>
        <Layer zz={20}>
          <FlipFaces flip={swap} style={{ transformOrigin: "960px 230px", transformStyle: "preserve-3d" }}
            front={<Puck x={960} y={230} w={720} h={110} d={60} r={28} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 56)}>First choice</div></Puck>}
            back={<Puck x={960} y={230} w={720} h={110} d={60} r={28} front={G_RED} side={DARK}><div style={label(COLORS.paper, 50)}>Some can't take it</div></Puck>} />
        </Layer>
      </Fall>
      <Fall t={tTreat + 100} x={CUP.x} floor={CUP.floor} h={600} dust="#9a9a9a">
        <div style={shadow(CUP.x, CUP.floor + 4, CUP.w * 1.05, 0.3)} />
        <PathSolid id="sg-cup" x={CUP.x} y={CUP.floor - CUP.h / 2} w={CUP.w} h={CUP.h} d={190} path={CUP_PATH} front={["#ffffff", "#ececec", "#bdbdbd"]} side="#8f8f8f">
          <div style={{ position: "relative", width: CUP.w, height: CUP.h }}>
            {[0.35, 0.55, 0.75].map((f, i) => <div key={i} style={{ ...abs(CUP.w * 0.62, CUP.h * f), width: CUP.w * 0.16, height: 5, borderRadius: 3, background: "#a8a8a8" }} />)}
          </div>
        </PathSolid>
        <div style={{ ...abs(CUP.x - CUP.w / 2 - 12, CUP.floor - CUP.h - 22), width: CUP.w + 24, height: 44, borderRadius: "50%", background: "linear-gradient(180deg,#f7f7f7,#cfcfcf)", transform: "translateZ(96px)" }}>
          <div style={{ position: "absolute", left: 14, right: 14, top: 8, bottom: 8, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 70%, #8a8a8a, #3a3a3a)" }} />
        </div>
      </Fall>
      {ms >= rollStart ? (
        <Layer zz={110} style={{ transform: `translate(${x - S7.rest}px, ${y}px)` }}>
          <div style={shadow(S7.rest, TABLE.y + 4, 190, ms < tBut ? 0.3 : 0.15)} />
          <AzoleTab x={S7.rest} base={TABLE.y} r={S7.r} rot={rot} />
        </Layer>
      ) : null}
      {ms >= tBut + 315 ? <Scatter x={CUP.x - 120} y={CUP.floor - CUP.h} t={tBut + 315} seed={7} n={5} color="#9a9a9a" zz={140} /> : null}
    </Scene>
  );
};

// S8 ─ "The mould may be resistant, the drug may clash with their other medicines, or they can't tolerate it."
// bars-slam-shut, made new: a gate between the tablet and the patient; one bar per reason swings shut on its hinge.
const GATE = { floor: 800, l: 620, r: 1300, postW: 46, ys: [700, 560, 420], barH: 96, pillX: 360, manX: 1580 };
export const GateBars: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tRes = c("resistant,", from), tClash = c("clash", from), tOr = c("or they", from);
  const rows: [string, number][] = [["May be resistant", tRes], ["May clash with other drugs", tClash], ["Can't tolerate it", tOr]];
  const barW = GATE.r - GATE.l - GATE.postW;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={960} floor={GATE.floor + 20} h={600} dust={COLORS.paper}>
        <Puck x={960} y={GATE.floor + 20} w={1560} h={40} d={260} r={20} front={G_INK} side={SIDE_I} />
        {[GATE.l, GATE.r].map((x, i) => <Puck key={i} x={x} y={(GATE.floor + 320) / 2} w={GATE.postW} h={GATE.floor - 320} d={GATE.postW} r={14} front={G_INK} side={SIDE_I} />)}
        <AzoleTab x={GATE.pillX} base={GATE.floor} r={85} />
        <div style={{ position: "absolute", inset: 0, transformOrigin: `${GATE.manX}px ${GATE.floor}px`, transform: "scale(0.8)" }}><Person x={GATE.manX} floor={GATE.floor} /></div>
      </Fall>
      {rows.map(([text, t], i) => {
        const p = sp(t - 300, 9, 170); // swings down from upright on its left hinge, one overshoot against the far post, then still
        if (p <= 0) return null;
        const hx = GATE.l + GATE.postW / 2, hy = GATE.ys[i];
        return (
          <Layer key={i} zz={40} style={{ transformOrigin: `${hx}px ${hy}px`, transform: `rotateZ(${p <= 1 ? lerp(-90, 0, p) : -(p - 1) * 90}deg)` }}> {/* never past level: the overshoot bounces UP */}
            <Puck x={hx + barW / 2} y={hy} w={barW} h={GATE.barH} d={60} r={20} front={G_STONE} side={SIDE_W}><div style={label(COLORS.ink, 32)}>{text}</div></Puck>
          </Layer>
        );
      })}
    </Scene>
  );
};

// S9 ─ "For them, the main option is AmBisome, given by drip, with a known risk to the kidneys."
export const BAG_PATH = "M40 0 L210 0 C235 0 250 18 250 45 L250 210 C250 245 215 270 175 270 L75 270 C35 270 0 245 0 210 L0 45 C0 18 15 0 40 0 Z";
const BAG = { x: 620, top: 150, w: 250, h: 270, manX: 1080, floor: 820 };
const TUBE = { x0: BAG.x, y0: BAG.top + BAG.h + 40, c1x: BAG.x, c1y: 700, c2x: 860, c2y: 720, x1: 960, y1: 640 }; // ends at the patient's arm
const bez = (t: number) => {
  const u = 1 - t;
  return [u * u * u * TUBE.x0 + 3 * u * u * t * TUBE.c1x + 3 * u * t * t * TUBE.c2x + t * t * t * TUBE.x1,
    u * u * u * TUBE.y0 + 3 * u * u * t * TUBE.c1y + 3 * u * t * t * TUBE.c2y + t * t * t * TUBE.y1];
};
export const DripPatient: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tMain = c("main option", from), tAmb = c("AmBisome,", from), tDrip = c("drip,", from), tKnown = c("known risk", from), tRisk = c("risk", from);
  const swing = sp(tMain - 200, 9, 140);
  const ang = lerp(-38, 0, swing);
  const tube = EASE(k(tDrip - 150, 380));
  const kid = sp(tKnown, 11, 170);
  const tag = sp(tRisk, 9, 150);
  const kS = 0.22, kw = 460 * kS, kh = 600 * kS, kx = BAG.manX + 40, ky = BAG.floor - 150;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={BAG.manX} floor={BAG.floor} h={600} dust={COLORS.paper}>
        <Person x={BAG.manX} floor={BAG.floor} />
        {kid > 0 ? (
          <Layer zz={62} style={{ transformOrigin: `${kx}px ${ky}px`, transform: `scale(${Math.min(1.1, kid)})` }}>
            <svg width={kw} height={kh} viewBox="0 0 460 600" style={{ position: "absolute", left: kx - kw / 2, top: ky - kh / 2 }}><path d={KIDNEY} fill="#bdbdbd" stroke={COLORS.ink} strokeWidth={34} /></svg>
          </Layer>
        ) : null}
      </Fall>
      <Layer zz={20} style={{ transformOrigin: `${BAG.x}px -40px`, transform: `rotateZ(${ang}deg)`, opacity: swing > 0 ? 1 : 0 }}>
        <div style={{ ...abs(BAG.x - 4, -40), width: 8, height: BAG.top + 20, background: "#cfcfcf", borderRadius: 4 }} />
        <div style={{ ...abs(BAG.x - 22, BAG.top - 30), width: 44, height: 44, borderRadius: "50%", border: "8px solid #cfcfcf" }} />
        <PathSolid id="sg-bag" x={BAG.x} y={BAG.top + BAG.h / 2} w={BAG.w} h={BAG.h} d={70} path={BAG_PATH} front={["#ffffff", "#eef1f2", "#b9c2c6"]} side="#8d979b">
          <div style={{ position: "relative", width: BAG.w, height: BAG.h }}>
            <div style={{ ...abs(0, BAG.h * 0.42), width: BAG.w, height: BAG.h * 0.58, borderRadius: "0 0 75px 75px", background: "linear-gradient(180deg,rgba(240,200,80,0.55),rgba(220,170,40,0.7))" }} />
            <div style={{ ...abs(20, 50), width: BAG.w - 40, height: 70, borderRadius: 12, background: "#ffffff", boxShadow: "0 2px 0 rgba(0,0,0,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Pop t={tAmb}><div style={label(COLORS.ink, 34)}>AmBisome</div></Pop>
            </div>
          </div>
        </PathSolid>
        <Puck x={BAG.x} y={BAG.top + BAG.h + 20} w={44} h={44} d={30} r={10} front={G_STONE} side={SIDE_W} />
      </Layer>
      {tube > 0 ? (
        <Layer zz={30}>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path d={`M${TUBE.x0} ${TUBE.y0} C${TUBE.c1x} ${TUBE.c1y} ${TUBE.c2x} ${TUBE.c2y} ${TUBE.x1} ${TUBE.y1}`} stroke="#d9d9d9" strokeWidth={10} fill="none" strokeLinecap="round"
              pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tube} />
          </svg>
          {[0, 1, 2].map((i) => {
            const p = k(tDrip + 230 + i * 170, 560);
            if (p <= 0 || p >= 1) return null;
            const [x, y] = bez(p);
            return <div key={i} style={{ ...abs(x - 11, y - 14), width: 22, height: 28, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: COLORS.paper, opacity: 1 - clamp01((p - 0.85) / 0.15) }} />;
          })}
        </Layer>
      ) : null}
      {tag > 0 ? (
        <Layer zz={70} style={{ transformOrigin: `${BAG.manX + 150}px ${ky}px`, transform: `rotateZ(${lerp(-70, 0, tag)}deg)` }}>
          <Puck x={BAG.manX + 150 + 215} y={ky} w={430} h={110} d={40} r={26} front={G_RED} side={DARK}><div style={label(COLORS.paper, 40)}>Known kidney risk</div></Puck>
        </Layer>
      ) : null}
    </Scene>
  );
};
