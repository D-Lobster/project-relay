---
title: 承序 · Project Relay
---

# 承序 · Project Relay

**Keep the work. Continue the conversation.**

A free, open-source ChatGPT skill for cross-chat continuity, qualitative context-capacity warnings, and project handoff snapshots.

## Make Project Relay global

Installing the plugin makes it available to your account, but does not guarantee that ChatGPT will invoke it in every new conversation. To apply the continuity rules across ordinary chats:

1. Open ChatGPT Settings → Personalization → Custom Instructions.
2. Copy the contents of [Global Instructions](global-instructions.md) into your Custom Instructions.
3. Keep Project Relay installed. Its skill allows implicit invocation when relevant, without requiring you to type @Project Relay.

Custom Instructions apply across chats. Plugin invocation remains relevance-based; Project Relay is not a background process and cannot force a skill call in every chat.

## What it does

1. **Notice:** qualitatively assess context risk from the visible conversation and its complexity.
2. **Snapshot:** summarize known project paths, repository links, progress, decisions, test status, and next steps.
3. **Continue:** use the handoff document to resume in a new chat.

## Important limitation

Project Relay cannot read ChatGPT's exact internal token usage or remaining context. It makes a qualitative estimate from information visible to the model. It is not a background monitor and cannot guarantee a warning before a conversation reaches its limit.

Local file saving depends on the current AI host having authorized access to the selected folder. If no suitable file-access tool is available, the handoff is provided in the conversation.

## Privacy and use

The plugin has no developer-operated server, database, account system, analytics, cookies, or telemetry. The maintainer does not receive or store conversations or handoff snapshots.

- [Privacy Policy / 隐私政策](privacy.html)
- [Terms of Service / 服务条款](terms.html)
- [Support / 使用支持](support.html)
- [GitHub source](https://github.com/D-Lobster/project-relay)

Maintained by [D-Lobster](https://github.com/D-Lobster). Licensed under MIT. Project Relay is independent and is not affiliated with or endorsed by OpenAI.