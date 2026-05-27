---
name: using-superpowers
display_name: 使用超能力
description: 元技能：如何调用和优先排列 skills
trigger: auto
trigger_when: 始终可用
category: 元技能
related_skills:
  - writing-skills
---

# 使用超能力 Using Superpowers

## 何时触发

- 用户询问有哪些 skills
- 用户询问如何使用 skills
- 需要决定使用哪个 skill

## Skill 索引

### 自动触发的 Skills

| 类别 | Skill | 触发时机 | 优先级 |
|------|-------|---------|--------|
| 规划 | `brainstorming` | 需求不明确 | 高 |
| 规划 | `writing-plans` | 需求明确 | 高 |
| 规划 | `executing-plans` | 有计划 | 高 |
| 质量 | `test-driven-development` | 编写功能 | 中 |
| 质量 | `systematic-debugging` | 遇到 bug | 高 |
| 质量 | `requesting-code-review` | 代码完成 | 中 |
| 质量 | `receiving-code-review` | 收到反馈 | 中 |
| 质量 | `verification-before-completion` | 准备完成 | 高 |
| 并行 | `dispatching-parallel-agents` | 多任务 | 中 |
| 并行 | `subagent-driven-development` | 复杂功能 | 中 |
| Git | `using-git-worktrees` | 需要隔离 | 低 |
| Git | `finishing-a-development-branch` | 分支完成 | 低 |
| 构建 | `mcp-builder` | 构建 MCP 工具 | 低 |
| 构建 | `workflow-runner` | 运行工作流 | 低 |

### 手动调用的 Skills

| Skill | 命令 | 用途 |
|-------|------|------|
| `chinese-code-review` | `/chinese-code-review` | 中文代码审查 |
| `chinese-git-workflow` | `/chinese-git-workflow` | 中文 Git 工作流 |
| `chinese-documentation` | `/chinese-documentation` | 中文技术文档 |
| `chinese-commit-conventions` | `/chinese-commit-conventions` | 中文提交规范 |

## 调用优先级

当多个 skill 都可能被触发时，按以下优先级：

1. **安全性相关**：`systematic-debugging` > 其他
2. **流程顺序**：`brainstorming` → `writing-plans` → `executing-plans` → `verification-before-completion`
3. **质量保证**：`test-driven-development` > `requesting-code-review`
4. **效率优化**：`dispatching-parallel-agents` > 串行执行

## 如何手动调用

```
# 在对话中输入斜杠命令
/chinese-code-review
/chinese-git-workflow
/chinese-documentation
/chinese-commit-conventions
```

## 如何扩展

使用 `writing-skills` skill 创建新的 skill。

## 与其他 skill 的关系

- **前置**：无（这是元技能）
- **后续**：所有其他 skill

## 注意事项

- 不要过度使用 skill：简单任务不需要复杂的 skill
- 理解 skill 的适用场景：不是所有情况都需要 TDD
- 灵活组合：多个 skill 可以串联使用
