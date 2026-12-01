---
name: motion-reference
description: Chế độ video mẫu của Motion studio - khi người dùng đưa một video mẫu hoặc ảnh khung hình và muốn một video motion mới "giống thế này" ("học theo video mẫu", "giống refs/launch.mp4", "same style as this ad"). Phân tích video mẫu bằng ref_analyze.mjs, xem khung hình, viết style guide và shot list để người dùng duyệt trước mọi dòng code; chỉ lấy ngữ pháp (nhịp, chuyển cảnh, màu, chữ, texture), không bao giờ lấy nội dung, logo, nhân vật hay nhạc.
---

# Chế độ video mẫu

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).
Skill này chạy ở chặng 1c của `motion-create`, sau khi đã hỏi brief (1a) và gửi khung thời lượng (1b).
Sản phẩm của nó (`style_guide.md` + `shotlist.md`) thay cho `kich_ban.md` + `shotlist.md` thường.

## Quy tắc duy nhất
Lấy **ngữ pháp** của video mẫu, không bao giờ lấy **nội dung**. Ngữ pháp = nhịp, độ dài shot, cách mọi thứ
chuyển động, vào, ra và cắt, logic màu, cách xử lý chữ, texture. Nội dung = chữ, logo, sản phẩm, nhân vật,
hình minh hoạ, cảnh quay, nhạc, giọng nói của nó.

## Các bước
Đọc `references/reference-style.md` và làm theo; tóm tắt:
1. **Đặt video mẫu** vào `out/<video>/ref/`. Mẫu là một link thì hỏi trước khi tải (điểm dừng).
2. **Đo và xem:** `node $S/ref_analyze.mjs out/<video>/ref/<mẫu>.mp4 --video <video>`, rồi mở mọi contact
   sheet và ảnh cắt bằng Read. Con số cho biết *bao nhiêu*, khung hình cho biết *cái gì*.
3. **Viết `out/<video>/docs/style_guide.md`**: bảng màu hex, font/độ đậm/giãn chữ, độ dài shot, kiểu chuyển
   cảnh, chuyển động camera, texture/độ hạt, cách chữ vào và ra, âm thanh, danh sách lấy/bỏ.
4. **Viết `out/<video>/docs/shotlist.md`** cho chủ đề và thời lượng của người dùng theo phong cách đó.
5. **Điểm dừng:** gửi cả hai file kèm bảng shot list trong tin nhắn, và **chờ người dùng OK** trước khi viết
   bất kỳ dòng code nào. Chạy như agent thì kết thúc lượt ở đây với hai file làm báo cáo.

## Bước tiếp
Sau khi được OK: `motion-create` bước 2 (chọn font, dựng khung bằng `rmx.mjs init`, màu/font lấy từ style guide) →
`motion-remotion` (video canvas cũ: `motion-scenes`). Ở
`motion-critique`, tiêu chí "đúng thương hiệu" chấm thành "đúng phong cách" (xem mục 5 của
`references/reference-style.md`).
