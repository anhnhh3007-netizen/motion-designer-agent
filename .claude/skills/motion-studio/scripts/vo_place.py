#!/usr/bin/env python3
"""Đặt lời đọc lên timeline của một video motion (không đổi tốc độ giọng, chỉ chèn khoảng lặng).

  python3 vo_place.py --video <tên> [--bpm 100] [--grid 0.5] [--start 0.3] [--tail 2.0] [--probe]

Đầu vào (trong out/<tên>/):
  audio/vo_goc.wav   giọng đọc gốc, WAV PCM 16-bit (mp3 -> wav bằng ffmpeg-static: -ac 1 -ar 48000)
  vo_chunks.json     danh sách cụm theo thứ tự nói, lấy giờ từ bản chuyển giọng thành chữ (giây trong file gốc):
                     [{"key": "h1", "start": 0.07, "end": 1.72, "gap": 0.55, "lead": 0.3}, ...]
                     key   = tên mốc cảnh mà trang đọc qua window.VO (bắt đầu bằng "_" = không xuất mốc)
                     start = giờ từ đầu tiên của cụm, end = giờ từ cuối cùng
                     gap   = khoảng nghỉ tối thiểu SAU cụm (giây). 0 = nối liền cụm sau, không chèn lặng
                     lead  = cảnh hiện trước giọng bao nhiêu giây (0,3 để chữ kịp lên khi giọng nói tới)
Đầu ra:
  audio/vo.wav       giọng đã đặt lên timeline (mono)
  vo.js              window.VO = { key: giây, ..., end: tổng thời lượng } cho trang nạp
  vo.json            {offset, cues, chunks} để kiểm tra
Cách làm: cắt file gốc ở điểm êm nhất giữa hai cụm (báo nếu chỗ đó không có khoảng lặng rõ), rồi đặt từng cụm
sao cho từ đầu tiên rơi đúng lưới (mặc định nửa phách), cách cụm trước ít nhất `gap`.
--probe: chỉ in mức âm ở các điểm cắt để kiểm tra trước khi đặt.
"""
import argparse, json, wave, sys
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument('--video', required=True); ap.add_argument('--bpm', type=float, default=100)
ap.add_argument('--grid', type=float, default=0.5, help='lưới đặt cụm, tính bằng phách (0.5 = nửa phách)')
ap.add_argument('--start', type=float, default=0.3, help='giây sớm nhất cho cụm đầu')
ap.add_argument('--tail', type=float, default=2.0, help='giây giữ sau câu cuối (cảnh kết)')
ap.add_argument('--probe', action='store_true')
a = ap.parse_args()
D = f'out/{a.video}'; HB = 60 / a.bpm * a.grid

w = wave.open(f'{D}/audio/vo_goc.wav')
if w.getsampwidth() != 2: sys.exit('vo_goc.wav phải là PCM 16-bit')
SR, ch = w.getframerate(), w.getnchannels()
x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
if ch > 1: x = x.reshape(-1, ch).mean(axis=1)
C = json.load(open(f'{D}/vo_chunks.json'))

fr = int(0.01 * SR); env = np.sqrt(np.convolve(x * x, np.ones(fr) / fr, 'same') + 1e-12)
ref = np.percentile(env, 90); db = lambda v: 20 * np.log10(v / ref + 1e-9)
cuts, bad = [0], 0
for i in range(len(C) - 1):
    lo, hi = int((C[i]['end'] - 0.10) * SR), int((C[i + 1]['start'] + 0.06) * SR)
    if hi <= lo: hi = lo + 1
    j = lo + int(np.argmin(env[lo:hi])); cuts.append(j)
    soft = db(env[j]) < -25 or C[i]['gap'] == 0
    if not soft: bad += 1
    print(f'cắt sau {C[i]["key"]:10s} tại {j / SR:6.2f}s  mức {db(env[j]):6.1f} dB' + ('' if soft else '  <-- KHÔNG có khoảng lặng rõ: đặt gap 0 để nối liền'))
cuts.append(len(x))
if a.probe: sys.exit(0)
if bad: print(f'CẢNH BÁO: {bad} điểm cắt không có khoảng lặng rõ — chèn lặng ở đó sẽ nghe đứt giữa từ')

out = np.zeros(int((len(x) / SR + sum(c['gap'] for c in C) + 30) * SR), dtype=np.float32)
fade, VO, rows, t = int(0.008 * SR), {}, [], a.start
for i, c in enumerate(C):
    seg = x[cuts[i]:cuts[i + 1]].copy(); pre = c['start'] - cuts[i] / SR
    joined = i > 0 and C[i - 1]['gap'] == 0
    if joined: start = t
    else: start = np.ceil((t + pre - 1e-6) / HB) * HB - pre; seg[:fade] *= np.linspace(0, 1, fade)
    if c['gap'] != 0 or i == len(C) - 1: seg[-fade:] *= np.linspace(1, 0, fade)
    s0 = int(round(start * SR)); out[s0:s0 + len(seg)] += seg
    word, end = start + pre, start + len(seg) / SR
    if not c['key'].startswith('_'): VO[c['key']] = round(max(0.0, word - c.get('lead', 0.3)), 3)
    rows.append(dict(key=c['key'], word_at=round(word, 3), end=round(end, 3), src=[c['start'], c['end']])); t = end + c['gap']
VO[C[0]['key']] = 0.0 if not C[0]['key'].startswith('_') else VO.get(C[0]['key'], 0)
VO['end'] = round(float(np.ceil((rows[-1]['end'] + a.tail) / HB) * HB), 3)
out = out[:int((VO['end'] + 0.5) * SR)]
ww = wave.open(f'{D}/audio/vo.wav', 'w'); ww.setnchannels(1); ww.setsampwidth(2); ww.setframerate(SR)
ww.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); ww.close()
json.dump(dict(offset=0, cues=VO, chunks=rows), open(f'{D}/vo.json', 'w'), ensure_ascii=False, indent=1)
open(f'{D}/vo.js', 'w').write('window.VO = ' + json.dumps(VO) + ';\n')
ks = list(VO); print(f'\n{D}/audio/vo.wav + vo.js + vo.json   lời gốc {len(x) / SR:.1f}s -> timeline {VO["end"]:.1f}s\nmốc cảnh:')
for i, k in enumerate(ks): print(f'  {k:10s} {VO[k]:7.2f}' + (f'   (+{VO[ks[i + 1]] - VO[k]:.2f}s)' if i < len(ks) - 1 else ''))
