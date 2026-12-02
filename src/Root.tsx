import React from "react";
import { Composition } from "remotion";
import { FORMAT } from "./style";
import timeline from "./timeline.json";
import { ShionogiF2G } from "./ShionogiF2G";

const DUR = Math.round(((timeline.durationMs + 1200) / 1000) * FORMAT.fps);
export const RemotionRoot: React.FC = () => (
  <Composition id="ShionogiF2G" component={ShionogiF2G} fps={FORMAT.fps} width={FORMAT.width} height={FORMAT.height} durationInFrames={DUR} defaultProps={{}} />
);
