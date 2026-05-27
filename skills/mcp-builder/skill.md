---
name: mcp-builder
display_name: MCP 服务器构建
description: 构建生产级 MCP 工具
trigger: auto
trigger_when: 用户需要构建 MCP 服务器或工具时
category: 构建
related_skills:
  - writing-plans
  - test-driven-development
---

# MCP 服务器构建 MCP Builder

## 何时触发

- 用户需要创建 MCP (Model Context Protocol) 服务器
- 需要扩展 AI 工具的能力
- 需要集成外部服务

## 执行流程

### 第一步：需求分析

1. **确定功能**：这个 MCP 工具要做什么？
2. **确定接口**：对外暴露哪些方法？
3. **确定依赖**：需要哪些外部服务/库？

### 第二步：项目结构

```
mcp-tool/
├── src/
│   ├── index.ts          # 入口文件
│   ├── tools/            # 工具实现
│   │   └── tool-name.ts
│   └── utils/            # 工具函数
│       └── helper.ts
├── tests/
│   └── tool-name.test.ts
├── package.json
├── tsconfig.json
└── README.md
```

### 第三步：实现 MCP 服务器

```typescript
// src/index.ts
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from '@modelcontextprotocol/sdk/types.js';

const server = new Server(
  { name: 'my-mcp-tool', version: '1.0.0' },
  { capabilities: { tools: {} } }
);

// 列出可用工具
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'tool_name',
      description: '工具描述',
      inputSchema: {
        type: 'object',
        properties: {
          param1: { type: 'string', description: '参数说明' },
        },
        required: ['param1'],
      },
    },
  ],
}));

// 调用工具
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case 'tool_name':
      return await handleToolName(args);
    default:
      throw new Error(`Unknown tool: ${name}`);
  }
});

// 启动服务器
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);
```

### 第四步：实现工具逻辑

```typescript
// src/tools/tool-name.ts
export async function handleToolName(args: Record<string, unknown>) {
  const { param1 } = args as { param1: string };

  // 实现逻辑
  const result = await doSomething(param1);

  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(result, null, 2),
      },
    ],
  };
}
```

### 第五步：测试

```typescript
// tests/tool-name.test.ts
import { handleToolName } from '../src/tools/tool-name';

describe('tool-name', () => {
  it('应该正确处理输入', async () => {
    const result = await handleToolName({ param1: 'test' });
    expect(result.content[0].text).toContain('expected');
  });
});
```

### 第六步：配置和部署

```json
// package.json
{
  "name": "my-mcp-tool",
  "version": "1.0.0",
  "type": "module",
  "main": "dist/index.js",
  "scripts": {
    "build": "tsc",
    "test": "jest",
    "start": "node dist/index.js"
  },
  "dependencies": {
    "@modelcontextprotocol/sdk": "^1.0.0"
  }
}
```

## MCP 工具设计原则

1. **单一职责**：一个工具做一件事
2. **清晰接口**：输入输出明确
3. **错误处理**：返回有意义的错误信息
4. **幂等性**：相同输入产生相同输出（尽可能）

## 与其他 skill 的关系

- **前置**：`writing-plans`（规划工具设计）
- **互补**：`test-driven-development`（测试驱动开发）
- **后续**：`verification-before-completion`（验证工具功能）

## 注意事项

- MCP 工具运行在沙箱中，注意权限限制
- 处理好错误，不要让工具崩溃
- 返回格式要符合 MCP 规范
