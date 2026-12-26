// KIT · reg — re-seat a group drawn in portrait coordinates (1080×1920) onto the 16:9 canvas (Sanofi -h, 2026-12-16).
// The group's portrait centre (cx, cy) lands on (tx, ty) at scale s. 3D is kept (preserve-3d), so z placement and the
// camera still work inside it.
import React from "react";
export const Reg: React.FC<{ cx: number; cy: number; tx: number; ty: number; s?: number; children: React.ReactNode }> = ({ cx, cy, tx, ty, s = 1, children }) => (
  <div style={{ position: "absolute", inset: 0, transformStyle: "preserve-3d", transformOrigin: "0 0", transform: `translate(${tx - cx * s}px, ${ty - cy * s}px) scale(${s})` }}>
    {children}
  </div>
);
