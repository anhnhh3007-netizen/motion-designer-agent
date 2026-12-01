# Thư viện cảnh: map_explainer
Mỗi cảnh là một **khuôn dựng lại được** cho một **chức năng nội dung** của lời đọc (số liệu, so sánh, địa điểm…), không
phải một shot của video nào. Chủ đề ưu tiên: xã hội / thế hệ, kinh tế / tài chính, lịch sử / địa chính trị.
`scripts/scene_pick.py` đọc file này để bốc cảnh cho kịch bản, nên **giữ đúng khuôn dòng `- meta:`** của từng cảnh.

## Cách dùng
1. Chia kịch bản thành đoạn (2-10 s mỗi đoạn), gắn mỗi đoạn 1-2 **chức năng** ở bảng dưới (ghi trong `scene_beats.json`).
2. `python3 scripts/scene_pick.py plan <scene_beats.json> --seed N` → bảng cảnh đề xuất + `scene_plan.json`. Chức năng
   đứng đầu dòng `fn=` của một cảnh là chức năng chính của nó (được ưu tiên khi khớp).
3. Claude chỉnh bảng (đổi cảnh không hợp nội dung), đưa vào `shotlist.md`, gửi bạn duyệt như storyboard.
4. Bốc lại: đổi `--seed`. Xem cảnh theo chức năng: `scene_pick.py list --fn so_sanh`.

## Luật chung cho mọi cảnh (từ gu của bạn và STYLE.md)
- **Một sự kiện mỗi 1-2 s** trong cảnh (vào, vẽ ra, bật nhãn, đổi số, camera đổi chặng); không khung đứng yên > 1,5 s.
- Cảnh chữ + hình có **≥ 1 lớp hình quanh chữ**; cảnh chỉ chữ được phép (thẻ chương, câu hỏi, số khổng lồ).
- **Không có cảnh quay người thật.** Người = ảnh tư liệu cắt nền, người que, minh hoạ, ảnh sinh (báo credit).
- Một màu nhấn neon (`A`, ví dụ vàng chanh `#CBF04D`), màu thứ hai tuỳ chọn (`B`, ví dụ xanh `#4A8FE0`), đỏ `#E5484D`
  chỉ cho cảnh báo / giảm / khoanh, trắng cho chữ và người que.
- **Ảnh thật** (yêu cầu trực tiếp của bạn, 2026-12-01; chi tiết ở `motion-taste.md` mục "Yêu cầu trực tiếp"): bài báo là
  ảnh chụp bài báo thật (câu chính tô `A`); người thật là ảnh thật có giấy phép (Wikimedia, tách nền bằng
  `vox/scripts/cutout_vision.swift`); **sự kiện** là ảnh thật của đúng sự kiện (ghi nơi + ngày chụp); logo ứng dụng là logo
  thật (Simple Icons). Ghi nguồn / tác giả / giấy phép ở đáy khung. Hỏi trước khi tải. Người que / minh hoạ chỉ cho người
  không có danh tính cụ thể.
- Số liệu luôn là số thật, có nguồn nhỏ ở đáy khung.

## Chức năng (gắn cho từng đoạn kịch bản)
| id | Đoạn lời đang làm gì | Ví dụ câu |
|---|---|---|
| `mo_dau` | hook, đặt câu hỏi lớn | "Có gì đó đang xảy ra với Gen Z toàn cầu" |
| `dia_diem` | nói về một nơi | "Ở Paris, học sinh xuống đường" |
| `so_lieu` | một con số quan trọng | "2,4 triệu bé gái bị cấm học" |
| `xu_huong` | thay đổi theo thời gian | "Tuổi mua nhà lần đầu tăng từ 29 lên 40" |
| `so_sanh` | A với B | "Thế hệ 1933 và Gen Z" |
| `co_cau` | tỉ lệ, phần trong tổng | "1 trong 4 người trẻ thất nghiệp" |
| `quy_mo` | lớn cỡ nào | "Bằng cả GDP của Việt Nam" |
| `thoi_gian` | mốc, giai đoạn, chu kỳ | "Từ 1946 đến 1964 là mùa xuân" |
| `nhan_vat` | một người / một nhóm người | "Ông bà ta sinh 6 con" |
| `trich_dan` | dẫn nguồn, câu nói, bài báo | "Neil Howe nói…" |
| `danh_sach` | liệt kê 3-5 thứ | "Nhà, cưới, việc làm" |
| `nhan_qua` | vì A nên B | "Lương thấp nên hoãn cưới" |
| `dong_chay` | tiền / hàng / người đi từ A sang B | "32% xuất khẩu sang Mỹ" |
| `khai_niem` | lý thuyết, khái niệm trừu tượng | "Lý thuyết Fourth Turning" |
| `binh_luan` | câu bình, cảm nghĩ, câu hỏi tu từ (chỗ ref dùng người dẫn) | "Nghe quen không?" |
| `chuyen_phan` | sang chương mới | "Chương 4" |
| `ket_luan` | chốt ý, kết video | "Cùng một mùa đông" |

Tài sản (`cần:`): `code` dựng bằng code · `pd` ảnh public domain (hỏi trước khi tải) · `ai` ảnh sinh (báo credit) ·
`user` ảnh bạn đưa. `a | b` = một trong các nguồn; `code+pd` = cần cả hai.
Sân khấu: `map` bản đồ vệ tinh · `than` nền than phẳng · `panel` khối màu chiếm khung · `anh` ảnh chiếm khung.

---

## A. Sân khấu bản đồ

### `map_zoom_in` · Zoom từ thế giới xuống một điểm
- meta: fn=dia_diem,mo_dau · chủ đề=all · cần=code+pd · sân khấu=map · dài=3-8
- Màn hình: 0 s thế giới, chấm `A` nhấp ở đích → 0,5-2,5 s zoom log ×4-×40 → viền vùng vẽ ra → nhãn địa danh bật → (tuỳ) đổi tấm ảnh độ phân giải cao ở ngưỡng.
- Biến thể: dừng ở nước / thành phố / con phố; 1 hoặc 2 chặng; nền ngày hay đèn đêm.
- Tránh: zoom một mạch > 3 s không có gì bật.

### `map_pull_out` · Kéo lùi lộ quy mô
- meta: fn=ket_luan,quy_mo,nhan_qua · chủ đề=all · cần=code+pd · sân khấu=map · dài=4-10
- Màn hình: mở ở mặt đất / một nước → kéo lùi 2-3 chặng, mỗi chặng thêm một vùng sáng hoặc nhãn mới → dừng ở toàn cầu, mọi viền đã sáng còn đó, câu kết.
- Biến thể: lùi tới châu lục / thế giới; các vùng sáng dần theo danh sách lời đọc.

### `map_border_glow` · Viền nước sáng lên theo lời
- meta: fn=dia_diem,danh_sach,so_sanh · chủ đề=all · cần=code+pd · sân khấu=map · dài=3-12
- Màn hình: mỗi tên nước được đọc → viền neon vẽ ra 0,5 s → vùng tô đặc 0,3 s sau → nhãn tên + một con số nhỏ.
- Biến thể: điểm danh 3-6 nước liên tiếp; tô `A` cho nhóm này, `B` cho nhóm kia; camera lia giữa các nước.

### `map_arc_flow` · Cung nối hai nơi
- meta: fn=dong_chay,nhan_qua,so_lieu · chủ đề=kinh_te,lich_su · cần=code+pd · sân khấu=map · dài=3-8
- Màn hình: cung trắng / `A` vẽ từ A sang B, camera bám đầu cung → nước B tô `B` → con số trên cung ("32% xuất khẩu").
- Biến thể: một cung / nhiều cung toả ra từ một nước; độ dày cung theo giá trị; mũi tên đứt nét cho dự báo.

### `map_giant_place` · Địa danh khổng lồ xuyên chữ
- meta: fn=dia_diem,chuyen_phan,mo_dau · chủ đề=all · cần=code+pd · sân khấu=map · dài=2-4
- Màn hình: tên địa danh grotesk 900 đập vào giữa (cap 30-45%) → 0,6 s giữ, viền nước sáng sau chữ → camera xuyên qua lòng chữ 8-10 khung sang cảnh sau.
- Biến thể: tên nước / thành phố / tên sự kiện; xuyên vào bản đồ hoặc vào sân khấu than.

### `map_night_data` · Bản đồ đèn đêm làm số liệu
- meta: fn=so_lieu,co_cau,so_sanh · chủ đề=xa_hoi,kinh_te · cần=code+pd · sân khấu=map · dài=4-8
- Màn hình: chuyển sang tấm đèn đêm → vùng đang nói viền `A` → hai ảnh nhỏ minh hoạ hai bên (pd / ai) → số % bật.
- Biến thể: so hai nước bằng hai con số; tối = thiếu điện / sáng = đô thị hoá.

### `map_choropleth` · Tô màu nhiều vùng theo giá trị
- meta: fn=so_sanh,co_cau,so_lieu · chủ đề=all · cần=code · sân khấu=map · dài=4-8
- Màn hình: các nước / tỉnh tô dần theo thang 4-5 bậc của `A` (nhạt → đậm), chú giải ở góc, nước cao nhất được khoanh và gắn số.
- Biến thể: thế giới / châu lục / tỉnh thành Việt Nam; tô theo thứ tự giá trị hoặc theo địa lý.
- Dựng: Natural Earth + bảng số liệu; nền có thể là tấm vệ tinh hoặc than phẳng có lưới kinh vĩ.

### `map_event_dots` · Chấm sự kiện nhấp lên khắp nơi
- meta: fn=mo_dau,danh_sach,xu_huong · chủ đề=all · cần=code+pd · sân khấu=map · dài=3-6
- Màn hình: thế giới tối → chấm đỏ nhấp lên lần lượt (vòng sóng lan) mỗi 0,2-0,4 s → bộ đếm ở góc tăng → câu hỏi tiêu đề.
- Biến thể: chấm theo năm (bộ đếm năm); chấm có nhãn ngắn; đổi sang chấm `A` cho "nơi tích cực".

### `map_street_label` · Mặt phố có nhãn chạy dọc đường
- meta: fn=dia_diem,nhan_vat · chủ đề=all · cần=pd | user · sân khấu=map · dài=3-6
- Màn hình: ảnh vệ tinh khu phố, khung chữ nhật `A` khoanh quảng trường, nhãn chạy dọc theo đường, camera trôi nhẹ → thẻ ảnh bật.
- Biến thể: trường học / nhà máy / cảng / toà nhà chính phủ.

### `map_card_pinned` · Thẻ tư liệu ghim lên vị trí
- meta: fn=trich_dan,dia_diem · chủ đề=all · cần=code | pd | user · sân khấu=map · dài=3-6
- Màn hình: thẻ bài báo trung tính / ảnh có viền trắng mọc ra từ một điểm trên bản đồ (đường dẫn mảnh), câu tô `A`, bản đồ mờ đi 30%.
- Biến thể: 1 thẻ / 2 thẻ hai nước; thẻ ảnh thay cho thẻ báo.

### `map_stat_over` · Con số lớn trên bản đồ mờ
- meta: fn=so_lieu,ket_luan · chủ đề=all · cần=code+pd · sân khấu=map · dài=2-5
- Màn hình: bản đồ blur + tối thêm → số đếm lên (đỏ nếu xấu, `A` nếu tốt) → dòng giải thích trắng nhỏ → vùng liên quan sáng mờ phía sau.

### `map_spread` · Vùng lan theo thời gian
- meta: fn=xu_huong,thoi_gian,nhan_qua · chủ đề=lich_su,xa_hoi,kinh_te · cần=code · sân khấu=map · dài=4-10
- Màn hình: bộ đếm năm ở góc chạy, các vùng tô `A` lan dần (chính sách, khủng hoảng, đế chế), mỗi mốc năm bật một nhãn.
- Biến thể: lan nước sang nước / lan trong một nước theo tỉnh; co lại thay vì lan.

### `map_route_move` · Hành trình vẽ ra, vật chạy theo
- meta: fn=dong_chay,nhan_vat,thoi_gian · chủ đề=lich_su,kinh_te · cần=code+pd · sân khấu=map · dài=4-10
- Màn hình: đường trắng nét đứt vẽ dọc tuyến (đường sắt, hải trình) → icon / ảnh cắt nhỏ (tàu, xe, người) chạy theo → các điểm dừng bật nhãn năm.

### `map_split_compare` · Hai bản đồ chia đôi khung
- meta: fn=so_sanh,thoi_gian · chủ đề=all · cần=code+pd · sân khấu=map · dài=4-8
- Màn hình: khung chia đôi bằng vạch `A`, mỗi nửa một nước (hoặc một nước ở hai năm), hai con số đối diện bật lần lượt, nửa "thắng" sáng hơn.

### `map_ground_figures` · Người que trên mặt đất
- meta: fn=nhan_vat,khai_niem,binh_luan · chủ đề=xa_hoi · cần=code+pd · sân khấu=map · dài=3-8
- Màn hình: ảnh vệ tinh khu nhà, người que trắng bật lên (bạn / bố / mẹ), nối bằng mũi tên tay / hộp thoại viền `A`, chữ nhấn 2 dòng.

### `map_chart_overlay` · Biểu đồ vẽ trên nền bản đồ
- meta: fn=xu_huong,so_lieu · chủ đề=kinh_te,xa_hoi · cần=code+pd · sân khấu=map · dài=4-8
- Màn hình: bản đồ mờ 40%, trục và đường `A` vẽ ra, nhãn đầu / cuối ("29 tuổi" → "40 tuổi"), camera đẩy vào điểm cuối.

### `map_border_shift` · Biên giới đổi theo năm
- meta: fn=thoi_gian,khai_niem · chủ đề=lich_su · cần=code · sân khấu=map · dài=4-10
- Màn hình: bộ đếm năm, đường biên vẽ lại sau mỗi mốc (morph path), vùng mất tô đỏ mờ, vùng được tô `A`.
- Dựng: cần GeoJSON lịch sử có nguồn (vd historical-basemaps, kiểm giấy phép) hoặc tự vẽ đơn giản hoá.

### `map_size_overlay` · Đặt nước này lên nước kia
- meta: fn=quy_mo,so_sanh · chủ đề=all · cần=code+pd · sân khấu=map · dài=3-7
- Màn hình: viền nước A (tô `A`) nhấc lên khỏi chỗ cũ, bay theo cung, hạ xuống đè lên nước B cùng tỉ lệ thật, phần thừa / thiếu khoanh đỏ, nhãn "gấp N lần".
- Biến thể: so diện tích, so một thành phố với một tỉnh, xếp nhiều nước nhỏ vào một nước lớn.

## B. Sân khấu than

### `ground_metaphor` · Sân khấu ẩn dụ có vạch đất
- meta: fn=nhan_qua,khai_niem,binh_luan,so_sanh · chủ đề=xa_hoi,kinh_te · cần=code | ai · sân khấu=than · dài=4-10
- Màn hình: vạch đất trắng nét tay ở 1/4 dưới; người que trắng bên trái, nhân vật / đồ vật bên phải; đường mảnh nối; đồ vật đổi dần (thùng đồ → cọc tiền → vali) mỗi 1-2 s; chữ nhấn `A`.

### `doc_stack` · Thẻ tư liệu xếp chồng
- meta: fn=trich_dan,danh_sach · chủ đề=all · cần=code | pd | user · sân khấu=than · dài=3-7
- Màn hình: 2-4 thẻ (bài báo / bài mạng xã hội / nghiên cứu) bay vào lệch nhau 0,4-0,8 s một thẻ, câu tô `A` chạy trái sang phải, thẻ trước mờ dần.

### `line_chart` · Biểu đồ đường màu nhấn
- meta: fn=xu_huong,so_lieu,so_sanh · chủ đề=kinh_te,xa_hoi · cần=code · sân khấu=than · dài=4-10
- Màn hình: lưới tối, đường `A` dày vẽ theo tiến độ, đỉnh / đáy bật nhãn, khoanh đỏ điểm quan trọng, mũi tên chéo có % ở đoạn sụp.
- Biến thể: 1 đường / 2 đường đỏ và `A` so sánh / dải tô dưới đường; trục năm dài thì camera trượt theo đường.

### `bar_pair` · Hai cột khổng lồ
- meta: fn=so_sanh,so_lieu · chủ đề=all · cần=code · sân khấu=than · dài=3-6
- Màn hình: hai cột `A` mọc từ đáy chiếm cả khung, số to bật ở đỉnh, cột "xấu" bị khoanh đỏ, nhãn dưới chân.
- Biến thể: 2-4 cột; cột người que xếp chồng thay khối đặc.

### `pyramid` · Tháp dân số
- meta: fn=co_cau,thoi_gian,nhan_vat · chủ đề=xa_hoi,kinh_te · cần=code · sân khấu=than · dài=5-10
- Màn hình: thanh đỏ / xanh mọc từ giữa, khung `A` ôm nhóm tuổi đang nói, nhãn thế hệ bên phải; đổi năm → tháp morph.

### `era_panel` · Bảng chương / mùa
- meta: fn=thoi_gian,chuyen_phan,khai_niem · chủ đề=lich_su,xa_hoi,kinh_te · cần=code | pd · sân khấu=panel · dài=3-7
- Màn hình: khối màu phẳng trượt vào chiếm khung, chữ HOA khổng lồ đè mép, nhãn dán `A` ghi giai đoạn, ảnh tư liệu nhỏ hoặc số liệu ở đáy; giai đoạn sau đẩy khối trước ra.

### `block_timeline` · Dòng thời gian khối màu
- meta: fn=thoi_gian,khai_niem,ket_luan · chủ đề=lich_su,xa_hoi · cần=code · sân khấu=than · dài=5-12
- Màn hình: 4-5 khối màu dựng lên theo trục năm, cung chấm nối hai đầu ("khoảng 80 năm"), vạch "đang ở đây" trượt tới khối hiện tại.

### `sticker_portrait` · Chân dung cắt nền viền sticker
- meta: fn=nhan_vat,so_sanh · chủ đề=xa_hoi,lich_su · cần=pd | ai | user · sân khấu=than · dài=3-7
- Màn hình: chân dung đen trắng cắt nền viền kem / `A` 6-8 px, icon nhỏ trang trí bật quanh; kiểu "A vs B": hai chân dung đối diện, nhãn dán đỏ chéo.

### `photo_pair_numbered` · Ảnh đôi có nhãn, đánh số
- meta: fn=so_sanh,danh_sach,thoi_gian · chủ đề=lich_su,xa_hoi · cần=pd | ai | user · sân khấu=than · dài=3-8
- Màn hình: 2-3 ảnh tư liệu cạnh nhau, nhãn trắng góc trên, số 1-2-3 bật lần lượt mỗi 1-1,5 s.

### `crowd_field` · Đám đông người que
- meta: fn=co_cau,nhan_vat,khai_niem,binh_luan · chủ đề=xa_hoi · cần=code · sân khấu=than · dài=3-7
- Màn hình: hàng người que xám nhân bản tràn khung, một người trắng nổi lên, chữ vẽ tay / mũi tên vòng đỏ.

### `icon_flow` · Sơ đồ icon tròn
- meta: fn=nhan_qua,khai_niem · chủ đề=all · cần=code · sân khấu=than · dài=4-10
- Màn hình: icon nét trắng trong vòng tròn, mũi tên nối hai cột "trước → sau", từ khoá dưới mỗi icon, bật theo lời.

### `chapter_card` · Thẻ chương
- meta: fn=chuyen_phan · chủ đề=all · cần=code · sân khấu=than · dài=2-4
- Màn hình: "CHƯƠNG N" nhỏ → tiêu đề HOA 2 dòng, một từ `A` → đường kẻ chữ L vẽ ra → (tuỳ) bản đồ mờ phía sau.

### `paper_tag_photo` · Ảnh minh hoạ có nhãn giấy dán
- meta: fn=nhan_vat,khai_niem · chủ đề=xa_hoi · cần=ai | user | pd · sân khấu=anh · dài=3-6
- Màn hình: ảnh màu ấm chiếm khung, camera trôi nhẹ, nhãn giấy kraft xé dán lên từng người mỗi 0,8-1,2 s.

### `big_number` · Số khổng lồ
- meta: fn=so_lieu,binh_luan,mo_dau · chủ đề=all · cần=code · sân khấu=than · dài=2-4
- Màn hình: số đếm lên chiếm 40-60% chiều cao (`A` hoặc đỏ), đơn vị nhỏ trắng, một dòng nghĩa, nguồn ở đáy; nền có vạch lưới hoặc bản đồ mờ.

### `unit_grid` · Lưới đơn vị
- meta: fn=co_cau,so_lieu · chủ đề=xa_hoi,kinh_te · cần=code · sân khấu=than · dài=3-6
- Màn hình: lưới 10×10 (hoặc 4×5) người que / ô vuông xám, phần tỉ lệ đổi sang `A` lần lượt theo hàng, số % bật.

### `scale_compare` · So kích thước
- meta: fn=quy_mo,so_sanh · chủ đề=kinh_te,lich_su · cần=code · sân khấu=than · dài=3-7
- Màn hình: hai hình vuông diện tích theo giá trị (hoặc hai cọc tiền / hai toà nhà cao thấp), cái nhỏ hiện trước rồi camera lùi lộ cái lớn.

### `price_tag` · Bảng giá trước – sau
- meta: fn=so_sanh,xu_huong,so_lieu · chủ đề=kinh_te · cần=code | ai · sân khấu=than · dài=3-6
- Màn hình: thẻ giá / hoá đơn trắng, giá cũ gạch đỏ, giá mới bật `A`, mũi tên % tăng; 2-3 món lần lượt.

### `quote_card` · Trích dẫn lớn
- meta: fn=trich_dan,nhan_vat,ket_luan · chủ đề=all · cần=code | pd | ai · sân khấu=than · dài=3-6
- Màn hình: ngoặc kép `A` lớn, câu trích 2-3 dòng hiện theo cụm từ, chân dung cắt nhỏ + tên + năm ở góc.

### `question_card` · Câu hỏi tu từ (thay người dẫn)
- meta: fn=binh_luan,mo_dau,chuyen_phan · chủ đề=all · cần=code · sân khấu=than · dài=2-4
- Màn hình: dấu ? vẽ tay `A` tự vẽ ra, câu hỏi 1-2 dòng trồi lên, một hình nhỏ liên quan bên cạnh (≥ 1 lớp hình).

### `checklist_strike` · Danh sách gạch dần
- meta: fn=danh_sach,thoi_gian,nhan_qua · chủ đề=all · cần=code · sân khấu=than · dài=4-8
- Màn hình: 3-5 dòng có nhãn ngày `A` bên trái, mỗi 1-1,5 s một dòng bị gạch đỏ (hoặc tick `A`), tiêu đề trên cùng.

### `org_tree` · Sơ đồ hệ thống
- meta: fn=khai_niem,nhan_qua · chủ đề=lich_su,kinh_te · cần=code · sân khấu=than · dài=4-10
- Màn hình: hộp gốc → nhánh vẽ ra → hộp con bật, người que "bạn ở đây" đứng ở một nhánh, nhánh đang nói sáng `A`.

### `cycle_wheel` · Vòng chu kỳ
- meta: fn=khai_niem,thoi_gian · chủ đề=xa_hoi,kinh_te,lich_su · cần=code · sân khấu=than · dài=4-8
- Màn hình: vòng tròn chia 4 phần màu, tên từng phần bật, kim quay tới phần hiện tại, mốc năm quanh vành.

### `then_now_wipe` · Ảnh xưa – nay trượt so sánh
- meta: fn=so_sanh,thoi_gian · chủ đề=lich_su,xa_hoi · cần=pd | ai | user · sân khấu=anh · dài=3-6
- Màn hình: ảnh cũ đen trắng đầy khung, vạch `A` trượt ngang lộ ảnh mới cùng góc, hai nhãn năm hai bên.

### `headline_wall` · Tường tít báo
- meta: fn=trich_dan,danh_sach,xu_huong · chủ đề=all · cần=code · sân khấu=than · dài=3-6
- Màn hình: tít báo trung tính (chữ serif đen trên thẻ trắng) bật dày dần mỗi 0,3-0,5 s, năm ở góc mỗi tít, cuối cùng camera lùi thấy cả tường.

### `object_callout` · Vật thể có chú thích
- meta: fn=khai_niem,so_lieu · chủ đề=kinh_te,lich_su · cần=ai | pd | user · sân khấu=than · dài=3-6
- Màn hình: một vật cắt nền (container, đồng xu, chip, bao gạo) xoay nhẹ / trôi, 2-3 đường chú thích `A` chỉ vào bộ phận, số liệu ở đầu đường.

### `family_tree` · Cây ba thế hệ
- meta: fn=nhan_vat,thoi_gian,so_sanh · chủ đề=xa_hoi · cần=code | ai · sân khấu=than · dài=4-8
- Màn hình: ba hàng chân dung tròn (người que hoặc ảnh sinh), đường nối vẽ ra, năm sinh + một con số mỗi thế hệ (số con, tuổi mua nhà).

### `year_flip` · Năm lật nhanh
- meta: fn=thoi_gian,chuyen_phan · chủ đề=lich_su,kinh_te · cần=code · sân khấu=than · dài=1.5-3
- Màn hình: bộ đếm năm lật nhanh (1929 → 2008) có rung nhẹ, dừng ở năm đích với khoanh `A`, thường dùng làm chuyển cảnh.

### `sankey_flow` · Dòng chảy chia nhánh
- meta: fn=dong_chay,co_cau,nhan_qua · chủ đề=kinh_te,xa_hoi · cần=code · sân khấu=than · dài=4-8
- Màn hình: một dải `A` dày từ trái tách thành 3-4 nhánh sang phải, độ dày theo giá trị, mỗi nhánh vẽ ra 0,6-1 s rồi bật nhãn + %.
- Biến thể: tiền lương đi đâu; xuất khẩu đi nước nào; người trẻ đi làm / học / thất nghiệp.

### `scale_balance` · Cán cân
- meta: fn=so_sanh,nhan_qua · chủ đề=kinh_te,xa_hoi · cần=code · sân khấu=than · dài=3-6
- Màn hình: cán cân trắng, vật / nhãn rơi vào từng đĩa, cán nghiêng về một bên, chữ kết luận `A`.
