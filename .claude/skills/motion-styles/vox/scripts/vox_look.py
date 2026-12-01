#!/usr/bin/env python3
"""Bốc BẢNG PHONG CÁCH cho một video vox (rules.md "Chế độ").

  python3 vox_look.py --mode 08|09|10|free [--mix it|vua|nhieu|tatca] [--seed N] [--chapters K] [--video <tên>] [--out <thư mục>]

  08 / 09 / 10 : preset của components/looks.ts (vox-08 flat cutout · vox-09 archive screen · vox-10 bàn hồ sơ giấy),
                 giữ nguyên cả video. Seed không đổi gì.
  free         : "ngẫu nhiên có kiểm soát". Seed quyết định:
                 - SỢI CHỈ CHUNG (cố định cả video): cặp màu nhấn, màu phụ, mực, font sans + serif, kênh nhấn từ khoá,
                   nhịp hình (mượt / 12 / 10 hình/giây), kiểu vào (lò xo / ease-out), bộ chuyển cảnh, đồ nghề hồ sơ.
                 - QUY LUẬT ĐỔI theo chương: nền, xử lý ảnh, lớp phủ, hình màu sau ảnh đổi theo một mẫu có tên
                   (xen kẽ / cung kịch / tiến dần / một nền + một chương ngắt), không đổi lung tung từng cú cắt.
                 Tổ hợp vi phạm luật cứng bị loại (chương tối thiếu màu nhấn, quá nửa video tối, chữ khó đọc).
                 MỨC TRỘN (--mix, chỉ cho free; người dùng chọn):
                   it     : như trên (mặc định) — 1–2 nền, 1–2 kiểu ảnh, 2–3 chuyển cảnh, mọi thứ khác cố định
                   vua    : sợi chỉ chung như "it"; 3 nền nhẹ luân phiên + chương tối theo quy luật, 3 kiểu ảnh, 4 chuyển cảnh,
                            hình sau ảnh xen đĩa / cọ
                   nhieu  : chỉ giữ chung màu nhấn + font + kênh nhấn từ khoá + nhịp hình; MỖI CHƯƠNG tự bốc nền, ảnh, lớp
                            phủ, hình sau ảnh, chuyển cảnh, đồ nghề hồ sơ (rút túi: dùng hết kho mới lặp)
                   tatca  : KHÔNG GIỚI HẠN — không còn sợi chỉ chung; MỖI CHƯƠNG tự bốc mọi hạng mục (cả màu, font, kênh
                            nhấn, nhịp hình, kiểu vào), rút túi để đi qua toàn bộ kho. Chỉ giữ luật cứng.

Ghi <out>/look.json (src của video import được) và <out>/look.md (bảng đọc được, kèm seed để làm lại / "bốc lại").
Mặc định --out = out/<video>/docs và chép look.json sang src/look.json nếu có thư mục src/.
"""
import argparse, json, os, random, shutil, sys

PRESET = {"08": "vox-08", "09": "vox-09", "10": "vox-10"}

# ---- kho lựa chọn (mọi font có subset vietnamese; xem components/fonts.ts) ----
PALETTES = [  # (accent vàng, alert đỏ, label bg, label fg)
    ("#F0C800", "#E02030", "#EBD648", "#7B0700"),   # 10
    ("#EAD556", "#A61C00", "#EBD648", "#7B0700"),   # 08
    ("#F2E64B", "#C8302A", "#F2E64B", "#283242"),   # kinh điển
    ("#F5B82E", "#E23225", "#FEE38B", "#5A0E08"),   # cam vàng ấm (gu r4s1)
]
THEMES = ["#2E737A", "#2B4C9B", "#76A581", "#127CB9", "#467D57"]
INKS = ["#100808", "#313224", "#15151A", "#19372B"]
SANS = [("Montserrat", 900, True), ("PlusJakartaSans", 800, False), ("Inter", 700, True), ("Archivo", 800, True),
        ("Anton", 400, True), ("Oswald", 700, True), ("BeVietnamPro", 900, True), ("SpaceGrotesk", 700, True)]
SERIF = [("LibreBodoni", 1.0), ("PlayfairDisplay", 0.8), ("Fraunces", 0.9)]
KEYS = ["brush", "color", "serif"]
STEPS = [(1, "mượt 60 fps"), (1, "mượt 60 fps"), (5, "bậc 12 hình/giây (08)"), (6, "bậc 10 hình/giây (09)")]
TRANS = ["blob", "push", "tear", "wipe", "jump", "blurcut", "whip", "fly"]
EARTH = ["#D3CA8A", "#D7D365", "#CBC191", "#E9DCC0", "#C9B79C", "#D9D8B7"]

# nền: (kind, màu, alt, dark)
def bg_pool(r):
    return {
        "paper": ("paper", "#F0EADF", None, False),
        "kraft": ("kraft", "#CEBFA3", None, False),
        "newsprint": ("newsprint", "#D9D3C4", None, False),
        "flat": ("flat", r.choice(EARTH), r.choice(EARTH), False),
        "archive": ("archive", "#C1C1C1", "#090909", False),
        "archive-dark": ("archive", "#C1C1C1", "#090909", True),
        "charcoal": ("charcoal", "#181718", None, True),
    }

PATTERNS = {
    "xen kẽ": "hai nền thay nhau mỗi chương (nhịp đều, như 09 xen xám/đen)",
    "cung kịch": "sáng ở mở đầu, tối ở chương bước ngoặt (~2/3 video), sáng lại ở kết",
    "tiến dần": "vật liệu đổi dần theo câu chuyện (giấy kem → kraft → báo → tối)",
    "một nền + một chương ngắt": "một nền chính suốt video, đúng một chương đổi hẳn để đánh dấu bước ngoặt",
}
PHOTO_PATTERNS = {
    "giữ nguyên": "một kiểu xử lý ảnh cả video",
    "theo nền": "nền sáng: sticker/thẻ ảnh · nền tối/lưu trữ: halftone lưu trữ",
    "luân phiên": "hai kiểu xử lý ảnh thay nhau theo chương",
}


def free_look(seed, n, mix="it"):
    r = random.Random(seed)
    acc, alert, lbg, lfg = r.choice(PALETTES)
    sans, wt, up = r.choice(SANS)
    serif, sx = r.choice(SERIF)
    step, step_txt = r.choice(STEPS)
    key = r.choice(KEYS)
    ink = r.choice(INKS)
    trans = [r.choice(["blob", "push", "wipe", "tear", "fly"])] + r.sample([x for x in TRANS], 2 if mix == "it" else 3)
    trans = list(dict.fromkeys(trans))
    threads = {
        "accent": acc, "alert": alert, "label": {"bg": lbg, "fg": lfg}, "theme": r.choice(THEMES), "ink": ink,
        "inkOnDark": "#F0EADF", "sans": sans, "sansWeight": wt, "upper": up, "serif": serif, "serifScaleX": sx,
        "key": key, "keyColor": ink if key == "brush" else (alert if key == "serif" else "#7B0700"),
        "step": step, "overshoot": step == 1 and r.random() < 0.8, "transitions": trans, "dossier": r.random() < 0.6,
    }
    disc = r.choice(["halo", "halo", "brush"])  # hình màu sau ảnh: một kiểu cả video
    dark_arc = r.random() < 0.5  # chương tối có phủ scanline + lệch RGB hay không: một lần cho cả video
    P = bg_pool(r)
    pat = r.choice(list(PATTERNS))
    light = [k for k in ("paper", "kraft", "newsprint", "flat", "archive")]
    a, b, c = r.sample(light, 3)
    darkk = r.choice(["charcoal", "archive-dark"])
    if pat == "xen kẽ":
        seq = [a if i % 2 == 0 else (b if r.random() < 0.5 else darkk) for i in range(n)]
        if n > 1 and seq[1] == darkk:  # xen kẽ sáng / tối thì giữ đúng nhịp
            seq = [a if i % 2 == 0 else darkk for i in range(n)]
    elif pat == "cung kịch":
        peak = max(1, round(n * 0.62))
        seq = [darkk if i == peak else a for i in range(n)]  # sáng lại đúng nền mở đầu: kết gọi lại cảnh mở
    elif pat == "tiến dần":
        ladder = ["paper", "kraft", "newsprint", darkk]
        seq = [ladder[min(len(ladder) - 1, i * len(ladder) // max(1, n))] for i in range(n)]
        seq[-1] = "paper" if n > 2 else seq[-1]  # kết sáng, gọi lại mở đầu
    else:
        brk = r.randrange(1, max(2, n - 1)) if n > 2 else n - 1
        seq = [darkk if i == brk else a for i in range(n)]
    if mix == "vua":  # 3 nền nhẹ luân phiên, chương tối giữ đúng chỗ của quy luật
        cyc = [a, b, c]
        seq = [k if P[k][3] else cyc[i % 3] for i, k in enumerate(seq)]
    # luật cứng: tối không quá nửa video, chương đầu sáng (hook)
    dark_ix = [i for i, k in enumerate(seq) if P[k][3]]
    while len(dark_ix) > n // 2:
        seq[dark_ix.pop()] = a
    if P[seq[0]][3]:
        seq[0] = a
    ppat = r.choice(list(PHOTO_PATTERNS))
    p1, p2, p3 = r.sample(["sticker", "cut", "card", "archive"], 3)
    chapters = []
    for i, k in enumerate(seq):
        kind, col, alt, dark = P[k]
        if ppat == "giữ nguyên":
            photo = p1
        elif ppat == "theo nền":
            photo = "archive" if (dark or kind == "archive") else (p1 if p1 != "archive" else "sticker")
        else:
            photo = [p1, p2, p3][i % 3] if mix == "vua" else (p1 if i % 2 == 0 else p2)
        arc = kind == "archive" or (dark and dark_arc)
        ch = {
            "id": f"free:{seed}:{i + 1}", "bg": {"kind": kind, "color": col, **({"alt": alt} if alt else {})}, "dark": dark,
            "photo": photo, "tone": "sepia" if kind in ("flat", "kraft") else "bw",
            "disc": "none" if photo == "archive" else (disc if mix == "it" else ("halo" if i % 2 == 0 else "brush")),
            "overlay": {"scanline": arc, "rgb": 0.0012 if arc else 0, "grain": 0.06 if arc else (0.04 if kind == "flat" else 0),
                        "halftone": photo == "archive"},
            "_bgName": k,
        }
        if dark and threads["key"] == "brush":
            ch["keyColor"] = "#100808"  # chữ trên cọ vàng vẫn đọc được trên nền tối
        elif dark:
            ch["keyColor"] = threads["accent"]  # đỏ sẫm / đỏ trên nền tối khó đọc: từ khoá màu vàng
        chapters.append(ch)
    return {"mode": "free", "mix": mix, "seed": seed, "pattern": pat, "photoPattern": ppat, "stepText": step_txt,
            "threads": threads, "chapters": chapters}


def _bag(r, items):
    """Rút túi: lấy không lặp tới khi hết kho, rồi xáo lại (đi qua toàn bộ kho khi đủ chương)."""
    pool = []
    def draw():
        if not pool:
            pool.extend(r.sample(items, len(items)))
        return pool.pop()
    return draw


def wide_look(seed, n, mix):
    """mix = nhieu: giữ màu + font + kênh nhấn + nhịp; tatca: không giữ gì, mỗi chương bốc mọi hạng mục."""
    r = random.Random(seed * 7919 + (1 if mix == "nhieu" else 2))
    P = bg_pool(r)
    d_pal, d_sans, d_serif, d_key, d_step = (_bag(r, PALETTES), _bag(r, SANS), _bag(r, SERIF), _bag(r, KEYS), _bag(r, STEPS))
    d_bg_light = _bag(r, ["paper", "kraft", "newsprint", "flat", "archive"])
    d_bg_dark = _bag(r, ["charcoal", "archive-dark"])
    d_photo = _bag(r, ["sticker", "cut", "card", "archive"])
    d_trans, d_theme, d_ink = _bag(r, TRANS), _bag(r, THEMES), _bag(r, INKS)
    # tối: ~1/3 số chương, không ở chương đầu (luật cứng: tối ≤ nửa video, chương đầu sáng)
    n_dark = min(n // 2, max(0, round(n / 3)))
    dark_slots = set(r.sample(range(1, n), n_dark)) if n > 1 else set()
    threads = {}
    if mix == "nhieu":
        acc, alert, lbg, lfg = d_pal(); sans, wt, up = d_sans(); serif, sx = d_serif(); key = d_key(); step, _ = d_step()
        ink = d_ink()
        threads = {"accent": acc, "alert": alert, "label": {"bg": lbg, "fg": lfg}, "ink": ink, "inkOnDark": "#F0EADF",
                   "sans": sans, "sansWeight": wt, "upper": up, "serif": serif, "serifScaleX": sx, "key": key,
                   "keyColor": ink if key == "brush" else (alert if key == "serif" else "#7B0700"), "step": step}
    chapters = []
    for i in range(n):
        k = d_bg_dark() if i in dark_slots else d_bg_light()
        kind, col, alt, dark = P[k]
        photo = d_photo()
        arc = kind == "archive" or (dark and r.random() < 0.5) or r.random() < 0.15
        ch = {"id": f"free-{mix}:{seed}:{i + 1}", "bg": {"kind": kind, "color": col, **({"alt": alt} if alt else {})}, "dark": dark,
              "photo": photo, "tone": "sepia" if kind in ("flat", "kraft") or r.random() < 0.2 else "bw",
              "disc": "none" if photo == "archive" else r.choice(["halo", "brush"]),
              "overlay": {"scanline": arc, "rgb": 0.0012 if arc else 0, "grain": 0.06 if arc else (0.04 if kind == "flat" else 0),
                          "halftone": photo == "archive"},
              "transitions": list(dict.fromkeys([d_trans() for _ in range(3)])), "dossier": r.random() < 0.5,
              "theme": d_theme(), "_bgName": k}
        if mix == "tatca":
            acc, alert, lbg, lfg = d_pal(); sans, wt, up = d_sans(); serif, sx = d_serif(); key = d_key(); step, _ = d_step()
            ink = d_ink()
            ch.update({"accent": acc, "alert": alert, "label": {"bg": lbg, "fg": lfg}, "ink": ink, "inkOnDark": "#F0EADF",
                       "sans": sans, "sansWeight": wt, "upper": up, "serif": serif, "serifScaleX": sx, "key": key,
                       "keyColor": ink if key == "brush" else (alert if key == "serif" else "#7B0700"), "step": step,
                       "overshoot": step == 1 and r.random() < 0.7})
        else:
            ch["overshoot"] = threads["step"] == 1 and r.random() < 0.7
        key_now = ch.get("key") or threads.get("key")
        if dark and key_now == "brush":
            ch["keyColor"] = "#100808"
        elif dark:
            ch["keyColor"] = ch.get("accent") or threads["accent"]  # từ khoá vàng trên nền tối (đọc được)
        chapters.append(ch)
    names = {1: "mượt 60 fps", 5: "bậc 12 hình/giây (08)", 6: "bậc 10 hình/giây (09)"}
    return {"mode": "free", "mix": mix, "seed": seed, "pattern": "mỗi chương tự bốc (rút túi)", "photoPattern": "mỗi chương tự bốc",
            "stepText": names[threads["step"]] if threads else "theo chương", "threads": threads, "chapters": chapters}


MIX_TXT = {"it": "ít", "vua": "vừa", "nhieu": "nhiều", "tatca": "tất cả (không giới hạn)"}


def _ov(o):
    return ", ".join([x for x, on in (("scanline", o["scanline"]), ("lệch RGB", o["rgb"] > 0), ("hạt", o["grain"] > 0),
                                       ("halftone", o["halftone"])) if on]) or "—"


def md(j):
    if j["mode"] != "free":
        names = {"vox-08": "flat cutout", "vox-09": "archive screen", "vox-10": "bàn hồ sơ giấy"}
        return (f"# Bảng phong cách · chế độ {j['mode']} ({names[j['mode']]})\n\n"
                f"Preset `{j['mode']}` trong `components/looks.ts`, giữ nguyên cả video. Chi tiết: `rules.md` mục \"Chế độ\".\n")
    mix = j.get("mix", "it")
    t = j["threads"]
    n = len(j["chapters"])
    out = [f"# Bảng phong cách · chế độ tự do · mức trộn {MIX_TXT[mix]} · seed {j['seed']}", "",
           "Làm lại đúng bảng này: `python3 ~/.claude/skills/motion-styles/vox/scripts/vox_look.py --mode free "
           f"--mix {mix} --seed {j['seed']} --chapters {n}`. Bốc lại: đổi seed.", ""]
    if t:
        out += ["## Sợi chỉ chung (cố định cả video)", "| Hạng mục | Chọn |", "|---|---|",
                f"| Màu nhấn | vàng `{t['accent']}` · đỏ `{t['alert']}` · mực `{t['ink']}`" + (f" · màu phụ `{t['theme']}`" if "theme" in t else "") + " |",
                f"| Nhãn hộp | nền `{t['label']['bg']}` chữ `{t['label']['fg']}` |",
                f"| Font | {t['sans']} {t['sansWeight']}{' HOA' if t['upper'] else ''} + {t['serif']} Italic (co ngang {t['serifScaleX']}) |",
                f"| Nhấn từ khoá | {t['key']} |",
                f"| Nhịp hình | {j['stepText']}" + (f" · vào {'lò xo vượt nhẹ' if t['overshoot'] else 'ease-out không vượt'}" if "overshoot" in t else " · kiểu vào theo chương") + " |"]
        if "transitions" in t:
            out += [f"| Chuyển cảnh | {', '.join(t['transitions'])} (cái đầu là chính) |",
                    f"| Đồ nghề hồ sơ | {'có (dây đỏ, con dấu, nhãn đánh máy)' if t['dossier'] else 'không'} |"]
        out.append("")
    else:
        out += ["## Không có sợi chỉ chung", "Mức **tất cả**: mỗi chương tự bốc mọi hạng mục, rút túi để đi qua toàn bộ kho. "
                "Chỉ giữ luật cứng: chương đầu sáng, phần tối ≤ nửa video, mọi khung có màu nhấn, nhịp 1–2 s, không dissolve.", ""]
    if mix in ("it", "vua"):
        out += [f"## Quy luật đổi theo chương", f"- Nền: **{j['pattern']}** — {PATTERNS[j['pattern']]}" + (" · 3 nền nhẹ luân phiên" if mix == "vua" else ""),
                f"- Ảnh: **{j['photoPattern']}** — {PHOTO_PATTERNS[j['photoPattern']]}", "",
                "| Chương | Nền | Tối | Ảnh | Hình sau ảnh | Lớp phủ |", "|---|---|---|---|---|---|"]
        for i, c in enumerate(j["chapters"]):
            out.append(f"| {i + 1} | {c['_bgName']} `{c['bg']['color']}` | {'có' if c['dark'] else ''} | {c['photo']} | {c['disc']} | {_ov(c['overlay'])} |")
    else:
        out += ["## Mỗi chương", "| Ch. | Nền | Tối | Ảnh | Sau ảnh | Lớp phủ | Chuyển cảnh vào | Hồ sơ |" + (" Font | Nhấn | Nhịp | Màu |" if mix == "tatca" else ""),
                "|---|---|---|---|---|---|---|---|" + ("---|---|---|---|" if mix == "tatca" else "")]
        for i, c in enumerate(j["chapters"]):
            row = (f"| {i + 1} | {c['_bgName']} `{c['bg']['color']}` | {'có' if c['dark'] else ''} | {c['photo']} | {c['disc']} | "
                   f"{_ov(c['overlay'])} | {', '.join(c['transitions'])} | {'có' if c['dossier'] else ''} |")
            if mix == "tatca":
                row += f" {c['sans']}+{c['serif']} | {c['key']} | {c['step']} | `{c['accent']}` `{c['alert']}` |"
            out.append(row)
    out += ["", "Claude được thêm thành phần tự sáng tạo trong khuôn này; ghi vào style guide của video, mục \"Theo style vox\"."]
    return "\n".join(out) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", required=True, choices=["08", "09", "10", "free"])
    ap.add_argument("--mix", default="it", choices=["it", "vua", "nhieu", "tatca"])
    ap.add_argument("--seed", type=int)
    ap.add_argument("--chapters", type=int, default=6)
    ap.add_argument("--video")
    ap.add_argument("--out")
    a = ap.parse_args()
    seed = a.seed if a.seed is not None else random.SystemRandom().randrange(1, 10**6)
    j = {"mode": PRESET[a.mode], "seed": seed} if a.mode != "free" else (
        free_look(seed, max(1, a.chapters), a.mix) if a.mix in ("it", "vua") else wide_look(seed, max(1, a.chapters), a.mix))
    out = a.out or (f"out/{a.video}/docs" if a.video else ".")
    os.makedirs(out, exist_ok=True)
    with open(os.path.join(out, "look.json"), "w") as f:
        json.dump(j, f, ensure_ascii=False, indent=1)
    with open(os.path.join(out, "look.md"), "w") as f:
        f.write(md(j))
    if a.video and os.path.isdir("src"):
        shutil.copy(os.path.join(out, "look.json"), "src/look.json")
    print(md(j))
    print(f"-> {out}/look.json, {out}/look.md" + (" + src/look.json" if a.video and os.path.isdir("src") else ""))


if __name__ == "__main__":
    main()
