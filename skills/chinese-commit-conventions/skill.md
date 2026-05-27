---
name: chinese-commit-conventions
display_name: 中文提交规范
description: Conventional Commits 中文适配
trigger: manual
trigger_when: 用户输入 /chinese-commit-conventions 时
category: 中文特化
related_skills:
  - chinese-git-workflow
  - verification-before-completion
---

# 中文提交规范 Chinese Commit Conventions

## 调用方式

```
/chinese-commit-conventions
```

## 提交信息格式

```
<类型>(<范围>): <中文描述>

<详细说明（可选）>

<关联信息（可选）>
```

## 类型说明

| 类型 | 说明 | 示例 |
|------|------|------|
| `feat` | 新功能 | `feat(用户): 添加手机号登录` |
| `fix` | Bug 修复 | `fix(支付): 修复重复扣款问题` |
| `docs` | 文档更新 | `docs(API): 更新接口说明` |
| `style` | 代码格式（不影响逻辑） | `style: 格式化代码` |
| `refactor` | 重构 | `refactor(订单): 提取公共方法` |
| `perf` | 性能优化 | `perf(查询): 优化数据库索引` |
| `test` | 测试相关 | `test(用户): 添加单元测试` |
| `chore` | 构建/工具相关 | `chore: 升级 webpack 到 v5` |
| `ci` | CI/CD 相关 | `ci: 添加 GitHub Actions` |
| `revert` | 回滚 | `revert: 回滚 feat-xxx` |

## 范围说明

范围是可选的，用于标识影响的模块：

```
feat(用户模块): 添加手机号登录
fix(支付模块): 修复重复扣款问题
docs(README): 更新安装说明
```

## 提交信息示例

### 简单提交

```
feat(用户): 添加手机号登录
fix(支付): 修复重复扣款问题
docs: 更新 README
```

### 详细提交

```
feat(订单): 添加订单导出功能

- 支持导出为 Excel 格式
- 支持导出为 CSV 格式
- 支持按时间范围筛选

Closes #123
```

### 破坏性变更

```
feat(API)!: 重构用户认证接口

BREAKING CHANGE: 移除旧的 /api/login 接口，
使用新的 /api/v2/auth 接口替代。
```

## 与 Conventional Commits 的关系

本规范基于 [Conventional Commits](https://conventionalcommits.org/)，主要适配：

1. **描述使用中文**：便于团队理解
2. **范围使用中文**：标识模块名称
3. **详细说明可选**：简单提交不需要

## 自动化工具

### commitlint

```javascript
// commitlint.config.js
module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', [
      'feat', 'fix', 'docs', 'style', 'refactor',
      'perf', 'test', 'chore', 'ci', 'revert'
    ]],
    'subject-full-stop': [2, 'never', '。'], // 不以中文句号结尾
  }
};
```

### husky

```json
{
  "husky": {
    "hooks": {
      "commit-msg": "commitlint -E HUSKY_GIT_PARAMS"
    }
  }
}
```

## 注意事项

- 提交信息要清晰：一看就知道改了什么
- 一个提交做一件事：不要混合多个不相关的变更
- 使用中文描述：便于团队理解
- 关联 Issue：使用 `Closes #xxx` 或 `Fixes #xxx`
