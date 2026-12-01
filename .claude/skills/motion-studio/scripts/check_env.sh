#!/bin/bash
# Kiểm tra máy đã có đủ công cụ cho skill motion-studio và sound-effects chưa.
# Chỉ đọc, không cài gì. Dùng: bash <skill>/scripts/check_env.sh
# Mỗi dòng: OK / THIẾU (bắt buộc) / NÊN CÓ (tuỳ chọn), kèm lệnh cài. Thoát mã 1 nếu thiếu thứ bắt buộc.
MG="${MOTION_HOME:-$HOME/.motion-studio}"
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
if [ -d "$MG" ]; then ok "folder thư viện $MG"; else need "folder thư viện $MG" "tạo lại folder này với package.json của thư viện rồi chạy: cd \"$MG\" && npm install (hoặc đặt MOTION_HOME)"; fi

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
for s in motion-studio motion-create motion-reference motion-remotion motion-scenes motion-audio motion-voiceover motion-critique motion-render sound-effects motion-taste kich-ban-loi-doc; do
  if [ -e "$HOME/.claude/skills/$s/SKILL.md" ]; then ok "skill $s trong ~/.claude/skills"
  else opt "skill $s trong ~/.claude/skills (dùng được ở mọi thư mục)" "bản gốc skill phải nằm ở ~/.claude/skills/$s"; fi
done
# Remotion (engine dựng hình của video mới, skill motion-remotion)
RL="$MG/remotion_lib/node_modules"
if [ -e "$RL/@remotion/cli/remotion-cli.js" ]; then ok "thư viện Remotion $RL"
else need "thư viện Remotion $RL" "cd \"$MG/remotion_lib\" && npm install   (tải ~1 GB)"; fi
if [ -e "$MG/remotion-docs/remotion-markup/SKILL.md" ]; then ok "tài liệu Remotion $MG/remotion-docs"
else need "tài liệu Remotion $MG/remotion-docs" "giải nén plugin Remotion (claude-code-plugin-main.zip) rồi chép thư mục skills/ thành $MG/remotion-docs"; fi
if [ -e "$HOME/.claude/node_modules" ]; then ok "lối tắt ~/.claude/node_modules"
else need "lối tắt ~/.claude/node_modules (script trong skill tìm thư viện qua đây)" "ln -s \"$MG/node_modules\" ~/.claude/node_modules"; fi
if [ -e "$HOME/.claude/agents/creative-director.md" ]; then ok "agent creative-director trong ~/.claude/agents"
else opt "agent creative-director trong ~/.claude/agents" "bản gốc agent phải nằm ở ~/.claude/agents/creative-director.md"; fi

[ $miss -eq 0 ] && echo "=> Đủ công cụ bắt buộc." || echo "=> Còn thiếu công cụ bắt buộc ở trên."
exit $miss
