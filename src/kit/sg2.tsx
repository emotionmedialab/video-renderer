// KIT · sg2 — chunk 2 (0:15.6–0:36.5): S4 the mould grows out of the lungs, S5 three shields drop, S6 twenty dots set and most go dark.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, PathSolid, Puck, Say, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win , Pop } from "./sg";

import { Scatter } from "./v2style";

// S4 ─ "Olorofim treats invasive aspergillosis, a mould infection that spreads from the lungs."
const LUNG = { x: 960, y: 560, w: 600, h: 520 };
const LOBE_L = "M268 150 C200 135 118 205 92 315 C66 425 78 488 140 505 C202 520 258 482 270 420 Z";
const LOBE_R = "M332 150 C400 135 482 205 508 315 C534 425 522 488 460 505 C398 520 342 482 330 420 Z";
// branches in lung-box coordinates: from a seed inside a lobe out past the edge of the lungs
const BRANCHES: [number, number][][] = [
  [[160, 400], [110, 360], [40, 330], [-40, 300], [-110, 250]],
  [[160, 400], [130, 450], [70, 500], [0, 545], [-70, 575]],
  [[180, 300], [150, 240], [100, 180], [40, 120], [-20, 70]],
  [[440, 380], [500, 350], [570, 320], [650, 300], [720, 260]],
  [[440, 380], [470, 440], [530, 490], [600, 530], [670, 560]],
  [[420, 270], [460, 210], [510, 150], [570, 100], [630, 60]],
];
const beadsOf = (pts: [number, number][]) => {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 30));
    for (let j = 0; j < n; j++) out.push([ax + ((bx - ax) * j) / n, ay + ((by - ay) * j) / n]);
  }
  out.push(pts[pts.length - 1]);
  return out;
};
// each main strand forks once as it grows: [main index, bead index it leaves from, end point]
const FORKS: [number, number, [number, number]][] = [[0, 4, [-60, 380]], [1, 4, [20, 600]], [2, 4, [-60, 160]], [3, 4, [700, 380]], [4, 4, [600, 590]], [5, 4, [660, 160]],
  [0, 8, [-130, 330]], [3, 8, [760, 330]]];
const ALL = BRANCHES.map(beadsOf);
const FORK_BEADS = FORKS.map(([m, i, end]) => ({ m, i, beads: beadsOf([ALL[m][i], end]) }));
export const Lungs: React.FC = () => (
  <>
    <Puck x={LUNG.x} y={LUNG.y - LUNG.h / 2 + 60} w={44} h={160} d={44} r={22} front={G_STONE} side={SIDE_W} />
    <Puck x={LUNG.x - 52} y={LUNG.y - LUNG.h / 2 + 160} w={36} h={120} d={36} r={18} front={G_STONE} side={SIDE_W} style={{ transform: "rotateZ(40deg)" }} />
    <Puck x={LUNG.x + 52} y={LUNG.y - LUNG.h / 2 + 160} w={36} h={120} d={36} r={18} front={G_STONE} side={SIDE_W} style={{ transform: "rotateZ(-40deg)" }} />
    <PathSolid id="sg-lobe-l" x={LUNG.x} y={LUNG.y} w={LUNG.w} h={LUNG.h} d={90} path={LOBE_L} front={["#ffffff", "#ececec", "#c4c4c4"]} side="#8f8f8f" />
    <PathSolid id="sg-lobe-r" x={LUNG.x} y={LUNG.y} w={LUNG.w} h={LUNG.h} d={90} path={LOBE_R} front={["#ffffff", "#ececec", "#c4c4c4"]} side="#8f8f8f" />
  </>
);
export const MouldSpread: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tTreat = c("Olorofim treats", from), tInv = c("invasive", from), tMould = c("a mould", from), tSpread = c("spreads", from);
  const seed = sp(tMould, 10, 190);
  const grow = EASE(k(tSpread, 1000)) * 1.45; // forks finish after the mains
  const L = LUNG.x - LUNG.w / 2, T = LUNG.y - LUNG.h / 2;
  return (
    <Scene from={from} to={to}>
      <Fall t={tTreat + 380} x={LUNG.x} floor={LUNG.y + LUNG.h / 2} h={700} dust={COLORS.paper}><Lungs /></Fall>
      <Fall t={tInv + 380} x={960} floor={250} h={500}>
        <Layer zz={30}><Puck x={960} y={190} w={860} h={110} d={60} r={28} front={G_WHITE} side="#9a9a9a"><div style={label(COLORS.ink, 54)}>Invasive aspergillosis</div></Puck></Layer>
      </Fall>
      {seed > 0 ? (
        <Layer zz={60}>
          {ALL.map((beads, b) => beads.map(([x, y], i) => {
            const isSeed = i === 0;
            const show = isSeed ? seed : clamp01((grow * beads.length - i) * 1.2);
            if (show <= 0) return null;
            const r = isSeed ? 16 : lerp(13, 8, i / beads.length);
            return <div key={`${b}-${i}`} style={{ ...abs(L + x - r, T + y - r), width: r * 2, height: r * 2, borderRadius: "50%",
              background: "radial-gradient(circle at 35% 30%, #ff7a80, #F4212D 60%, #9e1119)", transform: `scale(${Math.min(1.15, show)})`, boxShadow: "0 3px 6px rgba(0,0,0,0.45)" }} />;
          }))}
          {FORK_BEADS.map(({ m, i: at0, beads }, f) => beads.map(([x, y], j) => {
            if (j === 0) return null;
            const show = clamp01((grow * ALL[m].length - at0 - j) * 1.2);
            if (show <= 0) return null;
            const r = lerp(10, 7, j / beads.length);
            return <div key={`f${f}-${j}`} style={{ ...abs(L + x - r, T + y - r), width: r * 2, height: r * 2, borderRadius: "50%",
              background: "radial-gradient(circle at 35% 30%, #ff7a80, #F4212D 60%, #9e1119)", transform: `scale(${Math.min(1.15, show)})`, boxShadow: "0 3px 6px rgba(0,0,0,0.45)" }} />;
          }))}
        </Layer>
      ) : null}
      <div style={{ display: ms < 0 ? "block" : "none" }} />
    </Scene>
  );
};

// S5 ─ "It mostly strikes people whose immune systems are already down: blood cancer patients, transplant patients, people in intensive care."
const PPL = { xs: [560, 960, 1360], floor: 720, bodyW: 300, bodyH: 230, headR: 70 };
const G_DIM = "linear-gradient(155deg, #7a7a7a 0%, #5c5c5c 55%, #444 100%)";
export const Person: React.FC<{ x: number; floor: number; tag?: React.ReactNode; dim?: boolean }> = ({ x, floor, tag, dim }) => (
  <>
    <div style={shadow(x, floor + 4, PPL.bodyW * 1.1, 0.25)} />
    <Puck x={x} y={floor - PPL.bodyH / 2} w={PPL.bodyW} h={PPL.bodyH} d={120} r="110px 110px 30px 30px" front={dim ? G_DIM : G_STONE} side={dim ? "#333" : SIDE_W}>
      <div style={{ paddingTop: 60 }}>{tag}</div>
    </Puck>
    <Puck x={x} y={floor - PPL.bodyH - PPL.headR - 14} w={PPL.headR * 2} h={PPL.headR * 2} d={120} r="50%" front={dim ? G_DIM : G_STONE} side={dim ? "#333" : SIDE_W} />
  </>
);
const SHIELD = "M100 0 L190 30 C190 120 160 180 100 220 C40 180 10 120 10 30 Z"; // 200 × 220
export const ShieldsDrop: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tStrike = c("strikes", from), tImm = c("immune", from), tDown = c("down.", from);
  const tags = [c("Blood", from), c("transplant", from), c("people in", from)];
  const names = [["Blood", "Cancer"], ["Transplant", ""], ["Intensive", "Care"]];
  return (
    <Scene from={from} to={to}>
      {PPL.xs.map((x, i) => (
        <Fall key={i} t={tStrike + 380 + i * 120} x={x} floor={PPL.floor} h={700} dust="#9a9a9a">
          <Person x={x} floor={PPL.floor} dim={k(tDown + i * 110, 520) >= 0.35} tag={<Pop t={tags[i]}><Face rows={names[i][1] ? [[names[i][0], 34], [names[i][1], 34]] : [[names[i][0], 34]]} color={k(tDown + i * 110, 520) >= 0.35 ? COLORS.paper : COLORS.ink} gap={4} /></Pop>} />
        </Fall>
      ))}
      {PPL.xs.map((x, i) => {
        const up = sp(tImm + i * 110, 11, 180);
        const q = k(tDown + i * 110, 520), drop = q * q; // drops under gravity, straight down and out of the card: gone (M7)
        if (up <= 0 || q >= 1) return null;
        return (
          <Layer key={`s${i}`} zz={140} style={{ transform: `translateY(${lerp(300, 0, Math.min(1, up)) + 900 * drop}px)` }}>
            <PathSolid id={`sg-shield-${i}`} x={x} y={PPL.floor - 150} w={200} h={220} d={34} path={SHIELD} front={["#6a6a6a", "#3b3b3b", "#1e1e1e"]} side="#141414" />
          </Layer>
        );
      })}
    </Scene>
  );
};

// S6 ─ "One 2024 estimate puts it at more than two million cases a year. Most of those patients die."
const GRID = { cols: 10, rows: 2, cell: 104, top: 450, r: 40, trayY: 560, trayH: 400 };
const DARK_IDX = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17]); // 17 of 20 = 85% (Denning 2024 crude mortality 85.2%)
export const DotGrid: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tEst = c("estimate", from), tTwo = c("two million", from), tCases = c("cases", from), tMost = c("Most", from), tThose = c("those patients", from);
  const left = 960 - (GRID.cols * GRID.cell) / 2 + GRID.cell / 2;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={960} floor={GRID.trayY + GRID.trayH / 2} h={600} dust={COLORS.paper}>
        <div style={shadow(960, GRID.trayY + GRID.trayH / 2 + 6, 1200, 0.5)} />
        <Puck x={960} y={GRID.trayY} w={1160} h={GRID.trayH} d={80} r={40} front="linear-gradient(155deg,#3a3a3a,#232323 55%,#151515)" side="#0c0c0c" />
      </Fall>
      <Fall t={tEst + 380} x={960} floor={330} h={500}>
        <Layer zz={20}>
          <Puck x={960} y={232} w={900} h={160} d={60} r={30} front={G_WHITE} side="#9a9a9a">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ height: 70, display: "flex", alignItems: "center" }}><Pop t={tCases}><div style={label(COLORS.ink, 66)}>2M+ cases a year</div></Pop></div>
              <div style={label("#4a4a4a", 30)}>2024 estimate · each dot = 100,000</div>
            </div>
          </Puck>
        </Layer>
      </Fall>
      {Array.from({ length: GRID.cols * GRID.rows }, (_, i) => {
        const col = i % GRID.cols, row = Math.floor(i / GRID.cols);
        const t0 = tTwo + ((col * 7 + row * 3) % 10) * 40; // assemble from depth, a fast cascade
        const p = EASE(k(t0, 420));
        if (p <= 0) return null;
        const dk = DARK_IDX.has(i) ? EASE_IO(k(tMost + col * 30 + row * 20, 300)) : 0;
        const x = left + col * GRID.cell, y = GRID.top + row * GRID.cell;
        return (
          <Layer key={i} zz={lerp(-1600, 60, p)}>
            <Puck x={x} y={y} w={GRID.r * 2} h={GRID.r * 2} d={30} r="50%" front={dk > 0.5 ? "linear-gradient(155deg,#7a7a7a,#555)" : G_WHITE} side={dk > 0.5 ? "#333" : "#9a9a9a"} />
          </Layer>
        );
      })}
      <Fall t={tThose + 380} x={960} floor={755} h={600} dust={COLORS.paper}>
        <Layer zz={70}><Puck x={960} y={695} w={420} h={110} d={60} r={28} front={G_RED} side={DARK}><div style={label(COLORS.paper, 60)}>Most die</div></Puck></Layer>
      </Fall>
      <div style={{ display: ms < 0 ? "block" : "none" }} />
    </Scene>
  );
};
