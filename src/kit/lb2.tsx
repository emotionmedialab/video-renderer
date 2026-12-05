// KIT · lb2 — chunk 2 (0:35.5–0:58.7, "The result"): S6 367 dots surface from the deep into the DEEp OCEAN basin, S7 two cups drop over
// the drug and placebo tablets and shuffle (double-blind), S8 the Dravet pawn hops out of the S1 row onto its own pad, S9 presses
// squash the drug column by 47% and the placebo column by 4%.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_GREY, G_INK, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, SIDE_I, useVx, type Win } from "./lb";
import { Pawn, SIDE_W, Tablet } from "./lb1";

// ═ S6 ─ "The trial is called DEEp OCEAN. It enrolled 367 patients,"
const S6 = { x: 960, y: 500, D: 620, dot: 20, step: 13.5 };
const GOLD = Math.PI * (3 - Math.sqrt(5));
const discXY = (i: number): [number, number] => { const r = S6.step * Math.sqrt(i + 0.5), a = i * GOLD; return [S6.x + r * Math.cos(a), S6.y + r * Math.sin(a)]; };
export const DeepOcean: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tCalled = c("called", from), tDeep = c("DEEp", from), t367 = c("367", from), tPat = c("patients,", from);
  // the basin rises from below on "called"; the 367 dots SURFACE from deep z (-2400) in a ring wave from the centre; the last one
  // reaches the surface ON "367"
  const basin = sp(tCalled - 300, 12, 150);
  const w0 = t367 - 1300, wDur = 1000;
  const maxR = S6.step * Math.sqrt(367);
  return (
    <Scene from={from} to={to}>
      {basin > 0 ? (
        <Layer zz={0}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${lerp(700, 0, Math.min(1, basin))}px)` }}>
            <div style={shadow(S6.x, S6.y + S6.D / 2 + 18, S6.D * 0.95, 0.5)} />
            <Puck x={S6.x} y={S6.y} w={S6.D} h={S6.D} d={70} r="50%" front="linear-gradient(155deg,#2b4f8f,#0d1d3f)" side="#0a1733">
              <div style={{ position: "absolute", inset: 22, borderRadius: "50%", background: "radial-gradient(circle at 50% 42%, #1a3f86 0%, #0b1f4a 55%, #040b1d 100%)", boxShadow: "inset 0 14px 30px rgba(0,0,0,0.8)" }} />
            </Puck>
            <Puck x={S6.x} y={S6.y - S6.D / 2 - 10} w={440} h={92} d={36} r={22} front={G_WHITE} side={SIDE_W} style={{ transform: "translateZ(40px)" }}>
              <Pop t={tDeep}><div style={label(COLORS.ink, 56)}>DEEp OCEAN</div></Pop>
            </Puck>
          </div>
        </Layer>
      ) : null}
      <Layer zz={40}>
        {Array.from({ length: 367 }, (_, i) => {
          const [x, y] = discXY(i);
          const r = Math.hypot(x - S6.x, y - S6.y) / maxR;
          const t0 = w0 + r * wDur;
          if (ms < t0) return null;
          const p = EASE(k(t0, 300));
          return <div key={i} style={{ ...abs(x - S6.dot / 2, y - S6.dot / 2), width: S6.dot, height: S6.dot, borderRadius: "50%",
            background: "radial-gradient(circle at 35% 30%, #ffffff, #bdbdbd)", opacity: clamp01(p * 2.5), transform: `translateZ(${lerp(-2400, 0, p)}px)` }} />;
        })}
      </Layer>
      {/* "367 patients" docks on the basin's bottom rim (a solid face) */}
      <div style={{ ...abs(S6.x - 400, S6.y + S6.D / 2 - 40), width: 800, display: "flex", justifyContent: "center", transform: "translateZ(80px)" }}>
        <Pop t={tPat}><div style={{ ...label(COLORS.ink, 50), background: COLORS.paper, padding: "8px 26px", borderRadius: 16, boxShadow: "0 8px 16px rgba(0,0,0,0.45)" }}>367 patients</div></Pop>
      </div>
    </Scene>
  );
};

// ═ an upturned cup (shell game): a tapered ink solid (mouth on the pad wider than the closed top), rim lip at the base
const CUP = { W: 250, H: 210, top: 0.58, d: 140 };
const TAPER = `polygon(${(1 - CUP.top) * 50}% 0, ${100 - (1 - CUP.top) * 50}% 0, 100% 100%, 0 100%)`;
const Cup: React.FC<{ x: number; base: number }> = ({ x, base }) => {
  const n = 24, y0 = base - 22 - CUP.H;
  return (
    <>
      <div style={shadow(x, base + 4, CUP.W + 40, 0.3)} />
      <div style={{ ...abs(x - CUP.W / 2, y0), width: CUP.W, height: CUP.H, transformStyle: "preserve-3d" }}>
        {Array.from({ length: n }, (_, i) => <div key={i} style={{ position: "absolute", inset: 0, clipPath: TAPER, background: SIDE_I, transform: `translateZ(${-CUP.d / 2 + (i * CUP.d) / n}px)` }} />)}
        <div style={{ position: "absolute", inset: 0, clipPath: TAPER, background: G_INK, transform: `translateZ(${CUP.d / 2}px)` }} />
      </div>
      <Puck x={x} y={y0 + 6} w={CUP.W * CUP.top + 8} h={26} d={CUP.d * 0.7} r={13} front={G_INK} side={SIDE_I} />
      <Puck x={x} y={base - 12} w={CUP.W + 34} h={26} d={CUP.d + 20} r={12} front={G_INK} side={SIDE_I} />
    </>
  );
};
// ═ S7 ─ "randomly assigned to bexicaserin or placebo, and neither patients nor doctors knew which."
const S7 = { floor: 760, xs: [700, 1220] as const };
export const CupsShuffle: React.FC<Win> = ({ from, to }) => {
  const { k, sp, drop } = useVx();
  const tBex = c("bexicaserin", from), tPla = c("placebo,", from), tNor = c("nor", from), tNeither = c("neither", from);
  // two identical tablets drop on their pads; the pads print the names. Cups drop over both (pinned 550ms before "neither"),
  // then swap places twice along arcs (one in front, one behind), and the "double-blind" plate lands on "nor"
  const tCups = tNeither - 550;
  const sw = EASE_IO(k(tNeither, 900)); // 0 → 1 = two swaps
  const swapX = (i: number) => {
    const half = sw < 0.5 ? sw * 2 : (sw - 0.5) * 2;
    const a = S7.xs[i], b = S7.xs[1 - i];
    const leg = sw < 0.5 ? lerp(a, b, EASE_IO(half)) : lerp(b, a, EASE_IO(half));
    return leg;
  };
  const arcZ = (i: number) => (i === 0 ? 1 : -1) * 160 * Math.sin(Math.PI * ((sw * 2) % 1));
  const labelsOut = EASE_IO(k(tCups + 200, 250));
  return (
    <Scene from={from} to={to}>
      {S7.xs.map((x, i) => (
        <Fall key={i} t={i === 0 ? tBex : tPla} x={x} floor={S7.floor + 40} h={600}>
          <Layer zz={0}>
            <div style={shadow(x, S7.floor + 46, 420, 0.25)} />
            <Puck x={x} y={S7.floor + 20} w={400} h={60} d={120} r={20} front={G_WHITE} side={SIDE_W}>
              <div style={{ ...label(COLORS.ink, 34), opacity: 1 - labelsOut }}>{i === 0 ? "bexicaserin" : "placebo"}</div>
            </Puck>
            {k(tCups, 380) < 1 ? <Tablet x={x} y={S7.floor - 10 - 70} d={140} /> : null}
          </Layer>
        </Fall>
      ))}
      {S7.xs.map((_, i) => {
        const d = drop(tCups, 700, 380);
        if (!d.on) return null;
        const x = swapX(i);
        return (
          <Layer key={i} zz={40 + arcZ(i)}>
            <div style={{ position: "absolute", inset: 0, transformOrigin: `${x}px ${S7.floor}px`, transform: `translateY(${d.dy}px) scale(${d.sx}, ${d.sy})` }}><Cup x={x} base={S7.floor - 10} /></div>
          </Layer>
        );
      })}
      <Say y={240} t={tNor} text="Double-blind" size={70} color={COLORS.ink} />
    </Scene>
  );
};

// ═ S8 ─ "People with Dravet syndrome were left out. They have a trial of their own."  (callback: the S1 pawn row, same seats)
const S8 = { floor: 700, xs: [600, 720, 840, 1080, 1200, 1320], hs: [170, 150, 180, 250, 270, 240], red: 2, padX: 1640, padY: 760, padH: 120 };
export const DravetHops: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tDravet = c("Dravet", from), tSynd = c("syndrome", from), tLeft = c("left", from);
  // the row is back (S1's patients); on "Dravet" one pawn turns red; its own pad drops at the right on "syndrome";
  // on "left" the red pawn hops out along an arc and lands on the pad (squash on landing)
  const red = k(tDravet, 200);
  const hop = EASE_IO(k(tLeft - 100, 650));
  const land = sp(tLeft + 550, 7, 230);
  const sq = hop >= 1 ? 1 - 0.12 * Math.sin(Math.min(1, land) * Math.PI) * (1 - Math.min(1, land)) * 2 : 1;
  const hx = lerp(S8.xs[S8.red], S8.padX, hop), hy = lerp(S8.floor, S8.padY - S8.padH / 2, hop) - 320 * Math.sin(Math.PI * hop);
  return (
    <Scene from={from} to={to}>
      <Layer zz={5}>
        <div style={shadow(950, S8.floor + 84, 920, 0.5)} />
        <Puck x={950} y={S8.floor + 40} w={880} h={80} d={140} r={22} front={G_GREY} side={SIDE_W}><div style={label(COLORS.ink, 40)}>DEEp OCEAN</div></Puck>
      </Layer>
      {S8.xs.map((x, i) => i === S8.red ? null : (
        <Layer key={i} zz={20}><Pawn x={x} floor={S8.floor} h={S8.hs[i]} /></Layer>
      ))}
      <Fall t={tSynd} x={S8.padX} floor={S8.padY + S8.padH / 2} h={700} dust={COLORS.paper}>
        <Layer zz={10}>
          <div style={shadow(S8.padX, S8.padY + S8.padH / 2 + 4, 400, 0.4)} />
          <Puck x={S8.padX} y={S8.padY} w={380} h={S8.padH} d={160} r={24} front={G_WHITE} side={SIDE_W}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, lineHeight: 1 }}>
              <div style={label(COLORS.accent, 40)}>Dravet syndrome</div><div style={label(COLORS.ink, 32)}>Own trial</div>
            </div>
          </Puck>
        </Layer>
      </Fall>
      <Layer zz={30}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: `${hx}px ${hy}px`, transform: `scale(${2 - sq}, ${sq})` }}>
          <Pawn x={hx} floor={hy} h={S8.hs[S8.red]} front={red > 0.5 ? G_RED : G_WHITE} side={red > 0.5 ? "#9e1119" : SIDE_W} />
        </div>
      </Layer>
      <div style={{ ...abs(S8.xs[S8.red] - 200, S8.floor - 270), width: 400, display: "flex", justifyContent: "center", transform: "translateZ(60px)", opacity: 1 - EASE_IO(k(tLeft, 250)) }}>
        <Pop t={tDravet}><div style={{ ...label(COLORS.paper, 44), background: COLORS.accent, padding: "6px 20px", borderRadius: 12 }}>Dravet</div></Pop>
      </div>
    </Scene>
  );
};

// ═ S9 ─ "Over fifteen weeks, monthly countable motor seizures fell by 47% on the drug. On placebo, 4%."
// slice-falls-out (MOVES): each column is two rounded solids; the top slice (47% / 4% of the height) cracks off, tips and falls out
// of frame, and is gone (M7). The figure prints on what is left.
const S9 = { floor: 860, H: 580, W: 280, xs: [720, 1200] as const };
const Slab: React.FC<{ x: number; top: number; h: number; r: string; children?: React.ReactNode }> = ({ x, top, h, r, children }) => (
  <Puck x={x} y={top + h / 2} w={S9.W} h={h} d={180} r={r} front={G_WHITE} side={SIDE_W}>{children}</Puck>
);
export const SliceColumns: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tFif = c("fifteen", from), tMonthly = c("monthly", from), tFell = c("fell", from), tPct = c("47%", from), tDrug = c("drug.", from);
  // columns rise on "monthly"; the drug slice cracks off on "fell" and is falling by "47%"; the placebo slice is pinned 600ms
  // after "drug." (leads "4%")
  const rise = sp(tMonthly - 200, 12, 140);
  const headOut = EASE_IO(k(tFell - 300, 300));
  const cut = [0.47, 0.04];
  const tCut = [tFell + 150, tDrug + 600];
  return (
    <Scene from={from} to={to}>
      {headOut < 1 ? <div style={{ opacity: 1 - headOut }}><Say y={150} t={tFif} text="Monthly countable motor seizures, 15 weeks" size={50} color={COLORS.paper} /></div> : null}
      {rise > 0 ? S9.xs.map((x, i) => {
        const hs = S9.H * cut[i], hb = S9.H - hs, top = S9.floor - S9.H;
        const crack = k(tCut[i], 140), fall = k(tCut[i] + 140, 760);
        const f = fall * fall;
        return (
          <Layer key={i} zz={10}>
            <div style={{ position: "absolute", inset: 0, transform: `translateY(${lerp(900, 0, rise)}px)` }}>
              <div style={shadow(x, S9.floor + 6, 320, 0.35)} />
              <Slab x={x} top={top + hs} h={hb} r={i === 0 || fall > 0 ? "8px 8px 30px 30px" : "8px 8px 30px 30px"}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, lineHeight: 1 }}>
                  <div style={label("#666", 28)}>Seizures on</div>
                  <div style={label(COLORS.ink, 38)}>{i === 0 ? "bexicaserin" : "placebo"}</div>
                  {i === 0 ? <Pop t={tPct}><div style={label(COLORS.accent, 80)}>−47%</div></Pop> : <Pop t={tDrug + 900}><div style={label(COLORS.ink, 80)}>−4%</div></Pop>}
                </div>
              </Slab>
              {f < 1 ? (
                <div style={{ position: "absolute", inset: 0, transformOrigin: `${x + (i === 0 ? -1 : 1) * S9.W / 2}px ${top + hs}px`,
                  transform: `translateZ(-60px) translate(${(i === 0 ? -1 : 1) * (40 * crack + 600 * (1 - (1 - fall) * (1 - fall)))}px, ${-14 * crack + 1000 * f}px) rotate(${(i === 0 ? -1 : 1) * (8 * crack + 50 * f)}deg)` }}>
                  <Slab x={x} top={top - 6} h={hs} r="30px 30px 8px 8px" />
                </div>
              ) : null}
            </div>
          </Layer>
        );
      }) : null}
    </Scene>
  );
};
