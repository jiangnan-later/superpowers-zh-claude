#!/bin/bash
# superpowers-zh SessionStart Hook
# 在 AI 工具启动时注入 skill 上下文

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# 颜色输出
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

log() {
  echo -e "${GREEN}[superpowers-zh]${NC} $1"
}

warn() {
  echo -e "${YELLOW}[superpowers-zh]${NC} $1"
}

# 检查 skills 目录是否存在
if [ ! -d "$PROJECT_ROOT/skills" ]; then
  warn "skills 目录不存在，跳过 hook"
  exit 0
fi

# 统计 skills 数量
SKILL_COUNT=$(find "$PROJECT_ROOT/skills" -name "skill.md" -type f | wc -l)
log "已加载 $SKILL_COUNT 个 skills"

# 列出可用的 skills
log "可用 skills："
for skill_dir in "$PROJECT_ROOT/skills"/*/; do
  if [ -f "$skill_dir/skill.md" ]; then
    skill_name=$(basename "$skill_dir")
    display_name=$(grep -m1 "^display_name:" "$skill_dir/skill.md" | sed 's/display_name: //' || echo "$skill_name")
    trigger=$(grep -m1 "^trigger:" "$skill_dir/skill.md" | sed 's/trigger: //' || echo "auto")
    if [ "$trigger" = "auto" ]; then
      echo "  📦 $display_name ($skill_name) [自动]"
    else
      echo "  📦 $display_name ($skill_name) [手动]"
    fi
  fi
done

# 检查工作流目录
if [ -d "$PROJECT_ROOT/workflows" ]; then
  WORKFLOW_COUNT=$(find "$PROJECT_ROOT/workflows" -name "*.yaml" -type f | wc -l)
  log "已加载 $WORKFLOW_COUNT 个工作流"
fi
