// KIT · lb4 — chunk 4 (1:34–2:03, "The deal"): S15 a lab flask tips away and a till prints a "Bought" receipt, S16 a cash brick
// hovers until a longboard rolls in under it (the tablet rides at the front), S17 a money bag hooks onto a spring scale that reads
// the 2024 peak-sales estimate, S18 22 figures drop into a US outline (1 figure = 10,000 people).
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, type Win } from "./lb";
import { Pawn, SIDE_W, Tablet } from "./lb1";

const RED_SIDE = "#9e1119";

// ═ a tapered solid (stacked clipped layers): width W at the bottom, W*top at the top
const Taper: React.FC<{ x: number; base: number; W: number; H: number; top: number; d: number; front: string; side: string; children?: React.ReactNode }> = ({ x, base, W, H, top, d, front, side, children }) => {
  const clip = `polygon(${(1 - top) * 50}% 0, ${100 - (1 - top) * 50}% 0, 100% 100%, 0 100%)`;
  const n = Math.max(6, Math.round(d / 6));
  return (
    <div style={{ ...abs(x - W / 2, base - H), width: W, height: H, transformStyle: "preserve-3d" }}>
      {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", inset: 0, clipPath: clip, background: side, transform: `translateZ(${-d / 2 + (i * d) / n}px)` }} />)}
      <div style={{ position: "absolute", inset: 0, clipPath: clip, background: front, transform: `translateZ(${d / 2}px)`, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>{children}</div>
    </div>
  );
};

// ═ S15 ─ "Lundbeck did not discover this drug. It bought it."
const S15 = { floor: 800, fx: 620, tx: 1060, tillW: 480, tillH: 260, rW: 230, rH: 300 };
export const ReceiptPrints: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tDid = c("did", from), tNot = c("discover", from), tThis = c("this", from);
  // a lab flask stands; on "not" it tips over to the left and rolls out of frame (gone). A till lands on "did"; on "this" a
  // receipt prints up out of its slot ("Bought") and tears off with one small hop (stops)
  const roll = EASE_IO(k(tNot, 700)), tip = 0;
  const print = EASE(k(tThis, 600));
  const tear = sp(tThis + 600, 9, 160);
  const slotY = S15.floor - S15.tillH;
  const rh = S15.rH * print;
  return (
    <Scene from={from} to={to}>
      {roll < 1 ? (
        <Fall t={from + 300} x={S15.fx} floor={S15.floor} h={700}>
          <Layer zz={10}>
            <div style={{ position: "absolute", inset: 0, transformOrigin: `${S15.fx - 150}px ${S15.floor}px`, transform: `translateX(${-1100 * roll}px)` }}>
              <div style={shadow(S15.fx, S15.floor + 4, 320, 0.3 * (1 - tip))} />
              <Taper x={S15.fx} base={S15.floor} W={300} H={290} top={0.34} d={140} front={G_WHITE} side={SIDE_W}>
                <div style={{ width: "100%", height: 110, background: "linear-gradient(180deg,#3b3b3b,#151515)" }} />
              </Taper>
              <Puck x={S15.fx} y={S15.floor - 290 - 60} w={102} h={120} d={70} r={14} front={G_WHITE} side={SIDE_W} />
              <Puck x={S15.fx} y={S15.floor - 290 - 126} w={130} h={22} d={80} r={10} front={G_WHITE} side={SIDE_W} />
            </div>
          </Layer>
        </Fall>
      ) : null}
      <Fall t={tDid + 380} x={S15.tx} floor={S15.floor} h={700} dust={COLORS.paper}>
        <Layer zz={0}>
          <div style={shadow(S15.tx, S15.floor + 4, S15.tillW + 40, 0.35)} />
          <Puck x={S15.tx} y={S15.floor - S15.tillH / 2} w={S15.tillW} h={S15.tillH} d={220} r="40px 40px 26px 26px" front={G_INK} side={SIDE_I}>
            <div style={{ position: "absolute", left: 60, right: 60, top: 70, height: 70, borderRadius: 14, background: "linear-gradient(180deg,#1a1a1a,#000)" }} />
            <div style={{ position: "absolute", left: 60, right: 60, bottom: 34, display: "flex", gap: 14, justifyContent: "center" }}>
              {[0, 1, 2, 3].map((i) => <div key={i} style={{ width: 62, height: 30, borderRadius: 8, background: "#5a5a5a" }} />)}
            </div>
          </Puck>
          {/* the slot on top */}
          <div style={{ ...abs(S15.tx - S15.rW / 2 - 14, slotY - 8), width: S15.rW + 28, height: 16, borderRadius: 8, background: "#000", transform: "translateZ(40px)" }} />
        </Layer>
      </Fall>
      {print > 0 ? (
        <Layer zz={50}>
          <div style={{ ...abs(S15.tx - S15.rW / 2, slotY - rh), width: S15.rW, height: rh, overflow: "hidden",
            transform: `translateY(${-50 * Math.min(1.1, tear)}px) translateZ(${40 + 30 * Math.min(1, tear)}px)`, filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.3))" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: S15.rW, height: S15.rH, background: "linear-gradient(180deg,#ffffff,#ececec)",
              clipPath: tear > 0 ? "polygon(0 0,100% 0,100% 96%,90% 100%,80% 96%,70% 100%,60% 96%,50% 100%,40% 96%,30% 100%,20% 96%,10% 100%,0 96%)" : undefined,
              display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 40, gap: 18 }}>
              <div style={label(COLORS.ink, 58)}>Bought</div>
              {[150, 110, 150, 90].map((w, i) => <div key={i} style={{ width: w, height: 10, borderRadius: 5, background: "#cfcfcf" }} />)}
            </div>
          </div>
        </Layer>
      ) : null}
    </Scene>
  );
};

// ═ S16 ─ "In October 2024, Lundbeck agreed to pay $60 a share in cash for Longboard Pharmaceuticals, about $2.6 billion, with
//        bexicaserin as the lead asset."
const S16 = { deckY: 720, deckW: 1000, deckH: 44, bx: 880, tabX: 1310, wheel: 74 };
export const LongboardDeal: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tOct = c("October", from), t60 = c("$60", from), tIn = c("in", t60), tLong = c("Longboard", from), t26 = c("$2.6", from), tBex = c("bexicaserin", from);
  // a cash brick drops in on "$60" and HOVERS (pending); the longboard rolls in under it on "in … Longboard" (wheels turn, stop);
  // on "$2.6" the brick lands on the deck; on "bexicaserin" the tablet drops onto the front of the deck
  const roll = 1 - Math.pow(1 - k(tIn, tLong - tIn), 3);
  const bx = lerp(-760, 0, roll);
  const deckTop = S16.deckY - S16.deckH / 2;
  const brickH = 180, landY = deckTop - brickH / 2, hoverY = landY - 130;
  const hov = sp(t60, 12, 160);
  const land = EASE(k(t26 - 300, 300));
  const bounce = land >= 1 ? 1 - 0.07 * Math.sin(Math.min(1, k(t26, 300)) * Math.PI) : 1;
  const by = land > 0 ? lerp(hoverY, landY, land) : lerp(-300, hoverY, Math.min(1.04, hov));
  const spin = (lerp(-760, 0, roll) / (S16.wheel / 2)) * (180 / Math.PI);
  return (
    <Scene from={from} to={to}>
      <Say y={150} t={tOct} text="Agreed in October 2024" size={56} color={COLORS.paper} out={tLong - 300} />
      {roll > 0 ? (
        <Layer zz={10} style={{ transform: `translateX(${bx}px)` }}>
          <div style={shadow(960, S16.deckY + 84, S16.deckW, 0.45)} />
          {[-1, 1].map((d) => (
            <React.Fragment key={d}>
              <Puck x={960 + d * 330} y={S16.deckY + 34} w={60} h={30} d={60} r={10} front={G_GREY} side={SIDE_W} />
              <div style={{ ...abs(960 + d * 330 - S16.wheel / 2, S16.deckY + 46), width: S16.wheel, height: S16.wheel, borderRadius: "50%", transform: `translateZ(40px) rotate(${spin}deg)`,
                background: "radial-gradient(circle at 40% 35%, #ffffff, #bdbdbd)", boxShadow: "0 6px 10px rgba(0,0,0,0.4)" }}>
                <div style={{ position: "absolute", left: S16.wheel / 2 - 4, top: 8, width: 8, height: S16.wheel / 2 - 8, borderRadius: 4, background: "#555" }} />
              </div>
            </React.Fragment>
          ))}
          <Puck x={960} y={S16.deckY} w={S16.deckW} h={S16.deckH} d={240} r={22} front={G_RED} side={RED_SIDE}><div style={label(COLORS.paper, 30)}>Longboard</div></Puck>
        </Layer>
      ) : null}
      {hov > 0 ? (
        <Layer zz={30}>
          <div style={shadow(S16.bx, deckTop + 4, 400, 0.4 * land)} />
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${S16.bx}px ${by + brickH / 2}px`, transform: `scale(${2 - bounce}, ${bounce})` }}>
            <Puck x={S16.bx} y={by} w={400} h={brickH} d={200} r={22} front={G_WHITE} side={SIDE_W}>
              <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, lineHeight: 1 }}>
                {k(t26, 1) < 1 ? <div style={label("#555", 38)}>$60 a share · cash</div> : <div style={label(COLORS.ink, 62)}>about $2.6B</div>}
              </div>
            </Puck>
          </div>
        </Layer>
      ) : null}
      <Fall t={tBex + 380} x={S16.tabX} floor={deckTop} h={700}>
        <Layer zz={30}>
          <div style={shadow(S16.tabX, deckTop + 2, 110, 0.4)} />
          <Tablet x={S16.tabX} y={deckTop - 70} d={140} />
        </Layer>
      </Fall>
    </Scene>
  );
};

// ═ S17 ─ "At the time, it put the drug's global peak sales potential at $1.5 to $2 billion,"
const S17 = { x: 960, bodyY: 280, bodyW: 400, bodyH: 230, stem: 60, stretch: 80 };
export const BagOnScale: React.FC<Win> = ({ from, to }) => {
  const { k, sp, z } = useVx();
  const tPeak = c("peak", from), t15 = c("$1.5", from);
  // the spring scale lowers from the top on "At the time,"; on "peak" a money bag flies out of depth onto its hook and the
  // spring stretches (one overshoot, stops); the reading prints in the window on "$1.5"
  const lower = sp(from, 12, 160);
  const fly = EASE(k(tPeak, 500));
  const st = sp(tPeak + 500, 8, 200);
  const stem = S17.stem + S17.stretch * Math.max(0, st);
  const off = lerp(-700, 0, Math.min(1.03, lower));
  const hookY = S17.bodyY + S17.bodyH / 2 + stem;
  return (
    <Scene from={from} to={to}>
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateY(${off}px)` }}>
        <div style={{ ...abs(S17.x - 6, -300), width: 12, height: S17.bodyY - S17.bodyH / 2 + 300, background: "linear-gradient(90deg,#9a9a9a,#d0d0d0,#9a9a9a)", borderRadius: 6 }} />
        <Puck x={S17.x} y={S17.bodyY} w={S17.bodyW} h={S17.bodyH} d={120} r={40} front={G_WHITE} side={SIDE_W}>
          <div style={{ width: 340, height: 140, borderRadius: 18, background: "linear-gradient(180deg,#2a2a2a,#0e0e0e)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, lineHeight: 1 }}>
            <Pop t={t15}><div style={label(COLORS.paper, 54)}>$1.5–2B</div></Pop>
            <Pop t={t15}><div style={label("rgba(255,255,255,0.65)", 24)}>Lundbeck, 2024 estimate</div></Pop>
          </div>
        </Puck>
        <div style={{ ...abs(S17.x - 26, S17.bodyY + S17.bodyH / 2), width: 52, height: stem, borderRadius: 10, transform: "translateZ(10px)",
          background: `repeating-linear-gradient(170deg, transparent 0 ${stem / 9 - 6}px, #7a7a7a ${stem / 9 - 6}px ${stem / 9}px)` }} />
        <div style={{ ...abs(S17.x - 30, hookY - 6), width: 60, height: 60, borderRadius: "50%", border: "11px solid #8a8a8a", boxSizing: "border-box", transform: "translateZ(10px)" }} />
        {fly > 0 ? (
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-2200, 0, fly)) }}>
            <Puck x={S17.x} y={hookY + 60} w={96} h={44} d={80} r={18} front={G_INK} side={SIDE_I} />
            <Puck x={S17.x} y={hookY + 60 + 22 + 130} w={300} h={270} d={200} r="46% 46% 40% 40%" front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 110)}>$</div></Puck>
          </div>
        ) : null}
      </div>
      <div style={{ ...shadow(S17.x, 870, 320, 0.25 * fly) }} />
    </Scene>
  );
};

// ═ S18 ─ "estimated that about 220,000 people in the US live with a DEE syndrome."   (1 figure = 10,000 people, countable: E4)
const S18 = { x0: 410, y0: 215, W: 1100, H: 570, N: 22 };
// rough outline of the contiguous US (0..1 box, west→east, north→south)
const US: [number, number][] = [[0.02, 0.08], [0.17, 0.05], [0.4, 0.05], [0.55, 0.07], [0.62, 0.13], [0.7, 0.2], [0.78, 0.24], [0.86, 0.15], [0.93, 0.04], [0.99, 0.13],
  [0.88, 0.3], [0.85, 0.42], [0.8, 0.58], [0.76, 0.7], [0.81, 0.94], [0.74, 0.93], [0.7, 0.73], [0.58, 0.72], [0.5, 0.8], [0.45, 0.97], [0.38, 0.81], [0.32, 0.7],
  [0.2, 0.68], [0.1, 0.58], [0.03, 0.4], [0.0, 0.2]];
const inside = (x: number, y: number) => { let o = false; for (let i = 0, j = US.length - 1; i < US.length; j = i++) { const [xi, yi] = US[i], [xj, yj] = US[j]; if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) o = !o; } return o; };
// the cell size that puts at least 220 cell centres inside the outline; keep exactly 220 (drop the ones nearest the edge last in x)
let US_CELL = 100;
const US_CELLS: [number, number][] = (() => {
  for (let cell = 240; cell > 40; cell -= 1) {
    const pts: [number, number][] = [];
    for (let y = S18.y0 + cell / 2; y < S18.y0 + S18.H; y += cell) for (let x = S18.x0 + cell / 2; x < S18.x0 + S18.W; x += cell)
      if (inside((x - S18.x0) / S18.W, (y - S18.y0) / S18.H)) pts.push([x, y]);
    if (pts.length >= S18.N) { US_CELL = cell; return pts.slice(0, S18.N).sort((a, b) => a[0] - b[0] || a[1] - b[1]); }
  }
  return [];
})();
export const PeopleTiles: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const t220 = c("220,000", from), tPeople = c("people", from);
  // 220 person tiles flip up in a wave from the left; the last lands on "220,000"; the line prints on "220,000";
  // the key plate drops on "people"
  const span = t220 - from - 300;
  const xs = US_CELLS.map((p) => p[0]), minX = Math.min(...xs), maxX = Math.max(...xs);
  return (
    <Scene from={from} to={to}>
      <Say y={120} t={t220} text="About 220,000 people in the US" size={58} color={COLORS.paper} />
      {/* the US outline as a solid slab the figures stand in (rises out of depth with the first figure) */}
      <Layer zz={0} style={{ opacity: clamp01(k(from - 200, 400)) }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} style={{ ...abs(S18.x0, S18.y0), width: S18.W, height: S18.H, clipPath: `polygon(${US.map(([x, y]) => `${x * 100}% ${y * 100}%`).join(",")})`,
            background: i === 5 ? "linear-gradient(155deg,#4a4a4a,#262626)" : "#151515", transform: `translateZ(${-30 + i * 6}px)` }} />
        ))}
      </Layer>
      <Layer zz={20}>
        {US_CELLS.map(([x, y], i) => {
          const t0 = from + ((x - minX) / Math.max(1, maxX - minX)) * span * 0.85 + ((y - S18.y0) / S18.H) * span * 0.15;
          if (ms < t0 - 380) return null;
          const h = US_CELL * 0.82;
          return (
            <Fall key={i} t={t0} x={x} floor={y + h / 2} h={500}>
              <Pawn x={x} floor={y + h / 2} h={h} />
            </Fall>
          );
        })}
      </Layer>
      <Fall t={tPeople + 380} x={960} floor={S18.y0 + S18.H + 84} h={600}>
        <Layer zz={30}>
          <Puck x={960} y={S18.y0 + S18.H + 55} w={820} h={58} d={50} r={16} front={G_WHITE} side={SIDE_W}><div style={label(COLORS.ink, 30)}>1 figure = 10,000 people · Lundbeck estimate, 2024</div></Puck>
        </Layer>
      </Fall>
    </Scene>
  );
};
