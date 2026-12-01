# Kiểm chứng biến thể C · paper collage (shot "LOOK AT / THE MAP")

Ngày 2026-11-23. Dựng lại 1,5 s (1080x1920, 60 fps) **chỉ** từ `README.md, colors.md, typography.md, layout.md,
textures.md, motion.md, transitions.md, components.md, rules.md`, rồi so với `refs/files/vox-10.mp4` đoạn 2,40–3,90 s.
Ảnh dựng bằng hình giữ chỗ vẽ code (bản đồ sepia, tay + kính lúp, người silhouette), nên **không chấm nội dung ảnh**,
chỉ chấm hệ thống: màu, chữ, vị trí, texture, thời điểm, cách vào.

- Project: `ab-test/vox-check-c/` (code: `src/scenes/ShotC.tsx`)
- Ảnh so sánh: `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-c/compare.jpg`
  (vòng 1: `compare_r1.jpg`; mỗi cặp: gốc | dựng, mốc 0.03 … 1.48 s)
- Font: Montserrat 900 nạp được qua `@remotion/google-fonts/Montserrat` (subset latin + vietnamese), không cần dự phòng.
- Ghi chú lệnh: `rmx.mjs init <tên>` tạo project **ngay trong thư mục hiện tại** (không tạo thư mục con `<tên>/`); đã chuyển các
  file vào `vox-check-c/`. Muốn đúng thì `mkdir <tên> && cd <tên>` trước khi `init`.

## 0. Quyết định khi dựng (nguồn)
| Hạng mục | Giá trị đã dùng | Nguồn |
|---|---|---|
| Nền giấy | `#E5E0D7` + filter `crumple` (multiply 0,55), đứng yên | colors.md C.paper; textures.md §2 |
| Viền báo xé | x 0–4 % / 96–100 %, `#B7AD9D`, chữ giả 8 px `#6B6358` .6, mép trong biên độ 10 px | textures.md §3, §4; layout.md §5 |
| Dải đen đáy | `#111111`, y 93–100 %, mép trên biên độ 13 px, sợi trắng `#F4F0E8` 3 px | textures.md §3; colors.md C.black |
| Cọ góc | trên x 60–100 % y 0–2 %; cọ vàng dưới-trái trong dải đen | layout.md §5 (sơ đồ); textures.md §5 |
| Thẻ ảnh | x 8–92 %, y 15–55 % (THIẾU chiều cao thẻ cho trang 1 thẻ → chọn 40 %H), xoay −2°, viền `#F4F0E8` 2,5 %W, deckle 4 px, bóng `4px 6px 6px rgba(40,30,20,.3)` | layout.md §5; textures.md §13; components.md §7 |
| Băng dính | 2 góc trên, rộng 20 % thẻ, cao 5,5 %H, ±40°, `rgba(240,232,210,.6)` | textures.md §13; layout.md §5 ("2 góc trên") |
| Tô dạ quang AMERICA | `#F2E64B` multiply .85, scaleX 0→1 khung 12→36 inOut(cubic) — mốc bắt đầu **THIẾU**, chọn sau khi thẻ vào chỗ | colors.md K.highlighter; textures.md §6; components.md §12 |
| Tay + kính lúp | sticker viền 6 px + bóng `0 4px 8px`; trồi 30 %H trong khung 8→18 `bezier(.15,.85,.3,1)` | textures.md §12; motion.md §2 (trồi C), §4 (thẻ → sticker +6–12) |
| Cách trang vào | **Push ngang** 8 khung, cũ ra `bezier(.5,0,.9,.6)`, mới vào `bezier(.2,.9,.3,1)`, trang mới từ **trái**, không vượt | transitions.md §3 ("chuyển trang chính") |
| Đốm cọ vàng dưới mép thẻ | Ø 44 %W, scale 0→1 trong 4 khung `out(back(1.4))` | textures.md §5; components.md §10; motion.md §2 |
| Vòng đỏ | `#E02030`, 9 px, elip 1,15 vòng, 18 khung `inOut(quad)`, bắt đầu khung 24 (0,40 s) — mốc **THIẾU** | colors.md C.red; textures.md §14; motion.md §2 (vẽ nét C 12–20) |
| Phụ đề | Montserrat 900 HOA, 104 px (từ khoá 137 px), −0,01em, `C.ink` + stroke 12 px `#E0D8C8` paint-order, bóng `0 3px 6px .25`, tâm y 75 % | typography.md §6; layout.md §5; components.md §15 |
| Pop phụ đề | `spring(damping 11, stiffness 260, mass .6)` từ .45, rotate −3°→0 trong 12 khung; đổi cụm cứng ở khung 42 (0,70 s) | typography.md §6; components.md §15 (đổi 21–54 khung) |
| Từ khoá MAP | vệt cọ vàng 112 % × 70 % cỡ, xoay −2°; 5 gạch đỏ 13 % chữ, cao 0,6 %H, ±3° | typography.md §6; textures.md §5, §14 |
| Từ khoá chỉ 1 từ hay cả cụm | chỉ "MAP" (THE giữ 104 px) — **THIẾU** quy định | typography.md §6 không nói |
| Người nửa thân | x 47–100 %, y 58–100 %, trồi 40 %H khung 6→18 `bezier(.15,.85,.3,1)`; **sau** phụ đề (theo yêu cầu shot) | transitions.md §6 ("trồi từ đáy 12 khung"); layout.md C4 nói ngược (đè lên phụ đề) |
| Hạt | 0 | textures.md §9 (C = 0) |

Vòng sửa (1 lần, lỗi code của tôi): vệt cọ sau "MAP" lệch xuống ~40 px dưới chữ → đưa lên; bản đồ giữ chỗ quá tối làm vệt
dạ quang multiply thành vàng đục → làm sáng bản đồ (gốc là bản đồ sáng màu kem).

## 1. Bảng so (gốc vox-10 2,40–3,90 s ↔ dựng lại)
| Hạng mục | Mức | Mô tả |
|---|---|---|
| Nền giấy | **Lệch rõ** | Gốc đo `#E3DDD3`–`#E6E1D7`, độ lệch chuẩn ~7/255 (nếp nhăn rõ, sáng). Dựng theo filter `crumple` ra `#D2CBBF`, std ~1: **tối hơn ~18/255, gần như phẳng, ngả xám**. Code mẫu ở textures.md §2 không đạt chính số đo "vùng sáng `#E1DDD1`–`#EDE8DF`" mà file tự ghi. |
| Viền báo xé | Lệch nhẹ | Gốc: mảnh báo xé to, không đều (rộng 3–7 %W, có khúc lồi vào 8 %), chữ báo đọc được cỡ ~14 px, có bóng nhẹ, ngả vàng. Dựng: dải đều 4 %W, chữ 8 px mờ → trông như sọc. |
| Dải đen đáy + cọ | Khớp | Vị trí y 93–100 %, răng cưa, cọ vàng dưới-trái đúng. Gốc mép trên răng to hơn (biên độ ~20 px) và mảng đen có vân giấy. |
| Cọ góc trên | Lệch nhẹ | Gốc chỉ là mẩu cọ nhỏ x ~85–100 %, y 0–2 %; dựng rộng x 60–100 % (theo sơ đồ layout.md) → quá to. |
| Màu vàng / đỏ / đen / kem | Khớp | `C.yellow #F0C800`, `C.red #E02030`, `C.ink`, viền kem đều khớp mắt. Vệt dạ quang trên bản đồ gốc là vàng chanh sáng (~`#F0E848`, không multiply tối). |
| Thẻ ảnh · viền | Lệch nhẹ | Gốc viền trắng mỏng ~1–1,5 %W (không phải 2,5 %W), mép deckle rõ; thẻ **rộng thấp** x 3–95 %, y 20–52 % (tỉ lệ ảnh chụp màn hình ~16:10); dựng y 15–55 % quá cao. |
| Thẻ ảnh · băng dính | **Lệch rõ** | Gốc **không thấy băng dính** ở thẻ bản đồ (chỉ thẻ khác có). Băng theo spec (cao 5–6 %H ≈ 100 px) trông quá to, quá vuông. |
| Thẻ ảnh · nghiêng / bóng | Khớp | Gốc nghiêng ~−1,5…−2°, bóng mềm nhẹ; dựng −2°, bóng `4px 6px 6px` đúng cảm giác. |
| Cách trang vào · kiểu | **Lệch rõ** | Gốc dùng **blob-zoom** (transitions.md §6): đốm vàng Ø ~40 %W ở giữa (x 25–65 %, y 22–55 %) bật trên **trang cũ còn đứng yên**, trong đốm là thẻ bản đồ thu nhỏ; thẻ phóng ra vị trí, trang cũ biến mất sau thẻ. Dựng theo "push ngang = chuyển trang chính" → sai kiểu. Push ngang có trong đoạn nhưng ở **1,10–1,25 s** (thẻ bản đồ ra trái, thẻ McDonald's vào từ **phải**). |
| Cách trang vào · thời lượng / vượt | Lệch nhẹ | Gốc: đốm 0→0,07 s, thẻ ở chỗ ~0,17–0,20 s (≈ 12 khung sau đốm), có vượt nhẹ. Dựng: 8 khung, không vượt. Push 1,10 s trong gốc: hướng **phải → trái** (trang mới từ phải), trái với transitions.md §3 "trang mới từ trái". |
| Đốm cọ vàng dưới thẻ | **Lệch rõ** | Gốc: đốm là phương tiện chuyển cảnh, sau đó **lùi ra sau thẻ và chỉ ló ở mép trên** (x 35–55 %, y 19–21 %) + ló một ít mép dưới; dựng: đốm to ló dưới-trái suốt shot, chiếm ~10 % khung. |
| Tay + kính lúp | Lệch nhẹ | Gốc: tay + kính là **một phần ảnh trong thẻ** (nằm gọn trong viền, chuyển động như video trong thẻ, kính trượt từ trái sang phải 0,2→0,8 s). Dựng: sticker riêng tràn ra ngoài thẻ. Hướng dẫn không nói nội dung thẻ có chuyển động. |
| Vòng đỏ · thời điểm | Lệch nhẹ | Gốc bắt đầu ~0,55 s (khi cụm "FIND OUT" sắp vào), xong ~0,80 s (≈ 15 khung, vẽ từ phải theo chiều kim đồng hồ), **trước** cụm từ khoá ~0,1 s. Dựng 0,40→0,70 s (đoán). Hướng dẫn không có quy tắc mốc. |
| Vòng đỏ · tốc độ / nét | Khớp | 15–18 khung, nét ~8 px, elip lệch > 1 vòng, méo nét: khớp. Gốc vòng to hơn (~80 % rộng thẻ). |
| Phụ đề · font / cỡ | Khớp | Montserrat 900 HOA, viền kem, bóng mềm: khớp. Cap đo: gốc 77 px (y 1398–1475) / dựng 75 px. |
| Phụ đề · vị trí | Khớp | Tâm y gốc 0,748–0,756, dựng 0,750. Căn giữa. |
| Phụ đề · pop | Khớp | Gốc khung 0,07 s cụm mới còn ~0,5 cỡ, đủ cỡ ~0,12 s, vượt nhẹ: khớp spring từ .45. Gốc **không thấy xoay −3°** rõ (thẳng hoặc <1°). |
| Phụ đề · nhịp đổi cụm | Khớp | Gốc đổi ở ~0,05 / ~0,70 / ~1,10 s (0,4–0,65 s/cụm); dựng 0 / 0,70 (cụm thứ 3 không yêu cầu). |
| Phụ đề · cọ vàng + gạch đỏ | Lệch nhẹ | Gốc: cụm từ khoá "FIND OUT" **cả cụm** cỡ lớn, **một vệt cọ dài chạy sau cả hai từ** (nghiêng ~−3°, tràn hai đầu ~5 %), 4 gạch đỏ chia đều dưới cả cụm. Dựng: chỉ "MAP" to + cọ + gạch, "THE" nhỏ → trông lệch tâm. |
| Người nửa thân | Lệch nhẹ | Gốc: trồi từ đáy x 55–100 %, 0,07→~0,35 s (≈ 16–18 khung, chậm hơn 12 khung), nằm **sau** phụ đề (đúng yêu cầu, trái với layout.md C4 "đè lên phụ đề"); rời khung bằng **chìm xuống đáy** 1,10–1,30 s. |
| Tổng thể | Lệch nhẹ–rõ | Hệ màu, chữ phụ đề, vị trí, khung lớp cố định, vòng đỏ: đúng. Sai chính ở **kiểu chuyển trang** (blob-zoom chứ không push), **nền giấy tối/phẳng**, **đốm vàng và băng dính** đặt sai vai trò. Ước khớp ~65 %. |

## 2. Sửa hướng dẫn
| File · mục | Vấn đề | Câu thay thế đề xuất |
|---|---|---|
| `textures.md` §2 (giấy nhàu code) | Code ra `#D2CBBF`, std ~1 — tối và phẳng hơn số đo gốc (`#E3DDD3`, std ~7). | "Thay bằng code: nền `#ECE7DE`; `feDiffuseLighting surfaceScale="6"`, `lightingColor="#FFFFFF"`; lớp lighting `mix-blend-mode: multiply` **opacity 0,35**; thêm lớp thứ hai `baseFrequency 0.012` cho nếp lớn. Kiểm bằng đo: trung bình vùng trống `#E1DCD2`–`#E7E2D8`, độ lệch chuẩn 5–9/255; nếu std < 4 thì tăng surfaceScale." |
| `transitions.md` §3 (Push) | Gọi push là "chuyển trang chính" và "trang mới từ trái"; ở vox-10 2,40–3,90 s trang vào bằng blob-zoom, push xảy ra với trang mới **từ phải**. | "Push ngang là một trong hai kiểu chính (cùng blob-zoom). Hướng: trang mới vào **từ phải** (cũ ra trái) là mặc định; từ trái chỉ khi kể ngược/quay lại. Khi có nhân vật phía dưới, nhân vật **chìm xuống đáy** cùng lúc (12 khung, ease-in)." |
| `transitions.md` §6 (Blob-zoom) | Không nói khi nào chọn blob-zoom thay push; không nói đốm còn ló sau thẻ. | "Dùng blob-zoom khi thẻ mới là **ảnh chủ đề mới** đến sau một trang collage nhiều vật (trang cũ **đứng yên**, không bị đẩy, biến mất sau thẻ ở t0+12). Sau khi phóng, đốm thu về sau thẻ và **chỉ ló 1–3 %H ở mép trên/dưới thẻ** suốt trang." |
| `layout.md` §5 (sơ đồ C) | Thẻ "x 8–92 %" và băng dính "2 góc trên" là mặc định; cọ góc trên x 60–100 %. | "Thẻ ảnh chụp màn hình/bản đồ: x 3–95 %, y 20–52 % (tỉ lệ theo ảnh, ~16:10), viền 1–1,5 %W. Băng dính **tuỳ chọn** (thẻ tài liệu/ảnh in), không dùng cho thẻ ảnh màn hình. Cọ góc trên chỉ x 85–100 %, y 0–2 %." |
| `layout.md` §5 C4 | "nhân vật … đè lên phụ đề" — gốc đoạn này phụ đề nằm **trên** nhân vật. | "Nhân vật x 55–100 %, y 54–100 %, nằm **sau** phụ đề (phụ đề luôn lớp trên cùng); nhân vật vào bằng trồi từ đáy 16–18 khung `bezier(.15,.85,.3,1)`." |
| `textures.md` §13 (băng dính) | Cao "5–6 %H" ≈ 100 px ở 1920 → băng quá to. | "Băng dính: rộng 15–20 % bề rộng thẻ, **cao 2,5–3 %H** (≈ 50–60 px ở 1920), xoay ±35–45°." |
| `textures.md` §13 (thẻ) | "padding trắng 2–3 %W" quá dày so với gốc. | "viền trắng 1–1,5 %W cho thẻ ảnh màn hình/bản đồ; 2–3 %W cho ảnh in/polaroid." |
| `typography.md` §6 + `components.md` §15 | Không nói từ khoá là một từ hay cả cụm. | "Cụm từ khoá (`key: true`) áp cho **cả cụm**: mọi từ cỡ 137 px; **một** vệt cọ chạy sau cả cụm (rộng 108–112 % cụm, xoay −2…−4°); 4–6 gạch đỏ chia đều dưới cả cụm." |
| `typography.md` §6 (pop) | "rotate −3° → 0" — gốc đoạn này không thấy xoay. | "rotate tuỳ chọn 0…−2° (nhiều cụm vào thẳng)." |
| `motion.md` §4 hoặc `components.md` §13 | Thiếu mốc vòng khoanh/vệt tô so với phụ đề. | "Nét khoanh bắt đầu **0,1–0,15 s trước** cụm phụ đề chứa từ khoá, vẽ 15 khung, xong đúng lúc cụm từ khoá pop. Vệt dạ quang trong ảnh có thể có sẵn (không animate) khi ảnh là ảnh chụp tài liệu đã tô." |
| `textures.md` §6 / `colors.md` | Tô dạ quang multiply trên ảnh tối thành vàng đục. | "Trên ảnh/bản đồ tối hơn `#C8B890`: dùng `mix-blend-mode: normal`, opacity .75, màu `#F0E848`." |
| `components.md` §7 (PhotoCard) | Không nói nội dung thẻ có thể động. | "Nội dung thẻ thường là **clip ngắn** (bàn tay + kính lúp trượt, con trỏ) chạy trong khung tĩnh; không có clip thì dựng bằng `CameraRig` trong thẻ hoặc trượt sticker **bên trong** `overflow:hidden`." |
| (ghi chú studio) `motion-remotion` SKILL / rmx.mjs | `init <tên>` không tạo thư mục con. | "Chạy `mkdir <tên> && cd <tên>` trước `rmx.mjs init <tên>`." |

## 3. Ảnh so sánh
`/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-c/compare.jpg`
