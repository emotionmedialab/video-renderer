// KIT · ax1 — chunk 1 (0:00–0:14.4): S1 the question between two pedestals, S2 the equals sign tips into "better than".
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win } from "./ax";
import { Scatter } from "./v2style";

// ═ shared objects (reused by later chunks)
/** a pedestal slab with a label on its front face (centre x, floor y) */
export const Pedestal: React.FC<{ x: number; floor: number; w?: number; h?: number; rows?: [string, number][]; front?: string; side?: string; color?: string; children?: React.ReactNode }> = ({
  x, floor, w = 380, h = 150, rows = [], front = G_STONE, side = SIDE_W, color = COLORS.ink, children,
}) => (
  <>
    <div style={shadow(x, floor + 6, w * 1.1, 0.45)} />
    <Puck x={x} y={floor - h / 2} w={w} h={h} d={220} r={26} front={front} side={side}>{rows.length ? <Face rows={rows} color={color} gap={6} /> : children}</Puck>
  </>
);
/** an IV infusion bag: hanger tab, soft bag with pale fluid and a label, port at the bottom (centre x, bottom y) */
export const IVBag: React.FC<{ x: number; base: number; name?: string; s?: number; fill?: number; size?: number }> = ({ x, base, name = "IVIg", s = 1, fill = 1, size = 40 }) => {
  const w = 210 * s, h = 280 * s, top = base - 46 * s - h;
  return (
    <>
      <Puck x={x} y={top - 22 * s} w={70 * s} h={44 * s} d={20} r={14 * s} front={G_WHITE} side="#a8a8a8">
        <div style={{ width: 30 * s, height: 14 * s, borderRadius: 7 * s, background: "#7a7a7a" }} />
      </Puck>
      <Puck x={x} y={top + h / 2} w={w} h={h} d={46} r={`${46 * s}px ${46 * s}px ${70 * s}px ${70 * s}px`} front="linear-gradient(155deg,#ffffff 0%,#eef3f5 50%,#c9d3d7 100%)" side="#9aa5a9" clip>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.52 * fill, background: "linear-gradient(180deg,#f7e7b4,#e3c873)" }} />
        <div style={{ position: "absolute", left: 18 * s, right: 18 * s, top: h * 0.2, height: 64 * s, borderRadius: 12 * s, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 0 rgba(0,0,0,0.12)" }}>
          <div style={label(COLORS.ink, size * s)}>{name}</div>
        </div>
      </Puck>
      <Puck x={x} y={base - 23 * s} w={44 * s} h={46 * s} d={30} r={10 * s} front={G_GREY_PORT} side="#6a6a6a" />
    </>
  );
};
const G_GREY_PORT = "linear-gradient(155deg,#d0d0d0,#8a8a8a)";
/** a drug vial: grey cap, glass body, white label (centre x, bottom y) */
export const DrugVial: React.FC<{ x: number; base: number; name?: string; s?: number; size?: number }> = ({ x, base, name = "argenx", s = 1, size = 30 }) => (
  <>
    <Puck x={x} y={base - 120 * s} w={190 * s} h={240 * s} d={60} r={36 * s} front="linear-gradient(155deg,#f4f8fa 0%,#d9e2e6 55%,#aebbc0 100%)" side="#8d979b" clip>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 80 * s, background: "linear-gradient(180deg,#bfc9cd,#8e9a9f)" }} />
      <div style={{ position: "absolute", left: 14 * s, right: 14 * s, top: 70 * s, height: 64 * s, borderRadius: 10 * s, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={label(COLORS.ink, size * s)}>{name}</div>
      </div>
    </Puck>
    <Puck x={x} y={base - 262 * s} w={90 * s} h={44 * s} d={44} r={10 * s} front="linear-gradient(155deg,#e9eef0,#aab5b9)" side="#8d979b" />
    <Puck x={x} y={base - 306 * s} w={130 * s} h={50 * s} d={56} r={14 * s} front={G_INK} side={SIDE_I} />
  </>
);
/** two rounded bars: "=" at q=0, ">" at q=1 (the right ends meet at x + w/2) */
export const Sign: React.FC<{ x: number; y: number; q: number; front?: string; side?: string; w?: number }> = ({ x, y, q, front = G_RED, side = DARK, w = 300 }) => {
  const gap = 110, th = 62, ang = 27 * q;
  const bar = (dir: 1 | -1) => (
    <Puck x={x} y={y + dir * lerp(gap / 2, 0, q) + dir * 0} w={w} h={th} d={70} r={th / 2} front={front} side={side}
      style={{ transformOrigin: `${w - th / 2}px ${th / 2}px`, transform: `rotateZ(${dir === -1 ? ang : -ang}deg)` }} />
  );
  return <>{bar(-1)}{bar(1)}</>;
};

// S1 ─ "The trial asked a modest question. Is argenx's new drug as good as the treatment patients already get?"
const S1 = { floor: 760, L: 520, R: 1400, cx: 960, signY: 470 };
export const Question: React.FC<Win> = ({ from, to }) => {
  const { ms } = useVx();
  const tQ = c("question.", from), tDrug = c("drug", from), tGood = c("good", from), tTreat = c("treatment", from);
  void tGood;
  return (
    <Scene from={from} to={to}>
      {/* frame 0: the two empty pedestals already stand (cold open is never empty) */}
      <Layer zz={40}><Sign x={S1.cx} y={S1.signY + 30} q={0} w={240} /></Layer>
      <Fall t={tQ} x={S1.cx} floor={S1.signY - 60} h={800} dust={COLORS.paper}>
        <Layer zz={40}>
          <Puck x={S1.cx} y={S1.signY - 120} w={120} h={120} d={50} r="50%" front={G_WHITE} side="#9a9a9a"><div style={label(COLORS.ink, 84)}>?</div></Puck>
        </Layer>
      </Fall>
      <Fall t={tDrug} x={S1.L} floor={S1.floor} h={800} dust={COLORS.paper}><Layer zz={30}><div style={shadow(S1.L, S1.floor + 4, 260, 0.5)} /><DrugVial x={S1.L} base={S1.floor} name="new drug" s={1.25} /></Layer></Fall>
      {/* the IVIg bag is lowered on a cord from above and hangs (it never stands on a plinth) */}
      <Fall t={tTreat} x={S1.R} floor={S1.floor - 40} h={700}>
        <Layer zz={30}>
          <div style={{ ...abs(S1.R - 4, -900), width: 8, height: 900 + S1.floor - 40 - 46 * 1.2 - 280 * 1.2 - 44 * 1.2 + 10, background: "#bdbdbd", borderRadius: 4 }} />
          <IVBag x={S1.R} base={S1.floor - 40} s={1.2} />
        </Layer>
      </Fall>
    </Scene>
  );
};

// S2 ─ "The answer came back on December 2nd. It wasn't just as good. On every key measure, it was better."
const S2 = { cx: 960, y: 500, sx: 1037, lEnd: 862, rStart: 1240 };
export const Better: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tCame = c("came", from), tWasnt = c("wasn't", from), tJust = c("just", from), tGood = c("good.", from), tOn = c("On every", from),
    tMeasure = c("measure,", from), tBetter = c("better.", from);
  const tTip = tBetter - 560; // the tip lands ON "better." (M5)
  const q = ms < tTip ? 0 : Math.min(1.06, sp(tTip, 9, 160)) ;
  const dateOut = EASE_IO(k(tWasnt, 380));
  return (
    <Scene from={from} to={to}>
      {dateOut < 1 ? (
        <Fall t={tCame} x={S2.cx} floor={620} h={800} dust={COLORS.paper}>
          <Layer zz={40} style={{ opacity: 1 - dateOut, transform: `translateY(${-300 * dateOut}px) translateZ(${-600 * dateOut}px)` }}>
            <div style={shadow(S2.cx, 624, 330, 0.3)} />
            <Puck x={S2.cx} y={470} w={300} h={300} d={80} r={40} front={G_WHITE} side="#9a9a9a" clip>
              <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 78, background: G_INK, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={label(COLORS.paper, 40)}>Dec 2026</div>
              </div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 96, display: "flex", justifyContent: "center" }}><div style={label(COLORS.ink, 150)}>2</div></div>
            </Puck>
          </Layer>
        </Fall>
      ) : null}
      <Fall t={tJust} x={S2.cx} floor={S2.y + 90} h={900} dust={COLORS.paper}>
        <Layer zz={50}><Sign x={S2.sx} y={S2.y} q={q} front={G_WHITE} side="#9a9a9a" /></Layer>
      </Fall>
      {ms >= tTip + 560 ? <Scatter x={S2.sx + 120} y={S2.y} t={tTip + 560} seed={4} n={6} color={COLORS.paper} zz={90} /> : null}
      <Layer zz={30}>
        <div style={{ ...abs(S2.lEnd - 640, S2.y - 44), width: 640, display: "flex", justifyContent: "flex-end" }}><Pop t={tGood}><div style={label(COLORS.paper, 76)}>new drug</div></Pop></div>
        <div style={{ ...abs(S2.rStart, S2.y - 44), width: 520, display: "flex", justifyContent: "flex-start" }}><Pop t={tOn}><div style={label(COLORS.ink, 76)}>IVIg</div></Pop></div>
        <div style={{ ...abs(S2.cx - 700, 790), width: 1400, display: "flex", justifyContent: "center" }}><Pop t={tMeasure}><div style={label(COLORS.paper, 40)}>better on every key secondary measure</div></Pop></div>
      </Layer>
    </Scene>
  );
};
// unused-import guards (kept for later chunks' copy-paste)
void clamp01; void EASE; void G_INK;
