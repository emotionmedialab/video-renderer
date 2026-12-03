// KIT · ax3 — chunk 3 (0:33.0–0:55.7): S7 one bag on an empty IV pole, S8 strength line that dips between doses, S9 the years counter.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_INK, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, type Win } from "./ax";
import { IVBag } from "./ax1";

// S7 ─ "Worldwide, MMN has one approved treatment: IVIg, an antibody infusion made from donated blood plasma."
// An empty bag is hung on a lone stand; a bottle of donated plasma tips in and fills it (the literal "made from").
const P = { x: 760, floor: 870, top: 300, hook: 1000, baseX: 900, baseW: 820 };
const BAG_S = 0.95;
const BAG_BASE = P.top + 46 + (44 + 280 + 46) * BAG_S;
const BAG_TOP = BAG_BASE - 46 * BAG_S - 280 * BAG_S;
const Pole: React.FC = () => (
  <>
    <div style={shadow(P.baseX, P.floor + 4, P.baseW * 1.05, 0.5)} />
    <Puck x={P.baseX} y={P.floor - 50} w={P.baseW} h={100} d={160} r={24} front={G_INK} side={SIDE_I} />
    <Puck x={P.x} y={(P.top + P.floor - 100) / 2} w={26} h={P.floor - 100 - P.top} d={26} r={13} front="linear-gradient(90deg,#e8e8e8,#9a9a9a)" side="#6a6a6a" />
    <Puck x={(P.x + P.hook + 12) / 2} y={P.top} w={P.hook + 12 - P.x} h={24} d={24} r={12} front="linear-gradient(180deg,#e8e8e8,#9a9a9a)" side="#6a6a6a" />
    <svg width={40} height={50} style={{ position: "absolute", left: P.hook - 20, top: P.top + 8 }} viewBox="0 0 40 50">
      <path d="M20 0 V28 a10 10 0 1 1 -10 -10" stroke="#cfcfcf" strokeWidth={6} fill="none" strokeLinecap="round" />
    </svg>
  </>
);
const Bottle: React.FC<{ ang: number }> = ({ ang }) => (
  <>
    <Puck x={0} y={0} w={170} h={220} d={70} r={34} front="linear-gradient(155deg,#fbefc4 0%,#ecd58c 55%,#c9ad5a 100%)" side="#a88f45">
      <div style={{ width: 150, height: 92, borderRadius: 12, background: "#fff", transform: `rotateZ(${-ang}deg)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={label(COLORS.ink, 28)}>donated</div>
        <div style={label(COLORS.ink, 28)}>plasma</div>
      </div>
    </Puck>
    <Puck x={0} y={-130} w={80} h={40} d={50} r={10} front="linear-gradient(155deg,#e9eef0,#aab5b9)" side="#8d979b" />
  </>
);
export const OnePole: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tWorld = c("Worldwide,", from), tOne = c("one approved", from), tTreat = c("treatment:", from), tIvig = c("IVIg,", from),
    tInf = c("infusion", from);
  const rise = sp(tWorld + 150, 11, 150);
  // the bottle (label readable, upright) slides in landing on "infusion", tips, pours from ~"made" until the bag is full by
  // "donated", then sets down on the base plate beside the stand (F6: it lands >1s before the wipe)
  const T_IN = tInf - 300, T_TIP = tInf, T_POUR = tInf + 350, POUR = 650, T_BACK = T_POUR + POUR, BACK = 400;
  const inQ = EASE_IO(k(T_IN, 300));
  const back = EASE_IO(k(T_BACK, BACK));
  const tilt = EASE_IO(k(T_TIP, 350)) * (1 - back);
  const ang = -115 * tilt;
  const REST = { x: 1210, y: P.floor - 100 - 110 };
  const land = ms >= T_BACK + BACK ? 1 - 0.06 * Math.exp(-(ms - T_BACK - BACK) / 90) * Math.cos((ms - T_BACK - BACK) / 45) : 1;
  const BC = { x: lerp(1180, REST.x, back), y: lerp(235, REST.y, back) };
  const L = 140, rad = (ang * Math.PI) / 180;
  const mouth = { x: BC.x + L * Math.sin(rad), y: BC.y - L * Math.cos(rad) };
  const pour = clamp01((ms - T_POUR) / POUR);
  const streamOn = ms >= T_POUR && ms < T_BACK + 60;
  return (
    <Scene from={from} to={to}>
      <Layer zz={20} style={{ transform: `translateY(${lerp(700, 0, Math.min(1, rise))}px)` }}>
        <Pole />
        <div style={{ ...abs(P.baseX - P.baseW / 2, P.floor - 100), width: P.baseW, height: 100, display: "flex", alignItems: "center", justifyContent: "center", transform: "translateZ(82px)" }}>
          <Pop t={tOne}><div style={label(COLORS.paper, 40)}>the only approved MMN treatment</div></Pop>
        </div>
      </Layer>
      <Fall t={tTreat} x={P.hook} floor={BAG_BASE} h={800}>
        <Layer zz={40}>
          <IVBag x={P.hook} base={BAG_BASE} s={BAG_S} name={ms >= tIvig ? "IVIg" : ""} fill={1.35 * EASE(pour)} />
        </Layer>
      </Fall>
      {streamOn ? (
        <Layer zz={35}>
          <div style={{ ...abs(mouth.x - 9, mouth.y), width: 18, height: Math.max(0, BAG_TOP + 30 - mouth.y) * clamp01((ms - T_POUR) / 120), borderRadius: 9,
            background: "linear-gradient(180deg,#f7e7b4,#e3c873)", opacity: ms > T_BACK ? 1 - (ms - T_BACK) / 60 : 1 }} />
        </Layer>
      ) : null}
      {ms >= T_IN ? (
        <Layer zz={50}>
          <div style={{ ...abs(BC.x + lerp(600, 0, inQ), BC.y), width: 0, height: 0, transformOrigin: "0 0", transform: `rotateZ(${ang}deg) scaleY(${land})` }}><Bottle ang={ang} /></div>
        </Layer>
      ) : null}
    </Scene>
  );
};

// S8 ─ "It helps many patients. But some keep getting worse anyway, and argenx points to strength that dips between doses."
const CH = { x: 260, y: 250, w: 1400, h: 520, n: 7 };
const yAt = (t: number) => {
  // t in [0,1] across the chart: a dose every 1/n; strength jumps at a dose, sags until the next; the trend falls after the middle
  const seg = t * CH.n, i = Math.floor(seg), f = seg - i;
  const trend = t < 0.42 ? 0 : (t - 0.42) * 0.62;
  const v = 0.72 - trend - 0.2 * Math.pow(f, 1.4) + (i === 0 ? -0.08 * (1 - Math.min(1, f * 6)) : 0);
  return CH.y + CH.h * (1 - v);
};
let PLEN = 0;
const PATH = (() => {
  const pts: string[] = [];
  let px = 0, py = 0;
  for (let j = 0; j <= 420; j++) {
    const t = j / 420, seg = t * CH.n, f = seg - Math.floor(seg);
    const x = CH.x + CH.w * t;
    // a near-vertical rise right after each dose
    const y = f < 0.04 && t > 0.01 ? lerp(yAt(t - 0.0001), yAt(t), f / 0.04) : yAt(t);
    if (j) PLEN += Math.hypot(x - px, y - py);
    px = x; py = y;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${pts.join("L")}`;
})();
export const Dips: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tHelps = c("helps", from), tWorse = c("worse", from), tDips = c("dips", from);
  const draw = ms < tWorse ? 0.42 * EASE_IO(k(tHelps, 1300)) : lerp(0.42, 1, EASE_IO(k(tWorse, 1800)));
  const len = PLEN + 4;
  const dipI = 5; // the highlighted gap between dose 5 and dose 6
  const dx0 = CH.x + (CH.w * dipI) / CH.n, dx1 = CH.x + (CH.w * (dipI + 1)) / CH.n;
  return (
    <Scene from={from} to={to}>
      <Layer zz={10}>
        <div style={{ ...abs(CH.x, CH.y + CH.h), width: CH.w, height: 6, borderRadius: 3, background: "#cfcfcf" }} />
        <div style={{ ...abs(CH.x - 6, CH.y), width: 6, height: CH.h + 6, borderRadius: 3, background: "#cfcfcf" }} />
        <div style={{ ...abs(CH.x + 18, CH.y - 30) }}><Pop t={tHelps}><div style={label("#6a6a6a", 36)}>strength</div></Pop></div>
      </Layer>
      {/* dose markers: a small IVIg drop lands on the time axis as the line reaches it */}
      {Array.from({ length: CH.n }, (_, i) => {
        const at = i / CH.n;
        if (draw < at - 0.001) return null;
        const t = at <= 0.42 ? tHelps + (1300 * at) / 0.42 * 0.6 : tWorse + 1800 * ((at - 0.42) / 0.58) * 0.6;
        const x = CH.x + CH.w * at;
        return (
          <Fall key={i} t={t} x={x} floor={CH.y + CH.h} h={500}>
            <Layer zz={30}>
              <IVBag x={x} base={CH.y + CH.h - 4} s={0.24} name="" />
            </Layer>
          </Fall>
        );
      })}
      <Layer zz={6}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, transform: "translate(8px, 14px)", filter: "blur(6px)" }}>
          <path d={PATH} fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
        </svg>
      </Layer>
      <Layer zz={34}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <path d={PATH} fill="none" stroke={COLORS.ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
        </svg>
      </Layer>
      {ms >= tDips ? (
        <Layer zz={36}>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, clipPath: `inset(0 ${1920 - dx1 + 4}px 0 ${dx0 + 6}px)`, opacity: EASE(k(tDips, 200)) }}>
            <path d={PATH} fill="none" stroke={COLORS.accent} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </Layer>
      ) : null}
      <div style={{ ...abs(dx0 - 400, 120), width: 800 + (dx1 - dx0), display: "flex", justifyContent: "center" }}>
        <Pop t={tDips}><div style={label(COLORS.ink, 44)}>argenx: strength dips between doses</div></Pop>
      </div>
    </Scene>
  );
};

// S9 ─ "One of the trial's investigators said this community has not seen a new treatment in more than two decades."
const Drum: React.FC<{ x: number; y: number; v: number }> = ({ x, y, v }) => {
  // a rolling digit drum showing the value v (0..9 continuous)
  const H = 190;
  return (
    <div style={{ ...abs(x - 80, y - H / 2), width: 160, height: H, overflow: "hidden", borderRadius: 26, background: "linear-gradient(180deg,#bdbdbd 0%,#ffffff 22%,#ffffff 78%,#bdbdbd 100%)" }}>
      <div style={{ transform: `translateY(${-v * H}px)` }}>
        {Array.from({ length: 11 }, (_, d) => (
          <div key={d} style={{ height: H, display: "flex", alignItems: "center", justifyContent: "center" }}><div style={label(COLORS.ink, 150)}>{d % 10}</div></div>
        ))}
      </div>
    </div>
  );
};
export const Decades: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tSaid = c("said", from), tComm = c("community", from), tMore = c("more than", from), tTwo = c("two decades.", from);
  const roll = EASE_IO(k(tMore, tTwo + 200 - tMore)); // years 0 → 20, landing on "two decades."
  const years = 20 * roll;
  const tens = Math.floor(years / 10) + (years % 10 > 9 ? (years % 10) - 9 : 0);
  const ones = years % 10;
  const BX = 960, BY = 420;
  return (
    <Scene from={from} to={to}>
      <Fall t={tComm} x={BX} floor={BY + 170} h={900} dust={COLORS.paper}>
        <Layer zz={40}>
          <div style={shadow(BX, BY + 176, 560, 0.35)} />
          <Puck x={BX} y={BY} w={560} h={340} d={160} r={50} front={G_INK} side={SIDE_I}>
            <div style={{ position: "relative", width: 560, height: 340 }}>
              <Drum x={170} y={140} v={Math.min(2, tens)} />
              <Drum x={345} y={140} v={ones} />
              <div style={{ ...abs(440, 60), width: 100, height: 160, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {ms >= tTwo + 200 ? <Pop t={tTwo + 200}><div style={label(COLORS.paper, 130)}>+</div></Pop> : null}
              </div>
              <div style={{ ...abs(0, 258), width: 560, display: "flex", justifyContent: "center" }}><div style={label(COLORS.paper, 40)}>years</div></div>
            </div>
          </Puck>
        </Layer>
      </Fall>
      <div style={{ ...abs(160, 700), width: 1600, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <Pop t={tSaid}><div style={label(COLORS.paper, 46)}>“has not seen treatment innovation for more than two decades”</div></Pop>
        <Pop t={tSaid}><div style={{ ...label(COLORS.paper, 34), fontWeight: 400 }}>EMPASSION investigator, UMC Utrecht</div></Pop>
      </div>
    </Scene>
  );
};
void G_WHITE; void Say;
