# Công thức dựng: collage - Collage giấy cắt / mixed media (chỉ khi người dùng yêu cầu)
Khung chung, thứ tự ưu tiên và cách chọn style: `motion-styles/SKILL.md`. Style là gì (bất biến): `STYLE.md`. Luật đã
duyệt và gu: `rules.md` (đứng trên cả hai file này).

`$C = ~/.claude/skills/motion-styles/collage`

## 1. Tài sản hình (điểm dừng nếu cần ảnh sinh)
Code vẽ giấy màu, mặt bàn, chữ, bóng, chuyển động. **Chủ thể và nhân vật phải là ảnh** (luật AB1: không giả vẽ tay
bằng code). Một trong ba nguồn, ghi vào `CREDITS`:
- ảnh của người dùng;
- ảnh public domain / CC0 (tranh khắc, tem, ảnh cũ), tải về chỉ khi người dùng đồng ý từng lần;
- ảnh sinh bằng image MCP: liệt kê từng ảnh, số credit, chờ duyệt. **Mọi ảnh dùng chung một mô tả phong cách** và mô
  tả phải giúp cắt: *"một vật duy nhất, in phẳng (in lụa / tranh khắc / minh hoạ giấy), ánh sáng đều, nền trắng trơn,
  không bóng đổ, không chữ"*. Ảnh đã duyệt làm tham chiếu cho ảnh sau.
- Nhân vật rối giấy: sinh hoặc cắt **từng bộ phận riêng** (đầu, thân, tay trên/dưới, chân), mỗi phần một PNG, chồng lấn
  ở khớp vài chục px để xoay không hở.

Không có ảnh và người dùng không cho sinh: nói rõ trước khi dựng là chỉ làm được bản "giấy màu + chữ + hình học" (mức
trung bình), không dựng chủ thể bằng nét vẽ code.

## 2. Nướng tài sản (một lần, trước khi dựng cảnh)
```bash
A=out/<tên>/assets/collage; mkdir -p $A
python3 $C/scripts/bake_collage.py paper $A/paper.png                           # texture bàn / giấy, lát liền
python3 $C/scripts/bake_collage.py cutout anh.png $A/vat.png --margin 6         # PNG nền trong hoặc nền trắng trơn
python3 $C/scripts/bake_collage.py cutout khac.jpg $A/khac.png --mode ink       # ảnh xám → mực trên giấy kem
python3 $C/scripts/bake_collage.py cutout nv.png $A/nv.png --mask nv_mask.png   # cắt chính xác (khe giữa dây, tay…)
python3 $C/scripts/bake_collage.py halftone anh_chup.jpg $A/bao.png --width 600 # ảnh chụp → mẩu báo
```
- Tự tách nền chỉ đúng với nền sáng trơn. Vùng nền bị bao kín (khe giữa dây khinh khí cầu, lòng quai cốc) sẽ bị giữ
  lại như giấy chưa khoét; cần khoét thì đưa `--mask`.
- Viền 4–8 px ở cỡ dùng thật; ảnh to thì chỉnh `--max` để không phải thu nhỏ nhiều trong cảnh (viền sẽ mảnh đi).

## 3. Dựng cảnh bằng engine
Chép engine: `cp $C/components/*.ts* src/collage/`, rồi `import { … } from "./collage"`. Màu lấy từ style guide:
bọc cảnh trong `<ThemeCtx.Provider value={{ table, card, ink, edge, back, fringe, shadow }}>`.

| Việc | Dùng |
|---|---|
| Mặt bàn + camera rostrum mượt | `<Rostrum cam={camAt(keys, t)} table="assets/collage/paper.png">` |
| Parallax nhiều tầng | `<Plane h={0.1..0.4}>` bọc các mảnh ở tầng cao |
| Tờ giấy màu xé (trời, đất, đĩa nắng, dải giấy) | `<TornPaper x y w h color seed shape texture />` (`shape`: `rect`, `ellipse` hoặc đa giác) |
| Cut-out ảnh | `<CutOut src w h p={pose(keys, t, id)} anchor />` |
| Chuyển động giấy | `pose()` + preset `slide`, `slap`, `drop`, `flip`; khớp rối giấy: `hinge`, `swing` |
| Chữ trên giấy | `<Slip text font size type cps />` (đánh máy), `<Ransom text … />` (chữ cắt báo) |
| Chuyển cảnh xuyên lỗ | `<ThroughHole t t0 t1 from hole a={(cam) => <A cam={cam}/>} b={<B/>} />` |
| Tiếng | trong `src/cues.ts`: `pieceCues(keys, "tên", { pan, size })`, `typeCues`, `ransomCues`. Export keyframe từ cảnh để tiếng và hình dùng chung một mốc |

Quy tắc khi viết cảnh:
- Keyframe của mảnh tính theo giây và đặt theo `wordAt` / `onBeat`. Mảnh tự giật từng 2 khung; **camera không giật**.
- Mảnh chờ giữa hai lần chuyển động: lặp lại keyframe ở cùng vị trí, engine tự để mảnh đứng im (không rung tay).
- Rối giấy: mỗi bộ phận là một `CutOut` có `anchor` ở khớp. Lồng các `div` theo cây khớp (thân → cánh tay trên →
  cánh tay dưới), góc lấy từ `hinge` / `swing`.
- Một chủ thể mỗi khung, ≤ 20 mảnh đang bay, chừa vùng phụ đề ở đáy.
- Ví dụ chạy được (chỉ để xem cách gọi, **không phải mẫu thiết kế**): `$C/example/`.

## 4. Nhịp và chuyển cảnh mặc định
- Cứ 1–2 s có một sự kiện giấy (mảnh vào, lật, chữ đập, camera đổi hướng). Cảnh được giữ lâu nếu bên trong liên tục
  có mảnh mới.
- Chuyển cảnh trong chất liệu, xoay vòng giữa: xuyên lỗ; tờ giấy trượt đè; lật tờ; whip pan (`ease: "whip"`) có đường
  nối giấy; match cut trên cùng một mảnh. Không dissolve.

## 5. Kiểm trước khi giao (thêm vào `motion-critique`)
- [ ] Mọi cut-out có viền giấy mỏng, xơ và có bóng; không mảnh nào trông như sticker.
- [ ] Bóng cùng một hướng sáng; mảnh đang bay có bóng xa và nhoè hơn mảnh nằm bàn.
- [ ] Mảnh giật 12 hình/giây, camera mượt (xem dải khung 0,05 s quanh một cú lia).
- [ ] Không có chữ trôi tự do; mọi chữ nằm trên mẩu giấy.
- [ ] Không có phóng to mượt hay fade giữa hai mảnh.
- [ ] Ảnh cùng một "lần in" (mực, độ tương phản); không lẫn thời kỳ ngoài chủ đích.
- [ ] Mỗi mảnh vào / chạm / lật có tiếng giấy đúng loại, đúng bên.
- [ ] Đọc được trên điện thoại (`rmx.mjs contact --phone`).

## 6. Mức làm được
- Có ảnh (của người dùng, PD/CC0 hoặc ảnh sinh) + engine: **tốt**. Đây là style hợp code nhất trong nhóm thủ công.
- Chỉ code: giấy màu, chữ, hình học. Mức trung bình, dễ phẳng; báo người dùng trước khi dựng.
