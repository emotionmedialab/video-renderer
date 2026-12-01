// KIT · vx1 — chunk 1 (0:00–0:32): S1 the podium slides away, S2 the sockets (spine), S3 the kidney's mesh breaks, S4 the calendar.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, KIDNEY, label, Layer, lerp, PathSolid, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, Vial, DARK, type Win } from "./vx";
import { Print } from "./ryb1b";

// S1 ─ "Vertex was six days from an FDA decision on its kidney drug. Then, the agency moved the date."
const S1 = { floor: 760, stones: [0, 1, 2, 3, 4, 5].map((i) => 600 + i * 122), podX: 1480, move: 560 };
export const Hook: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp, p3 } = useVx();
  const tSix = c("six days", from), tDec = c("FDA decision", from), tMove = c("moved the date", from);
  const go = EASE_IO(k(tMove, 700));
  return (
    <Scene from={from} to={to}>
      <Fall t={420} x={360} floor={S1.floor} dust={COLORS.paper}>
        <div style={shadow(360, S1.floor + 6, 240, 0.5)} />
        <Puck x={360} y={S1.floor + 40} w={250} h={74} d={150} r={30} front={G_INK} side={SIDE_I} /><Vial x={360} base={S1.floor + 2} name="VERTEX" s={1.25} />
      </Fall>
      {S1.stones.map((x, i) => {
        const p = sp(tSix + i * 90, 11, 190);
        return p > 0 ? <Puck key={i} x={x} y={S1.floor + 40} w={104} h={70} d={110} r={35} front={G_STONE} side="#7d7d7d" style={{ transform: `translateY(${lerp(420, 0, p)}px)` }} /> : null;
      })}
      <Say x={885} y={S1.floor - 190} t={tSix} text="6 DAYS" size={120} color={COLORS.paper} />
      <Fall t={tDec} x={S1.podX} floor={S1.floor + 75} dust={COLORS.paper}>
        <Layer style={{ transform: `translateX(${S1.move * go}px)` }}>
          <div style={shadow(S1.podX, S1.floor + 82, 380, 0.5)} />
          <Puck x={S1.podX} y={S1.floor - 10} w={310} h={170} d={120} r={30} front={G_INK} side={SIDE_I}><Face rows={[["FDA", 60]]} color={COLORS.paper} /></Puck>
          <Puck x={S1.podX} y={S1.floor - 270} w={360} h={250} d={50} r={34} front={G_RED} side={DARK}>
            <div style={{ position: "relative", width: 360, height: 250, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {ms < tMove + 260 ? <Face rows={[["DECISION DUE BY", 36], ["NOV 30", 78]]} color={COLORS.paper} gap={14} /> : <Face rows={[["DECISION DATE", 40], ["MOVED", 78]]} color={COLORS.paper} gap={14} />}
            </div>
          </Puck>
          <Puck x={S1.podX} y={S1.floor - 118} w={44} h={60} d={30} r={10} front={G_INK} side={SIDE_I} />
        </Layer>
      </Fall>
      <div style={p3} />
    </Scene>
  );
};

// ═ the SPINE: three plinths, a round socket in each face. Exported seats: S20 returns to them.
export const PL = { xs: [480, 960, 1440], w: 320, top: 530, floor: 850, sockY: 700, r: 84 };
export const Plinth: React.FC<{ x: number; dark?: boolean; front?: string; side?: string }> = ({ x, front = G_STONE, side = SIDE_W }) => (
  <>
    <div style={shadow(x, PL.floor + 4, PL.w * 1.15, 0.35)} />
    <Puck x={x} y={(PL.top + PL.floor) / 2} w={PL.w} h={PL.floor - PL.top} d={120} r={34} front={front} side={side}>
      <div style={{ position: "relative", width: PL.w, height: PL.floor - PL.top }}>
        <div style={{ ...abs(PL.w / 2 - PL.r, PL.sockY - PL.top - PL.r), width: PL.r * 2, height: PL.r * 2, borderRadius: "50%", background: "radial-gradient(circle at 50% 65%, #4a4a4a, #161616)", boxShadow: "inset 0 10px 18px rgba(0,0,0,0.7), 0 2px 0 rgba(255,255,255,0.8)" }} />
      </div>
    </Puck>
  </>
);
/** a disc that flies in from the front and seats in plinth x's socket at `t` */
export const Disc: React.FC<{ x: number; t: number; rows: [string, number][]; front?: string; side?: string; color?: string }> = ({ x, t, rows, front = G_RED, side = DARK, color = COLORS.paper }) => {
  const { k } = useVx();
  const p = EASE_IO(k(t - 520, 520));
  if (p <= 0) return null;
  return (
    <Layer style={{ transform: `translateZ(${lerp(760, 62, p)}px) translateY(${lerp(-260, 0, p)}px)`, opacity: clamp01(p * 4) }}>
      <Puck x={x} y={PL.sockY} w={PL.r * 2 - 10} h={PL.r * 2 - 10} d={22} r="50%" front={front} side={side}><Face rows={rows} color={color} gap={4} /></Puck>
    </Layer>
  );
};
// S2 ─ "But three months may be the smaller problem. Two rivals already hold something povetacicept does not have yet."
export const Sockets: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tMon = c("months may", from), tSmall = c("smaller problem", from), tTwo = c("Two rivals", from), tRiv = c("rivals already", from), tHold = c("hold something", from), tPov = c("povetacicept does", from), tNot = c("not have", from);
  const shrink = EASE_IO(k(tSmall, 420));
  return (
    <Scene from={from} to={to}>
      <Fall t={tMon} x={960} floor={760} dust="#8a8a8a" out={tTwo - 260}>
        <Layer style={{ transformOrigin: "960px 760px", transform: `scale(${lerp(1, 0.42, shrink)})` }}>
          <div style={shadow(960, 766, 640, 0.3)} />
          <Puck x={960} y={530} w={620} h={460} d={160} r={70} front={G_INK} side={SIDE_I}><Face rows={[["3", 230], ["MONTHS", 92]]} color={COLORS.paper} /></Puck>
        </Layer>
      </Fall>
      <Say y={250} t={tSmall + 160} text="MAY BE THE SMALLER PROBLEM" size={76} color={COLORS.ink} out={tTwo - 260} />
      {[0, 1].map((i) => (
        <React.Fragment key={i}>
          <Fall t={tRiv + i * 160} x={PL.xs[i]} floor={PL.floor} dust="#8a8a8a"><Plinth x={PL.xs[i]} /><Vial x={PL.xs[i]} base={PL.top} name={`RIVAL ${i + 1}`} s={1.2} /></Fall>
          <Disc x={PL.xs[i]} t={tHold + 280 + i * 200} rows={[["?", 96]]} />
        </React.Fragment>
      ))}
      <Fall t={tPov + 300} x={PL.xs[2]} floor={PL.floor} dust="#8a8a8a"><Plinth x={PL.xs[2]} /><Vial x={PL.xs[2]} base={PL.top} name="povetacicept" s={1.2} /></Fall>
      <Layer zz={74}><div style={{ ...abs(PL.xs[2] - 160, PL.sockY - 22), width: 320, display: "flex", justifyContent: "center" }}><Print t={tNot}><div style={label(COLORS.paper, 30)}>NOT YET</div></Print></div></Layer>
    </Scene>
  );
};

// S3 ─ "Povetacicept is Vertex's drug for IgA nephropathy, an immune disease that damages the kidney's filters."
const WIN = { cx: 290, cy: 270, r: 118 };
const DEP: [number, number][] = [[-52, -52], [0, -52], [52, 0], [-52, 52], [52, 52], [0, 0]];
export const Filters: React.FC<Win> = ({ from, to }) => {
  const { k, sp, ms } = useVx();
  const tIs = c("is Vertex's", from), tIg = c("IgA nephropathy", from), tNe = c("nephropathy", from), tIm = c("immune disease", from), tDa = c("damages the", from), tKi = c("kidney's filters", from);
  const open = sp(tIm, 12, 170);
  return (
    <Scene from={from} to={to}>
      <Fall t={tIs - 160} x={960} floor={800} dust={COLORS.paper} out={tIg + 60}><div style={shadow(960, 806, 700, 0.5)} /><Puck x={960} y={600} w={660} h={400} d={180} r={30} front={G_WHITE} side={SIDE_W}><Face rows={[["VERTEX", 46, "#6b6b6b"], ["povetacicept", 96]]} gap={26} /></Puck></Fall>
      <Say y={120} t={tNe} text="IgA NEPHROPATHY" size={84} color={COLORS.paper} />
      <Fall t={tNe + 420} x={960} floor={910} dust={COLORS.paper}>
        <PathSolid id="vxK" x={940} y={600} w={460} h={600} d={90} path={KIDNEY} front={["#ffffff", "#d9d9d9", "#9b9b9b"]} side="#6f6f6f">
          <svg width={460} height={600} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <defs><clipPath id="vxW"><circle cx={WIN.cx} cy={WIN.cy} r={WIN.r * open} /></clipPath></defs>
            <circle cx={WIN.cx} cy={WIN.cy} r={(WIN.r + 12) * open} fill="#8c8c8c" />
            <g clipPath="url(#vxW)">
              <circle cx={WIN.cx} cy={WIN.cy} r={WIN.r} fill="#151515" />
              {[-104, -52, 0, 52, 104].flatMap((o) => [-104, -52, 0, 52].map((s) => ({ o, s }))).flatMap(({ o, s }, i) =>
                [true, false].map((v) => {
                  const hit = (i * 7 + (v ? 3 : 0)) % 2 === 0 && Math.abs(o) < 60 && Math.abs(s) < 60;
                  const f = hit ? EASE(k(tDa + 420 + (i % 5) * 60, 420)) : 0;
                  return <line key={`${i}${v}`} x1={WIN.cx + (v ? o : s)} y1={WIN.cy + (v ? s : o)} x2={WIN.cx + (v ? o : s + 52)} y2={WIN.cy + (v ? s + 52 : o)} stroke="#e8e8e8" strokeWidth={9} strokeLinecap="round"
                    transform={`translate(0 ${220 * f * f})`} opacity={1 - f} />;
                }))}
            </g>
          </svg>
          {ms >= tDa - 120 ? DEP.map(([dx, dy], i) => {
            const p = EASE_IO(k(tDa - 120 + i * 80, 460));
            return p > 0 ? <div key={i} style={{ ...abs(WIN.cx + dx + 26 - 24, WIN.cy + dy + 26 - 24), width: 48, height: 48, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #ff8d92, #F4212D 60%, #a3121b)", transform: `translate(${lerp(760, -26, p)}px, ${lerp(-300, -26, p)}px)` }} /> : null;
          }) : null}
          <div style={{ ...abs(252 - 150, 462), width: 300, display: "flex", justifyContent: "center" }}><Print t={tKi}><div style={label(COLORS.ink, 40)}>FILTERS</div></Print></div>
        </PathSolid>
      </Fall>
    </Scene>
  );
};

// S4 ─ "The FDA was due to decide by November 30. On November 24, it told Vertex … no later than February 28, 2027."
const CAL = { x: 960, y: 500, w: 760, h: 640 };
const Page: React.FC<{ rot: number; top: string; big: string; sub: string; red?: boolean; show?: boolean }> = ({ rot, top, big, sub, red, show = true }) => (
  <div style={{ ...abs(CAL.x - CAL.w / 2 + 34, CAL.y - CAL.h / 2 + 90), width: CAL.w - 68, height: CAL.h - 124, transformOrigin: "50% 0%", transform: `rotateX(${rot}deg)`, backfaceVisibility: "hidden", borderRadius: 22,
    background: red ? G_RED : "linear-gradient(170deg, #ffffff, #ececec)", boxShadow: "0 3px 10px rgba(0,0,0,0.18)", display: rot >= 89 ? "none" : "flex", alignItems: "center", justifyContent: "center" }}>
    {show ? <Face rows={[[top, 56], [big, 172], [sub, 52]]} color={red ? COLORS.paper : COLORS.ink} gap={22} /> : null}
  </div>
);
export const Calendar: React.FC<Win> = ({ from, to }) => {
  const { ms, k, z, sp } = useVx();
  const tDue = c("due to", from), t30 = c("30.", from), t24 = c("November 24", from), tNew = c("new date", from);
  const back = ms < t24 - 100 ? 100 : lerp(100, 0, Math.min(1, sp(t24 - 100, 14, 150)));
  const up = (i: number) => 175 * EASE_IO(k(tNew + i * 270, 380));
  const pg = (n: number, node: React.ReactNode) => <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: `translateZ(${40 + n * 2}px)`, perspective: 1600 }}>{node}</div>;
  return (
    <Scene from={from} to={to}>
      <Fall t={tDue} x={CAL.x} floor={CAL.y + CAL.h / 2} dust="#8a8a8a">
        <div style={shadow(CAL.x, CAL.y + CAL.h / 2 + 4, CAL.w, 0.35)} />
        <Puck x={CAL.x} y={CAL.y} w={CAL.w} h={CAL.h} d={70} r={44} front={G_INK} side={SIDE_I} />
        {pg(0, <Page rot={0} top="FDA DECISION DUE BY" big="FEB 28" sub="2027" red />)}
        {pg(1, <Page rot={up(3)} top="2027" big="JAN" sub="" />)}
        {pg(2, <Page rot={up(2)} top="2026" big="DEC" sub="" />)}
        {pg(3, <Page rot={up(1)} top="FDA TARGET DATE" big="NOV 30" sub="2026" show={ms >= t30 - 620} />)}
        {back < 89 ? pg(4, <Page rot={ms >= tNew ? up(0) : back} top="FDA TELLS VERTEX" big="NOV 24" sub="MORE TIME NEEDED" />) : null}
        {[-200, 200].map((o) => <Puck key={o} x={CAL.x + o} y={CAL.y - CAL.h / 2 + 50} w={34} h={110} d={30} r={17} front={G_WHITE} side={SIDE_W} style={{ transform: z(60) }} />)}
      </Fall>
    </Scene>
  );
};
