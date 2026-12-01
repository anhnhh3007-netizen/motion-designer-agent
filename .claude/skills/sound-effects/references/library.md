# Thư viện tiếng và cách giữ âm thanh hợp với hình

Đọc file này khi chọn hoặc thiết kế tiếng. Nguyên tắc: **mỗi tiếng phải có một nguyên nhân nhìn thấy trên hình, và mỗi
chuyển động quan trọng phải có tiếng hoặc được cố ý để im.** Một tiếng sai còn tệ hơn không có tiếng.

## Mục lục
1. Thư viện 12 tiếng (chọn theo sự kiện hình)
2. Thông số theo hình
3. Không có tiếng nào hợp: thiết kế tiếng mới → file của người dùng → im lặng
4. Công thức tiếng (recipe)
5. Thiết kế từ tính chất vật lý của hình
6. Kiểm tra hình ↔ tiếng

## 1. Thư viện 12 tiếng
Định nghĩa trong `scripts/sounds.mjs` (`LIB`) của skill sound-effects. Độ to mặc định đã đo (EBU R128) và xếp theo thứ bậc.

| Sự kiện hình | Tiếng | Đặc tính | Độ to mặc định |
|---|---|---|---|
| Khoảnh khắc lớn: logo, CTA (trên phách mạnh) | `thump` | sine trượt xuống 110→45 Hz, có điểm chạm | −23 LUFS |
| Đóng dấu, khoá lại, chốt | `stamp` | thump ngắn + tiếng giấy | −25 |
| Vật rơi / đáp xuống, dừng lại | `land` | trầm, ngắn, có tiếng chạm | −27 |
| Khối lớn quét / lia / biến hình, chuyển cảnh | `whoosh` | nhiễu lọc mềm, to dần rồi nhỏ dần, **kết thúc đúng lúc vật đáp** | −31 |
| Vật nhỏ bật ra / phóng lên | `pop` | tam giác trượt lên 520→1250 Hz | −32,5 |
| Dồn trước khoảnh khắc lớn | `rise` | nhiễu + sine lên dần, dừng ở cuối | −33 |
| Bật/tắt công tắc, đổi chế độ | `toggle` | 2 nốt lên (`pitch` < 1 cho chiều tắt) | −34 |
| Vật nhỏ trượt ngắn | `swipe` | whoosh ngắn, dải giữa | −35 |
| Con trỏ nhấn, bấm nút | `click` | sine rất ngắn, giòn | −36 |
| Lấp lánh, loá sáng, hiện ra nhẹ | `shimmer` | chuỗi nốt cao mờ dần | −38 |
| Bộ đếm số chạy | `count` | chuỗi tick nhanh dần rồi chậm lại (dài theo `len`) | −41 |
| Mỗi ký tự khi chữ tự gõ | `tick` | rất ngắn, rất nhỏ | −46 |

Thứ bậc độ to: `thump > stamp > land > whoosh > pop > rise > toggle > swipe > click > shimmer > count > tick`.

### Tiếng xúc giác (`TACTILE`, 22 tiếng, 2026-11-27)
Tiếng vật thật (giấy, gỗ, nhựa, kim loại cơ) cho video kiểu tư liệu / cắt dán (style vox: bảng ánh xạ ở
`motion-styles/vox/sound.md`). Mỗi tiếng có `tier` = tiếng cũ cùng bậc độ to (đã đo EBU R128, chỉnh gain cho khớp) và đứng
ngay sau tiếng đó trong `LOUDNESS_ORDER`. Công thức dùng thêm `crackle` (chuỗi xung ngẫu nhiên có seed: giấy, băng dính,
khoá kéo, phấn) và `trem` (rung biên độ: động cơ polaroid, đồng xu xoay); `ends: true` = tiếng kết thúc đúng thời điểm cue.

| Tiếng | Sự kiện hình | Bậc |
|---|---|---|
| `drawer_slam` | khoảnh khắc lớn, câu kết | thump |
| `breaker_on` | vào chương tối, bật màn hình lưu trữ | stamp |
| `vhs_snap` | cắt sang cảnh lưu trữ, whip | land |
| `page_flick` · `paper_tear` · `velcro_rip` · `cloth_swish` | push / lật trang · giấy xé · wipe khối màu · blob, bay xuyên | whoosh |
| `shutter_snap` · `polaroid_eject` · `box_lid_pop` | ảnh chớp hiện, jump zoom · thẻ ảnh trượt ra · thẻ lớn bật mở | pop |
| `match_strike` | dồn trước điểm nóng (kết thúc ở t) | rise |
| `sticky_peel` · `switch_flick` | dán nhãn băng dính · hộp nhãn mở | toggle |
| `paper_place` · `pencil_scratch` · `chalk_drag` · `zipper` | ảnh / giấy đặt xuống · nét vẽ tay · vệt tô, nét trên nền tối · dây đỏ chạy | swipe |
| `button_click` · `wood_tap` | từ khoá bật · nhãn / số bật | click |
| `typewriter_bell` · `coin_spin` | hết dòng gõ · bộ đếm số cuộn | shimmer |
| `typewriter` | gõ từng ký tự | count |

Nghe thử cả 22 tiếng: `~/Downloads/vox-tactile-sfx/out/vox-tactile-sfx/vox-tactile-sfx.mp4` (tên tiếng hiện trên hình).
Tiếng nền không bao giờ lấn tiếng chính.

## 2. Thông số theo hình
`sfx.mjs` tự xem hình (`autosound.mjs`, cho cả trang canvas lẫn file video) và điền các thông số mà cue chưa ghi:

| Trên hình | Thông số | Tiếng |
|---|---|---|
| Vị trí vật (trái/phải) | `pan` | tiếng phát từ phía đó |
| Hướng chuyển động | `panFrom` → `panTo` | whoosh / swipe chạy theo |
| Cỡ vật (nhỏ ↔ to) | `pitch` | nhỏ → cao, to → trầm |
| Diện tích thay đổi | `vol` (tương đối, 1 = mặc định) | lớn → to hơn, trong khung thứ bậc |
| Thời gian chuyển động | `len` | whoosh dài đúng bằng chuyển động |
| Tốc độ | `bright` | nhanh → sáng hơn (tối đa 1,1 để không chói) |

Tự phát hiện được: cắt cảnh, khối lớn quét/lia (→ whoosh), vật bật ra (→ pop), vật rơi rồi dừng (→ land), vật nhỏ
trượt (→ swipe), khối lớn đổi đột ngột trên phách mạnh (→ thump). Những thứ cần hiểu nghĩa (click, tick, count,
toggle, stamp, shimmer, rise) thì khai báo trong `window.CUES` của trang hoặc `--cues cues.json`. Cue khai báo luôn thắng cue tự động.
`tick` và `count` theo nhịp gõ trên hình nên không bị kéo vào hit; cue nào cần giữ nguyên thời điểm thì ghi `snap: false`.

## 3. Không có tiếng nào trong thư viện hợp
Theo đúng thứ tự:
1. **Thiết kế tiếng mới** bằng công thức (mục 4), dựa trên tính chất vật lý của thứ đang chuyển động (mục 5).
   Khai báo trong `window.SOUNDS` của trang, hoặc file JSON truyền bằng `--sounds` (hay `<out>/sounds.json`), rồi dùng tên đó làm `type` của cue.
   Ghi `use` (dùng cho sự kiện gì) và `lufs` (đo bằng `check.mjs` hoặc ước theo tiếng gần giống) để kiểm tra
   thứ bậc. Nếu tiếng dùng lại được cho video khác, đề xuất người dùng thêm vào `LIB`.
2. **File của người dùng** (tiếng thương hiệu, tiếng có sẵn): `{ t, type: 'file', src: 'đường/dẫn.wav', gain, pan }`.
   Không tự tải tiếng từ mạng.
3. **Im lặng có chủ đích**: `{ t, type: 'silence', why: 'lý do' }`. Khi đó để nhạc tự nhấn ở chỗ đó (thêm một
   nốt hoặc một kick vào file nhạc) nếu cần điểm nhấn.

## 4. Công thức tiếng (recipe)
```js
window.SOUNDS = {
  droplet: { use: 'giọt nước rơi vào chữ', len: 0.3, gain: 0.35, lufs: -33, layers: [
    { osc: 'sine', f: [500, 1600], curve: 'exp', rate: 60, env: { type: 'perc', a: 0.001, d: 16 } },
    { osc: 'noise', filter: { type: 'bp', f: [2000, 6000] }, env: { type: 'perc', a: 0.0005, d: 120 }, gain: 0.3 }] },
};
```
| Trường | Ý nghĩa |
|---|---|
| `osc` | `sine` (tròn, sạch), `triangle` (ấm), `square` (rỗng, kiểu 8-bit), `saw` (gắt), `noise` (gió, giấy, xì) |
| `f: [f0, f1]` | cao độ trượt từ f0 tới f1 (Hz); `curve: 'exp'` về f1 rất nhanh với tốc độ `rate`, `'lin'` đều theo `len` |
| `env` | `perc {a, d}`: đánh rồi tắt (d lớn = tắt nhanh) · `swell`: to dần rồi nhỏ dần · `ramp`: to dần, dừng ở cuối · `hold {a, h, r}` |
| `filter` | `lp`/`hp` với `f: [cắt đầu, cắt cuối]` (trượt) · `bp` với `f: [mép dưới, mép trên]` |
| `gain`, `delay`, `len` | độ to của lớp, lớp bắt đầu muộn bao nhiêu giây, độ dài riêng của lớp |

## 5. Thiết kế từ tính chất vật lý của hình
| Tính chất | Chọn |
|---|---|
| Nặng ↔ nhẹ | trầm (60–200 Hz, tắt chậm) ↔ cao (800–3000 Hz, tắt nhanh) |
| Cứng (kim loại, kính) | sine/triangle cao, tắt chậm (d 6–12), thêm 1–2 nốt hoà âm |
| Mềm (vải, giấy, mây) | noise qua `bp`/`lp`, `swell`, không có điểm chạm gắt |
| Chất lỏng (nước, giọt) | sine trượt LÊN nhanh (`exp`, rate 40–80) + tiếng tách rất ngắn |
| Ánh sáng, số, giao diện | sine/triangle sạch, ngắn, cao; chuỗi nốt cho "lấp lánh" |
| To ↔ nhỏ | `pitch` thấp hơn và `vol` lớn hơn cho vật to |
| Nhanh ↔ chậm | len ngắn, `bright` cao ↔ len dài, tối hơn |
| Đi vào ↔ đi ra | cao độ trượt lên ↔ trượt xuống; `toggle` dùng `pitch` < 1 cho chiều tắt |

## 6. Kiểm tra hình ↔ tiếng
`sfx.mjs` ghi `<out>/sound_report.md`: bảng (thời điểm, tiếng, sự kiện trên hình, độ to, vị trí, lý do) và
cảnh báo cho năm lỗi:
1. **Vô cớ**: tiếng không trùng chuyển động nào đo được. Nếu cố ý (vd cú bấm chuột quá nhỏ để thấy trên lưới),
   ghi `cause` cho cue đó.
2. **Bỏ sót**: chuyển động lớn (cắt cảnh, quét, vùng ≥ 20%) không có tiếng. Thêm cue hoặc cue `silence` có lý do.
3. **Lệch bên**: tiếng một bên, vật bên kia.
4. **Sai thứ bậc**: tiếng nhỏ hơn trong thứ bậc lại to hơn tiếng lớn hơn quá 1 LU.
5. **Quá dày**: hơn 4 tiếng trong 1 giây (không tính tick/count).

Đọc báo cáo, sửa đến khi không còn cảnh báo (hoặc mỗi cảnh báo còn lại có lý do ghi trong cue), rồi mới render.
Gửi người dùng bảng này cùng video khi họ cần duyệt âm thanh.
