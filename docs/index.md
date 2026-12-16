---
title: 承序 · Project Relay
---

# 承序 · Project Relay

**Keep the work. Continue the conversation.**

A free, open-source ChatGPT skill for cross-chat continuity, early context-risk warnings, and actionable project handoffs.

## Make Project Relay global

Installing a plugin makes it available to your account, but does not guarantee that ChatGPT will invoke it in every new conversation. To improve continuity coverage across ordinary chats:

1. Open ChatGPT Settings → Personalization → Custom Instructions.
2. Copy the contents of [Global Instructions](global-instructions.md) into your Custom Instructions.
3. Keep Project Relay installed. Its skill is eligible for implicit invocation when relevant.

Custom Instructions improve coverage but do not turn the skill into a background service or guarantee invocation on every turn.

## What it does

1. **Check:** perform lightweight continuity checks during ongoing project conversations.
2. **Warn early:** use GREEN / AMBER / RED qualitative risk criteria.
3. **Checkpoint:** preserve important decisions and evidence at phase boundaries.
4. **Handoff:** create PROJECT_HANDOFF.md and a copy-ready new-chat takeover prompt.
5. **Recover:** compare the handoff with actual source, Git state, and test evidence before continuing.

## Warning model

- **GREEN:** continue normally.
- **AMBER:** multiple risk signals exist; write PROJECT_HANDOFF.md and a copy-ready prompt, then advise preparing a new chat.
- **RED:** the platform warns that the chat cannot continue, content is truncated, or the current context is no longer reliable; prioritize a full handoff.

The warning is qualitative, not a token meter. Project Relay cannot access ChatGPT's exact internal token count, context percentage, or remaining capacity. It is not a background monitor, cannot guarantee skill invocation, and cannot automatically create a new chat. It reduces risk through repeated lightweight checks and earlier checkpoints; it cannot guarantee a warning before the platform limit.

Local file saving depends on the current AI host having authorized access to the selected folder. If no suitable file-access tool is available, the handoff is provided in the conversation.

## Privacy and use

The plugin has no developer-operated server, database, account system, analytics, cookies, or telemetry. The maintainer does not receive or store conversations or handoff snapshots.

- [Privacy Policy / 隐私政策](privacy.html)
- [Terms of Service / 服务条款](terms.html)
- [Support / 使用支持](support.html)
- [GitHub source](https://github.com/D-Lobster/project-relay)

Maintained by [D-Lobster](https://github.com/D-Lobster). Licensed under MIT. Project Relay is independent and is not affiliated with or endorsed by OpenAI.
