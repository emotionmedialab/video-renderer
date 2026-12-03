// KIT · ax2 — chunk 2 (0:14.4–0:33.0): S3 the motor nerve grows to the muscle, S4 the immune system strikes it and strength drains,
// S5 the grip gauge (spine: S13, S14 return to these seats), S6 a field of 100,000 dots with two red ones.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, DARK, type Win } from "./ax";

// ═ the motor nerve: cell body (left) → a cable of myelin beads → the muscle (right)
export const NERVE = { y: 560, bodyX: 330, bodyR: 96, beads: 6, beadW: 150, gap: 22, x0: 450, muscleX: 1600, muscleW: 250, muscleH: 330 };
const beadX = (i: number) => NERVE.x0 + i * (NERVE.beadW + NERVE.gap) + NERVE.beadW / 2;
const axonEnd = () => beadX(NERVE.beads - 1) + NERVE.beadW / 2;
export const Nerve: React.FC<{ grow: number; snap?: number; dark?: number[]; darkQ?: number; bodyFront?: string; core?: string }> = ({ grow, snap = 1, dark = [], darkQ = 0, bodyFront = G_WHITE, core = "#8a8a8a" }) => (
  <>
    {/* the axon core: a thin cable the beads sit on */}
    <div style={{ ...abs(NERVE.bodyX, NERVE.y - 9), width: (axonEnd() - NERVE.bodyX + 60) * clamp01(grow * 1.05), height: 18, borderRadius: 9, background: core }} />
    <Puck x={NERVE.bodyX} y={NERVE.y} w={NERVE.bodyR * 2} h={NERVE.bodyR * 2} d={90} r="50%" front={bodyFront} side="#9a9a9a">
      <div style={{ width: 54, height: 54, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #8a8a8a, #4a4a4a)" }} />
    </Puck>
    {Array.from({ length: NERVE.beads }, (_, i) => {
      const left = NERVE.x0 + i * (NERVE.beadW + NERVE.gap), reach = NERVE.x0 + (axonEnd() - NERVE.x0) * grow;
      if (reach <= left) return null;
      const bw = Math.min(lerp(NERVE.beadW + NERVE.gap + 2, NERVE.beadW, snap), reach - left);
      const hit = dark.includes(i) ? darkQ : 0;
      const g = Math.round(lerp(255, 70, hit));
      return (
        <Puck key={i} x={left + bw / 2} y={NERVE.y} w={bw} h={70} d={70} r={snap < 0.5 && i > 0 ? 8 : 35}
          front={`linear-gradient(155deg, rgb(${g},${g},${g}) 0%, rgb(${g - 20},${g - 20},${g - 20}) 60%, rgb(${g - 50},${g - 50},${g - 50}) 100%)`} side="#8a8a8a"
          />
      );
    })}
  </>
);
/** the muscle: a rounded red solid whose fill (strength) can drain */
export const Muscle: React.FC<{ fill?: number; text?: string; textT?: number }> = ({ fill = 1, text, textT = 0 }) => (
  <Puck x={NERVE.muscleX} y={NERVE.y} w={NERVE.muscleW} h={NERVE.muscleH} d={120} r={110} front="linear-gradient(155deg,#f2f2f2,#cfcfcf)" side="#8a8a8a" clip>
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: NERVE.muscleH * fill, background: G_RED }} />
    {text ? <div style={{ position: "relative" }}><Pop t={textT}><div style={label(fill > 0.5 ? COLORS.paper : COLORS.ink, 40)}>{text}</div></Pop></div> : null}
  </Puck>
);

// S3 ─ "The disease is multifocal motor neuropathy, or MMN."
export const NerveGrows: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tDis = c("disease", from), tMulti = c("multifocal", from), tMotor = c("motor", from), tNeuro = c("neuropathy,", from);
  const { sp } = useVx();
  const grow = EASE_IO(k(tNeuro, 500));
  const snap = Math.min(1.08, sp(tNeuro + 520, 10, 220)); // the sheath snaps into myelin beads, gaps open
  return (
    <Scene from={from} to={to}>
      <Say y={200} t={tMulti} text="Multifocal motor neuropathy (MMN)" size={78} color={COLORS.paper} />
      <Fall t={tDis} x={NERVE.bodyX} floor={NERVE.y + NERVE.bodyR} h={800} dust={COLORS.paper}>
        <Layer zz={30}><Nerve grow={grow} snap={snap} /></Layer>
      </Fall>
      <Fall t={tMotor} x={NERVE.muscleX} floor={NERVE.y + NERVE.muscleH / 2} h={900} dust={COLORS.paper}>
        <Layer zz={30}><Muscle text="muscle" textT={tMotor} /></Layer>
      </Fall>
    </Scene>
  );
};

// S4 ─ "The immune system attacks the nerves that move the muscles, and strength slowly fades."
const HITS = [1, 2, 4];
const Attacker: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <Puck x={x} y={y} w={96} h={96} d={60} r="50%" front={G_RED} side={DARK}>
    <svg width={56} height={56} viewBox="0 0 56 56"><path d="M28 52 V28 M28 28 L12 8 M28 28 L44 8" stroke="#fff" strokeWidth={9} strokeLinecap="round" fill="none" /></svg>
  </Puck>
);
export const Attack: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tImm = c("immune", from), tAtt = c("attacks", from), tNerves = c("nerves", from), tStr = c("strength", from), tFades = c("fades.", from);
  void tFades;
  const darkQ = EASE(k(tNerves, 400));
  const fill = lerp(1, 0.28, EASE_IO(k(tStr, 1500)));
  return (
    <Scene from={from} to={to}>
      <Layer zz={30}>
        <div style={shadow(NERVE.muscleX, NERVE.y + NERVE.muscleH / 2 + 6, 280, 0.25)} />
        <Nerve grow={1} dark={HITS} darkQ={darkQ} bodyFront={G_INK} core="#bdbdbd" />
        <Muscle fill={fill} text="strength" textT={tStr} />
      </Layer>
      <Say y={740} t={tImm} text="immune attack" size={60} color={COLORS.ink} out={tStr} />
      {HITS.map((b, i) => (
        <Fall key={b} t={tAtt + i * 140} x={beadX(b)} floor={NERVE.y - 35} h={700} dust={COLORS.accent}>
          <Layer zz={70}><Attacker x={beadX(b)} y={NERVE.y - 35 - 48} /></Layer>
        </Fall>
      ))}

    </Scene>
  );
};

// ═ the grip gauge (spine): a round dial on a handle. S13 sets the bar on it, S14 swings past it.
export const GAUGE = { x: 1300, y: 430, r: 200 };
const ang = (v: number) => -120 + 240 * v;
export const Gauge: React.FC<{ val: number; mark?: number; markQ?: number; x?: number; y?: number; r?: number; plate?: string; needle?: boolean }> = ({
  val, mark, markQ = 1, x = GAUGE.x, y = GAUGE.y, r = GAUGE.r, plate = "grip strength", needle = true,
}) => (
  <>
    <div style={shadow(x, y + r + 300, r * 1.6, 0.35)} />
    {/* handle: a D-shaped grip below the dial */}
    <Puck x={x} y={y + r + 140} w={r * 1.25} h={210} d={90} r="30px 30px 90px 90px" front={G_INK} side={SIDE_I}>
      {plate ? <div style={label(COLORS.paper, 36)}>{plate}</div> : null}
    </Puck>
    <Puck x={x} y={y} w={r * 2 + 34} h={r * 2 + 34} d={80} r="50%" front={G_INK} side={SIDE_I} />
    <Puck x={x} y={y} w={r * 2} h={r * 2} d={20} r="50%" front={G_WHITE} side="#9a9a9a" style={{ transform: "translateZ(42px)" }}>
      <svg width={r * 2} height={r * 2} viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`} style={{ display: "block" }}>
        {Array.from({ length: 13 }, (_, i) => {
          const a = ((ang(i / 12) - 90) * Math.PI) / 180, l = i % 3 === 0 ? 34 : 18;
          return <line key={i} x1={Math.cos(a) * (r - 22)} y1={Math.sin(a) * (r - 22)} x2={Math.cos(a) * (r - 22 - l)} y2={Math.sin(a) * (r - 22 - l)} stroke="#2a2a2a" strokeWidth={i % 3 === 0 ? 8 : 5} strokeLinecap="round" />;
        })}
        {mark !== undefined && markQ > 0 ? (() => {
          const a = ((ang(mark) - 90) * Math.PI) / 180;
          // the bar: a thick ink wedge from the rim toward the hub (never mistakable for a tick)
          const L = 120 * markQ, px = -Math.sin(a), py = Math.cos(a), R0 = r - 6, W0 = 26;
          return <path d={`M ${Math.cos(a) * R0 + px * W0} ${Math.sin(a) * R0 + py * W0} L ${Math.cos(a) * R0 - px * W0} ${Math.sin(a) * R0 - py * W0} L ${Math.cos(a) * (R0 - L)} ${Math.sin(a) * (R0 - L)} Z`} fill={COLORS.ink} strokeLinejoin="round" />;
        })() : null}
        {needle ? <g transform={`rotate(${ang(val)})`}>
          <path d={`M -11 0 L 0 ${-(r - 40)} L 11 0 Z`} fill={COLORS.accent} />
        </g> : null}
        <circle r={26} fill="#2a2a2a" />
      </svg>
    </Puck>
  </>
);

// S5 ─ "That is why this trial measured grip."  (Pexels: a hand squeezing a grip trainer, behind the gauge)
export const GripGauge: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tWhy = c("why", from), tMeas = c("measured", from);
  const val = lerp(0.04, 0.62, Math.min(1.05, sp(tMeas, 9, 140)));
  return (
    <Scene from={from} to={to}>
      <Fall t={tWhy} x={GAUGE.x} floor={GAUGE.y + GAUGE.r + 300} h={900} dust={COLORS.paper}>
        <Layer zz={30}><Gauge val={val} /></Layer>
      </Fall>
    </Scene>
  );
};

// S6 ─ "It is rare. Argenx estimates one or two diagnosed people in every hundred thousand."
// 100 blocks of 1,000 dots each (10 × 10 blocks, 50 × 20 dots a block, gutters between) = exactly 100,000. Two dots are red.
// The view dives into one block to find them, then pulls back; at full view the two are drawn as markers inside a ring.
const F = { x: 297, y: 196, bc: 10, br: 10, dc: 50, dr: 20, step: 2.4, gut: 14 };
const BW = F.dc * F.step, BH = F.dr * F.step;
const dotXY = (bx: number, by: number, dx: number, dy: number) => [bx * (BW + F.gut) + dx * F.step + F.step / 2, by * (BH + F.gut) + dy * F.step + F.step / 2];
const REDS = [dotXY(6, 3, 17, 7), dotXY(6, 3, 34, 13)];
export const Hundred: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tRare = c("rare.", from), tOne = c("one or two", from), tDiag = c("diagnosed", from), tHund = c("hundred thousand.", from);
  const unroll = EASE_IO(k(tRare, 600));
  const zin = EASE_IO(k(tOne - 200, 900)), zout = EASE_IO(k(tHund, 900));
  const zoom = lerp(1, 12, zin * (1 - zout));
  const fx = F.x + (REDS[0][0] + REDS[1][0]) / 2, fy = F.y + (REDS[0][1] + REDS[1][1]) / 2;
  const W = F.bc * BW + (F.bc - 1) * F.gut, H = F.br * BH + (F.br - 1) * F.gut;
  const dotR = Math.max(1.3, 5 / zoom); // a visible marker when pulled back, a true-size dot when dived in
  return (
    <Scene from={from} to={to}>
      <Layer zz={10} style={{ transformOrigin: `${fx}px ${fy}px`, transform: `scale(${zoom})` }}>
        <div style={{ ...abs(F.x, F.y), width: W * unroll, height: H, overflow: "hidden" }}>
          {Array.from({ length: F.bc * F.br }, (_, i) => {
            const bx = i % F.bc, by = Math.floor(i / F.bc);
            return <div key={i} style={{ ...abs(bx * (BW + F.gut), by * (BH + F.gut)), width: BW, height: BH,
              backgroundImage: "radial-gradient(circle, #8a8a8a 0.85px, transparent 1.05px)", backgroundSize: `${F.step}px ${F.step}px` }} />;
          })}
          {REDS.map(([x, y], i) => (ms >= tOne + i * 250 ? <div key={i} style={{ ...abs(x - dotR, y - dotR), width: dotR * 2, height: dotR * 2, borderRadius: "50%", background: COLORS.accent }} /> : null))}
        </div>
        {ms >= tHund + 500 ? (
          <div style={{ ...abs(fx - 34, fy - 34), width: 68, height: 68, borderRadius: "50%", border: `${4 / zoom}px solid ${COLORS.accent}`, opacity: EASE(k(tHund + 500, 200)) }} />
        ) : null}
      </Layer>
      <Layer zz={40}><Pop t={tDiag}><div style={{ ...abs(410, 820), width: 1100, height: 116, borderRadius: 55, background: COLORS.paper, boxShadow: "0 6px 24px rgba(0,0,0,0.18)",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 6 }}>
        <div style={{ display: "flex", gap: 20, alignItems: "baseline" }}>
          <div style={label(COLORS.ink, 44)}>1–2 diagnosed</div>
          <Pop t={tHund}><div style={label("#6a6a6a", 44)}>per 100,000 · argenx estimate</div></Pop>
        </div>
        <Pop t={tHund}><div style={label("#8a8a8a", 28)}>each block is 1,000 people</div></Pop>
      </div></Pop></Layer>
    </Scene>
  );
};
void G_RED; void Face; void lerp;
