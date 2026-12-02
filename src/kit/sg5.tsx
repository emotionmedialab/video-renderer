// KIT · sg5 — chunk 5 (1:16.7–1:42.9): S14 the balance holds near level and passes its "no worse" stops, S15 the OASIS folder flies
// back toward the FDA hatch and stops short, S16 Shionogi's ring holds the EUROPE and ASIA keys.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_RED, G_STONE, G_WHITE, label, Layer, lerp, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, DARK, type Win , Pop } from "./sg";
import { Slam } from "./ryb1b";
import { Booth, Tablet } from "./sg1";
import { Folder, FOLDER } from "./sg4";

// S14 ─ "At day 42, 23.8% of patients on olorofim had died, against 24.3% on AmBisome. The trial was built to show olorofim is no worse, and it met that goal."
const BAL = { x: 960, pivotY: 520, half: 360, floor: 840, stem: 70, panW: 300, wt: 150 };
export const Balance: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const t42 = c("42,", from), tL = c("23.8%", from), tR = c("24.3%", from), tWorse = c("no worse,", from), tMet = c("and it met", from);
  const dipL = sp(tL, 7, 160), dipR = sp(tR, 7, 160);
  // left weight lands: the beam dips left; right weight lands: it settles a hair right of level (24.3 > 23.8)
  const ang = ms < tR ? -3 * Math.min(1.2, dipL) : lerp(-3, 0.5, Math.min(1.15, dipR));
  const rad = (ang * Math.PI) / 180;
  const endY = (side: -1 | 1) => BAL.pivotY + side * Math.sin(rad) * BAL.half;
  const endX = (side: -1 | 1) => BAL.x + side * Math.cos(rad) * BAL.half;
  void tWorse;
  const Pan: React.FC<{ side: -1 | 1; name: string; fig: string; t: number }> = ({ side, name, fig, t }) => {
    const x = endX(side), top = endY(side) - BAL.stem;
    return (
      <>
        <Puck x={x} y={endY(side) - BAL.stem / 2} w={22} h={BAL.stem} d={22} r={8} front={G_INK} side={SIDE_I} />
        <Puck x={x} y={top - 18} w={BAL.panW} h={36} d={160} r={18} front={G_STONE} side={SIDE_W} />
        <Fall t={t} x={x} floor={top - 36} h={700} dust="#9a9a9a">
          <Puck x={x} y={top - 36 - BAL.wt / 2} w={BAL.wt + 90} h={BAL.wt} d={110} r={30} front={G_INK} side={SIDE_I}><Face rows={[[name, 26], [fig, 54], ["Died", 20]]} color={COLORS.paper} gap={2} /></Puck>
        </Fall>
      </>
    );
  };
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={BAL.x} floor={BAL.floor} h={600} dust="#9a9a9a">
        <div style={shadow(BAL.x, BAL.floor + 4, 420, 0.3)} />
        <Puck x={BAL.x} y={BAL.floor - 20} w={380} h={40} d={200} r={20} front={G_INK} side={SIDE_I} />
        <Puck x={BAL.x} y={(BAL.pivotY + BAL.floor) / 2} w={40} h={BAL.floor - BAL.pivotY} d={40} r={14} front={G_INK} side={SIDE_I} />
        <Layer zz={30}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${BAL.x}px ${BAL.pivotY}px`, transform: `rotateZ(${ang}deg)`, transformStyle: "preserve-3d" }}>
            <Puck x={BAL.x} y={BAL.pivotY} w={BAL.half * 2 + 40} h={30} d={40} r={15} front={G_INK} side={SIDE_I} />
          </div>
          <Puck x={BAL.x} y={BAL.pivotY} w={56} h={56} d={60} r="50%" front={G_STONE} side={SIDE_W} />
          <Pan side={-1} name="olorofim" fig="23.8%" t={tL} />
          <Pan side={1} name="AmBisome" fig="24.3%" t={tR} />
        </Layer>
      </Fall>
      <Fall t={t42 + 380} x={960} floor={250} h={500}>
        <Layer zz={20}><Puck x={960} y={190} w={520} h={100} d={60} r={26} front={G_WHITE} side="#9a9a9a"><div style={label(COLORS.ink, 46)}>By day 42</div></Puck></Layer>
      </Fall>
      {ms >= tMet ? (
        <Layer zz={160}><div style={{ ...abs(BAL.x + 60, 640), width: 520, display: "flex", justifyContent: "center" }}>
          <Slam t={tMet}><div style={{ padding: "16px 34px", border: `8px solid ${COLORS.accent}`, borderRadius: 18, background: "#ffffff" }}><div style={label(COLORS.accent, 52)}>No worse: met</div></div></Slam>
        </div></Layer>
      ) : null}
    </Scene>
  );
};

// S15 ─ "F2G said in October it plans to refile with the FDA by the end of this year."  (fall-and-squash, made new: the folder drops into the booth's REFILE tray)
const S15 = { floor: 790, x0: -260, rest: 520, trayX: 905, trayY: 600, trayW: 520 };
export const RefileTray: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tOct = c("October", from), tRefile = c("refile", from), tEnd = c("end of this year.", from);
  const slide = EASE(k(tOct, 700));
  const hop = k(tRefile, 620), hp = EASE_IO(hop); // hops up and into the tray, lands flush and squashes once
  const fx = ms < tRefile ? lerp(S15.x0, S15.rest, slide) : lerp(S15.rest, S15.trayX, hp);
  const baseY = ms < tRefile ? S15.floor : lerp(S15.floor, S15.trayY - 14, hp) - 260 * Math.sin(Math.PI * hp);
  const sq = 1 - sp(tRefile + 620, 6, 210, 0.6);
  const squash = ms >= tRefile + 620 ? sq : 0;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={960} floor={S15.floor + 40} h={500} dust={COLORS.paper}>
        <Puck x={1000} y={S15.floor + 22} w={1200} h={44} d={220} r={22} front={G_INK} side={SIDE_I} />
        <Booth shut={1} rows={[]} shutFront="repeating-linear-gradient(180deg, #9a9a9a 0px, #9a9a9a 16px, #4a4a4a 16px, #4a4a4a 21px)" />
        <Layer zz={150}>
          <Puck x={S15.trayX} y={S15.trayY - 6} w={S15.trayW} h={22} d={30} r={10} front={G_INK} side={SIDE_I} style={{ transform: "translateZ(90px)" }} />
          <Puck x={S15.trayX} y={S15.trayY + 30} w={S15.trayW} h={60} d={200} r={16} front={G_INK} side={SIDE_I}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={label(COLORS.paper, 26)}>Refile</div>
              <Pop t={tEnd}><div style={label("#bdbdbd", 21)}>Plan · by end of 2026 · F2G</div></Pop>
            </div>
          </Puck>
        </Layer>
      </Fall>
      {ms >= tOct ? (
        <Layer zz={ms < tRefile + 300 ? 40 : 160} style={{ transformOrigin: `${fx}px ${baseY}px`, transform: `translate(${fx - S15.rest}px, ${baseY - S15.floor}px) scale(${1 + 0.18 * squash}, ${1 - 0.25 * squash})` }}>
          {ms < tRefile ? <div style={shadow(S15.rest, S15.floor + 4, FOLDER.w, 0.35)} /> : null}
          <Folder x={S15.rest} base={S15.floor} tab={<div style={label(COLORS.ink, 26)}>OASIS data</div>} />
        </Layer>
      ) : null}
    </Scene>
  );
};

// S16 ─ "Shionogi already knew the drug. Since 2022 it has held the rights in Europe and Asia."
// three region tiles sit beside Shionogi; on "Europe" and "Asia." those tiles flip to Shionogi's ink, the U.S. tile stays white (S17: now the whole company)
const RT = { blockX: 470, blockW: 420, blockH: 380, floor: 750, xs: [990, 1310, 1630], tw: 280, th: 220 };
const RegionTile: React.FC<{ x: number; name: string; t?: number }> = ({ x, name, t }) => {
  const { ms, sp } = useVx();
  const own = t !== undefined && ms >= t;
  const bump = own ? 1 - sp(t, 9, 160, 0.6) : 0; // one squash as it turns
  return (
    <>
      <div style={shadow(x, RT.floor + 4, RT.tw * 1.1, 0.35)} />
      <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: `${x}px ${RT.floor}px`, transform: `scale(${1 + 0.1 * bump}, ${1 - 0.14 * bump})` }}>
        <Puck x={x} y={RT.floor - RT.th / 2} w={RT.tw} h={RT.th} d={70} r={30} front={own ? G_INK : G_WHITE} side={own ? SIDE_I : "#9a9a9a"}>
          <Face rows={own ? [[name, 52], ["Shionogi", 24, "#bdbdbd"]] : [[name, 52]]} color={own ? COLORS.paper : COLORS.ink} gap={8} />
        </Puck>
      </div>
    </>
  );
};
export const RightsKeys: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tKnew = c("knew the drug.", from), tSince = c("Since 2022", from), tHeld = c("held the rights", from), tEu = c("Europe", from), tAsia = c("Asia.", from);
  void sp;
  const blockY = RT.floor - RT.blockH / 2;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={RT.blockX} floor={RT.floor} h={600} dust={COLORS.paper}>
        <Puck x={1020} y={RT.floor + 22} w={1540} h={44} d={260} r={22} front={G_INK} side={SIDE_I} />
        <div style={shadow(RT.blockX, RT.floor + 4, 480, 0.4)} />
        <Puck x={RT.blockX} y={blockY} w={RT.blockW} h={RT.blockH} d={220} r={56} front={G_INK} side={SIDE_I}>
          <Face rows={[["Shionogi", 64]]} color={COLORS.paper} />
        </Puck>
      </Fall>
      <Fall t={tKnew} x={RT.blockX} floor={RT.floor - RT.blockH} h={700} dust={COLORS.paper} out={tSince + 500}>
        <Layer zz={40}><Tablet x={RT.blockX} base={RT.floor - RT.blockH} r={90} /></Layer>
      </Fall>
      <Fall t={tSince + 600} x={RT.xs[1]} floor={RT.floor} h={700} dust={COLORS.paper}>
        <Layer zz={30}>
          <RegionTile x={RT.xs[0]} name="Europe" t={tEu} />
          <RegionTile x={RT.xs[1]} name="Asia" t={tAsia} />
          <RegionTile x={RT.xs[2]} name="U.S." />
        </Layer>
      </Fall>
      <Layer zz={60}><div style={{ ...abs((RT.xs[0] + RT.xs[1]) / 2 - 300, RT.floor - RT.th - 90), width: 600, display: "flex", justifyContent: "center" }}>
        <Pop t={tHeld}><div style={label(COLORS.paper, 40)}>Rights since 2022</div></Pop>
      </div></Layer>
    </Scene>
  );
};
