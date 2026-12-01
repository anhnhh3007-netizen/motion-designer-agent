# vox · Video giải thích kiểu Vox (hệ thống hướng dẫn dựng lại bằng code)

Dựng bằng **Remotion** (React, `useCurrentFrame`, `interpolate`/`spring`), khung chuẩn **1920x1080, 60 fps** (bản
dọc 1080x1920 khi đăng mạng xã hội). Mọi số khung trong bộ tài liệu này tính ở **60 fps** (ref gốc 30 fps: 1 khung gốc
= 2 khung 60 fps). Luật đã duyệt: `rules.md` (không sửa ở đây). Đề xuất đổi luật: `proposals.md`.

## Bốn chế độ (2026-11-26)
Mỗi video vox chọn **một chế độ** (hỏi người dùng, không có mặc định): **vox-08** flat cutout · **vox-09** archive screen ·
**vox-10** bàn hồ sơ giấy (bảng dưới) · **tự do** (trộn 08/09/10 + tự sáng tạo, đổi theo chương theo một quy luật, giữ sợi
chỉ chung; mức trộn ít / vừa / nhiều / tất cả). Bảng phong cách: `scripts/vox_look.py` → `look.json` / `look.md`; engine đọc qua `LookScene` / `useLook()`.
Luật: `rules.md` mục "Chế độ". Bài kiểm 4 chế độ: `example/modes/`.

### vox-10 · bàn hồ sơ giấy (hệ gộp cũ)
| Phần | Một lựa chọn duy nhất | Engine |
|---|---|---|
| Thế giới | Bàn hồ sơ giấy kem nhàu (`#F0EADF` → `#E5E0D7`); tối đa 1 chương nền than `#181718` có màu nhấn; thẻ màu phẳng chỉ đặt trên giấy | `PaperBg`, `FlatBg` (thẻ) |
| Nhịp | Cảnh 1,5–3 s, thay đổi mỗi 1–2 s, không đứng yên > 1 s | — |
| Chuyển động | Mượt 60 fps; vật vào bằng lò xo (damping 11–13, vượt 8–16 %); camera/chuyển cảnh ease-out không nảy | `usePop`, `EASE` |
| Màu | Giấy, mực `#100808`, vàng `#F0C800`, đỏ `#E02030`, + 1 màu phụ theo chủ đề | `VOX` |
| Chữ | Sans rất đậm (tiêu đề, câu, nhãn, phụ đề) + serif nghiêng chỉ cho ngày/trích dẫn/tên tư liệu | `fonts.ts`, `WordByWord`, `TypeOn` |
| Nhấn từ khoá | Cọ vàng sau từ + gạch đỏ dưới; trong tài liệu: vệt dạ quang | `Highlighter`, `HandDrawnMark` |
| Ảnh | B&W/sepia, viền sticker trắng 1–1,5 %W, nghiêng ±1–3°, hình màu phía sau; halftone/scanline chỉ phủ ảnh | `Cutout`, `HaloDisc` |
| Hồ sơ | Dây đỏ nối, con dấu, nhãn đánh máy, băng dính | `RedString`, `Stamp`, `TapeLabel` (Dossier.tsx) |
| Chú thích | Nét khoanh/X/mũi tên vẽ 0,3–0,5 s; nhãn hộp vàng + đường dẫn | `HandDrawnMark`, `CalloutBox` |
| Camera | Camera ảo trên ảnh nhịp ~1 s; bay xuyên lớp khi sang chương | `CameraRig`, `FlyThrough` |
| Chuyển cảnh | Blob-zoom (chính), push, giấy xé lộ lớp sau, wipe khối màu, match cut; không dissolve | `ColorWipe`, `BlobZoom`, `PushTransition`, `TearReveal` (Transitions.tsx) |

Các file chi tiết bên dưới còn số đo theo biến thể cũ: dùng làm ví dụ, không làm luật.

## Style là gì (3 câu)
1. Video giải thích dựng như một **bàn cắt dán tư liệu**: ảnh đen trắng/sepia cắt rời, tài liệu, bản đồ, bản vẽ, đặt trên
   nền phẳng hoặc giấy, và chỉ vài màu nhấn có chức năng (vàng tô/khoanh, đỏ cảnh báo/từ khoá).
2. Chữ là một nhân vật: chữ to xếp lớp với ảnh, từng từ/ký tự hiện đúng lúc được đọc, nhãn chú thích nối vào vật bằng
   đường dẫn hay nét vẽ tay.
3. Không bao giờ đứng yên lâu: cứ 0,2–2 s có một sự kiện (chữ bật, nét vẽ ra, camera đẩy, vật trồi), chuyển cảnh nối
   bằng chuyển động (wipe, push, camera) nhiều hơn là cắt trống.

## Ba biến thể (từ 3 video phân tích sâu) + Vox kinh điển
| Biến thể | Ref | Nhận diện nhanh | Dùng khi |
|---|---|---|---|
| **A · flat cutout** | vox-08 (16:9) | Nền **phẳng màu đất** (`#D3CA8A`, `#D7D365`, mảng đỏ gạch `#A61C00`), ảnh B&W/sepia cắt sát không viền, **đĩa tròn hào quang** sau chủ thể, sans hình học bo tròn đậm **Title Case rất to** (11–20 %H; khối câu bậc thang 5–13 %H) kẹp giữa các lớp ảnh, hoạt hình **12 fps bậc**, wipe khối đỏ bo góc, nhãn hộp vàng chữ đỏ sẫm, camera ảo zoom/pan trên ảnh tĩnh | Kể chuyện lịch sử/tiểu sử, nhân vật, khám phá; video ngang YouTube; muốn cảm giác "poster động" ấm, sang |
| **B · archive screen** | vox-09 (9:16) | Nền **xám `#C1C1C1` / đen `#090909` xen kẽ** mỗi cú cắt, serif Didone **nghiêng** + grotesk Bold HOA, chữ hiện **từng từ/gõ từng ký tự**, phủ **scanline + halftone + lệch RGB + hạt**, đồ hoạ **10 fps bậc**, jump zoom, blur cut, ease-out đuôi dài, cắt rất nhanh (~1,2 s/cảnh, nhịp con 0,1–0,5 s) | Chủ đề lịch sử công nghệ, "sự thật ít ai biết", hook mạnh cho Reels/Shorts/TikTok; cần nhịp dồn dập |
| **C · paper collage** | vox-10 (9:16) | **Giấy nhàu kem** cố định + viền báo xé + dải giấy đen đáy, ảnh cắt **viền sticker trắng + băng dính + bóng**, đốm cọ vàng, nét đỏ vẽ tay, **phụ đề sans Black HOA cụm 1–3 từ ở y≈75 %**, blob-zoom/push/trồi 0,13–0,25 s có **spring vượt** (blob-zoom khi đổi sang ảnh chủ đề mới, push khi liệt kê tiếp) | Hướng dẫn/quy trình, liệt kê công cụ, nội dung mạng xã hội cần phụ đề cứng; vui, nhanh, "làm tay" |
| **Kinh điển** | vox-01…07 (16:9, phân tích nhanh) | Giấy kem `#E0DDD2`–`#EAE6CC` / đen than `#181718`, **tô dạ quang vàng `#F2E64B`**, ảnh tư liệu cắt viền + nhãn sans HOA, nét khoanh đỏ/vàng, bản đồ cổ, sơ đồ biến đổi (morph), camera trôi trên mặt phẳng lớn | Video dài, phân tích tài liệu/dữ liệu/bản đồ; khi người dùng chỉ nói "kiểu Vox" mà không nói biến thể |

Chọn chế độ: luôn hỏi người dùng (rules.md "Chế độ"). A = vox-08, B = vox-09, C = vox-10 (đã gộp thêm hồ sơ điều tra +
kinh điển). Trộn theo chương chỉ ở chế độ tự do, theo quy luật của `look.md`; trong một cảnh không trộn nền / bậc fps / font.

## Mục lục file
| File | Nội dung |
|---|---|
| `STYLE.md` | **Khung cố định 11 mục** (bản chất / không phải gì, chất liệu, màu, chữ, chuyển động, camera, âm thanh, native moves, lỗi, engine, biến thể): đọc trước tiên |
| `README.md` | File này: tổng quan, biến thể, ref, kiểm chứng, tóm tắt luật người dùng |
| `colors.md` | Token màu theo biến thể (hex, vai trò, tỉ lệ), quy tắc màu nhấn chức năng |
| `typography.md` | Font gốc → font thay thế có dấu tiếng Việt (đã kiểm từng ký tự), cỡ %H và px, vào/ra chữ |
| `layout.md` | Lưới, lề, vùng an toàn 16:9 và 9:16, vị trí phụ đề/nhãn/chữ lớn, sơ đồ ASCII |
| `textures.md` | Giấy nhàu, báo xé, đốm cọ, scanline, halftone, lệch RGB, hạt, sticker/băng dính/bóng, mép xé: code + tham số |
| `motion.md` | Lượng tử khung 12/10 fps, bảng easing + spring, thời lượng chuẩn, so le, số đo nhịp |
| `transitions.md` | 12 kiểu chuyển cảnh, mô tả t0→t1, code TSX mẫu |
| `components.md` | Đặc tả 25 component Remotion (props, biến thể, hành vi); code sẽ viết vào `components/` |
| `proposals.md` | Đề xuất sửa `rules.md` rút từ phân tích sâu (chờ người dùng duyệt) |
| `rules.md` | Luật đã duyệt (không sửa trong lượt này) |
| `sound.md` | Tiếng hiệu ứng xúc giác: bảng sự kiện hình → tiếng, theo chế độ (2026-11-27) |
| `recipe.md` | Công thức dựng (sẽ viết lại từ bộ file này sau khi kiểm chứng) |

## Ref đã phân tích
| Id | Nguồn | Loại phân tích | Khung | Ghi chú |
|---|---|---|---|---|
| vox-01 | YouTube "Thin underwater cables hold the internet" | nhanh (contact sheet 90 s đầu) | 16:9 | bản đồ cổ, chữ gõ, từ khoá serif nghiêng xanh |
| vox-02 | "The Doomsday Clock, explained" | nhanh | 16:9 | tài liệu tô dạ quang, biểu đồ trên nền đen |
| vox-03 | "How QWERTY conquered keyboards" | nhanh | 16:9 | phím vector morph, timeline đáy |
| vox-04 | "The 1850s map that changed how we fight outbreaks" | nhanh | 16:9 | bản đồ cổ + vòng đỏ, biểu đồ cột |
| vox-05 | "How leap year works" | nhanh | 16:9 | sơ đồ quỹ đạo biến đổi, số vàng |
| vox-06 | "The bridge design that helped win WWII" | nhanh | 16:9 | ảnh cắt trên bản vẽ mờ, nhãn HOA trắng, X đỏ |
| vox-07 | "Why Common Core math problems look so weird" | nhanh | 16:9 | tài liệu nghiêng 8°, tô dạ quang `#F2E64B` |
| **vox-08** | file người dùng gửi (736x414, 15,5 s) | **sâu** (2 agent, 465 khung) | 16:9 | biến thể A · `refs/deep/vox-08/` |
| **vox-09** | file người dùng gửi (720x1280, 32 s) | **sâu** (3 agent, 960 khung) | 9:16 | biến thể B · `refs/deep/vox-09/` |
| **vox-10** | file người dùng gửi (720x1280, 19,4 s) | **sâu** (2 agent, 582 khung) | 9:16 | biến thể C · `refs/deep/vox-10/` |

Khi hai agent cùng ref ra số khác nhau, các file ghi **khoảng** và ref/agent nào ra số nào (vd "vox-10 a1 / a2").
Ảnh khung để đối chiếu: `refs/deep/<id>/frames/`, `shots/`, `cuts/`.

## Kiểm chứng
Cách làm: agent dựng lại một shot bằng Remotion **chỉ** theo bộ file hướng dẫn (không mở `refs/`), rồi so khung-từng-mốc với
video gốc. Báo cáo chi tiết: `refs/deep/check-a.md`, `check-b.md`, `check-c.md`.

**Vòng 1 (2026-11-23)** — các lệch dưới đây đã sửa vào bộ file (xem mục "Lịch sử sửa" cuối mỗi file).
| Shot dựng lại | Biến thể | Khớp tổng | Khớp màu | Khớp cỡ/vị trí | Khớp thời lượng | 3 lệch lớn nhất (đã sửa) | Ảnh so |
|---|---|---|---|---|---|---|---|
| vox-08 7,40–10,20 s "He noticed / Something / Strange" | A | **68 %** | đỏ, sepia khớp; kem/vàng chữ lệch nhẹ | vị trí khớp; 2 dòng dưới nhỏ 16–35 % | wipe đúng mốc, chữ sớm 0,6 s | (1) cỡ khối bậc thang 7,5/8,5 → 9/12,5 %H, leading 0,85; (2) wipe: mã mẫu sai hướng xoay và easing, ảnh lộ bằng clip mép thẳng, hai bản người; (3) thiếu mốc chữ so với wipe (từ đầu ~t0+70) | `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-a/compare.jpg` |
| vox-09 8,27–9,87 s "wasn't / Just / Making / Films" | B | **65 %** | nền khớp; lõi chữ ngả tím | cỡ, vị trí khớp; font rộng hơn ~18–25 % | bậc 10 fps khớp; giờ từng từ lệch rõ | (1) vignette `.22` trên nền xám (gốc 0); (2) giờ đổi từ + khung trống trước từ khoá áp sai, biên độ phóng không theo vị trí từ; (3) lệch RGB sai hướng trên nền sáng và mạnh 1,5–2×, scanline yếu một nửa | `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-b/compare.jpg` |
| vox-10 2,40–3,90 s "LOOK AT / THE MAP" | C | **65 %** | vàng/đỏ/mực khớp; giấy tối 18/255 và phẳng | phụ đề khớp; thẻ cao quá, băng dính to | pop phụ đề khớp; vòng đỏ đoán mốc | (1) kiểu vào trang: blob-zoom chứ không phải push (push hướng ngược); (2) giấy nhàu code tối/phẳng (std 1 vs 7); (3) đốm vàng, băng dính, viền thẻ sai vai trò/kích thước, nhân vật phải nằm sau phụ đề | `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-c/compare.jpg` |

Đo lại để quyết khi báo cáo mâu thuẫn hoặc số chưa chắc (2026-11-23, trích khung từ `refs/files/vox-0X.mp4`): easing wipe A
là **in-out** (mép 20 % → 60 % → 20 % quãng theo bậc), không phải ease-out như check-a đề xuất; push C đổi hướng hai chiều ngang
nhau (không mặc định "từ phải"); scanline B ±15/255 trên xám, gần 0 trên đen; vignette B bằng 0 trên nền xám, ≤ 10/255 trên nền đen;
cỡ khối bậc thang A 5/9/12,5 %H (check-a ghi 13 %H cho dòng cuối); màu chữ A `#F0EFCC` / `#F0D44A`.

**Vòng 2 (2026-11-26)** — 3 agent **mới** (chưa từng xem video gốc), dựng lại đúng 3 shot của vòng 1 chỉ theo bộ file đã sửa.
Báo cáo: `refs/deep/check-a2.md`, `check-b2.md`, `check-c2.md`.
| Shot | Biến thể | Vòng 1 | **Vòng 2** | Đã khớp sau khi sửa | 3 lệch còn lại (chưa sửa vào bộ file) | Ảnh so |
|---|---|---|---|---|---|---|
| vox-08 7,40–10,20 s | A | 68 % | **85 %** | màu đỏ/kem/vàng, font, cỡ + vị trí "Something"/"Strange", mép + easing wipe, một lớp người, mốc chữ | cảnh trước wipe thiếu đĩa đỏ + tên 3 dòng (đề bài thiếu); nhịp giữ khung của wipe (khoá ranh giới `[5,18,22,26] → [.96,.58,.47,.445]`); tư thế tay + "He noticed" rộng 7 % | `…/ab-test/vox-check-a2/compare.jpg` |
| vox-09 8,27–9,87 s | B | 65 % | **88 %** | nền, cỡ + bề rộng "Making" (22,4 vs 22,5 %W), vị trí, giờ đổi cả 10 mốc, cách vào, chu kỳ scanline, hướng RGB, không vignette | Playfair đậm hơn + J/w đuôi hoa; scanline mạnh hơn ~30 % (±16 vs ±12); lệch RGB yếu (nên `rgb=.0015`, dy≈0,65·d) | `…/ab-test/vox-check-b2/compare.jpg` |
| vox-10 2,40–3,90 s | C | 65 % | **73 %** | blob-zoom, giấy nền (#E4DED4 std 6,5 vs #E3DED3 std 6,4), đốm vàng, viền thẻ, không băng dính, thứ tự lớp, vòng đỏ, phụ đề, push 1,10 s | blob-zoom chậm 8–10 khung (code mẫu §6 dùng `fr−6`, mâu thuẫn bảng; t0 thật ~2,43 s); dải giấy đen đáy phải là mảng xé lượn sóng; tay + kính lúp thiếu số đo | `…/ab-test/vox-check-c2/compare.jpg` |

Đường dẫn `…` = `~/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a`.
Engine lệch tài liệu (chưa sửa): `components/vox.ts` token A (`ink`, `teal`, thiếu `saffron`) và C (`#F6CD51`, `#E42531` thay vì `#F0C800`, `#E02030`); `ArchiveOverlay` chưa có file; `Cutout` sepia khác textures.md §1; thiếu hạt 0,04 cho mảng đỏ A.

## Điều chỉnh theo luật người dùng (tóm tắt `rules.md`, ưu tiên hơn ref)
- **Nhịp**: được giữ cảnh dài kiểu Vox, nhưng **cứ 1–2 s phải có một thay đổi** (vệt tô chạy, nhãn bật, nét khoanh vẽ ra,
  camera đẩy/trượt). **Không khung nào đứng yên quá 1 s** (60 khung). Ba biến thể sâu đều đạt (giữ yên dài nhất: A
  0,64 s, B ~0,5 s, C ~0,9 s).
- **Không người dẫn quay thật, không clip tin tức.** Thay bằng ảnh tư liệu cắt rời, tài liệu, đồ hoạ. Phần CTA có người
  thật của vox-10 và các clip phim của vox-09 **không** chép sang (xem `proposals.md`).
- **Số liệu và nhãn là thông tin thật**, có nguồn ghi nhỏ ở góc dưới biểu đồ.
- **Ảnh đen trắng được, nhưng luôn kèm màu nhấn** (đĩa màu, vệt vàng/đỏ, nhãn màu, nền màu). Không để cả khung đơn sắc.
- Màu nhấn theo **chức năng**: vàng tô/khoanh/nhấn từ khoá; đỏ dữ liệu xấu, dấu X, từ khoá cảnh báo; xanh biển địa lý.
- Thứ tự ưu tiên khi mâu thuẫn: luật cứng chung (`motion-taste.md`) → yêu cầu người dùng → luật cứng riêng `rules.md`
  → Nên/Tránh `rules.md` → bộ file hướng dẫn này.

## Lịch sử sửa
- 2026-11-23 · kiểm chứng vòng 1 (check-a/b/c): điền mục Kiểm chứng (A 68 %, B 65 %, C 65 %, 3 lệch lớn nhất, ảnh so, các số đo lại để phân xử; vòng 2 đang chạy); bảng biến thể A thêm khối câu bậc thang 5–13 %H và font hình học bo tròn, C ghi blob-zoom/push.
- 2026-11-26 · kiểm chứng vòng 2 (check-a2/b2/c2): A 68→85 %, B 65→88 %, C 65→73 %; ghi 3 lệch còn lại mỗi biến thể và lệch engine ↔ tài liệu (chưa sửa).
