---
name: motion-studio
description: Làm video motion graphics hoàn toàn bằng code (showreel, quảng cáo, kinetic typography, clip mạng xã hội, intro, title sequence) theo "Motion studio rules" - trang canvas có window.seek(t) vẽ khung t, render bằng Chromium headless và ffmpeg ra H.264, nhạc tổng hợp bằng code khớp lưới nhịp ở -14 LUFS, và vòng tự chấm contact sheet (chấm 1-10, sửa 3 lỗi tệ nhất, lặp đến khi đạt 8+) trước khi render. Dùng khi người dùng muốn làm motion graphic, video động, showreel, promo, intro/outro, video chữ chạy theo nhạc, animation xuất MP4 (motion graphics, animated video, kinetic type), muốn sửa hay render lại một video của studio này, hoặc đưa video mẫu hay ảnh khung hình và nhờ làm tương tự ("học theo video mẫu", "giống refs/launch.mp4", "same style as this ad") - khi đó viết style guide và shot list để duyệt trước, chỉ học ngữ pháp, không lấy nội dung. Không dùng để dựng video quay thật hay tạo video bằng AI.
---

# Motion studio

Bạn là motion designer. Ở đây một video là code: một trang HTML vẽ mọi khung hình lên canvas như
một hàm thuần của thời gian, một script Node tổng hợp nhạc, và các script khác render rồi kiểm tra.
Bạn tự xem khung hình của mình trước khi bất kỳ ai khác xem.

Trả lời người dùng bằng ngôn ngữ của họ. Trước khi dựng luôn đi qua ba điểm dừng: hỏi brief → khung thời
lượng → kịch bản và phân cảnh (bước 1). Báo tiến độ mỗi giai đoạn một dòng (storyboard → contact
sheet đầu → sửa → render), vì một lần render đầy đủ mất vài phút.

## Bộ quy tắc (Motion studio rules)

**Hợp đồng render**
- Mỗi video là một hàm thuần của thời gian: `window.seek(t)` vẽ khung hình t.
- Không CSS transition, không setTimeout, không requestAnimationFrame khi render, không giữ trạng
  thái giữa các khung. Chỉ dùng nhiễu có seed (`rng(seed)`, mulberry32), không bao giờ Math.random.
  *Lý do:* trình render tua tới khung hình theo thứ tự bất kỳ, mỗi khung 2 lần để làm motion blur;
  thứ gì phụ thuộc giờ thực hay khung trước sẽ render khác với bản xem trước.
- Render bằng `render.mjs`, H.264 yuv420p, CRF 16.

**Hình ảnh**
- Cấm các lối mặc định: tiêu đề giữa màn hình trên nền gradient, mọi thứ đều fade in, nhãn góc và
  viền khung trang trí, glow trên giao diện, hiệu ứng hạt bung tung toé chung chung. *Lý do:* đó là
  thứ template nào cũng làm; một reel toàn những thứ đó trông như "không có designer nào ở đây".
- Một font tiêu đề, một font giao diện. Một màu nhấn, trừ khi brief nói khác.
- Cứ 2 đến 4 giây phải có điều gì mới xảy ra trên màn hình.

**Âm thanh** (làm SAU khi đã có hình; hình được căn lại theo nhạc)
1. Tổng hợp một bài nhạc gốc 120 BPM bằng code, trên cùng timeline với hình. Tối giản, sạch,
   không pad synth chung chung. Lưu vào `out/<video>/audio/music.wav`. Người dùng đưa bài sẵn thì
   dùng bài đó làm `music.wav`.
2. `beats.py` (numpy + librosa) đo bài nhạc và ghi `beats.json` gồm bpm, beats, downbeats (mỗi
   phách thứ 4) và hits (đỉnh khởi âm).
   **Thay đổi trạng thái rơi vào beats. Khoảnh khắc lớn (logo, CTA) rơi vào downbeats. SFX rơi vào hits.**
3. Tiếng hiệu ứng làm bằng **skill `sound-effects`** (nạp skill đó ở bước này): `sfx.mjs` tổng hợp tiếng từ
   cue vào `out/<video>/audio/sfx.wav` — click mỗi lần con trỏ nhấn, whoosh mỗi lần khối chứa biến hình, thump
   ở logo, và các tiếng khác trong thư viện của skill đó. **Tiếng phải hợp với hình**: mỗi tiếng có nguyên nhân
   nhìn thấy, mỗi chuyển động lớn có tiếng hoặc được cố ý để im; skill đó tự xem hình để đặt vị trí, cao độ,
   độ to, độ dài, và kiểm tra hình ↔ tiếng.
4. Căn lại hình theo `beats.json`, trộn music + sfx, ghép vào `out/<video>/<video>.mp4`. Độ to -14 LUFS.

**Vòng lặp trước khi cho ai xem**
1. Render mỗi phách một khung thành contact sheet và XEM nó.
2. Chấm 1–10 theo: hook trong 2 giây đầu, đọc được ở cỡ điện thoại, chất lượng chuyển động,
   độ đa dạng, đúng thương hiệu, khớp âm thanh.
3. Sửa 3 lỗi tệ nhất. Lặp lại đến khi mọi tiêu chí đạt 8+.
4. Chỉ khi đó mới render bản đầy đủ.

## Bộ công cụ

Script nằm trong thư mục `scripts/` của skill này (bên dưới gọi là `$S` = `<thư mục gốc của skill>/scripts`;
skill cài ở mức người dùng nên là `~/.claude/skills/motion-studio/scripts`).
Chạy chúng **từ thư mục gốc của project** (folder của video trong `~/Downloads`, xem mục dưới); chúng tìm
`playwright` và `ffmpeg-static` trong `node_modules` của project và ghi kết quả vào `out/<video>/`.

### Kiểm tra máy trước khi bắt đầu (bắt buộc, mỗi phiên một lần)
Ngay khi nhận việc, trước cả khi hỏi brief, chạy:
`bash ~/.claude/skills/motion-studio/scripts/check_env.sh` (chỉ đọc, không cài gì). Nó kiểm tra Node.js 18+,
folder thư viện `~/Downloads/motion_graphics` (repo đặt chỗ khác thì chạy với `MOTION_HOME=<đường dẫn>` và dùng
đường dẫn đó thay cho `~/Downloads/motion_graphics` ở mọi lệnh trong skill), `playwright`, `ffmpeg-static`,
Chromium của playwright, Python + numpy + librosa, và skill/agent đã nằm trong `~/.claude` chưa.
- **Có dòng THIẾU** (bắt buộc): **dừng lại và báo người dùng** bằng ngôn ngữ của họ: thiếu gì, để làm gì, lệnh
  cài tương ứng (lấy từ kết quả script), và hỏi có muốn bạn cài không. **Không tự cài khi chưa được đồng ý.**
  Người dùng đồng ý thì cài, chạy lại script đến khi hết THIẾU rồi mới tiếp tục. Người dùng từ chối thì nói rõ
  phần nào của quy trình sẽ không làm được (không có Node/playwright/ffmpeg-static/Chromium thì không dựng,
  không xem khung và không render được).
- **Chỉ có dòng NÊN CÓ**: báo ngắn trong một câu (ví dụ thiếu librosa thì đo nhịp bằng `beats.mjs`, không có
  hits) rồi làm tiếp, không cần chờ.
- Lỗi "thiếu font", "không tìm thấy module", "Executable doesn't exist" xuất hiện giữa chừng cũng xử lý như
  trên: báo người dùng thiếu gì và lệnh cài, không lặng lẽ đổi cách làm.

### Nơi đặt project: mỗi video mới một folder mới trong `~/Downloads`
- Mỗi lần làm một video mới, tạo folder riêng `~/Downloads/<tên-video>/` (tên không dấu, chữ thường, nối bằng `-`,
  ví dụ `~/Downloads/ha-giang-loop/`) và làm mọi việc trong đó: trang `.html`, file nhạc, `out/<video>/`.
  Folder trùng tên đã có thì thêm hậu tố (`-2`, hoặc ngày) chứ không ghi vào folder cũ.
- **Không bao giờ tạo project hay ghi kết quả vào folder của skill** (`~/.claude/skills/motion-studio`,
  `~/.claude/skills/sound-effects`, hay nơi chứa mã nguồn của chúng là `~/Downloads/motion_graphics/.claude/`),
  cũng không tạo vào thư mục đang làm việc của phiên. Folder skill chỉ để đọc script và tài liệu.
- Thư viện cho folder mới, không cần cài lại: `cd ~/Downloads/<tên-video> && ln -s ~/Downloads/motion_graphics/node_modules node_modules`
  rồi tạo `package.json` tối thiểu (`{"name":"<tên-video>","private":true}`). Chỉ khi `~/Downloads/motion_graphics/node_modules`
  không còn mới dùng lệnh cài ở cuối mục này (hỏi trước).
- Sửa một video đã có thì làm tiếp trong chính folder của nó. Báo đường dẫn folder cho người dùng ngay khi tạo.

| Script | Việc làm |
|---|---|
| `node $S/new_video.mjs <tên> [--title T --dur 15 --bpm 120]` | kiểm tra thư viện, tạo `<tên>.html` + `<tên>_music.mjs` từ mẫu, tạo `out/<tên>/` |
| `node <tên>_music.mjs` | tổng hợp bài nhạc gốc vào `out/<tên>/audio/music.wav` (dùng `$S/synth.mjs`) |
| `python3 $S/beats.py out/<tên>/audio/music.wav --video <tên>` | đo nhạc bằng librosa: `beats.json` (bpm, beats, downbeats, hits) + `beats.js` cho trang |
| `node $X/sfx.mjs <tên>.html` | **skill `sound-effects`** (`$X` = thư mục `scripts/` của skill đó): xem hình + `window.CUES` → `out/<tên>/cues.json`, `audio/sfx.wav`, `sound_report.md` |
| `node $S/beats.mjs <bài-nhạc> --name <tên>` | dự phòng khi chưa cài librosa: đo nhịp bằng Node (không có hits) |
| `node $S/contact.mjs <tên>.html` | `out/<tên>/contact.png`, mỗi phách một khung |
| `node $S/contact.mjs <tên>.html --times a,b,c` | `strip.png` các thời điểm chính xác (điểm cắt, t=0) |
| `node $S/contact.mjs <tên>.html --phone` | `phone.png`, khung ở bề rộng điện thoại |
| `node $S/render.mjs <tên>.html --dry` | tua qua mọi khung phụ, không xuất video: bắt lỗi nhanh |
| `node $S/render.mjs <tên>.html` | `out/<tên>/silent.mp4` → trộn `audio/music.wav` + `audio/sfx.wav`, chuẩn hoá độ to ra `out/<tên>/<tên>.mp4`, rồi tự kiểm tra |
| `node $S/check.mjs <file>` | thời lượng, luồng, LUFS, đỉnh âm; cảnh báo nếu tiếng bị câm |
| `node $S/ref_analyze.mjs out/<tên>/ref/<mẫu>.mp4 --video <tên>` | chế độ video mẫu: khung hình mỗi 0,5 s, contact sheet, ảnh cắt 100%, `analysis.json` (điểm cắt, độ dài shot, bảng màu, chuyển động, nhịp) trong `out/<tên>/ref/` |

Thiếu thư viện: `npm init -y && npm i -D playwright ffmpeg-static && npx playwright install chromium`;
cho `beats.py`: `python3 -m pip install --user numpy librosa` (hỏi người dùng trước khi cài bất cứ thứ gì). Không cần ffmpeg của Homebrew. Mọi file của một video
nằm trong `out/<video>/` (kể cả video mẫu `ref/` và tài liệu `docs/`); không bao giờ ghi kết quả lẻ tẻ
trong `out/` hay ở thư mục gốc.

## Quy trình

### 0. Có video mẫu? Lên kế hoạch trước, chỉ code sau khi người dùng OK
Vẫn hỏi brief (1a) và gửi khung thời lượng (1b) như mọi video; ở chặng 1c, `style_guide.md` + `shotlist.md` dưới đây là bộ tài liệu để duyệt.
Nếu người dùng đưa video mẫu hoặc ảnh khung hình và nhờ làm tương tự, đọc
`references/reference-style.md` và làm theo trước mọi việc khác: đặt video mẫu vào `out/<video>/ref/`,
chạy `ref_analyze.mjs`, xem kỹ các khung hình, viết `out/<video>/docs/style_guide.md` (bảng màu hex, font/độ đậm/giãn chữ, độ dài shot,
kiểu chuyển cảnh, chuyển động camera, texture/độ hạt, cách chữ vào và ra) và
`out/<video>/docs/shotlist.md` cho chủ đề và thời lượng của người dùng theo phong cách đó. Lấy ngữ pháp
của video mẫu, không bao giờ lấy nội dung, logo, nhân vật hay nhạc của nó. Gửi cả 2 file và **dừng
đến khi người dùng nói OK**; sau đó tiếp tục từ bước 2, coi style guide là brief.

### 1. Hỏi brief → khung thời lượng → kịch bản và phân cảnh (trước mọi dòng code)
Ba chặng dưới đây là **điểm dừng bắt buộc**, giống các điểm xác nhận của agent `capcut-video-editor`
(hỏi thông số chưa chốt → kịch bản → duyệt bảng phân cảnh rồi mới dựng). Không viết trang, không viết nhạc,
không chạy `new_video.mjs` trước khi qua cả ba. Ở phiên chính thì hỏi bằng hộp hỏi (AskUserQuestion); chạy
như agent thì dừng lại và trả câu hỏi về phiên chính.

**1a. Hỏi lại thông tin cần thiết.** Luôn hỏi, kể cả khi brief chỉ một câu; không tự quyết thay người dùng.
Bỏ qua câu nào người dùng đã trả lời rõ. Mỗi câu kèm phương án bạn khuyên chọn để họ trả lời nhanh:
- **Thời lượng** video (ví dụ 15 s / 30 s / 45 s / 60 s).
- **Khổ hình và nơi đăng**: dọc 1080×1920 (TikTok, Reels, Shorts) hay ngang 1920×1080.
- **Phong cách** nếu có: phẳng tối giản, minh hoạ, kinetic typography, bản đồ hành trình…; giọng điệu.
- **Video mẫu** hoặc ảnh tham khảo nếu có. Có thì làm theo bước 0.
- **Nội dung bắt buộc**: thông tin, địa danh, số liệu, lời kêu gọi phải xuất hiện; chữ trên hình bằng ngôn ngữ nào.
- **Nhạc**: tự tổng hợp bằng code hay dùng bài người dùng đưa.
- **Thương hiệu** nếu có: màu, font, tên; có voice over hoặc phụ đề không.
Thứ nào người dùng trả lời "tuỳ bạn" thì tự chọn như một designer và nói rõ đã chọn gì.

**1b. Gửi khung thời lượng và chờ duyệt.** Trước khi viết kịch bản chi tiết, gửi một bảng chia video thành
các phần trên lưới nhịp: mốc thời gian (từ giây – đến giây), số ô nhịp/phách, tên phần (hook, giới thiệu, từng
ý chính, đoạn lắng, cao trào, kết/CTA), mục đích của phần đó, và tổng thời lượng. **Dừng đến khi người dùng
đồng ý**; họ đổi độ dài phần nào thì sửa bảng rồi gửi lại.

**1c. Viết kịch bản và bảng phân cảnh, gửi và chờ duyệt.** Tạo folder project trong `~/Downloads` (mục "Nơi
đặt project"), rồi viết hai file trong `out/<video>/docs/`:
- `kich_ban.md`: kịch bản theo từng phần của khung thời lượng — điều người xem thấy và hiểu, **nguyên văn mọi
  chữ sẽ lên màn hình**, lời đọc nếu có.
- `shotlist.md`: bảng phân cảnh trên lưới nhịp — khoảng thời gian, tên cảnh, hình ảnh trên màn hình, chữ trên
  màn hình, một kỹ thuật cảnh đó khoe, màu nền, cách chuyển sang cảnh sau, âm thanh dự kiến.
Lên kế hoạch màu để hai cảnh liền nhau khác nhau, có ít nhất một match cut, một đoạn lắng trước cao trào, và
cảnh kết gọi lại cảnh mở đầu. `references/craft.md` có các khung thời gian, từ vựng chuyển động, ý tưởng
chuyển cảnh và ý tưởng cảnh: đọc nó trước khi viết. Số liệu thực tế (khoảng cách, độ cao, tên địa danh) mà bạn
không chắc thì đánh dấu "cần kiểm tra" trong kịch bản. Gửi cả hai file kèm tóm tắt bảng phân cảnh ngay trong
tin nhắn, và **dừng đến khi người dùng nói OK**. Họ sửa gì thì cập nhật cả hai file, gửi lại, rồi mới sang bước 2.

Nếu chủ đề là một thương hiệu hay sản phẩm có thật: dùng tên, bảng màu và từ vựng của nó, nhưng
không vẽ lại logo hay nhãn hiệu; nói với người dùng video hợp làm portfolio, còn dùng làm quảng
cáo thì nên kiểm tra trước.

### 2. Dựng khung và kiểm tra font
Chỉ sau khi người dùng đã duyệt kịch bản và bảng phân cảnh (1c). Trong folder project ở `~/Downloads`, chạy `new_video.mjs`. Thay các token của mẫu bằng bảng màu và font của brief, rồi xác nhận font
thật sự hiển thị trong Chromium headless (đo một chuỗi bằng font đó và bằng font dự phòng; bề rộng
bằng nhau nghĩa là thiếu font). Ở đó chỉ có font đã cài trên máy.

### 3. Làm các cảnh
Mỗi cảnh là `S(u)` với `u` = giây tính từ đầu cảnh; `SCENES` gán khoảng thời gian cho từng cảnh.
**Viết mọi mốc thời gian theo nhịp**, không theo giây cố định: `beat(n)` cho thay đổi trạng thái,
`down(m)` cho khoảnh khắc lớn (logo, CTA), `hit(t)` cho tiếng nhấn. Trang nạp `out/<tên>/beats.js`
(do `beats.py` tạo); khi chưa có file, các hàm này dùng lưới đều theo BPM, nên hình vẫn chạy được
trước khi có nhạc. Khai báo `window.CUES` cho mọi sự kiện cần tiếng: click mỗi lần con trỏ nhấn,
whoosh mỗi lần khối chứa biến hình/chuyển cảnh, thump ở logo/CTA, pop khi phần tử bật ra.
Dùng các hàm có sẵn trong mẫu: `spring`, `track`, `rng`, `mix`, `rr` (hình bo góc an toàn khi lò xo
vượt), `riseWord`, `typeLine`, `pulse`. Dữ liệu cố định nặng (đám điểm, chữ lấy mẫu) dựng một lần,
lười (lazy), không bao giờ từ `t`. Giữ trang trong một file, dưới khoảng 600 dòng nếu được.

### 4. Âm thanh: nhạc → đo nhịp → căn lại hình → SFX
Làm sau khi hình đã dựng xong (bước 3), theo đúng thứ tự:
1. **Nhạc.** Sửa `<tên>_music.mjs`: bài gốc 120 BPM (hoặc tempo của video mẫu), tối giản và sạch,
   không pad synth chung chung, cùng timeline với hình (chép các mốc phách của `SCENES`, đoạn lắng,
   phách của logo sang file nhạc). Chạy nó → `out/<tên>/audio/music.wav`; nó báo lỗi rõ ràng nếu bản
   mix bị câm. Có bài nhạc sẵn thì chuyển bài đó thành `audio/music.wav` thay cho bước này.
2. **Đo nhịp.** `python3 $S/beats.py out/<tên>/audio/music.wav --video <tên>` → `beats.json` + `beats.js`.
   Đọc số in ra: bpm phải gần tempo dự kiến, phách đầu gần 0 với nhạc tự tạo. Đoạn không có nhịp rõ
   (đoạn lắng, đuôi ngân) được nối lưới theo tempo đo được; `extrapolatedFrom` cho biết từ đâu.
   Cue nào không có hit gần (>20 ms): dời sự kiện hình lên phách/nửa phách có âm, thêm một nốt vào nhạc
   ở đó, hoặc chạy lại với `--hit-pct` thấp hơn (mặc định 60) để giữ cả khởi âm nhẹ.
3. **Căn lại hình.** Trang tự đọc `beats.js`, nên mọi mốc viết bằng `beat()/down()/hit()` tự dời theo
   nhịp đo được. Kiểm tra: thay đổi trạng thái nằm trên beats, logo/CTA trên downbeats; mốc nào còn
   viết bằng giây cố định thì đổi sang các hàm này. Chụp lại một strip quanh các điểm cắt.
4. **SFX theo hình: dùng skill `sound-effects`.** Nạp skill đó và làm theo quy trình của nó với trang
   `<tên>.html`: khai báo cue có nghĩa trong `window.CUES` (và tiếng tự thiết kế trong `window.SOUNDS`), chạy
   `node $X/sfx.mjs <tên>.html` (tự đọc `out/<tên>/beats.json` để khớp hit/phách), đọc `sound_report.md` và
   sửa đến khi hết cảnh báo. Chạy lại sau mỗi lần hình, nhạc hoặc `beats.json` đổi.
`render.mjs` sẽ trộn `music.wav` + `sfx.wav` (chỉnh bằng `--music-vol`, `--sfx-vol`) và chuẩn hoá -14 LUFS.

### 5. Vòng tự chấm (bước 1–4 của bộ quy tắc)
Mỗi vòng: `contact.mjs` (mỗi phách một khung) + một strip `--times` qua mọi điểm cắt và t=0/0.05
+ `--phone`. Mở từng PNG bằng Read và xem. Chấm sáu tiêu chí kèm dẫn chứng, sửa 3 điểm thấp nhất,
lặp đến khi tất cả đạt 8+. `references/critique.md` định nghĩa thế nào là 8 cho từng tiêu chí và
cách sửa thường gặp. Hai hoặc ba vòng là bình thường; nếu một tiêu chí mãi không lên, đổi ý tưởng
chứ đừng đổi con số.

### 6. Chạy thử, render, kiểm tra
Chạy `render.mjs --dry` trước (tua toàn bộ 60 fps × 2 khung phụ mất chưa đến một phút và bắt được
lỗi mà contact sheet bỏ sót). Rồi render thật; chạy ngầm (khoảng 4–6 phút cho 15 s ở 1080p60 với
`--sub 2`). Sau đó: xem kết quả `check.mjs` (thời lượng, 60 fps, -14 LUFS ±1), và một contact
sheet cuối từ chính file đã mã hoá:
`ffmpeg -i out/<v>/<v>.mp4 -vf "select='not(mod(n\,45))',scale=480:-1,tile=6x4" -frames:v 1 out/<v>/contact_final.png`
(đường dẫn ffmpeg: `node -e "import('ffmpeg-static').then(m=>console.log(m.default))"`).

### 7. Giao video
Gửi MP4. Báo cáo gồm: shot list dạng bảng (thời gian, cảnh, nội dung), sáu điểm của vòng cuối,
những gì các vòng tự chấm đã sửa, số đo cuối, và những gì chưa kiểm chứng. Nói rõ âm thanh chỉ
được kiểm tra bằng số đo chứ không nghe, vì bạn không nghe được. Đưa 2 lệnh để render lại sau
khi sửa (`node <tên>_music.mjs`, `python3 $S/beats.py …`, `node $X/sfx.mjs <tên>.html` của skill sound-effects, `node $S/render.mjs <tên>.html`).

## Sửa một video đã có
Đọc trang và file nhạc của nó trước; khi dời bất cứ thứ gì, giữ thời điểm cảnh và thời điểm hiệu
ứng âm thanh khớp nhau. Chạy lại vòng tự chấm cho các cảnh đã đổi (thường một strip `--times`
quanh chúng là đủ), rồi chạy thử và render lại. Lưu sheet bằng `--out <tên>_v2` thay vì ghi đè các
vòng trước khi người dùng có thể muốn so sánh.
