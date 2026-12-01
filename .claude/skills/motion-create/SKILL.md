---
name: motion-create
description: 'Bắt đầu một video motion graphics mới của Motion studio - hỏi brief (thời lượng, khổ hình, nơi đăng, phong cách, video mẫu, nội dung bắt buộc, nhạc, thương hiệu, voice over), gửi khung thời lượng trên lưới nhịp, viết kịch bản và bảng phân cảnh để người dùng duyệt, kiểm tra font headless, rồi dựng khung project (video mới: rmx.mjs init của motion-remotion; new_video.mjs chỉ cho video canvas cũ). Dùng khi người dùng muốn làm một video motion mới, kể cả khi brief chỉ có một câu; luôn chạy trước motion-remotion.'
---

# Tạo video mới: brief → khung thời lượng → kịch bản → font → dựng khung

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).
Các chặng 1a, 1b, 1c và 2a là **điểm dừng bắt buộc** (cách dừng: xem mục "Điểm dừng" của `motion-studio`).
Không viết cảnh, không viết nhạc, không chạy `rmx.mjs init` (hay `new_video.mjs` của canvas) trước khi qua hết.

## 1a. Hỏi lại thông tin cần thiết (điểm dừng)
Trước khi hỏi, đọc `~/.claude/skills/motion-taste/motion-taste.md` (gu của người dùng, xem mục "Gu của người dùng"
của `motion-studio`). Dùng nó làm phương án khuyên chọn: thời lượng mặc định theo "Yêu cầu trực tiếp", phong cách
hỏi người dùng chọn **`collage`, `vox` hay `map_explainer`** (các style đang bật trong `motion-styles/ACTIVE`, không có mặc định), và nói rõ
"theo gu đã học của bạn" khi đề xuất.
Luôn hỏi, kể cả khi brief chỉ một câu; không tự quyết thay người dùng. Bỏ qua câu nào người dùng đã trả
lời rõ. Mỗi câu kèm phương án bạn khuyên chọn để họ trả lời nhanh:
- **Thời lượng** video (ví dụ 15 s / 30 s / 45 s / 60 s).
- **Khổ hình và nơi đăng**: dọc 1080×1920 (TikTok, Reels, Shorts) hay ngang 1920×1080.
- **Phong cách** nếu có: phẳng tối giản, minh hoạ, kinetic typography, bản đồ hành trình…; giọng điệu. Chỉ có hai
  style đang bật (`collage`, `vox` hay `map_explainer`), người dùng chưa nêu thì hỏi chọn; **chọn `vox` thì hỏi thêm chế độ** (vox-08 flat cutout ·
  vox-09 archive screen · vox-10 bàn hồ sơ giấy · tự do; không có mặc định; `motion-styles/vox/rules.md` mục "Chế độ"; chọn
  tự do thì hỏi thêm mức trộn: ít · vừa · nhiều · tất cả),
  rồi sau khi duyệt kịch bản bốc bảng phong cách bằng `vox/scripts/vox_look.py` và gửi `look.md` + 1–2 khung thử
  (điểm dừng "xem trước khi dựng", `vox/recipe.md` §1); dựng theo thư mục của style đó trong skill
  `motion-styles` (`styles.py show <id>`; cần ảnh thì báo credit, chờ duyệt). Style người dùng chọn mà gu chấm thấp thì nói ra.
- **Video mẫu** hoặc ảnh tham khảo nếu có. Có thì ở chặng 1c làm theo skill `motion-reference`.
- **Nội dung bắt buộc**: thông tin, địa danh, số liệu, lời kêu gọi phải xuất hiện; chữ trên hình bằng ngôn ngữ nào.
- **Nhạc**: tự tổng hợp bằng code hay dùng bài người dùng đưa.
- **Thương hiệu** nếu có: màu, font, tên.
- **Voice over / phụ đề**: có không. Có thì nạp skill `motion-voiceover` và hỏi gộp luôn các câu của nó ở chặng này.
Thứ nào người dùng trả lời "tuỳ bạn" thì tự chọn như một designer và nói rõ đã chọn gì.

## 1b. Gửi khung thời lượng và chờ duyệt (điểm dừng)
Trước khi viết kịch bản chi tiết, gửi một bảng chia video thành các phần trên lưới nhịp: mốc thời gian (từ
giây – đến giây), số ô nhịp/phách, tên phần (hook, giới thiệu, từng ý chính, đoạn lắng, cao trào, kết/CTA),
mục đích của phần đó, và tổng thời lượng. Có voice over thì khung tính theo lời đọc (xem `motion-voiceover`).
Cách chia lưới: `motion-scenes`, file `references/craft.md` mục 1 (ở 120 BPM một phách 0,5 s, một ô nhịp 2 s).
**Dừng đến khi người dùng đồng ý**; họ đổi độ dài phần nào thì sửa bảng rồi gửi lại.

## 1c. Viết kịch bản và bảng phân cảnh, gửi và chờ duyệt (điểm dừng)
Kịch bản và phân cảnh phải theo gu. Ngay sau khi tạo folder project (dưới đây), ghép gu của video này:
`python3 ~/.claude/skills/motion-taste/scripts/taste.py brief <style> --mode "<chế độ>" --video ~/Downloads/<tên>`
→ `out/<tên>/taste-brief.md` (skill `motion-taste`, mục "Gu cho một video"). Nhịp cắt, kiểu hình, chữ, màu, chuyển
cảnh lấy từ file đó; chỗ hai rule trái nhau theo thứ tự ưu tiên ghi ở đầu file. Cuối `shotlist.md` thêm một mục ngắn
**"Theo gu"**: luật cứng và các rule Nên/Tránh đã áp dụng, chỗ "gu trong style khác gu chung" đã theo bên nào, và chỗ
brief của video này cố ý đi khác gu.
**Có video mẫu:** nạp `motion-reference` và làm theo nó; `style_guide.md` + `shotlist.md` của nó là bộ tài
liệu để duyệt ở chặng này, thay cho hai file dưới đây.

Tạo folder project trong `~/Downloads` (mục "Nơi đặt project" của `motion-studio`), rồi viết hai file trong
`out/<video>/docs/`:
- `kich_ban.md`: kịch bản theo từng phần của khung thời lượng — điều người xem thấy và hiểu, **nguyên văn mọi
  chữ sẽ lên màn hình**, lời đọc nếu có.
- `shotlist.md`: bảng phân cảnh trên lưới nhịp — khoảng thời gian, tên cảnh, hình ảnh trên màn hình, chữ trên
  màn hình, một kỹ thuật cảnh đó khoe, màu nền, cách chuyển sang cảnh sau, âm thanh dự kiến.

Có voice over: lời đọc làm theo `motion-voiceover` (kịch bản lời gắn thẻ cảm xúc, bảng đường cong cảm xúc);
cột "Lời đọc" của `kich_ban.md` được **tạo tự động** từ `kich_ban_loi_doc.txt` bằng `kich-ban-loi-doc/scripts/sync_loi.py`
(không chép tay; sửa lời chỉ sửa file .txt rồi chạy lại script), mỗi cảnh trong `shotlist.md` ghi cụm lời kích hoạt trích
đúng từng chữ, và `sync_loi.py --check` phải sạch trước khi gửi duyệt.

Đọc `motion-scenes/references/craft.md` (khung thời gian, từ vựng chuyển động, ý tưởng chuyển cảnh, ý tưởng
cảnh) trước khi viết. Lên kế hoạch:
- màu để hai cảnh liền nhau khác nhau (trừ khi video là một cú máy liền hay có một nền xuyên suốt);
- ít nhất một match cut;
- một đoạn lắng trước cao trào;
- cảnh kết gọi lại cảnh mở đầu;
- hook trong 2 giây đầu.
Số liệu thực tế (khoảng cách, độ cao, tên địa danh) mà bạn không chắc thì đánh dấu "cần kiểm tra" trong kịch
bản. Gửi cả hai file kèm tóm tắt bảng phân cảnh ngay trong tin nhắn, và **dừng đến khi người dùng nói OK**.
Họ sửa gì thì cập nhật cả hai file, gửi lại, rồi mới sang bước 2.

Nếu chủ đề là một thương hiệu hay sản phẩm có thật: dùng tên, bảng màu và từ vựng của nó, nhưng không vẽ
lại logo hay nhãn hiệu; nói với người dùng video hợp làm portfolio, còn dùng làm quảng cáo thì nên kiểm tra trước.

## 2a. Hỏi font (điểm dừng)
Chỉ sau khi người dùng đã duyệt chặng 1c, và **trước khi chạy `rmx.mjs init`** (hay `new_video.mjs`). Luôn hỏi, kể cả khi brief đã
nêu font (khi đó hỏi để xác nhận).
1. Kiểm tra font nào hiển thị được, từ thư mục project:
   `node $S/fontcheck.mjs` (danh sách font thường gặp) hoặc `node $S/fontcheck.mjs "Tên font A" "Tên font B"`
   (font của brief / style guide). Chuỗi mẫu có dấu tiếng Việt; thêm `--text "<chữ thật trên màn hình>"` để
   kiểm đúng chữ của video. Trình render chỉ thấy font đã cài trên máy.
2. Hỏi người dùng hai câu: **font tiêu đề** và **font giao diện/phụ đề**. Mỗi câu đưa 2–3 phương án **chỉ lấy
   từ các dòng OK**, kèm lý do hợp phong cách. Phương án khuyên chọn đứng đầu. Font người dùng muốn mà báo THIẾU: nói rõ cần cài font đó vào máy (cài là điểm dừng), hoặc chọn font thay thế gần nhất.
3. **Dừng đến khi người dùng chọn.** Ghi font đã chọn vào đầu `kich_ban.md` (dòng "Font").

## 2b. Dựng khung
Trong folder project ở `~/Downloads`.

**Video mới (Remotion, mặc định):** `$R` = `~/.claude/skills/motion-remotion/scripts`.
1. `node $R/rmx.mjs init <tên> --w 1920 --h 1080 --fps 60 --dur <giây> --bpm <bpm>` (khổ dọc: `--w 1080 --h 1920`)
   → project Remotion tối thiểu, `<tên>_music.mjs`, `out/<tên>/{assets,audio,docs}`.
2. Không có token mẫu: bảng màu và hai font đã chọn ở 2a lấy từ `kich_ban.md` / `style_guide.md`, khai báo một lần
   trong code cảnh (xem `motion-remotion`).

**Video canvas cũ** (chỉ khi sửa video đã làm bằng canvas):
1. `node $S/new_video.mjs <tên> --title "<Tiêu đề>" --dur <giây> --bpm <bpm>` → `<tên>.html`, `<tên>_music.mjs`, `out/<tên>/`.
2. Khổ dọc: đổi `W, H` và `width/height` của canvas trong `<tên>.html` thành 1080×1920.
3. Thay các token của mẫu (`BG`, `INK`, `ACC`, `MUTED`) bằng bảng màu của brief (hoặc của style guide nếu có), và `DISPLAY`, `UI` bằng **đúng hai font người dùng đã chọn ở 2a**.

## Bước tiếp
Nạp `motion-remotion` để viết các cảnh (video canvas cũ: `motion-scenes`).
