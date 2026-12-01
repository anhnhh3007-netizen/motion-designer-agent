# Công thức dựng: hand_drawn - Vẽ tay (chỉ khi người dùng yêu cầu)
Khung chung, thứ tự ưu tiên và cách chọn style: `motion-styles/SKILL.md`.

- **Tài sản:** **bắt buộc có hình vẽ tay thật**: ảnh sinh theo style vẽ tay (bút chì, mực, màu nước) tách lớp PNG nền
  trong, hoặc hình người dùng đưa. Mỗi nhân vật hay vật chính cần 2-4 tư thế (sprite) nếu phải cử động.
- **Dựng:**
  - Đặt ảnh vẽ sẵn; texture giấy thật (ảnh quét hoặc ảnh sinh) phủ `mix-blend-mode: multiply`.
  - **Boil nét:** dịch mỗi lớp ±1-2 px theo `random(seed)` đổi mỗi 2 khung, hoặc xoay vòng 3 bản vẽ hơi khác nhau.
  - Chạy **12 hình/giây**: chuyển động tính theo `Math.floor(t * 12) / 12`, render vẫn 60 fps.
  - Chữ: chữ viết tay **là ảnh** (sinh hoặc vẽ), không dùng font tay hệ thống.
- **Chuyển động:** thay sprite theo tư thế (2-4 hình/động tác), giữ hình lâu hơn; biến hình bằng nét tự vẽ ra.
- **Kiểm trước khi giao:**
  - Có chỗ nào là vector sạch giả vẽ tay không? Nếu có thì thay bằng ảnh.
  - Có font Marker Felt / Chalkboard không? Nếu có thì bỏ.
  - Có mặt cười trên mọi vật không?
  - Có hình que không?
- **Mức làm được:**
  - Chỉ code: **không nên làm**. AB1 cho thấy giả vẽ tay bằng code thành nghiệp dư. Nói với người dùng và đề xuất
    `code_polished`, hoặc xin dùng ảnh.
  - Có ảnh: khá, nhưng nhân vật chỉ cử động ít (đổi tư thế), không diễn xuất phức tạp.
