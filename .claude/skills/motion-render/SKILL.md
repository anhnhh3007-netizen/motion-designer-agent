---
name: motion-render
description: Chạy thử, render và giao video motion graphics canvas của Motion studio - render.mjs --dry tua mọi khung phụ để bắt lỗi, render 1080p60 H.264 có motion blur, trộn nhạc + SFX về -14 LUFS, check.mjs đo thời lượng/fps/LUFS/đỉnh âm, contact sheet cuối từ file đã mã hoá, rồi báo cáo giao video. Dùng sau khi vòng tự chấm (motion-critique) đã đạt 8+, khi người dùng muốn render lại hay xuất MP4 sau khi sửa.
---

# Chạy thử, render, kiểm tra, giao

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).
Không render bản đầy đủ khi vòng tự chấm (`motion-critique`) chưa đạt 8+ mọi tiêu chí.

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
- sáu điểm của vòng tự chấm cuối và mỗi vòng đã sửa gì;
- số đo cuối: thời lượng, độ phân giải, fps, LUFS, đỉnh âm, dung lượng;
- những gì chưa kiểm chứng; nói rõ âm thanh chỉ được kiểm tra bằng số đo chứ không nghe, vì bạn không nghe được;
- có voice over: model/giọng, credit đã dùng, độ dài lời gốc và trên timeline, mức nhạc/SFX đã trộn;
- các lệnh để render lại sau khi sửa: `node <tên>_music.mjs`, `python3 $S/beats.py …`, `node $X/sfx.mjs <tên>.html`,
  `node $S/render.mjs <tên>.html` (và `node $S/mix_vo.mjs <tên>` nếu có voice over).

## Bước tiếp
Người dùng muốn sửa: xem mục "Sửa một video đã có" của `motion-studio`.
