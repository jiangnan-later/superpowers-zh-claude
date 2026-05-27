---
name: chinese-git-workflow
display_name: 中文 Git 工作流
description: 适配 Gitee/Coding/极狐GitLab 的中文 Git 工作流
trigger: manual
trigger_when: 用户输入 /chinese-git-workflow 时
category: 中文特化
related_skills:
  - chinese-commit-conventions
  - finishing-a-development-branch
---

# 中文 Git 工作流 Chinese Git Workflow

## 调用方式

```
/chinese-git-workflow
```

## 中国代码托管平台适配

### 平台选择

| 平台 | 特点 | 适用场景 |
|------|------|---------|
| Gitee | 国内访问快，支持 Pages | 个人项目、开源项目 |
| Coding (腾讯) | DevOps 全流程 | 企业项目 |
| 极狐GitLab | GitLab 中国版 | 企业项目、私有部署 |
| GitHub | 国际化，生态丰富 | 国际协作、开源 |

### 平台特定配置

#### Gitee

```bash
# 设置 Gitee 远程仓库
git remote add origin https://gitee.com/username/repo.git

# Gitee Pages 部署
git push origin master:gh-pages
```

#### Coding

```bash
# Coding 制品库
git remote add origin https://e.coding.net/team/repo.git

# Coding CI 触发
git push origin master
```

#### 极狐GitLab

```bash
# 极狐GitLab 远程仓库
git remote add origin https://jihulab.com/team/repo.git

# CI/CD 自动触发
git push origin master
```

## 分支策略

### Git Flow（适合大项目）

```
main (生产)
├── develop (开发)
│   ├── feature/功能名
│   ├── feature/功能名
│   └── bugfix/bug描述
└── hotfix/紧急修复
```

### Trunk Based（适合小团队）

```
main (主干)
├── feature/功能名 (短生命周期)
└── release/v1.0 (发布分支)
```

## 中文分支命名规范

| 类型 | 命名格式 | 示例 |
|------|---------|------|
| 功能 | `feature/中文功能名` | `feature/用户登录` |
| Bug | `bugfix/中文bug描述` | `bugfix/登录超时` |
| 热修复 | `hotfix/中文修复描述` | `hotfix/安全漏洞修复` |
| 发布 | `release/v版本号` | `release/v1.0.0` |

## 代码审查流程

```
1. 创建功能分支
2. 开发并提交
3. 推送到远程
4. 创建 Merge Request / Pull Request
5. 代码审查（至少 1 人审查）
6. 合并到主分支
7. 删除功能分支
```

## 注意事项

- 国内平台访问速度优先考虑 Gitee/Coding
- 企业项目建议使用极狐GitLab（私有部署）
- 分支命名使用中文，便于团队理解
- 提交信息使用中文（详见 `chinese-commit-conventions`）
