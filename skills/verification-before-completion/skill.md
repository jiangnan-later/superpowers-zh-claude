---
name: verification-before-completion
display_name: 完成前验证
description: 证据优先：声明完成前必须验证
trigger: auto
trigger_when: 准备声明任务完成、准备提交代码时
category: 质量
related_skills:
  - test-driven-development
  - requesting-code-review
  - executing-plans
---

# 完成前验证 Verification Before Completion

## 何时触发

- 准备说"完成了"
- 准备提交代码
- 准备关闭 issue/任务

## 核心原则

**永远不要只说"完成了"，要提供证据。**

## 执行流程

### 第一步：运行测试

```bash
# 运行完整测试套件
npm test / pytest / go test ./...

# 确认结果
- [ ] 所有测试通过
- [ ] 无跳过的测试（除非有合理理由）
- [ ] 测试覆盖率达到要求
```

### 第二步：静态检查

```bash
# 代码风格检查
npm run lint / flake8 / golangci-lint run

# 类型检查（如有）
npm run typecheck / mypy / go vet ./...
```

### 第三步：功能验证

对照验收标准逐一检查：

```markdown
## 验收检查清单

### 功能验收
- [ ] 功能 A：[验收标准] → [验证结果]
- [ ] 功能 B：[验收标准] → [验证结果]
- [ ] 功能 C：[验收标准] → [验证结果]

### 非功能验收
- [ ] 性能：[要求] → [实测]
- [ ] 安全：[检查项] → [结果]
- [ ] 兼容性：[要求] → [结果]
```

### 第四步：输出验证报告

```markdown
## 完成报告

### 变更摘要
[一句话描述做了什么]

### 验证证据
- 测试结果：✅ 全部通过（xx 个测试）
- Lint 结果：✅ 无错误
- 类型检查：✅ 通过
- 功能验证：✅ 全部验收标准满足

### 变更文件
| 文件 | 变更说明 |
|------|---------|
| src/xxx.ts | 新增 xxx 功能 |
| tests/xxx.test.ts | 新增测试用例 |

### 已知限制
[如有，列出已知的限制或待改进项]
```

## 与其他 skill 的关系

- **前置**：所有开发和测试工作完成
- **后续**：提交代码、关闭任务

## 注意事项

- 验证不是形式主义：真正运行测试，不要假设"应该没问题"
- 如果验证失败：回到对应 skill 修复问题
- 证据要具体：不要说"测试通过"，要说"42 个测试全部通过，覆盖率 87%"
