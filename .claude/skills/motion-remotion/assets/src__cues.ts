// Tiếng hiệu ứng khai báo (giây), cùng định dạng window.CUES của studio. rmx.mjs cues/render xuất ra
// out/<tên>/cues_decl.json cho sfx.mjs. Mỗi cue phải có nguyên nhân nhìn thấy trên hình (skill sound-effects).
//   { t, type: 'whoosh'|'swipe'|'pop'|'click'|'land'|'tick'|'count'|'toggle'|'stamp'|'shimmer'|'rise'|'thump',
//     pan?, panFrom?, panTo?, pitch?, len?, vol?, cause: 'mô tả vật trên hình' }
// Lấy mốc từ timing.gen (VO / WORDS / BEATS) để tiếng luôn khớp hình khi lời đổi.
import { VO } from "./timing.gen";

export type Cue = { t: number; type: string; cause: string; [k: string]: unknown };

void VO;
export const CUES: Cue[] = [];
