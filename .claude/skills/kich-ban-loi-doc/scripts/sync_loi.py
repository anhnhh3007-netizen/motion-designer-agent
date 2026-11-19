#!/usr/bin/env python3
"""Keep every copy of the narration in sync with its single source: kich_ban_loi_doc.txt.

Usage: python3 sync_loi.py <docs_dir> [--check]

- kich_ban_phu_de.txt : regenerated (tags stripped, one sentence per line).
- kich_ban.md         : the table column whose header contains "Lời đọc" is rewritten,
                        paragraph i -> data row i (counts must match).
- shotlist.md         : every quoted trigger phrase in the "Từ kích hoạt" column must
                        appear in the narration (reported, never rewritten).
--check: write nothing; exit 1 if any file differs or any trigger is missing.
"""
import re
import sys
from pathlib import Path

TAG = re.compile(r"\[[^\]]+\]\s?")
NOTE = "> Cột \"Lời đọc\" được chép tự động từ `kich_ban_loi_doc.txt` bằng `sync_loi.py`. Không sửa tay: sửa file .txt rồi chạy lại script."


def paragraphs(src: str):
    paras = []
    for block in re.split(r"\n\s*\n", src):
        lines = [l for l in block.strip().splitlines() if l.strip() and "không copy dòng này" not in l]
        if lines:
            paras.append(" ".join(l.strip() for l in lines))
    return paras


def plain(text: str) -> str:
    return re.sub(r"\s+", " ", TAG.sub("", text)).strip()


def subtitle_lines(paras):
    out = []
    for p in paras:
        # split after . ! ? but not inside an ellipsis ("chỉ... nghe")
        for s in re.split(r"(?<=[.!?])(?<!\.\.\.)\s+", plain(p)):
            if s.strip():
                out.append(s.strip())
    return "\n".join(out) + "\n"


def split_row(line):
    cells = re.split(r"(?<!\\)\|", line)
    return cells[1:-1] if len(cells) >= 3 else None


def sync_kich_ban(md: str, paras):
    lines = md.splitlines()
    col = start = None
    for i, l in enumerate(lines):
        cells = split_row(l) if l.lstrip().startswith("|") else None
        if cells and any("Lời đọc" in c for c in cells):
            col = next(j for j, c in enumerate(cells) if "Lời đọc" in c)
            start = i + 2  # skip header separator
            break
    if col is None:
        raise SystemExit("kich_ban.md: không tìm thấy bảng có cột 'Lời đọc'")
    end = start
    while end < len(lines) and lines[end].lstrip().startswith("|"):
        end += 1
    rows = lines[start:end]
    if len(rows) != len(paras):
        raise SystemExit(f"kich_ban.md có {len(rows)} dòng bảng nhưng kich_ban_loi_doc.txt có {len(paras)} đoạn: sửa cho khớp số phần")
    for k, row in enumerate(rows):
        cells = split_row(row)
        cells[col] = " " + paras[k].replace("|", "\\|") + " "
        lines[start + k] = "|" + "|".join(cells) + "|"
    after = lines[end:]
    while after and after[0].strip() == "":
        after.pop(0)
    if after and after[0].startswith("> Cột \"Lời đọc\""):
        after.pop(0)
        while after and after[0].strip() == "":
            after.pop(0)
    lines = lines[:end] + ["", NOTE, ""] + after
    return "\n".join(lines).rstrip("\n") + "\n"


def missing_triggers(shot: str, narration: str):
    lines = shot.splitlines()
    col = None
    miss = []
    hay = " ".join(re.sub(r"[^\w\s]", " ", plain(narration).lower()).split())
    for l in lines:
        cells = split_row(l) if l.lstrip().startswith("|") else None
        if not cells:
            continue
        if col is None:
            for j, c in enumerate(cells):
                if "Từ kích hoạt" in c:
                    col = j
            continue
        if col >= len(cells) or set(cells[col].strip()) <= set("-: "):
            continue
        for q in re.findall(r"[\"“]([^\"”]+)[\"”]", cells[col]):
            needle = " ".join(re.sub(r"[^\w\s]", " ", q.lower().replace("…", " ")).split())
            if needle and needle not in hay:
                miss.append((cells[0].strip(), q))
    return miss


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    d = Path(sys.argv[1]).expanduser()
    check = "--check" in sys.argv
    src = (d / "kich_ban_loi_doc.txt").read_text(encoding="utf-8")
    paras = paragraphs(src)
    narration = " ".join(paras)
    bad = False

    targets = {d / "kich_ban_phu_de.txt": subtitle_lines(paras)}
    kb = d / "kich_ban.md"
    if kb.exists():
        targets[kb] = sync_kich_ban(kb.read_text(encoding="utf-8"), paras)
    for path, new in targets.items():
        old = path.read_text(encoding="utf-8") if path.exists() else None
        if old == new:
            print(f"OK      {path.name} khớp")
        elif check:
            print(f"LỆCH    {path.name} khác kich_ban_loi_doc.txt")
            bad = True
        else:
            path.write_text(new, encoding="utf-8")
            print(f"ĐÃ GHI  {path.name}")

    sl = d / "shotlist.md"
    if sl.exists():
        miss = missing_triggers(sl.read_text(encoding="utf-8"), narration)
        for shot, q in miss:
            print(f"THIẾU   shotlist.md, shot {shot}: từ kích hoạt \"{q}\" không có trong lời")
        if miss:
            bad = True
        else:
            print("OK      shotlist.md: mọi từ kích hoạt có trong lời")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
