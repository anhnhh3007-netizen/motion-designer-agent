---
name: motion-remotion
description: Engine dựng hình của Motion studio cho mọi video MỚI - dựng cảnh bằng Remotion (React, useCurrentFrame) theo các skill Remotion chính thức (tài liệu ở ~/.motion-studio/remotion-docs), nhưng giữ nguyên quy trình và điểm dừng của studio - project trong folder video, mốc hình theo giờ từng từ (vo.json / transcript.json) và nhịp (beats.json) qua rmx.mjs sync, contact sheet để tự chấm (rmx.mjs contact), render không tiếng rồi SFX + trộn giọng/nhạc -14 LUFS bằng script của studio (rmx.mjs render). Dùng thay cho motion-scenes / new_video.mjs / contact.mjs / render.mjs khi làm video mới, hoặc khi sửa một video đã làm bằng Remotion.
---

# Motion studio × Remotion

Video mới của studio **luôn dựng bằng Remotion**. Canvas (`motion-scenes`, `template.html`, `render.mjs`) chỉ còn dùng
để sửa video cũ đã làm bằng canvas. Mọi thứ khác của studio giữ nguyên: brief, transcript, nghiên cứu, style guide,
storyboard, font, ảnh sinh, voice over, nhạc, SFX, tự chấm 8+, **mọi điểm dừng**.

- `$R` = `~/.claude/skills/motion-remotion/scripts`, `$S` = `~/.claude/skills/motion-studio/scripts`,
  `$X` = `~/.claude/skills/sound-effects/scripts`
- `$D` = `~/.motion-studio/remotion-docs`: **tài liệu Remotion chính thức** (bản 4.0.544, khớp thư viện).
  Đọc file trong `$D` bằng Read. Không dựa vào trí nhớ về API Remotion. Plugin `remotion:*` đang cài là bản cũ hơn
  (4.0.528): chỉ dùng khi `$D` không có.
- Thư viện dùng chung: `~/.motion-studio/remotion_lib/node_modules` (Remotion 4.0.544 + transitions, media,
  captions, google-fonts, shapes, effects, motion-blur…; danh sách trong `remotion_lib/package.json`). `rmx.mjs init`
  nối `node_modules` của project mới vào đó (symlink), không cài gì. Mất thư viện thì dựng lại bằng
  `cd ~/.motion-studio/remotion_lib && npm i` (điểm dừng: tải ~1 GB).
- Không dùng lại cảnh / thành phần thiết kế của video Remotion cũ (`~/Downloads/Remotion/lich-su-hoi-hoa`: BrushWipe,
  Grain, SceneTitle…).

## Điều chỉnh các skill Remotion cho đúng quy trình studio
Skill Remotion được viết để "nhận ý tưởng → làm luôn". Ở đây chúng chỉ là **tài liệu kỹ thuật cho bước dựng cảnh**,
được dùng **sau khi** style guide + storyboard và font đã được duyệt. Cụ thể:

| Skill Remotion bảo | Ở studio làm thế này |
|---|---|
| `npx create-video`, `npm i`, scaffold project | `node $R/rmx.mjs init <tên>` (không cài gì) |
| `npx remotion add <gói>` / cài gói mới | **Điểm dừng**: hỏi người dùng, rồi `cd ~/.motion-studio/remotion_lib && npm i --save-exact @remotion/<gói>@4.0.544` |
| Đặt `<Audio>` nhạc / giọng trong composition | Không. Render luôn `--muted`; tiếng do studio trộn (`rmx.mjs render`). `StudioAudio` chỉ phát khi xem trong Studio |
| Tự mở Remotion Studio | Chỉ ở điểm dừng khung chính, chạy nền `npx remotion studio --no-open`, đưa URL cho người dùng |
| Tự tạo `public/` | `public/assets` → `out/<tên>/assets`, `public/audio` → `out/<tên>/audio` (đã nối sẵn) |
| Tailwind, template SaaS, Lambda | Không dùng |

## Quy tắc dựng cảnh (hợp đồng render của studio, viết bằng Remotion)
Gu của video nằm ở `out/<tên>/taste-brief.md` (tạo ở `motion-create` 1c; thiếu thì chạy `taste.py brief`, skill
`motion-taste`). Đọc nó cùng `style_guide.md` trước khi viết cảnh: màu, chữ, chuyển cảnh, chuyển động, chất liệu lấy từ
đó trước, rồi mới tới mặc định của style.

Trước khi viết cảnh, đọc: `$D/remotion-markup/SKILL.md` (quy tắc chung), rồi theo nhu cầu của storyboard:

| Cần | Đọc |
|---|---|
| Nhiều cảnh, Sequence, thời gian | `multi-scene-video.md`, `sequencing.md`, `timing.md`, `timing-props.md` (trong `$D/remotion-markup/`) |
| Chuyển cảnh | `transitions.md` |
| Motion blur (chuyển động nhanh) | `motion-blur.md`: `<HtmlInCanvasMotionBlur>` bọc quanh vật chuyển động |
| Chữ: đo, xuống dòng, nhấn | `measuring-text.md`, `text-highlights.md`, `local-fonts.md`, `google-fonts.md` |
| Ảnh, video, GIF, Lottie, 3D | `images.md`, `embedding-videos.md`, `gifs.md`, `lottie.md`, `3d.md` |
| Màu, hiệu ứng, light leak | `color-correction.md`, `effects.md`, `light-leaks.md` |
| Phụ đề theo lời | `$D/remotion-captions/display-captions.md` |
| Bản đồ, đường bay | `$D/remotion-maps/SKILL.md` |

Bắt buộc:
- **Hàm thuần của khung:** mọi chuyển động tính từ `useCurrentFrame()` (`interpolate`, `spring`, `Easing`). Không CSS
  `transition` / `animation`, không `setTimeout`, không `useState` / `useEffect` để điều khiển thời gian, không
  `Math.random()` (dùng `random(seed)` của `remotion`).
- **Tính theo GIÂY:** dùng `useT()` / `useSec()` của `src/time.ts`, không viết số khung tay. Bản nháp render 30 fps,
  bản cuối 60 fps, cùng một code.
- **Mốc hình khớp lời:** `wordAt("từ", dựPhòng)`, `vo("key", dựPhòng)` (từ `vo.json`), `onBeat(t)` (từ `beats.json`).
  Thay đổi trạng thái rơi vào đầu từ / cụm từ tương ứng. Sửa lời → `rmx.mjs sync` → mọi mốc tự đi theo.
- **SFX khai báo trong `src/cues.ts`** (cùng định dạng `window.CUES`, mỗi cue có `cause`), mốc lấy từ cùng hàm trên.
- Cảnh đặt trong `src/scenes/`, xếp trong `src/Video.tsx`. Không có màu, font hay bố cục mặc định nào: tất cả lấy từ
  `style_guide.md`. Các luật hình của studio vẫn áp dụng (cấm lối mặc định, một font tiêu đề + một font giao diện,
  2–4 giây có điều mới).
- Ảnh sinh nằm trong `out/<tên>/assets/` → `staticFile("assets/<file>")` với `<Img>`.

## Lệnh, theo bước của agent `creative-director`

| Bước | Lệnh (chạy từ `~/Downloads/<tên-video>/`) |
|---|---|
| 0. Kiểm tra máy | `bash $S/check_env.sh`, thêm `ls ~/.motion-studio/remotion_lib/node_modules/@remotion/cli $D >/dev/null` (thiếu thì điểm dừng) |
| 6. Font → dựng khung | `node $S/fontcheck.mjs "Font A" "Font B" --text "chữ có dấu"`, rồi `node $R/rmx.mjs init <tên> --w 1920 --h 1080 --fps 60 --dur <giây>` |
| 2 / 9. Có lời, có nhạc | sau `vo_place.py` / `transcript.json` / `beats.py`: `node $R/rmx.mjs sync <tên>` (cập nhật `src/timing.gen.ts` và thời lượng). Giọng tạo bằng ElevenLabs: `transcript.json` tính theo giây của `vo_goc.wav`, `sync` tự dời từng từ theo cụm trong `vo.json`; transcript chép từ chính `vo.wav` thì thêm `--no-remap` |
| 2. Audio của người dùng | audio là timeline gốc: chuyển nguyên file (không cắt, không đổi tốc độ) thành `out/<tên>/audio/vo.wav`; `out/<tên>/transcript.json` = mảng `{text, start, end}` (giây) → `sync` lấy mốc từ đó, thời lượng = độ dài `vo.wav` + 0,5 s |
| 8. Khung chính (điểm dừng) | `node $R/rmx.mjs contact <tên> --times <mốc các shot chính>` → mở `out/<tên>/review/strip.png` bằng Read; tuỳ chọn Studio chạy nền `npx remotion studio --no-open` |
| 9. SFX | viết `src/cues.ts`; `node $R/rmx.mjs cues <tên>` để kiểm tra; SFX được tạo trong lúc render |
| 10. Bản nháp | `node $R/rmx.mjs render <tên> --draft 2>&1 \| grep -v "Rendered\|Encoded"` → `out/<tên>/review/<tên>_nhap.mp4`, rồi `node $R/rmx.mjs contact <tên> --video out/<tên>/review/<tên>_nhap.mp4 --out contact_nhap` |
| 11. Tự chấm (`motion-critique`) | thay `contact.mjs` bằng: `rmx.mjs contact <tên>` (mỗi phách), `--times <cut-0.05,cut+0.02,…>`, `--phone`. Mở mọi ảnh bằng Read. Đọc `out/<tên>/sound_report.md` |
| 12. Bản cuối (`motion-render`) | `node $R/rmx.mjs render <tên> 2>&1 \| grep -v "Rendered\|Encoded"` (chạy nền, 60 fps) → `out/<tên>/review/<tên>.mp4`; contact cuối bằng `--video`. Có voice over: `--vo-vol`, `--music-vol`, `--sfx-vol`, `--lufs` chuyển nguyên cho `mix_vo.mjs` |

`rmx.mjs render` làm: Remotion render `--muted` → `silent.mp4` → `src/cues.ts` → `sfx.mjs` (cue khai báo +
cue tự động từ chuyển động; `--no-auto` để tắt) → có `audio/vo.wav` thì `mix_vo.mjs`, không thì nhạc + SFX về
-14 LUFS → `check.mjs`. Không cần `render.mjs --dry`: lỗi code hiện ngay ở lệnh `contact` hoặc khi bundle.

## Gọn folder
- Mọi sheet của `rmx.mjs contact` (contact / strip / phone) nằm trong `out/<tên>/review/`; đặt `--out <tên>_r<N>` cho mỗi vòng.
  Đổi phong cách hay làm lại lớn thì gom sheet cũ vào `review/<n>_<tên-giai-đoạn>/` trước khi chụp vòng mới.
- Video kết quả cũng nằm trong `review/`: bản cuối `<tên>.mp4`, bản nháp `<tên>_nhap.mp4`, `silent.mp4` (rmx.mjs tự chuyển
  sau khi trộn + `check.mjs`). Bản nháp hết dùng sau khi có bản cuối: hỏi người dùng trước khi xoá.
- Giữ ở gốc `out/<tên>/` (script đọc đúng chỗ): `transcript.json`, `vo.json`, `beats.json`, `beats.js`, `cues_decl.json`, `cues.json`.

## Lỗi hay gặp
- `remotion render lỗi` khi bundle: lỗi TypeScript / import. Đọc dòng lỗi, sửa, chạy lại `contact` trên 1 khung.
- Chữ sai font ở khung đầu: font chưa nạp. Font hệ thống: kiểm bằng `fontcheck.mjs`; font tải về: đặt trong
  `out/<tên>/assets/fonts/` và nạp theo `local-fonts.md` (có `delayRender`), hoặc `@remotion/google-fonts`.
- Motion blur làm render chậm: giữ `samples` 8 cho bản cuối, có thể giảm cho bản nháp; chỉ bọc vật chuyển động nhanh.
- Thời lượng sai: `src/film.json` là nguồn duy nhất (`dur`); có voice over thì `sync` lấy từ `VO.end`.
- Giấy phép Remotion: miễn phí cho cá nhân và công ty ≤ 3 người; video cho công ty lớn hơn cần license (`$D/remotion-license`).

## Bước tiếp
Sau `rmx.mjs init`: viết cảnh theo storyboard → gửi khung chính (điểm dừng) → âm thanh (`motion-voiceover` hoặc
`motion-audio`, rồi `sound-effects` qua `src/cues.ts`) → bản nháp → `motion-critique` (dùng lệnh `rmx.mjs contact`)
→ bản cuối và giao theo mục "Giao video" của `motion-render`.
