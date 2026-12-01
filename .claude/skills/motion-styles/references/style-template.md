# <id> · <Tên style>

> Một hai câu: style là chất liệu gì và nó làm gì trên màn hình. Không có câu chuyện, không có tên video.
>
> Tham chiếu (chỉ học ngữ pháp, không chép nhân vật, bố cục, font hay nhạc, không nêu tên trong video): <tác phẩm /
> truyền thống> (<học gì>). Gu riêng của người dùng: <mẫu đã chấm cao, mã r#s#>.
>
> File này giữ **những gì đúng với mọi video theo style này**. Luật đã duyệt và gu học từ ref nằm ở `rules.md` và xếp
> trên file này (thứ tự ưu tiên trong `../SKILL.md`). Cách dựng: `recipe.md`. Engine: `components/`.

<!--
KHUNG CỐ ĐỊNH CHO MỌI STYLE (motion-styles/SKILL.md, mục "Khung cố định"). Xoá khối chú thích này khi viết xong.
- Đủ 11 mục, đúng số và đúng tên tiêu đề "## N. …" như dưới: script `styles.py check` và các skill khác dựa vào đó.
- Chỉ ghi điều ĐÚNG VỚI MỌI VIDEO của style: không câu chuyện, không bảng shot, không cảnh mở / kết cố định, không
  BPM, không thời lượng của một video mẫu. Những thứ đó thuộc ref (`refs/`) hoặc ví dụ (`example/`).
- Viết luật, không viết lịch sử. Một con số đo được ở ref trở thành luật ("chủ thể ≥ 1/3 chiều cao khung"); giá trị cụ
  thể của một ref chỉ được ghi kèm chữ "ví dụ" và mã ref.
- Gu của người dùng (motion-taste.md, rules.md) đi vào đúng mục, kèm mã mẫu. Không chép luật chung vào đây.
- Dài khoảng 6–12 KB. Style có bộ file hướng dẫn chi tiết (vd vox: colors.md, motion.md…) thì mỗi mục ở đây tóm luật
  và trỏ tới file chi tiết, không chép lại.
-->

## 1. Bản chất, và nó KHÔNG phải là gì

3–5 dấu hiệu làm một khung hình đọc ra ngay là style này. Rồi các style dễ nhầm (id trong `motion-taste/references/
styles.md`) và ranh giới với từng cái: "**Không phải** `<id>`: …".

## 2. Chất liệu và cách code mô phỏng

Chất liệu vật lý và cách code bắt chước nó: bề mặt, nét, lớp, mép, texture, ánh sáng. Cái gì phải tính theo toạ độ thế
giới, cái gì ở toạ độ màn hình. Cái gì nướng trước (script), cái gì tính lúc chạy. Tài sản hình nào là điều kiện của
style (ảnh, ảnh sinh, hình vẽ) và mức làm được khi chỉ có code.

## 3. Logic màu

Luật, không phải bảng màu: bao nhiêu màu, nền trung tính là gì, màu nhấn dành cho cái gì, thứ tự sáng tối, cái gì không
bao giờ được tô. Tối đa 1–2 bảng màu ví dụ, ghi rõ "ví dụ" và mã mẫu.

## 4. Chữ và phụ đề

Kiểu chữ có dấu tiếng Việt: `fontcheck.mjs` phải ra **OK** cho từng font ("THIẾU DẤU" = font dự phòng vẽ thay ơ ư ạ…,
không dùng; Bodoni 72, Didot, Futura, Avenir Next, Gill Sans, Rockwell đều thiếu). Ghi rõ font thay thế. vai trò (tiêu đề, nhãn, số liệu, phụ đề), cỡ theo khoảng, chữ
thuộc về thế giới của style ra sao, cách vào / ra. Giữ chữ ≥ max(1,8 s, thời gian đọc + 0,6 s).

## 5. Chất lượng chuyển động

Fps của vật (mượt từng khung hay giật từng 2 khung) và của camera, họ easing, trọng lượng, rung, cách vật xuất hiện và
biến mất, cái gì không bao giờ chuyển động. Nhịp theo gu của người dùng (vd 1–2 s có một sự kiện).

## 6. Ngữ pháp camera

Một bộ từ vựng, không phải một lộ trình. Cảnh mở và cảnh kết lấy từ chủ đề của từng video.

| Động tác | Diễn tả | Dùng được cho |
|---|---|---|
| … | … | 2–3 kiểu khoảnh khắc |

Luật khung hình luôn đúng (cỡ chủ thể, vùng an toàn, chỗ của chữ). Chuyển cảnh được dùng và bị cấm.

## 7. Bảng âm thanh

Nhạc cụ và âm sắc, foley theo chất liệu (ánh xạ vào 12 tiếng của `sound-effects`), không khí nền, cách dùng khoảng
lặng, tính chất mix (giọng hơn nhạc ~10 dB, −14 LUFS). Không có BPM, giọng điệu hay cấu trúc bài của một video cụ thể.

## 8. Native moves (khoảnh khắc chỉ style này làm được)

Một thực đơn, dùng cái câu chuyện cần. Mỗi move: nó làm gì trên màn hình, dựng bằng gì, và **Hợp với:** ≥ 3 ví dụ nội
dung khác nhau.

- **<Tên move>.** … *Hợp với:* …; …; ….

## 9. Lỗi của chất liệu và cách sửa

Lỗi sinh ra từ chính chất liệu, mỗi lỗi kèm cách sửa. Gồm cả các "Rẻ tiền khi" của style trong `motion-taste/references/
styles.md` và lỗi đã gặp ở video Claude làm.

## 10. Engine

File nào trong `components/` (và `scripts/`) giữ công thức dùng lại, hàm chính và tham số, kèm một ví dụ tối thiểu.
Trỏ tới code, không chép lại code. Chưa có engine thì ghi "chưa có, viết khi style được dùng lần đầu" và liệt kê các
component cần có.

## 11. Không gian biến thể

Những gì từng video tự quyết (cấu trúc, nhân vật, cảnh mở, cảnh kết, đường đi camera, nhịp, bảng màu trong khuôn §3).
Rồi mỗi thứ một dòng, đều khác các ref: **ba cấu trúc**, **ba cách mở**, **ba cách kết**.
