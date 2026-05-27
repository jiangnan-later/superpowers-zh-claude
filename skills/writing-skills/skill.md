---
name: writing-skills
display_name: 编写 Skill
description: 创建新 skill 的方法论
trigger: auto
trigger_when: 需要创建新的 skill、或扩展现有 skill 时
category: 元技能
related_skills:
  - using-superpowers
---

# 编写 Skill Writing Skills

## 何时触发

- 发现重复的工作模式，需要固化为 skill
- 需要扩展框架的能力
- 用户要求创建自定义 skill

## Skill 文件结构

```
skills/
└── skill-name/
    └── skill.md
```

## Skill.md 模板

```markdown
---
name: skill-name
display_name: 中文名称
description: 一句话描述
trigger: auto|manual
trigger_when: 何时触发（auto 类型必填）
category: 规划|质量|并行|Git|元技能|中文特化|构建
related_skills:
  - related-skill-1
  - related-skill-2
---

# 中文名称 English Name

## 何时触发
[详细的触发条件]

## 执行流程

### 第一步：[标题]
[详细步骤]

### 第二步：[标题]
[详细步骤]

...

## 输出格式
[期望的产出物格式]

## 与其他 skill 的关系
- **前置**：[依赖的 skill]
- **后续**：[触发的 skill]

## 注意事项
[需要特别注意的地方]
```

## 编写规范

### 命名规范

| 字段 | 规范 |
|------|------|
| `name` | 小写英文，连字符分隔（如 `test-driven-development`） |
| `display_name` | 中文，简短（如 `测试驱动开发`） |
| `description` | 一句话，中文，不超过 30 字 |
| `trigger` | `auto`（自动）或 `manual`（手动） |
| `category` | 固定分类之一 |

### 内容规范

1. **触发条件要明确**：不要模糊描述
2. **步骤要可执行**：每一步都能直接操作
3. **输出格式要具体**：给出模板或示例
4. **注意事项要实用**：列出真正会踩的坑

### 质量检查

- [ ] 触发条件是否明确？
- [ ] 步骤是否可执行？
- [ ] 输出格式是否具体？
- [ ] 与其他 skill 的关系是否清晰？
- [ ] 是否有重复的 skill？

## 注册新 Skill

创建 `skill.md` 后，需要在以下位置注册：

1. **`CLAUDE.md`**：添加到 Skills 索引
2. **`GEMINI.md`**：添加到 Skills 索引
3. **`AGENTS.md`**：添加到 Skills 表格

## 与其他 skill 的关系

- **前置**：无
- **后续**：`using-superpowers`（了解如何使用新 skill）

## 注意事项

- 不要创建过于宽泛的 skill：一个 skill 做一件事
- 不要创建过于狭窄的 skill：太具体会很少被触发
- 优先扩展现有 skill，而非创建新的
