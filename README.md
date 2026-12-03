# 承序 · Project Relay

**A lightweight ChatGPT handoff plugin for project continuity.**

承序会根据当前会话可见的信息量和复杂度，估算是否需要准备切换新会话；达到预警条件时，自动整理项目交接快照，帮助下一个 ChatGPT 会话继续工作。

> 当前会话信息量较大，建议准备切换新会话

## 核心功能

- **容量预警快照**：根据对话长度、信息密度、代码、日志、文件和工具结果作定性估算。
- **项目交接文档**：生成统一格式的 `PROJECT_HANDOFF.md`。
- **本地优先**：有可访问的本地工程目录时，保存到工程根目录。
- **远程仓库记录**：没有本地工程时，记录已知的 GitHub/Git 仓库地址、分支和 Commit。
- **新会话接管**：读取交接文档，恢复当前进度、技术决策、遗留问题和下一步工作。

## 设计原则

Project Relay 保持轻量：

- 不运行独立数据库。
- 不复制项目源码。
- 不执行 Git Push 或修改远程仓库。
- 不要求用户维护项目管理后台。
- 不把整个聊天记录复制到交接文档。
- 不编造工程路径、仓库地址或验证结果。

## 关于上下文容量

ChatGPT 插件无法读取模型内部精确的上下文使用百分比或剩余 token 数。容量预警是模型根据当前可见会话的信息量和复杂度作出的估算，不是精确计量，也不是后台监控。

## 保存规则

1. 有本地工程目录，并且当前 ChatGPT 环境具备该目录的文件访问能力：将 `PROJECT_HANDOFF.md` 保存到工程根目录。
2. 没有本地目录、但知道远程仓库：在交接文档中记录准确的仓库地址，并在聊天中提供交接内容。
3. 没有文件访问能力：明确说明无法直接写入本地文件，输出完整 Markdown，不声称已保存。

## 插件结构

```text
project-relay/
├── plugin.json
├── agents/
│   └── openai.yaml
├── skills/
│   └── project-handoff/
│       ├── SKILL.md
│       └── references/
│           └── handoff-template.md
├── scripts/
│   └── validate-plugin.mjs
├── LICENSE
└── README.md
```

## 在 ChatGPT 中使用

本仓库包含可打包的 Agent Plugin 格式和 Project Handoff Skill。可通过 ChatGPT 的插件创建流程将其保存为个人插件。保存到个人账户的插件与 GitHub 开源仓库是两回事：GitHub 源码公开不代表插件自动出现在 ChatGPT 公共目录。

插件需要允许隐式调用，才能在适当的长会话场景中被模型调用。实际触发仍由模型根据可见上下文判断。

## 开发与校验

需要 Node.js 22 或更高版本。

```bash
npm run validate
```

## License

MIT，详见 [LICENSE](LICENSE)。
