# Âm thanh · vox: tiếng xúc giác (tactile SFX)

Vox là **bàn tư liệu có thật**: ảnh in, giấy, băng dính, máy chữ, máy ảnh, con dấu. Tiếng hiệu ứng vì thế là **tiếng vật thật
chạm nhau** (giấy, gỗ, nhựa, kim loại cơ), không phải tiếng giao diện điện tử (pop/tick sine). Bảng dưới thay bảng tiếng ở
`STYLE.md` §7. Mọi tiếng tổng hợp bằng code trong `sound-effects/scripts/sounds.mjs` (`TACTILE`, 22 tiếng, 2026-11-27), đã đo
độ to (EBU R128) và xếp đúng bậc với tiếng cũ cùng `tier`. Cue sinh tự động từ mốc component: `components/cues.ts`.

Nguồn ý tưởng: danh sách "Tactile SFX" người dùng gửi (2026-11-27): paper movement, circuit breaker on, quick page flick,
sticky note peel, film camera shutter snap, polaroid eject pop, VHS cassette snap-in, typewriter, mechanical button click,
pencil scratch, chalk drag, zipper, cloth movement, coin spin on table, wood block tap, drawer slam, light switch flick,
velcro rip, box lid pop open, match strike.

## 1. Bảng sự kiện hình → tiếng

| Sự kiện trên hình (component) | Tiếng | Thay tiếng cũ | Bậc độ to | Ghi chú / chế độ |
|---|---|---|---|---|
| Ảnh / mảnh giấy đặt xuống bàn (`Cutout` pop / rise / slide) | `paper_place` | `pop` | swipe (−35) | mọi chế độ; 08 cắt sát dùng nhỏ hơn (`vol` 0,7) |
| Thẻ ảnh trượt ra (`Cutout kind="card"`) | `polaroid_eject` | `pop` | pop (−32,5) | dùng cho ảnh "mới chụp", tối đa 1–2 lần / video |
| Ảnh hiện bằng chớp / jump zoom (`JumpZoom`, 09) | `shutter_snap` | `thump` | pop (−32,5) | đúng khung phóng |
| Từ / chữ bật (`WordByWord`) | `button_click` | `pop` / `click` | click (−36) | chỉ từ khoá + từ cuối câu có tiếng; từ thường im (tránh dày) |
| Nhãn, số, tag bật nhỏ | `wood_tap` | `click` | click (−36) | 08 (nền phẳng, ấm) ưu tiên `wood_tap` thay `button_click` |
| Gõ từng ký tự (`TypeOn`, `TapeLabel`) | `typewriter` (+ `typewriter_bell` ở cuối dòng dài) | `tick` | count (−41) | gom 1 tiếng / 2 ký tự |
| Nét vẽ tay: khoanh, X, mũi tên, gạch (`HandDrawnMark`) | `pencil_scratch` | `swipe` | swipe (−35) | dài đúng thời gian vẽ (`len`) |
| Vệt dạ quang / nét trên nền tối (`Highlighter`, nét ở chương tối) | `chalk_drag` | `swipe` | swipe (−35) | |
| Nhãn băng dính dán lên (`TapeLabel`) | `sticky_peel` | `toggle` | toggle (−34) | |
| Hộp nhãn mở (`CalloutBox`) | `pencil_scratch` (đường dẫn) → `switch_flick` (hộp mở) | `swipe` → `toggle` | swipe / toggle | |
| Dây đỏ chạy nối các điểm (`RedString`) | `zipper` | `swipe` | swipe (−35) | `len` = tổng thời gian dây chạy |
| Con dấu dập (`Stamp`) | `stamp` (giữ) | — | stamp (−25) | đã là tiếng vật lý: thud + giấy |
| Bộ đếm số cuộn rồi dừng (`Counter`, `CounterRoll`) | `coin_spin` | `count` | shimmer (−38) | `len` = thời gian đếm; tiếng chạm cuối trùng số cuối |
| Chuyển cảnh blob / bay xuyên / wipe khối lớn | `cloth_swish` | `whoosh` | whoosh (−31) | kết thúc đúng lúc cảnh mới đọng |
| Chuyển cảnh push / lật trang / blur cut | `page_flick` | `whoosh` | whoosh (−31) | |
| Chuyển cảnh giấy xé (`TearReveal`) | `paper_tear` | `whoosh` | whoosh (−31) | |
| Wipe khối màu đỏ sang chương (`ColorWipe`) | `velcro_rip` | `whoosh` | whoosh (−31) | giật mạnh, hợp wipe nhanh 0,25 s |
| Cắt sang cảnh lưu trữ / whip (09) | `vhs_snap` | `land` | land (−27) | |
| Vào chương tối / bật màn hình lưu trữ | `breaker_on` | `thump` | stamp (−25) | một lần mỗi chương tối |
| Thẻ / hộp lớn bật mở, lộ đáp án (vd thẻ "2027") | `box_lid_pop` | `pop` | pop (−32,5) | |
| Dồn trước điểm nóng / từ khoá gây sốc | `match_strike` | `rise` | rise (−33) | dùng ít: 1–2 lần / video |
| Khoảnh khắc lớn, câu kết, chốt | `drawer_slam` | `thump` | thump (−23) | một lần, trên phách mạnh |

## 2. Theo chế độ (gợi ý, chế độ tự do bốc theo chương)
| Chế độ | Tiếng chủ đạo | Bớt dùng |
|---|---|---|
| vox-08 flat cutout | `wood_tap`, `cloth_swish`, `velcro_rip` (wipe đỏ), `paper_place` nhỏ | `typewriter`, `vhs_snap` |
| vox-09 archive screen | `typewriter`, `vhs_snap`, `shutter_snap` (jump zoom), `page_flick` (blur cut), `breaker_on` (chương tối) | `paper_place`, `sticky_peel` |
| vox-10 bàn hồ sơ giấy | `paper_place`, `page_flick`, `pencil_scratch`, `sticky_peel`, `zipper`, `stamp`, `cloth_swish` | `vhs_snap` |
| tự do | theo nền + kiểu ảnh của chương: giấy / kraft / báo → bộ vox-10; xám / đen lưu trữ → bộ 09; nền phẳng → bộ 08 | |

## 3. Luật
- Mỗi tiếng có vật nhìn thấy gây ra nó (skill `sound-effects`); tiếng xúc giác **không** dùng cho thứ không phải vật (ánh sáng, số trừu tượng) — khi đó dùng tiếng cũ (`shimmer`, `count`) hoặc im.
- Có lời đọc: SFX trộn ở 0,4 (mặc định `mix_vo.mjs`), từ thường không có tiếng, tối đa 4 tiếng / giây.
- Một tiếng "đinh" (`drawer_slam`, `breaker_on`, `match_strike`, `polaroid_eject`) dùng ít, để còn sức nặng.
- Nhạc + SFX + giọng về −14 LUFS; đỉnh ≤ −1 dBTP (limiter của `mix_vo.mjs` / `render.mjs`).
