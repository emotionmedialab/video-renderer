// Shionogi × F2G olorofim — 16:9 long-form (The Catalyst Brief, 2026-12-02). V2 house style, 3D camera on.
// Cues are spoken words resolved by `c()` (exact match, throws when missing). Plan: PLAN.md.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import timeline from "./timeline.json";
import { BRAND, COLORS, MUSIC } from "./style";
import { MusicBed } from "./kit/core";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { Camera } from "./kit/camera";
import { LiquidWipe, V2 } from "./kit/v2style";
import { c } from "./kit/sg";
import { Hatch, OneTrial, Payment } from "./kit/sg1";
import { DotGrid, MouldSpread, ShieldsDrop } from "./kit/sg2";
import { CTACard, FootageScrim } from "./kit/blocks";
import { AzoleCup, DripPatient, GateBars } from "./kit/sg3";
import { Faceoff, Filed, Named, SentBack } from "./kit/sg4";
import { Balance, RefileTray, RightsKeys } from "./kit/sg5";
import { FillToGate, LidShuts, Slabs, Split } from "./kit/sg6";
import { PieceHovers, WatchOne, WatchTwo, YearRuler } from "./kit/sg7";

export const CAMERA_3D = true;
const SECTIONS: SectionDef[] = timeline.sections.map((s, i) => ({ index: i, title: s.title, startMs: s.startMs }));
export const W = {
  s2: c("This week"), s3: c("The drug is"), s4: c("Olorofim treats"), s5: c("It mostly"), s6: c("One 2024"), s7: c("The first choice"), s8: c("The mould may"),
  s9: c("For them"), s10: c("F2G, a small"), s11: c("In June"), s12: c("The new data"), s13: c("It tested"), s14: c("At day"), s15: c("F2G said"),
  s16: c("Shionogi already"), s17: c("the whole company:"), s18: c("Of the extra"), s19: c("The deal is"), s20: c("Here is how"), s21: c("The bet"), s22: c("If it does"),
  s23: c("First, whether"), s24: c("Then the FDA's"), cta: c("The Catalyst Brief"),
};
const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "ink" }, { fromMs: W.s2, bg: "paper" }, { fromMs: W.s3, bg: "red" }, { fromMs: W.s4, bg: "ink", section: true }, { fromMs: W.s5, bg: "paper" },
  { fromMs: W.s6, bg: "ink" }, { fromMs: W.s7, bg: "paper" }, { fromMs: W.s8, bg: "red" }, { fromMs: W.s9, bg: "ink" }, { fromMs: W.s10, bg: "paper", section: true },
  { fromMs: W.s11, bg: "ink" }, { fromMs: W.s12, bg: "red", section: true }, { fromMs: W.s13, bg: "ink" }, { fromMs: W.s14, bg: "paper" }, { fromMs: W.s15, bg: "ink" },
  { fromMs: W.s16, bg: "red", section: true }, { fromMs: W.s17, bg: "ink" }, { fromMs: W.s18, bg: "paper" }, { fromMs: W.s19, bg: "ink" }, { fromMs: W.s20, bg: "red", section: true },
  { fromMs: W.s21, bg: "ink" }, { fromMs: W.s22, bg: "paper" }, { fromMs: W.s23, bg: "ink", section: true }, { fromMs: W.s24, bg: "red" }, { fromMs: W.cta, bg: "paper", section: true },
];
/** a camera key */
const K = (at: number, dur: number, p: { x?: number; y?: number; z?: number; rx?: number }) => ({ at, dur, ...p });

export const ShionogiF2G: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      {/* ── §1 Second try ── */}
      <World fromMs={0} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(0, 0, { z: 10 }), K(c("turned"), 800, { x: -60, y: -10, z: 90 })]}><Hatch from={0} to={W.s2} /></Camera>
      </World>
      <World fromMs={W.s2} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s2, 0, { x: 100, z: -30 }), K(c("$800"), 700, { x: 100, z: 10 }), K(c("company"), 620, { x: 80, y: 30, z: 30 })]}><Payment from={W.s2} to={W.s3} /></Camera>
      </World>
      <LiquidWipe at={W.s3} color={COLORS.accent} />
      <World fromMs={W.s3} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s3, 0, { y: -40, z: 30 }), K(c("one trial."), 700, { y: 0, z: 120 })]}><OneTrial from={W.s3} to={W.s4} /></Camera>
      </World>
      {/* ── §2 The infection ── */}
      <World fromMs={W.s4} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s4, 0, { z: -60 }), K(c("spreads"), 900, { z: 40 })]}><MouldSpread from={W.s4} to={W.s5} /></Camera>
      </World>
      <World fromMs={W.s5} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s5, 0, { y: 70 }), K(c("down.", W.s5), 620, { y: 0 })]}><ShieldsDrop from={W.s5} to={W.s6} /></Camera>
      </World>
      <World fromMs={W.s6} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s6, 0, { z: 60 }), K(c("two million"), 700, { z: -30 })]}><DotGrid from={W.s6} to={W.s7} /></Camera>
      </World>
      <World fromMs={W.s7} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s7, 0, { x: 220 }), K(c("azole pill.") - 580, 580, { x: 0 }), K(c("But some"), 700, { x: 120, z: 50 })]}><AzoleCup from={W.s7} to={W.s8} /></Camera>
      </World>
      <LiquidWipe at={W.s8} color={COLORS.accent} />
      <World fromMs={W.s8} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s8, 0, { y: -40 }), K(c("or they"), 620, { y: 70, z: 30 })]}><GateBars from={W.s8} to={W.s9} /></Camera>
      </World>
      <World fromMs={W.s9} bg="ink" lineArt={false}>
        <FootageScrim from={W.s9 + 300} to={W.s10} src="broll/s9_saline.mp4" max={0.32} />
        <Camera on={CAMERA_3D} keys={[K(W.s9, 0, { z: -40 }), K(c("known risk"), 700, { y: -20, z: 50 })]}><DripPatient from={W.s9} to={W.s10} /></Camera>
      </World>
      {/* ── §3 Rejected once ── */}
      <World fromMs={W.s10} bg="paper" section>
        <Camera on={CAMERA_3D} keys={[K(W.s10, 0, { x: 160, z: -20 }), K(c("early data"), 600, { x: -180, z: 30 })]}><Filed from={W.s10} to={W.s11} /></Camera>
      </World>
      <World fromMs={W.s11} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s11, 0, { z: -40 }), K(c("asked"), 600, { x: 0, y: 30, z: 40 })]}><SentBack from={W.s11} to={W.s12} /></Camera>
      </World>
      {/* ── §4 What changed ── */}
      <World fromMs={W.s12} bg="red" section>
        <Camera on={CAMERA_3D} keys={[K(W.s12, 0, { y: -70 }), K(c("trial called"), 600, { y: -70, z: 70 })]}><Named from={W.s12} to={W.s13} /></Camera>
      </World>
      <World fromMs={W.s13} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(c("olorofim,", W.s13), 500, { x: 120 }), K(c("AmBisome", W.s13), 500, { x: -120 }), K(c("those patients", W.s13), 600, { x: 70, z: -30 })]}><Faceoff from={W.s13} to={W.s14} /></Camera>
      </World>
      <World fromMs={W.s14} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s14, 0, { z: -40 }), K(c("olorofim", W.s14 + 3000), 600, { x: 160, z: 20 }), K(c("AmBisome.", W.s14), 600, { x: -160, z: 20 }), K(c("The trial", W.s14), 700, { x: 0, z: 0 }), K(c("no worse,"), 600, { x: -120, y: -40, z: 70 })]}><Balance from={W.s14} to={W.s15} /></Camera>
      </World>
      <World fromMs={W.s15} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s15, 0, { x: 60, z: -30 }), K(c("refile"), 800, { x: -40, z: 40 })]}><RefileTray from={W.s15} to={W.s16} /></Camera>
      </World>
      {/* ── §5 The deal ── */}
      <World fromMs={W.s16} bg="red" section>
        <Camera on={CAMERA_3D} keys={[K(W.s16, 0, { y: 60 }), K(c("held the rights"), 700, { x: -100, y: 20, z: 30 })]}><RightsKeys from={W.s16} to={W.s17} /></Camera>
      </World>
      <World fromMs={W.s17} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s17, 0, { y: 40, z: -30 }), K(c("up to", W.s17), 800, { y: 90, z: 10 })]}><Slabs from={W.s17} to={W.s18} /></Camera>
      </World>
      <World fromMs={W.s18} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s18, 0, { z: -30 }), K(c("FDA approval,"), 600, { x: 180, z: 40 }), K(c("U.S. sales."), 600, { x: -140, z: 40 })]}><Split from={W.s18} to={W.s19} /></Camera>
      </World>
      <World fromMs={W.s19} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s19, 0, { rx: 22, y: -60, z: -50 }), K(W.s19 + 60, 1500, { rx: 0, y: -40, z: -20 }), K(c("close", W.s19), 500, { y: -40, z: 40 })]}><LidShuts from={W.s19} to={W.s20} /></Camera>
      </World>
      {/* ── §6 The read ── */}
      <World fromMs={W.s20} bg="red" section>
        <Camera on={CAMERA_3D} keys={[K(W.s20, 0, { y: 60 }), K(c("FDA has"), 700, { x: -20, y: 60, z: 70 })]}><FillToGate from={W.s20} to={W.s21} /></Camera>
      </World>
      <World fromMs={W.s21} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s21, 0, { z: -30 }), K(c("2023 letter"), 700, { x: -40, z: 50 })]}><PieceHovers from={W.s21} to={W.s22} /></Camera>
      </World>
      <World fromMs={W.s22} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s22, 0, { x: -560, y: 60, z: 200 }), K(c("twenty years."), 1400, { x: 0, y: 0, z: 0 })]}><YearRuler from={W.s22} to={W.s23} /></Camera>
      </World>
      {/* ── §7 What to watch ── */}
      <World fromMs={W.s23} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s23, 0, { y: 80 }), K(c("year end,"), 600, { x: 0, y: 0, z: 40 })]}><WatchOne from={W.s23} to={W.s24} /></Camera>
      </World>
      <LiquidWipe at={W.s24} color={COLORS.accent} />
      <World fromMs={W.s24} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s24, 0, { z: 40 }), K(c("$150", W.s24), 800, { x: -170, y: 70, z: 10 }), K(c("first sign"), 600, { x: -200, y: 110, z: 60 })]}><WatchTwo from={W.s24} to={W.cta} /></Camera>
      </World>
      <World fromMs={W.cta} bg="paper" section>
        <CTACard from={W.cta} to={timeline.durationMs + 1200} bg="paper"
          headline="The Catalyst Brief follows deals like this one" emphasize="deals like this one" sub="Every week."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          ms={{ logo: c("The Catalyst", W.cta), headline: c("follows deals"), sub: c("every week."), button: c("It's free,"), link: c("at thecatalystbrief.com."), tail: c("Signal over") }} />
      </World>

      <BroadcastFrame brand={BRAND} kicker="DEAL" date="DEC 2026" sections={SECTIONS} worlds={WORLDS}
        tally={{ steps: [{ label: "OUR READ", fromMs: W.s20 }], fromMs: W.s20, untilMs: W.s23 }} />
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed outAtMs={timeline.durationMs + 1000} volume={MUSIC.volume * 1.63} /> {/* BED_GAIN 1.63 from mix-to-target -12 -16.47 */}
    </AbsoluteFill>
  </V2.Provider>
);
