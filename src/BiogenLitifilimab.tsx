// Biogen litifilimab — REEL, VERTICAL 9:16, 2026-12-05. House style 11-16 (MOTION-RULES §0).
// On-screen limits (FACTS.md): 1,110 = TOPAZ-1 549 + TOPAZ-2 561 · SRI-4 at week 52 missed (no rates: not public) ·
// AMETHYST CLASI-70 at week 24, p=0.0001 · BTD in CLE (Jan 2026) · "commercial case shrank" is a read: no figure on screen.

import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { MusicBed } from "./kit/core";
import { Camera, type CamKey } from "./kit/camera";
import { BroadcastFrame, World, type SectionDef, type WorldDef } from "./kit/world";
import { V2 } from "./kit/v2style";
import { LiquidWipeV } from "./kit/pfb1v2";
import { Cards, CARDS_CAM, Hook, HOOK_CAM, Miss, MISS_CAM } from "./kit/bg1";
import { Amethyst, COIN_CAM, Gravity, GRAV_CAM, Safety, SAFE_CAM, Shrink, WIN_CAM } from "./kit/bg2";
import { CTACard, FootageScrim } from "./kit/blocks";
import { MUSIC, BRAND, COLORS } from "./style";
import timeline from "./timeline.json";

export const CAMERA_3D = true;
const ORIGIN: [number, number] = [540, 960];
const BED_GAIN = 1.64; //                                  set by mix-to-target at step 7 (VO boosted to -16.5, sum -12)
const SECTIONS = timeline.sections as SectionDef[];

// ════ chunk 1 ════
const TIP_MS = 4650; //                                    both blocks tip back in the pause 4.62–5.13, leading "Both" (F6)
const S1_TO = 5950; //                                     liquid wipe 5.95–6.50 in the pause 5.89–6.53 ("On" 6.53)
const CARDS_FROM = 6500;
const CAM_HOOK: CamKey[] = [{ at: 0, dur: 0 }, { at: TIP_MS, dur: 700, ...HOOK_CAM.push }];
const CAM_CARDS: CamKey[] = [{ at: CARDS_FROM, dur: 0, ...CARDS_CAM.start }, { at: 8180, dur: 800, ...CARDS_CAM.crane }]; // cranes down with the cascade
const MISS_FROM = 15560; //                                edge wipe 15.56–15.86 in the pause 15.60–15.84 ("both" 15.84)
const CAM_MISS: CamKey[] = [{ at: MISS_FROM, dur: 0 }, { at: 16130, dur: 700, ...MISS_CAM.push }, { at: 19650, dur: 800, ...MISS_CAM.crane }];
const C2_FROM = 22420; //                                  section panel wipe in the pause 22.41–22.98 ("AMETHYST" 22.98)

// ════ chunk 2 ════
const OUT_MS = 24250; //                                   the TOPAZ cards fall away after "Cutaneous lupus" prints
const RIG_MS = 24600; //                                   the S3 rig rises from depth above card 3
const HOP_MS = 29380; //                                   secondaries hop onto the bar leading "Secondaries" (F6)
const CAM_WIN: CamKey[] = [{ at: C2_FROM, dur: 0 }, { at: 27660, dur: 700, ...WIN_CAM.push }]; // pushes in on p = 0.0001
const SAFE_FROM = 30750; //                                edge wipe 30.75–31.05 in the pause 30.73–31.09 ("Safety" 31.09)
const CAM_SAFE: CamKey[] = [{ at: SAFE_FROM, dur: 0 }, { at: 31093, dur: 600, ...SAFE_CAM.crane }]; // cranes with the shield
const GRAV_FROM = 32560; //                                section panel wipe in the pause 32.57–33.00 ("Biogen's" 33.00)
const MED_MS = 33010; //                                   the medallion slides in and lands on "Breakthrough" (33.35)
const PRIZE_MS = 39650; //                                 the systemic block slides away on "prize", leading "slipped" (F6)
const CAM_GRAV: CamKey[] = [{ at: GRAV_FROM, dur: 0 }, { at: 37090, dur: 800, ...GRAV_CAM.push }, { at: PRIZE_MS + 500, dur: 800, ...GRAV_CAM.push, y: -150 }]; // pushes in on "center", re-centres the hero once the systemic block has gone
const SHRINK_FROM = 41050; //                              edge wipe 41.05–41.35 in the pause 41.04–41.51 ("The" 41.51)
const SHRINK_MS = 42000; //                                the top six coins leave the tube as one block on "case"
const CAM_SHRINK: CamKey[] = [{ at: SHRINK_FROM, dur: 0, y: -50 }, { at: SHRINK_FROM + 60, dur: 600, ...COIN_CAM.crane }]; // cranes up with the rising stack
const CTA_FROM = 43700; //                                 edge wipe 43.70–44.00 in the pause 43.67–44.16 ("Get" 44.16)

export const WORLDS: WorldDef[] = [
  { fromMs: 0, bg: "red" },
  { fromMs: CARDS_FROM, bg: "paper", durationMs: 1 } as WorldDef,
  { fromMs: MISS_FROM, bg: "ink", durationMs: 300 } as WorldDef,
  { fromMs: C2_FROM, bg: "paper", section: true } as WorldDef,
  { fromMs: SAFE_FROM, bg: "ink", durationMs: 300 } as WorldDef,
  { fromMs: GRAV_FROM, bg: "red", section: true } as WorldDef,
  { fromMs: SHRINK_FROM, bg: "ink", durationMs: 300 } as WorldDef,
  { fromMs: CTA_FROM, bg: "paper", durationMs: 300 } as WorldDef,
];

export const BiogenLitifilimab: React.FC = () => (
  <V2.Provider value>
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("vo/vo.mp3")} />
      <MusicBed volume={MUSIC.volume * BED_GAIN} />

      <World {...WORLDS[0]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_HOOK} origin={ORIGIN}>
          <Hook from={0} to={S1_TO} patients={{ word: "patients" }} two={{ word: "Two" }} tipMs={TIP_MS} both={{ word: "Both" }} />
        </Camera>
        <LiquidWipeV start={S1_TO} end={CARDS_FROM} color={COLORS.paper} origin={[540, 1800]} />
      </World>

      <World {...WORLDS[1]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_CARDS} origin={ORIGIN}>
          <Cards from={CARDS_FROM} to={MISS_FROM} arriveMs={CARDS_FROM + 100} dec={{ word: "December" }} three={{ word: "three" }}
            drug={{ word: "litifilimab" }} t1={{ word: "TOPAZ 1" }} t2={{ word: "TOPAZ 2" }} sle={{ word: "both in" }} />
        </Camera>
      </World>

      <World {...WORLDS[2]} lineArt={false}>
        <FootageScrim from={MISS_FROM + 100} to={C2_FROM} src="broll/s3_syringe.mp4" max={0.45} scrim={[0.4, 0.62]} />
        <Camera on={CAMERA_3D} keys={CAM_MISS} origin={ORIGIN}>
          <Miss from={MISS_FROM} to={C2_FROM} missed={{ word: "missed" }} week={{ word: "52" }} primary={{ word: "primary" }} placebo={{ word: "Placebo" }}
            hotter={{ word: "hotter" }} than={{ word: "than" }} />
        </Camera>
      </World>

      <World {...WORLDS[3]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_WIN} origin={ORIGIN}>
          <Amethyst from={C2_FROM} to={SAFE_FROM} amethyst={{ word: "AMETHYST" }} cutaneous={{ word: "cutaneous" }} outMs={OUT_MS} rigMs={RIG_MS}
            hit={{ word: "hit" }} primary={{ word: "primary" }} high={{ word: "high statistical" }} hopMs={HOP_MS} />
        </Camera>
      </World>

      <World {...WORLDS[4]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_SAFE} origin={ORIGIN}>
          <Safety from={SAFE_FROM} to={GRAV_FROM} safety={{ word: "Safety" }} />
        </Camera>
      </World>

      <World {...WORLDS[5]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_GRAV} origin={ORIGIN}>
          <Gravity from={GRAV_FROM} to={SHRINK_FROM} medMs={MED_MS} prizeMs={PRIZE_MS} />
        </Camera>
      </World>

      <World {...WORLDS[6]} lineArt={false}>
        <Camera on={CAMERA_3D} keys={CAM_SHRINK} origin={ORIGIN}>
          <Shrink from={SHRINK_FROM} to={CTA_FROM} commercial={{ word: "commercial" }} shrinkMs={SHRINK_MS} />
        </Camera>
      </World>

      <World {...WORLDS[7]} lineArt={false}>
        <CTACard from={CTA_FROM} to={timeline.durationMs + 1200} bg="paper"
          headline="Get the full read" emphasize="full read" sub="In this week's Catalyst Brief."
          button="Subscribe free" link="thecatalystbrief.com" tail="Signal over noise."
          cues={{ logo: "Get the", headline: "Get the", sub: "this week's", button: "Subscribe free", tail: "signal over" }} ms={{ link: 47700 }} />
      </World>

      <BroadcastFrame brand={BRAND} sections={SECTIONS} worlds={WORLDS} untilMs={timeline.durationMs} />
    </AbsoluteFill>
  </V2.Provider>
);
