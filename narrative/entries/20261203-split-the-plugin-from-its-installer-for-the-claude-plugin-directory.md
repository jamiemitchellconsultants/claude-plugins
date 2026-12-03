---
date: 2026-12-03
slug: split-the-plugin-from-its-installer-for-the-claude-plugin-directory
title: "Split the plugin from its installer for the Claude plugin directory"
summary: "Split the repository into a Markdown-only plugin folder (`plugins/pencils-down/`) and an `installer/` that the `init-repo` skill runs with `npx` from GitHub at one pinned commit, anchored by an `installer-v<version>` tag."
kind: product
status: accepted
sequence: 2026-12-03T12:06:54.000Z
evidence: "https://github.com/jamiemitchellconsultants/pencils-down/pull/42; merge commit fdd98f26652369480c1dae6906385f977a8f87c2"
---

## Context

Pencils Down is being submitted to the Claude plugin directory. The portal refused it: from an unverified organization the directory accepts only Markdown, text, JSON, YAML and images, so the plugin's scripts and templates cannot ship inside the plugin. It also blocks unpinned package launchers and flags behaviour the README does not describe.

## Decision

Split the repository into a Markdown-only plugin folder (`plugins/pencils-down/`) and an `installer/` that the `init-repo` skill runs with `npx` from GitHub at one pinned commit, anchored by an `installer-v<version>` tag. Pin the Narrative fallback the same way, and disclose in the plugin's README everything the plugin runs and changes. Verified-organization status was not pursued as the route, though it can be requested separately.

## Consequences

`/init-repo` now needs `npm` and network access to GitHub on its first run. An installer change reaches users only when a follow-up pull request moves the pin in `SKILL.md` to a commit on `main` and tags it. The plugin folder must stay Markdown, JSON and images, and a test enforces that. The README's disclosure section must stay in step with the installer, or the directory's scan may hold or fail a later version. The ontology kit still needs a local checkout, so `init-repo` still fails for users without one.

AI-Fingerprint: sha256:71247454a55d

🤖 Generated with [Claude Code](https://claude.com/claude-code)
