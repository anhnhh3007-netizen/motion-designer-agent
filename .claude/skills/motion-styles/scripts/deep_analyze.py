#!/usr/bin/env python3
"""Phân tích sâu một video mẫu: đo MỌI khung bằng số, cắt shot, trích khung để xem bằng mắt, chia nhóm cho agent.

  python3 deep_analyze.py <video.mp4> --out <thư mục> [--start 0 --end 90] [--agents 4]

Kết quả trong <out>/:
  analysis.json   meta, mọi shot (thời gian, độ dài, mức chuyển động, % đứng yên, hình dạng đường chuyển động,
                  màu chủ đạo), mọi điểm cắt, chỉ số tổng, đường năng lượng chuyển động 10 Hz
  summary.md      bảng shot + số liệu tổng, đọc nhanh
  shots/shot_NN.jpg   3 khung (đầu / giữa / cuối) của shot, có mốc giờ
  cuts/cut_NN.jpg     8 khung quanh điểm cắt (−0,2 s → +0,27 s, cách 1/15 s) để xem chuyển cảnh
  frames/             khung full-res (1280 px) dùng để so khi dựng lại
  groups.json     shot chia thành N nhóm cân bằng cho agent song song

Chỉ đọc file người dùng đưa; không tải gì. Cần ffmpeg (ffmpeg-static của Motion studio) + numpy + PIL.
"""
import argparse, json, math, os, re, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

FF = os.path.expanduser("~/.motion-studio/node_modules/ffmpeg-static/ffmpeg")
SW, SH = 192, 108  # khung nhỏ để đo


def probe(path):
    r = subprocess.run([FF, "-hide_banner", "-i", path], capture_output=True, text=True)
    t = r.stderr
    dur = re.search(r"Duration: (\d+):(\d+):([\d.]+)", t)
    fps = re.search(r"(\d+(?:\.\d+)?) fps", t)
    size = re.search(r"Video:.*?(\d{2,5})x(\d{2,5})", t)
    if not dur:
        sys.exit("Không đọc được video: " + path)
    d = int(dur[1]) * 3600 + int(dur[2]) * 60 + float(dur[3])
    return d, float(fps[1]) if fps else 30.0, (int(size[1]), int(size[2])) if size else (0, 0)


def frames_small(path, start, end, fps):
    cmd = [FF, "-v", "error", "-ss", str(start), "-to", str(end), "-i", path, "-vf", f"scale={SW}:{SH}",
           "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE)
    n = SW * SH * 3
    i = 0
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield start + i / fps, np.frombuffer(b, np.uint8).reshape(SH, SW, 3).astype(np.float32)
        i += 1
    p.wait()


def grab(path, t, width=1280):
    r = subprocess.run([FF, "-v", "error", "-ss", f"{max(0, t):.3f}", "-i", path, "-frames:v", "1", "-vf",
                        f"scale={width}:-2", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True)
    from io import BytesIO
    return Image.open(BytesIO(r.stdout)).convert("RGB") if r.stdout else None


def hexc(c):
    return "#%02X%02X%02X" % tuple(int(x) for x in c)


def palette(img, k=6):
    q = img.convert("RGB").resize((160, 90)).quantize(k)
    cols = sorted(q.convert("RGB").getcolors(1 << 16), reverse=True)
    tot = sum(c[0] for c in cols)
    return [{"hex": hexc(c[1]), "pct": round(100 * c[0] / tot)} for c in cols[:k]]


def label(img, text):
    d = ImageDraw.Draw(img)
    try:
        f = ImageFont.truetype("/System/Library/Fonts/Menlo.ttc", 22)
    except Exception:
        f = ImageFont.load_default()
    d.rectangle([0, 0, 12 + 13 * len(text), 30], fill=(0, 0, 0))
    d.text((6, 3), text, fill=(255, 216, 77), font=f)
    return img


def row(imgs, w=480):
    imgs = [i.resize((w, int(w * i.height / i.width))) for i in imgs if i]
    if not imgs:
        return None
    out = Image.new("RGB", (w * len(imgs) + 4 * (len(imgs) - 1), imgs[0].height), (17, 17, 17))
    for k, i in enumerate(imgs):
        out.paste(i, (k * (w + 4), 0))
    return out


def shape(curve):
    """Hình dạng đường năng lượng chuyển động trong shot -> gợi ý easing."""
    c = np.asarray(curve, float)
    if len(c) < 4 or c.max() < 0.2:
        return "đứng yên"
    pk = int(np.argmax(c)) / (len(c) - 1)
    flat = c.std() / (c.mean() + 1e-6)
    if flat < 0.35:
        return "đều (chuyển động liên tục, tuyến tính hoặc trôi)"
    if pk < 0.3:
        return "bùng đầu rồi lắng (ease-out / lò xo vào)"
    if pk > 0.7:
        return "dồn về cuối (ease-in / tăng tốc ra)"
    return "lên rồi xuống (ease-in-out)"


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video"); ap.add_argument("--out", required=True)
    ap.add_argument("--start", type=float, default=0); ap.add_argument("--end", type=float, default=None)
    ap.add_argument("--agents", type=int, default=4)
    a = ap.parse_args()
    dur, fps, size = probe(a.video)
    end = min(dur, a.end or dur)
    for sub in ["shots", "cuts", "frames"]:
        os.makedirs(os.path.join(a.out, sub), exist_ok=True)

    # 1) đo mọi khung
    T, D, M, L, S, H, A = [], [], [], [], [], [], []
    prev = prevh = None
    for t, f in frames_small(a.video, a.start, end, fps):
        lum = f.mean(axis=2)
        mx, mn = f.max(axis=2), f.min(axis=2)
        sat = ((mx - mn) / (mx + 1e-6)).mean()
        hist = np.histogram(lum, bins=32, range=(0, 255))[0] / lum.size
        T.append(t); M.append(f.reshape(-1, 3).mean(0)); L.append(lum.mean()); S.append(sat)
        dd = None if prev is None else np.abs(f - prev).mean(axis=2)
        D.append(0.0 if dd is None else float(dd.mean()))
        A.append(0.0 if dd is None else float(100 * (dd > 10).mean()))  # % diện tích khung đổi
        H.append(0.0 if prevh is None else float(np.abs(hist - prevh).sum()))
        prev, prevh = f, hist
    T, D, H, A = np.array(T), np.array(D), np.array(H), np.array(A)
    n = len(T)
    if n < 2:
        sys.exit("Không đọc được khung nào.")

    # 2) điểm cắt: chênh lệch lớn so với nền gần đó + đổi histogram
    cuts = []
    for i in range(1, n):
        w = D[max(0, i - 15):i]
        base = np.median(w) if len(w) else 0
        if (D[i] > max(18, base * 4) and H[i] > 0.25) or H[i] > 0.6:
            if not cuts or T[i] - cuts[-1] > 0.25:
                cuts.append(float(T[i]))
    bounds = [a.start] + cuts + [end]

    # 3) shot
    shots = []
    for k in range(len(bounds) - 1):
        s0, s1 = bounds[k], bounds[k + 1]
        idx = np.where((T >= s0 + 0.04) & (T < s1 - 0.01))[0]
        cur = A[idx] if len(idx) else np.array([0.0])
        shots.append({"n": k + 1, "start": round(s0, 2), "end": round(s1, 2), "dur": round(s1 - s0, 2),
                      "motion": round(float(cur.mean()), 2), "still_pct": round(100 * float((cur < 0.2).mean())),
                      "shape": shape(cur), "lum": round(float(np.mean([L[i] for i in idx])) if len(idx) else 0, 1),
                      "sat": round(float(np.mean([S[i] for i in idx])) if len(idx) else 0, 2)})

    # 4) khung để xem bằng mắt
    for sh in shots:
        ts = [sh["start"] + 0.1, (sh["start"] + sh["end"]) / 2, sh["end"] - 0.1] if sh["dur"] > 0.4 else [(sh["start"] + sh["end"]) / 2]
        ims = []
        for j, t in enumerate(ts):
            im = grab(a.video, t)
            if im:
                if j == len(ts) // 2:
                    im.save(os.path.join(a.out, "frames", f"shot_{sh['n']:02d}_mid.png"))
                    sh["palette"] = palette(im)
                ims.append(label(im.copy(), f"{t:.2f}s"))
        r = row(ims)
        if r:
            r.save(os.path.join(a.out, "shots", f"shot_{sh['n']:02d}.jpg"), quality=88)
    for k, c in enumerate(cuts, 1):
        ims = [label(im, f"{t:.2f}s") for t in [c - 0.2 + j / 15 for j in range(8)] if (im := grab(a.video, t, 640))]
        top, bot = row(ims[:4], 360), row(ims[4:], 360)
        if top and bot:
            out = Image.new("RGB", (top.width, top.height + bot.height + 4), (17, 17, 17))
            out.paste(top, (0, 0)); out.paste(bot, (0, top.height + 4))
            out.save(os.path.join(a.out, "cuts", f"cut_{k:02d}.jpg"), quality=85)

    # 5) tổng hợp
    mid = grab(a.video, (a.start + end) / 2)
    overall = palette(Image.fromarray(np.uint8(np.array([[m] for m in M]).repeat(4, 1))), 8) if M else []
    lens = [s["dur"] for s in shots]
    energy = [round(float(A[(T >= t) & (T < t + 0.1)].mean()), 2) if ((T >= t) & (T < t + 0.1)).any() else 0
              for t in np.arange(a.start, end, 0.1)]
    stats = {"shots": len(shots), "avg_shot_s": round(float(np.mean(lens)), 2), "median_shot_s": round(float(np.median(lens)), 2),
             "cuts_per_10s": round(10 * len(cuts) / max(0.1, end - a.start), 2), "still_pct": round(100 * float((A < 0.2).mean())),
             "mean_changed_area_pct": round(float(A.mean()), 2), "mean_lum": round(float(np.mean(L)), 1), "mean_sat": round(float(np.mean(S)), 2)}
    k = max(1, a.agents)
    groups = [[] for _ in range(k)]
    for i, sh in enumerate(shots):
        groups[min(k - 1, i * k // len(shots))].append(sh["n"])
    groups = [g for g in groups if g]
    res = {"video": os.path.abspath(a.video), "duration": round(dur, 2), "fps": fps, "size": size,
           "segment": [a.start, round(end, 2)], "frames_measured": n, "stats": stats, "cuts": [round(c, 3) for c in cuts],
           "shots": shots, "palette_overall": overall, "energy_10hz": energy}
    json.dump(res, open(os.path.join(a.out, "analysis.json"), "w"), ensure_ascii=False, indent=1)
    json.dump(groups, open(os.path.join(a.out, "groups.json"), "w"))
    bars = " ▁▂▃▄▅▆▇█"
    mxe = max(energy) or 1
    spark = "".join(bars[min(8, int(8 * e / mxe))] for e in energy[::5])
    with open(os.path.join(a.out, "summary.md"), "w") as fh:
        fh.write(f"# Phân tích sâu: {os.path.basename(a.video)}\n")
        fh.write(f"Đoạn {a.start}-{end:.1f} s · {size[0]}x{size[1]} · {fps:g} fps · đo {n} khung\n\n")
        fh.write("| Chỉ số | Giá trị |\n|---|---|\n" + "".join(f"| {k} | {v} |\n" for k, v in stats.items()))
        fh.write(f"\nNăng lượng chuyển động (0,5 s/ký tự): `{spark}`\n\n")
        fh.write("Màu tổng: " + " ".join(f"{c['hex']} {c['pct']}%" for c in overall) + "\n\n")
        fh.write("| Shot | Thời gian | Dài | % khung đổi (TB) | Đứng yên | Hình dạng | Màu chủ đạo |\n|---|---|---|---|---|---|---|\n")
        for s in shots:
            fh.write(f"| {s['n']} | {s['start']}-{s['end']} | {s['dur']} | {s['motion']} | {s['still_pct']}% | {s['shape']} | "
                     + " ".join(c["hex"] for c in s.get("palette", [])[:4]) + " |\n")
        fh.write(f"\nNhóm cho agent: {groups}\n")
    print(f"{n} khung · {len(shots)} shot · {len(cuts)} điểm cắt · TB {stats['avg_shot_s']} s/shot → {a.out}")


if __name__ == "__main__":
    main()
