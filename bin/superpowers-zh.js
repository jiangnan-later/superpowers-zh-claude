#!/usr/bin/env node

/**
 * superpowers-zh CLI 入口
 * 检测 AI 工具类型，部署 skills 到正确路径
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// ── 工具路径映射 ──────────────────────────────────────────────
const TOOL_PATHS = {
  claude:      { dir: '.claude/skills',           bootstrap: 'CLAUDE.md',      marker: '.claude' },
  cursor:      { dir: '.cursor/skills',            bootstrap: null,             marker: '.cursor' },
  windsurf:    { dir: '.windsurf/skills',          bootstrap: null,             marker: '.windsurf' },
  kiro:        { dir: '.kiro/steering',            bootstrap: null,             marker: '.kiro' },
  gemini:      { dir: '.gemini/skills',            bootstrap: 'GEMINI.md',      marker: '.gemini' },
  codex:       { dir: '.codex/skills',             bootstrap: null,             marker: '.codex' },
  'vscode':    { dir: '.github/superpowers',       bootstrap: null,             marker: '.github' },
  aider:       { dir: '.aider/skills',             bootstrap: null,             marker: '.aider' },
  trae:        { dir: '.trae/skills',              bootstrap: null,             marker: '.trae' },
  opencode:    { dir: '.opencode/skills',          bootstrap: null,             marker: '.opencode' },
  qwen:        { dir: '.qwen/skills',              bootstrap: null,             marker: '.qwen' },
  hermes:      { dir: '.hermes/skills',            bootstrap: null,             marker: '.hermes' },
};

// ── 哨兵注释 ──────────────────────────────────────────────────
const SENTINEL_BEGIN = '<!-- superpowers-zh:begin -->';
const SENTINEL_END   = '<!-- superpowers-zh:end -->';

// ── 工具函数 ──────────────────────────────────────────────────
const ROOT = process.cwd();
const SELF_ROOT = path.resolve(__dirname, '..');

function log(msg)  { console.log(`  \x1b[32m✓\x1b[0m ${msg}`); }
function warn(msg) { console.log(`  \x1b[33m⚠\x1b[0m ${msg}`); }
function err(msg)  { console.error(`  \x1b[31m✗\x1b[0m ${msg}`); }

function copyDirSync(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath  = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function removeDirSync(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

// ── 检测项目中存在的 AI 工具 ─────────────────────────────────
function detectTools() {
  const found = [];
  for (const [tool, config] of Object.entries(TOOL_PATHS)) {
    const markerPath = path.join(ROOT, config.marker);
    if (fs.existsSync(markerPath)) {
      found.push(tool);
    }
  }
  // 如果没检测到任何工具，默认使用 claude
  if (found.length === 0) {
    warn('未检测到已初始化的 AI 工具目录，默认使用 Claude Code');
    found.push('claude');
  }
  return found;
}

// ── 安装 skills ──────────────────────────────────────────────
function installSkills(tools, dryRun = false) {
  const skillsSrc = path.join(SELF_ROOT, 'skills');
  const workflowsSrc = path.join(SELF_ROOT, 'workflows');
  const hooksSrc = path.join(SELF_ROOT, 'hooks');

  console.log(`\n\x1b[1m🚀 superpowers-zh 安装\x1b[0m\n`);

  if (dryRun) {
    console.log('  \x1b[36m[dry-run] 以下操作将被执行：\x1b[0m\n');
  }

  for (const tool of tools) {
    const config = TOOL_PATHS[tool];
    console.log(`\x1b[1m📦 ${tool}\x1b[0m`);

    // 1. 复制 skills
    const skillsDest = path.join(ROOT, config.dir);
    if (dryRun) {
      log(`复制 skills/ → ${config.dir}/`);
    } else {
      copyDirSync(skillsSrc, skillsDest);
      log(`已部署 20 个 skills → ${config.dir}/`);
    }

    // 2. 复制 workflows
    const workflowsDest = path.join(ROOT, path.dirname(config.dir), 'workflows');
    if (dryRun) {
      log(`复制 workflows/ → ${path.dirname(config.dir)}/workflows/`);
    } else {
      if (fs.existsSync(workflowsSrc)) {
        copyDirSync(workflowsSrc, workflowsDest);
        log(`已部署工作流 → ${path.dirname(config.dir)}/workflows/`);
      }
    }

    // 3. 更新引导文件（带哨兵注释）
    if (config.bootstrap) {
      const bootstrapPath = path.join(ROOT, config.bootstrap);
      const bootstrapSrc = path.join(SELF_ROOT, config.bootstrap);

      if (fs.existsSync(bootstrapSrc)) {
        if (dryRun) {
          log(`更新 ${config.bootstrap}（哨兵注释包裹）`);
        } else {
          updateBootstrap(bootstrapPath, bootstrapSrc);
          log(`已更新 ${config.bootstrap}`);
        }
      }
    }

    // 4. 安装 hooks
    if (tool === 'claude') {
      const hooksDest = path.join(ROOT, '.claude', 'hooks');
      if (dryRun) {
        log(`复制 hooks/ → .claude/hooks/`);
      } else {
        if (fs.existsSync(hooksSrc)) {
          copyDirSync(hooksSrc, hooksDest);
          log(`已部署 hooks → .claude/hooks/`);
        }
      }
    }

    console.log('');
  }

  if (!dryRun) {
    console.log('\x1b[32m\x1b[1m✅ 安装完成！\x1b[0m\n');
  }
}

// ── 更新引导文件（哨兵注释模式） ─────────────────────────────
function updateBootstrap(targetPath, srcPath) {
  const newContent = fs.readFileSync(srcPath, 'utf-8');
  const wrapped = `${SENTINEL_BEGIN}\n${newContent}\n${SENTINEL_END}`;

  if (fs.existsSync(targetPath)) {
    const existing = fs.readFileSync(targetPath, 'utf-8');
    // 如果已有哨兵注释，替换其中内容
    if (existing.includes(SENTINEL_BEGIN) && existing.includes(SENTINEL_END)) {
      const before = existing.split(SENTINEL_BEGIN)[0];
      const after  = existing.split(SENTINEL_END)[1] || '';
      fs.writeFileSync(targetPath, `${before}${wrapped}${after}`);
      return;
    }
    // 否则追加
    fs.writeFileSync(targetPath, `${existing}\n\n${wrapped}`);
  } else {
    fs.writeFileSync(targetPath, wrapped);
  }
}

// ── 卸载 ──────────────────────────────────────────────────────
function uninstallSkills(tools) {
  console.log(`\n\x1b[1m🗑  superpowers-zh 卸载\x1b[0m\n`);

  for (const tool of tools) {
    const config = TOOL_PATHS[tool];
    console.log(`\x1b[1m📦 ${tool}\x1b[0m`);

    // 删除 skills 目录
    const skillsDir = path.join(ROOT, config.dir);
    if (fs.existsSync(skillsDir)) {
      removeDirSync(skillsDir);
      log(`已删除 ${config.dir}/`);
    }

    // 删除 workflows 目录
    const workflowsDir = path.join(ROOT, path.dirname(config.dir), 'workflows');
    if (fs.existsSync(workflowsDir)) {
      removeDirSync(workflowsDir);
      log(`已删除 ${path.dirname(config.dir)}/workflows/`);
    }

    // 从引导文件中移除哨兵注释块
    if (config.bootstrap) {
      const bootstrapPath = path.join(ROOT, config.bootstrap);
      if (fs.existsSync(bootstrapPath)) {
        const content = fs.readFileSync(bootstrapPath, 'utf-8');
        if (content.includes(SENTINEL_BEGIN) && content.includes(SENTINEL_END)) {
          const before = content.split(SENTINEL_BEGIN)[0];
          const after  = content.split(SENTINEL_END)[1] || '';
          const cleaned = `${before}${after}`.replace(/\n{3,}/g, '\n\n').trim();
          if (cleaned) {
            fs.writeFileSync(bootstrapPath, cleaned + '\n');
          } else {
            fs.unlinkSync(bootstrapPath);
          }
          log(`已清理 ${config.bootstrap} 中的哨兵注释`);
        }
      }
    }

    // 删除 hooks
    if (tool === 'claude') {
      const hooksDir = path.join(ROOT, '.claude', 'hooks');
      if (fs.existsSync(hooksDir)) {
        removeDirSync(hooksDir);
        log(`已删除 .claude/hooks/`);
      }
    }

    console.log('');
  }

  console.log('\x1b[32m\x1b[1m✅ 卸载完成！\x1b[0m\n');
}

// ── 主入口 ──────────────────────────────────────────────────
function main() {
  const args = process.argv.slice(2);
  const nonFlagArgs = args.filter(a => !a.startsWith('--'));
  const command = nonFlagArgs[0] || 'install';
  const dryRun = args.includes('--dry-run');
  const forceTools = nonFlagArgs.filter(a => a !== 'install' && a !== 'uninstall');

  if (args.includes('--help') || args.includes('-h')) {
    console.log(`
\x1b[1msuperpowers-zh\x1b[0m — AI 编程超能力 · 中文增强版

\x1b[1m用法：\x1b[0m
  npx superpowers-zh [install] [--dry-run] [工具名...]
  npx superpowers-zh uninstall [工具名...]
  npx superpowers-zh --help

\x1b[1m工具名：\x1b[0m
  claude, cursor, windsurf, kiro, gemini, codex, vscode,
  aider, trae, opencode, qwen, hermes

\x1b[1m示例：\x1b[0m
  npx superpowers-zh                    # 自动检测并安装
  npx superpowers-zh install claude     # 仅安装到 Claude Code
  npx superpowers-zh --dry-run          # 预览安装操作
  npx superpowers-zh uninstall          # 卸载所有
`);
    process.exit(0);
  }

  const tools = forceTools.length > 0 ? forceTools : detectTools();

  switch (command) {
    case 'install':
      installSkills(tools, dryRun);
      break;
    case 'uninstall':
      uninstallSkills(tools);
      break;
    default:
      err(`未知命令: ${command}`);
      process.exit(1);
  }
}

main();
