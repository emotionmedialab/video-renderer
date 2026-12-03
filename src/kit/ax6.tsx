// KIT · ax6 — chunk 6 (1:51.5–2:14.8): S19 red caps slam onto the C2 tokens above the S3 nerve, S20 a four-week wheel clicks round to one drip,
// S21 argenx's shelf with Vyvgart and a closed second door, S22 the door swings open.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_W, useVx, DARK, type Win } from "./ax";
import { IVBag } from "./ax1";
import { Nerve } from "./ax2";

// S19 ─ "Empasiprubart blocks C2, a protein in the complement system, the part of the immune response that marks nerves for damage."
const TOK = [700, 1000, 1300];
export const CapsC2: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tBlocks = c("blocks", from), tComp = c("complement", from), tImm = c("immune", from), tMarks = c("marks", from);
  const drift = EASE(k(from, tBlocks - from)); // the tokens sink toward the nerve until they are capped
  const lift = EASE_IO(k(tImm, 600)); // capped, they are held away from the nerve
  const y = lerp(250, 420, drift) - 70 * lift;
  return (
    <Scene from={from} to={to}>
      <Layer zz={10}><Nerve grow={1} snap={1} /></Layer>
      {TOK.map((x, i) => {
        const tc = tBlocks - 300 + i * 70, q = Math.min(1.08, sp(tc, 10, 150));
        return (
          <Layer key={i} zz={40}>
            <Puck x={x} y={y} w={120} h={120} d={50} r="50%" front={ms >= tc + 250 ? "linear-gradient(155deg,#5a5a5a,#2e2e2e)" : G_WHITE} side={ms >= tc + 250 ? "#1a1a1a" : "#9a9a9a"}><div style={label(ms >= tc + 250 ? "#9a9a9a" : COLORS.ink, 46)}>C2</div></Puck>
            {ms >= tc ? (
              <svg width={220} height={220} viewBox="-110 -110 220 220" style={{ position: "absolute", left: x - 110, top: y - 110 + lerp(-420, 0, Math.min(1, q)), transform: "translateZ(40px)", opacity: clamp01((ms - tc) / 80) }}>
                <path d="M -78 22 A 82 82 0 1 1 78 22" fill="none" stroke={COLORS.accent} strokeWidth={30} strokeLinecap="round" />
              </svg>
            ) : null}
          </Layer>
        );
      })}
      <div style={{ ...abs(0, 70), width: 1920, display: "flex", justifyContent: "center" }}><Pop t={tComp}><div style={label(COLORS.paper, 52)}>empasiprubart blocks C2, a complement protein</div></Pop></div>
      <div style={{ ...abs(0, 700), width: 1920, display: "flex", justifyContent: "center" }}><Pop t={tMarks}><div style={label("rgba(255,255,255,0.8)", 44)}>complement marks nerves for damage</div></Pop></div>
    </Scene>
  );
};

// S20 ─ "After the first doses, it is given as a short drip every four weeks."
const WH = { x: 1260, y: 520, r: 230 };
const BAG = { x: 620, base: 680, s: 1.15 };
export const FourWeeks: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tGiven = c("given", from), tFour = c("four", from);
  const STEP = 450;
  let rot = 0;
  // 1 is under the pointer at rest; three clicks bring 2, 3, then 4 (the drip week) under it
  for (let i = 0; i < 3; i++) rot += 90 * Math.min(1.06, sp(tGiven + i * STEP, 12, 140));
  const fill = EASE_IO(k(tFour - 150, 400)); // the fourth quarter fills red: the drip week
  const R = WH.r;
  // wedge for quarter 4 (centred on the left, 270°), swept open by `fill`
  const a0 = ((225 - 90) * Math.PI) / 180, a1 = ((225 + 90 * fill - 90) * Math.PI) / 180;
  const wedge = `M 0 0 L ${Math.cos(a0) * (R - 6)} ${Math.sin(a0) * (R - 6)} A ${R - 6} ${R - 6} 0 0 1 ${Math.cos(a1) * (R - 6)} ${Math.sin(a1) * (R - 6)} Z`;
  return (
    <Scene from={from} to={to}>
      <Fall t={from} x={BAG.x} floor={BAG.base} h={700}>
        <Layer zz={30}>
          <div style={{ ...abs(BAG.x - 4, -900), width: 8, height: 900 + BAG.base - 370 * BAG.s + 10, background: "#bdbdbd", borderRadius: 4 }} />
          <IVBag x={BAG.x} base={BAG.base} s={BAG.s} name="empasiprubart" size={24} />
        </Layer>
      </Fall>
      <Fall t={from} x={WH.x} floor={WH.y + WH.r} h={800} dust="#9a9a9a">
        <Layer zz={30}>
          <div style={shadow(WH.x, WH.y + WH.r + 30, WH.r * 1.6, 0.4)} />
          <Puck x={WH.x} y={WH.y} w={R * 2} h={R * 2} d={70} r="50%" front={G_STONE} side={SIDE_W} style={{ transform: `rotateZ(${-rot}deg)` }}>
            <div style={{ position: "relative", width: R * 2, height: R * 2 }}>
              {fill > 0 ? <svg width={R * 2} height={R * 2} viewBox={`${-R} ${-R} ${R * 2} ${R * 2}`} style={{ position: "absolute", inset: 0 }}><path d={wedge} fill={COLORS.accent} /></svg> : null}
              {[0, 1, 2, 3].map((q) => {
                const a = (q * 90 * Math.PI) / 180, rr = R * 0.66;
                return (
                  <div key={q} style={{ ...abs(R + Math.sin(a) * rr - 50, R - Math.cos(a) * rr - 50), width: 100, height: 100, display: "flex", alignItems: "center", justifyContent: "center", transform: `rotateZ(${rot}deg)` }}>
                    <div style={label(q === 3 && fill > 0.6 ? COLORS.paper : COLORS.ink, 76)}>{q + 1}</div>
                  </div>
                );
              })}
              <div style={{ ...abs(R - 40, R - 40), width: 80, height: 80, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%,#8a8a8a,#4a4a4a)" }} />
            </div>
          </Puck>
          <svg width={70} height={60} viewBox="0 0 70 60" style={{ position: "absolute", left: WH.x - 35, top: WH.y - R - 64, transform: "translateZ(50px)" }}><path d="M5 5 H65 L35 55 Z" fill={COLORS.accent} /></svg>
        </Layer>
      </Fall>
      <div style={{ ...abs(WH.x - 300, WH.y + R + 70), width: 600, display: "flex", justifyContent: "center" }}><Pop t={tFour}><div style={label(COLORS.ink, 54)}>every 4 weeks</div></Pop></div>
    </Scene>
  );
};

// ═ the shelf (S21 → S22 → S26): Vyvgart in the left slot, a closed door on the right
export const SH = { x: 960, top: 740, w: 1100, lip: 64, boxW: 300, boxH: 380, lx: 760, rx: 1160 };
export const ProductBox: React.FC<{ x: number; base: number; name: string; front?: string; color?: string; size?: number }> = ({ x, base, name, front = G_WHITE, color = COLORS.ink, size = 50 }) => (
  <Puck x={x} y={base - SH.boxH / 2} w={SH.boxW} h={SH.boxH} d={150} r={22} front={front} side="#9a9a9a">
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <div style={{ width: 120, height: 12, borderRadius: 6, background: COLORS.accent }} />
      <div style={label(color, size)}>{name}</div>
    </div>
  </Puck>
);
export const Shelf: React.FC<{ lipText?: React.ReactNode; door: number; glow?: number; noDoor?: boolean; open?: boolean; children?: React.ReactNode }> = ({ lipText, door, glow = 0, noDoor = false, open = false, children }) => (
  <>
    <div style={shadow(SH.x, SH.top + SH.lip + 10, SH.w * 1.05, 0.4)} />
    {/* the second slot: a recess behind a door hinged on its left edge; open = a stone frame round an empty, box-sized hole */}
    <Puck x={SH.rx} y={SH.top - SH.boxH / 2 - 6} w={SH.boxW + 30} h={SH.boxH + 20} d={40} r={26} front={open ? G_STONE : "linear-gradient(155deg,#2a2a2a,#111)"} side={open ? SIDE_W : "#000"}>
      {open
        ? <div style={{ width: SH.boxW, height: SH.boxH, borderRadius: 18, background: "linear-gradient(180deg,#1c1c1c 0%,#4a4a4a 100%)", boxShadow: `inset 0 34px 40px rgba(0,0,0,0.75), inset 14px 0 24px rgba(0,0,0,0.5), inset 0 0 ${60 * glow}px ${20 * glow}px rgba(229,36,45,${0.8 * glow})` }} />
        : <div style={{ width: SH.boxW - 40, height: SH.boxH - 40, borderRadius: 18, boxShadow: `inset 0 0 ${60 * glow}px ${20 * glow}px rgba(229,36,45,${0.8 * glow})` }} />}
    </Puck>
    {children}
    {noDoor ? null : <Puck x={SH.rx} y={SH.top - SH.boxH / 2 - 6} w={SH.boxW + 10} h={SH.boxH + 4} d={30} r={22} front={G_STONE} side={SIDE_W}
      style={{ transformOrigin: "100% 50%", transform: `translateZ(40px) rotateY(${110 * door}deg)` }}>
      <div style={{ position: "absolute", left: 30, top: "48%", width: 26, height: 26, borderRadius: "50%", background: "#6a6a6a" }} />
    </Puck>}
    <Puck x={SH.x} y={SH.top + SH.lip / 2} w={SH.w} h={SH.lip} d={160} r={14} front={G_WHITE} side="#9a9a9a" style={{ transform: "translateZ(60px)" }}>{lipText}</Puck>
  </>
);

// S21 ─ "For argenx, the bigger story isn't MMN alone. The company has one approved medicine, Vyvgart."
export const OneMedicine: React.FC<Win> = ({ from, to }) => {
  const tStory = c("bigger story", from), tCo = c("company", from), tMed = c("medicine,", from);
  return (
    <Scene from={from} to={to}>
      <Fall t={tStory} x={SH.x} floor={SH.top + SH.lip} h={900} dust={COLORS.paper}>
        <Layer zz={20}>
          <Shelf door={0} lipText={<Pop t={tCo}><div style={label(COLORS.ink, 34)}>argenx: approved medicines</div></Pop>}>
            <Fall t={tMed} x={SH.lx} floor={SH.top} h={800}><Layer zz={10}><ProductBox x={SH.lx} base={SH.top} name="Vyvgart" /></Layer></Fall>
          </Shelf>
        </Layer>
      </Fall>
    </Scene>
  );
};

// S22 ─ "Argenx says this result opens the door to a second."
export const DoorOpens: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tOpens = c("opens", from), tDoor = c("door", from);
  const door = EASE_IO(k(tOpens, 520));
  return (
    <Scene from={from} to={to}>
      <Layer zz={20}>
        <Shelf door={door} glow={door} lipText={<div style={label(COLORS.ink, 34)}>argenx: approved medicines</div>}>
          <ProductBox x={SH.lx} base={SH.top} name="Vyvgart" />
        </Shelf>
      </Layer>
      <div style={{ ...abs(SH.rx - 400, 200), width: 800, display: "flex", justifyContent: "center" }}><Pop t={tDoor}><div style={label(COLORS.paper, 50)}>argenx: a door to a second</div></Pop></div>
    </Scene>
  );
};
void G_RED; void DARK; void lerp;
