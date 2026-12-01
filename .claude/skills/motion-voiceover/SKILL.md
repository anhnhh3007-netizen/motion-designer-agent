---
name: motion-voiceover
description: 'Voice over cho video motion graphics của Motion studio (Remotion hoặc canvas) - lời đọc quyết định timeline - hỏi nguồn giọng, tính khung thời lượng theo lời đọc, kịch bản lời có thẻ cảm xúc, tạo giọng ElevenLabs có điểm dừng (chọn giọng, demo, báo credit), lấy giờ từng từ, đặt giọng lên timeline bằng vo_place.py, căn cảnh theo vo.json (Remotion: rmx.mjs sync, vo() / wordAt(); canvas: vo.js), nhạc thưa dưới giọng, SFX, render rồi trộn bằng mix_vo.mjs; phụ đề theo lời nếu được yêu cầu. Dùng khi brief của một video motion có voice over, lồng tiếng, thuyết minh hoặc phụ đề chạy theo lời.'
---

# Voice over cho video motion

Nếu đây không phải việc tiếp theo, nạp `motion-studio` (điểm vào, giữ bộ quy tắc và bộ công cụ `$S`).
Skill này bổ sung cho `motion-create` (chặng 1a, 1b, 1c) và **thay `motion-audio`** ở bước âm thanh.

Phần dùng chung với video CapCut nằm ở các skill sau (repo `edit_video`), đừng chép lại ở đây:
- **`kich-ban-loi-doc`**: nhận/viết kịch bản lời, chuẩn hoá, gắn thẻ cảm xúc, báo **"đường cong cảm xúc của cả bài"**,
  ước tính thời lượng, chờ duyệt;
- **`voice-over-phu-de`** mục **0**: hỏi nguồn giọng (ElevenLabs / công cụ bên thứ 3 / tự thu), ngôn ngữ phụ đề;
- **`voice-over-phu-de`** mục **1.0** và skill **`elevenlabs-emotion-voiceover`**: chọn model/giọng, demo ~10 s, bản đầy đủ, tải về.
  Skill ElevenLabs tự giới hạn ở dự án edit_video nhưng cho dùng khi được gọi đúng tên: **nạp nó bằng công cụ Skill với
  tên `elevenlabs-emotion-voiceover`**, đừng chờ nó tự kích hoạt (folder video ở `~/Downloads/<tên>/` không phải edit_video);
- **`voice-over-phu-de`** mục **1.4** (cách "theo từng từ"): chuyển giọng thành chữ để có giờ từng từ.
Thiếu các skill đó (máy chưa có repo `edit_video`) thì báo người dùng: voice over vẫn làm được với file giọng
người dùng gửi, nhưng không có phần tạo giọng ElevenLabs và kịch bản gắn thẻ cảm xúc.
Skill này chỉ nói phần riêng của video motion: lời đọc quyết định timeline, cảnh căn theo từng từ, trộn tiếng.

## Ở các chặng của `motion-create`
- **1a (brief, điểm dừng):** hỏi gộp nguồn giọng (Claude tạo bằng ElevenLabs / file công cụ bên thứ 3 / tự thu),
  ngôn ngữ chữ và phụ đề, kịch bản lời có sẵn chưa. Thiếu file giọng hoặc kịch bản thì báo người dùng gửi.
- **1b (khung thời lượng, điểm dừng):** ước tính lời đọc ~180–200 âm tiết/phút tiếng Việt (đếm sau khi bỏ thẻ).
  Giọng ElevenLabs thường đọc nhanh hơn ước tính (Hà Giang: 155 âm tiết = 45,8 s, tức ~203/phút); mỗi điểm dừng
  có chữ lớn trên hình cần ~2 s để đọc, nên **khung thời lượng = lời đọc + khoảng nghỉ chèn vào**, thường dài hơn
  lời đọc 40–60 %. Ghi rõ trong bảng: "lời đọc ~X s, video ~Y s".
- **1c (kịch bản, điểm dừng):** lời đọc làm theo skill `kich-ban-loi-doc` (`out/<v>/docs/kich_ban_loi_doc.txt` +
  bảng đường cong cảm xúc); cột "Lời đọc" của `kich_ban.md` **không chép tay**: tạo bằng
  `python3 ~/.claude/skills/kich-ban-loi-doc/scripts/sync_loi.py out/<v>/docs` từ `kich_ban_loi_doc.txt` (nguồn duy
  nhất, xem `kich-ban-loi-doc` Bước 6); mỗi cảnh trong `shotlist.md` ghi cụm lời kích hoạt trong ngoặc kép, trích
  đúng từng chữ của lời. Chạy `sync_loi.py … --check` sạch rồi mới gửi kèm **bảng đường cong cảm xúc**. Chưa tạo
  giọng khi người dùng chưa duyệt.

## Giọng ElevenLabs (credit trừ vào tài khoản của người dùng)
Chỉ tạo **sau** khi kịch bản và phân cảnh đã duyệt. Các điểm dừng:
1. Người dùng chọn model và giọng.
2. Người dùng nghe **demo khoảng 10 giây**.
3. Trước bản đầy đủ: báo số credit (`estimate_only`) và chờ đồng ý.
Mỗi lần chỉ 1 bản (`generations_count: 1`), không gọi lại để thử lại. Chưa kết nối ElevenLabs thì báo người dùng.
Ngay trước demo và trước bản đầy đủ: `sync_loi.py out/<v>/docs --check` phải sạch, và văn bản gửi model lấy **nguyên
văn từ `kich_ban_loi_doc.txt`** (đọc file, không gõ lại từ trí nhớ hay từ `kich_ban.md`).
Hỏi trước khi tải file giọng về `out/<video>/audio/`.

## Quy trình (thay cho `motion-audio`, sau khi đã có hình nháp từ `motion-remotion`; video canvas cũ: `motion-scenes`)
`$R` = `~/.claude/skills/motion-remotion/scripts`. Bước 5–8 có hai nhánh: **Remotion** (mọi video mới) và **canvas cũ**.
Sau khi có giọng thì không cần dừng thêm cho đến khi giao.
1. **Tải giọng về project:** `out/<v>/audio/vo.mp3` → `vo_goc.wav`:
   `$(node -e "import('ffmpeg-static').then(m=>console.log(m.default))") -i out/<v>/audio/vo.mp3 -ac 1 -ar 48000 out/<v>/audio/vo_goc.wav`
2. **Giờ từng từ:** `creative_transcribe_audio` (giọng ElevenLabs: `connect_from` vào node đã tạo giọng; thường
   0 credit với giọng vừa tạo, vẫn báo người dùng chi phí trước). File giọng của người dùng thì cần hộp tải lên,
   phiên chính phải làm bước này (`creative_upload_flow_reference`: người dùng chọn file trong hộp; chạy ngầm thì dừng
   và trả về phiên chính). Đối chiếu chữ với kịch bản: tên riêng đọc sai, thẻ bị đọc thành lời.
   Lưu giờ từng từ vào **`out/<v>/transcript.json`** (mảng `{text, start, end}`, giây trong `vo_goc.wav`), cùng chỗ
   `rmx.mjs sync` đọc; sau bước 4, `sync` tự dời từng từ sang timeline của `vo.wav`.
3. **Chia cụm → `out/<v>/vo_chunks.json`:** mỗi cụm là một đoạn lời đi cùng một cảnh (thường một địa danh/một ý),
   `start`/`end` lấy từ giờ từ đầu và cuối của cụm. `gap` = khoảng nghỉ sau cụm (0,5–0,8 s giữa các ý, 1–1,3 s trước
   khi đổi phần lớn, 0 khi hai cụm dính liền không có khoảng lặng). `lead` 0,3 = cảnh hiện trước giọng 0,3 s.
   Chạy `python3 $S/vo_place.py --video <v> --bpm <bpm> --probe` trước: điểm cắt nào báo "KHÔNG có khoảng lặng rõ"
   thì đặt `gap: 0` cho cụm trước nó.
4. **Đặt giọng lên timeline:** `python3 $S/vo_place.py --video <v> --bpm <bpm> [--tail 2]` → `audio/vo.wav`, `vo.js`
   (`window.VO`), `vo.json`. Giọng không bị đổi tốc độ, chỉ được chèn khoảng lặng; từ đầu mỗi cụm rơi đúng nửa phách.
5. **Remotion:** `node $R/rmx.mjs sync <v>` → `VO`, `CHUNKS`, `WORDS` (đã dời theo `vo.json`) và thời lượng
   (`VO.end`) vào `src/timing.gen.ts` / `src/film.json`. Mốc cảnh viết `vo("key", ướcTính)` cho đầu cụm,
   `wordAt("từ", ướcTính)` cho từ trong cụm; cần rơi vào phách thì bọc `onBeat()`. Sửa lời → đặt lại giọng → `sync`.
   **Canvas cũ — trang đọc mốc từ `vo.js`:** thêm `<script src="out/<v>/vo.js"></script>` cạnh `beats.js`, rồi lấy mốc cảnh từ
   `window.VO`, làm tròn về nửa phách bằng `beat()`, có giá trị ước tính dự phòng khi chưa có file:
   ```js
   const EST = { h1: 0, title: 8.4, d1: 10.2, /* … mốc ước tính từ shotlist … */ end: 62 };
   const VOX = Object.assign({}, EST, window.VO || {}), T = {};
   { let prev = -1; for (const k of ORDER) { let n = Math.round(VOX[k] / BP * 2); if (n <= prev) n = prev + 1; prev = n; T[k] = beat(n / 2); } }
   const DUR = T.end;   // SCENES và mọi mốc trong cảnh viết theo T.<key>
   ```
   Nhãn chữ của một cảnh hiện khi giọng nói tới cảnh đó và rời trước mốc kế tiếp; chữ ngắn hơn lời (tên địa danh
   + một dòng mô tả), không chép nguyên câu đọc lên hình.
6. **Nhạc theo timeline mới:** xuất mốc cảnh ra `out/<v>/scene_t.json` (Remotion: chính là `cues` của `vo.json`:
   `node -e "const fs=require('fs');fs.writeFileSync('out/<v>/scene_t.json',JSON.stringify(JSON.parse(fs.readFileSync('out/<v>/vo.json')).cues))"`;
   canvas: mốc `T` của trang, đọc `window.SCENE_T` bằng playwright),
   cho `<v>_music.mjs` đọc file đó để đặt đoạn lắng/cú nhấn đúng chỗ; nhạc **thưa và nhỏ** dưới giọng (bỏ trống
   kick/clap ở đoạn kể nhẹ). Chạy nhạc → `beats.py` (như `motion-audio` mục 1–2) → kiểm tra mốc trang không đổi quá 0,05 s.
7. **SFX:** như thường (skill `sound-effects`; Remotion: cue trong `src/cues.ts`), nhưng giữ thưa ở chỗ có lời; mức SFX
   khi trộn thấp hơn (0,4).
8. **Tự chấm** (`motion-critique`), rồi **render và trộn** (`motion-render`). **Remotion:** `node $R/rmx.mjs render <v>`
   thấy `audio/vo.wav` thì tự gọi `mix_vo.mjs` (truyền `--vo-vol`, `--music-vol`, `--sfx-vol`, `--lufs`), kết quả ở
   `out/<v>/review/<v>.mp4`. **Canvas cũ:** `render.mjs` như thường (tạo
   `silent.mp4` và một bản music+sfx), rồi `node $S/mix_vo.mjs <v>` ghép giọng + nhạc tự hạ khi có giọng + SFX →
   ghi đè `out/<v>/<v>.mp4`, stereo, ~-14 LUFS, đỉnh ≤ -1 dBFS, tự chạy `check.mjs`. Chỉnh `--music-vol` /
   `--sfx-vol` / `--vo-vol` nếu cần.

## Phụ đề trên video motion
Chữ trên hình của video motion thường đã là "phụ đề" (tên địa danh, ý chính). Chỉ vẽ phụ đề chạy theo lời khi người
dùng yêu cầu ở 1a; khi đó vẽ theo giờ từ `vo.json` + giờ từng từ (Remotion: `WORDS` của `src/timing.gen.ts` và
`~/.motion-studio/remotion-docs/remotion-captions/display-captions.md`; canvas: vẽ trên canvas) (≤ 6 từ mỗi thẻ, theo
`TIEU_CHI_CHON_CANH.md` §8b của dự án edit_video), đặt ở vùng không đè chữ chính, và chấm lại tiêu chí "đọc được ở
cỡ điện thoại".

## Kiểm tra trước khi giao
- Strip `--times` tại mốc từng cụm (`vo.json` → `word_at`): chữ của cảnh phải đã hiện khi giọng nói tới.
- `check.mjs`: stereo, -14 LUFS ±1, đỉnh ≤ -1 dBFS, thời lượng = `VO.end`.
- Báo cáo nói rõ: giọng chỉ được kiểm bằng bản chuyển thành chữ và số đo, chưa ai nghe; mức nhạc so với giọng là
  ước tính (sidechain), người dùng nên nghe lại chỗ chuyển cụm. Thêm model/giọng, credit đã dùng, độ dài lời gốc
  và độ dài trên timeline, mức nhạc/SFX đã trộn.

## Bước tiếp
Theo thứ tự trong mục "Quy trình": `sound-effects` → `motion-critique` → `motion-render` (kèm `mix_vo.mjs`).
