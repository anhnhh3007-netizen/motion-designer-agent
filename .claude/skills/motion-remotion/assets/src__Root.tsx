// Khung kỹ thuật: một composition, id/khổ/fps/thời lượng lấy từ src/film.json (rmx.mjs init / sync ghi).
// fps nhận qua props để bản nháp render 30 fps mà mọi cảnh vẫn tính theo GIÂY (xem src/time.ts).
import React from "react";
import { Composition } from "remotion";
import film from "./film.json";
import { Video } from "./Video";

type Props = { fps: number };

export const RemotionRoot: React.FC = () => (
  <Composition
    id={film.id}
    component={Video as React.FC<Props>}
    width={film.w}
    height={film.h}
    fps={film.fps}
    durationInFrames={Math.ceil(film.dur * film.fps)}
    defaultProps={{ fps: film.fps }}
    calculateMetadata={({ props }) => {
      const fps = (props as Props).fps || film.fps;
      return { fps, durationInFrames: Math.ceil(film.dur * fps) };
    }}
  />
);
