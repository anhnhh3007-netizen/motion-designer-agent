#!/bin/bash
# Kiểm tra máy đã có đủ công cụ cho skill motion-studio và sound-effects chưa.
# Chỉ đọc, không cài gì. Dùng: bash <skill>/scripts/check_env.sh
# Mỗi dòng: OK / THIẾU (bắt buộc) / NÊN CÓ (tuỳ chọn), kèm lệnh cài. Thoát mã 1 nếu thiếu thứ bắt buộc.
MG="${MOTION_HOME:-$HOME/Downloads/motion_graphics}"
miss=0
ok()   { echo "OK      $1"; }
need() { echo "THIẾU   $1"; echo "        → $2"; miss=1; }
opt()  { echo "NÊN CÓ  $1"; echo "        → $2"; }

# Node.js 18+
if command -v node >/dev/null 2>&1; then
  v=$(node -p 'process.versions.node.split(".")[0]')
  if [ "$v" -ge 18 ]; then ok "Node.js $(node -v)"; else need "Node.js 18 trở lên (đang có $(node -v))" "cài bản mới từ https://nodejs.org"; fi
else
  need "Node.js" "cài từ https://nodejs.org (bản LTS)"
fi

# folder gốc chứa thư viện dùng chung cho mọi video
if [ -d "$MG" ]; then ok "folder thư viện $MG"; else need "folder thư viện $MG" "tải repo motion về đúng chỗ này, hoặc đặt biến MOTION_HOME trỏ tới nơi đã tải"; fi

# playwright, ffmpeg-static và trình duyệt Chromium của playwright
if [ -d "$MG" ] && command -v node >/dev/null 2>&1; then
  for m in playwright ffmpeg-static; do
    if (cd "$MG" && node -e "require.resolve('$m')" >/dev/null 2>&1); then ok "thư viện $m"
    else need "thư viện $m" "cd \"$MG\" && npm install"; fi
  done
  exe=$(cd "$MG" && node -e "try{console.log(require('playwright').chromium.executablePath())}catch(e){}" 2>/dev/null)
  if [ -n "$exe" ] && [ -e "$exe" ]; then ok "Chromium cho playwright"
  else need "Chromium cho playwright" "cd \"$MG\" && npx playwright install chromium"; fi
fi

# Python + numpy + librosa cho beats.py (thiếu thì dùng beats.mjs, không có hits)
if command -v python3 >/dev/null 2>&1; then
  if python3 -c "import numpy, librosa" >/dev/null 2>&1; then ok "Python numpy + librosa (đo nhịp)"
  else opt "Python numpy + librosa (đo nhịp chính xác, có hits)" "python3 -m pip install --user numpy librosa   (thiếu thì skill dùng beats.mjs dự phòng)"; fi
else
  opt "Python 3 (đo nhịp bằng beats.py)" "cài Python 3, hoặc để skill dùng beats.mjs dự phòng"
fi

# skill cài ở mức người dùng (để dùng được ở mọi thư mục)
for s in motion-studio sound-effects; do
  if [ -e "$HOME/.claude/skills/$s/SKILL.md" ]; then ok "skill $s trong ~/.claude/skills"
  else opt "skill $s trong ~/.claude/skills (dùng được ở mọi thư mục)" "ln -s \"$MG/.claude/skills/$s\" ~/.claude/skills/$s"; fi
done
if [ -e "$HOME/.claude/agents/motion-designer.md" ]; then ok "agent motion-designer trong ~/.claude/agents"
else opt "agent motion-designer trong ~/.claude/agents" "mkdir -p ~/.claude/agents && ln -s \"$MG/.claude/agents/motion-designer.md\" ~/.claude/agents/"; fi

[ $miss -eq 0 ] && echo "=> Đủ công cụ bắt buộc." || echo "=> Còn thiếu công cụ bắt buộc ở trên."
exit $miss
