import { wordCues, typeOnCues, markCue, calloutCues, wipeCue, popCue } from "./vox/cues";
import { T, K, CH2, LINE1, LINE2, DATE1, TITLE, QUOTE } from "./Video";
export type Cue = { t: number; type: string; cause: string; [k: string]: unknown };
export const CUES: Cue[] = [
  popCue(T.disc, "đĩa vàng"), popCue(T.photo, "ảnh xe 1817", 0.2, 0.8),
  ...wordCues(LINE1, "dòng 1", { at: T.words, gap: 0.2, mode: "pop", keywords: [6, 7], pan: -0.5 }),
  ...wordCues(DATE1, "ngày tháng", { at: T.date, gap: 0.12, pan: -0.5 }),
  markCue(T.circle, 0.3, "vòng khoanh bánh xe", 0.4), ...calloutCues(T.callout, "nhãn bánh gỗ", 0.27, 0.5),
  wipeCue(CH2, "wipe khối đỏ sang chương 2"),
  popCue(CH2 + K.disc, "đĩa vàng 2", 0.4), popCue(CH2 + K.photo, "ảnh xe 1867", 0.4, 0.8),
  ...typeOnCues(TITLE, CH2 + K.title, "tiêu đề hồ sơ", { pan: -0.4 }),
  ...wordCues(LINE2, "dòng 2", { at: CH2 + K.words, gap: 0.2, mode: "pop", keywords: [1, 2], pan: -0.5 }),
  markCue(CH2 + K.hl, 0.45, "vệt dạ quang"), markCue(CH2 + K.x, 0.25, "dấu X", 0.5), markCue(CH2 + K.arrow, 0.35, "mũi tên", 0),
  ...wordCues(QUOTE, "trích dẫn", { at: CH2 + K.quote, gap: 0.1, pan: 0.4 }),
];
