# Motion designer agent

Agent và skill cho [Claude Code](https://claude.com/claude-code) để làm video motion graphics hoàn toàn bằng code:
hình dựng bằng [Remotion](https://www.remotion.dev), nhạc và tiếng hiệu ứng tổng hợp bằng code, giọng đọc bằng
ElevenLabs, render ra MP4 1080p60 ở −14 LUFS.

Agent `creative-director` nhận một ý tưởng, kịch bản hoặc file audio kèm một phong cách, rồi làm trọn video. Nó
dừng lại hỏi người dùng ở mọi chỗ tốn công hoặc tốn tiền: brief, khung thời lượng, style guide + storyboard, font,
khung chính, giọng đọc và ảnh sinh bằng AI.

Từ bản 3 (12/2026), agent dựng theo **gu của người dùng** và một **thư viện phong cách**:
- skill `motion-taste` (repo riêng) học gu qua từng vòng chấm video mẫu có thật, ghi thành rule có dẫn chứng;
- skill `motion-styles` giữ luật, công thức dựng bằng Remotion và component dùng lại của từng phong cách. Đang bật:
  `collage`, `vox`, `map_explainer` (file `ACTIVE`). Không có phong cách mặc định: brief không nêu thì agent hỏi.
- Trước mỗi video, `taste.py brief` ghép gu chung với luật của phong cách được chọn thành một brief có thứ tự ưu tiên.

## Thành phần

| Thành phần | Việc làm |
|---|---|
| `.claude/agents/creative-director.md` | agent điều phối: chép lời có mốc giờ, nghiên cứu phong cách, style guide + storyboard theo lời, nháp → tự chấm → bản cuối |
| `.claude/skills/motion-studio/` | **điểm vào**: bộ quy tắc chung, bảng "việc gì thì nạp skill nào", các script và file mẫu dùng chung |
| `.claude/skills/motion-create/` | hỏi brief → khung thời lượng → kịch bản + phân cảnh → dựng khung project |
| `.claude/skills/motion-reference/` | chế độ video mẫu: phân tích, style guide, shot list |
| `.claude/skills/motion-remotion/` | cầu nối Remotion (`rmx.mjs`: init · sync · contact · cues · render), dùng cho mọi video mới |
| `.claude/skills/motion-scenes/` | cảnh canvas theo lưới nhịp, chỉ dùng khi sửa video canvas cũ |
| `.claude/skills/motion-voiceover/` | voice over: lời đọc quyết định timeline, giọng ElevenLabs, trộn giọng |
| `.claude/skills/motion-audio/` | nhạc tổng hợp → đo nhịp → căn lại hình |
| `.claude/skills/sound-effects/` | tạo tiếng hiệu ứng khớp với hình |
| `.claude/skills/motion-critique/` | vòng tự chấm contact sheet đến 8+ mọi tiêu chí |
| `.claude/skills/motion-render/` | chạy thử, render, kiểm tra, giao video |
| `.claude/skills/kich-ban-loi-doc/` | kịch bản lời đọc có thẻ cảm xúc; `sync_loi.py` giữ lời đọc chỉ một bản gốc |
| `.claude/skills/motion-styles/` | thư viện phong cách: mỗi style một thư mục (`STYLE.md` 11 mục, `rules.md`, `recipe.md`, phân tích video mẫu, component); `ACTIVE` liệt kê style đang bật |
| [`motion-taste`](https://github.com/anhnhh3007-netizen/motion-taste) (repo riêng) | phỏng vấn gu theo vòng, `motion-taste.md` (rule gu), `taste.py brief` |
| `remotion_lib/package.json` | danh sách gói Remotion để cài thư viện dùng chung |

## Quy trình 12 bước

1. Kiểm tra máy; thiếu công cụ thì báo và hỏi trước khi cài.
2. **Brief** ⏸: thời lượng, khổ hình, nơi đăng, phong cách (chọn trong các style đang bật; `vox` hỏi thêm chế độ),
   video mẫu, điều cần tránh. Sau đó tạo brief theo gu (`taste.py brief`).
3. Chép lời có mốc giờ (nếu người dùng gửi audio).
4. Nghiên cứu phong cách: 8–12 phát hiện có nguồn.
5. **Khung thời lượng** ⏸
6. **Style guide + storyboard** ⏸: chưa duyệt thì chưa viết code.
7. **Font** ⏸
8. **Ảnh sinh bằng AI** ⏸, chỉ khi cần, báo trước credit.
9. **Dựng cảnh, gửi khung chính** ⏸
10. Âm thanh: **giọng đọc** ⏸ (demo trước, báo credit), nhạc, tiếng hiệu ứng.
11. Bản nháp có tiếng → tự chấm đến khi mọi tiêu chí đạt 8+.
12. Bản cuối 1080p60, kèm transcript và storyboard.

Mỗi video được tạo trong một folder mới `~/Downloads/<tên-video>/`.

## Cài đặt (macOS)

Cần [Claude Code](https://claude.com/claude-code), [Node.js](https://nodejs.org) 18 trở lên, và nên có Python 3.
Bước 3 tải khoảng 1 GB.

1. Tải repo về một chỗ bất kỳ:

   ```bash
   git clone https://github.com/anhnhh3007-netizen/motion-designer-agent.git ~/motion-designer-agent
   ```

2. Chép agent và skill vào `~/.claude` (bản gốc nằm ở đây, nên dọn folder tải về cũng không mất):

   ```bash
   mkdir -p ~/.claude/agents ~/.claude/skills
   cp ~/motion-designer-agent/.claude/agents/creative-director.md ~/.claude/agents/
   cp -R ~/motion-designer-agent/.claude/skills/* ~/.claude/skills/
   git clone https://github.com/anhnhh3007-netizen/motion-taste.git ~/.claude/skills/motion-taste
   ```

   `motion-taste.md` trong repo đó là gu của tác giả. Muốn agent làm theo gu của bạn, nói với Claude
   "phỏng vấn gu" để bắt đầu vòng chấm mẫu đầu tiên.

3. Cài thư viện dùng chung vào `~/.motion-studio`:

   ```bash
   mkdir -p ~/.motion-studio/remotion_lib
   cp ~/motion-designer-agent/package.json ~/.motion-studio/
   cp ~/motion-designer-agent/remotion_lib/package.json ~/.motion-studio/remotion_lib/
   cd ~/.motion-studio && npm install && npx playwright install chromium
   cd ~/.motion-studio/remotion_lib && npm install
   ln -s ~/.motion-studio/node_modules ~/.claude/node_modules
   ```

4. Tài liệu Remotion cho Claude đọc: tải [plugin Remotion cho Claude Code](https://github.com/remotion-dev/claude-code-plugin),
   rồi chép thư mục `skills/` của plugin thành `~/.motion-studio/remotion-docs`.

5. Nên có, để đo nhịp nhạc chính xác (thiếu thì skill dùng cách dự phòng):

   ```bash
   python3 -m pip install --user numpy librosa
   ```

6. Kiểm tra lại:

   ```bash
   bash ~/.claude/skills/motion-studio/scripts/check_env.sh
   ```

Giọng đọc cần kết nối ElevenLabs trong Claude. Phần phụ đề và nguồn giọng ngoài ElevenLabs dùng thêm skill
`voice-over-phu-de` trong repo [capcut-video-editor-agent](https://github.com/anhnhh3007-netizen/capcut-video-editor-agent).

## Cách dùng

Trong Claude Code, viết yêu cầu bình thường và nêu tên agent, ví dụ:
"Dùng agent creative-director làm video giải thích 60 giây, phong cách vẽ tay".
Hoặc gõ `/motion-studio` để làm theo quy trình ngay trong phiên chính.

Chạy agent trực tiếp thì nó hỏi bằng hộp có nút bấm; khi phiên chính gọi nó chạy ngầm, câu hỏi được trả về phiên chính.

## Lưu ý

- Chữ trong video dùng font cài trên máy hoặc Google Fonts; máy thiếu font thì chữ hiển thị bằng font thay thế.
- Claude không nghe được âm thanh: tiếng được kiểm tra bằng số đo (độ to, đỉnh âm, giờ từng từ), không phải bằng tai.
- Remotion miễn phí cho cá nhân và công ty tối đa 3 người; công ty lớn hơn cần mua license của Remotion.
- Remotion chính thức hỗ trợ macOS 15 trở lên; trên macOS 14 các bước dựng, render và motion blur đã chạy được.
- Video mẫu tham khảo của người khác chỉ được ghi bằng link và phân tích chữ; file video và khung hình trích từ
  video mẫu (`*/refs/files/`, `*/refs/deep/*/frames|shots|cuts/`) không đưa lên repo.
- Video tin tức dùng ảnh giấy phép mở (Wikimedia Commons, ảnh vệ tinh NASA) phải ghi tác giả và giấy phép trong
  video và phần mô tả khi đăng.
