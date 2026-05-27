---
name: chinese-documentation
display_name: 中文技术文档
description: 中文排版规范和双语格式
trigger: manual
trigger_when: 用户输入 /chinese-documentation 时
category: 中文特化
related_skills:
  - chinese-commit-conventions
  - writing-skills
---

# 中文技术文档 Chinese Documentation

## 调用方式

```
/chinese-documentation
```

## 中文排版规范

### 标点符号

| 符号 | 用法 | 示例 |
|------|------|------|
| 句号 | 中文句号 `。` | 这是一个示例。 |
| 逗号 | 中文逗号 `，` | 首先，我们需要... |
| 冒号 | 中文冒号 `：` | 注意：这是重要信息。 |
| 分号 | 中文分号 `；` | 第一步；第二步。 |
| 引号 | 中文引号 `""` | 所谓"最佳实践"是指... |
| 括号 | 中文括号 `（）` | （详见下文） |
| 书名号 | 《》 | 参考《JavaScript 高级程序设计》 |

### 中英文混排

1. **中英文之间加空格**
   - ✅ 使用 JavaScript 编写
   - ❌ 使用JavaScript编写

2. **数字与中文之间加空格**
   - ✅ 共有 3 个文件
   - ❌ 共有3个文件

3. **专有名词使用正确大小写**
   - ✅ JavaScript、Node.js、GitHub
   - ❌ javascript、nodejs、github

### 段落格式

```markdown
## 标题

正文段落。每段首行不缩进，段落之间空一行。

> 引用块。用于重要提示或注意事项。

- 列表项 1
- 列表项 2
- 列表项 3
```

## 文档结构

### README.md 模板

```markdown
# 项目名称

一句话描述项目功能。

## 功能特性

- 功能 1
- 功能 2
- 功能 3

## 快速开始

### 安装

\`\`\`bash
npm install package-name
\`\`\`

### 使用

\`\`\`javascript
const pkg = require('package-name');
// 示例代码
\`\`\`

## API 文档

### 函数名

\`\`\`javascript
functionName(param1, param2)
\`\`\`

**参数：**
- `param1`：类型，描述
- `param2`：类型，描述

**返回值：**
- 类型，描述

**示例：**
\`\`\`javascript
functionName('value1', 'value2');
\`\`\`

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交代码
4. 创建 Pull Request

## 许可证

MIT License
```

## 双语文档格式

```markdown
# 标题 / Title

中文描述。English description.

## 功能 / Features

- 功能一 / Feature 1
- 功能二 / Feature 2
```

## 注意事项

- 面向用户的文档使用中文
- API 文档使用英文（便于国际化）
- 代码注释使用英文（便于代码审查）
- 错误信息使用中文（面向用户）
