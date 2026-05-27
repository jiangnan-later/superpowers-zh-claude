# superpowers-zh

AI 编程超能力 · 中文增强版 — 多 Agent 协作框架

## 简介

superpowers-zh 是一套为多种 AI 编程工具设计的 skill 体系框架，提供 20 个 skills 和 4 个工作流，帮助 AI 助手更系统化地完成软件开发任务。

## 特性

- **20 个 Skills**：涵盖规划、质量、并行、Git、元技能、中文特化、构建 7 大类别
- **4 个工作流**：完整功能开发、紧急修复、代码审查、示例工作流
- **多工具兼容**：支持 Claude Code、Cursor、Windsurf、Kiro、Gemini CLI、Codex CLI 等 12+ 工具
- **中文优先**：所有 skill 内容、文档、注释均为中文
- **可逆安装**：使用哨兵注释模式，支持干净卸载

## 快速开始

### 安装

```bash
# 自动检测工具并安装
npx superpowers-zh

# 仅安装到 Claude Code
npx superpowers-zh install claude

# 预览安装操作
npx superpowers-zh --dry-run
```

### 卸载

```bash
npx superpowers-zh uninstall
```

## Skills 索引

### 规划类
| Skill | 说明 | 触发方式 |
|-------|------|---------|
| `brainstorming` | 需求分析与设计规范 | 自动 |
| `writing-plans` | 将规范拆解为实现步骤 | 自动 |
| `executing-plans` | 按步骤实现并验证 | 自动 |

### 质量类
| Skill | 说明 | 触发方式 |
|-------|------|---------|
| `test-driven-development` | 严格 TDD：先写测试再写代码 | 自动 |
| `systematic-debugging` | 四阶段调试：定位→分析→假设→修复 | 自动 |
| `requesting-code-review` | 派遣审查 agent 检查代码 | 自动 |
| `receiving-code-review` | 严谨处理审查反馈 | 自动 |
| `verification-before-completion` | 证据优先：完成前必须验证 | 自动 |

### 并行类
| Skill | 说明 | 触发方式 |
|-------|------|---------|
| `dispatching-parallel-agents` | 多任务并发执行 | 自动 |
| `subagent-driven-development` | 每任务一 agent，两轮审查 | 自动 |

### Git 类
| Skill | 说明 | 触发方式 |
|-------|------|---------|
| `using-git-worktrees` | 隔离式功能开发 | 自动 |
| `finishing-a-development-branch` | 合并/PR/保留/丢弃选项 | 自动 |

### 元技能
| Skill | 说明 | 触发方式 |
|-------|------|---------|
| `writing-skills` | 创建新 skill 的方法论 | 自动 |
| `using-superpowers` | 如何调用和优先排列 skills | 自动 |

### 中文特化
| Skill | 说明 | 触发方式 |
|-------|------|---------|
| `chinese-code-review` | 中文代码审查规范 | 手动 `/chinese-code-review` |
| `chinese-git-workflow` | 中文 Git 工作流 | 手动 `/chinese-git-workflow` |
| `chinese-documentation` | 中文技术文档排版 | 手动 `/chinese-documentation` |
| `chinese-commit-conventions` | 中文提交规范 | 手动 `/chinese-commit-conventions` |

### 构建类
| Skill | 说明 | 触发方式 |
|-------|------|---------|
| `mcp-builder` | 构建生产级 MCP 工具 | 自动 |
| `workflow-runner` | 运行多角色 YAML 工作流 | 自动 |

## 工作流

### 完整功能开发

```bash
/workflow full-feature
```

产品经理 → 架构师 → 开发者 → 测试工程师 → 审查员 → 验证工程师

### 紧急修复

```bash
/workflow hotfix
```

调试工程师 → 修复开发者 → 验证工程师

### 代码审查

```bash
/workflow code-review
```

审查员 → 修复开发者 → 验证工程师

## 支持的工具

| 工具 | 安装路径 |
|------|---------|
| Claude Code | `.claude/skills/` |
| Cursor | `.cursor/skills/` |
| Windsurf | `.windsurf/skills/` |
| Kiro | `.kiro/steering/` |
| Gemini CLI | `.gemini/skills/` |
| Codex CLI | `.codex/skills/` |
| VS Code Copilot | `.github/superpowers/` |
| Aider | `.aider/skills/` |
| Trae | `.trae/skills/` |
| OpenCode | `.opencode/skills/` |
| Qwen Code | `.qwen/skills/` |
| Hermes Agent | `.hermes/skills/` |

## 项目结构

```
superpowers-zh/
├── skills/                    # 20 个 skill 目录
├── workflows/                 # 4 个 YAML 工作流
├── hooks/                     # SessionStart hooks
├── bin/                       # CLI 入口
├── scripts/                   # 安装脚本
├── .claude-plugin/            # Claude Code 插件清单
├── .cursor-plugin/            # Cursor 插件清单
├── .codex-plugin/             # Codex CLI 插件清单
├── CLAUDE.md                  # Claude Code 引导文件
├── GEMINI.md                  # Gemini CLI 引导文件
├── AGENTS.md                  # 通用 agent 引导文件
├── gemini-extension.json      # Gemini 扩展清单
├── package.json               # npm 包定义
└── README.md                  # 项目文档
```

## 许可证

MIT License
