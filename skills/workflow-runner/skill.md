---
name: workflow-runner
display_name: 工作流执行器
description: 运行多角色 YAML 工作流
trigger: auto
trigger_when: 用户使用 /workflow 命令、或需要运行 YAML 工作流时
category: 构建
related_skills:
  - dispatching-parallel-agents
  - subagent-driven-development
---

# 工作流执行器 Workflow Runner

## 何时触发

- 用户输入 `/workflow <工作流名>`
- 用户要求运行 YAML 工作流
- 需要执行多角色流水线

## YAML 工作流格式

```yaml
name: 工作流名称
description: 工作流描述
version: "1.0"

# 角色定义
roles:
  - name: 角色名称
    skill: 对应 skill 名
    input: 输入文件/变量（可选）
    output: 输出文件/变量
    config: 角色特定配置（可选）

# 执行策略
strategy:
  parallel: false  # 是否并行执行角色
  fail_fast: true  # 失败时是否立即停止

# 全局配置
config:
  workspace: ./workflow-output
  log_level: info
```

## 执行流程

### 第一步：解析工作流

1. **读取 YAML 文件**
2. **验证格式**：检查必需字段
3. **解析依赖**：构建角色执行顺序

### 第二步：准备环境

1. **创建工作空间**：`mkdir -p workflow-output`
2. **初始化日志**：记录执行过程
3. **检查前置条件**：确认输入文件存在

### 第三步：按顺序执行角色

对每个角色：

1. **加载对应 skill**：读取 `skills/<skill-name>/skill.md`
2. **准备输入**：读取前一个角色的输出
3. **执行 skill**：按照 skill 指令执行
4. **保存输出**：将结果写入指定输出文件
5. **记录日志**：记录执行结果

### 第四步：输出结果

```markdown
## 工作流执行报告

### 执行摘要
- 工作流：[名称]
- 状态：✅ 成功 / ❌ 失败
- 耗时：[时间]
- 角色数：[数量]

### 角色执行详情
| 角色 | Skill | 状态 | 输出 |
|------|-------|------|------|
| 产品经理 | brainstorming | ✅ | requirements.md |
| 架构师 | writing-plans | ✅ | plan.md |
| 开发者 | executing-plans | ✅ | code |
| 测试工程师 | tdd | ✅ | tests |
| 审查员 | code-review | ✅ | review.md |

### 输出文件
- workflow-output/requirements.md
- workflow-output/plan.md
- workflow-output/review.md
```

## 工作流示例

### 完整功能开发

```yaml
name: 完整功能开发
description: 从需求到上线的全流程
roles:
  - name: 产品经理
    skill: brainstorming
    output: requirements.md
  - name: 架构师
    skill: writing-plans
    input: requirements.md
    output: plan.md
  - name: 开发者
    skill: executing-plans
    input: plan.md
    output: code
  - name: 测试工程师
    skill: test-driven-development
    input: code
    output: tests
  - name: 审查员
    skill: requesting-code-review
    input: code
    output: review.md
  - name: 验证工程师
    skill: verification-before-completion
    input: [code, tests]
    output: verification.md
```

### 紧急修复

```yaml
name: 紧急修复
description: 快速修复生产问题
roles:
  - name: 调试工程师
    skill: systematic-debugging
    output: diagnosis.md
  - name: 修复开发者
    skill: executing-plans
    input: diagnosis.md
    output: fix
  - name: 验证工程师
    skill: verification-before-completion
    input: fix
    output: verification.md
```

## 调用方式

```
/workflow full-feature
/workflow hotfix
/workflow code-review
```

## 与其他 skill 的关系

- **使用**：所有其他 skills（作为工作流的步骤）
- **互补**：`dispatching-parallel-agents`（并行执行）
- **互补**：`subagent-driven-development`（agent 协作）

## 注意事项

- 工作流是声明式的：定义做什么，不定义怎么做
- 角色之间通过文件传递数据
- 失败时记录详细日志，便于排查
