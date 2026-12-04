// KIT · si1 — chunk 1 (0:00–0:35.6, "Still growing"): S1 the Dupixent pen and a € coin that swells, S2 a $41B tag swings onto an
// Insmed bottle, S3 the pen rides a ten-tick decade track to the exclusivity padlock, S4 ten € coins, four flip to Dupixent red.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, DARK, type Win } from "./si";

const SIDE_W = "#9a9a9a";

// ═ the Dupixent pre-filled pen, lying flat (6:1): ribbed grey needle-shield cap (left), white body with a liquid window and
// the name, a grey plunger button at the back (right)
export const Pen: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const W = 660 * s, H = 104 * s, capW = 150 * s, btnW = 46 * s;
  const bodyW = W - capW - btnW, bodyX = x - W / 2 + capW + bodyW / 2;
  return (
    <>
      <div style={shadow(x, y + H / 2 + 14 * s, W * 0.92, 0.3)} />
      <Puck x={x - W / 2 + capW / 2} y={y} w={capW} h={H * 0.9} d={80 * s} r={`${44 * s}px 10px 10px ${44 * s}px`} front={G_GREY} side={SIDE_W}>
        <div style={{ display: "flex", gap: 12 * s, marginLeft: 30 * s }}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 8 * s, height: H * 0.6, borderRadius: 4 * s, background: "rgba(0,0,0,0.22)" }} />)}
        </div>
      </Puck>
      <Puck x={bodyX} y={y} w={bodyW} h={H} d={90 * s} r={14 * s} front={G_WHITE} side={SIDE_W}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 * s }}>
          <div style={{ width: 110 * s, height: 40 * s, borderRadius: 10 * s, background: "#dfe7ee", border: `${3 * s}px solid #9aa9b6`, overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "68%", background: "linear-gradient(180deg,#f3e9a8,#d9c66a)" }} />
          </div>
          <div style={label(COLORS.ink, 40 * s)}>Dupixent</div>
        </div>
      </Puck>
      <Puck x={x + W / 2 - btnW / 2} y={y} w={btnW} h={H * 0.62} d={60 * s} r={`8px ${22 * s}px ${22 * s}px 8px`} front={G_GREY} side={SIDE_W} />
    </>
  );
};

// ═ the S1 hero coin: brass, with a reeded rim and an embossed face
const G_GOLD = "radial-gradient(circle at 36% 30%, #fff1b8 0%, #e8c25a 38%, #c4972c 70%, #8f6a17 100%)";
export const GoldCoin: React.FC<{ x: number; y: number; d: number; children?: React.ReactNode }> = ({ x, y, d, children }) => (
  <Puck x={x} y={y} w={d} h={d} d={d * 0.15} r="50%" front={G_GOLD} side="repeating-linear-gradient(90deg,#8f6a17 0 6px,#c4972c 6px 12px)">
    <div style={{ position: "absolute", inset: d * 0.03, borderRadius: "50%", border: `${d * 0.035}px dotted rgba(110,78,10,0.55)` }} />
    <div style={{ position: "absolute", inset: d * 0.1, borderRadius: "50%", boxShadow: "inset 0 6px 10px rgba(255,255,255,0.45), inset 0 -8px 12px rgba(90,60,5,0.45)" }} />
    {children}
  </Puck>
);
// ═ a € coin: a rounded solid disc with the figure on its face
export const Coin: React.FC<{ x: number; y: number; d: number; red?: boolean; children?: React.ReactNode }> = ({ x, y, d, red, children }) => (
  <Puck x={x} y={y} w={d} h={d} d={Math.max(24, d * 0.16)} r="50%" front={red ? G_RED : G_WHITE} side={red ? DARK : SIDE_W}>
    <div style={{ position: "absolute", inset: d * 0.07, borderRadius: "50%", border: `${Math.max(3, d * 0.022)}px solid ${red ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.18)"}` }} />
    {children}
  </Puck>
);

// S1 ─ "Sanofi's best-selling medicine, Dupixent, brought in €5.7 billion in a single quarter this year. Sales were up almost 35%."
const S1 = { penX: 470, penY: 560, coinX: 1200, coinY: 500, D: 380 };
export const PenCoin: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tEur = c("€5.7", from), tPct = c("up", from);
  // the coin comes in through depth lying flat, drops, and tips upright onto its edge, LANDING on "€5.7" (M5)
  const roll = EASE(k(tEur - 750, 520));
  const tip = sp(tEur - 260, 9, 200);
  const sq = tip > 0 ? 1 - 0.1 * Math.sin(Math.min(1, tip) * Math.PI) : 1;
  // on "35%" it swells: area +34.8% → diameter ×1.161, a spring that overshoots and stops
  const sw = sp(tPct, 9, 170);
  const scale = lerp(1, 1.161, Math.min(1.06, sw));
  return (
    <Scene from={from} to={to}>
      <Fall t={300} x={S1.penX} floor={S1.penY + 56} h={700} dust={COLORS.paper}>
        <Layer zz={20}><Pen x={S1.penX} y={S1.penY} /></Layer>
      </Fall>
      {roll > 0 ? (
        <Layer zz={40}>
          <div style={shadow(S1.coinX, S1.coinY + (S1.D * scale) / 2 + 24, S1.D * scale * 0.85, 0.35 * roll)} />
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${S1.coinX}px ${S1.coinY + S1.D / 2}px`, transform: `translateZ(${lerp(-2400, 0, roll)}px) translateY(${lerp(-420, 0, roll)}px) scale(${scale * (2 - sq)}, ${scale * sq})` }}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${S1.coinX}px ${S1.coinY + S1.D / 2}px`, transform: `rotateX(${lerp(84, 0, Math.min(1, tip))}deg)` }}>
              <GoldCoin x={S1.coinX} y={S1.coinY} d={S1.D}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, position: "relative" }}>
                  <div style={{ ...label("#5e430a", 104), textShadow: "0 2px 0 rgba(255,240,190,0.8), 0 -2px 0 rgba(80,55,5,0.5)" }}>€5.7B</div>
                  <div style={{ ...label("#5e430a", 34), textShadow: "0 1px 0 rgba(255,240,190,0.8)" }}>in Q3 2026</div>
                </div>
              </GoldCoin>
            </div>
          </div>
        </Layer>
      ) : null}
      <div style={{ ...abs(S1.coinX - 400, 820), width: 800, display: "flex", justifyContent: "center", transform: "translateZ(60px)" }}>
        <Pop t={tPct + 400}><div style={{ ...label(COLORS.paper, 46), background: COLORS.accent, padding: "8px 22px", borderRadius: 14 }}>+34.8% at constant currency</div></Pop>
      </div>
    </Scene>
  );
};

// ═ the Insmed medicine bottle: ink cap, white body with the name
const Bottle: React.FC<{ x: number; base: number }> = ({ x, base }) => (
  <>
    <div style={shadow(x, base + 6, 360, 0.35)} />
    <Puck x={x} y={base - 200} w={320} h={400} d={130} r={56} front={G_WHITE} side={SIDE_W}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ width: 240, height: 10, borderRadius: 5, background: COLORS.accent }} />
        <div style={label(COLORS.ink, 62)}>Insmed</div>
        <div style={label("#666", 30)}>medicines</div>
      </div>
    </Puck>
    <Puck x={x} y={base - 440} w={250} h={90} d={120} r={22} front={G_INK} side={SIDE_I} />
  </>
);
// S2 ─ "So why is Sanofi paying $41 billion for somebody else's medicines?"
const S2 = { x: 760, base: 860, hingeX: 1010, hingeY: 420 };
export const TagSwings: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tWhy = c("why", from), t41 = c("$41", from);
  // the cord swings down from the cap's edge and settles at 40° (spring overshoot, stops ~0.6s); the tag hangs square under its eyelet
  const sw = sp(t41 - 420, 8, 120);
  const ang = lerp(-80, 90, sw);
  const CORD = 120, TW = 300, TH = 330;
  return (
    <Scene from={from} to={to}>
      <Fall t={tWhy} x={S2.x} floor={S2.base} h={900} dust={COLORS.paper}>
        <Layer zz={20}><Bottle x={S2.x} base={S2.base} /></Layer>
      </Fall>
      <Fall t={tWhy} x={S2.x} floor={S2.base} h={900}>
        <Layer zz={20}><Puck x={(885 + S2.hingeX) / 2 + 6} y={S2.hingeY} w={S2.hingeX - 885 + 12} h={26} d={26} r={13} front={G_INK} side={SIDE_I} /></Layer>
      </Fall>
      {sw > 0 ? (
        <Layer zz={95}>
          <div style={{ position: "absolute", left: S2.hingeX, top: S2.hingeY, width: 0, height: 0, transformStyle: "preserve-3d", transform: `rotate(${ang}deg)`, transformOrigin: "0 0" }}>
            {/* the cord: from the cap's edge to the tag's eyelet, never through a solid */}
            <div style={{ position: "absolute", left: 0, top: -4, width: CORD, height: 8, borderRadius: 4, background: COLORS.ink }} />
            <div style={{ position: "absolute", left: CORD, top: 0, width: 0, height: 0, transform: `rotate(${-ang}deg)`, transformOrigin: "0 0" }}>
              <div style={{ position: "absolute", left: -TW / 2, top: -34, width: TW, height: TH, filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))" }}>
                <div style={{ position: "absolute", inset: 0, background: G_INK, clipPath: "polygon(50% 0, 100% 24%, 100% 100%, 0 100%, 0 24%)", borderRadius: 18 }} />
                <div style={{ position: "absolute", left: TW / 2 - 17, top: 17, width: 34, height: 34, borderRadius: 17, background: COLORS.accent }} />
                <div style={{ position: "absolute", left: 0, right: 0, top: 120, display: "flex", justifyContent: "center" }}><div style={label(COLORS.paper, 110)}>$41B</div></div>
              </div>
            </div>
          </div>
        </Layer>
      ) : null}
    </Scene>
  );
};

// ═ S3 ─ "Because Sanofi has already named the problem. Its chief executive, Belén Garijo, says the whole company is focused on life
// after Dupixent, over the next decade, as the drug heads toward losing its exclusivity."
const TR = { x0: 300, x1: 1620, y: 740, lockX: 1400 };
const tickX = (i: number) => TR.x0 + 60 + (i * (TR.x1 - TR.x0 - 120)) / 10;
const Padlock: React.FC<{ x: number; base: number; open: number }> = ({ x, base, open }) => (
  <>
    <div style={shadow(x, base + 4, 240, 0.3)} />
    {/* shackle: an ink arch that lifts and swings open */}
    <div style={{ position: "absolute", left: x - 70, top: base - 370, width: 140, height: 210, transformStyle: "preserve-3d",
      transformOrigin: "127px 210px", transform: `translateY(${-28 * open}px) rotateY(${-180 * open}deg)` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "70px 70px 0 0", border: "26px solid #3b3b3b", borderBottom: "none" }} />
    </div>
    <Puck x={x} y={base - 100} w={230} h={200} d={90} r={34} front={G_RED} side={DARK}>
      <div style={label(COLORS.paper, 34)}>exclusivity</div>
    </Puck>
  </>
);
export const DecadeTrack: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tNamed = c("named", from), tBelen = c("Belén", from), tCo = c("company", from), tDup = c("Dupixent,", from), tNext = c("next", from), tDec = c("decade,", from),
    tHeads = c("heads", from), tLose = c("losing", from);
  const ticks = EASE(k(tNext, 420));
  const ride = EASE_IO(k(tHeads, 800));
  const open = EASE(k(tLose, 450));
  const penX = lerp(TR.x0 + 260, TR.lockX - 115 - 40 - 238 - 120, ride);
  return (
    <Scene from={from} to={to}>
      <Say y={170} t={tNamed} text="Sanofi has named the problem" size={70} color={COLORS.ink} out={tBelen} />
      <Say y={190} t={tBelen + 340} text="CEO Belén Garijo: “post-Dupixent trajectory over the next decade”" size={48} color={COLORS.ink} />
      <Fall t={tCo} x={(TR.x0 + TR.x1) / 2} floor={TR.y + 26} h={800} dust={COLORS.ink}>
        <Layer zz={10}>
          <div style={shadow((TR.x0 + TR.x1) / 2, TR.y + 34, TR.x1 - TR.x0, 0.22)} />
          <Puck x={(TR.x0 + TR.x1) / 2} y={TR.y} w={TR.x1 - TR.x0} h={52} d={60} r={26} front={G_INK} side={SIDE_I} />
          {Array.from({ length: 11 }, (_, i) => (
            <div key={i} style={{ ...abs(tickX(i) - 5, TR.y + 34), width: 10, height: 40 * clamp01(ticks * 11 - i), borderRadius: 5, background: "#3b3b3b", transform: "translateZ(31px)" }} />
          ))}
        </Layer>
      </Fall>
      <Fall t={tDup} x={TR.x0 + 260} floor={TR.y - 26} h={700} dust={COLORS.ink}>
        <Layer zz={50}><div style={{ position: "absolute", inset: 0, transform: `translateX(${penX - (TR.x0 + 260)}px)` }}><Pen x={TR.x0 + 260} y={TR.y - 26 - 46} s={0.72} /></div></Layer>
      </Fall>
      <Fall t={tDec} x={TR.lockX} floor={TR.y - 26} h={800} dust={COLORS.ink}>
        <Layer zz={40}><Padlock x={TR.lockX} base={TR.y - 26} open={open} /></Layer>
      </Fall>
    </Scene>
  );
};

// ═ S4 ─ "Last quarter, close to four in every ten euros Sanofi made in sales came from that one drug."
const S4 = { y: 500, D: 128, gap: 156 };
const coinX = (i: number) => 960 + (i - 4.5) * S4.gap;
export const FourOfTen: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tClose = c("close", from), tFour = c("four", from), tEuros = c("euros", from), tSales = c("sales", from);
  return (
    <Scene from={from} to={to}>
      {Array.from({ length: 10 }, (_, i) => {
        // four coins flip (a squash-through-edge turn, no mirrored back face): the face swaps at the edge
        const f = i < 4 ? EASE_IO(k(tFour + i * 180, 300)) : 0;
        const sx = Math.abs(Math.cos(f * Math.PI));
        const red = f >= 0.5;
        return (
          <Fall key={i} t={tClose + i * 70} x={coinX(i)} floor={S4.y + S4.D / 2} h={700} dust={i === 9 ? COLORS.paper : undefined}>
            <Layer zz={30}>
              <div style={shadow(coinX(i), S4.y + S4.D / 2 + 12, S4.D * 0.8, 0.4)} />
              <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${coinX(i)}px ${S4.y}px`, transform: `scaleX(${Math.max(0.04, sx)})` }}>
                <Coin x={coinX(i)} y={S4.y} d={S4.D} red={red}><div style={label(red ? COLORS.paper : COLORS.ink, 58)}>€</div></Coin>
              </div>
            </Layer>
          </Fall>
        );
      })}
      {/* bracket + label over the four red coins */}
      <div style={{ ...abs(coinX(0) - S4.D / 2, S4.y - 210), width: coinX(3) - coinX(0) + S4.D, display: "flex", justifyContent: "center", transform: "translateZ(60px)" }}>
        <Pop t={tSales}><div style={{ ...label(COLORS.paper, 48), background: COLORS.accent, padding: "8px 24px", borderRadius: 14 }}>Dupixent · 39.5%</div></Pop>
      </div>
      <div style={{ ...abs(260, S4.y + 150), width: 1400, display: "flex", justifyContent: "center", transform: "translateZ(60px)" }}>
        <Pop t={tEuros}><div style={label(COLORS.paper, 48)}>of every €10 of Sanofi sales, Q3 2026</div></Pop>
      </div>
    </Scene>
  );
};
