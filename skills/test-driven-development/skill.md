---
name: test-driven-development
display_name: 测试驱动开发
description: 严格 TDD：先写测试，再写代码
trigger: auto
trigger_when: 用户要求 TDD、编写新功能、或强调测试质量时
category: 质量
related_skills:
  - executing-plans
  - systematic-debugging
  - verification-before-completion
---

# 测试驱动开发 Test-Driven Development

## 何时触发

- 用户明确要求 TDD 方式
- 编写新功能时（尤其是核心业务逻辑）
- 修复 bug 时（先写复现测试）

## 执行流程

### 红灯：写失败的测试

1. **明确要测试的行为**：用一句话描述期望行为
2. **写最小测试用例**：
   - 测试名称清晰描述行为
   - 测试输入明确
   - 断言精确（一个测试一个断言）
3. **运行测试，确认失败**：红灯状态

### 绿灯：写最小实现

1. **写刚好能通过测试的代码**：
   - 不要过度实现
   - 可以用硬编码/魔法值（后续重构）
2. **运行测试，确认通过**：绿灯状态

### 重构：优化代码

1. **消除重复**：DRY 原则
2. **改善命名**：变量名、函数名要清晰
3. **提取抽象**：识别模式，适当抽象
4. **每改一步都运行测试**：确保不破坏已有行为

### 重复

对下一个行为重复红-绿-重构循环。

## 测试编写规范

```javascript
// 好的测试：描述行为
describe('UserService', () => {
  describe('createUser', () => {
    it('应该在邮箱已存在时抛出 DuplicateEmailError', async () => {
      // Given
      const existingEmail = 'test@example.com';
      await createUser({ email: existingEmail });

      // When & Then
      await expect(createUser({ email: existingEmail }))
        .rejects.toThrow(DuplicateEmailError);
    });
  });
});
```

## 测试金字塔

```
        /  \
       / E2E \        少量端到端测试
      /--------\
     / 集成测试  \      适量集成测试
    /--------------\
   /   单元测试      \    大量单元测试
  /------------------\
```

## 与其他 skill 的关系

- **前置**：`writing-plans`（知道要实现什么）
- **互补**：`executing-plans`（可以交替进行）
- **后续**：`verification-before-completion`（全面验证）

## 注意事项

- 测试是文档：好的测试能让新人理解代码行为
- 测试要快：单元测试应该毫秒级完成
- 测试要独立：每个测试可以单独运行
- 不要测试实现细节：测试行为，不测试内部状态
