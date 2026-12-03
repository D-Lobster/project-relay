---
title: 承序 · Project Relay
---

# 承序 · Project Relay

**Keep the work. Continue the conversation.**

A lightweight, free, open-source ChatGPT skill for qualitative context-capacity warnings and project handoff snapshots.

![Project Relay icon](assets/project-relay-icon.png)

## What it does

Project Relay helps ChatGPT recognize when a conversation has accumulated substantial project context and prepare a concise handoff snapshot for the next chat.

1. **Notice:** estimate context risk from the visible conversation and its complexity.
2. **Snapshot:** summarize project paths, repository links, progress, decisions, test status, and next steps.
3. **Continue:** use the handoff document to resume in a new chat.

## Important limitation

Project Relay cannot read ChatGPT's exact internal token usage or remaining context. It makes a qualitative estimate from information visible to the model. It is not a background monitor and cannot guarantee a warning before a conversation reaches its limit.

Local file saving depends on the current AI host having authorized access to the selected folder. If no suitable file-access tool is available, the handoff is provided in the conversation.

## 承序是什么

承序是一款轻量的 ChatGPT 会话交接 Skill。它会根据当前对话中可见的信息量和复杂度，估算是否需要准备切换新会话；需要时整理项目交接快照，帮助下一次聊天继续研发。

它只做一件事：保留关键工程上下文，让项目接得上、工作不断档。

## Privacy and use

The plugin has no developer-operated server, database, account system, analytics, cookies, or telemetry. The maintainer does not receive or store conversations or handoff snapshots.

- [Privacy Policy / 隐私政策](privacy.html)
- [Terms of Service / 服务条款](terms.html)
- [Support / 使用支持](support.html)
- [GitHub source](https://github.com/D-Lobster/project-relay)

Maintained by [D-Lobster](https://github.com/D-Lobster). Licensed under MIT. Project Relay is independent and is not affiliated with or endorsed by OpenAI.
