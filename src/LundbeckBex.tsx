// Lundbeck bexicaserin · DEEp OCEAN — 16:9 long-form (The Catalyst Brief, 2026-12-05). V2 house style, 3D camera on.
// Cues are spoken words resolved by `c()` (exact match, throws when missing). Plan: PLAN.md.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import timeline from "./timeline.json";
import { BRAND, COLORS, MUSIC } from "./style";
import { MusicBed } from "./kit/core";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { Camera } from "./kit/camera";
import { LiquidWipe, V2 } from "./kit/v2style";
import { c } from "./kit/lb";
import { BandCinch, BurstsThrough, BottleTips, EightyGenes, OneDiagnosis } from "./kit/lb1";
import { CupsShuffle, DeepOcean, DravetHops, SliceColumns } from "./kit/lb2";
import { BeamHeld, LeafletUnfolds, LinkedFaders, PuckGoal, SeatsInSocket } from "./kit/lb3";
import { CTACard, FootageScrim } from "./kit/blocks";
import { BagOnScale, LongboardDeal, PeopleTiles, ReceiptPrints } from "./kit/lb4";
import { EnvelopeLectern, LabelHitsGate, TabletHovers, WidthSlab } from "./kit/lb5";
import { BlankReadout, DravetGauge, FoundationRises } from "./kit/lb6";

const BED_GAIN = 1.64; // mix-to-target -12 (approved VO -16.5): stitch sim -12.0 LUFS / -3.3 dBTP
export const CAMERA_3D = true;
const SECTIONS: SectionDef[] = timeline.sections.map((s, i) => ({ index: i, title: s.title, startMs: s.startMs }));
export const W = {
  s2: c("those"), s3: c("What"), s4: c("Today,"), s5: c("Now"),
  s6: c("The trial is"), s7: c("randomly"), s8: c("People"), s9: c("Over"),
  s10: c("That met"), s11: c("Every"), s12: c("The most"), s13: c("Bexicaserin acts"), s14: c("Lundbeck says it"),
  s15: c("Lundbeck did"), s16: c("In October"), s17: c("At the time,"), s18: c("estimated"),
  s19: c("In our"), s20: c("spans"), s21: c("If regulators"), s22: c("And these"),
  s23: c("Bexicaserin is"), s24: c("The second"), s25: c("If both"),
  cta: c("The Catalyst"),
};
export const END = timeline.durationMs + 1200;
const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "ink" }, { fromMs: W.s2, bg: "paper" }, { fromMs: W.s3, bg: "ink" }, { fromMs: W.s4, bg: "paper" }, { fromMs: W.s5, bg: "red" },
  { fromMs: W.s6, bg: "ink", section: true }, { fromMs: W.s7, bg: "paper" }, { fromMs: W.s8, bg: "ink" }, { fromMs: W.s9, bg: "red" },
  { fromMs: W.s10, bg: "paper" }, { fromMs: W.s11, bg: "ink" }, { fromMs: W.s12, bg: "red" }, { fromMs: W.s13, bg: "paper" }, { fromMs: W.s14, bg: "ink" },
  { fromMs: W.s15, bg: "red", section: true }, { fromMs: W.s16, bg: "ink" }, { fromMs: W.s17, bg: "paper" }, { fromMs: W.s18, bg: "ink" },
  { fromMs: W.s19, bg: "red", section: true }, { fromMs: W.s20, bg: "ink" }, { fromMs: W.s21, bg: "paper" }, { fromMs: W.s22, bg: "ink" },
  { fromMs: W.s23, bg: "red", section: true }, { fromMs: W.s24, bg: "ink" }, { fromMs: W.s25, bg: "red" }, { fromMs: W.cta, bg: "paper", section: true },
];
/** a camera key */
const K = (at: number, dur: number, p: { x?: number; y?: number; z?: number; rx?: number }) => ({ at, dur, ...p });

export const LundbeckBex: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      {/* ── §1 No shared medicine ── */}
      <World fromMs={0} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(0, 0, { z: -40 }), K(c("one") - 200, 900, { z: 50, y: 30 })]}><OneDiagnosis from={0} to={W.s2} /></Camera>
      </World>
      <World fromMs={W.s2} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s2, 0, { y: 90, z: -30 }), K(c("known", W.s2), 1800, { y: 0, z: 0 })]}><EightyGenes from={W.s2} to={W.s3} /></Camera>
      </World>
      <World fromMs={W.s3} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s3, 0, { z: 60 }), K(c("group", W.s3) - 300, 1000, { z: -40, y: -20 })]}><BandCinch from={W.s3} to={W.s4} /></Camera>
      </World>
      <World fromMs={W.s4} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s4, 0, { x: 80, z: -20 }), K(c("across", W.s4) - 200, 800, { x: -40, z: 0 })]}><BottleTips from={W.s4} to={W.s5} /></Camera>
      </World>
      <LiquidWipe at={W.s5} color={COLORS.accent} />
      <World fromMs={W.s5} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s5, 0, { z: -60 }), K(c("passed", W.s5), 500, { z: 40, y: -20 })]}><BurstsThrough from={W.s5} to={W.s6} /></Camera>
      </World>
      {/* ── §2 The result ── */}
      <World fromMs={W.s6} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s6, 0, { y: 80, z: -30 }), K(c("enrolled", W.s6) - 300, 1400, { y: 0, z: 30 })]}><DeepOcean from={W.s6} to={W.s7} /></Camera>
      </World>
      <World fromMs={W.s7} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s7, 0, { x: -50, z: -20 }), K(c("neither", W.s7), 900, { x: 50, z: 0 })]}><CupsShuffle from={W.s7} to={W.s8} /></Camera>
      </World>
      <World fromMs={W.s8} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s8, 0, { x: 120, z: -30 }), K(c("left", W.s8) - 100, 750, { x: -120, z: -10 })]}><DravetHops from={W.s8} to={W.s9} /></Camera>
      </World>
      <LiquidWipe at={W.s9} color={COLORS.accent} />
      <World fromMs={W.s9} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s9, 0, { z: -40 }), K(c("fell", W.s9), 1000, { x: 140, y: 40, z: 70 })]}><SliceColumns from={W.s9} to={W.s10} /></Camera>
      </World>
      <World fromMs={W.s10} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s10, 0, { x: 140, z: -20 }), K(c("goal,", W.s10) - 700, 760, { x: -60, z: 0 })]}><PuckGoal from={W.s10} to={W.s11} /></Camera>
      </World>
      <World fromMs={W.s11} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s11, 0, { z: 70 }), K(c("effect", W.s11), 1300, { z: -30, y: -10 })]}><BeamHeld from={W.s11} to={W.s12} /></Camera>
      </World>
      <LiquidWipe at={W.s12} color={COLORS.accent} />
      <World fromMs={W.s12} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s12, 0, { y: 70, z: -20 }), K(c("effects", W.s12), 900, { y: -10, z: 0 })]}><LeafletUnfolds from={W.s12} to={W.s13} /></Camera>
      </World>
      <World fromMs={W.s13} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s13, 0, { z: -40 }), K(c("single", W.s13) - 200, 900, { z: 70 })]}><SeatsInSocket from={W.s13} to={W.s14} /></Camera>
      </World>
      <World fromMs={W.s14} bg="ink" lineArt={false}>
        <FootageScrim from={W.s14} to={W.s15} src="broll/s14_neurons.mp4" />
        <Camera on={CAMERA_3D} keys={[K(W.s14, 0, { x: -110, z: -20 }), K(c("from", W.s14), 800, { x: 0, z: 0 })]}><LinkedFaders from={W.s14} to={W.s15} /></Camera>
      </World>
      {/* ── §3 The deal ── */}
      <LiquidWipe at={W.s15} color={COLORS.accent} />
      <World fromMs={W.s15} bg="red" section durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s15, 0, { y: 80, z: -20 }), K(c("not", W.s15), 900, { y: 0, z: 0 })]}><ReceiptPrints from={W.s15} to={W.s16} /></Camera>
      </World>
      <World fromMs={W.s16} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s16, 0, { x: -120, z: -20 }), K(c("Longboard", W.s16) - 800, 900, { x: 0, z: 10 })]}><LongboardDeal from={W.s16} to={W.s17} /></Camera>
      </World>
      <World fromMs={W.s17} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s17, 0, { y: -80, z: -10 }), K(c("peak", W.s17), 900, { y: 0, z: 20 })]}><BagOnScale from={W.s17} to={W.s18} /></Camera>
      </World>
      <World fromMs={W.s18} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s18, 0, { z: 80 }), K(c("220,000", W.s18), 1200, { z: 0 })]}><PeopleTiles from={W.s18} to={W.s19} /></Camera>
      </World>
      {/* ── §4 Our view ── */}
      <LiquidWipe at={W.s19} color={COLORS.accent} />
      <World fromMs={W.s19} bg="red" section durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s19, 0, { z: -40 }), K(c("The", c("part.", W.s19)) - 150, 900, { z: 50 })]}><WidthSlab from={W.s19} to={W.s20} /></Camera>
      </World>
      <World fromMs={W.s20} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s20, 0, { y: -70, z: -60 }), K(c("test", W.s20), 1000, { y: 70, z: -20 })]}><TabletHovers from={W.s20} to={W.s21} /></Camera>
      </World>
      <World fromMs={W.s21} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s21, 0, { x: 110, z: -10 }), K(c("be", c("label", W.s21)) - 200, 800, { x: 0, z: 0 })]}><LabelHitsGate from={W.s21} to={W.s22} /></Camera>
      </World>
      <World fromMs={W.s22} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s22, 0, { z: -30 }), K(c("2027,", W.s22) - 300, 900, { z: 50 })]}><EnvelopeLectern from={W.s22} to={W.s23} /></Camera>
      </World>
      {/* ── §5 The next date ── */}
      <LiquidWipe at={W.s23} color={COLORS.accent} />
      <World fromMs={W.s23} bg="red" section durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s23, 0, { y: 80, z: -20 }), K(c("single", W.s23), 900, { y: 0, z: 0 })]}><FoundationRises from={W.s23} to={W.s24} /></Camera>
      </World>
      <World fromMs={W.s24} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s24, 0, { x: 100, z: -20 }), K(c("recruiting", W.s24) - 200, 900, { x: 0, z: 0 }), K(c("expected", W.s24) + 200, 900, { x: -200, z: 10 })]}><DravetGauge from={W.s24} to={W.s25} /></Camera>
      </World>
      <LiquidWipe at={W.s25} color={COLORS.accent} />
      <World fromMs={W.s25} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s25, 0, { z: -30 }), K(c("number", W.s25) - 200, 900, { z: 60 })]}><BlankReadout from={W.s25} to={W.cta} /></Camera>
      </World>
      <World fromMs={W.cta} bg="paper" section>
        <CTACard from={W.cta} to={END} bg="paper"
          headline="Free, once a week" emphasize="once a week" sub="The Catalyst Brief, in your inbox."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          ms={{ logo: c("The Catalyst", W.cta), headline: c("free,", W.cta), sub: c("once", W.cta), button: c("week.", W.cta), link: c("week.", W.cta) + 300, tail: c("Signal", W.cta) }} />
      </World>

      <BroadcastFrame brand={BRAND} kicker="Trial" date="Dec 2026" sections={SECTIONS} worlds={WORLDS}
        tally={{ steps: [{ label: "Our view", fromMs: W.s19 }], fromMs: W.s19, untilMs: W.s22 }} />
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed outAtMs={timeline.durationMs + 1000} volume={MUSIC.volume * BED_GAIN} />
    </AbsoluteFill>
  </V2.Provider>
);
