// KIT · sg4 — chunk 4 (0:52.8–1:16.7): S10 the F2G folder fills with 100 dots, S11 it is sent back and the 2023 letter clips on,
// S12 the S3 rail returns and the TRIAL block flips to OASIS (K2), S13 the pill and the drip land on two plinths.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Face, Fall, G_INK, G_STONE, G_WHITE, label, Layer, lerp, PathSolid, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, type Win , Pop } from "./sg";

import { FlipFaces } from "./plusone";
import { Booth, Building, Coin, FDA, RAIL, RailHalves, Tablet } from "./sg1";
import { BAG_PATH } from "./sg3";

// ═ the F2G folder (centre x, bottom y): a white folder with a tab; S11, S15 reuse it
export const FOLDER = { w: 300, h: 240, d: 60 };
export const Folder: React.FC<{ x: number; base: number; dots?: number; tab?: React.ReactNode; letter?: number }> = ({ x, base, dots = 0, tab, letter = 0 }) => {
  const n = Math.round(dots);
  return (
    <>
      <Puck x={x - FOLDER.w / 2 + 70} y={base - FOLDER.h - 18} w={120} h={40} d={FOLDER.d} r={12} front={G_STONE} side={SIDE_W} />
      <Puck x={x} y={base - FOLDER.h / 2} w={FOLDER.w} h={FOLDER.h} d={FOLDER.d} r={20} front={G_STONE} side={SIDE_W}>
        <div style={{ position: "relative", width: FOLDER.w, height: FOLDER.h }}>
          <div style={{ ...abs(0, 14), width: FOLDER.w, display: "flex", justifyContent: "center" }}>{tab}</div>
          <div style={{ ...abs(FOLDER.w / 2 - 84, 58), width: 168, display: "grid", gridTemplateColumns: "repeat(10, 14px)", gap: 3 }}>
            {Array.from({ length: 100 }, (_, i) => <div key={i} style={{ width: 14, height: 14, borderRadius: "50%", background: i < n ? COLORS.ink : "transparent" }} />)}
          </div>
        </div>
      </Puck>
      {letter > 0 ? (
        <Layer zz={FOLDER.d / 2 + 6} style={{ transformOrigin: `${x}px ${base - FOLDER.h}px`, transform: `translateY(${lerp(-520, 0, letter)}px) rotateZ(${lerp(-16, 0, letter)}deg)`, opacity: clamp01(letter * 3) }}>
          <Puck x={x} y={base - FOLDER.h / 2 + 6} w={330} h={226} d={8} r={10} front="linear-gradient(155deg,#ffffff,#f1f1f1 60%,#d9d9d9)" side="#bdbdbd">
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={label("#6b6b6b", 22)}>FDA · June 2023</div>
              <div style={label(COLORS.ink, 34)}>More data</div>
              <div style={label(COLORS.ink, 34)}>and analyses</div>
            </div>
          </Puck>
          <Puck x={x} y={base - FOLDER.h / 2 - 104} w={70} h={30} d={20} r={8} front={G_INK} side={SIDE_I} />
        </Layer>
      ) : null}
    </>
  );
};

// S10 ─ "F2G, a small British biotech, filed olorofim with the FDA on early data from about 100 patients."
const S10 = { floor: 790, bldX: 470, folderX0: 470, folderMid: 900 };
export const Filed: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tWith = c("with the FDA", from), tBrit = c("British", from), tFiled = c("filed", from), tFda = c("FDA", from), tEarly = c("early data", from), tAbout = c("about 100", from);
  const out = EASE(k(tFiled, 500)); // the folder slides out of F2G's door
  const slide = EASE_IO(k(tEarly, 600)); // and on toward the FDA
  const fx = lerp(S10.folderX0 + 60, S10.folderX0 + 260, out) + (S10.folderMid - S10.folderX0 - 260) * slide;
  const dots = clamp01(k(tAbout, 700)) * 100;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 420} x={S10.bldX} floor={S10.floor} dust="#8a8a8a" out={tWith}>
        <Building x={S10.bldX} floor={S10.floor} name="F2G" s={1.05} />
        <Layer zz={95}><div style={{ ...abs(S10.bldX - 60, S10.floor - 168), width: 120, display: "flex", justifyContent: "center" }}><Pop t={tBrit}><div style={label("#6b6b6b", 28)}>UK</div></Pop></div></Layer>
      </Fall>
      <Fall t={tFda + 100} x={FDA.x} floor={FDA.floor} dust="#8a8a8a"><Booth /></Fall>
      {ms >= tFiled ? (
        <Layer zz={110} style={{ opacity: clamp01(out * 4) }}>
          <div style={shadow(fx, S10.floor + 4, FOLDER.w, 0.3)} />
          <Folder x={fx} base={S10.floor} dots={dots} tab={<div style={label(COLORS.ink, 24)}>{ms >= tAbout ? "~100 patients" : "olorofim"}</div>} />
        </Layer>
      ) : null}
    </Scene>
  );
};

// S11 ─ "In June 2023, the agency sent it back and asked for more data and analyses."
const S11 = { floor: 790, inX: 1300, outX: 560 };
export const SentBack: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tJune = c("June", from), tBack = c("sent it back", from), tAsked = c("asked", from);
  // it drops in through a slot in the booth's roof (hidden behind the sign), then shoots back out of the hatch and skids clear
  const q = k(tJune + 150, 800), goIn = q * q; // falls from above the frame straight into the roof slot (gravity)
  const back = sp(tBack, 13, 210);
  const x = ms < tBack ? FDA.x : lerp(S11.inX, S11.outX, back);
  const y = ms < tBack ? lerp(1300, 190, goIn) : 0; // base height above the counter; 190 = inside the booth, hidden
  const shut = EASE(k(tBack + 260, 160)); // the ink shutter drops behind it and stays shut (K3: red is for the new payoff)
  const letter = sp(tAsked, 12, 170);
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={960} floor={S11.floor + 40} h={500} dust={COLORS.paper}>
        <Puck x={1000} y={S11.floor + 22} w={1200} h={44} d={220} r={22} front={G_INK} side={SIDE_I} />
        <Booth shut={shut} rows={[]} shutFront="repeating-linear-gradient(180deg, #9a9a9a 0px, #9a9a9a 16px, #4a4a4a 16px, #4a4a4a 21px)" />
      </Fall>
      <Layer zz={ms < tBack ? -20 : 20}>
        <div style={shadow(x, S11.floor + 4, FOLDER.w, 0.4)} />
        <Folder x={x} base={S11.floor - y} dots={100} letter={letter} tab={<div style={label(COLORS.ink, 24)}>~100 patients</div>} />
      </Layer>
    </Scene>
  );
};

// S12 ─ "The new data came from a Phase 3 trial called OASIS."  (K2: the S3 rail, the same seats; the blank TRIAL block gets its name)
export const Named: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tCame = c("came from", from), tTrial = c("trial called", from);
  const rise = sp(from + 80, 12, 170);
  const flip = EASE_IO(k(tTrial, 600));
  const cy = RAIL.y + 80 - RAIL.blockH / 2;
  return (
    <Scene from={from} to={to}>
      <Layer style={{ transform: `translateY(${lerp(600, 0, Math.min(1, rise))}px)` }}>
        <RailHalves crossT={0} />
        <Layer zz={40}><Coin x={1360} y={RAIL.y - 110} r={110} rows={[["$800M", 46]]} front={G_WHITE} side="#9a9a9a" color={COLORS.ink} /></Layer>
        <FlipFaces flip={flip} style={{ transformOrigin: `${RAIL.gapX}px ${cy}px`, transformStyle: "preserve-3d" }}
          front={<Puck x={RAIL.gapX} y={cy} w={RAIL.blockW} h={RAIL.blockH} d={170} r={30} front={G_INK} side={SIDE_I}>
            <Face rows={[["Trial", 56]]} color={COLORS.paper} /></Puck>}
          back={<Puck x={RAIL.gapX} y={cy} w={RAIL.blockW + 60} h={RAIL.blockH} d={170} r={30} front={G_WHITE} side="#9a9a9a">
            <Face rows={[["OASIS", 66], ["Phase 3", 30]]} color={COLORS.ink} /></Puck>} />
      </Layer>
      <Layer zz={100}><div style={{ ...abs(RAIL.gapX - 200, cy - RAIL.blockH / 2 - 70), width: 400, display: "flex", justifyContent: "center" }}>
        <Pop t={tCame}><div style={label(COLORS.paper, 36)}>The new data</div></Pop></div></Layer>
    </Scene>
  );
};

// S13 ─ "It tested olorofim, a pill, against AmBisome in exactly those patients who couldn't take an azole."
const S13 = { floor: 700, xs: [620, 1300], plW: 330, plH: 150 };
export const Faceoff: React.FC<Win> = ({ from, to }) => {
  const { sp } = useVx();
  const tOlo = c("olorofim,", from), tAmb = c("AmBisome", from), tThose = c("those patients", from);
  const pl = sp(from + 80, 12, 170);
  const top = S13.floor - S13.plH;
  return (
    <Scene from={from} to={to}>
      <Layer style={{ transform: `translateY(${lerp(500, 0, Math.min(1, pl))}px)` }}>
        {S13.xs.map((x, i) => (
          <React.Fragment key={i}>
            <div style={shadow(x, S13.floor + 4, S13.plW * 1.1, 0.4)} />
            <Puck x={x} y={S13.floor - S13.plH / 2} w={S13.plW} h={S13.plH} d={220} r={34} front={G_INK} side={SIDE_I} />
          </React.Fragment>
        ))}
      </Layer>
      <Fall t={tOlo + 50} x={S13.xs[0]} floor={top} h={700} dust={COLORS.paper}><Layer zz={40}><Tablet x={S13.xs[0]} base={top} r={110} /></Layer></Fall>
      <Fall t={tAmb} x={S13.xs[1]} floor={top} h={800} dust={COLORS.paper}>
        <Layer zz={40}>
          <Puck x={S13.xs[1] - 60} y={top - 200} w={16} h={400} d={16} r={8} front="linear-gradient(90deg,#bdbdbd,#efefef,#9a9a9a)" side="#7a7a7a" />
          <Puck x={S13.xs[1] + 10} y={top - 392} w={160} h={14} d={14} r={7} front="#cfcfcf" side="#8a8a8a" />
          <div style={{ ...abs(S13.xs[1] + 62, top - 400), width: 36, height: 36, borderRadius: "50%", border: "7px solid #cfcfcf", boxSizing: "border-box" }} />
          <PathSolid id="sg-bag13" x={S13.xs[1] + 80} y={top - 285} w={250} h={270} d={50} path={BAG_PATH} front={["#ffffff", "#eef1f2", "#b9c2c6"]} side="#8d979b"
            style={{ transform: "scale(0.6)", transformOrigin: "50% 0%" }}>
            <div style={{ position: "relative", width: 250, height: 270 }}>
              <div style={{ ...abs(0, 120), width: 250, height: 150, borderRadius: "0 0 75px 75px", background: "linear-gradient(180deg,rgba(240,200,80,0.55),rgba(220,170,40,0.7))" }} />
              <div style={{ ...abs(14, 40), width: 222, height: 64, borderRadius: 12, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={label(COLORS.ink, 40)}>AmBisome</div></div>
            </div>
          </PathSolid>
          <Puck x={S13.xs[1] + 80} y={top - 230} w={30} h={30} d={20} r={8} front={G_STONE} side={SIDE_W} />
          <Puck x={S13.xs[1] + 80} y={top - 182} w={40} h={60} d={40} r={14} front="linear-gradient(90deg,#e6eef0,#ffffff,#b9c2c6)" side="#8d979b" />
          <div style={{ ...abs(S13.xs[1] + 76, top - 152), width: 8, height: 150, background: "#d9d9d9", borderRadius: 4 }} />
        </Layer>
      </Fall>
      <Fall t={tThose} x={960} floor={S13.floor + 150} h={600} dust={COLORS.paper}>
        <Layer zz={140}><Puck x={960} y={S13.floor + 90} w={1100} h={96} d={50} r={26} front={G_WHITE} side="#9a9a9a">
          <div style={label(COLORS.ink, 36)}>Patients who couldn't take an azole</div></Puck></Layer>
      </Fall>
    </Scene>
  );
};
