// node <skill>/scripts/fontcheck.mjs ["Font A" "Font B" ...] [--text "chuỗi mẫu"]
// Kiểm tra font nào thật sự hiển thị trong Chromium headless (trình render chỉ thấy font đã cài trên máy), và font đó có
// TỰ VẼ đủ dấu tiếng Việt không.
// 1. Có font không: vẽ chuỗi mẫu bằng font đó và bằng monospace; bề rộng bằng nhau = THIẾU font (chưa cài).
// 2. Đủ dấu không (2026-11-26): đo TỪNG ký tự có dấu (và từng ký tự của --text) với hai font dự phòng khác nhau
//    (monospace, Times New Roman). Bề rộng khác nhau = ký tự đó do font dự phòng vẽ, tức font THIẾU DẤU: chữ trên hình bị
//    lệch nét, trộn hai font. Bước 1 một mình không thấy lỗi này (Bodoni 72, Didot, Futura, Avenir Next từng ra "OK").
// Không truyền tên font thì kiểm tra một danh sách font tiêu đề/giao diện thường gặp trên macOS.
// Chạy từ thư mục gốc của project (cần playwright trong node_modules). Thoát mã 1 nếu có font THIẾU / THIẾU DẤU.
import { chromium } from 'playwright';

const argv = process.argv.slice(2);
const ti = argv.indexOf('--text');
const TEXT = ti >= 0 ? argv[ti + 1] : 'Một ngụm đổi cả ngày ĐƯỢC Ặ 0123';
const names = argv.filter((a, i) => !a.startsWith('--') && argv[i - 1] !== '--text');
const DEFAULT = [
  'Avenir Next Condensed', 'Avenir Next', 'Futura', 'Gill Sans', 'Helvetica Neue', 'DIN Condensed',
  'DIN Alternate', 'Impact', 'Didot', 'Bodoni 72', 'Baskerville', 'Georgia', 'Rockwell',
  'American Typewriter', 'SF Pro Display', 'Inter', 'Montserrat', 'Be Vietnam Pro', 'Menlo',
];
const list = names.length ? names : DEFAULT;
const VN = 'ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵĂÂĐÊÔƠƯẦẶỆỘỰỲÀẢÃÁẠỎỌỜỢỦỤỪỰ';
const CHARS = [...new Set([...VN, ...TEXT].filter((c) => c.trim()))].join('');

const b = await chromium.launch(); const p = await b.newPage();
await p.setContent('<canvas id=c width=1600 height=200></canvas>');
const rows = await p.evaluate(({ list, TEXT, CHARS }) => {
  const g = document.getElementById('c').getContext('2d');
  const w = (font, s) => { g.font = font; return g.measureText(s).width; };
  return list.map((f) => {
    const res = {}, miss = new Set();
    for (const wt of [400, 800]) {
      res[wt] = w(`${wt} 60px "${f}", monospace`, TEXT) !== w(`${wt} 60px monospace`, TEXT);
      if (!res[wt]) continue;
      for (const ch of CHARS) {
        const a = w(`${wt} 80px "${f}", monospace`, ch), t = w(`${wt} 80px "${f}", "Times New Roman"`, ch);
        if (Math.abs(a - t) > 0.01) miss.add(ch);
      }
    }
    return { f, ok: res[400] || res[800], bold: res[800], miss: [...miss].join('') };
  });
}, { list, TEXT, CHARS });
await b.close();
for (const r of rows) {
  const tag = !r.ok ? 'THIẾU     ' : r.miss ? 'THIẾU DẤU ' : 'OK        ';
  console.log(`${tag} ${r.f}${r.ok && !r.bold ? '  (không thấy bản đậm 800)' : ''}${r.miss ? `  · font dự phòng vẽ thay: ${r.miss}` : ''}`);
}
const good = rows.filter((r) => r.ok && !r.miss).length;
console.log(`=> ${good}/${rows.length} font dùng được cho tiếng Việt (có trên máy và tự vẽ đủ dấu). Chuỗi mẫu: "${TEXT}"`);
console.log('   THIẾU DẤU = không dùng cho chữ tiếng Việt. Font Google (@remotion/google-fonts, subset vietnamese) không cần cài: kiểm trên khung render.');
process.exit(good === rows.length ? 0 : 1);
