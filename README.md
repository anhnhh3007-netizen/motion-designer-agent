# Motion designer agent

Agent và skill cho [Claude Code](https://claude.com/claude-code) để làm video motion graphics hoàn toàn bằng code:
một trang canvas vẽ từng khung hình, nhạc và tiếng hiệu ứng tổng hợp bằng code, render ra MP4 1080p60.

| Thành phần | Việc làm |
|---|---|
| `.claude/agents/motion-designer.md` | agent làm trọn một video, dừng ở các điểm cần người dùng duyệt |
| `.claude/skills/motion-studio/` | quy trình, quy tắc, mẫu trang và các script dựng, chấm, render |
| `.claude/skills/sound-effects/` | tạo tiếng hiệu ứng (SFX) khớp với hình |

## Quy trình

1. Kiểm tra máy đủ công cụ chưa; thiếu thì báo và hỏi trước khi cài.
2. Hỏi brief: thời lượng, khổ hình, nơi đăng, phong cách, video mẫu, nội dung bắt buộc, nhạc.
3. Gửi khung thời lượng để duyệt.
4. Gửi kịch bản và bảng phân cảnh để duyệt.
5. Dựng cảnh, làm nhạc và tiếng hiệu ứng, tự chấm contact sheet đến khi đạt 8/10 mọi tiêu chí.
6. Render và giao MP4 kèm số đo.

Mỗi video được tạo trong một folder mới `~/Downloads/<tên-video>/`.

## Cài đặt

Cần [Claude Code](https://claude.com/claude-code), [Node.js](https://nodejs.org) 18 trở lên, và nên có Python 3.

1. Tải repo về đúng chỗ `~/Downloads/motion_graphics` (skill dùng đường dẫn này để lấy thư viện):

   ```bash
   git clone https://github.com/anhnhh3007-netizen/motion-designer-agent.git ~/Downloads/motion_graphics
   ```

2. Cài thư viện và trình duyệt dùng để render:

   ```bash
   cd ~/Downloads/motion_graphics && npm install && npx playwright install chromium
   ```

3. Nên có, để đo nhịp nhạc chính xác (thiếu thì skill dùng cách dự phòng):

   ```bash
   python3 -m pip install --user numpy librosa
   ```

4. Để dùng được ở mọi thư mục, liên kết agent và skill vào `~/.claude`:

   ```bash
   mkdir -p ~/.claude/agents ~/.claude/skills
   ln -s ~/Downloads/motion_graphics/.claude/agents/motion-designer.md ~/.claude/agents/
   ln -s ~/Downloads/motion_graphics/.claude/skills/motion-studio ~/.claude/skills/
   ln -s ~/Downloads/motion_graphics/.claude/skills/sound-effects ~/.claude/skills/
   ```

   Bỏ qua bước này thì chỉ dùng được khi mở Claude Code ngay trong `~/Downloads/motion_graphics`.

5. Kiểm tra lại:

   ```bash
   bash ~/Downloads/motion_graphics/.claude/skills/motion-studio/scripts/check_env.sh
   ```

## Cách dùng

Trong Claude Code, viết yêu cầu bình thường và nêu tên agent, ví dụ:
"Dùng agent motion-designer làm video giới thiệu Hà Giang loop 4 ngày 3 đêm".
Hoặc gõ `/motion-studio` để làm theo quy trình ngay trong phiên chính.

## Lưu ý

- Chữ trong video dùng font cài trên máy; máy thiếu font thì chữ hiển thị bằng font thay thế.
- Claude không nghe được âm thanh: tiếng được kiểm tra bằng số đo (độ to, đỉnh âm), không phải bằng tai.
