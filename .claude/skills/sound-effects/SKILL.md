---
name: sound-effects
description: Tạo tiếng hiệu ứng (SFX) hợp với hình cho video, tổng hợp hoàn toàn bằng code - xem khung hình để biết lúc nào, ở đâu, vật to hay nhỏ, chuyển động hướng nào, rồi chọn tiếng trong thư viện 12 tiếng (click, pop, land, whoosh, swipe, tick, count, toggle, stamp, shimmer, rise, thump), đặt trái/phải theo vị trí, cao độ theo cỡ vật, độ dài theo chuyển động, khớp nhịp nhạc nếu có, rồi kiểm tra hình ↔ tiếng (vô cớ, bỏ sót, lệch bên, sai thứ bậc, quá dày). Dùng khi người dùng muốn thêm, sửa hay làm hợp lý tiếng hiệu ứng cho video (sound effects, SFX, sound design, foley, UI sounds, whoosh, click, "thêm tiếng cho video", "tiếng không khớp hình"), cho trang motion graphics bằng code hoặc bất kỳ file MP4 nào; cũng dùng khi cần thiết kế một tiếng mới bằng code. Không dùng để soạn nhạc nền hay lồng tiếng giọng nói.
---

# Sound effects: tiếng hợp với hình

Skill này làm tiếng hiệu ứng (SFX) cho video, **tổng hợp hoàn toàn bằng code**: không tải tiếng từ mạng, mỗi
lần chạy ra đúng cùng một kết quả. Trả lời người dùng bằng ngôn ngữ của họ.

## Nguyên tắc
**Mỗi tiếng phải có một nguyên nhân nhìn thấy trên hình, và mỗi chuyển động quan trọng phải có tiếng hoặc được
cố ý để im.** Một tiếng sai còn tệ hơn không có tiếng.
- Tiếng ở đúng chỗ vật: vật bên trái → loa trái; vật lia phải→trái → tiếng chạy phải→trái.
- Tiếng đúng cỡ vật: vật nhỏ → cao và nhỏ; vật to → trầm và to hơn.
- Tiếng đúng thời gian: whoosh dài bằng chuyển động và **kết thúc đúng lúc vật dừng**; pop đúng lúc vật bật ra.
- Thứ bậc độ to: `thump > stamp > land > whoosh > pop > rise > toggle > swipe > click > shimmer > count > tick`.
  Tiếng nền không lấn tiếng chính. Whoosh giữ mềm (tối, vào/ra êm), không chói.
- Không quá 4 tiếng trong 1 giây (không tính tick/count).
- Có nhạc thì khớp nhịp: thay đổi trạng thái trên beat, logo/CTA trên phách mạnh (downbeat), SFX trên hit.

## Công cụ
Script trong `scripts/` của skill này (bên dưới `$X` = `<thư mục gốc của skill>/scripts`; skill cài ở mức người dùng
nên là `~/.claude/skills/sound-effects/scripts`). Chạy **từ thư mục gốc của project**. Cần `ffmpeg-static`
(mọi trường hợp) và `playwright` (khi làm cho trang canvas): `npm i -D ffmpeg-static playwright` (hỏi trước khi cài).
**Trước khi bắt đầu**, chạy `bash ~/.claude/skills/motion-studio/scripts/check_env.sh` (chỉ đọc). Có dòng THIẾU thì
dừng lại, báo người dùng thiếu gì, để làm gì, lệnh cài, và hỏi có muốn cài không; không tự cài khi chưa được đồng ý.

| Lệnh | Việc làm |
|---|---|
| `node $X/sfx.mjs <trang.html>` | trang canvas có `window.seek(t)`: đọc `window.CUES`, `window.SOUNDS`, xem hình, tạo SFX |
| `node $X/sfx.mjs <video.mp4> [--cues c.json] --mux` | video bất kỳ: xem khung hình bằng ffmpeg, tạo SFX, trộn với tiếng gốc → `<tên>_sfx.mp4` |
| `node $X/sfx.mjs --cues c.json --dur 15` | chỉ tổng hợp từ cue có sẵn |

**Video Remotion của Motion studio:** cue khai báo trong `src/cues.ts` (cùng định dạng `window.CUES`, mỗi cue có
`cause`, mốc lấy từ `wordAt` / `vo` / `onBeat`), kiểm bằng `node ~/.claude/skills/motion-remotion/scripts/rmx.mjs cues <tên>`
(→ `out/<tên>/cues_decl.json`). Không chạy `sfx.mjs` tay: `rmx.mjs render` tự gọi
`sfx.mjs silent.mp4 --cues cues_decl.json --beats beats.json` rồi trộn. Ở dưới, "`window.CUES` của trang" nghĩa là
`src/cues.ts` với video Remotion.

Tuỳ chọn: `--name`, `--out <thư mục>` (mặc định `out/<tên>`), `--beats <beats.json>` (mặc định
`<out>/beats.json` nếu có), `--sounds <sounds.json>`, `--no-auto`, `--whoosh 0.7` (nhỏ cả lớp whoosh),
`--sfx-vol`, `--orig-vol`. Kết quả: `cues.json` (mỗi cue có `why`), `audio/sfx.wav`, `sound_report.md`.

Các file: `sounds.mjs` (thư viện + bộ máy công thức tiếng), `autosound.mjs` (xem hình → sự kiện → tiếng),
`soundcheck.mjs` (kiểm tra hình ↔ tiếng), `sfx.mjs` (lệnh chính).

## Quy trình
1. **Liệt kê sự kiện hình.** Xem video/contact sheet: mọi lúc có thứ bật ra, đáp xuống, lia, chuyển cảnh, con
   trỏ bấm, chữ tự gõ, số chạy, công tắc, đóng dấu, loá sáng, logo, CTA.
2. **Khai báo cue có nghĩa.** Những thứ máy không tự hiểu (click, tick, count, toggle, stamp, shimmer, rise, thump
   ở logo) ghi vào `window.CUES` của trang hoặc file `cues.json`: `{ t, type, ... }`. Chỉ cần lúc nào + loại tiếng;
   thông số để máy điền. Cue cố ý không thấy trên lưới (cú bấm chuột nhỏ) ghi thêm `cause`.
   Chọn tiếng theo bảng trong `references/library.md` mục 1.
3. **Không có tiếng nào hợp?** Theo thứ tự: tự thiết kế công thức mới (`library.md` mục 4–5, dựa trên tính chất vật
   lý của vật: nặng/nhẹ, cứng/mềm, lỏng, ánh sáng, to/nhỏ, nhanh/chậm) → file của người dùng (`type: 'file'`) →
   im lặng có chủ đích (`type: 'silence'`, ghi `why`). Không tự tải tiếng từ mạng.
4. **Chạy `sfx.mjs`.** Nó tua hình ở 30 fps trên lưới 64×36 ô, bắt "điểm khởi" chuyển động (cắt cảnh, khối lớn
   quét/lia → whoosh, vật bật ra → pop, rơi rồi dừng → land, vật nhỏ trượt → swipe, khối lớn đổi đột ngột trên phách
   mạnh → thump), điền `pan`, `panFrom/panTo`, `pitch`, `vol`, `len`, `bright` theo hình, thêm tiếng cho sự kiện
   chưa có cue (cue khai báo luôn thắng), rồi khớp hit/phách nếu có `beats.json`.
5. **Đọc `sound_report.md`** (bảng thời điểm / tiếng / sự kiện trên hình / độ to / vị trí / lý do) và sửa đến khi
   hết cảnh báo: vô cớ, bỏ sót, lệch bên, sai thứ bậc, quá dày. Chạy lại bước 4.
6. **Giao:** với video Remotion và trang canvas, file `audio/sfx.wav` được trình render trộn cùng nhạc; với video, `--mux` cho ra
   `<tên>_sfx.mp4` ở −14 LUFS. Gửi kèm bảng hình ↔ tiếng. Nói rõ đã kiểm tra bằng số đo và thời điểm, **chưa nghe
   thử** (Claude không nghe được), và mời người dùng chỉ ra tiếng nào chưa hợp để chỉnh.

## Bước tiếp (khi chạy trong quy trình Motion studio)
Đây là bước sau `motion-audio` (hoặc bước 7 của `motion-voiceover`). Khi `sound_report.md` hết cảnh báo, nạp
`motion-critique`. Dùng riêng cho một file MP4 bất kỳ thì giao như bước 6 ở trên là xong.

## Giới hạn
- Máy chỉ "thấy" chuyển động, không hiểu nghĩa: cú bấm, gõ chữ, số chạy phải khai báo.
- Vật rất nhỏ (con trỏ nhỏ, nút phóng nhẹ) có thể không thấy trên lưới 64×36: khai báo kèm `cause`.
- Video quay thật nhiều chuyển động nền (máy quay rung, lá cây) sẽ ra nhiều sự kiện nhỏ: nâng ngưỡng bằng cách
  khai báo `silence` cho đoạn đó hoặc dùng `--no-auto` với cue khai báo đầy đủ.
