#!/usr/bin/env python3
"""Nướng tài sản cho style collage (chạy một lần, cảnh Remotion chỉ di chuyển PNG).

  bake_collage.py paper <out.png> [--size 512] [--seed 1]
        texture mặt bàn / giấy: sáng, lát liền 4 phía (nhân với màu theme.table trong Rostrum / TornPaper)
  bake_collage.py cutout <in.png|jpg> <out.png> [--mask m.png] [--margin 6] [--rough 0.35] [--mode color|ink]
                  [--card "#F7F0E3"] [--ink "#231C16"] [--max 1400] [--seed 1]
        cut-out có viền giấy xơ. Hình lấy từ kênh alpha; ảnh không có alpha thì lấy mặt nạ (--mask) hoặc tự tách
        nền sáng. --mode ink: ảnh xám thành mực trên giấy kem (mọi mảnh cùng một "lần in"); color: giữ màu gốc.
  bake_collage.py halftone <in.jpg> <out.png> [--width 700] [--cell 9] [--angle 45] [--paper "#E8E2D2"]
                  [--ink "#222018"] [--torn 6] [--seed 1]
        ảnh chụp → mẩu báo lưới chấm 45°, mép xé.

Cần numpy, Pillow, scipy. Mọi kết quả có seed (chạy lại ra đúng ảnh cũ).
"""
import argparse, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi


def hex_rgb(h):
    h = h.lstrip("#")
    return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) / 255


def periodic_noise(n, seed, power=2.2, lo=2):
    """Nhiễu 1/f^power, tuần hoàn (lát liền) vì tạo trong miền tần số."""
    rng = np.random.default_rng(seed)
    f = np.fft.fftfreq(n)[:, None] ** 2 + np.fft.fftfreq(n)[None, :] ** 2
    f[0, 0] = 1
    amp = 1 / f ** (power / 2)
    amp[np.sqrt(f) < lo / n] = 0
    spec = amp * np.exp(2j * np.pi * rng.random((n, n)))
    x = np.real(np.fft.ifft2(spec))
    return (x - x.mean()) / (x.std() + 1e-9)


def paper_tile(size, seed):
    mott = periodic_noise(size, seed, 2.4) * 0.022 + periodic_noise(size, seed + 1, 1.2, lo=40) * 0.012
    img = np.full((size, size), 0.955) + mott
    # sợi giấy: nét cong ngắn, vẽ 9 bản lệch ±size để lát liền
    rng = np.random.default_rng(seed + 2)
    fib = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(fib)
    for _ in range(int(size * size / 900)):
        x, y = rng.random(2) * size
        a, L = rng.random() * np.pi, 6 + rng.random() * 22
        pts = []
        for k in range(6):
            a += (rng.random() - 0.5) * 0.5
            pts.append((x + np.cos(a) * L * k / 5, y + np.sin(a) * L * k / 5))
        shade = int(18 + rng.random() * 30)
        for ox in (-size, 0, size):
            for oy in (-size, 0, size):
                d.line([(px + ox, py + oy) for px, py in pts], fill=shade, width=1)
    img -= np.asarray(fib, float) / 255 * 0.35
    # vài đốm ố mờ
    fox = np.zeros((size, size))
    for _ in range(5):
        cx, cy, r = rng.random() * size, rng.random() * size, 6 + rng.random() * 20
        yy, xx = np.mgrid[0:size, 0:size]
        dx = np.minimum(abs(xx - cx), size - abs(xx - cx)); dy = np.minimum(abs(yy - cy), size - abs(yy - cy))
        fox += np.exp(-(dx ** 2 + dy ** 2) / (2 * r * r)) * (0.02 + rng.random() * 0.03)
    img -= fox
    rgb = np.dstack([img, img - fox * 0.6, img - fox * 1.4])  # đốm ố ngả vàng
    return np.clip(rgb, 0, 1)


def save_rgb(a, path):
    Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8)).save(path)
    print(f"→ {path}  {a.shape[1]}x{a.shape[0]}")


def cmd_paper(a):
    save_rgb(paper_tile(a.size, a.seed), a.out)


def auto_mask(rgb):
    lum = rgb @ [0.299, 0.587, 0.114]
    bg = np.median(np.concatenate([lum[0], lum[-1], lum[:, 0], lum[:, -1]]))
    m = np.abs(lum - bg) > 0.08
    m = ndi.binary_closing(m, iterations=3)
    m = ndi.binary_fill_holes(m)
    m = ndi.binary_opening(m, iterations=2)
    lab, n = ndi.label(m)
    if n > 1:  # giữ các khối lớn
        sizes = ndi.sum(m, lab, range(1, n + 1))
        m = np.isin(lab, 1 + np.where(sizes > sizes.max() * 0.05)[0])
    return m.astype(float)


def cmd_cutout(a):
    im = Image.open(a.inp).convert("RGBA")
    if max(im.size) > a.max:
        k = a.max / max(im.size)
        im = im.resize((round(im.size[0] * k), round(im.size[1] * k)), Image.LANCZOS)
    arr = np.asarray(im, float) / 255
    rgb, alpha = arr[..., :3], arr[..., 3]
    if a.mask:
        alpha = np.asarray(Image.open(a.mask).convert("L").resize(im.size, Image.LANCZOS), float) / 255
    elif alpha.min() > 0.99:
        alpha = auto_mask(rgb)
    pad = int(a.margin * 2 + 8)
    rgb = np.pad(rgb, ((pad, pad), (pad, pad), (0, 0)), constant_values=1)
    alpha = np.pad(alpha, pad)
    inside = alpha > 0.5
    d = ndi.distance_transform_edt(~inside)
    rng = np.random.default_rng(a.seed)
    n_big = ndi.gaussian_filter(rng.standard_normal(alpha.shape), a.margin * 2.2)
    n_big /= n_big.std() + 1e-9
    n_fine = ndi.gaussian_filter(rng.standard_normal(alpha.shape), 0.9)
    n_fine /= n_fine.std() + 1e-9
    reach = a.margin * (1 + a.rough * np.clip(n_big, -1.6, 1.6)) + 0.6 * n_fine
    paper_a = np.clip(reach - d + 0.5, 0, 1)
    out_a = np.maximum(paper_a, alpha)
    card = hex_rgb(a.card)
    tex = 1 + 0.025 * ndi.gaussian_filter(rng.standard_normal(alpha.shape), 2)
    base = card[None, None, :] * tex[..., None]
    if a.mode == "ink":
        lum = rgb @ [0.299, 0.587, 0.114]
        sel = lum[inside] if inside.any() else lum.ravel()
        hi, lo = np.percentile(sel, 92), np.percentile(sel, 3)
        ink_amt = np.clip((hi - lum) / max(hi - lo, 1e-3), 0, 1) * alpha
        col = base * (1 - ink_amt[..., None]) + hex_rgb(a.ink)[None, None, :] * ink_amt[..., None]
    else:
        col = base * (1 - alpha[..., None]) + rgb * alpha[..., None]
    ys, xs = np.nonzero(out_a > 0.01)
    y0, y1, x0, x1 = max(ys.min() - 2, 0), ys.max() + 3, max(xs.min() - 2, 0), xs.max() + 3
    res = np.dstack([col, out_a])[y0:y1, x0:x1]
    Image.fromarray((np.clip(res, 0, 1) * 255 + 0.5).astype(np.uint8)).save(a.out)
    print(f"→ {a.out}  {res.shape[1]}x{res.shape[0]}  (viền {a.margin}px, mode {a.mode})")


def torn_rect_alpha(h, w, rough, seed):
    rng = np.random.default_rng(seed)
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.minimum.reduce([xx, w - 1 - xx, yy, h - 1 - yy]).astype(float)
    n = ndi.gaussian_filter(rng.standard_normal((h, w)), rough * 1.6)
    n /= n.std() + 1e-9
    f = ndi.gaussian_filter(rng.standard_normal((h, w)), 0.8)
    f /= f.std() + 1e-9
    return np.clip(d - rough * (1.2 + 0.8 * n) - 0.5 * f + 0.5, 0, 1)


def cmd_halftone(a):
    im = Image.open(a.inp).convert("L")
    k = a.width / im.size[0]
    im = im.resize((a.width, round(im.size[1] * k)), Image.LANCZOS)
    L = np.asarray(im, float) / 255
    lo, hi = np.percentile(L, 2), np.percentile(L, 98)
    L = np.clip((L - lo) / max(hi - lo, 1e-3), 0, 1)
    h, w = L.shape
    ss = 3
    canvas = Image.new("L", (w * ss, h * ss), 0)
    d = ImageDraw.Draw(canvas)
    th = np.deg2rad(a.angle)
    c, s = np.cos(th), np.sin(th)
    R = int(np.hypot(w, h) / a.cell) + 2
    for i in range(-R, R + 1):
        for j in range(-R, R + 1):
            u, v = i * a.cell, j * a.cell
            x, y = w / 2 + u * c - v * s, h / 2 + u * s + v * c
            if not (-a.cell < x < w + a.cell and -a.cell < y < h + a.cell):
                continue
            lum = L[int(np.clip(y, 0, h - 1)), int(np.clip(x, 0, w - 1))]
            r = a.cell / 2 * np.sqrt(1 - lum) * 1.18
            if r > 0.25:
                d.ellipse([(x - r) * ss, (y - r) * ss, (x + r) * ss, (y + r) * ss], fill=255)
    ink_amt = np.asarray(canvas.resize((w, h), Image.LANCZOS), float) / 255 * 0.92
    rng = np.random.default_rng(a.seed)
    paper = hex_rgb(a.paper)[None, None, :] * (1 + 0.03 * ndi.gaussian_filter(rng.standard_normal((h, w)), 1.5))[..., None]
    col = paper * (1 - ink_amt[..., None]) + hex_rgb(a.ink)[None, None, :] * ink_amt[..., None]
    alpha = torn_rect_alpha(h, w, a.torn, a.seed)
    Image.fromarray((np.clip(np.dstack([col, alpha]), 0, 1) * 255 + 0.5).astype(np.uint8)).save(a.out)
    print(f"→ {a.out}  {w}x{h}  (ô {a.cell}px, {a.angle}°)")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("paper"); p.add_argument("out"); p.add_argument("--size", type=int, default=512); p.add_argument("--seed", type=int, default=1)
    p = sub.add_parser("cutout"); p.add_argument("inp"); p.add_argument("out"); p.add_argument("--mask")
    p.add_argument("--margin", type=float, default=6); p.add_argument("--rough", type=float, default=0.35)
    p.add_argument("--mode", choices=["color", "ink"], default="color"); p.add_argument("--card", default="#F7F0E3")
    p.add_argument("--ink", default="#231C16"); p.add_argument("--max", type=int, default=1400); p.add_argument("--seed", type=int, default=1)
    p = sub.add_parser("halftone"); p.add_argument("inp"); p.add_argument("out"); p.add_argument("--width", type=int, default=700)
    p.add_argument("--cell", type=float, default=9); p.add_argument("--angle", type=float, default=45)
    p.add_argument("--paper", default="#E8E2D2"); p.add_argument("--ink", default="#222018"); p.add_argument("--torn", type=float, default=6)
    p.add_argument("--seed", type=int, default=1)
    a = ap.parse_args()
    {"paper": cmd_paper, "cutout": cmd_cutout, "halftone": cmd_halftone}[a.cmd](a)


if __name__ == "__main__":
    sys.exit(main())
