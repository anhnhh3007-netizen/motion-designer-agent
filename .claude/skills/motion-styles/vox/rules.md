# vox - Video giải thích kiểu Vox
Trạng thái: 10 ref đã học (3 phân tích sâu) · 1 video Claude đã làm · cập nhật 2026-12-01 · **bốn chế độ: vox-08, vox-09, vox-10, tự do**

## Luật cứng riêng
- **Không** dùng người dẫn quay thật hay clip tin tức (Vox gốc có, nhưng nằm ngoài phạm vi motion graphics). Thay bằng ảnh
  tư liệu cắt rời, tài liệu, đồ hoạ. (bạn duyệt 2026-11-23; ref vox-02, 04, 07 có đoạn quay thật)
- Số liệu và nhãn là **thông tin thật**, ghi nguồn nhỏ ở góc dưới biểu đồ. (vox-02, 07)

- CTA và mọi cảnh người: dùng ảnh tư liệu cắt nền (nhân vật lịch sử, đồ vật) hoặc biểu tượng + nhãn + mũi tên đỏ;
  **không** dùng ảnh hay clip của người dẫn hoặc chính bạn. (P3, bạn quyết 2026-11-23)
- **Không** dùng clip phim lưu trữ có chuyển động; thay bằng ảnh tĩnh tư liệu + camera ảo (`CameraRig`, Ken Burns
  1,0 → 1,06). (P4, Claude đề xuất cấm, bạn để Claude quyết 2026-11-23 · ref vox-09 dùng clip)
- Font phải **đủ dấu tiếng Việt từng ký tự** (kiểm theo `typography.md` mục 1, không chỉ `fontcheck.mjs`). Avenir Next,
  Didot, Bodoni 72, Futura, Gill Sans thiếu ơ/ư và dấu chồng: không dùng. (P18, kiểm trên máy 2026-11-23)

## Chế độ (bạn quyết 2026-11-26, thay quyết định "một hệ thống nhất" cùng ngày)
**Mỗi lần làm video vox, hỏi bạn chọn một trong bốn chế độ** (không có mặc định):

| Chế độ | Là gì | Trong một video |
|---|---|---|
| **vox-08** · flat cutout | nền phẳng màu đất cả khung (+ mảng đỏ gạch chia khung), ảnh sepia cắt sát không viền, đĩa màu sau chủ thể, sans bo tròn Title Case (Plus Jakarta Sans 800), từ khoá đổi màu đỏ sẫm, **bậc 12 hình/giây**, vào ease-out không vượt, wipe khối đỏ | giữ nguyên |
| **vox-09** · archive screen | nền xám `#C1C1C1` / đen `#090909` **xen kẽ mỗi cảnh**, ảnh khử màu + halftone, **scanline + lệch RGB + hạt cả khung**, grotesk HOA (Inter) + serif nghiêng (Playfair co 0,8) làm kênh nhấn từ khoá, từng từ bật cỡ không vượt, **bậc 10 hình/giây**, jump zoom / blur cut / whip | giữ nguyên |
| **vox-10** · bàn hồ sơ giấy | hệ đang dùng ở mục "Nên" bên dưới (giấy kem nhàu, sticker, cọ vàng + gạch đỏ, hồ sơ điều tra, mượt + lò xo, blob-zoom) | giữ nguyên |
| **Tự do** | Claude trộn thành phần của 08/09/10 và được tự sáng tạo thêm (nền, xử lý ảnh, chữ, kiểu chữ, chuyển cảnh) | **được đổi theo chương** |

- Bảng phong cách của mỗi video bốc bằng `scripts/vox_look.py --mode 08|09|10|free [--seed N] --chapters K --video <tên>`
  → `docs/look.json` + `look.md` (+ `src/look.json`). Engine đọc nó qua `LookScene` / `useLook()` (`components/looks.ts`).
- **Tự do = ngẫu nhiên có kiểm soát**: seed ghi trong `look.md`, làm lại được, "bốc lại" = đổi seed.
- **Mức trộn của chế độ tự do** (bạn chọn mỗi lần, 2026-11-27; `--mix`):

  | Mức | Giữ chung cả video | Đổi theo chương |
  |---|---|---|
  | **ít** (`it`) | mọi sợi chỉ chung | nền (1–2 loại + chương tối theo quy luật), ảnh 1–2 kiểu; 2–3 chuyển cảnh |
  | **vừa** (`vua`) | mọi sợi chỉ chung | 3 nền nhẹ luân phiên + chương tối theo quy luật, 3 kiểu ảnh, đĩa / cọ xen kẽ; 4 chuyển cảnh |
  | **nhiều** (`nhieu`) | màu nhấn, font, kênh nhấn từ khoá, nhịp hình | mỗi chương tự bốc nền, ảnh, lớp phủ, hình sau ảnh, chuyển cảnh, hồ sơ (rút túi: hết kho mới lặp) |
  | **tất cả** (`tatca`) | **không gì** (không giới hạn) | mỗi chương tự bốc **mọi** hạng mục, cả màu, font, kênh nhấn, nhịp hình, kiểu vào; rút túi để đi qua toàn bộ kho |

  Ở mọi mức vẫn giữ "Luôn giữ ở mọi chế độ" bên dưới; mức tất cả chỉ còn những luật đó (cộng: từ khoá trên nền tối luôn sáng màu).
- **Đồng bộ xuyên suốt ở chế độ tự do** (mức ít / vừa; mức nhiều giữ một phần, mức tất cả không giữ): cố định cả video các **sợi chỉ chung** (cặp màu nhấn vàng + đỏ, màu phụ, mực,
  font sans + serif, MỘT kênh nhấn từ khoá, nhịp hình, kiểu vào, bộ chuyển cảnh, hình màu sau ảnh, có/không đồ nghề hồ sơ).
  Những thứ được đổi (nền, xử lý ảnh, lớp phủ) **đổi theo chương và theo một quy luật có tên** (xen kẽ / cung kịch / tiến
  dần / một nền + một chương ngắt), không đổi lung tung từng cú cắt. Thành phần Claude tự sáng tạo thêm phải nằm trong khuôn
  sợi chỉ chung và được ghi vào style guide của video.
- Những thứ trước đây cấm (bậc 12/10 hình/giây, xen kẽ xám–đen, scanline/lệch RGB cả khung, nền phẳng cả khung) **được phép
  khi cả video dùng nhất quán** (chế độ 08/09, hoặc là sợi chỉ chung / quy luật chương của chế độ tự do).
- **Luôn giữ ở mọi chế độ:** luật cứng riêng ở trên; chương đầu sáng (hook); phần tối ≤ nửa video; mọi khung có màu nhấn
  (vàng/đỏ ≥ 3 % hoặc chữ/nhãn màu: lệch RGB không tính); nhịp 1–2 s có thay đổi; chữ vào theo lời, không hoạt cảnh ra;
  không dissolve.
- **Xem trước khi dựng**: gửi bạn `look.md` (kèm seed) và 1–2 khung dựng thử; bạn OK hoặc "bốc lại" rồi mới dựng cả video.

## Nên (chế độ vox-10; mục nào ghi "mọi chế độ" áp cho cả bốn)
Số đo của từng ref (08/09/10) nằm trong bộ file hướng dẫn và là giá trị của preset trong `components/looks.ts`.

**Thế giới: "bàn hồ sơ giấy"**
- Mọi video diễn ra trên **một mặt giấy kem nhàu** (`#F0EADF` dựng, ra `#E5E0D7`, độ nhàu std 6-8). Ảnh, tài liệu, bản
  đồ, nhãn, dây đỏ được ghim lên mặt giấy như bàn hồ sơ điều tra; camera đi trên mặt bàn đó. (vox-10; hồ sơ điều tra
  r5s2 "Thích" · Claude chọn nền, bạn để Claude quyết 2026-11-26)
- **Tối đa một chương nền than tối** `#181718` cho phần "tư liệu"/bước ngoặt, luôn kèm màu nhấn rực; không xen kẽ sáng-tối
  mỗi cú cắt. (vox-01, 02, 04, 06; gu: nền tối ổn khi có màu nhấn)
- **Hồ sơ điều tra**: dây đỏ nối các chi tiết (ảnh, ngày, địa điểm), con dấu đỏ, nhãn đánh máy, băng dính vàng; mảng giấy
  kraft `#CEBFA3`/`#DBD0BA` hoặc báo cũ làm lớp phụ trên giấy kem. (r5s2 · bạn duyệt 2026-11-26)
- Mảng màu phẳng (đất/đỏ gạch kiểu vox-08) chỉ dùng làm **thẻ màu đặt trên giấy** làm phông cho chữ to, không làm nền cả khung.

**Nhịp** (mọi chế độ)
- Cảnh **1,5-3 s**; trong cảnh cứ **1-2 s có một thay đổi** (vệt tô chạy, nhãn bật, nét khoanh vẽ ra, dây đỏ chạy, camera
  đẩy/trượt). Không khung nào đứng yên quá 1 s. (yêu cầu trực tiếp; P1 gộp)
- Camera ảo trên ảnh tĩnh nhịp ~1 s: zoom in ~1,5× → nhãn 1 → pan ~16 %W → nhãn 2 → zoom out; nhãn mới chồng đuôi chuyển
  động trước. (P17 · vox-08)

**Chuyển động**
- **Mượt 60 hình/giây + lò xo nảy nhẹ** cho mọi vật vào: spring damping 11-13, vượt 8-16 %; camera và chuyển cảnh ease-out
  không nảy. **Không** giật bậc 12/10 hình/giây. (bạn chọn 2026-11-26; gu lò xo nảy 4,2; bài học AB1 · thay P9, P10)
- **Camera bay xuyên lớp** cho chuyển chương: lao qua các lớp giấy/ảnh, parallax nhiều lớp. Không giả 3D (người làm như
  tượng). (r5s3 · bạn duyệt 2026-11-26)

**Màu** (một bảng cho cả video)
- Giấy kem, mực đen ấm `#100808`, **một vàng** `#F0C800` (cọ, tô, nhãn), **một đỏ** `#E02030` (dây, dấu, khoanh, X, từ khoá
  cảnh báo), cộng **một màu phụ theo chủ đề** (ví dụ teal `#2E737A` cho địa lý). Màu nhấn theo chức năng, không trang trí.
  (gộp P5; vox-01, 02, 04, 06, 07, 10)
- **Ảnh đen trắng/sepia được**, nhưng chỉ là nội dung và luôn kèm màu nhấn; ảnh B&W toàn khung phải có vật màu ≥ 3 % khung,
  chữ/nhãn màu, hoặc hình màu phía sau; lớp lệch RGB không tính là màu nhấn. (bạn quyết 2026-11-23; P2)

**Ảnh**
- Ảnh tư liệu đen trắng/sepia **có viền sticker trắng** (1-1,5 %W), bóng mềm, nghiêng ±1-3°, cộng **một hình màu phía sau**
  (đĩa phẳng hoặc đốm cọ vàng) làm cách mặc định thoả luật màu nhấn. (gộp P12; vox-08, 10)
- Halftone / scanline / lệch RGB **chỉ phủ lên ảnh tư liệu** khi cần chất "in cũ", không phủ cả khung. (từ vox-09, gộp)

**Chữ** (2 font cố định, đủ dấu tiếng Việt)
- **Sans rất đậm** cho tiêu đề, câu, nhãn, phụ đề; **serif nghiêng chỉ cho ngày tháng, trích dẫn, tên tư liệu**. (gộp P6;
  gu serif 4,2)
- **Nhấn từ khoá bằng một kênh duy nhất**: cọ vàng sau từ khoá + gạch đỏ dưới. Trong tài liệu: vệt dạ quang vàng chạy dưới
  câu, tài liệu nghiêng 5-10°. (gộp P6; vox-02, 07, 10)
- **Chữ vào theo đơn vị lời** (mọi chế độ): ký tự 3-4 khung, từ 6-30 khung, cụm 1-3 từ đổi mỗi 0,35-0,9 s. (P8 · cao)
- **Chữ không có hoạt cảnh ra**: rời khung bằng cắt, bị camera/chuyển cảnh mang đi. (P7 · cao)
- Có thể **kẹp chữ to giữa các lớp ảnh** (ảnh che ≤ 15 % chữ, không che chữ cái đầu từ khoá). (P13 · thấp)
- **Phụ đề cứng chỉ khi được yêu cầu**; khi có: cụm 1-3 từ, sans hoa, y ≈ 75 %, pop có nảy, từ khoá cọ vàng + gạch đỏ.
  (P15, bạn quyết 2026-11-23)

**Chú thích**
- Nét vẽ tay: vòng khoanh, dấu X, mũi tên tự vẽ ra trong 0,3-0,5 s, màu đỏ (hoặc vàng trên nền tối). (vox-04, 06)
- Nhãn hộp vàng `#EBD648` chữ đỏ sẫm `#7B0700` + đường dẫn gấp khúc vẽ trước, hộp mở sau, nhãn gắn vào ảnh. (P14 · vừa)
- Một sơ đồ biến đổi trong cùng cảnh (quỹ đạo, bàn phím xếp lại); thanh thời gian ở đáy khung. (vox-03, 05)

**Chuyển cảnh** (vox-10; không dissolve ở mọi chế độ)
- **Blob-zoom là chuyển cảnh chính** (đốm vàng nở, thẻ mới trong đốm); kèm **push** trang, **giấy xé lộ lớp sau**, **wipe khối
  màu bo góc** khi sang chương, **match cut**. Không dissolve. (gộp P11; vox-08, 10; r5s2)

**Từ motion-taste vòng 6** (mọi chế độ, hợp nhất với chế độ tự do)
- Lớp ảnh/giấy **trượt vào và dán đè** lên lớp cũ thay cho cắt; lớp mới vào liên tục để không khung nào đứng yên lâu
  (r6s1, 5 · chuyển cảnh +).
- Vật thể **bật vào, rung nhẹ kiểu stop-motion giả** (r6s1 · chuyển động +).
- Chất liệu ảnh halftone, giấy báo, băng dính; nhãn/tiêu đề có thể là **chữ cắt báo từng cụm 1-3 từ**, mỗi cụm một nền
  (r6s1 · style + hình +). Không khí nghịch, hơi punk được phép khi chủ đề hợp (r6s1 · không khí +).

## Tránh
- Khung đứng yên lâu; chữ dày đặc không có vệt tô dẫn mắt. (bạn duyệt)
- Cả khung đơn sắc đen trắng không có màu nhấn. (gu chung + bạn quyết)

- ~~Logo hay giao diện thương hiệu thật làm nội dung (P19)~~ → **thay bằng yêu cầu trực tiếp 2026-12-01**: bài báo, người
  thật, sự kiện và logo ứng dụng được nhắc tới dùng **ảnh thật** (chụp bài báo thật, ảnh Wikimedia có giấy phép, logo Simple
  Icons), ghi nguồn ở đáy khung. Vẫn tránh: logo lọt ngẫu nhiên trong ảnh mà câu chuyện không nhắc tới (cắt bỏ hoặc làm mờ).
- **Trang giấy đứng ~5 s chỉ đổi phụ đề**; ảnh sepia gần đơn sắc chỉ có một màu nhấn ở chữ. (r5s1 "Không thích" 2 ·
  bạn duyệt 2026-11-26)

## Đang theo dõi
- Tia sunburst nhấp nháy quanh vật (vox-10), sao 5 cánh góc khung (vox-08): trang trí hay chức năng?
- Cách ghi nguồn số liệu: 3 ref sâu không có biểu đồ.
- Màu xanh biển cho địa lý: 3 ref sâu không có bản đồ.

## Video Claude đã làm theo style này
| Ngày | Video | Điểm | Nhận xét | Đã sửa gì |
|---|---|---|---|---|
| 2026-11-30 | afghan-women (dọc, 73 s, chế độ tự do · mức nhiều · seed 34, giọng George, ảnh cắt nền bằng Vision) | 3 · Bình thường | Với kết quả này: Tôi mong muốn nhiều hình ảnh minh họa hơn | tự chấm: khung trống sau điểm cắt → nội dung chương mới vào trước mốc 0,1–0,2 s; nhạc 0,55 làm đỉnh +2,1 dBFS → nhạc 0,4 (−1,7) |
| 2026-11-26 | france-protests (dọc, 90,5 s, chế độ vox-10, giọng George) | chưa chấm | — | tự chấm: blob-zoom thu nhỏ trang mới lộ mép giấy thành khung chữ "O" ở khung dọc → viết `BlobReveal`; khung 0 trống → ảnh bật trước khung 0 |

## Lịch sử
- 2026-11-23: tạo style; học 7 ref (vox-01…07, 90 s đầu mỗi video); bạn duyệt 2 luật cứng riêng, nhịp "cảnh dài đổi mỗi 1-2 s", ảnh đen trắng kèm màu nhấn.
- 2026-11-23: phân tích sâu vox-08, 09, 10 (7 agent + tổng hợp); bạn duyệt P1-P19, chọn không dùng ảnh của chính bạn, phụ đề chỉ khi yêu cầu; Claude quyết cấm clip phim lưu trữ.
- 2026-11-26: thêm `STYLE.md` theo khung cố định 11 mục (tóm luật của bộ file chi tiết, không đổi luật ở file này);
  viết engine lõi A + kinh điển (`components/`, 11 file), bài kiểm `example/` render thật; viết `recipe.md`.
  `fontcheck.mjs` của studio giờ kiểm từng ký tự có dấu (P18 tự động hoá).
- 2026-11-26: thêm 3 Nên + 1 Tránh từ motion-taste vòng 5 (r5s1-r5s3), bạn duyệt; chỉ ghi vào vox, không ghi collage.
- 2026-11-26 (sau video france-protests): **bốn chế độ** vox-08 / vox-09 / vox-10 / tự do (bạn quyết): hỏi chọn chế độ mỗi video; tự do = ngẫu nhiên có kiểm soát (seed), được đổi theo chương nhưng giữ sợi chỉ chung; mở lại bậc 12/10 fps, xen kẽ xám–đen, lớp phủ cả khung khi dùng nhất quán; xem `look.md` + 1–2 khung trước khi dựng. Engine: `looks.ts`, `Archive.tsx`, kho font, `vox_look.py`.
- 2026-11-26: **gộp A/B/C/kinh điển thành một hệ** (bạn quyết; nay là chế độ vox-10): thế giới bàn hồ sơ giấy kem, tối đa 1 chương tối; mượt + lò xo nảy (bỏ P9 giật bậc, sửa P10); một bảng màu; 2 font (sans đậm + serif nghiêng cho ngày/trích dẫn); một kênh nhấn từ khoá; blob-zoom là chuyển cảnh chính; bỏ P16 (xen sáng-tối mỗi cú cắt). Luật cứng giữ nguyên.
- 2026-12-01: thêm 3 Nên từ motion-taste vòng 6 (r6s1 Kuarere), bạn duyệt.
- 2026-12-01: P19 được thay bằng yêu cầu trực tiếp "ảnh thật" cho bài báo, người thật, sự kiện, logo ứng dụng (bạn quyết).
