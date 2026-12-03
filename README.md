# 承序 · Project Relay

**Keep the work. Continue the conversation.**

A lightweight, free, open-source ChatGPT skill for cross-chat continuity, qualitative context-capacity warnings, and project handoff snapshots.

## Global mode (recommended)

Installing a plugin makes it available to your ChatGPT account, but does not guarantee that ChatGPT will invoke it in every new conversation. To make the handoff rules apply across ordinary chats:

1. Open ChatGPT Settings → Personalization → Custom Instructions.
2. Paste the contents of GLOBAL_INSTRUCTIONS.md into your custom instructions.
3. Keep Project Relay installed. Its skill allows implicit invocation, so ChatGPT can select it when relevant without requiring you to type @Project Relay.

Custom Instructions apply across chats. Plugin implicit invocation is relevance-based and is not a guaranteed background process. Project Relay does not run in the background, force plugin invocation, or monitor exact token usage.

## What it does

- Global continuity rules: lightweight awareness of ongoing work across chats when the global instructions are enabled.
- Context warning: estimate when a conversation has accumulated substantial project context.
- Handoff snapshot: prepare a concise PROJECT_HANDOFF.md with project paths, repository URL, branch/commit, progress, confirmed decisions, validation status, open issues, and next steps.
- Local-first: save to the known local project root only when the current AI host has authorized file access.
- Remote-only fallback: record the repository URL and known revision details; provide the handoff content in the conversation.
- New-chat takeover: read the handoff and continue from the next steps.

## Important limitations

Project Relay cannot read ChatGPT's exact internal token count, context percentage, or remaining capacity. It makes a qualitative estimate from information visible to the model. It is not a background monitor and cannot guarantee a warning before a conversation reaches its limit.

A skill cannot independently write to arbitrary local folders. Saving a file depends on the current AI host and its authorized file-access tools. If no suitable file tool is available, the skill must provide the complete Markdown handoff and must not claim it was saved.

## Privacy

This is a skills-only package. It has no developer-operated server, database, account system, analytics, cookies, or telemetry. The maintainer does not receive or store conversations or handoff snapshots. See the Privacy Policy at https://d-lobster.github.io/project-relay/privacy.html.

## Free and open source

Project Relay is free to use. It has no paid features, subscriptions, purchases, checkout, or payment processing. Licensed under MIT.

## Links

- Global instructions: GLOBAL_INSTRUCTIONS.md
- Project website: https://d-lobster.github.io/project-relay/
- Privacy policy: https://d-lobster.github.io/project-relay/privacy.html
- Terms of service: https://d-lobster.github.io/project-relay/terms.html
- Support: https://github.com/D-Lobster/project-relay/issues
- GitHub source: https://github.com/D-Lobster/project-relay

Project Relay is an independent open-source project maintained by D-Lobster. It is not affiliated with or endorsed by OpenAI.