// Thời gian theo GIÂY, khớp lời và nhịp. Mọi cảnh dùng các hàm này thay vì số khung viết tay.
import React from "react";
import { useCurrentFrame, useVideoConfig, getRemotionEnvironment, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { VO, CHUNKS, WORDS, BEATS, AUDIO } from "./timing.gen";

/** Giây hiện tại (trong Sequence là giây cục bộ của Sequence). */
export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

/** Giây -> số khung theo fps đang render (60 bản cuối, 30 bản nháp). */
export const useSec = () => {
  const { fps } = useVideoConfig();
  return (s: number) => Math.round(s * fps);
};

/** Mốc cụm lời từ vo.json (vo_place.py), có giá trị dự phòng khi chưa có giọng. */
export const vo = (key: string, fallback: number): number => VO[key] ?? fallback;

/** Giờ nói của từ thứ n (đếm từ 0) khớp `text` (không phân biệt hoa thường, bỏ dấu câu), tìm từ giây `after`. */
export const wordAt = (text: string, fallback: number, after = 0): number => {
  const norm = (s: string) => s.toLowerCase().replace(/[.,!?;:"“”'()…-]/g, "").trim();
  const w = WORDS.find((x) => x.start >= after && norm(x.text) === norm(text));
  return w ? w.start : fallback;
};

/** Phách gần nhất (beats.json), không có nhạc thì trả nguyên t. */
export const onBeat = (t: number): number =>
  BEATS.beats.length ? BEATS.beats.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a)) : t;

export { VO, CHUNKS, WORDS, BEATS };

/** Chỉ phát trong Remotion Studio để người dùng nghe khi xem trước. Khi render luôn --muted; tiếng do studio trộn. */
export const StudioAudio: React.FC = () => {
  if (!getRemotionEnvironment().isStudio) return null;
  return React.createElement(
    React.Fragment,
    null,
    ...AUDIO.map((f) => React.createElement(Audio, { key: f, src: staticFile(`audio/${f}`) })),
  );
};
