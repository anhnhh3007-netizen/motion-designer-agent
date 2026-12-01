---
name: motion-render
description: Chạy thử, render và giao video motion graphics của Motion studio - video Remotion (mọi video mới) bằng rmx.mjs render (bản nháp --draft 30 fps, bản cuối 1080p60, tự SFX + trộn + check.mjs, kết quả trong out/<tên>/review/); video canvas cũ bằng render.mjs --dry rồi render 1080p60 H.264 có motion blur, trộn nhạc + SFX về -14 LUFS, check.mjs đo thời lượng/fps/LUFS/đỉnh âm, contact sheet cuối từ file đã mã hoá, rồi báo cáo giao video. Dùng sau khi vòng tự chấm (motion-critique) đã đạt 8+, khi người dùng muốn render lại hay xuất MP4 sau khi sửa.
---

# Chạy thử, render, kiểm tra, giao

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).
Không render bản đầy đủ khi vòng tự chấm (`motion-critique`) chưa đạt 8+ mọi tiêu chí.

## 0. Video Remotion (mọi video mới)
`$R` = `~/.claude/skills/motion-remotion/scripts`. Không cần bước chạy thử: lỗi code hiện ngay ở `rmx.mjs contact` hoặc lúc bundle.
- Bản nháp: `node $R/rmx.mjs render <tên> --draft` → `out/<tên>/review/<tên>_nhap.mp4`.
- Bản cuối (chạy nền): `node $R/rmx.mjs render <tên>` → `out/<tên>/review/<tên>.mp4`. Nó tự làm: render `--muted`,
  `sfx.mjs` theo `src/cues.ts`, trộn (có `audio/vo.wav` thì `mix_vo.mjs`, không thì nhạc + SFX về -14 LUFS),
  `check.mjs`. Mức âm: `--music-vol`, `--sfx-vol` (có voice over thêm `--vo-vol`, `--lufs`).
- Contact cuối từ chính file đã mã hoá: `node $R/rmx.mjs contact <tên> --video out/<tên>/review/<tên>.mp4 --out contact_final`,
  mở bằng Read và xem. Rồi sang mục 4.

Mục 1–3 dưới đây chỉ cho video canvas cũ.

## 1. Chạy thử
`node $S/render.mjs <tên>.html --dry`: tua toàn bộ 60 fps × 2 khung phụ, mất chưa đến một phút và bắt được
lỗi mà contact sheet bỏ sót (ví dụ bán kính âm do lò xo vượt đích). Có lỗi thì sửa theo `motion-scenes` rồi chạy lại.

## 2. Render
`node $S/render.mjs <tên>.html` ở **chế độ ngầm** (khoảng 4–6 phút cho 15 s ở 1080p60 với `--sub 2`).
Nó tạo `out/<tên>/silent.mp4`, trộn `audio/music.wav` + `audio/sfx.wav` (chỉnh bằng `--music-vol`, `--sfx-vol`),
chuẩn hoá -14 LUFS ra `out/<tên>/<tên>.mp4`, rồi tự chạy `check.mjs`.
Có voice over: sau bước này chạy `node $S/mix_vo.mjs <tên>` (xem `motion-voiceover`).

## 3. Kiểm tra
- Kết quả `check.mjs`: thời lượng, 60 fps, -14 LUFS ±1, đỉnh âm, không câm.
- Contact sheet cuối từ chính file đã mã hoá, mở bằng Read và xem:
  `$FF -i out/<v>/<v>.mp4 -vf "select='not(mod(n\,45))',scale=480:-1,tile=6x4" -frames:v 1 out/<v>/contact_final.png`
  (đường dẫn `$FF`: `node -e "import('ffmpeg-static').then(m=>console.log(m.default))"`).

## 4. Giao video
Gửi đường dẫn MP4. Báo cáo (bằng ngôn ngữ của người dùng) gồm:
- bảng shot list (thời gian, cảnh, kỹ thuật);
- điểm 7 tiêu chí của vòng tự chấm cuối (thêm tiêu chí "đúng style guide" khi có `style_guide.md`) và mỗi vòng đã sửa gì;
- số đo cuối: thời lượng, độ phân giải, fps, LUFS, đỉnh âm, dung lượng;
- những gì chưa kiểm chứng; nói rõ âm thanh chỉ được kiểm tra bằng số đo chứ không nghe, vì bạn không nghe được;
- có voice over: model/giọng, credit đã dùng, độ dài lời gốc và trên timeline, mức nhạc/SFX đã trộn;
- các lệnh để render lại sau khi sửa: Remotion: `node <tên>_music.mjs`, `python3 $S/beats.py …`,
  `node $R/rmx.mjs sync <tên>`, `node $R/rmx.mjs render <tên>`; canvas: `node <tên>_music.mjs`, `python3 $S/beats.py …`,
  `node $X/sfx.mjs <tên>.html`, `node $S/render.mjs <tên>.html` (và `node $S/mix_vo.mjs <tên>` nếu có voice over).

## 5. Đưa video lên trang chấm (thu điểm cho gu)
Sau khi giao, đưa video lên trang Motion Taste để người dùng chấm như một mẫu (Rất thích → Không bao giờ, Thích/Không
thích từng phần). Điểm này là bằng chứng trọng số cao nhất của gu. Làm theo skill `motion-taste`, mục "Chấm video Claude
làm": `taste.py own-new` → điền "đã làm gì" cho từng phần → `taste.py own-export` → đăng trang + ghi database → báo người
dùng. Vòng mẫu đang dở thì hỏi trước. Khi người dùng chấm xong: `taste.py own-import`, viết bài học, hỏi ghi Giữ/Sửa vào
luật của style.

## Bước tiếp
Người dùng muốn sửa: xem mục "Sửa một video đã có" của `motion-studio`.
