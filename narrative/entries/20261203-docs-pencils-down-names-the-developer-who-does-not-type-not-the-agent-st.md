---
date: 2026-12-03
slug: docs-pencils-down-names-the-developer-who-does-not-type-not-the-agent-st
title: "docs: Pencils Down names the developer who does not type, not the agent stopping"
summary: "Use Pencils Down only for the developer not typing changes. Describe the agent's behaviour at a boundary with the plain word \"stop\"."
kind: product
status: accepted
sequence: 2026-12-03T06:54:08.000Z
evidence: "https://github.com/jamiemitchellconsultants/pencils-down/pull/36; merge commit 8f2720dc459958d977e76236db5d28e94e2cfcf1"
---

## Context

The entry `rename-to-pencils-down-and-frame-the-repo-around-pencils-down` framed Pencils Down as "gated feature delivery where the agent stops at every phase and increment boundary", and the entry on slicing plans into increments used "pencils down" for the stop at each boundary. The owner has since stated that the name refers to the developer: they do not type changes directly, they only prompt their AI agent to make them. The README, `AGENTS.md` and the developer skill all carried the earlier reading.

## Decision

Use Pencils Down only for the developer not typing changes. Describe the agent's behaviour at a boundary with the plain word "stop". This corrects the framing in `rename-to-pencils-down-and-frame-the-repo-around-pencils-down`; that entry stays as written. Rejected: keeping both meanings, because a name with two readings cannot be explained to a stranger in one sentence.

## Consequences

The gated stops are now presented as what lets a developer who types nothing stay in control, not as the meaning of the name. The plugin and marketplace descriptions already describe the stops without the phrase and are unchanged. The published release notes and the welcome discussion are corrected separately, outside this pull request. Existing target repositories keep the old phrase in their `AGENTS.md` until someone edits it.

---

AI-Fingerprint: sha256:9a39438a072d

🤖 Generated with [Claude Code](https://claude.com/claude-code)
