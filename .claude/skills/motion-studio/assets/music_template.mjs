// node __NAME___music.mjs -> out/__NAME__/audio/music.wav
// Bài nhạc gốc __BPM__ BPM tổng hợp bằng code, CÙNG timeline với hình (cùng số phách với SCENES trong trang).
// Tối giản, sạch: kick, clap, hi-hat, sub bass, một motif pluck. Không pad synth chung chung.
// Không có SFX ở đây: tiếng giao diện do skill sound-effects (sfx.mjs) tạo từ window.CUES của trang. Lưới nhịp do beats.py đo
// từ chính file này, rồi trang căn hình theo lưới đo được.
import { studio } from '__SYNTH__';
const S = studio({ dur: __DUR__, bpm: __BPM__ });
const { add, n2f, beat: B, bar, kick, clap, hat, bass, pluck, impact, thump, P } = S;
const at = (n) => n * B;                       // phách -> giây (đúng tempo, beats.py sẽ đo lại)

// ---- mốc theo phách: chép từ trang (SCENES / LOGO_DOWN) để nhạc và hình cùng timeline ----
const LOGO = 24;                               // phách của cảnh kết = down(6) trong trang
const BREAK = LOGO - 4;                        // một ô nhịp lắng trước logo

// ---- hoà âm: mỗi ô nhịp một nốt gốc + motif 3 nốt (MIDI). Đổi theo tâm trạng video. ----
const ROOT = [33, 29, 36, 31];                 // A F C G
const MOTIF = [[69, 72, 76], [65, 69, 72], [72, 76, 79], [67, 71, 74]];
const barAt = (t) => Math.floor(t / bar) % 4;

for (let n = 0; n < LOGO; n++) {
  const t = at(n), b = barAt(t), drums = n < BREAK;
  if (drums) {
    add(t, 0.5, kick, 0.9);
    if (n % 2 === 1) add(t, 0.35, clap, 0.32, 0.05);
    add(t + B / 2, 0.06, hat, 0.12, n % 2 ? 0.3 : -0.3);
  }
  add(t, B * 0.9, bass(n2f(ROOT[b])), drums ? 0.38 : 0.22);                      // sub mỗi phách
  if (n % 2 === 0) add(t + B / 2, 0.5, pluck(n2f(MOTIF[b][(n / 2) % 3]), 9), 0.1, 0, P);   // motif thưa, nửa phách
}
// cảnh kết: một cú nhấn rồi ngân
add(at(LOGO), 1.6, impact, 0.6); add(at(LOGO), 0.6, kick, 1.0); add(at(LOGO), 0.9, thump, 0.5);
for (const m of [57, 64, 69, 72]) add(at(LOGO), 2.4, pluck(n2f(m), 1.6), 0.07, 0, P);

S.master('__NAME__', { out: 'audio/music.wav' });
