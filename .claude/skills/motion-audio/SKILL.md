---
name: motion-audio
description: 'Làm phần nhạc cho video motion graphics của Motion studio (Remotion hoặc canvas) - tổng hợp bài nhạc gốc bằng code (synth.mjs, 120 BPM hoặc tempo video mẫu, tối giản) hoặc dùng bài người dùng đưa, đo nhịp bằng beats.py (bpm, beats, downbeats, hits), căn lại hình theo nhịp đo được (Remotion: rmx.mjs sync + onBeat; canvas: beats.js), rồi chuyển sang skill sound-effects cho tiếng hiệu ứng. Dùng sau khi hình đã dựng (motion-remotion, hoặc motion-scenes với video canvas cũ), khi đổi nhạc hay tempo, hoặc khi hình lệch nhịp. Không dùng cho video có voice over (dùng motion-voiceover).'
---

# Nhạc → đo nhịp → căn lại hình

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).
Làm **sau** khi hình đã dựng xong (`motion-remotion`; video canvas cũ: `motion-scenes`). **Video có voice over:**
làm theo `motion-voiceover` thay cho skill này. `$R` = `~/.claude/skills/motion-remotion/scripts`. File `<tên>_music.mjs` do `rmx.mjs init`
(hoặc `new_video.mjs`) tạo sẵn, ghi ra cùng chỗ `out/<tên>/audio/music.wav`.

Quy tắc: **thay đổi trạng thái rơi vào beats. Khoảnh khắc lớn (logo, CTA) rơi vào downbeats. SFX rơi vào hits.**

## 1. Nhạc
Sửa `<tên>_music.mjs`: bài gốc 120 BPM (hoặc tempo của video mẫu), tối giản và sạch, không pad synth chung
chung, cùng timeline với hình (chép các mốc phách của cảnh, đoạn lắng, phách của logo sang file nhạc; Remotion:
lấy mốc từ `src/Video.tsx` / `shotlist.md`, canvas: từ `SCENES`).
Chạy `node <tên>_music.mjs` → `out/<tên>/audio/music.wav`; nó báo lỗi rõ ràng nếu bản mix bị câm.
Có bài nhạc sẵn của người dùng thì chuyển bài đó thành `audio/music.wav` thay cho bước này.

### Nhạc cụ trong `synth.mjs`
Dùng khi cần thêm màu cho bài nhạc (giữ tối giản). Tiếng hiệu ứng giao diện (click, pop, whoosh, thump…)
thuộc skill `sound-effects`, không làm ở đây.

| Sự kiện hình | Âm thanh |
|---|---|
| cắt cảnh / vào cảnh | `impact` + kick trên phách mạnh |
| quét, đẩy vào, lia, rời cảnh | `whoosh` kết thúc đúng điểm cắt |
| phần tử bật ra | `blip(f0, f1)`, cao dần theo từng phần tử |
| lò xo / nảy | `boing` |
| vẽ đường hay path | `zip` |
| nhấn/nhả chuột, đặt điểm neo, gõ phím | `click(tần số, độ tắt)` (gõ phím = 30–40 click cách nhau ~0,02 s) |
| nét/kích thước phình to | `wub` |
| gợn sóng qua nhiều vật thể | 8 tiếng `pluck` nhanh theo arpeggio, cách nhau 0,03 s, rải trái–phải |
| dồn vào drop | `riser` (1 ô nhịp) + chuỗi clap (8 clap, nốt móc kép, to dần) |
| cảnh kết | impact + kick + hợp âm pluck ngân (độ tắt 1,4) + pad |

Lỗi đã gặp: bản mix câm (-inf LUFS) do một nhạc cụ đọc `s.lp` trước khi gán → NaN lan khắp nơi. Luôn viết
`(s.lp || 0)`.

## 2. Đo nhịp
`python3 $S/beats.py out/<tên>/audio/music.wav --video <tên>` → `beats.json` + `beats.js`.
Thiếu librosa thì dùng `node $S/beats.mjs out/<tên>/audio/music.wav --name <tên>` (không có hits).
- Đọc số in ra: bpm phải gần tempo dự kiến, phách đầu gần 0 với nhạc tự tạo.
- Đoạn không có nhịp rõ (đoạn lắng, đuôi ngân) được nối lưới theo tempo đo được; `extrapolatedFrom` cho biết từ đâu.
- Cue nào không có hit gần (>20 ms): dời sự kiện hình lên phách/nửa phách có âm, thêm một nốt vào nhạc ở đó,
  hoặc chạy lại với `--hit-pct` thấp hơn (mặc định 60) để giữ cả khởi âm nhẹ.

## 3. Căn lại hình
- **Remotion:** `node $R/rmx.mjs sync <tên>` đưa `beats.json` vào `BEATS` của `src/timing.gen.ts`; mốc viết bằng
  `onBeat(t)` (của `src/time.ts`) tự rơi vào phách gần nhất. Chụp strip quanh các điểm cắt:
  `node $R/rmx.mjs contact <tên> --times …`.
- **Canvas cũ:** trang tự đọc `beats.js`, nên mọi mốc viết bằng `beat()/down()/hit()` tự dời theo nhịp đo được.
  Strip: `node $S/contact.mjs <tên>.html --times …`.
Kiểm tra: thay đổi trạng thái nằm trên beats, logo/CTA trên downbeats; mốc nào còn viết bằng giây cố định thì đổi
sang các hàm trên.

## Bước tiếp
**Remotion:** nạp `sound-effects`, khai báo cue trong `src/cues.ts`, kiểm bằng `node $R/rmx.mjs cues <tên>`;
`rmx.mjs render` tự chạy `sfx.mjs` (đọc `beats.json`) và trộn `music.wav` + `sfx.wav` về -14 LUFS (`--music-vol`,
`--sfx-vol`). Sửa đến khi `sound_report.md` hết cảnh báo, rồi nạp `motion-critique`.

**Canvas cũ:** nạp `sound-effects` và làm theo quy trình của nó với trang `<tên>.html` (`node $X/sfx.mjs <tên>.html` tự đọc
`out/<tên>/beats.json` để khớp hit/phách), sửa đến khi `sound_report.md` hết cảnh báo. Chạy lại `sfx.mjs` sau mỗi
lần hình, nhạc hoặc `beats.json` đổi. `render.mjs` sẽ trộn `music.wav` + `sfx.wav` (`--music-vol`, `--sfx-vol`)
và chuẩn hoá -14 LUFS. Sau đó nạp `motion-critique`.
