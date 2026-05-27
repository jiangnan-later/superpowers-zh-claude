---
name: using-git-worktrees
display_name: 使用 Git Worktree
description: 隔离式功能开发
trigger: auto
trigger_when: 需要同时开发多个功能、或需要隔离开发环境时
category: Git
related_skills:
  - finishing-a-development-branch
  - dispatching-parallel-agents
---

# 使用 Git Worktree Using Git Worktrees

## 何时触发

- 需要同时处理多个分支
- 需要隔离开发环境（避免污染主分支）
- 使用 `dispatching-parallel-agents` 时需要并行开发

## 执行流程

### 第一步：创建 Worktree

```bash
# 从当前分支创建新 worktree
git worktree add ../project-feature-x -b feature-x

# 或从已有分支创建
git worktree add ../project-bugfix bugfix/issue-123
```

### 第二步：在隔离环境中开发

```bash
# 进入 worktree 目录
cd ../project-feature-x

# 正常开发：编辑、提交、测试
git add .
git commit -m "feat: implement feature x"
```

### 第三步：管理多个 Worktree

```bash
# 列出所有 worktree
git worktree list

# 输出示例:
# /home/user/project              abc1234 [main]
# /home/user/project-feature-x    def5678 [feature-x]
# /home/user/project-bugfix       ghi9012 [bugfix/issue-123]
```

### 第四步：合并和清理

```bash
# 切回主目录
cd /home/user/project

# 合并功能分支
git merge feature-x

# 移除 worktree
git worktree remove ../project-feature-x
```

## Worktree 最佳实践

### 目录命名规范

```
project/                    # 主工作目录
├── project-feature-x/      # 功能分支 worktree
├── project-bugfix-123/     # bug 修复 worktree
└── project-experiment/     # 实验性分支 worktree
```

### 使用场景

| 场景 | 推荐方式 |
|------|---------|
| 修复紧急 bug | 创建新 worktree |
| 开发新功能 | 创建新 worktree |
| 实验性代码 | 创建新 worktree |
| 日常开发 | 直接在主目录 |

### 与并行 Agent 结合

```
协调者
├── Agent 1 → worktree-feature-a/ → 开发功能 A
├── Agent 2 → worktree-feature-b/ → 开发功能 B
└── Agent 3 → worktree-bugfix/ → 修复 bug
    ↓
合并所有分支到主分支
```

## 与其他 skill 的关系

- **前置**：有明确的分支策略
- **并行**：`dispatching-parallel-agents`（每个 agent 使用独立 worktree）
- **后续**：`finishing-a-development-branch`（完成分支后清理）

## 注意事项

- Worktree 不是 clone：共享同一个 `.git` 目录
- 避免在多个 worktree 中修改同一个文件
- 定期清理不用的 worktree：`git worktree prune`
