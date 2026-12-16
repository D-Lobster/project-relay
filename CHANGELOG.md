# Changelog

## 0.4.0 - 2026-12-16

- Replace vague context-risk reminders with explicit GREEN / AMBER / RED early-warning criteria.
- Require per-turn lightweight continuity checks for ongoing project and multi-step conversations.
- Add phase-boundary checkpoint triggers so important state is saved before context becomes critical.
- Require both PROJECT_HANDOFF.md and a copy-ready new-chat takeover prompt for AMBER/RED handoffs.
- Define RED behavior for platform length warnings, truncation, and inability to continue.
- Clarify that the skill cannot inspect exact ChatGPT capacity, run in the background, guarantee invocation, or create a new chat.

## 0.3.0 - 2026-12-03

- Add account-wide ChatGPT Custom Instructions for global continuity rules.
- Expand implicit-invocation guidance to assess project continuity across relevant conversations without requiring @Project Relay.
- Clarify the distinction between global instructions, relevance-based skill invocation, and background monitoring.
- Document local-first and remote-repository fallback behavior in the global setup guide.
- Preserve qualitative context-risk estimation; no exact token or background monitoring claims.

## 0.2.0 - 2026-12-03

- Prepare bilingual public-directory metadata (English and Simplified Chinese).
- Add product website, support, privacy policy, and terms pages.
- Add Project Relay listing icon.
- Declare free, non-commercial use with no payment or subscription flow.
- Set worldwide availability (no country allowlist).
- Clarify that context-capacity warnings are qualitative estimates, not exact token monitoring.
- Keep the plugin skills-only with no developer-operated backend or telemetry.

## 0.1.0 - 2026-12-03

- Initial open-source release.
- Add implicit project-handoff skill.
- Add qualitative context-capacity warning guidance.
- Add the standard PROJECT_HANDOFF.md template.
- Define local-first and remote-repository fallback behavior.
