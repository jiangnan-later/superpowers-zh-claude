#!/bin/bash
# superpowers-zh 安装脚本
# 用法: curl -fsSL https://example.com/install.sh | bash

set -e

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

log() {
  echo -e "${GREEN}[superpowers-zh]${NC} $1"
}

warn() {
  echo -e "${YELLOW}[superpowers-zh]${NC} $1"
}

err() {
  echo -e "${RED}[superpowers-zh]${NC} $1"
  exit 1
}

# 检查 Node.js
if ! command -v node &> /dev/null; then
  err "未找到 Node.js，请先安装 Node.js 16+"
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
  err "Node.js 版本过低（当前: $(node -v)），需要 16+"
fi

log "Node.js 版本检查通过: $(node -v)"

# 检查 npm/npx
if command -v npx &> /dev/null; then
  log "使用 npx 安装..."
  npx superpowers-zh
elif command -v npm &> /dev/null; then
  log "使用 npm 安装..."
  npm install -g superpowers-zh
  superpowers-zh
else
  err "未找到 npm 或 npx"
fi

log "安装完成！"
