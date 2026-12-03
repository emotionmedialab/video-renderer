// KIT · ax7 — chunk 7 (2:14.8–2:57): S23 three lanes run from the drug to three more nerve diseases, S24 the other discs roll forward for a closer look (our view),
// S25 two sealed envelopes (what argenx hasn't shared), S26 the shelf: the open slot gets a "filing date: not set" plate.
import React from "react";
import { abs, c, clamp01, COLORS, EASE, EASE_IO, Fall, G_INK, G_STONE, G_WHITE, label, Layer, lerp, Pop, Puck, Scene, shadow, SIDE_I, SIDE_W, useVx, type Win } from "./ax";
import { DrugVial } from "./ax1";
import { ProductBox, SH, Shelf } from "./ax6";

// S23 ─ "And the same drug is already in trials for two more nerve diseases, CIDP and Guillain-Barré syndrome, and in myasthenia gravis alongside Vyvgart's active ingredient."
const VI = { x: 380, base: 840 };
const CARDS = [{ y: 330, t: "CIDP", cue: "CIDP" }, { y: 540, t: "Guillain-Barré syndrome", cue: "Guillain-Barré" }, { y: 750, t: "myasthenia gravis", cue: "myasthenia" }];
const CX = 1290, CW = 680, CH = 150;
export const Lanes: React.FC<Win> = ({ from, to }) => {
  const { ms, k } = useVx();
  const tTrials = c("trials", from), tAlong = c("alongside", from);
  return (
    <Scene from={from} to={to}>
      <Fall t={from} x={VI.x} floor={VI.base} h={800} dust="#9a9a9a"><Layer zz={30}><div style={shadow(VI.x, VI.base + 4, 280, 0.4)} /><DrugVial x={VI.x} base={VI.base} name="empasiprubart" s={1.15} size={23} /></Layer></Fall>
      <Layer zz={15}>
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {CARDS.map((cd, i) => {
            const t0 = c(cd.cue, from), q = EASE_IO(k(t0 - 350, 350));
            const d = `M ${VI.x + 120} ${VI.base - 160} C ${VI.x + 420} ${VI.base - 160}, ${CX - CW / 2 - 300} ${cd.y}, ${CX - CW / 2} ${cd.y}`;
            return <path key={i} d={d} fill="none" stroke={COLORS.ink} strokeWidth={14} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - q)} />;
          })}
        </svg>
      </Layer>
      {CARDS.map((cd, i) => {
        const t0 = c(cd.cue, from);
        return ms >= t0 - 60 ? (
          <Fall key={i} t={t0 - 60} x={CX} floor={cd.y + CH / 2} h={300} dust="#9a9a9a">
            <Layer zz={30}><Puck x={CX} y={cd.y} w={CW} h={CH} d={90} r={24} front={G_STONE} side={SIDE_W}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={label(COLORS.ink, 52)}>{cd.t}</div>
                {i === 2 ? <Pop t={tAlong}><div style={label(COLORS.accent, 34)}>with Vyvgart's ingredient</div></Pop> : null}
              </div>
            </Puck></Layer>
          </Fall>
        ) : null;
      })}
      <div style={{ ...abs(VI.x - 260, 370), width: 520, display: "flex", justifyContent: "center" }}><Pop t={tTrials}><div style={label(COLORS.ink, 54)}>already in trials</div></Pop></div>
    </Scene>
  );
};

// S24 ─ "A drug that beats the standard of care in one nerve disease earns a closer look in the others."
const DISCS = [["MMN"], ["CIDP"], ["Guillain-", "Barré"], ["myasthenia", "gravis"]];
const DR = 150;
const dxy = (i: number) => { const th = Math.PI - (i * Math.PI) / 3; return [960 + 640 * Math.cos(th), 620 - 260 * Math.sin(th)] as const; };
const ROLL = 450, GAP = 300; // each dimmed disc rolls forward out of the arc; the next starts at 67% of the last (no movers launched together)
export const Lens: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tBeats = c("beats", from), tLook = c("closer look", from);
  const tick = Math.min(1.08, sp(tBeats, 10, 150));
  // disc i (1..3): rolls forward + down out of the arc one at a time on "closer look", one full turn, and lands lit
  const roll = (i: number) => (i === 0 ? 0 : Math.min(1.06, sp(tLook + (i - 1) * GAP, 9, ROLL / 3)));
  const lit = (i: number) => (i === 0 ? 1 : 0.55 + 0.45 * clamp01(roll(i)));
  return (
    <Scene from={from} to={to}>
      <Fall t={from} x={960} floor={620 + DR} h={800} dust={COLORS.paper}>
        <Layer zz={20}>
          {DISCS.map((d, i) => {
            const [x, y] = dxy(i);
            return (
              <div key={i} style={{ opacity: lit(i), transform: `translateY(${36 * roll(i)}px) translateZ(${70 * roll(i)}px)` }}>
                <div style={shadow(x, y + DR + 10, DR * 1.6, 0.3)} />
                <Puck x={x} y={y} w={DR * 2} h={DR * 2} d={80} r="50%" front={i === 0 || roll(i) > 0.5 ? G_WHITE : G_STONE} side={SIDE_W} style={{ transform: `rotateZ(${-360 * clamp01(roll(i))}deg)` }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>{d.map((ln) => <div key={ln} style={label(COLORS.ink, 40)}>{ln}</div>)}</div>
                </Puck>
              </div>
            );
          })}
        </Layer>
      </Fall>
      {ms >= tBeats ? (
        <Layer zz={50}>
          <div style={{ ...abs(dxy(0)[0] - 58, dxy(0)[1] - DR - 140 + 60 * (1 - Math.min(1, tick))), width: 116, height: 116, borderRadius: "50%", background: G_INK, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${Math.min(1.08, tick)})`, boxShadow: "0 6px 0 rgba(0,0,0,0.25)" }}>
            <svg width={64} height={64} viewBox="0 0 64 64"><path d="M12 34 L27 48 L54 14" fill="none" stroke={COLORS.paper} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </Layer>
      ) : null}
      <div style={{ ...abs(dxy(0)[0] - 120, dxy(0)[1] + DR + 40), width: 900, display: "flex", justifyContent: "flex-start" }}><Pop t={tBeats + 300}><div style={label(COLORS.paper, 36)}>better than IVIg on key secondaries</div></Pop></div>
    </Scene>
  );
};

// S25 ─ "Two things argenx hasn't shared. The full data, which it says will come at a medical meeting. And a filing date. For now, the company says only that it will engage with regulators."
const ENV = [{ x: 590, title: "full data", tCue: "full data,", sub: "at a medical meeting", sCue: "medical" }, { x: 1330, title: "filing date", tCue: "filing", sub: "argenx: will engage with regulators", sCue: "engage" }];
const EW = 640, EH = 400, EY = 520;
export const Sealed: React.FC<Win> = ({ from, to }) => (
  <Scene from={from} to={to}>
    {ENV.map((e, i) => {
      const tT = c(e.tCue, from), tS = c(e.sCue, from);
      return (
        <Fall key={i} t={c("Two things", from) + i * 120} x={e.x} floor={EY + EH / 2} h={900} dust={COLORS.paper}>
          <Layer zz={30}>
            <div style={shadow(e.x, EY + EH / 2 + 8, EW * 1.05, 0.4)} />
            <Puck x={e.x} y={EY} w={EW} h={EH} d={40} r={22} front={G_WHITE} side="#9a9a9a" clip>
              <svg width={EW} height={EH} viewBox={`0 0 ${EW} ${EH}`} style={{ position: "absolute", inset: 0 }}>
                <path d={`M 0 0 L ${EW / 2} ${EH * 0.42} L ${EW} 0`} fill="#ececec" stroke="#cfcfcf" strokeWidth={4} />
                <circle cx={EW / 2} cy={EH * 0.42} r={34} fill={COLORS.accent} />
              </svg>
              <div style={{ position: "absolute", left: 0, right: 0, top: EH * 0.58, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <Pop t={tT}><div style={label(COLORS.ink, 54)}>{e.title}</div></Pop>
                <Pop t={tS}><div style={label("#5a5a5a", 36)}>{e.sub}</div></Pop>
              </div>
            </Puck>
          </Layer>
        </Fall>
      );
    })}
  </Scene>
);

// S26 ─ "When that date arrives, this stops being a trial result and starts becoming a second product."  (S21–S22 shelf, callback)
// the shelf comes back with its lip ("argenx: approved medicines"); the second slot is an open, box-sized recess. The drug's box waits on its own
// "in trials" stand beside it. On "stops" a "filing date: not set" plate stamps onto the recess face from the camera side and squashes flat.
const SHIFT26 = -230, STAND = { x: 1560, top: 700, w: 380, h: 120 };
export const NotYet: React.FC<Win> = ({ from, to }) => {
  const { ms, k, sp } = useVx();
  const tStops = c("stops", from), tStarts = c("starts becoming", from);
  const tIn = tStops - 280, inQ = EASE_IO(k(tIn, 280)); // lands ON "stops"
  const sq = ms < tStops ? 0 : Math.max(0, 1 - sp(tStops, 12, 140)); // squash on impact, springs back flat
  const glow = 0.4 + 0.6 * EASE(k(tStarts, 500));
  const PX = SH.rx, PY = SH.top - SH.boxH / 2 - 6;
  return (
    <Scene from={from} to={to}>
      <Layer zz={20} style={{ transform: `translateX(${SHIFT26}px)` }}>
        <Shelf door={0} noDoor open glow={glow} lipText={<div style={label(COLORS.ink, 34)}>argenx: approved medicines</div>}>
          <ProductBox x={SH.lx} base={SH.top} name="Vyvgart" />
        </Shelf>
        {ms >= tIn ? (
          <Puck x={PX} y={PY} w={260} h={150} d={36} r={18} front={G_WHITE} side="#9a9a9a"
            style={{ opacity: clamp01(inQ * 3), transform: `translateZ(${60 + 700 * (1 - inQ)}px) scale(${1 + 0.12 * sq}, ${1 - 0.14 * sq})` }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <div style={label(COLORS.ink, 36)}>filing date:</div>
              <div style={label(COLORS.accent, 36)}>not set</div>
            </div>
          </Puck>
        ) : null}
      </Layer>
      <Layer zz={20}>
        <div style={shadow(STAND.x, STAND.top + STAND.h + 8, STAND.w * 1.05, 0.4)} />
        <Puck x={STAND.x} y={STAND.top + STAND.h / 2} w={STAND.w} h={STAND.h} d={160} r={20} front={G_INK} side={SIDE_I}><div style={label(COLORS.paper, 40)}>in trials</div></Puck>
        <ProductBox x={STAND.x} base={STAND.top} name="empasiprubart" size={34} />
      </Layer>
    </Scene>
  );
};
void G_INK; void SIDE_I; void lerp; void Pop;
