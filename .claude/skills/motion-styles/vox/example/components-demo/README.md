# Demo từng component vox (2026-11-27)
25 demo, khung 1080×1080, mỗi demo 2 s; ảnh dùng trong trang Vox Style Book (mục Engine + tiếng). Không phải mẫu thiết kế.
Chạy lại: thư mục mới → `node ~/.claude/skills/motion-remotion/scripts/rmx.mjs init vox-demo --w 1080 --h 1080 --fps 60 --dur 51`,
chép `../../components/*` vào `src/vox/`, `Video.tsx` vào `src/`, ảnh `lecornu.jpg`, `paris5nov.jpg`, `reims.jpg`, `paris17_37.jpg`,
`hemicycle.jpg` vào `out/vox-demo/assets/raw/`. Thời điểm chụp của demo i = `i*2 + 0.05 + cap` (cap trong mảng DEMOS), rồi
`rmx.mjs contact vox-demo --times <danh sách> --cols 5`. Kết quả: `components-demo.jpg`.
