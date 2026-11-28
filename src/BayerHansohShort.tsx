// Bayer × Hansoh — SHORT, VERTICAL 9:16, 2026-11-29. House style 11-16 (MOTION-RULES §0).
// On-screen limits (11-27 caption, Verification block): $150M upfront · Phase 1 · up to $3.1B milestones + tiered royalties ·
// ex-Greater China · EGFR/c-MET bispecific ADC · Roche $400M upfront (Oct) · GSK $185M (a 2023 deal: the screen never says
// "last year" or "18 months", which the VO keeps).

import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { cue, MusicBed } from "./kit/core";
import { Camera, type CamKey } from "./kit/camera";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { V2 } from "./kit/v2style";
import { LiquidWipeV } from "./kit/pfb1v2";
import { AdcLatch, ADC_CAM, Globe, GLOBE_CAM, Stair, STAIR2_CAM, STAIR_CAM, StairBack, Turntable, TURN_CAM } from "./kit/bay1";
import { Finish, Giants, GIANT_CAM, Slot, SLOT_CAM } from "./kit/bay2";
import { CTACard, FootageScrim } from "./kit/blocks";
import { MUSIC, BRAND, COLORS } from "./style";
import timeline from "./timeline.json";

export const CAMERA_3D = true;
const ORIGIN: [number, number] = [540, 960];
const BED_GAIN = 1.59; //                             mix-to-target -12.1 (approved VO -16.34): VO rose 4 dB, bed rises with it (balance kept)
const SECTIONS = timeline.sections as SectionDef[];
const at = (from: number) => (w: string, fb: number) => cue(w, fb, from);

// ════ chunk 1 ════
// S1 stair: starts pushed in on the coin; pulls back WITH the staircase rising on "drug"
const c1 = at(0);
const HOP_MS = 4320; //                                the coin hops off at 4.30: leads "Phase 1" so it holds ≥1s before the wipe (F6)
const CAM_STAIR: CamKey[] = [{ at: 0, dur: 0, ...STAIR_CAM.hook }, { at: c1("drug", 4040), dur: 900, ...STAIR_CAM.wide }];
const S1_TO = 5700; //                                 liquid wipe 5.70–6.00 in the pause 5.68–6.06 ("Bayer" 6.05)
const TURN_FROM = 6000;
const c2 = at(TURN_FROM);
const CAM_TURN: CamKey[] = [{ at: TURN_FROM, dur: 0 }, { at: c2("Hansoh", 8600), dur: 900, ...TURN_CAM.crane }];
const ADC_FROM = 10100; //                             plain edge wipe 10.10–10.30 in the pause 10.16–10.31
const c3 = at(ADC_FROM);
const CAM_ADC: CamKey[] = [{ at: ADC_FROM, dur: 0 }, { at: c3("advanced solid", 15850), dur: 800, ...ADC_CAM.push }];
const GLOBE_FROM = 17250; //                           plain edge wipe 17.25–17.55 in the pause 17.23–17.61
const BAYER_MS = 19600; //                             the rest drops at 19.60: leads "Bayer" (19.75) so it holds ≥1s (F6)
const CAM_GLOBE: CamKey[] = [{ at: GLOBE_FROM, dur: 0 }, { at: BAYER_MS, dur: 700, ...GLOBE_CAM.crane }];
const STAIR2_FROM = 21050; //                          plain edge wipe 21.05–21.30 in the pause 21.01–21.45
const STAIR2_IN = 21150; //                           the staircase rises behind the edge wipe, settled before the slab drops (M1b)
const ROY_MS = 24300; //                               + ROYALTIES leads "plus" (24.40) so it holds ≥1s before the section wipe
const CAM_STAIR2: CamKey[] = [{ at: STAIR2_FROM, dur: 0, ...STAIR2_CAM.close }, { at: 21510, dur: 800, ...STAIR2_CAM.wide }];
const S3B_TO = 25700; //                               section wipe 25.70 → red, in the pause 25.67–26.11

// ════ chunk 2 ════
// S4 slot: crane down WITH the Roche coin dropping through the slot
const SLOT_FROM = S3B_TO;
const c4 = at(SLOT_FROM);
const CAM_SLOT: CamKey[] = [{ at: SLOT_FROM, dur: 0 }, { at: c4("up front,", 29650), dur: 600, ...SLOT_CAM.crane }];
const GIANT_FROM = 35270; //                           plain edge wipe 35.27–35.57 in the pause 35.27–35.59 ("Three" 35.60)
const c5 = at(GIANT_FROM);
const CAM_GIANT: CamKey[] = [{ at: GIANT_FROM, dur: 0 }, { at: c5("inside 18", 39310), dur: 800, ...GIANT_CAM.push }];
const FIN_FROM = 40850; //                             section panel wipe 40.85–41.21 in the pause ("The" 41.28)
const c6 = at(FIN_FROM);
const CAM_FIN: CamKey[] = [{ at: FIN_FROM, dur: 0 }, { at: c6("finishing", 46330), dur: 1000, z: 2400 }]; // flies WITH the vial (FIN.far)
const CTA_FROM = 47850; //                             plain edge wipe 47.85–48.15 in the pause 47.83–48.18 ("The" 48.24)

export const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "red" },
  { fromMs: TURN_FROM, bg: "ink", durationMs: 1 } as WorldDef,
  { fromMs: ADC_FROM, bg: "paper", durationMs: 200 } as WorldDef,
  { fromMs: GLOBE_FROM, bg: "ink", durationMs: 300 } as WorldDef,
  { fromMs: STAIR2_FROM, bg: "paper", durationMs: 250 } as WorldDef,
  { fromMs: SLOT_FROM, bg: "red", section: true, durationMs: 400 } as WorldDef,
  { fromMs: GIANT_FROM, bg: "paper", durationMs: 300 } as WorldDef,
  { fromMs: FIN_FROM, bg: "ink", section: true, durationMs: 360 } as WorldDef,
  { fromMs: CTA_FROM, bg: "paper", durationMs: 300 } as WorldDef,
];

export const BayerHansohShort: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed volume={MUSIC.volume * BED_GAIN} />

      <World {...WORLDS[0]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_STAIR} origin={ORIGIN}>
          <Stair from={0} to={S1_TO} fig={{ word: "$150" }} up={{ word: "upfront," }} drug={{ word: "drug" }} hopMs={HOP_MS} />
        </Camera>
        <LiquidWipeV start={S1_TO} end={TURN_FROM} color={COLORS.ink} origin={[540, 1800]} />
      </World>

      <World {...WORLDS[1]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_TURN} origin={ORIGIN}>
          <Turntable from={TURN_FROM} to={ADC_FROM} bayer={{ word: "Bayer" }} drug={{ word: "HS-20122" }} from_={{ word: "from" }} hansoh={{ word: "Hansoh" }} />
        </Camera>
      </World>

      <World {...WORLDS[2]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_ADC} origin={ORIGIN}>
          <AdcLatch from={ADC_FROM} to={GLOBE_FROM} bis={{ word: "bispecific" }} conj={{ word: "conjugate," }} target={{ word: "targeting" }}
            egfr={{ word: "EGFR" }} and_={{ word: "and c-MET," }} cmet={{ word: "c-MET," }} adv={{ word: "advanced solid" }} />
        </Camera>
      </World>

      <World {...WORLDS[3]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_GLOBE} origin={ORIGIN}>
          <Globe from={GLOBE_FROM} to={STAIR2_FROM} hansoh={{ word: "Hansoh" }} greater={{ word: "Greater" }} bayerMs={BAYER_MS} />
        </Camera>
      </World>

      <World {...WORLDS[4]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_STAIR2} origin={ORIGIN}>
          <StairBack from={STAIR2_FROM} to={S3B_TO} arriveMs={STAIR2_IN} fig={{ word: "$3.1" }} miles={{ word: "milestones," }} royMs={ROY_MS} />
        </Camera>
      </World>

      <World {...WORLDS[5]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_SLOT} origin={ORIGIN}>
          <Slot from={SLOT_FROM} to={GIANT_FROM} into={{ word: "In October," }} roche={{ word: "Roche" }} hansoh={{ word: "Hansoh" }}
            f400={{ word: "$400" }} upfront={{ word: "up front," }} gsk={{ word: "GSK" }} f185={{ word: "$185" }} />
        </Camera>
      </World>

      <World {...WORLDS[6]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_GIANT} origin={ORIGIN}>
          <Giants from={GIANT_FROM} to={FIN_FROM} three={{ word: "Three western" }} three2={{ word: "three Chinese" }} />
        </Camera>
      </World>

      <World {...WORLDS[7]} lineArt={false}>
        <FootageScrim from={FIN_FROM + 400} to={CTA_FROM} src="broll/s6_plant.mp4" max={0.2} /> {/* dark lab-automation machine: 0.2 */}
        <Camera on={CAMERA_3D} keys={CAM_FIN} origin={ORIGIN}>
          <Finish from={FIN_FROM} to={CTA_FROM} next={{ word: "The next" }} medicines={{ word: "medicines" }} built={{ word: "built" }}
            shanghai={{ word: "Shanghai" }} clinical={{ word: "clinical" }} finishing={{ word: "finishing" }} />
        </Camera>
      </World>

      <World {...WORLDS[8]} lineArt={false}>
        <CTACard from={CTA_FROM} to={timeline.durationMs + 1200} bg="paper"
          headline="The full read lands free" emphasize="free" sub="In this week's Catalyst Brief."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          cues={{ logo: "The full", headline: "The full", sub: "Catalyst Brief", button: "Subscribe free", tail: "Signal over" }} ms={{ link: 52320 }} />
      </World>

      <BroadcastFrame brand={BRAND} sections={SECTIONS} worlds={WORLDS} untilMs={timeline.durationMs} />
    </AbsoluteFill>
  </V2.Provider>
);
