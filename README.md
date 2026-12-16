# 承序 · Project Relay

**Keep the work. Continue the conversation.**

A free, open-source ChatGPT skill for cross-chat continuity, early context-risk warnings, and actionable project handoffs.

## Global mode (recommended)

Installing a plugin makes it available to your ChatGPT account, but does not guarantee that ChatGPT will invoke it in every new conversation. To improve continuity coverage across ordinary chats:

1. Open ChatGPT Settings → Personalization → Custom Instructions.
2. Paste the contents of GLOBAL_INSTRUCTIONS.md into your custom instructions.
3. Keep Project Relay installed. Its skill is eligible for implicit invocation when relevant.

## What it does

- **Per-turn continuity check:** assess ongoing work before composing a response.
- **Early warning:** use GREEN / AMBER / RED qualitative criteria instead of waiting for a session-limit warning.
- **Phase checkpoints:** preserve important decisions and evidence at meaningful project boundaries.
- **Actionable handoff:** create PROJECT_HANDOFF.md and a copy-ready new-chat takeover prompt.
- **Local-first:** save to the confirmed project root only when authorized file access is available, then read back to verify.
- **New-chat recovery:** compare the handoff with actual source, Git state, and test evidence before continuing.

## Warning model

- **GREEN:** continue normally.
- **AMBER:** multiple risk signals exist; write PROJECT_HANDOFF.md and a copy-ready prompt, then advise preparing a new chat.
- **RED:** the platform warns that the chat cannot continue, content is truncated, or the current context is no longer reliable; prioritize a full handoff.

The warning is qualitative, not a token meter. Project Relay cannot access ChatGPT's exact internal token count, context percentage, or remaining capacity. It is not a background monitor, cannot guarantee skill invocation, and cannot automatically create a new chat. It reduces risk through repeated lightweight checks and earlier checkpoints; it cannot guarantee a warning before the platform limit.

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
