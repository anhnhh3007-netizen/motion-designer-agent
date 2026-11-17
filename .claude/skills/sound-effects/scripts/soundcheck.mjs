// Kiểm tra "âm thanh hợp với hình" và ghi bảng hình ↔ tiếng (out/<video>/sound_report.md).
// Năm phép kiểm:
//   1. vô cớ     : tiếng không trùng chuyển động nào đo được và không ghi nguyên nhân (cue.cause)
//   2. bỏ sót    : chuyển động lớn (cắt cảnh, quét, vùng >= 20%) không có tiếng và không có cue 'silence'
//   3. vị trí    : tiếng lệch hẳn về một bên (|pan| > 0,3) trong khi vật ở bên kia
//   4. thứ bậc   : độ to cảm nhận phải theo thứ tự thump > stamp > land > whoosh > pop > ... > tick
//   5. mật độ    : quá 4 tiếng trong 1 giây (không tính tick/count) thì thành ồn
import { writeFileSync } from 'node:fs';
import { LIB, LOUDNESS_ORDER } from './sounds.mjs';

export function checkSound(cues, events, { recipes = {}, name = 'video', out = null } = {}) {
  const warn = [], rows = [];
  const loud = (c) => { const r = recipes[c.type] || LIB[c.type]; if (!r || r.lufs == null) return null;
    const g = (c.gain ?? r.gain) * (c.vol ?? 1) / r.gain; return r.lufs + 20 * Math.log10(Math.max(1e-6, g)); };
  const near = (t, len = 0) => events.filter((e) => e.t >= t - len - 0.3 && e.t <= t + 0.3 || e.start != null && e.start - 0.2 <= t && t <= e.t + 0.3);
  for (const c of cues) {
    const ev = near(c.t, ['whoosh', 'swipe', 'rise'].includes(c.type) ? c.len ?? 0.5 : 0)[0];
    const L = loud(c);
    let note = '';
    if (c.type !== 'silence' && !ev && !c.cause) { warn.push(`vô cớ: ${c.type} lúc ${c.t.toFixed(2)}s không thấy chuyển động nào trên hình -> thêm "cause" nếu cố ý (vd cú bấm chuột nhỏ), hoặc bỏ`); note = '⚠ không thấy trên hình'; }
    const pan = c.pan ?? ((c.panFrom ?? 0) + (c.panTo ?? 0)) / 2, epan = ev ? (ev.pan ?? ((ev.panFrom ?? 0) + (ev.panTo ?? 0)) / 2) : null;
    if (ev && epan != null && Math.abs(pan) > 0.3 && Math.sign(pan) !== Math.sign(epan) && Math.abs(epan) > 0.2) { warn.push(`vị trí: ${c.type} lúc ${c.t.toFixed(2)}s phát bên ${pan < 0 ? 'trái' : 'phải'} nhưng vật ở bên ${epan < 0 ? 'trái' : 'phải'}`); note += ' ⚠ lệch bên'; }
    rows.push(`| ${c.t.toFixed(2)} | ${c.type} | ${ev ? `${ev.kind} (${(ev.area * 100).toFixed(0)}%)` : '—'} | ${L == null ? '—' : L.toFixed(1)} | ${pan ? (pan < 0 ? 'T ' : 'P ') + Math.abs(pan).toFixed(2) : 'giữa'} | ${(c.cause || c.why || '').replace(/\|/g, '/')} ${note} |`);
  }
  // 2. bỏ sót
  for (const e of events) {
    if (!(e.kind === 'cut' || e.kind === 'sweep' || e.area >= 0.2)) continue;
    const covered = cues.some((c) => Math.abs(c.t - e.t) < 0.3 || (['whoosh', 'swipe', 'rise', 'silence'].includes(c.type) && e.t >= c.t - (c.len ?? 0.5) - 0.1 && e.t <= c.t + 0.1));
    if (!covered) warn.push(`bỏ sót: ${e.kind} lúc ${e.t.toFixed(2)}s (vùng ${(e.area * 100).toFixed(0)}%) không có tiếng -> thêm cue, hoặc cue { type: 'silence', why } nếu cố ý để im`);
  }
  // 4. thứ bậc: trung vị độ to theo loại phải giảm dần theo LOUDNESS_ORDER
  const byType = {};
  for (const c of cues) { const L = loud(c); if (L != null && LIB[c.type]) (byType[c.type] ||= []).push(L); }
  const med = (a) => a.sort((x, y) => x - y)[Math.floor(a.length / 2)];
  const present = LOUDNESS_ORDER.filter((k) => byType[k]);
  for (let i = 1; i < present.length; i++) {
    const hi = present[i - 1], lo = present[i];
    if (med(byType[lo]) > med(byType[hi]) + 1) warn.push(`thứ bậc: ${lo} (${med(byType[lo]).toFixed(1)} LUFS) đang to hơn ${hi} (${med(byType[hi]).toFixed(1)}) -> giảm gain/vol của ${lo}`);
  }
  // 5. mật độ
  const dense = cues.filter((c) => !['tick', 'count', 'silence'].includes(c.type)).map((c) => c.t).sort((a, b) => a - b);
  for (let i = 0, j = 0; i < dense.length; i++) { while (dense[i] - dense[j] > 1) j++; if (i - j + 1 > 4) { warn.push(`mật độ: ${i - j + 1} tiếng trong 1 giây quanh ${dense[i].toFixed(2)}s -> bỏ bớt tiếng phụ`); break; } }

  const md = [`# Bảng hình ↔ tiếng: ${name}`, '', `${cues.length} cue, ${events.length} sự kiện hình đo được. ${warn.length ? `**${warn.length} cảnh báo.**` : 'Không có cảnh báo.'}`, '',
    '| t (s) | Tiếng | Trên hình | Độ to (LUFS) | Vị trí | Lý do |', '|---|---|---|---|---|---|', ...rows, '',
    '## Cảnh báo', '', ...(warn.length ? warn.map((w) => `- ${w}`) : ['(không có)']), ''].join('\n');
  if (out) writeFileSync(out, md);
  return { warn, report: md };
}
