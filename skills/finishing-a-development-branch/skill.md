---
name: finishing-a-development-branch
display_name: 完成开发分支
description: 合并/PR/保留/丢弃选项
trigger: auto
trigger_when: 功能开发完成、准备合并或关闭分支时
category: Git
related_skills:
  - using-git-worktrees
  - verification-before-completion
---

# 完成开发分支 Finishing a Development Branch

## 何时触发

- 功能开发完成
- Bug 修复完成
- 实验结束

## 执行流程

### 第一步：验证分支状态

```bash
# 检查是否有未提交的变更
git status

# 检查是否与主分支有冲突
git fetch origin
git merge --no-commit --no-ff origin/main
# 如果有冲突，解决后继续

# 运行完整测试
npm test / pytest / go test ./...
```

### 第二步：选择处理方式

根据分支类型选择：

#### 方式 A：合并到主分支

```bash
# 切到主分支
git checkout main

# 合并功能分支
git merge --no-ff feature-x -m "feat: implement feature x"

# 推送
git push origin main
```

#### 方式 B：创建 Pull Request

```bash
# 推送分支
git push origin feature-x

# 创建 PR（使用 gh CLI）
gh pr create \
  --title "feat: implement feature x" \
  --body "## 变更说明\n..."
```

#### 方式 C：保留分支（暂不合并）

```bash
# 给分支打标签
git tag -a v0.1-feature-x -m "feature x 开发完成，待合并"

# 推送标签
git push origin v0.1-feature-x
```

#### 方式 D：丢弃分支

```bash
# 确认要丢弃
git branch -D feature-x

# 如果已推送，删除远程分支
git push origin --delete feature-x
```

### 第三步：清理 Worktree（如有）

```bash
# 移除 worktree
git worktree remove ../project-feature-x

# 清理引用
git worktree prune
```

## PR 描述模板

```markdown
## 变更说明
[简述做了什么]

## 变更类型
- [ ] 新功能
- [ ] Bug 修复
- [ ] 重构
- [ ] 文档更新
- [ ] 测试

## 测试
- [ ] 单元测试通过
- [ ] 集成测试通过
- [ ] 手动测试通过

## 截图（如有 UI 变更）
[截图]

## 关联 Issue
Closes #xxx
```

## 与其他 skill 的关系

- **前置**：`verification-before-completion`（验证通过后才能合并）
- **前置**：`using-git-worktrees`（如果使用了 worktree）
- **后续**：无（流程结束）

## 注意事项

- 合并前必须验证：不要合并未经测试的代码
- 使用 `--no-ff`：保留分支历史
- 清理已合并的分支：保持仓库整洁
