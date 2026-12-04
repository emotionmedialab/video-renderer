// KIT · si2 — chunk 2 (0:35.6–1:10.6, "The price" + "One pill"): S5 Insmed's HQ trades a share for $175 cash, S6 a share token
// springs up a 46% riser, S7 the 2027 calendar unfolds and its first half lifts, S8 one tablet flies in from depth,
// S9 an airway grows, S10 the branch swells and a bead runs the infection → inflammation → damage cycle.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, DARK, type Win } from "./si";

const SIDE_W = "#9a9a9a";
/** a solid rotated about its own centre (zero-size pivot, so it never swings off-frame) */
const Rot: React.FC<{ x: number; y: number; deg: number; children: React.ReactNode }> = ({ x, y, deg, children }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 0, height: 0, transformStyle: "preserve-3d", transform: `rotate(${deg}deg)`, transformOrigin: "0 0" }}>
    <div style={{ position: "absolute", left: 0, top: 0, transformStyle: "preserve-3d" }}>{children}</div>
  </div>
);

// ═ a cash bundle: a stack of notes (edges showing) bound by a kraft paper band
export const Cash: React.FC<{ x: number; y: number; text: string; w?: number }> = ({ x, y, text, w = 300 }) => {
  const h = w * 0.44;
  return (
    <>
      {[3, 2, 1].map((i) => (
        <Puck key={i} x={x + i * 6} y={y + i * 9} w={w} h={h} d={60} r={10} front={i % 2 ? "#dcdcd4" : "#cfcfc6"} side="#a9a9a0" />
      ))}
      <Puck x={x} y={y} w={w} h={h} d={60} r={10} front="linear-gradient(135deg,#f4f4ee,#e2e2d8)" side="#b9b9b0">
        <div style={{ position: "absolute", inset: 10, border: "3px solid #9fa79a", borderRadius: 6 }} />
        <div style={{ position: "absolute", left: w * 0.06, top: -2, bottom: -2, width: w * 0.1, background: "linear-gradient(90deg,#b99a62,#d8bd86,#b99a62)" }} />
        <div style={{ position: "relative", marginLeft: w * 0.14, ...label(COLORS.ink, w * 0.12) }}>{text}</div>
      </Puck>
    </>
  );
};

// S5 ─ "Sanofi will pay $175 a share, in cash, for Insmed, a drugmaker based in New Jersey."
const HQ = { x: 960, base: 800, w: 560, h: 330 };
const Building: React.FC = () => (
  <>
    <div style={shadow(HQ.x, HQ.base + 6, HQ.w * 1.05, 0.25)} />
    <Puck x={HQ.x} y={HQ.base - HQ.h / 2} w={HQ.w} h={HQ.h} d={150} r={26} front={G_WHITE} side={SIDE_W}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
        <div style={label(COLORS.ink, 74)}>Insmed</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 62px)", gap: 18 }}>
          {Array.from({ length: 10 }, (_, i) => <div key={i} style={{ height: 40, borderRadius: 8, background: "linear-gradient(180deg,#8fb7d9,#4f7ea8)" }} />)}
        </div>
      </div>
    </Puck>
    <Puck x={HQ.x} y={HQ.base - HQ.h - 26} w={HQ.w + 50} h={56} d={170} r={18} front={G_INK} side={SIDE_I} />
  </>
);
export const ShareForCash: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tPay = c("pay", from), tShare = c("share,", from), tCash = c("cash,", from), tMaker = c("drugmaker", from);
  // the share chip pops up out of the roof; on "cash" it is swapped: it flies off left as the bundle drops into its place
  const up = EASE(k(tShare, 520));
  const off = EASE_IO(k(tCash, 520));
  const roofY = HQ.base - HQ.h - 54;
  const certY = roofY - 95 * up + 40;
  return (
    <Scene from={from} to={to}>
      <Fall t={tPay} x={HQ.x} floor={HQ.base} h={900} dust={COLORS.ink}>
        <Layer zz={10}><Building /></Layer>
      </Fall>
      {up > 0 && off < 1 ? (
        <Layer zz={60}>
          <div style={{ ...abs(HQ.x - 140, roofY - 18), width: 280, height: 18, borderRadius: 9, background: "#1c1c1c", transform: "translateZ(90px)" }} />
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", clipPath: off > 0 ? "none" : `inset(0 0 ${1080 - roofY + 9}px 0)`,
            transform: `translate(${-900 * off}px, ${-260 * off}px)`, opacity: 1 - clamp01((off - 0.7) / 0.3) }}>
            <Puck x={HQ.x} y={certY} w={250} h={150} d={14} r={8} front={G_STONE} side="#b9b9b9">
              <div style={{ position: "absolute", inset: 10, border: "4px solid #9a7b2e", borderRadius: 4 }} />
              <div style={label(COLORS.ink, 40)}>1 share</div>
            </Puck>
          </div>
        </Layer>
      ) : null}
      <Fall t={tCash + 260} x={HQ.x} floor={roofY} h={700} dust={COLORS.ink}>
        <Layer zz={60}><Cash x={HQ.x} y={roofY - 100} w={440} text="$175 / share" /></Layer>
      </Fall>
      <div style={{ ...abs(HQ.x - 500, HQ.base + 40), width: 1000, display: "flex", justifyContent: "center", transform: "translateZ(40px)" }}>
        <Pop t={tMaker}><div style={label("#444", 46)}>drugmaker · Bridgewater, New Jersey</div></Pop>
      </div>
    </Scene>
  );
};

// S6 ─ "That adds up to $41 billion, a 46% premium to Insmed's share price on November 18."
const LG = { lowX: 700, hiX: 1240, floor: 900, lowH: 300, w: 460 };
const HI_H = LG.lowH * 1.46;
export const RiserTelescopes: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tAdds = c("adds", from), t41 = c("$41", from), t46 = c("46%", from);
  const rise = sp(t41, 12, 150);
  const hiH = HI_H * Math.min(1.04, rise);
  return (
    <Scene from={from} to={to}>
      <Fall t={tAdds} x={LG.lowX} floor={LG.floor} h={800} dust={COLORS.paper}>
        <Layer zz={10}>
          <div style={shadow(LG.lowX, LG.floor + 6, LG.w, 0.4)} />
          <Puck x={LG.lowX} y={LG.floor - LG.lowH / 2} w={LG.w} h={LG.lowH} d={120} r={20} front={G_GREY} side="#5c5c5c">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div style={label(COLORS.ink, 48)}>Nov 18</div>
              <div style={label(COLORS.ink, 40)}>share price</div>
            </div>
          </Puck>
        </Layer>
      </Fall>
      {rise > 0 ? (
        <Layer zz={10}>
          <div style={shadow(LG.hiX, LG.floor + 6, LG.w, 0.4)} />
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", clipPath: `inset(0 0 ${1080 - LG.floor}px 0)` }}>
            <Puck x={LG.hiX} y={LG.floor - hiH / 2} w={LG.w} h={hiH} d={120} r={20} front={G_RED} side={DARK}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                <div style={label(COLORS.paper, 96)}>$41B</div>
                <Pop t={t46}><div style={{ ...label(COLORS.ink, 64), background: COLORS.paper, padding: "4px 20px", borderRadius: 12 }}>+46%</div></Pop>
              </div>
            </Puck>
          </div>
        </Layer>
      ) : null}
    </Scene>
  );
};

// S7 ─ "The deal is expected to close in the first half of 2027."
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const CAL = { y: 610, tw: 122, gap: 16, th: 150 };
const monthX = (i: number) => 960 + (i - 5.5) * (CAL.tw + CAL.gap);
export const HalfLifts: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tDeal = c("deal", from), tExp = c("expected", from), tHalf = c("first half", from);
  const unfold = EASE_IO(k(tDeal, 700));
  const fill = EASE_IO(k(tHalf, 600)) * 6;
  return (
    <Scene from={from} to={to}>
      <Layer zz={10}>
        <div style={shadow(960, CAL.y + CAL.th / 2 + 30, 1700, 0.25 * unfold)} />
        {/* the year bar, then twelve month tiles hinge up off the floor in one sweep */}
        <div style={{ ...abs(monthX(0) - CAL.tw / 2, CAL.y - CAL.th / 2 - 160), width: monthX(11) - monthX(0) + CAL.tw, height: 84, borderRadius: 20, background: G_INK,
          display: "flex", alignItems: "center", justifyContent: "center", transformOrigin: "50% 100%", transform: `translateZ(20px) rotateX(${lerp(-90, 0, unfold)}deg)`, opacity: clamp01(unfold * 4) }}>
          <div style={label(COLORS.paper, 54)}>2027</div>
        </div>
        {MONTHS.map((m, i) => {
          const u = EASE(clamp01(unfold * 1.6 - i * 0.05));
          const on = i < 6 && fill > i + 0.5;
          return (
            <div key={m} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${monthX(i)}px ${CAL.y + CAL.th / 2}px`, transform: `rotateX(${lerp(88, 0, u)}deg)` }}>
              <Puck x={monthX(i)} y={CAL.y} w={CAL.tw} h={CAL.th} d={40} r={16} front={on ? G_INK : G_WHITE} side={on ? SIDE_I : SIDE_W}>
                <div style={label(on ? COLORS.paper : COLORS.ink, 38)}>{m}</div>
              </Puck>
            </div>
          );
        })}
      </Layer>
      <div style={{ ...abs(monthX(0) - CAL.tw / 2, CAL.y + CAL.th / 2 + 24), width: 6 * (CAL.tw + CAL.gap) - CAL.gap, display: "flex", justifyContent: "center", transform: "translateZ(50px)" }}>
        <Pop t={tExp}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 6 * (CAL.tw + CAL.gap) - CAL.gap }}>
            <div style={{ width: "100%", height: 22, border: "7px solid #111", borderTop: "none", borderRadius: "0 0 10px 10px" }} />
            <div style={{ ...label(COLORS.ink, 46), background: COLORS.paper, padding: "8px 22px", borderRadius: 14 }}>expected close</div>
          </div>
        </Pop>
      </div>
    </Scene>
  );
};

// ═ the Brinsupri tablet: a round white rounded solid with a score line
export const Tablet: React.FC<{ x: number; y: number; d?: number }> = ({ x, y, d = 300 }) => (
  <Puck x={x} y={y} w={d} h={d} d={d * 0.32} r="50%" front="radial-gradient(circle at 38% 32%, #ffffff 0%, #f2f2f2 45%, #c9c9c9 100%)" side="#b5b5b5">
    <div style={{ width: d * 0.62, height: Math.max(6, d * 0.03), borderRadius: 6, background: "rgba(0,0,0,0.16)" }} />
  </Puck>
);
// S8 ─ "At the centre of the deal is one pill. Brinsupri, or brensocatib."
const PL = { x: 960, base: 720 };
export const TabletLands: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tCentre = c("centre", from), tOne = c("one", from), tBrin = c("Brinsupri,", from);
  const fly = EASE(k(tOne, 640));
  const land = ms >= tOne + 640 ? sp(tOne + 640, 8, 220) : 0;
  const sq = land > 0 ? 1 - 0.1 * Math.sin(Math.min(1, land) * Math.PI) : 1;
  const tabY = PL.base - 110 - 150;
  return (
    <Scene from={from} to={to}>
      <Fall t={tCentre} x={PL.x} floor={PL.base} h={800} dust={COLORS.paper}>
        <Layer zz={0}>
          <div style={shadow(PL.x, PL.base + 6, 560, 0.45)} />
          <Puck x={PL.x} y={PL.base - 55} w={520} h={110} d={220} r={55} front={G_INK} side={SIDE_I} />
        </Layer>
      </Fall>
      {fly > 0 ? (
        <Layer zz={60}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${PL.x}px ${tabY + 150}px`,
            transform: `translateZ(${lerp(-3200, 0, fly)}px) translateY(${lerp(-200, 0, fly)}px) scale(${2 - sq}, ${sq})` }}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${PL.x}px ${tabY}px`, transform: `rotateY(${lerp(360, 0, fly)}deg)` }}>
              <Tablet x={PL.x} y={tabY} />
            </div>
          </div>
        </Layer>
      ) : null}
      <div style={{ ...abs(PL.x - 600, PL.base + 60), width: 1200, display: "flex", justifyContent: "center", transform: "translateZ(80px)" }}>
        <Pop t={tBrin}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
            <div style={label(COLORS.paper, 72)}>Brinsupri</div>
            <div style={label("#bdbdbd", 46)}>(brensocatib)</div>
          </div>
        </Pop>
      </div>
    </Scene>
  );
};

// ═ the airway: a windpipe that splits into two bronchi (rounded solids)
const AW = { x: 960, top: 230, len: 330, w: 92, br: 300 };
const AIR = "linear-gradient(90deg,#9a9a9a,#ececec 45%,#bdbdbd)";
// S9 ─ "It treats bronchiectasis that isn't caused by cystic fibrosis."
export const AirwayGrows: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tTreats = c("It treats", from), tBron = c("bronchiectasis", from), tCaused = c("caused", from);
  const g = EASE_IO(k(tTreats, 700));
  const b = EASE_IO(clamp01(g * 2 - 1));
  const tr = AW.len * clamp01(g * 2);
  const fork = AW.top + AW.len;
  return (
    <Scene from={from} to={to}>
      <Layer zz={20}>
        <Puck x={AW.x} y={AW.top + tr / 2} w={AW.w} h={Math.max(1, tr)} d={70} r={AW.w / 2} front="linear-gradient(90deg,#9a9a9a,#ececec 45%,#bdbdbd)" side="#8a8a8a" />
        {Array.from({ length: 6 }, (_, i) => AW.top + 40 + i * 48 < AW.top + tr - 20 ? (
          <div key={i} style={{ ...abs(AW.x - AW.w / 2 - 6, AW.top + 40 + i * 48), width: AW.w + 12, height: 14, borderRadius: 7, background: "#6e6e6e", transform: "translateZ(38px)" }} />
        ) : null)}
        {b > 0.02 && [-1, 1].map((s) => (
          <Rot key={s} x={AW.x + s * Math.sin((35 * Math.PI) / 180) * (AW.br * b) / 2} y={fork + Math.cos((35 * Math.PI) / 180) * (AW.br * b) / 2 - 10} deg={-s * 35}>
            <Puck x={0} y={0} w={AW.w * 0.86} h={Math.max(1, AW.br * b)} d={64} r={AW.w * 0.43} front="linear-gradient(90deg,#9a9a9a,#ececec 45%,#bdbdbd)" side="#8a8a8a" />
          </Rot>
        ))}
      </Layer>
      <div style={{ ...abs(1240, 330), width: 600, display: "flex", flexDirection: "column", gap: 16, transform: "translateZ(60px)" }}>
        <Pop t={tBron}><div style={{ ...label(COLORS.paper, 54), background: G_RED, padding: "10px 24px", borderRadius: 14, display: "inline-block" }}>Bronchiectasis</div></Pop>
        <Pop t={tCaused}><div style={{ ...label("#444", 40), whiteSpace: "normal", width: 520, lineHeight: 1.2 }}>not caused by cystic fibrosis</div></Pop>
      </div>
    </Scene>
  );
};

// S10 ─ "The airways become permanently widened and get stuck in a cycle of infection, inflammation and lung damage."
const RING = { x: 960, y: 570, r: 190 };
const NODES = [
  { a: -90, text: "infection" },
  { a: 30, text: "inflammation" },
  { a: 150, text: "lung damage" },
];
const nodeXY = (a: number) => [RING.x + RING.r * Math.cos((a * Math.PI) / 180), RING.y + RING.r * Math.sin((a * Math.PI) / 180)] as const;
export const CycleRuns: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tAir = c("airways", from), tWide = c("widened", from), tCycle = c("cycle", from), tInf = c("of infection,", from) + 160, tInfl = c("inflammation and lung", from);
  const tube = EASE(k(tAir, 520));
  const wide = sp(tWide, 9, 150);
  const gone = EASE_IO(k(tCycle, 400)); // the airway retires (F2: nothing later acts on it) …
  const ring = EASE(k(tCycle + 250, 450)); // … and the ring lands in its place once the exit is past 60%
  // the bead runs the loop ONCE: infection (on its word) → inflammation (on its word) → lung damage (pinned 860 ms later), then stops
  const legA = EASE_IO(k(tInf, tInfl - tInf)), legB = EASE_IO(k(tInfl, 860));
  const ang = -90 + 120 * legA + 120 * legB;
  const [bx, by] = nodeXY(ang);
  const lit = [legA > 0 || false, legA >= 1, legB >= 1];
  return (
    <Scene from={from} to={to}>
      {gone < 1 ? (
        <Layer zz={20}>
          {/* S9's airway, same seat: the right bronchus swells to about twice its width on "widened"; the left stays normal for contrast */}
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${-760 * gone}px)`, opacity: (1 - gone) * tube }}>
            <Puck x={AW.x} y={AW.top + AW.len / 2} w={AW.w} h={AW.len} d={70} r={AW.w / 2} front={AIR} side="#8a8a8a" />
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} style={{ ...abs(AW.x - AW.w / 2 - 6, AW.top + 40 + i * 48), width: AW.w + 12, height: 14, borderRadius: 7, background: "#6e6e6e", transform: "translateZ(38px)" }} />
            ))}
            {[-1, 1].map((sd) => {
              const bw = sd === 1 ? AW.w * lerp(0.86, 1.9, Math.min(1.05, wide)) : AW.w * 0.86;
              return (
                <Rot key={sd} x={AW.x + sd * Math.sin((35 * Math.PI) / 180) * AW.br / 2} y={AW.top + AW.len + Math.cos((35 * Math.PI) / 180) * AW.br / 2 - 10} deg={-sd * 35}>
                  <Puck x={0} y={0} w={bw} h={AW.br} d={64} r={bw / 2} front={sd === 1 && wide > 0.3 ? "linear-gradient(90deg,#b0b0b0,#f4f4f4 45%,#c8c8c8)" : AIR} side="#8a8a8a" />
                </Rot>
              );
            })}
          </div>
          <div style={{ ...abs(AW.x + 230, AW.top + AW.len + 150), width: 640, transform: `translateY(${-760 * gone}px) translateZ(60px)`, opacity: 1 - gone }}>
            <Pop t={tWide}><div style={label(COLORS.paper, 50)}>permanently widened</div></Pop>
          </div>
        </Layer>
      ) : null}
      {ring > 0 ? (
        <Layer zz={30}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${RING.x}px ${RING.y}px`, transform: `scale(${lerp(0.4, 1, ring)})`, opacity: clamp01(ring * 2) }}>
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <circle cx={RING.x} cy={RING.y} r={RING.r} fill="none" stroke="#5a5a5a" strokeWidth={16} />
              {NODES.map((n, i) => {
                const a = ((n.a + 60) * Math.PI) / 180, [ax, ay] = [RING.x + RING.r * Math.cos(a), RING.y + RING.r * Math.sin(a)];
                const rot = n.a + 60 + 90;
                return <path key={i} d="M -22 -18 L 16 0 L -22 18 Z" fill="#8a8a8a" transform={`translate(${ax} ${ay}) rotate(${rot})`} />;
              })}
            </svg>
            {NODES.map((n, i) => {
              const [nx, ny] = nodeXY(n.a);
              return (
                <React.Fragment key={i}>
                  <Puck x={nx} y={ny} w={84} h={84} d={40} r="50%" front={lit[i] ? G_RED : G_WHITE} side={lit[i] ? DARK : SIDE_W} />
                  <div style={{ ...abs(nx + (n.a === -90 ? -200 : n.a === 30 ? 60 : -460), ny + (n.a === -90 ? -110 : -24)), width: n.a === -90 ? 400 : 400, display: "flex",
                    justifyContent: n.a === -90 ? "center" : n.a === 30 ? "flex-start" : "flex-end", transform: "translateZ(30px)" }}>
                    <div style={label(COLORS.paper, 42)}>{n.text}</div>
                  </div>
                </React.Fragment>
              );
            })}
            {legA > 0 ? <Puck x={bx} y={by} w={46} h={46} d={30} r="50%" front={COLORS.paper} side="#ccc" style={{ transform: "translateZ(40px)" }} /> : null}
          </div>
        </Layer>
      ) : null}
    </Scene>
  );
};
