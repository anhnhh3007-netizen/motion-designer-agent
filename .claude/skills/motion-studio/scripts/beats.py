#!/usr/bin/env python3
# python3 beats.py out/<video>/audio/music.wav --video <video> [--start-bpm 120] [--downbeat-offset 0]
#
# Đo bài nhạc (nhạc tự tổng hợp hoặc bài người dùng đưa) bằng numpy + librosa và ghi ra:
#   out/<video>/beats.json  { bpm, beats: [s...], downbeats: [s...] (mỗi phách thứ 4), hits: [s...] (đỉnh khởi âm),
#                             hitStrength: [0..1...], duration, source }
#   out/<video>/beats.js    window.BEATS = {...}  -- trang HTML nạp file này để căn lại thời gian theo nhịp đã đo
# Quy tắc dùng: thay đổi trạng thái rơi vào beats; khoảnh khắc lớn (logo, CTA) rơi vào downbeats;
# hiệu ứng âm thanh (SFX) rơi vào hits.
# Chạy từ thư mục gốc của project.
import argparse, json, os, sys

try:
    import numpy as np
    import librosa
except ImportError as e:  # thiếu thư viện: báo rõ cách cài, không tự cài
    sys.exit(f"thiếu thư viện Python ({e.name}). Cài bằng: python3 -m pip install --user numpy librosa")

ap = argparse.ArgumentParser()
ap.add_argument('track')
ap.add_argument('--video', required=True)
ap.add_argument('--start-bpm', type=float, default=120.0)
ap.add_argument('--downbeat-offset', type=int, default=0, help='phách thứ mấy (0-3) là phách mạnh đầu tiên')
ap.add_argument('--hit-pct', type=float, default=60.0, help='chỉ giữ khởi âm mạnh hơn phân vị này')
a = ap.parse_args()

y, sr = librosa.load(a.track, sr=22050, mono=True)
dur = float(len(y) / sr)
hop = 256

# nhịp: beat tracker của librosa, bắt đầu tìm quanh tempo dự kiến
onset_env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
tempo, beat_frames = librosa.beat.beat_track(onset_envelope=onset_env, sr=sr, hop_length=hop, start_bpm=a.start_bpm, tightness=200)
beats = librosa.frames_to_time(beat_frames, sr=sr, hop_length=hop)
bpm = float(np.atleast_1d(tempo)[0])
# tempo chính xác hơn: hồi quy tuyến tính trên vị trí các phách (beat tracker chỉ báo tempo làm tròn)
if len(beats) >= 4:
    k = np.arange(len(beats)); slope, icpt = np.polyfit(k, beats, 1); bpm = 60.0 / slope
# lưới bắt đầu từ phách sớm nhất (tracker hay bỏ phách đầu khi nhạc vào ngay giây 0)
period = 60.0 / bpm
while len(beats) and beats[0] - period > -0.03:
    beats = np.insert(beats, 0, max(0.0, beats[0] - period))

# bù độ trễ: đỉnh của onset strength đến muộn hơn lúc âm bắt đầu vài chục ms. Kéo mỗi phách về điểm
# bắt đầu thật của âm gần nhất (onset có backtrack), nếu nằm trong 70 ms trước/sau.
on_bt = librosa.frames_to_time(librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, hop_length=hop, backtrack=True), sr=sr, hop_length=hop)
if len(on_bt):
    snapped = []
    for b in beats:
        j = int(np.argmin(np.abs(on_bt - b)))
        snapped.append(on_bt[j] if abs(on_bt[j] - b) <= 0.07 else b)
    beats = np.array(snapped)

# nhạc vào ngay giây 0 (có tiếng trong 10 ms đầu) -> phách đầu là 0, không phải điểm đo trễ
if len(beats) and beats[0] <= 0.08 and np.abs(y[:int(0.01 * sr)]).max() > 0.02:
    beats[0] = 0.0

# đoạn không có nhịp rõ (đoạn lắng bỏ trống, đuôi ngân) làm tracker dừng sớm: nối lưới theo tempo đo được
# đến hết bài, và ghi lại từ đâu là ngoại suy để biết mốc nào không đo trực tiếp
measured_n = len(beats)
while len(beats) and beats[-1] + period < dur - 0.05:
    beats = np.append(beats, beats[-1] + period)

downbeats = beats[a.downbeat_offset::4]

# hits: đỉnh khởi âm (onset peaks), chỉ giữ những đỉnh mạnh
pk = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, hop_length=hop, backtrack=False)
on_frames = librosa.onset.onset_backtrack(pk, onset_env) if len(pk) else pk   # thời điểm âm bắt đầu
strength = onset_env[pk] if len(pk) else np.array([])
keep = strength >= np.percentile(strength, a.hit_pct) if len(strength) else np.array([], dtype=bool)
hits = librosa.frames_to_time(on_frames[keep], sr=sr, hop_length=hop)
hs = strength[keep] / (strength.max() if len(strength) else 1)

r = lambda v: [round(float(x), 4) for x in v]
out = {'bpm': round(bpm, 3), 'beats': r(beats), 'downbeats': r(downbeats), 'hits': r(hits), 'hitStrength': r(hs),
       'duration': round(dur, 3), 'measuredBeats': int(measured_n), 'extrapolatedFrom': (round(float(beats[measured_n]), 4) if measured_n < len(beats) else None), 'source': os.path.relpath(a.track), 'measuredWith': f'librosa {librosa.__version__}'}
d = f'out/{a.video}'; os.makedirs(d, exist_ok=True)
with open(f'{d}/beats.json', 'w') as f: json.dump(out, f, indent=1)
with open(f'{d}/beats.js', 'w') as f: f.write('window.BEATS = ' + json.dumps(out) + ';\n')
ext = f"  (đo {measured_n}, nối theo tempo từ {beats[measured_n]:.2f}s)" if measured_n < len(beats) else ""
print(f"{d}/beats.json + beats.js  bpm {bpm:.2f}  {len(beats)} beats (đầu tiên {beats[0]:.3f}s){ext}  {len(downbeats)} downbeats  {len(hits)} hits")
