// Bài kiểm engine vox một hệ (không phải video thật, không phải mẫu thiết kế): chương 1 trên giấy kem nhàu
// (camera parallax nhiều lớp), wipe khối đỏ sang chương 2 nền than tối (chương tối duy nhất, có màu nhấn).
import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { StudioAudio } from "./time";
import {
  VOX, PaperBg, ColorCard, CameraRig, CamLayer, Cutout, HaloDisc, WordByWord, TypeOn, Highlighter, HandDrawnMark,
  CalloutBox, ColorWipe, wipeTextAt,
} from "./vox";
import { FONT_SANS, SERIF_STYLE } from "./vox/fonts";

const U = VOX.U;
export const CH2 = 4.8; // giây bắt đầu wipe sang chương 2
export const T = { disc: 0.15, photo: 0.3, words: 0.7, date: 1.9, circle: 2.3, callout: 2.9 };
export const LINE1 = "Chiếc xe đầu tiên không có bàn đạp";
export const DATE1 = "Mannheim, tháng 6 năm 1817";
export const K = { disc: 0.5, photo: 0.62, title: 0.75, words: wipeTextAt(0), hl: 1.9, x: 2.7, arrow: 3.3, quote: 3.9 };
export const TITLE = "HỒ SƠ 1885 · XE AN TOÀN";
export const LINE2 = "Rồi bàn đạp xuất hiện";
export const QUOTE = "“an toàn hơn hẳn”";

const Chapter1: React.FC = () => (
  <AbsoluteFill>
    <PaperBg />
    {/* chữ câu chính ở toạ độ màn hình; ảnh, nhãn, ngày nằm trên bàn (thế giới) */}
    <CameraRig layered keys={[
      { t: 0, s: 1, x: 960, y: 540 }, { t: 2.6, s: 1.03, x: 960, y: 540, ease: "sin" },
      { t: 3.6, s: 1.28, x: 1180, y: 560 }, { t: 4.6, s: 1.28, x: 1080, y: 540 },
    ]}>
      <CamLayer depth={0.6}>
        {/* thẻ kraft phía xa trên bàn (lớp sau: trôi ít hơn) */}
        <ColorCard x={40} y={640} w={640} h={380} color={U.kraft} rotate={-3} />
      </CamLayer>
      <CamLayer depth={1}>
        <HaloDisc x={1220} y={500} r={290} at={T.disc} />
        <Cutout src="assets/vox/b1817.png" x={1220} y={540} w={700} h={506} tone="sepia" enter={{ type: "pop", at: T.photo }} />
        <HandDrawnMark kind="circle" box={{ x: 1330, y: 565, w: 250, h: 240 }} at={T.circle} seed="wheel" />
        <CalloutBox anchor={[1455, 580]} box={[1395, 250]} text="Bánh gỗ · 1817" at={T.callout} font={FONT_SANS} size={40} />
      </CamLayer>
      <CamLayer depth={1.25}>
        {/* tên tư liệu (serif nghiêng) ở lớp gần: trôi nhanh hơn ảnh khi camera đẩy */}
        <WordByWord text={DATE1} at={T.date} gap={0.12} mode="rise" font={SERIF_STYLE.fontFamily} weight={500} size={48} letterSpacing="0"
          style={{ position: "absolute", left: 930, top: 860, width: 700, fontStyle: "italic" }} />
      </CamLayer>
    </CameraRig>
    <WordByWord text={LINE1} at={T.words} gap={0.2} font={FONT_SANS} size={104} keywords={[6, 7]} seed="l1"
      style={{ position: "absolute", left: 110, top: 150, width: 680 }} />
  </AbsoluteFill>
);

const Chapter2: React.FC = () => (
  <AbsoluteFill>
    <PaperBg tone="charcoal" />
    <CameraRig keys={[{ t: 0, s: 1, x: 960, y: 540 }, { t: 5.2, s: 1.05, x: 990, y: 540, ease: "sin" }]}>
      <TypeOn text={TITLE} at={K.title} font={FONT_SANS} size={64} weight={800} color={U.inkOnDark} cursor style={{ position: "absolute", left: 110, top: 90 }} />
      <WordByWord text={LINE2} at={K.words} gap={0.2} font={FONT_SANS} size={96} color={U.inkOnDark} keywords={[1, 2]} seed="l2"
        style={{ position: "absolute", left: 110, top: 220, width: 700 }} />
      <div style={{ position: "absolute", left: 140, top: 520, width: 820, padding: "44px 54px", background: U.stickerWhite, transform: "rotate(-6deg)", boxShadow: "0 10px 30px rgba(0,0,0,.35)", fontFamily: FONT_SANS, fontWeight: 600, fontSize: 32, lineHeight: 1.5, color: U.ink }}>
        <div>Khung hình thoi, truyền động bằng xích</div>
        <div><Highlighter at={K.hl}>hai bánh bằng nhau, người ngồi thấp</Highlighter></div>
        <div>so với xe bánh lớn ngã từ độ cao 1,5 mét</div>
        {/* serif nghiêng chỉ cho ngày / trích dẫn / tên tư liệu */}
        <div style={{ ...SERIF_STYLE, fontSize: 34, marginTop: 10, color: "#5A5048" }}>Tạp chí Xe đạp, số 3, 1885</div>
      </div>
      <HaloDisc x={1420} y={560} r={280} at={K.disc} pulse={1.4} />
      <Cutout src="assets/vox/b1867.png" x={1420} y={590} w={600} h={560} tone="bw" enter={{ type: "rise", at: K.photo }} />
      <HandDrawnMark kind="x" box={{ x: 1530, y: 300, w: 120, h: 100 }} at={K.x} seed="xx" />
      <HandDrawnMark kind="arrow" box={{ x: 960, y: 660, w: 250, h: 130 }} at={K.arrow} color={U.yellow} seed="ar" />
      <WordByWord text={QUOTE} at={K.quote} gap={0.1} mode="rise" font={SERIF_STYLE.fontFamily} weight={500} size={58} color={U.yellow} letterSpacing="0"
        style={{ position: "absolute", left: 1180, top: 930, width: 700, fontStyle: "italic" }} />
    </CameraRig>
  </AbsoluteFill>
);

export const Video: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={Math.round((CH2 + 0.6) * fps)}><Chapter1 /></Sequence>
      <Sequence from={Math.round(CH2 * fps)}>
        <ColorWipe at={0} color={U.red} edgeTo={0}><Chapter2 /></ColorWipe>
      </Sequence>
      <StudioAudio />
    </AbsoluteFill>
  );
};
