// Volrustomig — LONG 16:9 (2026-12-26). VO-conducted; cues: kit/vrcues.ts. Lineup + limits: PLAN.md · FACTS.md.
// Kit: kit/vr0.tsx (cast), vr1–vr6 (one module per chunk); im0/cap0/fd0/gz0/lo0 helpers from earlier builds.
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { COLORS, MUSIC } from "./style";
import { MusicBed } from "./kit/core";
import { World, BroadcastFrame, type WorldDef } from "./kit/world";
import { Camera, type CamKey } from "./kit/camera";
import { V2 } from "./kit/v2style";
import timeline from "./timeline.json";
import { AT, CUES, t } from "./kit/vrcues";
import { LensOnFootnote, S1_CAM, StandsOnSmallPrint, S2_CAM, TheVial, S3_CAM, SlideInTheRoom, S4_CAM, FloorsGoDark, S5_CAM, TwoBrakesOneTool, S6_CAM } from "./kit/vr1";
import { OnTheShelf, S7_CAM, DoseGoesUp, S8_CAM, TheHope, S9_CAM, FloorsLightUp, S10_CAM, Committee, S11_CAM, TwoBars, S12_CAM } from "./kit/vr2";
import { NoRival, S13_CAM, TwoRooms, S14_CAM, SealedCheck, S15_CAM, LastFloors, S16_CAM } from "./kit/vr3";
import { BackTo2022, S17_CAM, NineAndTen, S18_CAM, TwentyChairs, S19_CAM, HalfTheDose, S20_CAM } from "./kit/vr4";
import { TwoTapes, S21_CAM, FoldedMap, S22_CAM, ShelfDrops, S23_CAM, PlinthEmpties, S24_CAM, BlankStub, S25_CAM, NoOddsOnIt, S26_CAM } from "./kit/vr5";
import { SameTwoTargets, S27_CAM, JawSwaps, S28_CAM, SameSmallPrint, S29_CAM, BileDuct, S30_CAM, NoDate, S31_CAM } from "./kit/vr6";
import { CTACard } from "./kit/blocks";

export const CAMERA_3D = true;
/** from scripts/mix-to-target.mjs */
export const BED_GAIN = 1.74;
const HOME = { x: 0, y: 0, z: 0 };
const c = CUES;
const start = (at: number, pose: { x: number; y: number; z: number } = HOME): CamKey => ({ at, dur: 0, ...pose });

type S = { at: number; foot?: boolean; bg: WorldDef["bg"]; section?: boolean; C: React.FC<any>; keys: () => CamKey[] };
// every wipe sits in the measured pause before its scene's first line; each camera move follows the scene's mover or pushes in on its claim
const SCENES: S[] = [
  { at: AT.s1, bg: "ink", C: LensOnFootnote, keys: () => [start(0, S1_CAM.num), { at: t(c.s1.small) - 900, dur: 1100, ...S1_CAM.foot }] },
  { at: AT.s2, bg: "red", C: StandsOnSmallPrint, keys: () => [start(AT.s2), { at: t(c.s2.phrase) - 200, dur: 800, ...S2_CAM.near }] },
  { at: AT.s3, bg: "ink", C: TheVial, keys: () => [start(AT.s3, S3_CAM.near), { at: t(c.s3.vol) - 200, dur: 700, ...S3_CAM.in }] },
  { at: AT.s4, bg: "paper", C: SlideInTheRoom, keys: () => [start(AT.s4), { at: t(c.s4.still) - 500, dur: 1100, ...S4_CAM.in }] },
  { at: AT.s5, bg: "ink", C: FloorsGoDark, keys: () => [start(AT.s5), { at: t(c.s5.closed) - 700, dur: 800, ...S5_CAM.home }] },
  { at: AT.s6, bg: "paper", section: true, C: TwoBrakesOneTool, keys: () => [start(AT.s6), { at: t(c.s6.pd1) - 900, dur: 800, ...S6_CAM.near }, { at: t(c.s6.brakes) - 500, dur: 900, ...S6_CAM.home }] },
  { at: AT.s7, bg: "red", C: OnTheShelf, keys: () => [start(AT.s7, S7_CAM.near), { at: t(c.s7.drugs) - 700, dur: 700, ...S7_CAM.home }] },
  { at: AT.s8, bg: "paper", C: DoseGoesUp, keys: () => [start(AT.s8, S8_CAM.home), { at: t(c.s8.hard) - 300, dur: 800, ...S8_CAM.in }] },
  { at: AT.s9, bg: "ink", C: TheHope, keys: () => [start(AT.s9, S9_CAM.near), { at: t(c.s9.side) - 760, dur: 800, ...S9_CAM.home }] },
  { at: AT.s10, bg: "paper", C: FloorsLightUp, keys: () => [start(AT.s10, S10_CAM.home), { at: t(c.s10.lung) - 300, dur: 800, ...S10_CAM.lung }] },
  { at: AT.s11, bg: "ink", C: Committee, keys: () => [start(AT.s11, S11_CAM.home), { at: t(c.s11.lacked) - 60, dur: 900, ...S11_CAM.in }] },
  { at: AT.s12, bg: "red", C: TwoBars, keys: () => [start(AT.s12, S12_CAM.vial), { at: t(c.s12.unl) - 900, dur: 900, ...S12_CAM.home }] },
  { at: AT.s13, bg: "paper", C: NoRival, keys: () => [start(AT.s13, S13_CAM.in), { at: t(c.s13.no) - 900, dur: 800, ...S13_CAM.home }] },
  { at: AT.s14, bg: "red", C: TwoRooms, keys: () => [start(AT.s14, S14_CAM.left), { at: t(c.s14.obs) - 960, dur: 560, ...S14_CAM.home }] },
  { at: AT.s15, bg: "ink", C: SealedCheck, keys: () => [start(AT.s15, S15_CAM.home), { at: t(c.s15.hasnt) - 500, dur: 900, ...S15_CAM.env }] },
  { at: AT.s16, bg: "paper", C: LastFloors, keys: () => [start(AT.s16, S16_CAM.low), { at: t(c.s16.meso) + 260, dur: 800, ...S16_CAM.home }] },
  { at: AT.s17, bg: "ink", section: true, C: BackTo2022, keys: () => [start(AT.s17, S17_CAM.home), { at: t(c.s17.small) - 500, dur: 5000, ...S17_CAM.in }] },
  { at: AT.s18, bg: "paper", C: NineAndTen, keys: () => [start(AT.s18, S18_CAM.left), { at: t(c.s18.three) - 1400, dur: 800, ...S18_CAM.home }] },
  { at: AT.s19, bg: "red", C: TwentyChairs, keys: () => [start(AT.s19, S19_CAM.home), { at: t(c.s19.n20) - 100, dur: 1400, ...S19_CAM.in }] },
  { at: AT.s20, bg: "ink", C: HalfTheDose, keys: () => [start(AT.s20, S20_CAM.vial), { at: t(c.s20.n895) - 1500, dur: 900, ...S20_CAM.home }] },
  { at: AT.s21, bg: "paper", section: true, C: TwoTapes, keys: () => [start(AT.s21, S21_CAM.home), { at: t(c.s21.never) - 200, dur: 800, ...S21_CAM.over }] },
  { at: AT.s22, bg: "ink", C: FoldedMap, keys: () => [start(AT.s22, S22_CAM.top), { at: t(c.s22.leaves) - 420, dur: 900, ...S22_CAM.home }] },
  { at: AT.s23, bg: "paper", C: ShelfDrops, keys: () => [start(AT.s23, S23_CAM.top), { at: t(c.s23.cut) - 420, dur: 620, ...S23_CAM.home }] },
  { at: AT.s24, bg: "ink", C: PlinthEmpties, keys: () => [start(AT.s24, S24_CAM.home), { at: t(c.s24.three) + 160, dur: 960, ...S24_CAM.in }] },
  { at: AT.s25, bg: "red", C: BlankStub, keys: () => [start(AT.s25, S25_CAM.home), { at: t(c.s25.odds) - 60, dur: 700, ...S25_CAM.stub }] },
  { at: AT.s26, bg: "paper", C: NoOddsOnIt, keys: () => [start(AT.s26, S26_CAM.home), { at: t(c.s26.slide) + 0, dur: 600, ...S26_CAM.in }] },
  { at: AT.s27, bg: "ink", C: SameTwoTargets, keys: () => [start(AT.s27, S27_CAM.home), { at: t(c.s27.hits) - 300, dur: 700, ...S27_CAM.cell }, { at: t(c.s27.three) - 900, dur: 800, ...S27_CAM.shelf }] },
  { at: AT.s28, bg: "red", C: JawSwaps, keys: () => [start(AT.s28, S28_CAM.home), { at: t(c.s28.swaps) - 300, dur: 800, ...S28_CAM.jaw }] },
  { at: AT.s29, bg: "paper", C: SameSmallPrint, keys: () => [start(AT.s29, S29_CAM.home), { at: t(c.s29.same) - 860, dur: 900, ...S29_CAM.foot }] },
  { at: AT.s30, bg: "ink", C: BileDuct, keys: () => [start(AT.s30, S30_CAM.liver), { at: t(c.s30.exp) - 800, dur: 700, ...S30_CAM.home }] },
  { at: AT.s31, bg: "paper", C: NoDate, keys: () => [start(AT.s31, S31_CAM.home), { at: t(c.s31.share) - 400, dur: 900, ...S31_CAM.in }] },
];
const NEXT = AT.cta;
export const CTA = AT.cta;
export const WORLDS: WorldDef[] = [...SCENES.map((s) => ({ fromMs: s.at, bg: s.bg, ...(s.section ? { section: true } : {}) })), { fromMs: CTA, bg: "ink", section: true }];
const SECTIONS = timeline.sections.map((s) => ({ index: s.index, title: s.title, startMs: s.startMs }));

export const Volrustomig: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: COLORS.ink }}>
      {SCENES.map((s, i) => (
        <World key={i} fromMs={s.at} bg={s.bg} section={s.section} lineArt={false}>
          <Camera on={CAMERA_3D} keys={s.keys()} origin={[960, 540]}><s.C from={s.at} to={(SCENES[i + 1]?.at ?? NEXT) + 450} /></Camera>
          {s.foot ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(13,15,16,0) 80%, rgba(13,15,16,0.96) 90%)" }} /> : null}
        </World>
      ))}
      <World fromMs={CTA} bg="ink" section>
        <CTACard from={CTA} to={timeline.durationMs + 1200} headline="One clear read on the biotech week, every week" emphasize="every week"
          sub="The Catalyst Brief newsletter. Free." button="Subscribe free" link="Link in the description" tail="Signal over noise."
          ms={{ logo: CTA + 300 }} cues={{ headline: "every week,", sub: "Catalyst Brief", button: "free. The", link: "this video.", tail: "Signal over" }} />
      </World>
      <BroadcastFrame brand="The Catalyst Brief" sections={SECTIONS} worlds={WORLDS} variant="mark" untilMs={CTA} />
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed volume={MUSIC.volume * BED_GAIN} />
    </AbsoluteFill>
  </V2.Provider>
);
