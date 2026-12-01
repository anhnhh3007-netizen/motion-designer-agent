#!/usr/bin/env python3
"""Bốc cảnh cho video map_explainer từ thư viện ../scenes.md.

  scene_pick.py list [--fn so_sanh] [--stage than]     xem cảnh theo chức năng / sân khấu
  scene_pick.py check                                  kiểm scenes.md đọc được, chức năng / tài sản hợp lệ
  scene_pick.py plan <scene_beats.json> [--seed N] [--assets code,pd,ai,user] [--topic xa_hoi]
        → in bảng cảnh đề xuất và ghi scene_plan.json cạnh file đầu vào.

scene_beats.json:
  {"topic": "xa_hoi", "assets": ["code", "pd", "ai"],
   "beats": [{"t": [0, 6], "fn": ["mo_dau", "dia_diem"], "text": "Có gì đó đang xảy ra với Gen Z toàn cầu"}, ...]}
  topic: xa_hoi | kinh_te | lich_su. fn: id trong bảng "Chức năng" của scenes.md (1-2 mỗi đoạn).

Luật bốc: cảnh phải phục vụ chức năng của đoạn và đủ tài sản được phép; không lặp cảnh trong 4 cảnh gần nhất; ưu tiên
cảnh chưa dùng, đúng chủ đề, đổi sân khấu; giữ bản đồ 35-60% thời lượng; không quá 3 cảnh liền cùng sân khấu. Đoạn dài
hơn mức tối đa của cảnh thì chia thành nhiều cảnh. Cùng seed → cùng kết quả.
"""
import argparse, json, math, os, random, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SCENES = os.path.join(os.path.dirname(HERE), "scenes.md")
ASSETS = {"code", "pd", "ai", "user"}
STAGES = {"map", "than", "panel", "anh"}
TOPICS = {"xa_hoi", "kinh_te", "lich_su", "all"}


def load():
    text = open(SCENES, encoding="utf-8").read()
    fns = set(re.findall(r"^\| `([a-z_]+)` \|", text.split("## Chức năng", 1)[1].split("\n## ", 1)[0], flags=re.M))
    scenes, cur = [], None
    for line in text.splitlines():
        m = re.match(r"### `([a-z0-9_]+)` · (.+)", line)
        if m:
            cur = {"id": m.group(1), "name": m.group(2).strip()}
            scenes.append(cur)
            continue
        m = re.match(r"- meta: (.+)", line)
        if m and cur:
            for part in m.group(1).split(" · "):
                k, _, v = part.partition("=")
                cur[k.strip()] = v.strip()
            cur["fn"] = [x for x in cur.get("fn", "").split(",") if x]
            cur["topics"] = [x for x in cur.get("chủ đề", "all").split(",") if x]
            cur["need"] = [set(alt.strip().split("+")) for alt in cur.get("cần", "code").split("|")]
            cur["stage"] = cur.get("sân khấu", "than")
            lo, _, hi = cur.get("dài", "3-6").partition("-")
            cur["dur"] = (float(lo), float(hi or lo))
        elif line.startswith("- Màn hình:") and cur:
            cur["screen"] = line[len("- Màn hình:"):].strip()
    return scenes, fns


def cmd_check(_):
    scenes, fns = load()
    bad = []
    ids = set()
    for s in scenes:
        if s["id"] in ids:
            bad.append(f'{s["id"]}: trùng id')
        ids.add(s["id"])
        if "sân khấu" not in s:
            bad.append(f'{s["id"]}: thiếu dòng "- meta:"')
            continue
        for f in s["fn"]:
            if f not in fns:
                bad.append(f'{s["id"]}: chức năng lạ `{f}`')
        for alt in s["need"]:
            if not alt <= ASSETS:
                bad.append(f'{s["id"]}: tài sản lạ {alt - ASSETS}')
        if s["stage"] not in STAGES:
            bad.append(f'{s["id"]}: sân khấu lạ `{s["stage"]}`')
        if not set(s["topics"]) <= TOPICS:
            bad.append(f'{s["id"]}: chủ đề lạ {set(s["topics"]) - TOPICS}')
        if not s.get("screen"):
            bad.append(f'{s["id"]}: thiếu dòng "- Màn hình:"')
    cover = {f: sum(1 for s in scenes if f in s["fn"]) for f in sorted(fns)}
    print(f"{len(scenes)} cảnh · {len(fns)} chức năng")
    print("Số cảnh mỗi chức năng: " + ", ".join(f"{f} {n}" for f, n in cover.items()))
    thin = [f for f, n in cover.items() if n < 3]
    if thin:
        print("Ít lựa chọn (< 3 cảnh): " + ", ".join(thin))
    print("Lỗi:\n- " + "\n- ".join(bad) if bad else "Không có lỗi.")
    sys.exit(1 if bad else 0)


def cmd_list(a):
    scenes, _ = load()
    for s in scenes:
        if a.fn and a.fn not in s["fn"]:
            continue
        if a.stage and s["stage"] != a.stage:
            continue
        need = " | ".join("+".join(sorted(x)) for x in s["need"])
        print(f'- `{s["id"]}` {s["name"]} · {s["stage"]} · {s["dur"][0]:g}-{s["dur"][1]:g} s · cần {need} · {",".join(s["fn"])}')


def allowed(s, assets):
    return any(alt <= assets for alt in s["need"])


def cmd_plan(a):
    data = json.load(open(a.beats, encoding="utf-8"))
    scenes, fns = load()
    assets = set((a.assets or ",".join(data.get("assets", ["code"]))).split(","))
    if not assets <= ASSETS:
        sys.exit(f"Tài sản lạ: {assets - ASSETS}")
    topic = a.topic or data.get("topic", "all")
    rng = random.Random(a.seed)
    beats = data["beats"]
    for b in beats:
        for f in b["fn"]:
            if f not in fns:
                sys.exit(f'Chức năng lạ `{f}` ở đoạn {b["t"]}. Có: {", ".join(sorted(fns))}')
    total = sum(b["t"][1] - b["t"][0] for b in beats) or 1
    plan, used, map_time, t_done = [], {}, 0.0, 0.0
    for bi, b in enumerate(beats):
        t0, t1 = b["t"]
        remain = t1 - t0
        cursor = t0
        while remain > 0.05:
            cands = [s for s in scenes if set(s["fn"]) & set(b["fn"]) and allowed(s, assets)]
            if not cands:
                cands = [s for s in scenes if allowed(s, assets)]
            recent = [p["scene"] for p in plan[-4:]]
            last_stages = [p["stage"] for p in plan[-3:]]
            share = map_time / max(t_done, 1)
            best, best_score = None, -1e9
            for s in cands:
                if s["id"] in recent:
                    continue
                sc = rng.random() * 3.0
                sc += 2.0 * len(set(s["fn"]) & set(b["fn"]))
                if s["fn"] and s["fn"][0] in b["fn"]:
                    sc += 1.5  # chức năng chính của cảnh khớp đoạn lời
                sc += 3.0 if s["id"] not in used else -1.5 * used[s["id"]]
                sc += 1.5 if (topic in s["topics"] or "all" in s["topics"]) else 0
                if plan and s["stage"] != plan[-1]["stage"]:
                    sc += 1.0
                if len(last_stages) == 3 and all(x == s["stage"] for x in last_stages):
                    sc -= 4.0
                if t_done > 8:
                    if s["stage"] == "map" and share < 0.35:
                        sc += 1.5
                    if s["stage"] == "map" and share > 0.6:
                        sc -= 2.0
                lo, hi = s["dur"]
                if remain < lo * 0.7:
                    sc -= 1.0
                if sc > best_score:
                    best, best_score = s, sc
            if best is None:
                best = rng.choice(cands)
            lo, hi = best["dur"]
            d = min(remain, hi)
            if remain - d < lo * 0.6 and remain <= hi * 1.4:
                d = remain  # phần thừa quá ngắn thì gộp vào cảnh này
            plan.append({"beat": bi, "t": [round(cursor, 2), round(cursor + d, 2)], "scene": best["id"], "name": best["name"],
                         "stage": best["stage"], "fn": b["fn"], "text": b.get("text", ""),
                         "events": max(1, math.ceil(d / 1.5)), "need": [sorted(x) for x in best["need"] if x <= assets][0],
                         "screen": best.get("screen", "")})
            used[best["id"]] = used.get(best["id"], 0) + 1
            if best["stage"] == "map":
                map_time += d
            t_done += d
            cursor += d
            remain -= d
    out = os.path.join(os.path.dirname(os.path.abspath(a.beats)), "scene_plan.json")
    json.dump({"seed": a.seed, "topic": topic, "assets": sorted(assets), "plan": plan}, open(out, "w", encoding="utf-8"),
              ensure_ascii=False, indent=1)
    print(f"# Bảng cảnh đề xuất · seed {a.seed} · chủ đề {topic} · tài sản {','.join(sorted(assets))}\n")
    print("| # | Thời gian | Lời (rút gọn) | Chức năng | Cảnh | Sân khấu | Sự kiện ≥ | Tài sản |")
    print("|---|---|---|---|---|---|---|---|")
    for i, p in enumerate(plan, 1):
        txt = (p["text"][:42] + "…") if len(p["text"]) > 43 else p["text"]
        print(f'| {i} | {p["t"][0]:g}-{p["t"][1]:g} s | {txt} | {",".join(p["fn"])} | `{p["scene"]}` {p["name"]} | {p["stage"]} | '
              f'{p["events"]} | {"+".join(p["need"])} |')
    stages = {}
    for p in plan:
        stages[p["stage"]] = stages.get(p["stage"], 0) + p["t"][1] - p["t"][0]
    print(f"\n{len(plan)} cảnh · {len(used)} cảnh khác nhau · thời lượng theo sân khấu: "
          + ", ".join(f"{k} {v / total * 100:.0f}%" for k, v in sorted(stages.items(), key=lambda x: -x[1])))
    rep = [k for k, v in used.items() if v > 1]
    if rep:
        print("Dùng lặp: " + ", ".join(f"{k} ×{used[k]}" for k in rep))
    print(f"Đã ghi {out}. Bốc lại: đổi --seed.")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("list"); p.add_argument("--fn"); p.add_argument("--stage")
    sub.add_parser("check")
    p = sub.add_parser("plan"); p.add_argument("beats"); p.add_argument("--seed", type=int, default=1)
    p.add_argument("--assets"); p.add_argument("--topic")
    a = ap.parse_args()
    {"list": cmd_list, "check": cmd_check, "plan": cmd_plan}[a.cmd](a)


if __name__ == "__main__":
    main()
