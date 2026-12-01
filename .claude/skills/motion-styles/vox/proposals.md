# Đề xuất sửa `rules.md` · vox (chờ người dùng duyệt)

Rút từ phân tích sâu vox-08, vox-09, vox-10 (2026-11-23). **Đã duyệt và ghi vào `rules.md` ngày 2026-11-23** (P3: không ảnh của chính bạn; P4: cấm clip lưu trữ; P15: phụ đề chỉ khi yêu cầu). Duyệt từng mục: "đồng ý / sửa /
bỏ". Mục duyệt xong sẽ ghi vào `rules.md` kèm ref dẫn chứng và một dòng "Lịch sử".

Độ tin cậy theo quy ước của SKILL.md: cao (≥ 4 ref cùng ý), vừa (2–3 ref), thấp (1 ref hoặc có ref trái).

## A. Mâu thuẫn với luật đang có (cần bạn quyết)

**P1 · Nhịp "cảnh dài" so với ref mới cắt nhanh** (chỉnh luật Nên)
- Hiện tại: "Nhịp: cảnh dài kiểu Vox nhưng cứ 1–2 s có một thay đổi. Không khung nào đứng yên quá 1 s."
- Ref mới: vox-09 cắt cảnh thật ~1,2 s (nhịp con 0,1–0,5 s); vox-10 đổi "trang" 1,5–3,2 s, phụ đề 0,35–0,9 s; vox-08 cảnh
  1,7–5,3 s, sự kiện 0,1–0,7 s. Cả ba đều **đạt** luật 1–2 s, nhưng không còn "cảnh dài".
- Đề xuất: giữ nguyên ngưỡng (tối thiểu một thay đổi mỗi 1–2 s, không đứng yên > 1 s) và thêm: "Độ dài cảnh theo biến thể:
  kinh điển/A 2–6 s chia nhịp 1–2 s; B 1–2 s/cảnh, nhịp con 0,2–0,5 s; C trang 1,5–3 s, phụ đề đổi 0,35–0,9 s."
- Tin cậy: vừa (3 ref sâu).

**P2 · Ảnh/footage đơn sắc cả khung** (giữ luật, ghi ngoại lệ đã thấy)
- Hiện tại: "Ảnh đen trắng được, nhưng luôn kèm màu nhấn; không để cả khung đơn sắc."
- Ref mới: vox-08, vox-10 tuân thủ (đĩa màu, cọ vàng, nét đỏ luôn có). vox-09 **vi phạm** ở vài cảnh: footage phim đen trắng
  toàn khung 1,27 s không đồ hoạ (a1 cảnh G), phòng họp B&W chỉ có thùng xanh nhỏ (a2 cụm B).
- Đề xuất: giữ luật như cũ, thêm cách sửa cho biến thể B: "Footage/ảnh B&W toàn khung phải có ít nhất một trong: một vật
  màu bão hoà ≥ 3 % khung, chữ/nhãn màu nhấn, hoặc vầng màu sau chủ thể. Lớp lệch RGB không tính là màu nhấn."
- Tin cậy: cao (luật bạn đã quyết; 2/3 ref sâu tuân thủ).

**P3 · Người thật trong CTA và "video người nói" (vox-10)** (giữ luật cứng, bổ sung cách thay)
- Hiện tại (luật cứng): "Không dùng người dẫn quay thật hay clip tin tức."
- Ref mới: vox-10 dùng ảnh người thật cắt nền (2 tư thế, chỉ tay vào người xem) ở cảnh CTA cuối, và một thẻ có "video người
  nói" (a1 1c, a2 4b).
- Đề xuất: giữ luật cứng; thêm "Cảnh CTA kiểu vox-10 dựng bằng ảnh tư liệu cắt nền (nhân vật lịch sử, đồ vật) hoặc biểu
  tượng + nhãn băng + mũi tên đỏ; không dùng ảnh/clip người dẫn hay chính người làm video."
- Câu hỏi cho bạn: ảnh **tĩnh** cắt nền của chính bạn (người làm kênh) ở CTA có được phép không? Mặc định: không.

**P4 · Footage phim tư liệu (vox-09)** (làm rõ phạm vi luật cứng)
- Hiện tại: luật cứng cấm "người dẫn quay thật hay clip tin tức"; thay bằng "ảnh tư liệu cắt rời, tài liệu, đồ hoạ".
- Ref mới: vox-09 dùng nhiều clip phim lưu trữ (WW2 tô màu, phim màu cổ, phim B&W) 1,0–1,4 s mỗi clip, có halftone + scanline.
- Đề xuất (chọn một): (a) **cấm** như hiện tại: thay clip bằng ảnh tĩnh tư liệu + `CameraRig`/Ken Burns 1,0 → 1,06 (mặc
  định); (b) cho phép clip lưu trữ **công cộng/có quyền**, ≤ 1,5 s/clip, luôn có lớp `ArchiveOverlay` và một nhấn màu.
- Tin cậy: thấp (1 ref).

**P5 · Nền luân phiên theo chương** (mở rộng luật Nên)
- Hiện tại: "Hai nền luân phiên theo chương: giấy kem có hạt và đen than."
- Ref mới: A dùng nền **phẳng màu đất** `#D3CA8A`/`#D7D365` + mảng đỏ gạch `#A61C00` (vox-08); B xen kẽ **xám `#C1C1C1` / đen
  `#090909` mỗi cú cắt** (vox-09); C giữ **một** nền giấy nhàu cố định cả video (vox-10).
- Đề xuất: "Nền theo biến thể: kinh điển kem/đen than luân phiên theo chương; A nền phẳng màu đất (1–2 màu/chương); B
  xám/đen xen kẽ mỗi cú cắt; C một nền giấy cố định. Không trộn nền của hai biến thể trong một chương."
- Tin cậy: vừa.

**P6 · Họ chữ** (chỉnh luật Nên)
- Hiện tại: "sans grotesk đậm cho câu, serif (nghiêng) cho từ khoá."
- Ref mới: A chỉ một họ sans đậm, nhấn bằng **màu** (đỏ sẫm/cam/nghệ); B **ngược lại**: serif Didone nghiêng cho đa số từ,
  grotesk Bold HOA cho câu khẳng định; C chỉ một sans Black HOA, nhấn bằng **cọ vàng + gạch đỏ đứt**.
- Đề xuất: "Mỗi biến thể một hệ chữ (xem `typography.md`); từ khoá nhấn bằng một kênh duy nhất: màu (A), đổi họ chữ (B,
  kinh điển), hoặc cọ vàng + gạch đỏ (C)."
- Tin cậy: vừa.

## B. Luật mới đề xuất

**P7 · Chữ không có hoạt cảnh ra** (Nên) — chữ rời khung bằng cắt cứng, bị camera/wipe/thẻ mới mang đi, hoặc nhoè 4 khung
rồi cắt; không fade-out, không trượt ra. (vox-08 a1+a2, vox-09 a1–a3, vox-10 a1+a2: 7/7 agent · tin cậy cao)

**P8 · Chữ vào theo đơn vị lời** (Nên) — ký tự 3–4 khung (60 fps), từ 6–30 khung, cụm 1–3 từ đổi mỗi 0,35–0,9 s; mốc khớp
từ được đọc. (vox-01, 08, 09, 10 · cao)

**P9 · Hoạt hình bậc (stop-motion) cho A và B** (Nên, theo biến thể) — A lượng tử 12 fps (`Math.floor(frame/5)*5`), B
10 fps cho đồ hoạ (`/6`), footage và cú cắt không lượng tử; C và kinh điển mượt. (vox-08 a1+a2, vox-09 a2 · vừa)

**P10 · Easing theo biến thể** (Nên) — A, B **không vượt** (ease-out/in-out, không nảy); B thêm "ease-out đuôi dài" (hơn nửa
quãng trong 15–25 % thời lượng); C **có vượt** (spring damping 11–13, vượt 8–16 %). (vox-08, 09, 10 · vừa)

**P11 · Chuyển cảnh nối bằng chuyển động, không dissolve** (Nên) — không crossfade giữa hai cảnh; ưu tiên wipe khối màu bo
góc (A), push/trồi/blob-zoom 6–15 khung (C), cắt cứng + nhoè (B); phần tử chủ thể có thể sống xuyên chuyển cảnh (match cut).
(vox-08, 09, 10; kinh điển dùng camera trôi · cao)

**P12 · Đĩa/đốm màu sau chủ thể B&W** (Nên) — chủ thể ảnh B&W đặt trước một đĩa tròn phẳng (A: teal/vàng/đỏ sẫm, Ø
33–63 %H) hoặc đốm cọ vàng (C, Ø 40–45 %W) hoặc vầng sáng (B); đây là cách mặc định để thoả luật "đen trắng kèm màu nhấn".
(vox-08 shot 1–3, vox-10 a1+a2, vox-09 a1 E · vừa)

**P13 · Chữ kẹp giữa các lớp** (Nên, A) — ảnh/đĩa che một phần chữ to (≤ 15 % diện tích chữ, không che chữ cái đầu của từ
khoá). (vox-08 shot 2, 3 · thấp)

**P14 · Nhãn chú thích hộp vàng + đường dẫn gấp khúc** (Nên) — hộp `#EBD648` rộng cố định, chữ đỏ sẫm `#7B0700` Bold; đường
dẫn 2 đoạn (đen trên nền sáng, kem trên nền tối) vẽ ra trước, hộp mở sau; nhãn gắn vào ảnh, zoom/pan cùng ảnh. Song song với
luật hiện có "nhãn sans HOA trắng sát ảnh". (vox-08 shot 1, 5; vox-06 · vừa)

**P15 · Phụ đề cứng cho bản dọc mạng xã hội** (Nên, C) — khi video 9:16 có lời: phụ đề cụm 1–3 từ, sans Black HOA, y ≈ 75 %,
pop có vượt, cứ 2–4 cụm một từ khoá có cọ vàng + gạch đỏ đứt. Bản 16:9 kinh điển không có phụ đề cứng (vox-01…07).
(vox-10 · thấp) — Câu hỏi: bạn muốn phụ đề cứng mặc định cho mọi bản dọc hay chỉ khi yêu cầu?

**P16 · Xen kẽ độ sáng mỗi cú cắt** (Nên, B) — cảnh liền nhau đổi độ sáng trung bình mạnh (sáng ↔ tối), thay cho flash.
(vox-09 a1, a3 · thấp)

**P17 · Camera ảo trên ảnh tĩnh theo nhịp 1 s** (Nên) — chu trình zoom in ~1,5× (1 s) → nhãn 1 → pan ~16 %W (0,8 s) → nhãn 2
→ zoom out (1,1 s); nhãn mới chồng lên đuôi chuyển động camera trước. Đây cũng là cách đáp luật 1–2 s cho cảnh dài.
(vox-08 shot 5; vox-01, 04 camera trôi · vừa)

**P18 · Font phải đủ dấu tiếng Việt từng ký tự** (Luật cứng riêng hoặc Nên) — kiểm bằng đoạn kiểm từng ký tự
(`typography.md` mục 1), không chỉ `fontcheck.mjs`. Avenir Next, Didot, Bodoni 72, Futura, Gill Sans **thiếu** ơ/ư và dấu
chồng → không dùng. (kiểm trên máy 2026-11-23 · cao)

**P19 · Không logo/giao diện thương hiệu thật làm nội dung** (Tránh) — vox-10 dùng logo McDonald's, giao diện công cụ AI;
vox-09 dùng icon phần mềm Adobe. Thay bằng hình vẽ lại trung tính hoặc ảnh có quyền dùng. (theo mục "Không làm" của
SKILL.md · cao)

## C. Đưa vào "Đang theo dõi" (chưa đủ bằng chứng)
- Tia sunburst nhấp nháy quanh vật (vox-10) và sao 5 cánh góc khung (vox-08): trang trí hay chức năng?
- Số liệu thật có nguồn: cả 3 ref sâu không có biểu đồ/số liệu nên chưa kiểm được cách ghi nguồn; giữ luật cứng hiện có.
- Màu nhấn "xanh biển cho địa lý": 3 ref sâu không có bản đồ; giữ như cũ.

## Tóm tắt để duyệt
| Mã | Loại | Một dòng |
|---|---|---|
| P1 | chỉnh | nhịp theo biến thể, giữ ngưỡng 1–2 s / không đứng yên > 1 s |
| P2 | giữ + bổ sung | B&W toàn khung phải có nhấn màu ≥ 3 % (vox-09 vi phạm) |
| P3 | giữ + bổ sung | CTA không người thật; câu hỏi về ảnh tĩnh của bạn |
| P4 | quyết | footage phim lưu trữ: cấm (mặc định) hay cho ≤ 1,5 s |
| P5 | chỉnh | nền theo biến thể |
| P6 | chỉnh | hệ chữ theo biến thể, một kênh nhấn từ khoá |
| P7 | mới | chữ không animate ra |
| P8 | mới | chữ vào theo đơn vị lời |
| P9 | mới | bậc 12 fps (A), 10 fps (B) |
| P10 | mới | easing: A/B không vượt, C có vượt |
| P11 | mới | không dissolve; nối bằng chuyển động |
| P12 | mới | đĩa/đốm màu sau chủ thể B&W |
| P13 | mới | chữ kẹp giữa các lớp (A) |
| P14 | mới | nhãn hộp vàng + đường dẫn gấp khúc |
| P15 | mới | phụ đề cứng cho bản dọc (câu hỏi mặc định) |
| P16 | mới | xen kẽ độ sáng mỗi cú cắt (B) |
| P17 | mới | camera ảo nhịp 1 s trên ảnh tĩnh |
| P18 | mới | font đủ dấu tiếng Việt từng ký tự |
| P19 | mới (Tránh) | không logo/giao diện thương hiệu thật |
