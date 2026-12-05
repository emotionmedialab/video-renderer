// KIT · lb6 — chunk 6 (2:31–3:01, "The next date"): S23 a planned US filing (a dashed outline, not built yet) and the two phase 3
// trials rise up under it as its foundation; S24 the Dravet pad returns from S8 (DEEp SEA), its recruitment gauge fills and the
// results date lands; S25 back to S23's seats: both trials brace, the filing gets its date, and the number windows open — DEEp
// OCEAN's −47%, Dravet's still blank. Then the kit CTACard (composition).
import React from "react";
import { abs, c, clamp01, COLORS, EASE_IO, Fall, G_RED, G_WHITE, label, Layer, lerp, Pop, Puck, Say, Scene, shadow, useVx, type Win } from "./lb";
import { Pawn, SIDE_W } from "./lb1";

// shared seats (S23 → S25 callback, K2)
const F = { x: 960, oceanY: 760, seaY: 640, h: 120, oceanW: 860, seaW: 640, binW: 480, binH: 240 };
const GAP = 56;
const binY = F.seaY - F.h / 2 - GAP - F.binH / 2; // the planned filing hovers just above the top trial (pending: gap + shadow)

/** the planned filing: a dashed outline (not built yet), traced round its edge as `draw` goes 0 → 1; a soft shadow on the trial below */
const GhostFiling: React.FC<{ y: number; draw?: number; id: string; children: React.ReactNode }> = ({ y, draw = 1, id, children }) => (
  <>
    <div style={shadow(F.x, F.seaY - F.h / 2 + 4, F.binW * 0.8, 0.22 * draw)} />
    <svg width={F.binW + 20} height={F.binH + 20} style={{ position: "absolute", left: F.x - F.binW / 2 - 10, top: y - F.binH / 2 - 10, overflow: "visible" }}>
      <mask id={id}><rect x={10} y={10} width={F.binW} height={F.binH} rx={22} pathLength={1} fill="none" stroke="#fff" strokeWidth={16} strokeDasharray="1 1" strokeDashoffset={1 - draw} /></mask>
      <rect x={10} y={10} width={F.binW} height={F.binH} rx={22} fill={`rgba(255,255,255,${0.08 * draw})`} stroke={COLORS.paper} strokeWidth={6} strokeDasharray="22 14" mask={`url(#${id})`} />
    </svg>
    <div style={{ ...abs(F.x - F.binW / 2, y - F.binH / 2), width: F.binW, height: F.binH, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, lineHeight: 1 }}>{children}</div>
  </>
);
/** the two phase 3 trials, stacked: bottom DEEp OCEAN, top DEEp SEA; optional right-hand readouts */
const Trials: React.FC<{ ocean?: React.ReactNode; sea?: React.ReactNode; names?: number; shift?: number; seaSub?: string }> = ({ ocean, sea, names = 1, shift = 0, seaSub }) => (
  <>
    <div style={shadow(F.x, F.oceanY + F.h / 2 + 6, F.oceanW + 60, 0.35)} />
    <Puck x={F.x} y={F.oceanY} w={F.oceanW} h={F.h} d={200} r={26} front={G_WHITE} side={SIDE_W}>
      <div style={{ ...label(COLORS.ink, 46), opacity: names, transform: `translateX(${-shift * 1.4}px)` }}>DEEp OCEAN</div>
      {ocean}
    </Puck>
    <Puck x={F.x} y={F.seaY} w={F.seaW} h={F.h} d={180} r={26} front={G_WHITE} side={SIDE_W}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, lineHeight: 1, opacity: names, transform: `translateX(${-shift}px)` }}>
        <div style={label(COLORS.ink, seaSub ? 40 : 46)}>DEEp SEA</div>{seaSub ? <div style={label("#555", 24)}>{seaSub}</div> : null}
      </div>
      {sea}
    </Puck>
  </>
);

// ═ S23 ─ "Bexicaserin is not approved anywhere. Lundbeck plans a single US filing, built on two phase three trials."
// NEW: foundation-rises — on "approved" an empty dashed outline traces itself round: "Not approved anywhere" on its face; on "plans" the
// face becomes "US filing · Planned"; on "two" both trials rise from below as one stack, bump and settle just SHORT of it (gap + shadow:
// the filing is still pending); the names print on "phase"
export const FoundationRises: React.FC<Win> = ({ from, to }) => {
  const { k, sp } = useVx();
  const tApproved = c("approved", from), tPlans = c("plans", from), tTwo = c("two", from), tPhase = c("phase", from);
  const draw = EASE_IO(k(tApproved - 150, 700));
  const swap = k(tPlans, 260);
  const rise = sp(tTwo - 250, 11, 170);
  return (
    <Scene from={from} to={to}>
      {rise > 0 ? (
        <Layer zz={0} style={{ transform: `translateY(${lerp(720, 0, Math.min(1.04, rise))}px)` }}>
          <Trials names={clamp01(k(tPhase, 130))} />
        </Layer>
      ) : null}
      {draw > 0 ? (
        <Layer zz={20}>
          <GhostFiling y={binY} draw={draw} id="lb6-s23">
            {swap < 0.5
              ? <div style={{ ...label(COLORS.paper, 44), opacity: clamp01((draw - 0.5) * 3) * (1 - swap * 2), textAlign: "center", maxWidth: F.binW - 60 }}>Not approved anywhere</div>
              : <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, opacity: (swap - 0.5) * 2 }}>
                  <div style={label(COLORS.paper, 56)}>US filing</div><div style={label(COLORS.paper, 32)}>Planned</div>
                </div>}
          </GhostFiling>
        </Layer>
      ) : null}
    </Scene>
  );
};

// ═ S24 ─ "The second is DEEp SEA, in Dravet syndrome. It finished recruiting more than a hundred patients in September, with
//        results expected in the first quarter of 2027."  (callback: S8's red Dravet pawn on its own pad; K3 the red moves to the date)
const S24 = { floor: 820, padX: 1080, padW: 440, padH: 120, gX: 560, rX: 1600 };
export const DravetGauge: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp, z } = useVx();
  const tDeep = c("DEEp", from), tRec = c("recruiting", from), tHund = c("hundred", from), tSept = c("September,", from), tExp = c("expected", from), tFirst = c("first", from);
  const tile = sp(c("finished", from) - 100, 12, 160);
  const count = Math.round(lerp(20, 100, EASE_IO(k(tRec, tHund + 150 - tRec))));
  const gone = EASE_IO(k(tExp, 420));
  const plate = sp(tExp, 12, 160);
  const white = clamp01(k(tExp, 250));
  const padTop = S24.floor - S24.padH;
  return (
    <Scene from={from} to={to}>
      <Fall t={from + 380} x={S24.padX} floor={S24.floor} h={700} dust={COLORS.paper}>
        <Layer zz={10}>
          <div style={shadow(S24.padX, S24.floor + 4, S24.padW + 40, 0.4)} />
          <Puck x={S24.padX} y={S24.floor - S24.padH / 2} w={S24.padW} h={S24.padH} d={160} r={24} front={G_WHITE} side={SIDE_W}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, lineHeight: 1 }}>
              <Pop t={tDeep}><div style={label(COLORS.ink, 44)}>DEEp SEA</div></Pop>
              <div style={label("#555", 30)}>Dravet syndrome</div>
            </div>
          </Puck>
        </Layer>
        <Layer zz={20}>
          <Pawn x={S24.padX} floor={padTop} h={190} front={white > 0.5 ? G_WHITE : G_RED} side={white > 0.5 ? SIDE_W : "#9e1119"} />
        </Layer>
      </Fall>
      {/* recruitment counter: flies in on "finished", counts up to 100+ on "a hundred"; retires (F2) as the date lands */}
      {tile > 0 && gone < 1 ? (
        <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-1800, 0, Math.min(1, tile)) - 900 * gone), opacity: 1 - gone }}>
          <div style={shadow(S24.gX, S24.floor + 4, 360, 0.4)} />
          <Puck x={S24.gX} y={S24.floor - 110} w={330} h={220} d={110} r={26} front={G_WHITE} side={SIDE_W}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, lineHeight: 1 }}>
              <div style={{ ...label(COLORS.ink, 84), fontVariantNumeric: "tabular-nums" }}>{count}{count >= 100 ? "+" : ""}</div>
              <Pop t={tSept}><div style={label("#555", 26)}>Enrolled · Sept 2026</div></Pop>
            </div>
          </Puck>
        </div>
      ) : null}
      {/* the date takes the red (K3): results expected, first quarter of 2027 */}
      {plate > 0 ? (
        <>
          <Layer zz={10}><div style={shadow(S24.rX, S24.floor + 4, 380 * Math.min(1, plate), 0.35 * Math.min(1, plate))} /></Layer>
          <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transform: z(lerp(-1800, 10, Math.min(1, plate))) }}>
            <Puck x={S24.rX} y={S24.floor - 70 - 70 + 6 * Math.sin((ms - tExp) / 380)} w={380} h={140} d={90} r={24} front={G_RED} side="#9e1119">
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, lineHeight: 1 }}>
                <div style={label(COLORS.paper, 28)}>Results expected</div>
                <Pop t={tFirst}><div style={label(COLORS.paper, 54)}>Q1 2027</div></Pop>
              </div>
            </Puck>
          </div>
        </>
      ) : null}
    </Scene>
  );
};

// ═ S25 ─ "If both hold, the filing is planned for around mid-2027. Until then, the number to wait for is Dravet's."
// NEW: blank-readout-opens — S23's seats again (the filing is still an outline: still planned). On "hold" both trials brace (squash
// and push back up); on "mid-2027" the filing gets its date; on "number" readout windows slide open on the right of both trials:
// DEEp OCEAN shows its −47% (S9), DEEp SEA's window is open and EMPTY (ink): the number to wait for
export const BlankReadout: React.FC<Win> = ({ from, to }) => {
  const { k } = useVx();
  const tHold = c("hold,", from), tMid = c("mid-2027.", from), tNum = c("number", from);
  const br = k(tHold, 420);
  const dip = br > 0 && br < 1 ? 42 * Math.sin(br * Math.PI) : 0;
  const open = EASE_IO(k(tNum, 450));
  const shift = 130 * open;
  const win = (bg: string, kids: React.ReactNode, right: number) => (
    <div style={{ position: "absolute", right, top: 14, width: 250 * open, height: F.h - 28, borderRadius: 16, background: bg, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, lineHeight: 1, opacity: clamp01((open - 0.6) * 3) }}>{kids}</div>
    </div>
  );
  return (
    <Scene from={from} to={to}>
      <Layer zz={0} style={{ transform: `translateY(${dip}px)` }}>
        <Trials shift={shift} seaSub="Dravet syndrome"
          ocean={win("#ececec", <><div style={label(COLORS.ink, 44)}>−47%</div><div style={label("#555", 24)}>seizures</div></>, 30)}
          sea={win("linear-gradient(180deg,#1c1c1c,#050505)", null, 26)} />
      </Layer>
      <Layer zz={20}>
        <GhostFiling y={binY} id="lb6-s25">
          <div style={label(COLORS.paper, 56)}>US filing</div>
          <div style={label(COLORS.paper, 32)}>{br >= 0 && k(tMid, 1) > 0 ? "Planned · around mid-2027" : "Planned"}</div>
        </GhostFiling>
      </Layer>
    </Scene>
  );
};
