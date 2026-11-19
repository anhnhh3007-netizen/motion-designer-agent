// Điểm vào của video. Viết các cảnh trong src/scenes/ theo style guide + storyboard đã duyệt, rồi xếp ở đây
// (Sequence / TransitionSeries). File này cố ý trống: KHÔNG có màu, chữ hay bố cục mặc định nào.
import React from "react";
import { AbsoluteFill } from "remotion";
import { StudioAudio } from "./time";

export const Video: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* các cảnh */}
      <StudioAudio />
    </AbsoluteFill>
  );
};
