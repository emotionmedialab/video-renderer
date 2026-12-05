// KIT · lb3 — chunk 3 (0:58.7–1:34, "The result" cont.): S10 a red puck slides into the goal (p < 0.0001), S11 a red beam is held
// up by two piers (Lennox-Gastaut / other DEEs), S12 a leaflet unfolds the side effects, S13 the drug seats in ONE of five receptor
// sockets (5-HT2C), S14 two linked faders over neuron footage: excite drops, calm rises (Lundbeck says).
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, type Win } from "./lb";
import { SIDE_W } from "./lb1";

const RED_SIDE = "#9e1119";

// ═ S10 ─ "That met the main goal, with a p-value below 0.0001."
// a front-on round target on a stand; the red puck flies out of depth and stops dead in the centre ring on "goal,"
const S10 = { gx: 1240, cy: 430, D: 440, floor: 770, plateX: 600 };
export const PuckGoal: React.FC<Win> = ({ from, to }) => {
  const { k, z } = useVx();
  const tMain = c("main", from), tGoal = c("goal,", from), tP = c("0.0001.", from);
  const fly = k(tGoal - 650, 650);
  const s = 1 - (1 - fly) * (1 - fly);
  const px = lerp(S10.gx - 520, S10.gx, s), py = lerp(S10.cy + 160, S10.cy, s), pz = lerp(-2000, 70, s);
  const thump = 1 + 0.03 * Math.sin(Math.min(1, k(tGoal, 300)) * Math.PI); // the target surface takes the hit, once
  const RINGS: [number, string][] = [[S10.D, G_INK], [S10.D * 0.76, G_WHITE], [S10.D * 0.52, G_INK], [S10.D * 0.28, G_WHITE]];
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 400} x={S10.gx} floor={S10.floor} h={700} dust={COLORS.ink}>
        <Layer zz={0}>
          <div style={shadow(S10.gx, S10.floor + 4, 360, 0.3)} />
          <Puck x={S10.gx} y={(S10.cy + S10.floor) / 2} w={40} h={S10.floor - S10.cy} d={40} r={14} front={G_GREY} side={SIDE_W} />
          <Puck x={S10.gx} y={S10.floor - 32} w={320} h={64} d={120} r={20} front={G_INK} side={SIDE_I}><Pop t={tMain}><div style={label(COLORS.paper, 38)}>Main goal</div></Pop></Puck>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${S10.gx}px ${S10.cy}px`, transform: `translateZ(30px) scale(${thump})` }}>
            {RINGS.map(([d, g], i) => <Puck key={i} x={S10.gx} y={S10.cy} w={d} h={d} d={i === 0 ? 50 : 8} r="50%" front={g} side={i === 0 ? SIDE_I : "#bbb"} style={{ transform: `translateZ(${i === 0 ? 0 : 28 + i * 6}px)` }} />)}
          </div>
        </Layer>
      </Fall>
      {fly > 0 ? (
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(pz) }}>
          <Puck x={px} y={py} w={96} h={96} d={40} r="50%" front={G_RED} side={RED_SIDE} />
        </div>
      ) : null}
      <Fall t={tP} x={S10.plateX} floor={S10.floor} h={600}>
        <Layer zz={20}>
          <div style={shadow(S10.plateX, S10.floor + 4, 420, 0.3)} />
          <Puck x={S10.plateX} y={S10.floor - 55} w={400} h={110} d={60} r={24} front={G_WHITE} side={SIDE_W}><div style={label(COLORS.ink, 58)}>p &lt; 0.0001</div></Puck>
        </Layer>
      </Fall>
    </Scene>
  );
};

// ═ S11 ─ "Every key secondary goal was met as well, and the effect held in Lennox-Gastaut syndrome and in the wider group of other DEEs."
const S11 = { xs: [640, 1280] as const, floor: 820, pierW: 320, pierH: 300, beamW: 1040, beamH: 90, gap: 46 };
export const BeamHeld: React.FC<Win> = ({ from, to }) => {
  const { k, sp, z } = useVx();
  const tEffect = c("effect", from), tLg = c("Lennox-Gastaut", from), tWider = c("wider", from), tGroup = c("group", from);
  // the header line retires as the red beam (the effect) flies in from depth and HOVERS; each pier flies in under its end
  // (left lands on "Lennox-Gastaut", right on "wider"); on "group" the beam settles flush onto both piers
  const pierTop = S11.floor - S11.pierH;
  const fly = EASE(k(tEffect, 560));
  const settle = sp(tGroup, 11, 170);
  const beamY = pierTop - S11.beamH / 2 - S11.gap * (1 - Math.min(1, settle));
  const pierIn = sp(c("held", from), 12, 160);
  return (
    <Scene from={from} to={to}>
      <Say y={150} t={from} text="Every key secondary goal met" size={56} color={COLORS.paper} out={tEffect - 300} />
      {S11.xs.map((x, i) => {
        const p = pierIn;
        if (p <= 0) return null;
        return (
          <div key={i} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-2200, 0, Math.min(1.04, p))) }}>
            <div style={shadow(x, S11.floor + 6, S11.pierW + 30, 0.45 * clamp01(p))} />
            <Puck x={x} y={S11.floor - S11.pierH / 2} w={S11.pierW} h={S11.pierH} d={120} r={30} front={G_WHITE} side={SIDE_W}>
              <Pop t={i === 0 ? tLg : tWider}><div style={label(COLORS.ink, i === 0 ? 36 : 44)}>{i === 0 ? "Lennox-Gastaut" : "Other DEEs"}</div></Pop>
            </Puck>
          </div>
        );
      })}
      {fly > 0 ? (
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-2600, 40, fly)) }}>
          <Puck x={960} y={beamY} w={S11.beamW} h={S11.beamH} d={110} r={26} front={G_RED} side={RED_SIDE} />
        </div>
      ) : null}
    </Scene>
  );
};

// ═ S12 ─ "The most common side effects were sleepiness, lower appetite, weight loss, constipation and upper respiratory
//        infections. Most were mild to moderate."   3 rows (F3), one type scale; folded leaflet flies in and unfolds
const S12 = { x: 960, w: 1120, top: 190, ph: 160 };
const Panel: React.FC<{ children?: React.ReactNode; first?: boolean }> = ({ children, first }) => (
  <div style={{ position: "absolute", left: 0, top: 0, width: S12.w, height: S12.ph, borderRadius: first ? "22px 22px 0 0" : 0,
    background: "linear-gradient(180deg,#ffffff,#eeeeee)", borderBottom: "2px solid #d6d6d6", display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: 6, lineHeight: 1 }}>{children}</div>
);
const ROW = 42;
export const LeafletUnfolds: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tMost = c("most", from), tEff = c("effects", from), tSleep = c("sleepiness,", from), tLower = c("lower", from), tWeight = c("weight", from);
  const tCon = c("constipation", from), tUpper = c("upper", from), tMild = c("mild", from);
  const fly = EASE(k(tMost, 500));
  const a2 = -180 * (1 - EASE_IO(k(tEff, 560))), a3 = 180 * (1 - EASE_IO(k(tEff, 560)));
  const open = clamp01(k(tEff, 560));
  return (
    <Scene from={from} to={to}>
      {fly > 0 ? (
        <Layer zz={10} style={{ transform: `translateZ(${lerp(-2400, 0, fly)}px) rotateZ(${lerp(-12, 0, fly)}deg)` }}>
          <div style={shadow(S12.x, S12.top + S12.ph * (1 + 2 * open) + 24, S12.w * 0.9, 0.35)} />
          <div style={{ ...abs(S12.x - S12.w / 2, S12.top), width: S12.w, height: S12.ph, transformStyle: "preserve-3d", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.3))" }}>
            <Panel first>
              <Pop t={tSleep}><div style={label(COLORS.ink, ROW)}>Sleepiness</div></Pop>
            </Panel>
            <div style={{ position: "absolute", left: 0, top: S12.ph, width: S12.w, height: S12.ph, transformStyle: "preserve-3d", transformOrigin: "50% 0", transform: `rotateX(${a2}deg)` }}>
              <Panel>
                <div style={{ display: "flex", gap: 14 }}>
                  <Pop t={tLower}><div style={label(COLORS.ink, ROW)}>Lower appetite</div></Pop>
                  <Pop t={tWeight}><div style={label(COLORS.ink, ROW)}>· weight loss</div></Pop>
                </div>
              </Panel>
              <div style={{ position: "absolute", left: 0, top: S12.ph, width: S12.w, height: S12.ph, transformStyle: "preserve-3d", transformOrigin: "50% 0", transform: `rotateX(${a3}deg)` }}>
                <Panel>
                  <div style={{ display: "flex", gap: 14 }}>
                    <Pop t={tCon}><div style={label(COLORS.ink, ROW)}>Constipation</div></Pop>
                    <Pop t={tUpper}><div style={label(COLORS.ink, ROW)}>· upper respiratory infections</div></Pop>
                  </div>
                </Panel>
              </div>
            </div>
          </div>
        </Layer>
      ) : null}
      <Fall t={tMild} x={S12.x} floor={S12.top + S12.ph * 3 + 68} h={600}>
        <Layer zz={60}>
          <Puck x={S12.x} y={S12.top + S12.ph * 3 + 20} w={620} h={96} d={50} r={22} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 48)}>Most mild to moderate</div></Puck>
        </Layer>
      </Fall>
    </Scene>
  );
};

// ═ S13 ─ "Bexicaserin acts on a single serotonin receptor, called 5-HT2C."
// five identical locks on a membrane strip; the red key flies out of depth into the middle lock on "single", turns on
// "receptor," and that lock goes ink; "5-HT2C" prints on its face on "called"
const S13 = { stripY: 680, D: 190, gapX: 265, hit: 2 };
const lockX = (i: number) => 960 + (i - 2) * S13.gapX;
const lockY = S13.stripY - 35 - S13.D / 2;
const holeY = lockY - 14;
const Keyhole: React.FC = () => (
  <div style={{ position: "relative", width: 40, height: 74 }}>
    <div style={{ position: "absolute", left: 3, top: 0, width: 34, height: 34, borderRadius: "50%", background: "#050505", boxShadow: "inset 0 4px 6px rgba(0,0,0,0.9)" }} />
    <div style={{ position: "absolute", left: 10, top: 24, width: 20, height: 46, background: "#050505", clipPath: "polygon(30% 0,70% 0,100% 100%,0 100%)" }} />
  </div>
);
export const SeatsInSocket: React.FC<Win> = ({ from, to }) => {
  const { k, z } = useVx();
  const tActs = c("acts", from), tSingle = c("single", from), tRec = c("receptor,", from), tCalled = c("called", from);
  const fly = k(tActs, tSingle - tActs);
  const f = 1 - (1 - fly) * (1 - fly);
  const turn = EASE_IO(k(tRec, 300));
  const kx = lerp(lockX(S13.hit) - 480, lockX(S13.hit), f), ky = lerp(holeY - 300, holeY, f), kz = lerp(-2200, 70, f);
  const ink = turn > 0.5;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 300} x={960} floor={S13.stripY + 35} h={700} dust={COLORS.ink}>
        <Layer zz={0}>
          <div style={shadow(960, S13.stripY + 40, 1400, 0.3)} />
          <Puck x={960} y={S13.stripY} w={1380} h={70} d={140} r={35} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 34)}>Serotonin receptors</div></Puck>
          {Array.from({ length: 5 }, (_, i) => {
            const hit = i === S13.hit && ink;
            return (
              <Puck key={i} x={lockX(i)} y={lockY} w={S13.D} h={S13.D} d={90} r="50%" front={hit ? G_INK : G_WHITE} side={hit ? SIDE_I : SIDE_W}>
                <div style={{ position: "absolute", left: S13.D / 2 - 20, top: S13.D / 2 - 14 - 17 }}><Keyhole /></div>
                {i === S13.hit ? <div style={{ position: "absolute", bottom: 34, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Pop t={tCalled}><div style={label(COLORS.paper, 30)}>5-HT2C</div></Pop></div> : null}
              </Puck>
            );
          })}
        </Layer>
      </Fall>
      {fly > 0 ? (
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(kz) }}>
          {/* the key seen end-on: stem stub in the keyhole, bow above it; it turns about the keyhole */}
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${kx}px ${ky}px`, transform: `rotate(${lerp(-40, 0, f) - 90 * turn}deg)` }}>
            <Puck x={kx} y={ky - 22} w={20} h={44} d={20} r={8} front={G_RED} side={RED_SIDE} />
            <div style={{ ...abs(kx - 32, ky - 104), width: 64, height: 64, borderRadius: "50%", border: "16px solid #e8222d", boxSizing: "border-box", boxShadow: "0 8px 14px rgba(0,0,0,0.3)", transform: "translateZ(10px)" }} />
          </div>
        </div>
      ) : null}
    </Scene>
  );
};

// ═ S14 ─ "Lundbeck says it calms overexcited brain circuits from two directions at once."  (over neuron footage)
// two fader tracks linked by one cable over a top bar: when one knob goes up, the other goes down (one linked move)
const S14 = { xs: [760, 1160] as const, top: 300, bot: 700, baseY: 770, mid: 500, hi: 360, lo: 640 };
export const LinkedFaders: React.FC<Win> = ({ from, to }) => {
  const { k, sp, z } = useVx();
  const tSays = c("says", from), tOver = c("overexcited", from), tFrom = c("from", from);
  // the console flies in from depth; "Lundbeck says" prints on "says"; on "overexcited" the excite knob snaps up into the red
  // zone (calm drops); on "from" the pair reverses in one move: excite down, calm up
  const fly = sp(from + 100, 12, 150);
  const up = EASE_IO(k(tOver, 300)), back = EASE_IO(k(tFrom, 600));
  const ex = lerp(lerp(S14.mid, S14.hi, up), S14.lo, back), ca = lerp(lerp(S14.mid, S14.lo, up), S14.hi, back);
  const barY = S14.top - 60;
  const Knob: React.FC<{ x: number; y: number; red?: boolean; text: string }> = ({ x, y, red, text }) => (
    <Puck x={x} y={y} w={170} h={64} d={70} r={20} front={red ? G_RED : G_WHITE} side={red ? RED_SIDE : SIDE_W}><div style={label(red ? COLORS.paper : COLORS.ink, 32)}>{text}</div></Puck>
  );
  if (fly <= 0) return null;
  return (
    <Scene from={from} to={to}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-2400, 0, Math.min(1.03, fly))) }}>
        <div style={shadow(960, S14.baseY + 50, 900, 0.5)} />
        <Puck x={960} y={S14.baseY} w={860} h={90} d={150} r={24} front={G_WHITE} side={SIDE_W}><Pop t={tSays}><div style={label(COLORS.ink, 36)}>Lundbeck says: less excitation, more calm</div></Pop></Puck>
        {/* top bar the cable runs over */}
        <Puck x={960} y={barY} w={S14.xs[1] - S14.xs[0] + 90} h={40} d={50} r={20} front={G_GREY} side={SIDE_W} />
        {S14.xs.map((x, i) => (
          <Puck key={i} x={x} y={(S14.top + S14.bot) / 2} w={70} h={S14.bot - S14.top} d={50} r={35} front={G_GREY} side={SIDE_W}>
            <div style={{ position: "absolute", left: 27, right: 27, top: 20, bottom: 20, borderRadius: 8, background: "#1a1a1a" }} />
            {i === 0 ? <div style={{ position: "absolute", left: 27, right: 27, top: 20, height: 90, borderRadius: 8, background: COLORS.accent }} /> : null}
          </Puck>
        ))}
        {/* the cable: up from each knob to the bar (in front of everything it joins, C10) */}
        {[ex, ca].map((y, i) => <div key={i} style={{ ...abs(S14.xs[i] - 4, barY), width: 8, height: y - 32 - barY, background: "#d9d9d9", borderRadius: 4, transform: "translateZ(70px)" }} />)}
        <div style={{ transformStyle: "preserve-3d", position: "absolute", inset: 0, transform: "translateZ(40px)" }}>
          <Knob x={S14.xs[0]} y={ex} red text="" />
          <Knob x={S14.xs[1]} y={ca} text="" />
        </div>
      </div>
    </Scene>
  );
};
