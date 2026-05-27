---
name: executing-plans
display_name: 执行计划
description: 按步骤实现并验证
trigger: auto
trigger_when: 已有实现计划（plan.md），准备开始编码时
category: 规划
related_skills:
  - writing-plans
  - test-driven-development
  - verification-before-completion
---

# 执行计划 Executing Plans

## 何时触发

- 已有实现计划（来自 `writing-plans`）
- 准备按计划逐步实现代码变更

## 执行流程

### 第一步：准备环境

1. **确认计划**：阅读 `plan.md`，理解每一步的目标
2. **创建分支**（如需要）：`git checkout -b feature/xxx`
3. **确认依赖**：确保所需的库/工具已安装

### 第二步：逐步执行

对计划中的每一步：

1. **阅读相关代码**：理解当前状态
2. **实现变更**：编写代码
3. **运行验证**：
   - 代码能编译/解析通过
   - 相关测试通过
   - 手动验证关键行为
4. **记录进度**：在计划中勾选已完成的步骤

### 第三步：集成验证

1. **运行完整测试套件**
2. **检查代码风格**（lint/format）
3. **验证功能完整性**：对照验收标准逐一检查

## 每步验证清单

```markdown
- [ ] 代码编译/解析通过
- [ ] 单元测试通过
- [ ] 无 lint 错误
- [ ] 功能行为符合预期
- [ ] 无副作用（不影响其他模块）
```

## 与其他 skill 的关系

- **前置**：`writing-plans`（实现计划）
- **可选并行**：`test-driven-development`（如果采用 TDD 方式）
- **后续**：`verification-before-completion`（完成前验证）

## 注意事项

- 每完成一步就验证，不要积累到最后
- 如果发现计划有误，停下来更新计划再继续
- 遇到意外情况时，使用 `systematic-debugging` 排查
