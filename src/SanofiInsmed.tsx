// Sanofi × Insmed · the post-Dupixent bet — 16:9 long-form (The Catalyst Brief, 2026-12-04). V2 house style, 3D camera on.
// Cues are spoken words resolved by `c()` (exact match, throws when missing). Plan: PLAN.md.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import timeline from "./timeline.json";
import { BRAND, COLORS, MUSIC } from "./style";
import { MusicBed } from "./kit/core";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { Camera } from "./kit/camera";
import { LiquidWipe, V2 } from "./kit/v2style";
import { c } from "./kit/si";
import { DecadeTrack, FourOfTen, PenCoin, TagSwings } from "./kit/si1";
import { ApprovalCounter, BandMarker, FifthFewer, SalesTower, SwitchBlocked } from "./kit/si3";
import { CardFlips, LungsPinsInk, LungsPinsRed, SecondLeg } from "./kit/si5";
import { CapsuleGates, CupFills, CupPuffs, GhostPath } from "./kit/si4";
import { CTACard, FootageScrim } from "./kit/blocks";
import { SignOffs, SlabOnTower } from "./kit/si6";
import { AirwayGrows, CycleRuns, HalfLifts, RiserTelescopes, ShareForCash, TabletLands } from "./kit/si2";

const BED_GAIN = 1.66; // set by mix-to-target -12 at step 7 (2026-12-04): stitch sim -12.0 LUFS / -3.3 dBTP
export const CAMERA_3D = true;
const SECTIONS: SectionDef[] = timeline.sections.map((s, i) => ({ index: i, title: s.title, startMs: s.startMs }));
export const W = {
  s2: c("So why"), s3: c("Because"), s4: c("Last quarter,"), s5: c("Sanofi will"), s6: c("That adds"), s7: c("The deal is"),
  s8: c("At the centre"), s9: c("It treats"), s10: c("The airways"), s11: c("Until"), s12: c("and the first"), s13: c("In the main"),
  s14: c("Since its"), s15: c("Insmed now"), s16: c("Insmed also"), s17: c("It made"), s18: c("Then there"), s19: c("It is not approved"),
  s20: c("We think"), s21: c("Dupixent already"), s22: c("Insmed adds"), s23: c("So this is not"), s24: c("First, Insmed's"), s25: c("After that,"),
  cta: c("This week's"),
};
export const END = timeline.durationMs + 1200;
const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "ink" }, { fromMs: W.s2, bg: "red" }, { fromMs: W.s3, bg: "paper" }, { fromMs: W.s4, bg: "ink" },
  { fromMs: W.s5, bg: "paper", section: true }, { fromMs: W.s6, bg: "ink" }, { fromMs: W.s7, bg: "red" },
  { fromMs: W.s8, bg: "ink", section: true }, { fromMs: W.s9, bg: "paper" }, { fromMs: W.s10, bg: "ink" }, { fromMs: W.s11, bg: "paper" },
  { fromMs: W.s12, bg: "red" }, { fromMs: W.s13, bg: "paper" }, { fromMs: W.s14, bg: "ink" }, { fromMs: W.s15, bg: "red" },
  { fromMs: W.s16, bg: "ink", section: true }, { fromMs: W.s17, bg: "paper" }, { fromMs: W.s18, bg: "ink" }, { fromMs: W.s19, bg: "red" },
  { fromMs: W.s20, bg: "ink", section: true }, { fromMs: W.s21, bg: "paper" }, { fromMs: W.s22, bg: "ink" }, { fromMs: W.s23, bg: "red" },
  { fromMs: W.s24, bg: "ink", section: true }, { fromMs: W.s25, bg: "red" }, { fromMs: W.cta, bg: "paper", section: true },
];
/** a camera key */
const K = (at: number, dur: number, p: { x?: number; y?: number; z?: number; rx?: number }) => ({ at, dur, ...p });

export const SanofiInsmed: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      {/* ── §1 Still growing ── */}
      <World fromMs={0} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(0, 0, { x: -40, z: -50 }), K(c("up") - 200, 900, { x: 40, z: 40 })]}><PenCoin from={0} to={W.s2} /></Camera>
      </World>
      <LiquidWipe at={W.s2} color={COLORS.accent} />
      <World fromMs={W.s2} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s2, 0, { y: -40, z: -30 }), K(c("$41", W.s2) - 400, 900, { y: 0, z: 40 })]}><TagSwings from={W.s2} to={W.s3} /></Camera>
      </World>
      <World fromMs={W.s3} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s3, 0, { x: 0, z: -20 }), K(c("heads", W.s3), 800, { x: -50, z: 0 })]}><DecadeTrack from={W.s3} to={W.s4} /></Camera>
      </World>
      <World fromMs={W.s4} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s4, 0, { z: -40 }), K(c("one drug.", W.s4) - 300, 800, { x: 60, z: 20 })]}><FourOfTen from={W.s4} to={W.s5} /></Camera>
      </World>
      {/* ── §2 The price ── */}
      <World fromMs={W.s5} bg="paper" section>
        <Camera on={CAMERA_3D} keys={[K(W.s5, 0, { z: 40 }), K(c("for Insmed,", W.s5) - 300, 900, { y: 30, z: -10 })]}><ShareForCash from={W.s5} to={W.s6} /></Camera>
      </World>
      <World fromMs={W.s6} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s6, 0, { y: 60, z: -30 }), K(c("premium", W.s6), 800, { x: -60, y: -30, z: 10 })]}><RiserTelescopes from={W.s6} to={W.s7} /></Camera>
      </World>
      <LiquidWipe at={W.s7} color={COLORS.accent} />
      <World fromMs={W.s7} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s7, 0, { x: -60, z: -20 }), K(c("first half", W.s7), 800, { x: 0, z: 10 })]}><HalfLifts from={W.s7} to={W.s8} /></Camera>
      </World>
      {/* ── §3 One pill ── */}
      <World fromMs={W.s8} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s8, 0, { z: -30 }), K(c("pill.", W.s8) - 200, 900, { z: 60 })]}><TabletLands from={W.s8} to={W.s9} /></Camera>
      </World>
      <World fromMs={W.s9} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s9, 0, { y: 40, z: -20 }), K(c("bronchiectasis", W.s9), 900, { y: 0, x: -40, z: 10 })]}><AirwayGrows from={W.s9} to={W.s10} /></Camera>
      </World>
      <World fromMs={W.s10} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s10, 0, { z: -20 }), K(c("cycle", W.s10), 800, { y: -40, z: 30 })]}><CycleRuns from={W.s10} to={W.s11} /></Camera>
      </World>
      <World fromMs={W.s11} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s11, 0, { y: 40, z: -30 }), K(c("Brinsupri", W.s11) + 300, 900, { y: 0, z: 20 })]}><ApprovalCounter from={W.s11} to={W.s12} /></Camera>
      </World>
      <LiquidWipe at={W.s12} color={COLORS.accent} />
      <World fromMs={W.s12} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s12, 0, { x: 40, z: -20 }), K(c("inflammation", W.s12), 900, { x: 20, z: 60 })]}><SwitchBlocked from={W.s12} to={W.s13} /></Camera>
      </World>
      <World fromMs={W.s13} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s13, 0, { z: 40 }), K(c("fifth", W.s13) - 200, 900, { z: -30 })]}><FifthFewer from={W.s13} to={W.s14} /></Camera>
      </World>
      <World fromMs={W.s14} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s14, 0, { y: -60, z: -40 }), K(c("$1.09", W.s14), 1000, { y: 0, z: 0 }), K(c("$400.1", W.s14) - 200, 800, { y: 60, z: 70 })]}><SalesTower from={W.s14} to={W.s15} /></Camera>
      </World>
      <LiquidWipe at={W.s15} color={COLORS.accent} />
      <World fromMs={W.s15} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s15, 0, { z: -30 }), K(c("$1.4", W.s15), 900, { x: -120, y: 60, z: 70 })]}><BandMarker from={W.s15} to={W.s16} /></Camera>
      </World>
      {/* ── §4 Two more ── */}
      <World fromMs={W.s16} bg="ink" section lineArt={false}>
        {/* reframed: scale 1.3 crops the source film marker off the top; shifted so the film seam sits behind the cup, not the type */}
        <AbsoluteFill style={{ transform: "translateX(-230px) scale(1.3)" }}><FootageScrim from={W.s16} to={W.s17} src="broll/s16_xray.mp4" /></AbsoluteFill>
        <Camera on={CAMERA_3D} keys={[K(W.s16, 0, { z: -30 }), K(c("inhaled", W.s16), 1200, { z: 40 })]}><CupPuffs from={W.s16} to={W.s17} /></Camera>
      </World>
      <World fromMs={W.s17} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s17, 0, { y: 60, z: -20 }), K(c("$433.8", W.s17), 1400, { y: -40, z: 20 })]}><CupFills from={W.s17} to={W.s18} /></Camera>
      </World>
      <World fromMs={W.s18} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s18, 0, { z: -20 }), K(c("inhaled drug", W.s18), c("trials", W.s18) - c("inhaled drug", W.s18), { z: 110 })]}><CapsuleGates from={W.s18} to={W.s19} /></Camera>
      </World>
      <LiquidWipe at={W.s19} color={COLORS.accent} />
      <World fromMs={W.s19} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s19, 0, { x: 40, z: -30 }), K(c("growth", W.s19), 900, { x: -60, y: 40, z: 40 })]}><GhostPath from={W.s19} to={W.s20} /></Camera>
      </World>
      {/* ── §5 Our reading ── */}
      <World fromMs={W.s20} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s20, 0, { z: -40 }), K(c("Sanofi", W.s20), 900, { z: 60 })]}><CardFlips from={W.s20} to={W.s21} /></Camera>
      </World>
      <World fromMs={W.s21} bg="paper">
        <Camera on={CAMERA_3D} keys={[K(W.s21, 0, { z: 40 }), K(c("first biologic", W.s21) - 300, 1000, { z: -20 })]}><LungsPinsInk from={W.s21} to={W.s22} /></Camera>
      </World>
      <World fromMs={W.s22} bg="ink" lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s22, 0, { z: 20 }), K(c("respiratory", W.s22) - 450, 900, { z: -40 })]}><LungsPinsRed from={W.s22} to={W.s23} /></Camera>
      </World>
      <LiquidWipe at={W.s23} color={COLORS.accent} />
      <World fromMs={W.s23} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s23, 0, { x: -110, z: -30 }), K(c("second leg", W.s23), 700, { x: -40, z: 0 })]}><SecondLeg from={W.s23} to={W.s24} /></Camera>
      </World>
      {/* ── §6 The checkpoint ── */}
      <World fromMs={W.s24} bg="ink" section lineArt={false}>
        <Camera on={CAMERA_3D} keys={[K(W.s24, 0, { x: 40, z: -30 }), K(c("regulators", W.s24), 1400, { x: -40, z: 20 })]}><SignOffs from={W.s24} to={W.s25} /></Camera>
      </World>
      <LiquidWipe at={W.s25} color={COLORS.accent} />
      <World fromMs={W.s25} bg="red" durationMs={1}>
        <Camera on={CAMERA_3D} keys={[K(W.s25, 0, { y: 60, z: -20 }), K(c("keep climbing", W.s25) - 400, 1400, { y: -30, z: 40 })]}><SlabOnTower from={W.s25} to={W.cta} /></Camera>
      </World>
      <World fromMs={W.cta} bg="paper" section>
        <CTACard from={W.cta} to={timeline.durationMs + 1200} bg="paper"
          headline="This week's signal" emphasize="signal" sub="In The Catalyst Brief."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          cues={{ logo: "This week's", headline: "This week's", sub: "Catalyst Brief", button: "Subscribe free", tail: "Signal over" }} ms={{ link: 184900 }} />
      </World>

      <BroadcastFrame brand={BRAND} kicker="Deal" date="Dec 2026" sections={SECTIONS} worlds={WORLDS}
        tally={{ steps: [{ label: "Opinion", fromMs: W.s20 }], fromMs: W.s20, untilMs: W.s24 }} />
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed outAtMs={timeline.durationMs + 1000} volume={MUSIC.volume * BED_GAIN} />
    </AbsoluteFill>
  </V2.Provider>
);
