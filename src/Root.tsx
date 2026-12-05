import React from "react";
import { Composition } from "remotion";
import { FORMAT } from "./style";
import { LundbeckBex, END } from "./LundbeckBex";

const DUR = Math.round((END / 1000) * FORMAT.fps);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="LundbeckBex" component={LundbeckBex} fps={FORMAT.fps} width={FORMAT.width} height={FORMAT.height} durationInFrames={DUR} defaultProps={{}} />
  </>
);
