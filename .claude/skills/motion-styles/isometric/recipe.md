# Công thức dựng: isometric - Thế giới isometric (chỉ khi người dùng yêu cầu)
Khung chung, thứ tự ưu tiên và cách chọn style: `motion-styles/SKILL.md`.

- **Tài sản:** không cần; khối dựng bằng SVG theo lưới 30°.
- **Dựng:**
  - Hàm `iso(x, y, z)` → toạ độ màn hình.
  - Mỗi khối có 3 mặt 3 tông (sáng/vừa/tối).
  - Bóng mềm dưới khối.
  - Sắp xếp vẽ theo `x + y` để không đè sai.
- **Chuyển động:** camera trượt hoặc zoom xuyên qua thành phố; khối mọc lên bằng lò xo; đường nối chạy theo trục.
- **Kiểm trước khi giao:**
  - Có lệch trục 30° không?
  - Có chi tiết quá nhỏ không đọc được trên điện thoại không?
  - Bản đồ có hiện sẵn rồi chỉ sáng dần không? Cần có camera di chuyển (gu: r1s8 bị chê, r2s2 được thích).
- **Mức làm được:** tốt, chỉ code.
