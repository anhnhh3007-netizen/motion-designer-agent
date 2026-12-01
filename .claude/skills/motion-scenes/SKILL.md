---
name: motion-scenes
description: 'Viết các cảnh của một video motion graphics canvas theo Motion studio rules - mỗi cảnh là hàm S(u) của thời gian cục bộ, mọi mốc viết theo lưới nhịp (beat/down/hit), dùng các hàm có sẵn của template (spring, track, rng, riseWord, typeLine…), khai báo window.CUES cho tiếng hiệu ứng, kèm từ vựng chuyển động, ý tưởng chuyển cảnh, quy tắc chữ và các lỗi đã gặp. Chỉ dùng cho video canvas cũ (có <tên>.html với window.seek): sửa hình của video đó. Video mới dựng bằng Remotion qua motion-remotion, không dùng skill này (file references/craft.md vẫn là tài liệu tham khảo chung về nhịp và chuyển động).'
---

# Viết các cảnh

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).
Chỉ làm sau khi người dùng đã duyệt kịch bản và phân cảnh (`motion-create` 1c, hoặc `motion-reference`).
Đọc `references/craft.md` trước khi viết cảnh: khung thời gian, từ vựng chuyển động, chuyển cảnh, ý tưởng
cảnh, chữ, và **mục 7: những lỗi đã gặp**.

## Cấu trúc cảnh
- Mỗi cảnh là `S(u)` với `u` = giây tính từ đầu cảnh; `SCENES` gán khoảng thời gian cho từng cảnh.
- **Viết mọi mốc thời gian theo nhịp**, không theo giây cố định: `beat(n)` cho thay đổi trạng thái,
  `down(m)` cho khoảnh khắc lớn (logo, CTA), `hit(t)` cho tiếng nhấn. Trang nạp `out/<tên>/beats.js`
  (do `motion-audio` tạo); khi chưa có file, các hàm này dùng lưới đều theo BPM, nên hình vẫn chạy được
  trước khi có nhạc.
- Có voice over: mốc cảnh lấy từ `window.VO` theo `motion-voiceover`, không theo lưới đều.
- Dùng các hàm có sẵn trong mẫu: `spring`, `track`, `rng`, `mix`, `rr` (hình bo góc an toàn khi lò xo
  vượt), `riseWord`, `typeLine`, `pulse`.
- Dữ liệu cố định nặng (đám điểm, chữ lấy mẫu) dựng một lần, lười (lazy), không bao giờ từ `t`.
- Giữ trang trong một file, dưới khoảng 600 dòng nếu được.

## Khai báo tiếng cho skill `sound-effects`
Khai báo `window.CUES` cho mọi sự kiện cần tiếng: click mỗi lần con trỏ nhấn, whoosh mỗi lần khối chứa biến
hình/chuyển cảnh, thump ở logo/CTA, pop khi phần tử bật ra. Chỉ cần **lúc nào + loại tiếng**; `sfx.mjs` tự
xem hình để điền vị trí, cao độ, độ to, độ dài. Cue cố ý không thấy trên hình (cú bấm chuột nhỏ) ghi thêm `cause`.

## Kiểm tra nhanh trong lúc viết
- Mở contact sheet sớm (`node $S/contact.mjs <tên>.html`) để thấy cảnh, đừng viết mù đến cuối.
- Mọi điểm cắt: strip tại cut-0.05, cut-0.02, cut, cut+0.02 để không khung nào trống.
- Bán kính/kích thước lấy từ lò xo bọc trong `Math.max(0, …)`; `render.mjs --dry` bắt phần còn sót.

## Gửi khung chính để người dùng kiểm tra (điểm dừng)
Khi mọi cảnh đã dựng xong, **trước khi làm nhạc**:
1. Tự xem trước: `node $S/contact.mjs <tên>.html` (mỗi phách một khung) và một strip qua các điểm cắt; sửa lỗi
   hiển nhiên (khung trống, chữ tràn khung, vật hỏng) trước khi gửi.
2. Chụp **khung chính**: mỗi cảnh một khung ở khoảnh khắc đầy đủ nhất của cảnh (chữ đã hiện hết, vật đã vào vị
   trí), dùng `node $S/contact.mjs <tên>.html --times <t1,t2,…> --out khung_chinh`. Thời điểm lấy từ `SCENES`.
3. Gửi người dùng:
   - đường dẫn đầy đủ `out/<tên>/khung_chinh.png` và `out/<tên>/contact.png`;
   - bảng ngắn: cảnh, thời điểm khung chính, điều cần để ý (bố cục, màu, chữ, chuyển cảnh);
   - cách xem chuyển động thật: mở `<đường dẫn đầy đủ>/<tên>.html` bằng trình duyệt (trang tự chạy lặp, chưa có tiếng);
   - câu hỏi: duyệt để làm nhạc tiếp, hay cần sửa cảnh nào.
4. **Dừng đến khi người dùng nói tiếp tục.** Họ yêu cầu sửa thì sửa theo skill này, chụp lại khung chính
   (`--out khung_chinh_v2`), gửi lại và dừng tiếp.

## Bước tiếp
Chỉ sau khi người dùng đã duyệt khung chính:
- Không có voice over: nạp `motion-audio` (nhạc → đo nhịp → căn lại hình).
- Có voice over: tiếp tục theo `motion-voiceover` mục "Quy trình".
