import { pieceCues, typeCues, ransomCues, panOf } from "./collage/cues";
import { CUP, CLIP, BALLOON } from "./Video";
export type Cue = { t: number; type: string; cause: string; [k: string]: unknown };
export const CUES: Cue[] = [
  ...pieceCues(CLIP, "mẩu báo", { pan: panOf(560) }),
  ...pieceCues(BALLOON, "khinh khí cầu", { pan: panOf(980), size: "l" }),
  ...pieceCues(CUP, "cốc", { pan: panOf(1330) }),
  ...ransomCues("COLLAGE", 2.0, 0.12, "chữ cắt báo"),
  ...typeCues("giấy cắt · mực in · bóng thật", 2.9, 16, "mẩu đánh máy"),
];
