# collage
Trạng thái: 0 ref đã học · 0 video Claude đã làm · cập nhật 2026-12-01

## Luật cứng riêng

## Nên
- Giấy cắt có vân, nhân vật cartoon cử động kiểu rối giấy, nhiều lớp parallax (Starbucks r2s3, 5; Mamos r1s3, 5). (từ vòng chấm · tin cậy vừa)
- Minh hoạ in lụa giấy ấm, hoa văn dân gian (Biggest Story r4s4, 5). Không khí vui tươi, hoài cổ ấm, hợp quảng cáo và trailer.
- **Collage punk tạp chí:** ảnh người halftone, giấy báo, băng dính; chữ cắt báo kiểu ransom note, mỗi cụm 1-3 từ một nền
  (đỏ `#E2302A`, cobalt `#2E57C8`, đen), hiện từng cụm theo lời; hồng `#F2A7C3` làm nền nhấn. Không khí nghịch, hơi điên.
  (Kuarere r6s1, 5 · style + hình + không khí +)
- **Lớp ảnh/giấy trượt vào và dán đè lên lớp cũ** làm chuyển cảnh; lớp mới vào liên tục nên gần như không khung nào đứng
  yên dù cảnh dài (r6s1: ~5 s/cảnh, chỉ 3% khung đứng yên · chuyển cảnh +). Vật thể **bật vào, rung nhẹ kiểu stop-motion
  giả** (r6s1 · chuyển động +).
- **Nhân vật vector phẳng phủ vân giấy** đặt giữa vật cắt ảnh (polaroid, bản đồ, cây cọ halftone); nền cam đào `#F2C9A5`,
  kem `#F7E6D3`, nhấn cam đỏ `#E2603A`, xanh than `#3B4A6B`; vật **biến hoặc trượt sang cảnh sau, không cắt cứng**; trôi
  nhẹ, nảy ít. (Nomad Nest r6s2, 5 · style + hình + chuyển cảnh + chuyển động +)
- Chất liệu: halftone, vân giấy, mép xé, riso grain, giấy kẻ ô, ảnh đen trắng cắt (r6s1, r6s2, r6s3 · hình +).
- Cắt cứng đổi màu nền mỗi bước, số grotesk khổng lồ tràn khung (CARTEL r6s3, 4 · chuyển cảnh +).
- Ảnh cổ phục chế màu cắt rời đặt trong không gian phẳng siêu thực, lớp trôi chậm (Bhub r6s6, 4 · style + không khí +
  chuyển động +).

## Tránh
- Stop-motion đất sét + giấy cho intro sự kiện, kết màn tối (r1s7, 2).

## Đang theo dõi
- **Nhịp:** r6s2 (~5 s/cảnh, 38% khung đứng yên) "Rất thích" và r6s6 (cảnh ~15 s) "Thích" lệch với yêu cầu chung 1-2 s/cảnh
  trong `motion-taste.md`. Chưa đổi luật nhịp; đang hỏi bạn.
- Collage biên tập điềm tĩnh: tranh khắc giải phẫu, chữ nhỏ tô đỏ từ khoá (r6s4) chỉ "Bình thường".

## Video Claude đã làm theo style này
| Ngày | Video | Điểm | Nhận xét | Đã sửa gì |
|---|---|---|---|---|

## Lịch sử
- 2026-11-23: tạo style; gieo luật từ các vòng chấm motion-taste (24+ mẫu) và thử nghiệm AB1. Chưa có ref riêng.
- 2026-11-25: thêm `STYLE.md` (11 mục bất biến: bản chất / không phải gì, chất liệu, màu, chữ, chuyển động, camera,
  âm thanh, native moves, lỗi, engine, không gian biến thể; khung học từ Lemo-Opuscar, viết lại theo gu ở file này),
  engine Remotion `components/` (giấy có độ dày, bóng theo độ cao, giật từng 2 khung, camera mượt, mép xé, chữ trên
  giấy, xuyên lỗ, cue SFX), `scripts/bake_collage.py`, bài kiểm `example/`, viết lại `recipe.md`. Không đổi luật ở
  file này. Bỏ cách cũ "bóng cứng lệch cố định 8px 10px" (làm mặt bàn phẳng: `STYLE.md` §9).
- 2026-11-26: video thử "Hai bánh, hơn 200 năm" dùng Bodoni 72 / Didot / Rockwell, bị thiếu dấu (ơ, Ạ do font dự phòng
  vẽ). `fontcheck.mjs` nâng cấp kiểm từng ký tự; `STYLE.md` §4 ghi danh sách font đạt / không đạt.
- 2026-12-01: thêm 6 Nên + 2 Đang theo dõi từ motion-taste vòng 6 (r6s1-r6s4, r6s6), bạn duyệt.
