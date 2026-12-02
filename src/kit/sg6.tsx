// KIT · sg6 — chunk 6 (1:42.9–2:10.2): S17 the red $800M slab lands and the grey UP TO $750M slab hangs on cables, S18 the hung slab
// splits ($150M takes an FDA padlock, up to $600M takes U.S. SALES), S19 the deal box lid shuts, S20 the paid share fills to a shut FDA gate.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_GREY, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win , Pop } from "./sg";

import { Scatter } from "./v2style";
import { Building } from "./sg1";

// ═ money seats (S18, S24 return to them)
export const MONEY = { floor: 800, redX: 760, redW: 560, redH: 150, hangY: 380, greyW: 560, greyH: 130, bldX: 1420, cableTop: -40 };
const SIDE_G = "#5e5e5e";
/** the grey contingent slab on two cables; cx, cy = its centre */
export const HungSlab: React.FC<{ cx: number; cy: number; w: number; h: number; children?: React.ReactNode; locked?: number }> = ({ cx, cy, w, h, children }) => (
  <>
    {[-1, 1].map((d) => <div key={d} style={{ ...abs(cx + d * (w / 2 - 50) - 3, MONEY.cableTop), width: 6, height: cy - h / 2 - MONEY.cableTop, background: "#bdbdbd" }} />)}
    <Puck x={cx} y={cy} w={w} h={h} d={120} r={28} front={G_GREY} side={SIDE_G}>{children}</Puck>
  </>
);

// S17 ─ "[Now it is buying] the whole company: $800 million upfront, plus up to $750 million more."
export const Slabs: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const t800 = c("$800", from), tUp = c("upfront,", from), tUpTo = c("up to", from);
  const lower = EASE(k(tUpTo, 800));
  const greyY = lerp(-300, MONEY.hangY, lower);
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={MONEY.bldX} floor={MONEY.floor} dust="#8a8a8a"><Building x={MONEY.bldX} floor={MONEY.floor} name="F2G" s={1.1} /></Fall>
      <Fall t={t800} x={MONEY.redX} floor={MONEY.floor} h={800} dust={COLORS.paper}>
        <div style={shadow(MONEY.redX, MONEY.floor + 6, MONEY.redW, 0.5)} />
        <Puck x={MONEY.redX} y={MONEY.floor - MONEY.redH / 2} w={MONEY.redW} h={MONEY.redH} d={200} r={30} front={G_RED} side={DARK}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={label(COLORS.paper, 70)}>$800M</div>
            <div style={{ height: 34 }}><Pop t={tUp}><div style={label(COLORS.paper, 30)}>Upfront</div></Pop></div>
          </div>
        </Puck>
      </Fall>
      {ms >= tUpTo ? (
        <Layer zz={20}><HungSlab cx={MONEY.redX} cy={greyY} w={MONEY.greyW} h={MONEY.greyH}><Face rows={[["Up to $750M", 58], ["more", 26]]} color={COLORS.paper} gap={4} /></HungSlab></Layer>
      ) : null}
    </Scene>
  );
};

// S18 ─ "Of the extra, $150 million comes on FDA approval, and up to $600 million depends on US sales."  (locked-tranche-callback, made new)
export const SPLIT = { y: 450, h: 150, aX: 560, aW: 190, bX: 1110, bW: 760 }; // widths 1:4 = $150M : $600M
export const Padlock: React.FC<{ x: number; y: number; s?: number; name?: string }> = ({ x, y, s = 1, name = "FDA" }) => (
  <>
    <div style={{ ...abs(x - 40 * s, y - 70 * s), width: 80 * s, height: 80 * s, borderRadius: `${40 * s}px ${40 * s}px 0 0`, border: `${14 * s}px solid #2a2a2a`, borderBottom: "none", boxSizing: "border-box" }} />
    <Puck x={x} y={y + 20 * s} w={120 * s} h={90 * s} d={50 * s} r={18 * s} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 30 * s)}>{name}</div></Puck>
  </>
);
export const Split: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tExtra = c("extra,", from), t150 = c("$150", from), tAppr = c("FDA approval,", from), t600 = c("$600", from), tUS = c("U.S. sales.", from);
  const back = EASE(k(from + 80, 500)); // the S17 hung slab lowers back in on its seat
  const split = EASE_IO(k(tExtra, 600));
  const lock = sp(tAppr - 300, 10, 170);
  const tag = sp(tUS - 300, 9, 150);
  const aX = lerp(MONEY.redX - MONEY.greyW * 0.4, SPLIT.aX, split), bX = lerp(MONEY.redX + MONEY.greyW * 0.1, SPLIT.bX, split);
  const aW = lerp(MONEY.greyW * 0.2, SPLIT.aW, split), bW = lerp(MONEY.greyW * 0.8, SPLIT.bW, split);
  const y = lerp(-300, SPLIT.y, back);
  return (
    <Scene from={from} to={to}>
      <Layer zz={20}>
        {split <= 0 ? (
          <HungSlab cx={MONEY.redX} cy={y} w={MONEY.greyW} h={MONEY.greyH}><Face rows={[["Up to $750M", 58], ["more", 26]]} color={COLORS.paper} gap={4} /></HungSlab>
        ) : (
          <>
            <HungSlab cx={aX} cy={y} w={aW} h={SPLIT.h}><Pop t={Math.min(t150, tExtra + 380)}><Face rows={[["$150M", 44]]} color={COLORS.paper} /></Pop></HungSlab>
            <HungSlab cx={bX} cy={y} w={bW} h={SPLIT.h}><Pop t={t600}><Face rows={[["Up to $600M", 58], ["On U.S. sales", 22]]} color={COLORS.paper} gap={4} /></Pop></HungSlab>
          </>
        )}
      </Layer>
      {lock > 0 ? (
        <Layer zz={110} style={{ transform: `translateY(${lerp(-400, 0, Math.min(1, lock))}px)` }}><Padlock x={SPLIT.aX} y={SPLIT.y + SPLIT.h / 2 + 62} /></Layer>
      ) : null}
      {ms >= tAppr ? <Scatter x={SPLIT.aX} y={SPLIT.y + SPLIT.h / 2 + 90} t={tAppr} seed={11} n={5} color="#9a9a9a" zz={130} /> : null}
      {tag > 0 ? (
        <Layer zz={110}>
          {[0, 1, 2].map((i) => {
            const h = [70, 110, 160][i] * Math.min(1, tag);
            return <Puck key={i} x={SPLIT.bX - 70 + i * 70} y={SPLIT.y + SPLIT.h / 2 + 50 + 170 - h / 2} w={50} h={Math.max(4, h)} d={40} r={10} front={G_INK} side={SIDE_I} />;
          })}
          <div style={{ ...abs(SPLIT.bX - 120, SPLIT.y + SPLIT.h / 2 + 236), width: 240, height: 10, borderRadius: 5, background: "#3b3b3b" }} />
        </Layer>
      ) : null}
    </Scene>
  );
};

// S19 ─ "The deal is expected to close in January."  (the two companies drop into the box, the lid shuts)
const BOX = { x: 960, floor: 760, w: 620, h: 280, lidH: 60 };
export const LidShuts: React.FC<Win> = ({ from, to }) => {
  const { sp, k } = useVx();
  const tDeal = c("deal is", from), tExp = c("expected", from), tClose = c("close", from);
  const lid = sp(tClose, 12, 190);
  const top = BOX.floor - BOX.h;
  const drop = (i: number) => EASE_IO(k(tDeal + 70 + i * 260, 640)); // one at a time, seen the whole way down
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={BOX.x} floor={BOX.floor} h={700} dust={COLORS.paper}>
        <div style={shadow(BOX.x, BOX.floor + 6, BOX.w * 1.1, 0.5)} />
        {/* the two companies drop in behind the front face (S2 building, Shionogi's ink block), then are hidden inside */}
        {[0, 1].map((i) => {
          const q = drop(i);
          if (q <= 0) return null;
          const x = BOX.x + (i ? 130 : -130), y = lerp(top - 360, top + 170, q);
          return (
            <Layer key={i} zz={-40}>
              {i === 0
                ? <Puck x={x} y={y - 80} w={200} h={160} d={120} r={30} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 30)}>Shionogi</div></Puck>
                : <Puck x={x} y={y - 80} w={190} h={160} d={120} r={20} front={G_STONE} side={SIDE_W}><div style={label(COLORS.ink, 34)}>F2G</div></Puck>}
            </Layer>
          );
        })}
        {/* the open top: a dark interior plane lying back from the front rim (reads while the camera looks down) */}
        <div style={{ ...abs(BOX.x - BOX.w / 2 + 18, top), width: BOX.w - 36, height: 240, background: "linear-gradient(180deg,#141414,#3a3a3a)", borderRadius: 14,
          transformOrigin: "50% 0%", transform: "translateZ(125px) rotateX(-90deg)" }} />
        <Puck x={BOX.x} y={BOX.floor - BOX.h / 2} w={BOX.w} h={BOX.h} d={260} r={26} front={G_STONE} side={SIDE_W}>
          <div style={{ height: 50 }}><Pop t={tExp + 150}><div style={{ padding: "8px 22px", background: COLORS.ink, borderRadius: 12 }}><div style={label(COLORS.paper, 32)}>Close expected · January</div></div></Pop></div>
        </Puck>
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${BOX.x}px ${top}px`,
          transform: `translateZ(-130px) rotateX(${lerp(100, 0, Math.min(1.08, lid))}deg) translateZ(130px)` }}>
          <Puck x={BOX.x} y={top - BOX.lidH / 2 + 4} w={BOX.w + 30} h={BOX.lidH} d={280} r={20} front={G_INK} side={SIDE_I} />
        </div>
      </Fall>
    </Scene>
  );
};

// S20 ─ "Here is how we see it. Shionogi is paying most of the price before the FDA has said yes, for a drug the agency has already refused once."
const BAR = { y: 560, x0: 300, x1: 1620, h: 120, frac: 800 / 1550 };
export const FillToGate: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tMost = c("most of", from), tBefore = c("before the", from), tRef = c("already refused", from);
  const rise = sp(from + 150, 12, 170);
  const fill = EASE_IO(k(tMost, 900));
  const gate = sp(tBefore, 10, 170);
  const gx = BAR.x0 + (BAR.x1 - BAR.x0) * BAR.frac;
  const w = BAR.x1 - BAR.x0;
  return (
    <Scene from={from} to={to}>
      <Layer style={{ transform: `translateY(${lerp(500, 0, Math.min(1, rise))}px)` }}>
        <Puck x={(BAR.x0 + BAR.x1) / 2} y={BAR.y} w={w} h={BAR.h} d={140} r={36} front="linear-gradient(155deg,#3a3a3a,#1e1e1e)" side="#0e0e0e" clip>
          <div style={{ position: "relative", width: w, height: BAR.h }}>
            <div style={{ ...abs(0, 0), width: (gx - BAR.x0) * fill, height: BAR.h, background: G_WHITE }} />
            <div style={{ ...abs(0, 0), width: gx - BAR.x0, height: BAR.h, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Pop t={tMost + 600}><div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}><div style={label(COLORS.ink, 40)}>$800M upfront</div><div style={label("#4a4a4a", 22)}>of up to $1.55B</div></div></Pop>
            </div>
            <div style={{ ...abs(gx - BAR.x0, 0), width: BAR.x1 - gx, height: BAR.h, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div />
            </div>
          </div>
        </Puck>
      </Layer>
      {gate > 0 ? (
        <Layer zz={110} style={{ transform: `translateY(${lerp(-700, 0, Math.min(1, gate))}px)` }}>
          <Puck x={gx} y={(BAR.y - 208 + BAR.y + BAR.h / 2 + 30) / 2} w={46} h={208 + BAR.h / 2 + 30} d={110} r={16} front="repeating-linear-gradient(180deg,#ffffff 0px,#ffffff 40px,#2a2a2a 40px,#2a2a2a 80px)" side={SIDE_I} />
          <Puck x={gx} y={BAR.y - 262} w={360} h={108} d={60} r={22} front={G_INK} side={SIDE_I} style={{ transform: "translateZ(70px)" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}><div style={label(COLORS.paper, 30)}>FDA: no decision</div>
              <div style={{ height: 24 }}><Pop t={tRef}><div style={label("#bdbdbd", 22)}>Refused once · 2023</div></Pop></div></div>
          </Puck>
        </Layer>
      ) : null}
      <div style={{ display: ms < 0 ? "block" : "none" }} />
    </Scene>
  );
};
