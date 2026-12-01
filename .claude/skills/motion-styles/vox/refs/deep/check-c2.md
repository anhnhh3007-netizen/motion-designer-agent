# Kiểm chứng vòng 2 · biến thể C "paper collage" (vox-10 2,40–3,90 s)

Ngày 2026-11-26. Dựng lại bằng Remotion **chỉ** theo bộ hướng dẫn đã sửa sau vòng 1 (README, STYLE, colors, typography,
layout, textures, motion, transitions, components, rules + `components/`); không mở `refs/` hay project vòng 1 khi dựng.
Ảnh giữ chỗ vẽ bằng code (bản đồ sepia, tay + kính lúp silhouette, người silhouette màu, trang cũ/trang kế dạng thẻ xám).

- Project: `ab-test/vox-check-c2/` (cảnh: `src/scenes/PageC.tsx`, 1080x1920, 60 fps, 1,5 s)
- Ảnh so: `/Users/haanh/Library/Application Support/Claude/scratch-workspaces/d2ac67ca-eb5b-41c7-8275-858e845a61ef/7e3a5375-5592-42dd-9384-0504b1d14a27/scratch-2026-11-20-757b7a/ab-test/vox-check-c2/compare.jpg`
  (10 mốc t_local 0,03 … 1,48; mỗi cặp: gốc | dựng). Cắt đáy hai bên: `cmp/bottom.png`.
- Một vòng sửa code: hình người giữ chỗ để trống ~26 % phía trên hộp (đầu ở ~0,66H) → sửa viewBox, đầu về ~0,55H. Không sửa gì khác.

## Quyết định dựng và nguồn
| Hạng mục | Giá trị dùng | Nguồn |
|---|---|---|
| Giấy nền | `#F0EADF` + filter `crumple` surfaceScale 50, multiply .5 | textures §2, colors §2 `C.paper` |
| Viền báo | 7 mảnh/bên, rộng 3–7 %W (+lồi 1 %W), cao 12–30 %H, chữ giả 13 px `#6B6358` .7, 2 cột, mép trong xé 10 px, bóng | textures §4, §3 |
| Dải đen đáy | y 93–100 %, mép trên răng cưa biên độ 17 px bước 8–14, sợi trắng 3 px | layout §5, textures §3 |
| Cọ góc | trên x 88–100 % y 0–2,3 %; dưới-trái x 0–10 % y 89–97 % | layout §5, textures §5 |
| Màu | vàng `#F0C800`, đỏ `#E02030`, đen `#111111`, mực `#100808`, viền kem `#E0D8C8`, trắng sticker `#F4F0E8` | colors §2 C (không lấy `VOX.C` trong `components/vox.ts`: lệch) |
| Kiểu vào trang | **blob-zoom** (ảnh chủ đề mới sau trang collage) | transitions §3 "Chọn push hay blob-zoom", §6 |
| Mốc | t0 = 2,47 s gốc → khung 4; đốm 0→1 trong 6 khung `out(back(1.4))`; thẻ spring (d12, k220, m.6) từ khung t0+6, scale .3→1; trang cũ trượt ra phải t0+4→t0+12 `bezier(.5,0,.9,.6)` | transitions §6 (bảng + code), motion §4 |
| Đốm | Ø 40 %W tâm (45 %, 38,5 %) → nở 60 %W → lùi sau thẻ, ló ở mép trên x 35–55 %, y 19–21 % | transitions §6, layout §5, components §10 |
| Thẻ | x 3–95 %, y 20–52 %, nghiêng −1,75°, viền 1,25 %W deckle 4 px, bóng `4px 6px 6px rgba(40,30,20,.3)`, **không** băng dính | layout §5, textures §13, components §7 |
| AMERICA | vệt dạ quang tĩnh trong ảnh `#F0E848` normal .75 | textures §6 |
| Tay + kính lúp | trượt **bên trong** thẻ (overflow hidden) | components §7 — tốc độ/hướng **THIẾU** (dựng: trôi trái 70 px / 1,5 s) |
| Vòng đỏ | 1,15 vòng, bắt đầu phía phải, ~80 % rộng thẻ, nét 9 px rung, bắt đầu khung 34 (= cụm từ khoá − 8), vẽ 15 khung `inOut(quad)` | motion §2, §4, §8; components §13; textures §14 |
| Phụ đề | Montserrat 900 HOA, tâm y 75 %; "LOOK AT" 104 px pop ở khung 4; "THE MAP" `key` 137 px ở khung 42 (0,70 s); spring d11 k260 m.6 từ .45; viền kem 12 px paint-order; bóng `0 3px 6px`; cọ vàng sau cả cụm + 5 gạch đỏ | typography §6, motion §8, components §15 |
| Người | x 55–100 %, y 54–100 %, sticker viền trắng + bóng, trồi 40 %H trong 17 khung từ t0+4 `bezier(.15,.85,.3,1)`, **sau** phụ đề | layout §5 C4 + thứ tự lớp, motion §2, §4 |
| Ra trang | push ở 1,10 s (3,50 s gốc), cũ ra trái 8 khung, mới vào từ phải; người chìm 12 khung `in(quad)` | transitions §3, motion §2 "Ra" |
| Trang cũ / trang kế | **THIẾU** nội dung → thẻ xám giữ chỗ; chữ cụm mới lúc push **THIẾU** (giữ "THE MAP") | — |

## Bảng so
Đo màu: vùng giấy trống, khung 1080x1920 trích từ gốc (ffmpeg scale) và render; độ lệch chuẩn = độ sáng.

| Hạng mục | Gốc | Dựng | Kết quả |
|---|---|---|---|
| Giấy nền (y 56–68 %, t 1,30) | `#E3DED3`, std 6,4, p5–p95 211–231 | `#E4DED4`, std 6,5, 211–232 | **Khớp** |
| Giấy nền (y 80–90 %, t 1,48) | `#E3DDD3`, std 6,3, 211–231 | `#E5DFD4`, std 7,1, 211–233 | **Khớp** |
| Giấy nền (y 2–14 %, t 0,35) | `#E6E1D7`, std 6,7, 213–235 | `#E6E0D5`, std 6,5, 211–233 | **Khớp** (nếp gốc là nếp gãy thẳng; code ra "sần" tròn, đúng như textures §2 đã báo trước) |
| Viền báo xé | mảnh xé ngả vàng, chữ nhỏ mờ khó đọc | mảnh rõ, chữ 13 px đọc được từng từ, mép đều hơn | Lệch nhẹ |
| Dải giấy đen đáy | **không** phải dải đều: mảng giấy đen xé lượn sóng lớn (biên độ ~3–5 %H), cao ở hai góc (mép trên ~93–95 %), giữa khung hạ xuống ~98–99 %; đen có vân xám | dải đều full ngang từ y 93 %, răng cưa nhọn 17 px, đen phẳng `#101011` std 0 | **Lệch rõ** |
| Cọ góc | trên-phải và dưới-trái (dưới-trái là các nét cọ chéo) | đúng vị trí; dưới-trái là khối tròn | Khớp |
| Vàng | đốm `#F2CB07` | `#EFC700` | Khớp |
| Đỏ (vòng) | `#DD2D36` | `#DC2A36` | Khớp |
| Đen dải đáy | `#161614` có vân | `#101011` phẳng | Lệch nhẹ |
| Kem viền chữ / mực | viền kem sáng, mực đen ấm | như gốc | Khớp |
| Thẻ: vị trí, cỡ | x ~3–93 %, y ~20–52 % | x 3–95 %, y 20–52 % | Khớp |
| Thẻ: viền / băng dính / nghiêng / bóng | viền trắng mảnh deckle, không băng dính, nghiêng ~−1…−2°, bóng mềm | như gốc | Khớp |
| AMERICA dạ quang | vệt vàng chanh tĩnh sau chữ | như gốc | Khớp |
| Kiểu vào trang | blob-zoom: đốm vàng có thẻ thu nhỏ bên trong, thẻ phóng ra | blob-zoom | Khớp |
| Thời lượng / mốc vào trang | ở 0,07 đốm **đã đủ cỡ** (t0 thật ≈ 0,03, khung 2); 0,12 thẻ ~0,45 đã rời đốm; **0,20 thẻ đã nằm đúng chỗ** (~t0+10) | t0 = khung 4; thẻ bắt đầu phóng ở t0+6; 0,20 thẻ mới ~0,35; ở chỗ ~0,35 s (t0+17…20) | **Lệch rõ** (chậm ~8–10 khung) |
| Trang cũ ra | 0,12 trang cũ **đứng yên** dưới thẻ; 0,20 đã mất hẳn | trượt ra phải t0+4→t0+12 (0,12 đã lệch phải ~30 %) | Lệch nhẹ |
| Vị trí đốm | t0 tâm ~(42 %W, 27 %H), y ~12–43 %; đường phóng từ trên-trái | tâm (45 %, 38,5 %) theo transitions §6 | Lệch nhẹ |
| Đốm sau khi phóng | ló vàng ở mép trên-trái thẻ, x ~5–45 % | ló mép trên x 35–55 % | Lệch nhẹ |
| Vòng đỏ: thời điểm | 0,55 chưa có; 0,80 xong | bắt đầu 0,57, xong 0,82 | Khớp |
| Vòng đỏ: cỡ, nét | ~80 % rộng thẻ, nét đỏ mảnh rung | 80 %, 9 px | Khớp |
| Nội dung động trong thẻ (tay + kính lúp) | kính lúp trượt **sang phải** nhanh: tâm kính ~25 % → ~60 % rộng thẻ từ 0,35 → 0,80 s (~0,75 rộng thẻ/s) | trôi trái 70 px / 1,5 s | **Lệch rõ** (hướng dẫn THIẾU) |
| Phụ đề: font, cỡ, vị trí | Montserrat-like Black HOA, tâm y ~74,5 %, cụm thường ~85 %W, cụm từ khoá to hơn | 104 / 137 px, tâm 75 % | Khớp |
| Phụ đề: pop | cụm mới nhỏ ở khung đầu rồi bật vượt | như gốc (0,07 nhỏ, 0,12 đủ) | Khớp |
| Phụ đề: cọ vàng + gạch đỏ | một vệt cọ sau cả cụm từ khoá, 4–5 gạch đỏ đứt | như gốc | Khớp |
| Thứ tự lớp người – phụ đề | phụ đề đè lên người | như gốc | Khớp |
| Người: vị trí | x ~55–95 %, đỉnh đầu ~52 %H | x 55–100 %, đỉnh đầu ~55 %H (sau sửa) | Khớp |
| Người: thời điểm trồi | 0,12 đỉnh đầu đã ló ở đáy; 0,20 gần xong | bắt đầu 0,13 (t0+4), 0,20 gần xong | Lệch nhẹ |
| Push ra trang ở 1,10 s + người chìm | 1,30 trang mới đã ở chỗ, người đã chìm | như gốc | Khớp |
| Phụ đề đổi cụm ở push | cụm mới ("SO I") | giữ "THE MAP" (chữ THIẾU trong đề) | Lệch nhẹ |
| Tổng thể | — | bố cục, màu, chữ, nhịp phụ đề, vòng đỏ khớp; lệch ở tốc độ blob-zoom, dải đen đáy, chuyển động trong thẻ | — |

**Mức khớp: ~73 %** (24 hạng mục: 14 Khớp, 7 Lệch nhẹ, 3 Lệch rõ; Khớp = 1, nhẹ = 0,5). Vòng 1 là 65 %. Ba lỗi lớn vòng 1
(kiểu vào trang, giấy tối/phẳng, vai trò đốm/băng dính/viền thẻ + lớp người–phụ đề) **đều đã khớp** ở vòng 2.

## Sửa hướng dẫn (còn lại)
1. **transitions.md §6 + components.md §20 · mốc blob-zoom**: mã mẫu (spring `fr − 6` sau khi đốm nở xong) mâu thuẫn với
   bảng (thẻ phóng t0+2 → t0+12), và t0 ghi 2,47 s là trễ: ở 2,47 s đốm đã đủ cỡ. Đo: t0 ≈ 2,43 s (local 0,03); thẻ rời đốm
   ~t0+5, nằm đúng chỗ ~t0+10. Sửa mã: spring bắt đầu `fr − 2`, stiffness cao hơn (~300) hoặc nội suy `[2, 10]` có vượt nhẹ;
   ghi t0 = 2,43 s.
2. **textures.md §3 + layout.md §5 · dải đen đáy**: không phải dải đều y 93–100 % răng cưa nhọn. Gốc là **mảng giấy đen xé
   lượn sóng lớn** (biên độ 3–5 %H, bước 60–150 px, mép mềm), cao ở hai góc (~93–95 %), hạ ở giữa (~98–99 %), có vân xám
   (hạt ~0,1). Đổi tham số: biên độ 50–90 px, bước 60–150 px, thêm sóng thấp tần (sin) + răng nhỏ 4–6 px; đen có vân.
3. **components.md §7 / motion.md §2 · nội dung động trong thẻ**: thêm số đo — tay + kính lúp trượt **ngang sang phải**
   ~0,35 rộng thẻ trong 0,45 s (~0,75 rộng thẻ/s, gần tuyến tính), đi qua vùng được khoanh trước khi vòng đỏ vẽ.
4. **transitions.md §6 · vị trí đốm và trang cũ**: ví dụ này đốm tâm ~(42 %W, 27 %H) (y 12–43 %), không phải y 22–55 %;
   đốm sau khi phóng ló ở mép **trên-trái** thẻ (x 5–45 %). Trang cũ ở 2,52 s vẫn **đứng yên** dưới thẻ và biến mất trước
   2,60 s (bị che/unmount), không thấy trượt ra phải: ghi rõ "đứng yên, unmount khi thẻ phủ (~t0+8)" cho trường hợp này.
5. **motion.md §4 · người trồi**: bắt đầu ~t0+2 (đỉnh đầu ló ở 2,52 s), không phải t0+4.
6. **components/vox.ts**: `VOX.C.yellow #F6CD51`, `red #E42531`, `paper #F0EADF` lệch `colors.md` (`#F0C800`, `#E02030`;
   `paper` là màu nền dựng nên đặt tên `paperBase`). Đồng bộ token với colors.md §4.
7. **textures.md §4 · viền báo**: chữ giả nên nhỏ/mờ hơn (≤ 10 px, opacity .45, hơi nhoè) và mảnh ngả vàng không đều;
   13 px opacity .7 đọc được từng từ, khác gốc.

## Ghi chú
- Luật người dùng (rules.md "CTA và mọi cảnh người"): bản dựng dùng silhouette giữ chỗ; video thật thay bằng ảnh tư liệu cắt
  nền hoặc biểu tượng, không ảnh người dẫn.
- Chưa có component C trong `components/` (PaperBg C, PhotoCard, BrushBlob, SubtitleChunk, BlobZoom, PushTransition):
  đã viết tay trong `PageC.tsx` theo đặc tả; có thể chuyển vào `components/` khi sửa xong mục 1–3.
