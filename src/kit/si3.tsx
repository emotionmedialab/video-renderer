// KIT · si3 — chunk 3 (1:10.6–1:43.7, "One pill" cont.): S11 an odometer drum rolls 0 → 1 approved as the tablet lands,
// S12 the tablet slides into the DPP1 block's socket and the block goes dark, S13 two flames drop through the Brinsupri rail,
// S14 sales blocks stack into a tower, S15 a bracket clamps the 2026 guidance span on a horizontal scale.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_I, useVx, DARK, type Win } from "./si";
import { Tablet } from "./si2";

const SIDE_W = "#9a9a9a";

// S11 ─ "Until August 2025, no medicine was approved for it. Brinsupri was the first,"
const CT = { x: 800, y: 540, w: 680, h: 330 };
const TB11 = { x: 1420, floor: 760 };
export const ApprovalCounter: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tUntil = c("Until", from), tNo = c("no", from), tBrin = c("Brinsupri", from);
  const rise = EASE(k(tUntil, 700));
  const roll = EASE_IO(k(tBrin + 100, 500));
  const dh = 220;
  return (
    <Scene from={from} to={to}>
      <Layer zz={10}>
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${(1 - rise) * 700}px)` }}>
          <div style={shadow(CT.x, CT.y + CT.h / 2 + 8, CT.w, 0.25)} />
          {/* a white odometer drum: a horizontal cylinder (shaded top and bottom) with one digit window */}
          <Puck x={CT.x} y={CT.y} w={CT.w} h={CT.h} d={160} r={CT.h / 2} front="linear-gradient(180deg,#a9a9a9 0%,#f4f4f4 28%,#ffffff 50%,#ececec 72%,#9d9d9d 100%)" side={SIDE_W}>
            <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
              <div style={{ position: "relative", width: 170, height: dh, overflow: "hidden", borderRadius: 18, background: "#1c1c1c" }}>
                {["0", "1"].map((d, i) => (
                  <div key={d} style={{ position: "absolute", left: 0, right: 0, top: (i - roll) * dh, height: dh, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={label(i === 1 ? COLORS.accent : COLORS.paper, 180)}>{d}</div>
                  </div>
                ))}
              </div>
              <div style={{ ...label(COLORS.ink, 40), whiteSpace: "normal", width: 330, lineHeight: 1.15 }}>approved for bronchiectasis</div>
            </div>
          </Puck>
        </div>
      </Layer>
      <div style={{ ...abs(CT.x - 500, CT.y - CT.h / 2 - 110), width: 1000, display: "flex", justifyContent: "center", transform: "translateZ(40px)" }}>
        <Pop t={tNo}><div style={label(COLORS.ink, 50)}>{roll > 0.5 ? "Since August 2025" : "Until August 2025"}</div></Pop>
      </div>
      <Fall t={tBrin} x={TB11.x} floor={TB11.floor} h={900} dust={COLORS.ink}>
        <Layer zz={40}>
          <div style={shadow(TB11.x, TB11.floor + 4, 230, 0.3)} />
          <Tablet x={TB11.x} y={TB11.floor - 105} d={210} />
        </Layer>
      </Fall>
    </Scene>
  );
};

// ═ a flame (a flare of inflammation): a rounded teardrop solid
const FLAME = "M50 0 C68 28 96 48 96 82 C96 114 74 136 50 136 C26 136 4 114 4 82 C4 58 22 46 30 22 C36 44 44 50 50 54 C52 36 50 18 50 0Z";
export const Flame: React.FC<{ x: number; base: number; s: number; color: string; edge?: string }> = ({ x, base, s, color, edge = "rgba(0,0,0,0.25)" }) => (
  <svg width={100 * s} height={140 * s} viewBox="0 0 100 140" style={{ position: "absolute", left: x - 50 * s, top: base - 138 * s, overflow: "visible" }}>
    <path d={FLAME} fill={edge} transform="translate(5 4)" />
    <path d={FLAME} fill={color} />
    <path d="M50 70 C60 86 70 94 70 108 C70 122 60 130 50 130 C40 130 30 122 30 108 C30 96 40 88 50 70Z" fill="rgba(255,255,255,0.35)" />
  </svg>
);

// S12 ─ "and the first of a new class of drugs, called DPP1 inhibitors, aimed at the inflammation that keeps the damage going."
const SW = { x: 820, y: 640, w: 420, h: 300, flameX: 1380, base: 790 };
const SOCK = { x: SW.x - 90, y: SW.y + 10, d: 130 };
export const SwitchBlocked: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tFirst = c("first", from), tDpp = c("DPP1", from), tInh = c("inhibitors,", from), tInfl = c("inflammation", from);
  const grow = sp(tFirst + 400, 10, 140);
  const slide = EASE(k(tInh, 600));
  const off = EASE_IO(k(tInh + 600, 300)); // the block and its feed go dark once the tablet is seated
  const dim = EASE_IO(k(tInfl, 700));
  const fs = lerp(0, 2.4, Math.min(1.05, grow)) * lerp(1, 0.32, dim);
  const blockFront = off > 0.5 ? "linear-gradient(180deg,#3a3a3a,#1e1e1e)" : G_WHITE;
  return (
    <Scene from={from} to={to}>
      <Fall t={tFirst} x={SW.x} floor={SW.y + SW.h / 2} h={800} dust={COLORS.paper}>
        <Layer zz={10}>
          <div style={shadow(SW.x, SW.y + SW.h / 2 + 6, SW.w, 0.3)} />
          <Puck x={SW.x} y={SW.y} w={SW.w} h={SW.h} d={160} r={30} front={blockFront} side={off > 0.5 ? DARK : SIDE_W}>
            {/* the socket: a round recess on the block's face, left of the name */}
            <div style={{ position: "absolute", left: SOCK.x - (SW.x - SW.w / 2) - SOCK.d / 2 - 6, top: SOCK.y - (SW.y - SW.h / 2) - SOCK.d / 2 - 6, width: SOCK.d + 12, height: SOCK.d + 12, borderRadius: "50%",
              background: "radial-gradient(circle at 50% 40%, #050505 0%, #2a2a2a 70%, #555 100%)" }} />
            <div style={{ position: "absolute", right: 34, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 4 }}>
              <div style={label(off > 0.5 ? "#8a8a8a" : COLORS.ink, 64)}>DPP1</div>
              <div style={label(off > 0.5 ? "#a0a0a0" : "#666", 34)}>enzyme</div>
            </div>
          </Puck>
          {/* the feed from the enzyme to the flare */}
          <div style={{ ...abs(SW.x + SW.w / 2, SW.base - 60), width: SW.flameX - SW.x - SW.w / 2 - 70, height: 26, borderRadius: 13, background: off > 0.5 ? "#4a1414" : G_INK, transform: "translateZ(20px)" }} />
        </Layer>
      </Fall>
      {fs > 0.02 ? (
        <Layer zz={30}>
          <div style={shadow(SW.flameX, SW.base + 4, 240 * fs / 2.4, 0.3)} />
          <Flame x={SW.flameX} base={SW.base} s={fs} color={COLORS.paper} />
        </Layer>
      ) : null}
      <div style={{ ...abs(SW.flameX - 260, SW.base + 40), width: 520, display: "flex", justifyContent: "center", transform: "translateZ(40px)" }}>
        <Pop t={tInfl}><div style={label(COLORS.paper, 44)}>inflammation</div></Pop>
      </div>
      <div style={{ ...abs(260, 220), width: 1400, display: "flex", justifyContent: "center", transform: "translateZ(40px)" }}>
        <Pop t={tDpp}><div style={{ ...label(COLORS.ink, 50), background: COLORS.paper, padding: "8px 24px", borderRadius: 14 }}>First of a new class: DPP1 inhibitors</div></Pop>
      </div>
      {slide > 0 ? (
        <Layer zz={70}>
          {/* the tablet slides in from the left like a key and seats in the socket, pushed in a step */}
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateX(${lerp(-900, 0, slide)}px) translateZ(${lerp(70, 40, off)}px)` }}>
            <Tablet x={SOCK.x} y={SOCK.y} d={SOCK.d - 8} />
          </div>
        </Layer>
      ) : null}
    </Scene>
  );
};

// S13 ─ "In the main trial, patients on it had about a fifth fewer flare-ups a year than on placebo."
const RL = { x0: 300, gap: 104, y: [450, 730], w: 1320 };
export const FifthFewer: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tTrial = c("trial,", from), tPat = c("patients", from), tFifth = c("fifth", from), tFewer = c("fewer", from);
  const ins = [EASE(k(tTrial, 600)), EASE(k(tPat, 600))];
  const fx = (i: number) => RL.x0 + 300 + i * RL.gap;
  return (
    <Scene from={from} to={to}>
      {[0, 1].map((r) => {
        const y = RL.y[r], sl = ins[r];
        if (sl <= 0) return null;
        return (
          <Layer key={r} zz={20}>
            <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateX(${(r === 0 ? -1 : 1) * lerp(1500, 0, sl)}px)` }}>
              {/* a thin rail with its name on the left end of its face */}
              <Puck x={RL.x0 + RL.w / 2} y={y + 24} w={RL.w} h={48} d={70} r={16} front={r === 0 ? G_WHITE : G_INK} side={r === 0 ? SIDE_W : SIDE_I}>
                <div style={{ position: "absolute", left: 26, top: 0, bottom: 0, display: "flex", alignItems: "center" }}>
                  <div style={label(r === 0 ? COLORS.ink : COLORS.paper, 32)}>{r === 0 ? "placebo" : "Brinsupri"}</div>
                </div>
              </Puck>
              {Array.from({ length: 10 }, (_, i) => {
                const out = r === 1 && i >= 8 ? EASE_IO(k(tFifth + (i - 8) * 160, 640)) : 0;
                if (out >= 1) return null;
                return (
                  <div key={i} style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${560 * out * out}px) translateZ(${-140 * out}px)`, opacity: 1 - clamp01((out - 0.7) / 0.3) }}>
                    <Flame x={fx(i)} base={y} s={0.7} color={out > 0 ? COLORS.accent : "#2b2b2b"} />
                  </div>
                );
              })}
            </div>
          </Layer>
        );
      })}
      <div style={{ ...abs(fx(8.5) - 220, RL.y[1] - 150), width: 440, display: "flex", justifyContent: "center", transform: "translateZ(50px)" }}>
        <Pop t={tFewer}><div style={{ ...label(COLORS.paper, 42), background: G_RED, padding: "6px 20px", borderRadius: 12 }}>about 1 in 5 fewer</div></Pop>
      </div>
      <div style={{ ...abs(260, 200), width: 1400, display: "flex", justifyContent: "center", transform: "translateZ(40px)" }}>
        <Pop t={tTrial}><div style={label("#333", 44)}>flare-ups a year, per 10 on placebo</div></Pop>
      </div>
    </Scene>
  );
};

// S14 ─ "Since its launch, Brinsupri has brought in $1.09 billion. $400.1 million of that came in the third quarter alone."
const TW = { x: 900, base: 830, w: 380, pxPerM: 0.56 };
const BLOCKS = [
  { m: 172.9, text: "2025" }, // $1.09B since launch − $917.1M in Jan–Sep 2026 (Insmed releases)
  { m: 517.0, text: "Jan–Jun 2026" }, // $917.1M − $400.1M
  { m: 400.1, text: "Jul–Sep 2026" },
];
export const SalesTower: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tLaunch = c("launch,", from), tBrought = c("brought", from), t109 = c("$1.09", from), tBil = c("billion.", from), t400 = c("$400.1", from);
  const ts = [tLaunch, tBrought, t109];
  const red = sp(t400, 12, 200);
  let y = TW.base;
  const seats = BLOCKS.map((b) => { const h = b.m * TW.pxPerM; const s = { top: y - h, h }; y -= h + 6; return s; });
  const topY = seats[2].top;
  return (
    <Scene from={from} to={to}>
      <div style={shadow(TW.x, TW.base + 6, TW.w * 1.1, 0.4)} />
      {BLOCKS.map((b, i) => {
        const on = i === 2 && red > 0.5;
        return (
          <Fall key={i} t={ts[i]} x={TW.x} floor={seats[i].top + seats[i].h} h={900} dust={COLORS.paper}>
            <Layer zz={20}>
              <Puck x={TW.x} y={seats[i].top + seats[i].h / 2} w={TW.w} h={seats[i].h} d={150} r={18} front={on ? G_RED : i === 0 ? G_GREY : G_WHITE} side={on ? DARK : SIDE_W}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  {on ? <div style={label(COLORS.paper, 64)}>$400.1M</div> : null}
                  <div style={label(on ? COLORS.paper : COLORS.ink, i === 0 ? 40 : on ? 36 : 46)}>{b.text}</div>
                </div>
              </Puck>
            </Layer>
          </Fall>
        );
      })}
      {/* the total: a bracket up the right side of the whole tower */}
      <div style={{ ...abs(TW.x + TW.w / 2 + 40, topY), width: 520, height: TW.base - topY, transform: "translateZ(60px)" }}>
        <Pop t={tBil}>
          <div style={{ display: "flex", alignItems: "center", height: TW.base - topY }}>
            <div style={{ width: 22, height: TW.base - topY, borderRadius: 11, border: "8px solid #fff", borderLeft: "none" }} />
            <div style={{ marginLeft: 30, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={label(COLORS.paper, 76)}>$1.09B</div>
              <div style={label("#bdbdbd", 36)}>since its Aug 2025 launch</div>
            </div>
          </div>
        </Pop>
      </div>
    </Scene>
  );
};

// S15 ─ "Insmed now expects $1.35 to $1.4 billion this year."
const RU = { x0: 380, x1: 1540, y: 660, h: 90, lo: 1.2, hi: 1.5 };
const rx = (v: number) => RU.x0 + ((RU.x1 - RU.x0) * (v - RU.lo)) / (RU.hi - RU.lo);
export const BandMarker: React.FC<Win> = ({ from, to }) => {
  const { k, ms, sp } = useVx();
  const tExp = c("expects", from), t135 = c("$1.35", from), t14 = c("$1.4", from), tBil = c("billion", from);
  const slideIn = EASE(k(tExp, 600));
  const band = EASE(k(t135, 500));
  const drop = ms >= t14 - 380 ? Math.min(1, (ms - (t14 - 380)) / 380) ** 2 : 0;
  const land = ms >= t14 ? sp(t14, 8, 220) : 0;
  const sq = land > 0 ? 1 - 0.14 * Math.sin(Math.min(1, land) * Math.PI) : 1;
  const a = rx(1.35), b = rx(1.4), top = RU.y - RU.h / 2;
  return (
    <Scene from={from} to={to}>
      {/* an empty horizontal scale, $1.2–1.5B: no fill, so nothing reads as a bar */}
      <Layer zz={10}>
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateX(${lerp(1600, 0, slideIn)}px)` }}>
          <div style={shadow((RU.x0 + RU.x1) / 2, RU.y + RU.h / 2 + 10, RU.x1 - RU.x0, 0.25)} />
          <Puck x={(RU.x0 + RU.x1) / 2} y={RU.y} w={RU.x1 - RU.x0 + 60} h={RU.h} d={90} r={22} front={G_WHITE} side={SIDE_W} />
          {[1.2, 1.3, 1.4, 1.5].map((v) => (
            <React.Fragment key={v}>
              <div style={{ ...abs(rx(v) - 4, RU.y + RU.h / 2 + 12), width: 8, height: 30, borderRadius: 4, background: COLORS.paper, transform: "translateZ(30px)" }} />
              <div style={{ ...abs(rx(v) - 100, RU.y + RU.h / 2 + 52), width: 200, display: "flex", justifyContent: "center", transform: "translateZ(30px)" }}><div style={label(COLORS.paper, 40)}>${v.toFixed(1)}B</div></div>
            </React.Fragment>
          ))}
        </div>
      </Layer>
      {/* the guidance span, flush in the rail, filling left to right from $1.35 to $1.40 */}
      {band > 0 ? (
        <Layer zz={60}>
          <div style={{ ...abs(a, top + 6), width: (b - a) * band, height: RU.h - 12, background: G_INK }} />
        </Layer>
      ) : null}
      {/* a bracket drops from above and clamps both ends of the span */}
      {drop > 0 ? (
        <Layer zz={90}>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${lerp(-700, 0, drop)}px) scale(1, ${sq})`, transformOrigin: `${(a + b) / 2}px ${top - 20}px` }}>
            <div style={{ ...abs(a - 14, top - 40), width: b - a + 28, height: RU.h + 60, border: `14px solid ${COLORS.paper}`, borderRadius: 16, boxShadow: "0 12px 18px rgba(0,0,0,0.3)" }} />
          </div>
        </Layer>
      ) : null}
      <div style={{ ...abs((a + b) / 2 - 450, top - 230), width: 900, display: "flex", justifyContent: "center", transform: "translateZ(80px)" }}>
        <Pop t={tBil}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={label(COLORS.paper, 72)}>$1.35–1.4B</div>
            <div style={label(COLORS.ink, 40)}>Insmed's 2026 Brinsupri guidance</div>
          </div>
        </Pop>
      </div>
    </Scene>
  );
};
