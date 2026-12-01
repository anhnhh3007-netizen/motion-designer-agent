# Công thức dựng: code_polished - Mặc định: vector hoàn thiện dựng bằng code
Khung chung, thứ tự ưu tiên và cách chọn style: `motion-styles/SKILL.md`.

Rút từ thử nghiệm AB1 (bản mặc định được chấm Thích, bản giả vẽ tay bị chấm Không thích).
- **Tài sản:** không cần. Toàn bộ là SVG/CSS trong Remotion.
- **Dựng:**
  - **Nền có chiều sâu:** gradient tỏa tròn hai tông (ví dụ xanh than `#0E1430` → chàm `#1B2B5E`), hoặc nền sáng có
    vignette nhẹ. Không dùng nền phẳng một màu suốt video.
  - **Ánh sáng:** vật chính có quầng sáng bằng 2-3 lớp cùng hình, `filter: blur()` tăng dần, opacity giảm dần. Lõi sáng
    hơn viền (Mặt Trời `#FFB23E`, lõi `#FFF4D2`).
  - **Hình:** vector sạch, đổ bóng mềm hoặc đổ sáng một phía; mỗi vật 2-3 tông. Không viền đen dày, không nét rung.
  - **Không gian:** 3-4 lớp parallax (sao/hạt xa 0,3×, vật giữa 1×, tiền cảnh 1,3×).
  - **Chữ:** một sans rất đậm cho tiêu đề (Avenir Next Heavy 800 hoặc tương đương có dấu tiếng Việt), một mono nhỏ cho
    nhãn thông tin (Menlo). Chữ chính ≥ 5% chiều cao khung.
  - **Một màu nhấn** (ví dụ xanh `#2F80ED`); các màu khác chỉ khi là nội dung (ví dụ phổ màu).
  - **Tối đa một nhân vật có mặt** (mắt đơn giản), các vật khác không gắn mặt.
- **Chuyển động:**
  - Camera bám theo vật chính; đẩy vào chi tiết ở khoảnh khắc quan trọng (va chạm, kết quả).
  - Chuyển cảnh thông minh:
    - match cut: một hình nhỏ nở thành hình của cảnh sau;
    - whip theo hướng vật đang bay;
    - một màu tràn kín khung thành nền cảnh sau.
  - Lò xo có overshoot nhỏ; chữ trồi so le qua mặt nạ.
- **Kiểm trước khi giao:**
  - Có khung nào nền phẳng không có chiều sâu?
  - Có quá 2 vệt/đường chồng nhau làm rối không?
  - Mỗi cảnh có một ý và một chủ thể rõ không?
  - Có ít nhất một thông tin thật (con số, nhãn) làm điểm tựa không?
- **Mức làm được:** tốt, chỉ bằng code.
