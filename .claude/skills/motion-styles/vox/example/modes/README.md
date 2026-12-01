# Bài kiểm 4 chế độ vox (2026-11-27)
Cùng một nội dung (ngày gõ ra, câu "The budget was rejected" với từ khoá, ảnh tư liệu + hình màu sau ảnh, khoanh/con dấu,
nhãn hộp) dựng qua 5 bảng phong cách: vox-08 · vox-09 sáng · vox-09 tối · vox-10 · tự do (seed 7, chương 1), mỗi đoạn 3,2 s,
nối bằng chuyển cảnh chính của bảng sau (`LookTransition`). 1080×1920, 60 fps. **Không phải mẫu thiết kế.**

Chạy lại: thư mục mới → `node ~/.claude/skills/motion-remotion/scripts/rmx.mjs init vox-modes --w 1080 --h 1920 --fps 60 --dur 16`,
chép `../../components/*` vào `src/vox/`, `Video.tsx` + `look.json` vào `src/`, ba ảnh bất kỳ vào `out/vox-modes/assets/raw/`
(`lecornu.jpg`, `paris5nov.jpg`, `reims.jpg`), rồi `npx tsc --noEmit -p .` và
`rmx.mjs contact vox-modes --times 0.08,1.2,2.9,3.3,4.4,6.1,6.55,7.6,9.0,9.75,10.9,12.3,12.95,14.0,15.6`.

Đã kiểm (`modes-check.jpg`): tsc sạch; 08 nền phẳng + mảng đỏ, ảnh sepia cắt sát, từ khoá đổi màu, bậc 12 fps; 09 scanline +
lệch RGB + halftone, từ khoá serif nghiêng đỏ, nền tối có bụi, jump zoom; 10 giấy nhàu, sticker, cọ vàng + gạch đỏ, con dấu;
tự do Inter + cọ vàng trên giấy. Ghi chú: đoạn 08 đặt chữ mực lên mảng đỏ cho nhanh, video thật đặt chữ kem trên mảng đỏ.

## Mức trộn "tất cả" (2026-11-27)
`Video_tatca.tsx` + `look_tatca.json` (`vox_look.py --mode free --mix tatca --seed 11 --chapters 5`): 5 chương, mỗi chương
bốc riêng font (Inter / Be Vietnam Pro / Space Grotesk / Oswald / Archivo), kênh nhấn, nhịp hình (1 / 5 / 6), nền (giấy /
xám tối lưu trữ / phẳng / than / kraft), kiểu ảnh, chuyển cảnh vào (xé giấy, wipe đỏ…). Ảnh: `tatca-check.jpg`. Lỗi tìm ra và
đã sửa: từ khoá kênh màu đỏ sẫm trên nền than không đọc được → script đặt vàng cho chương tối, `WordByWord` tự đổi sang vàng
khi màu từ khoá quá tối trên nền tối.
