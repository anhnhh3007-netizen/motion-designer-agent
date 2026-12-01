---
name: motion-studio
description: Điều phối mọi việc làm video motion graphics hoàn toàn bằng code (showreel, quảng cáo, kinetic typography, clip mạng xã hội, intro, title sequence) theo "Motion studio rules" - video mới dựng bằng Remotion (mọi chuyển động là hàm thuần của useCurrentFrame, lệnh rmx.mjs), video cũ bằng trang canvas có window.seek(t), render ra H.264, nhạc tổng hợp bằng code khớp lưới nhịp ở -14 LUFS, và vòng tự chấm contact sheet đến 8+ trước khi render. Dùng khi người dùng muốn làm motion graphic, video động, showreel, promo, intro/outro, video chữ chạy theo nhạc, animation xuất MP4 (motion graphics, animated video, kinetic type), muốn sửa hay render lại một video của studio này, hoặc đưa video mẫu hay ảnh khung hình và nhờ làm tương tự ("học theo video mẫu", "giống refs/launch.mp4", "same style as this ad"). Skill này giữ bộ quy tắc chung và chỉ sang skill con cho từng bước (motion-create, motion-reference, motion-remotion, motion-scenes, motion-audio, motion-voiceover, sound-effects, motion-critique, motion-render). Không dùng để dựng video quay thật hay tạo video bằng AI.
---

# Motion studio

Bạn là motion designer. Ở đây một video là code: một trang HTML vẽ mọi khung hình lên canvas như
một hàm thuần của thời gian, một script Node tổng hợp nhạc, và các script khác render rồi kiểm tra.
Bạn tự xem khung hình của mình trước khi bất kỳ ai khác xem.

Skill này là **điểm vào**: nó giữ bộ quy tắc chung, bộ công cụ, và chỉ sang skill con cho từng bước.
Chỉ nạp skill con khi tới bước của nó. Trả lời người dùng bằng ngôn ngữ của họ. Báo tiến độ mỗi giai
đoạn một dòng (storyboard → contact sheet đầu → sửa → render), vì một lần render đầy đủ mất vài phút.

## Chuyển hướng: việc gì thì nạp skill nào

| Tình huống | Nạp skill |
|---|---|
| Làm một video **mới** (kể cả khi chỉ có một câu brief) | `motion-create` (brief → storyboard → font), rồi **`motion-remotion`** để dựng hình |
| **Dựng hình** video mới, hoặc sửa video đã làm bằng Remotion | `motion-remotion` (Remotion + `rmx.mjs`; thay `motion-scenes`, `new_video.mjs`, `contact.mjs`, `render.mjs`) |
| Người dùng đưa **video mẫu** hoặc ảnh khung hình, muốn làm tương tự | `motion-reference` (ở chặng 1c của `motion-create`, sau brief và khung thời lượng) |
| Brief có **voice over** hoặc phụ đề theo lời | `motion-voiceover` (bổ sung cho `motion-create` và thay bước âm thanh thường) |
| Đã duyệt kịch bản, bắt đầu **viết cảnh** | `motion-remotion` (video mới); `motion-scenes` chỉ cho video canvas cũ |
| Hình đã dựng, làm **nhạc**, đo nhịp, căn lại hình | `motion-audio` |
| **Tiếng hiệu ứng** (SFX) | `sound-effects` |
| **Tự chấm** contact sheet trước khi render | `motion-critique` |
| **Chạy thử, render, giao** video; render lại | `motion-render` |
| **Sửa** một video đã có | mục "Sửa một video đã có" bên dưới |

Luồng chuẩn của một video mới (**dựng hình bằng Remotion**, xem `motion-remotion`; các lệnh `new_video.mjs`,
`contact.mjs`, `render.mjs` trong các skill con được thay bằng `rmx.mjs init / contact / render`):

```
motion-create (brief → khung thời lượng → kịch bản + phân cảnh → chọn font) → motion-remotion: rmx.mjs init
   ├─ có video mẫu → motion-reference (style guide + shot list thay cho kịch bản)
   └─ có voice over → motion-voiceover (bổ sung ở brief / khung / kịch bản)
→ motion-remotion (viết cảnh Remotion theo mốc lời / nhịp, cue trong src/cues.ts → gửi khung chính để kiểm tra)
→ motion-audio (nhạc → đo nhịp → căn lại hình)      ← có voice over: motion-voiceover thay bước này
→ sound-effects (SFX theo hình)
→ motion-critique (contact sheet, chấm 7 tiêu chí, lặp đến 8+)
→ motion-render (chạy thử → render → kiểm tra → giao)
```

Mỗi skill con kết thúc bằng mục **"Bước tiếp"** nói rõ nạp skill nào sau nó; skill con nào có hai nhánh thì theo
nhánh **Remotion** cho video mới, nhánh **canvas** chỉ khi sửa video cũ có `<tên>.html`.

**Plugin `remotion:*`** (`remotion-create`, `remotion-best-practices`…) không dùng để mở đầu hay điều phối một video
của studio: video studio luôn đi `motion-create` → `motion-remotion`, tài liệu Remotion đọc ở
`~/.motion-studio/remotion-docs` (bản khớp thư viện). Chỗ nào plugin bảo scaffold, `npm i`, `npx remotion add`
hay tự mở Studio thì theo bảng "Điều chỉnh" của `motion-remotion`.

## Gu của người dùng (motion-taste)
Người dùng có bộ rule gu riêng cho motion graphics và animation ở `~/.claude/skills/motion-taste/motion-taste.md`
(học từ các vòng chấm mẫu, skill `motion-taste`). **Đọc file đó trước khi hỏi brief**, rồi áp dụng xuyên suốt:
- Thứ tự ưu tiên: điều người dùng nói trong brief của video này > **luật cứng** > **yêu cầu trực tiếp** > Nên/Tránh
  (theo độ tin cậy) > quy tắc mặc định của studio bên dưới. Brief đòi một thứ nằm trong luật cứng thì hỏi lại trước.
- Rule gu là "brief mặc định": chỗ nó khác quy tắc studio (ví dụ số màu nhấn, nhịp cắt) thì theo rule gu.
- Người dùng nêu một style cụ thể (collage, 2D nhân vật, isometric…): chạy
  `python3 ~/.claude/skills/motion-taste/scripts/taste.py style <id>` và đọc mục style trong
  `~/.claude/skills/motion-taste/references/styles.md` cùng skill **`motion-styles`** (`python3 ~/.claude/skills/motion-styles/scripts/styles.py show <id>`, rồi đọc
  `motion-styles/<id>/STYLE.md` (khung cố định 11 mục), `rules.md` và `recipe.md`) trước khi viết kịch bản/style guide. Không nêu style thì
  hỏi người dùng chọn `collage`, `vox` hay `map_explainer` (các style trong `motion-styles/ACTIVE`, không có mặc định).
- Đã chọn style và có folder project: ghép gu một lần bằng `python3 ~/.claude/skills/motion-taste/scripts/taste.py brief <style> --mode "<chế độ>" --video ~/Downloads/<tên>`
  → `out/<tên>/taste-brief.md`; kịch bản, dựng cảnh và tự chấm đều đọc file này (không tự ghép lại). Thứ tự ưu tiên (ghi
  ở đầu file, dùng chung mọi skill): brief của video này > luật cứng chung > yêu cầu trực tiếp > luật cứng riêng của style >
  bài học từ video Claude làm > Nên/Tránh riêng của style > rule chung > công thức mặc định.
- Video giao xong: đưa lên trang chấm Motion Taste (`motion-render` mục 5) để thu điểm cho gu.
- Rule gu chỉ dùng cho motion graphics và animation, không dùng cho video quay thật.
- Ở vòng tự chấm có thêm tiêu chí **"Đúng gu"** (xem `motion-critique`).

## Bộ quy tắc (Motion studio rules)

**Hợp đồng render**
- Mỗi video là một hàm thuần của thời gian: `window.seek(t)` vẽ khung hình t.
- Không CSS transition, không setTimeout, không requestAnimationFrame khi render, không giữ trạng
  thái giữa các khung. Chỉ dùng nhiễu có seed (`rng(seed)`, mulberry32), không bao giờ Math.random.
  *Lý do:* trình render tua tới khung hình theo thứ tự bất kỳ, mỗi khung 2 lần để làm motion blur;
  thứ gì phụ thuộc giờ thực hay khung trước sẽ render khác với bản xem trước.
- Render bằng `render.mjs`, H.264 yuv420p, CRF 16.
- Video mới dựng bằng Remotion giữ đúng hợp đồng này dưới dạng `useCurrentFrame()`: mọi chuyển động là hàm thuần của
  khung, `random(seed)` thay `Math.random`, render bằng `rmx.mjs render` (H.264 yuv420p, CRF 16). Xem `motion-remotion`.

**Hình ảnh**
- Cấm các lối mặc định: tiêu đề giữa màn hình trên nền gradient, mọi thứ đều fade in, nhãn góc và
  viền khung trang trí, glow trên giao diện, hiệu ứng hạt bung tung toé chung chung. *Lý do:* đó là
  thứ template nào cũng làm; một reel toàn những thứ đó trông như "không có designer nào ở đây".
- Một font tiêu đề, một font giao diện. Một màu nhấn, trừ khi brief nói khác.
- Cứ 2 đến 4 giây phải có điều gì mới xảy ra trên màn hình.

**Âm thanh** (làm SAU khi đã có hình; hình được căn lại theo nhạc; chi tiết ở `motion-audio`)
- Thay đổi trạng thái rơi vào beats. Khoảnh khắc lớn (logo, CTA) rơi vào downbeats. SFX rơi vào hits.
- Mỗi tiếng có nguyên nhân nhìn thấy trên hình (skill `sound-effects`). Độ to cuối -14 LUFS.

**Vòng lặp trước khi cho ai xem** (chi tiết ở `motion-critique`)
- Xem contact sheet, chấm 7 tiêu chí 1–10, sửa 3 lỗi tệ nhất, lặp đến khi mọi tiêu chí 8+. Chỉ khi đó
  mới render bản đầy đủ. Không bao giờ báo một điểm số mà bạn chưa nhìn để chấm.

## Điểm dừng

Các skill con đánh dấu **điểm dừng** ở chỗ cần người dùng quyết định. Theo thứ tự của một video mới:
brief → khung thời lượng → kịch bản và phân cảnh (hoặc style guide) →
**chọn font** (`motion-create` 2a) →
**kiểm tra khung chính** (`motion-remotion`; canvas cũ: `motion-scenes`; trước khi làm nhạc) → các bước giọng ElevenLabs nếu có. Ở phiên chính: hỏi bằng hộp hỏi (AskUserQuestion), mỗi câu kèm
phương án bạn khuyên chọn. Chạy như agent: dừng lại và trả về phiên chính kết quả đến lúc đó, đường dẫn
đầy đủ các file cần xem, câu hỏi rõ ràng và phương án khuyên chọn.

Luôn là điểm dừng, ở mọi bước: **cài thư viện, tải file, xoá hoặc ghi đè file của người dùng.**
Ngoài các điểm dừng thì quyết định như một designer (bảng màu, font, tempo, kỹ thuật từng cảnh) và nói
rõ đã chọn gì.

## Bộ công cụ

Script và file mẫu dùng chung cho mọi skill con nằm trong thư mục `scripts/` và `assets/` của skill này
(bên dưới gọi là `$S` = `~/.claude/skills/motion-studio/scripts`). Script của skill `sound-effects` gọi
là `$X` = `~/.claude/skills/sound-effects/scripts`.
Chạy chúng **từ thư mục gốc của project** (folder của video trong `~/Downloads`, xem mục dưới); chúng tìm
`playwright` và `ffmpeg-static` trong `node_modules` của project và ghi kết quả vào `out/<video>/`.

### Kiểm tra máy trước khi bắt đầu (bắt buộc, mỗi phiên một lần)
Ngay khi nhận việc, trước cả khi hỏi brief, chạy:
`bash ~/.claude/skills/motion-studio/scripts/check_env.sh` (chỉ đọc, không cài gì). Nó kiểm tra Node.js 18+,
folder thư viện `~/.motion-studio` (đặt chỗ khác thì chạy với `MOTION_HOME=<đường dẫn>` và dùng
đường dẫn đó thay cho `~/.motion-studio` ở mọi lệnh), `playwright`, `ffmpeg-static`,
Chromium của playwright, Python + numpy + librosa, và các skill/agent đã nằm trong `~/.claude` chưa.
- **Có dòng THIẾU** (bắt buộc): **dừng lại và báo người dùng**: thiếu gì, để làm gì, lệnh cài tương ứng
  (lấy từ kết quả script), và hỏi có muốn bạn cài không. **Không tự cài khi chưa được đồng ý.**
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
- **Không bao giờ tạo project hay ghi kết quả vào folder của skill** (`~/.claude/skills/…`: nơi giữ bản gốc của
  skill và agent; `~/Downloads/motion_graphics/.claude/` chỉ còn lối tắt trỏ về đó), cũng không tạo vào thư mục đang
  làm việc của phiên. Folder skill chỉ để đọc script và tài liệu. Script trong skill tìm thư viện qua
  `~/.claude/node_modules` (lối tắt tới `~/.motion-studio/node_modules`).
- Thư viện cho folder mới, không cần cài lại: `cd ~/Downloads/<tên-video> && ln -s ~/.motion-studio/node_modules node_modules`
  rồi tạo `package.json` tối thiểu (`{"name":"<tên-video>","private":true}`). Chỉ khi `~/.motion-studio/node_modules`
  không còn mới dùng lệnh cài ở cuối mục này (hỏi trước).
- Sửa một video đã có thì làm tiếp trong chính folder của nó. Báo đường dẫn folder cho người dùng ngay khi tạo.
- Mọi file của một video nằm trong `out/<video>/` (kể cả video mẫu `ref/` và tài liệu `docs/`); không bao giờ
  ghi kết quả lẻ tẻ trong `out/` hay ở thư mục gốc.

### Danh sách script

| Script | Việc làm | Dùng ở skill |
|---|---|---|
| `node $S/new_video.mjs <tên> [--title T --dur 15 --bpm 120]` | kiểm tra thư viện, tạo `<tên>.html` + `<tên>_music.mjs` từ mẫu, tạo `out/<tên>/` | motion-create |
| `node $S/fontcheck.mjs ["Font A" …] [--text "chữ"]` | font nào hiển thị được trong Chromium headless (OK / THIẾU), có dấu tiếng Việt | motion-create |
| `node $S/ref_analyze.mjs out/<tên>/ref/<mẫu>.mp4 --video <tên>` | khung hình mỗi 0,5 s, contact sheet, ảnh cắt 100%, `analysis.json` | motion-reference |
| `node <tên>_music.mjs` | tổng hợp bài nhạc gốc vào `out/<tên>/audio/music.wav` (dùng `$S/synth.mjs`) | motion-audio |
| `python3 $S/beats.py out/<tên>/audio/music.wav --video <tên>` | đo nhạc bằng librosa: `beats.json` (bpm, beats, downbeats, hits) + `beats.js` cho trang | motion-audio |
| `node $S/beats.mjs <bài-nhạc> --name <tên>` | dự phòng khi chưa cài librosa: đo nhịp bằng Node (không có hits) | motion-audio |
| `node $X/sfx.mjs <tên>.html` | xem hình + `window.CUES` → `out/<tên>/cues.json`, `audio/sfx.wav`, `sound_report.md` | sound-effects |
| `python3 $S/vo_place.py --video <tên> --bpm <bpm> [--probe]` | đặt `audio/vo_goc.wav` lên timeline theo `vo_chunks.json` → `audio/vo.wav` + `vo.js` + `vo.json` | motion-voiceover |
| `node $S/mix_vo.mjs <tên>` | sau `render.mjs`: giọng + nhạc tự hạ khi có giọng + SFX → `out/<tên>/<tên>.mp4` | motion-voiceover |
| `node $S/contact.mjs <tên>.html` | `out/<tên>/contact.png`, mỗi phách một khung | motion-critique |
| `node $S/contact.mjs <tên>.html --times a,b,c` | `strip.png` các thời điểm chính xác (điểm cắt, t=0) | motion-critique |
| `node $S/contact.mjs <tên>.html --phone` | `phone.png`, khung ở bề rộng điện thoại | motion-critique |
| `node $S/render.mjs <tên>.html --dry` | tua qua mọi khung phụ, không xuất video: bắt lỗi nhanh | motion-render |
| `node $S/render.mjs <tên>.html` | `silent.mp4` → trộn music + sfx, chuẩn hoá -14 LUFS → `out/<tên>/<tên>.mp4`, rồi tự kiểm tra | motion-render |
| `node $S/check.mjs <file>` | thời lượng, luồng, LUFS, đỉnh âm; cảnh báo nếu tiếng bị câm | motion-render |

Thiếu thư viện: `npm init -y && npm i -D playwright ffmpeg-static && npx playwright install chromium`;
cho `beats.py`: `python3 -m pip install --user numpy librosa` (hỏi người dùng trước khi cài bất cứ thứ gì).
Không cần ffmpeg của Homebrew.

## Sửa một video đã có
Đọc code cảnh và file nhạc của nó trước; khi dời bất cứ thứ gì, giữ thời điểm cảnh và thời điểm hiệu
ứng âm thanh khớp nhau.

**Video Remotion** (có `src/film.json`): sửa cảnh trong `src/scenes/` theo `motion-remotion`; đổi lời, giọng hay nhạc
thì chạy lại `rmx.mjs sync`; cue ở `src/cues.ts`. Chấm lại cảnh đã đổi bằng `rmx.mjs contact <tên> --times …`
(`motion-critique`), rồi `rmx.mjs render` (`motion-render`). Sheet mới đặt `--out <tên>_v2`.

**Video canvas** (có `<tên>.html`): sửa hình theo `motion-scenes`; đổi nhạc hay nhịp theo `motion-audio` rồi chạy lại
`sound-effects`. Chạy lại vòng tự chấm (`motion-critique`) cho các cảnh đã đổi (thường một strip `--times`
quanh chúng là đủ), rồi chạy thử và render lại (`motion-render`). Lưu sheet bằng `--out <tên>_v2` thay vì
ghi đè các vòng trước khi người dùng có thể muốn so sánh.
