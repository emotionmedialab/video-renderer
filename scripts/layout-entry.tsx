// used by layout-audit.mjs only: the real video plus a probe that logs every visible text box on the frame
import React from "react";
import { Composition, continueRender, delayRender, getInputProps, registerRoot, useCurrentFrame } from "remotion";
import { FORMAT } from "../src/style";
import timeline from "../src/timeline.json";
import { Volrustomig } from "../src/Volrustomig";

const Probe: React.FC = () => {
  const frame = useCurrentFrame(), ref = React.useRef<HTMLDivElement>(null), [h] = React.useState(() => delayRender("probe"));
  React.useEffect(() => {
    document.fonts.ready.then(() => requestAnimationFrame(() => {
      const root = ref.current!, k = 1920 / root.getBoundingClientRect().width, out: unknown[] = [];
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n; (n = walk.nextNode()); ) {
        const s = n.textContent!.trim(); if (!s) continue;
        let op = 1; const clip = [-1e6, -1e6, 1e6, 1e6]; const big: DOMRect[] = []; // a label mask (short) hides text on purpose; a scene or card (tall) cutting text is a fault
        for (let el = n.parentElement; el && el !== root; el = el.parentElement) { const cs = getComputedStyle(el); op *= +cs.opacity; if (!(el instanceof SVGElement) && cs.overflowX === "hidden") { const c = el.getBoundingClientRect(); if (c.height > root.getBoundingClientRect().height * 0.6) { big.push(c); continue; } clip[0] = Math.max(clip[0], c.left); clip[1] = Math.max(clip[1], c.top); clip[2] = Math.min(clip[2], c.right); clip[3] = Math.min(clip[3], c.bottom); } }
        const r = document.createRange(); r.selectNodeContents(n); const o = root.getBoundingClientRect();
        for (const l of Array.from(r.getClientRects())) { const b = [Math.max(l.left, clip[0]), Math.max(l.top, clip[1]), Math.min(l.right, clip[2]), Math.min(l.bottom, clip[3])]; const cut = big.some((c) => b[0] < c.right && b[2] > c.left && b[1] < c.bottom && b[3] > c.top && (b[0] < c.left - 1 || b[2] > c.right + 1 || b[1] < c.top - 1 || b[3] > c.bottom + 1)); if (op > 0.4 && b[2] > b[0] && b[3] > b[1]) out.push([s, ...[b[0] - o.left, b[1] - o.top, b[2] - o.left, b[3] - o.top].map((v) => Math.round(v * k)), cut]); }
      }
      console.log("PROBE" + JSON.stringify({ frame, out }));
      continueRender(h);
    }));
  }, []);
  return <div ref={ref} style={{ position: "absolute", inset: 0 }}><Volrustomig />{getInputProps().control ? <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}><div style={{ position: "absolute", left: 1700, top: 300, fontSize: 80, whiteSpace: "nowrap" }}>control text</div></div> : null}</div>;
};
registerRoot(() => <Composition id="Probe" component={Probe} fps={FORMAT.fps} width={FORMAT.width} height={FORMAT.height} durationInFrames={Math.round(((timeline.durationMs + 1200) / 1000) * FORMAT.fps)} />);
