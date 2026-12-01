#!/usr/bin/env python3
"""Quản lý thư viện style của motion-styles.

  styles.py list                         các style, số ref (đã học / tổng), số component
  styles.py show <style>                 luật cứng riêng, Nên/Tránh, ref, component của một style
  styles.py refs <style>                 bảng ref của style
  styles.py add-ref <style> <nguồn> [--kind link|file|image|note] [--note "..."] [--title "..."]
                                         thêm ref: ghi index.json + tạo khung refs/<id>.md
  styles.py mark-learned <style> <id>... đánh dấu ref đã học vào rules.md
  styles.py rate <style> <id> <1-5>      ghi điểm người dùng chấm cho một ref
  styles.py new <style>                  tạo thư mục cho style mới (kèm STYLE.md theo khung cố định)
  styles.py check [<style>]              kiểm STYLE.md đúng khung cố định 11 mục (không tên: mọi style)
"""
import argparse, datetime, json, os, re, sys

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATS = ["style", "khong_khi", "muc_dich", "hook", "nhip", "chuyen_canh", "chu", "chuyen_dong", "mau", "bo_cuc",
        "hinh", "am_thanh", "phu_de", "cau_truc"]


def all_dirs():
    return sorted(d for d in os.listdir(BASE)
                  if os.path.isdir(os.path.join(BASE, d)) and os.path.exists(os.path.join(BASE, d, "rules.md")))


def active():
    """Style đang dùng: liệt kê trong file ACTIVE (mỗi dòng một id). Thư mục khác vẫn nằm trên đĩa nhưng bị bỏ qua."""
    p = os.path.join(BASE, "ACTIVE")
    if not os.path.exists(p):
        return all_dirs()
    ids = [l.strip() for l in open(p, encoding="utf-8") if l.strip() and not l.startswith("#")]
    return [d for d in ids if d in all_dirs()]


def styles():
    return active()


def need(style):
    if style not in styles():
        extra = " (thư mục có trên đĩa nhưng không nằm trong ACTIVE: đang bị bỏ qua)" if style in all_dirs() else ""
        print(f"Không có style `{style}`{extra}. Đang dùng: {', '.join(styles())}. Tạo mới: styles.py new {style}")
        sys.exit(1)
    return os.path.join(BASE, style)


def load_index(style):
    p = os.path.join(need(style), "refs", "index.json")
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else []


def save_index(style, idx):
    p = os.path.join(BASE, style, "refs", "index.json")
    with open(p, "w", encoding="utf-8") as fh:
        json.dump(idx, fh, ensure_ascii=False, indent=2)


# Khung cố định cho mọi style (references/style-template.md). Kiểm theo tiền tố tiêu đề.
SECTIONS = ["## 1. Bản chất", "## 2. Chất liệu", "## 3. Logic màu", "## 4. Chữ", "## 5. Chất lượng chuyển động",
            "## 6. Ngữ pháp camera", "## 7. Bảng âm thanh", "## 8. Native moves", "## 9. Lỗi của chất liệu",
            "## 10. Engine", "## 11. Không gian biến thể"]
TEMPLATE = os.path.join(BASE, "references", "style-template.md")


def check_style(style):
    """Danh sách lỗi của STYLE.md so với khung cố định (rỗng = đạt)."""
    p = os.path.join(BASE, style, "STYLE.md")
    if not os.path.exists(p):
        return [f"THIẾU STYLE.md: viết theo {TEMPLATE} trước khi dựng video theo style này"]
    text = open(p, encoding="utf-8").read()
    errs = []
    heads = [l for l in text.splitlines() if l.startswith("## ")]
    pos = -1
    for sec in SECTIONS:
        hit = [i for i, h in enumerate(heads) if h.startswith(sec)]
        if not hit:
            errs.append(f"thiếu mục «{sec}…»")
        elif hit[0] < pos:
            errs.append(f"mục «{sec}…» sai thứ tự")
        else:
            pos = hit[0]
    sec = lambda n: section_by_prefix(text, SECTIONS[n - 1])
    if not re.search(r"không phải", sec(1), re.I):
        errs.append("§1 chưa nói style KHÔNG phải là gì")
    if len(re.findall(r"^- \*\*", sec(8), re.M)) < 3:
        errs.append("§8 cần ≥ 3 native move dạng «- **Tên.** … Hợp với: …»")
    if sec(8) and "hợp với" not in sec(8).lower():
        errs.append("§8: mỗi native move cần «Hợp với:» kèm ví dụ nội dung")
    s11 = sec(11).lower()
    for w in ("cấu trúc", "mở", "kết"):
        if w not in s11:
            errs.append(f"§11 thiếu «ba {w}…»")
    if "KHUNG CỐ ĐỊNH CHO MỌI STYLE" in text:
        errs.append("còn khối chú thích của template (xoá khi viết xong)")
    if re.search(r"<(Tên|id|tác phẩm|học gì)", text):
        errs.append("còn chỗ trống <…> của template")
    kb = len(text.encode("utf-8")) / 1024
    if kb < 4:
        errs.append(f"quá ngắn ({kb:.1f} KB): mục nào còn sơ sài?")
    return errs


def section_by_prefix(text, prefix):
    m = re.search(rf"^{re.escape(prefix)}[^\n]*\n(.*?)(?=^## |\Z)", text, re.S | re.M)
    return m.group(1) if m else ""


def cmd_check(a):
    targets = [a.style] if a.style else styles()
    bad = 0
    for s in targets:
        need(s)
        errs = check_style(s)
        print(f"- `{s}`: " + ("đạt khung 11 mục" if not errs else "CHƯA ĐẠT"))
        for e in errs:
            print(f"    · {e}")
        bad += bool(errs)
    sys.exit(1 if bad else 0)


def components(style):
    d = os.path.join(BASE, style, "components")
    return [f for f in os.listdir(d) if f.endswith((".tsx", ".ts"))] if os.path.isdir(d) else []


def cmd_list(_):
    print("# Style (ref đã học/tổng · component)")
    for s in styles():
        idx = load_index(s)
        st = "STYLE.md đạt" if not check_style(s) else ("STYLE.md chưa đạt" if os.path.exists(os.path.join(BASE, s, "STYLE.md")) else "THIẾU STYLE.md")
        print(f"- `{s}`: {sum(1 for r in idx if r.get('learned'))}/{len(idx)} ref · {len(components(s))} component · {st}")
    off = [d for d in all_dirs() if d not in styles()]
    if off:
        print(f"\n(Bỏ qua, không nằm trong ACTIVE: {', '.join(off)})")


def section(text, title):
    m = re.search(rf"^## {re.escape(title)}\n(.*?)(?=^## |\Z)", text, re.S | re.M)
    return m.group(1).strip() if m else ""


def cmd_show(a):
    d = need(a.style)
    rules = open(os.path.join(d, "rules.md"), encoding="utf-8").read()
    print(rules.splitlines()[0])
    errs = check_style(a.style)
    if errs:
        print("\n!! STYLE.md chưa đạt khung cố định (motion-styles/SKILL.md, mục \"Khung cố định\"). Viết / sửa trước khi dựng:")
        for e in errs:
            print(f"   · {e}")
    for t in ["Luật cứng riêng", "Nên", "Tránh", "Đang theo dõi", "Video Claude đã làm theo style này"]:
        body = section(rules, t)
        print(f"\n## {t}\n{body or '(chưa có)'}")
    idx = load_index(a.style)
    rated = sorted([r for r in idx if r.get("rating")], key=lambda r: -r["rating"])
    print(f"\n## Ref: {len(idx)} ({sum(1 for r in idx if r.get('learned'))} đã học)")
    for r in (rated or idx)[:5]:
        print(f"- {r['id']} {r.get('title') or r['source']} · {r['kind']}" + (f" · điểm {r['rating']}" if r.get("rating") else ""))
    comps = components(a.style)
    print(f"\n## Component: {', '.join(comps) if comps else '(chưa có, viết khi dùng lần đầu)'}")
    if os.path.exists(os.path.join(d, "STYLE.md")):
        print(f"\nStyle là gì (bất biến, đọc trọn): {os.path.join(d, 'STYLE.md')}")
    print(f"\nCông thức dựng: {os.path.join(d, 'recipe.md')}")


def cmd_refs(a):
    idx = load_index(a.style)
    if not idx:
        print("Chưa có ref.")
        return
    print("| id | loại | nguồn | điểm | đã học | ghi chú |\n|---|---|---|---|---|---|")
    for r in idx:
        print(f"| {r['id']} | {r['kind']} | {r.get('title') or r['source']} | {r.get('rating') or '-'} | "
              f"{'có' if r.get('learned') else 'chưa'} | {r.get('note','')} |")


def cmd_add_ref(a):
    d = need(a.style)
    idx = load_index(a.style)
    kind = a.kind or ("link" if re.match(r"https?://", a.source) else "note" if a.kind == "note" else
                      "image" if a.source.lower().endswith((".png", ".jpg", ".jpeg", ".webp")) else "file")
    n = max([int(r["id"].rsplit("-", 1)[1]) for r in idx] or [0]) + 1
    rid = f"{a.style}-{n:02d}"
    if any(r["source"] == a.source for r in idx if kind != "note"):
        print(f"Ref này đã có trong `{a.style}`.")
        sys.exit(1)
    entry = {"id": rid, "kind": kind, "source": a.source, "title": a.title or "", "note": a.note or "",
             "added": datetime.date.today().isoformat(), "rating": None, "learned": False}
    idx.append(entry)
    save_index(a.style, idx)
    md = os.path.join(d, "refs", f"{rid}.md")
    with open(md, "w", encoding="utf-8") as fh:
        fh.write(f"# {rid} · {a.title or a.source}\n")
        fh.write(f"Loại: {kind} · Nguồn: {a.source} · Thêm: {entry['added']}\n")
        fh.write(f"Ghi chú của người dùng: {a.note or '-'}\nĐã xem bằng: (contact sheet / file / ảnh)\n\n")
        fh.write("## Tóm tắt\n\n## Phân tích\n| Category | Tag | Giá trị cụ thể |\n|---|---|---|\n")
        for c in CATS:
            fh.write(f"| {c} | | |\n")
        fh.write("\n## Điều nên học cho style này\n- \n")
    print(f"Đã thêm {rid} → {md}")


def cmd_mark(a):
    idx = load_index(a.style)
    hit = 0
    for r in idx:
        if r["id"] in a.ids:
            r["learned"] = True
            hit += 1
    save_index(a.style, idx)
    print(f"Đã đánh dấu {hit} ref đã học.")


def cmd_rate(a):
    idx = load_index(a.style)
    for r in idx:
        if r["id"] == a.id:
            r["rating"] = a.score
            save_index(a.style, idx)
            print(f"{a.id}: {a.score}")
            return
    print(f"Không có ref {a.id}")
    sys.exit(1)


def cmd_new(a):
    d = os.path.join(BASE, a.style)
    if os.path.exists(d):
        print("Đã có.")
        return
    os.makedirs(os.path.join(d, "refs", "files"))
    os.makedirs(os.path.join(d, "components"))
    save_index(a.style, [])
    today = datetime.date.today().isoformat()
    with open(os.path.join(d, "rules.md"), "w", encoding="utf-8") as fh:
        fh.write(f"# {a.style}\nTrạng thái: 0 ref đã học · 0 video Claude đã làm · cập nhật {today}\n\n"
                 "## Luật cứng riêng\n\n## Nên\n\n## Tránh\n\n## Đang theo dõi\n\n"
                 "## Video Claude đã làm theo style này\n| Ngày | Video | Điểm | Nhận xét | Đã sửa gì |\n|---|---|---|---|---|\n\n"
                 f"## Lịch sử\n- {today}: tạo style.\n")
    open(os.path.join(d, "recipe.md"), "w").write(f"# Công thức dựng: {a.style}\n(chưa viết)\n")
    open(os.path.join(d, "components", "README.md"), "w").write("# Component\n(chưa có)\n")
    tpl = open(TEMPLATE, encoding="utf-8").read().replace("<id>", a.style, 1)
    open(os.path.join(d, "STYLE.md"), "w", encoding="utf-8").write(tpl)
    act = os.path.join(BASE, "ACTIVE")
    if os.path.exists(act) and a.style not in active():
        open(act, "a", encoding="utf-8").write(a.style + "\n")
    print(f"Đã tạo {d} (đã thêm vào ACTIVE)\nViết STYLE.md theo khung (đủ 11 mục), rồi chạy: styles.py check {a.style}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("list")
    for c in ["show", "refs", "new"]:
        sub.add_parser(c).add_argument("style")
    sub.add_parser("check").add_argument("style", nargs="?")
    p = sub.add_parser("add-ref")
    p.add_argument("style"); p.add_argument("source")
    p.add_argument("--kind", choices=["link", "file", "image", "note"]); p.add_argument("--note"); p.add_argument("--title")
    p = sub.add_parser("mark-learned"); p.add_argument("style"); p.add_argument("ids", nargs="+")
    p = sub.add_parser("rate"); p.add_argument("style"); p.add_argument("id"); p.add_argument("score", type=int, choices=range(1, 6))
    a = ap.parse_args()
    {"list": cmd_list, "show": cmd_show, "refs": cmd_refs, "add-ref": cmd_add_ref, "mark-learned": cmd_mark,
     "rate": cmd_rate, "new": cmd_new, "check": cmd_check}[a.cmd](a)


if __name__ == "__main__":
    main()
