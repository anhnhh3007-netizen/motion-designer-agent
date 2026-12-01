// Bài kiểm engine collage (không phải video thật): mọi thành phần trên một bàn.
import React from "react";
import { AbsoluteFill } from "remotion";
import { StudioAudio, useT } from "./time";
import {
  Rostrum, Plane, camAt, ThroughHole, Cam, TornPaper, CutOut, Slip, Ransom, ThemeCtx, EXAMPLE_THEME,
  pose, slide, slap, drop, flip, swing, still, Key,
} from "./collage";

const TEX = "collage/paper.png";
const C = { teal: "#2F7F7A", ochre: "#E1AB3B", orange: "#F26B4F", blue: "#2D6CDF", beige: "#E9DCC0", green: "#467D57", red: "#A93146" };

export const CUP: Key[] = [...slap(1.2, { x: 1330, y: 640, r: 4 }), ...flip(4.0, 0.5, { x: 1330, y: 640, r: 4 })];
export const CLIP: Key[] = slide(0.3, 0.75, { x: 560, y: 360, r: -3 }, { dx: -900, dy: -40, dr: -10 });
export const BALLOON: Key[] = drop(0.6, 0.5, { x: 980, y: 360 }, 650);

const CAM = [{ t: 0, x: 960, y: 540, zoom: 1 }, { t: 3.6, x: 1000, y: 540, zoom: 1.06 }, { t: 5, x: 1100, y: 540, zoom: 1.1 }];
const SceneB: React.FC = () => (
  <ThemeCtx.Provider value={{ ...EXAMPLE_THEME, table: "#F2D9C4" }}>
    <Rostrum cam={{ x: 960, y: 540, zoom: 1 }} table={`assets/${TEX}`}>
      <TornPaper x={960} y={540} w={1500} h={760} color={C.blue} seed="b-bg" texture={`assets/${TEX}`} />
      <Slip text="Cảnh B: đã ở sẵn trong lỗ" font="Georgia" size={72} weight={700} x={960} y={540} r={-2} />
    </Rostrum>
  </ThemeCtx.Provider>
);
export const Video: React.FC = () => {
  const t = useT();
  const from = camAt(CAM, Math.min(t, 5));
  return (
    <AbsoluteFill>
      <ThroughHole t={t} t0={5} t1={6} from={camAt(CAM, 5)} hole={{ x: 1450, y: 250, rx: 140, ry: 140 }}
        a={(c) => <SceneA cam={t < 5 ? from : c} />} b={<SceneB />} />
      <StudioAudio />
    </AbsoluteFill>
  );
};
const SceneA: React.FC<{ cam: Cam }> = ({ cam }) => {
  const t = useT();
  const b = pose(BALLOON, t, "balloon");
  b.r += t > 1.4 ? swing(t, 3, 1.6) : 0;
  return (
    <ThemeCtx.Provider value={EXAMPLE_THEME}>
      <AbsoluteFill>
        <Rostrum cam={cam} table={`assets/${TEX}`}>
          <TornPaper x={960} y={330} w={2300} h={640} color={C.teal} seed="sky" texture={`assets/${TEX}`} rough={6} />
          <TornPaper x={1450} y={250} w={300} h={300} shape="ellipse" color={C.ochre} seed="sun" texture={`assets/${TEX}`} />
          <TornPaper x={960} y={830} w={2300} h={420} color={C.green} seed="hill"
            shape={[[0, 120], [500, 30], [1000, 110], [1500, 0], [2300, 90], [2300, 420], [0, 420]]} texture={`assets/${TEX}`} rough={7} />
          <TornPaper x={960} y={985} w={2300} h={130} color={C.beige} seed="strip" r={-0.6} texture={`assets/${TEX}`} />
          <CutOut src="assets/collage/clip.png" w={520} h={364} p={pose(CLIP, t, "clip")} />
          <Slip text="Hà Nội, 1938" font="Courier New" size={26} x={560} y={570} r={-2} />
          <CutOut src="assets/collage/cup.png" w={560} h={514} p={pose(CUP, t, "cup")} />
          <Ransom text="COLLAGE" x={560} y={760} t0={2.0} step={0.12} size={92}
            fonts={["Georgia", "Futura", "Didot", "American Typewriter", "Impact"]}
            papers={["#F7F0E3", "#231C16", C.orange, "#FBF7EE", C.ochre, C.blue]}
            inks={["#231C16", "#F7F0E3", "#FBF7EE", C.red, "#231C16", "#FBF7EE"]} />
          <Slip text="giấy cắt · mực in · bóng thật" font="Courier New" size={34} x={760} y={900} r={1.5} type={2.9} cps={16} />
          <Plane h={0.22}>
            <CutOut src="assets/collage/balloon.png" w={300} h={465} anchor={[0.5, 0.08]} p={b} />
          </Plane>
          <Slip text="Bàn giấy" font="Georgia" size={64} weight={700} p={still(1500, 940, -3)} paper={C.red} ink="#FBF7EE" />
        </Rostrum>
      </AbsoluteFill>
    </ThemeCtx.Provider>
  );
};
