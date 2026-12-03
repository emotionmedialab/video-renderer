// argenx empasiprubart · EMPASSION in MMN — 16:9 long-form (The Catalyst Brief, 2026-12-04). V2 house style, 3D camera on.
// Cues are spoken words resolved by `c()` (exact match, throws when missing). Plan: PLAN.md.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import timeline from "./timeline.json";
import { BRAND, COLORS, MUSIC } from "./style";
import { MusicBed } from "./kit/core";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { Camera } from "./kit/camera";
import { LiquidWipe, V2 } from "./kit/v2style";
import { c } from "./kit/ax";
import { Better, Question } from "./kit/ax1";
import { Attack, GripGauge, Hundred, NerveGrows } from "./kit/ax2";
import { FootageScrim } from "./kit/blocks";
import { Decades, Dips, OnePole } from "./kit/ax3";
import { Enrolled, Masked, SetBar, TwoInThree } from "./kit/ax4";
import { BarsPast, Cleared, Clipboard, Holds, Leavers } from "./kit/ax5";
import { CapsC2, DoorOpens, FourWeeks, OneMedicine } from "./kit/ax6";
import { Lanes, Lens, NotYet, Sealed } from "./kit/ax7";
import { CTACard } from "./kit/blocks";

export const CAMERA_3D = true;
const SECTIONS: SectionDef[] = timeline.sections.map((s, i) => ({ index: i, title: s.title, startMs: s.startMs }));
export const W = {
  s2: c("The answer"), s3: c("The disease"), s4: c("The immune"), s5: c("That is why"), s6: c("It is rare."),
  s7: c("Worldwide,"), s8: c("It helps"), s9: c("One of the trial's"),
  s10: c("The trial is called"), s11: c("Two in three"), s12: c("Every patient"), s13: c("The main goal"),
  s14: c("It cleared"), s15: c("Then came"), s16: c("It was better by"), s17: c("Argenx says the gains"), s18: c("Only three"),
  s19: c("Empasiprubart blocks"), s20: c("After the first"), s21: c("For argenx,"), s22: c("Argenx says this"),
  s23: c("And the same"), s24: c("A drug that"), s25: c("Two things"), s26: c("When that date"), cta: c("We write"),
};
export const END = timeline.durationMs + 1200;
const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "ink" }, { fromMs: W.s2, bg: "red" }, { fromMs: W.s3, bg: "ink", section: true }, { fromMs: W.s4, bg: "paper" }, { fromMs: W.s5, bg: "ink" },
  { fromMs: W.s6, bg: "paper" }, { fromMs: W.s7, bg: "ink", section: true }, { fromMs: W.s8, bg: "paper" }, { fromMs: W.s9, bg: "red" },
  { fromMs: W.s10, bg: "ink", section: true }, { fromMs: W.s11, bg: "paper" }, { fromMs: W.s12, bg: "ink" }, { fromMs: W.s13, bg: "red" },
  { fromMs: W.s14, bg: "ink", section: true }, { fromMs: W.s15, bg: "paper" }, { fromMs: W.s16, bg: "ink" }, { fromMs: W.s17, bg: "red" }, { fromMs: W.s18, bg: "paper" },
  { fromMs: W.s19, bg: "ink", section: true }, { fromMs: W.s20, bg: "paper" }, { fromMs: W.s21, bg: "red", section: true }, { fromMs: W.s22, bg: "ink" },
  { fromMs: W.s23, bg: "paper" }, { fromMs: W.s24, bg: "red" }, { fromMs: W.s25, bg: "ink", section: true }, { fromMs: W.s26, bg: "red" }, { fromMs: W.cta, bg: "paper", section: true },
];
/** a camera key */
const K = (at: number, dur: number, p: { x?: number; y?: number; z?: number; rx?: number }) => ({ at, dur, ...p });

export const ArgenxMMN: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      {/* ── §1 Only had to tie ── */}
      <World fromMs={0} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(0, 0, { z: -60 }), K(c("as good"), 900, { z: 40 })]}><Question from={0} to={W.s2} /></Camera>
      </World>
      <LiquidWipe at={W.s2} color={COLORS.accent} />
      <World fromMs={W.s2} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s2, 0, { y: -30, z: -30 }), K(c("better.") - 560, 800, { y: 0, z: 80 })]}><Better from={W.s2} to={W.s3} /></Camera>
      </World>
      {/* ── §2 The disease ── */}
      <World fromMs={W.s3} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s3, 0, { x: -200, z: -40 }), K(c("neuropathy,"), 900, { x: 0, z: 20 })]}><NerveGrows from={W.s3} to={W.s4} /></Camera>
      </World>
      <World fromMs={W.s4} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s4, 0, { z: -20 }), K(c("strength"), 1200, { x: -90, z: 40 })]}><Attack from={W.s4} to={W.s5} /></Camera>
      </World>
      <World fromMs={W.s5} bg="ink" lineArt={false}>
        <FootageScrim from={W.s5} to={W.s6} src="broll/s5_grip.mp4" max={0.55} scrim={[0.2, 0.45]} />
        <Camera on={CAMERA_3D} keys={[K(W.s5, 0, { y: -40, z: -40 }), K(c("measured", W.s5), 700, { y: 0, z: 30 })]}><GripGauge from={W.s5} to={W.s6} /></Camera>
      </World>
      <World fromMs={W.s6} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s6, 0, { z: -20 }), K(c("diagnosed"), 800, { z: -10 })]}><Hundred from={W.s6} to={W.s7} /></Camera>
      </World>
      {/* ── §3 One option ── */}
      <World fromMs={W.s7} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s7, 0, { y: 60, z: -40 }), K(c("IVIg,"), 800, { y: 0, z: 30 })]}><OnePole from={W.s7} to={W.s8} /></Camera>
      </World>
      <World fromMs={W.s8} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s8, 0, { z: -30 }), K(c("dips"), 700, { z: 60 })]}><Dips from={W.s8} to={W.s9} /></Camera>
      </World>
      <LiquidWipe at={W.s9} color={COLORS.accent} />
      <World fromMs={W.s9} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s9, 0, { z: -30 }), K(c("more than"), 900, { y: -40, z: 60 })]}><Decades from={W.s9} to={W.s10} /></Camera>
      </World>
      {/* ── §4 The trial ── */}
      <World fromMs={W.s10} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s10, 0, { y: -60, z: -60 }), K(c("enrolled"), 1300, { y: 0, z: 20 })]}><Enrolled from={W.s10} to={W.s11} /></Camera>
      </World>
      <World fromMs={W.s11} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s11, 0, { z: -30 }), K(c("empasiprubart,", W.s11), 900, { x: -40, z: 30 }), K(c("the rest"), 700, { x: 0, z: 30 })]}><TwoInThree from={W.s11} to={W.s12} /></Camera>
      </World>
      <World fromMs={W.s12} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s12, 0, { z: -40 }), K(c("tell"), 800, { z: 40 })]}><Masked from={W.s12} to={W.s13} /></Camera>
      </World>
      <LiquidWipe at={W.s13} color={COLORS.accent} />
      <World fromMs={W.s13} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s13, 0, { x: 60, z: -30 }), K(c("no worse"), 900, { x: 0, z: 30 })]}><SetBar from={W.s13} to={W.s14} /></Camera>
      </World>
      {/* ── §5 The result ── */}
      <World fromMs={W.s14} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s14, 0, { x: 120, z: -30 }), K(c("cleared"), 1100, { x: 0, z: 30 })]}><Cleared from={W.s14} to={W.s15} /></Camera>
      </World>
      <World fromMs={W.s15} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s15, 0, { y: 40, z: -30 }), K(c("better.", W.s15), 700, { y: 0, z: 30 })]}><BarsPast from={W.s15} to={W.s16} /></Camera>
      </World>
      <World fromMs={W.s16} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s16, 0, { z: -40 }), K(c("10.56"), 900, { z: 30 })]}><Clipboard from={W.s16} to={W.s17} /></Camera>
      </World>
      <LiquidWipe at={W.s17} color={COLORS.accent} />
      <World fromMs={W.s17} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s17, 0, { x: -80, z: -30 }), K(c("held"), 900, { x: 0, z: 30 })]}><Holds from={W.s17} to={W.s18} /></Camera>
      </World>
      <World fromMs={W.s18} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s18, 0, { z: -30 }), K(c("stopped"), 800, { x: 60, z: 20 })]}><Leavers from={W.s18} to={W.s19} /></Camera>
      </World>
      {/* ── §6 How it works ── */}
      <World fromMs={W.s19} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s19, 0, { y: -40, z: -40 }), K(c("blocks"), 800, { y: 0, z: 30 })]}><CapsC2 from={W.s19} to={W.s20} /></Camera>
      </World>
      <World fromMs={W.s20} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s20, 0, { x: 60, z: -30 }), K(c("given"), 1200, { x: 0, z: 20 })]}><FourWeeks from={W.s20} to={W.s21} /></Camera>
      </World>
      {/* ── §7 Our view ── */}
      <LiquidWipe at={W.s21} color={COLORS.accent} />
      <World fromMs={W.s21} bg="red" section durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s21, 0, { y: 60, z: -40 }), K(c("medicine,"), 900, { y: 0, z: 20 })]}><OneMedicine from={W.s21} to={W.s22} /></Camera>
      </World>
      <World fromMs={W.s22} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s22, 0, { z: 20 }), K(c("opens"), 800, { x: -60, z: 50 }), K(c("door"), 900, { x: 0, z: 30 })]}><DoorOpens from={W.s22} to={W.s23} /></Camera>
      </World>
      <World fromMs={W.s23} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s23, 0, { x: -80, z: -30 }), K(c("CIDP"), 1600, { x: 40, z: 10 }), K(c("alongside", W.s23), 900, { x: 0, z: 20 })]}><Lanes from={W.s23} to={W.s24} /></Camera>
      </World>
      <LiquidWipe at={W.s24} color={COLORS.accent} />
      <World fromMs={W.s24} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s24, 0, { z: -30 }), K(c("closer look"), 1000, { x: 40, z: 30 })]}><Lens from={W.s24} to={W.s25} /></Camera>
      </World>
      {/* ── §8 Still missing ── */}
      <World fromMs={W.s25} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s25, 0, { y: -40, z: -40 }), K(c("filing"), 1200, { y: 0, z: 20 })]}><Sealed from={W.s25} to={W.s26} /></Camera>
      </World>
      <LiquidWipe at={W.s26} color={COLORS.accent} />
      <World fromMs={W.s26} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s26, 0, { x: 80, z: 30 }), K(c("stops"), 900, { x: 0, z: 0 })]}><NotYet from={W.s26} to={W.cta} /></Camera>
      </World>
      <World fromMs={W.cta} bg="paper" section>
        <CTACard from={W.cta} to={END} bg="paper"
          headline="One story like this, every Sunday" emphasize="every Sunday" sub="Free, in your inbox."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          ms={{ logo: c("We write", W.cta), headline: c("one story", W.cta), sub: c("free,", W.cta), button: c("free,", W.cta) + 300, link: c("at thecatalystbrief.com.", W.cta), tail: c("Signal over", W.cta) }} />
      </World>

      <BroadcastFrame brand={BRAND} kicker="Trial" date="Dec 2026" sections={SECTIONS} worlds={WORLDS}
        tally={{ steps: [{ label: "Our view", fromMs: W.s21 }], fromMs: W.s21, untilMs: W.s25 }} />
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed outAtMs={timeline.durationMs + 1000} volume={MUSIC.volume * 3.98} /> {/* BED_GAIN 3.98 from mix-to-target -12 (VO -25.3 -> -13.3) */}
    </AbsoluteFill>
  </V2.Provider>
);
