# Công thức dựng: character_2d - Nhân vật 2D có cá tính (chỉ khi người dùng yêu cầu)
Khung chung, thứ tự ưu tiên và cách chọn style: `motion-styles/SKILL.md`.

- **Tài sản:** nhân vật tách lớp (đầu, mắt, miệng, thân, tay, chân) dạng SVG vẽ bằng code hoặc PNG sinh; bảng biểu cảm
  3-5 miệng/mắt.
- **Dựng:** rig xoay quanh khớp, squash & stretch theo lò xo, đổi biểu cảm bằng thay sprite; ánh sáng cel hai tông.
- **Chuyển động:** tạo dáng phóng đại, anticipation trước động tác lớn, theo sau (tóc, áo) trễ 2-4 khung.
- **Kiểm trước khi giao:**
  - Nhân vật có trượt không trọng lượng không?
  - Tay chân có cứng không?
  - Có phải nhân vật flat dáng dài kiểu công ty không? (Tránh trong gu.)
- **Mức làm được:** vừa. Đi, nhảy, đổi góc quay phức tạp thì hạn chế.
