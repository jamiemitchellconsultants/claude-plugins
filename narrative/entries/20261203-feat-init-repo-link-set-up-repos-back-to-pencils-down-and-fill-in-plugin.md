---
date: 2026-12-03
slug: feat-init-repo-link-set-up-repos-back-to-pencils-down-and-fill-in-plugin
title: "feat(init-repo): link set-up repos back to Pencils Down and fill in plugin metadata"
summary: "Repositories set up by `/init-repo` name and link Pencils Down in their generated `AGENTS.md`, and the skill offers a README badge, which goes in only if the user agrees. The plugin manifests carry the metadata that directories read."
kind: product
status: accepted
sequence: 2026-12-03T07:04:58.000Z
evidence: "https://github.com/jamiemitchellconsultants/pencils-down/pull/38; merge commit ee08a66dbde41ec0a8d89fa113bca68a89e1630f"
---

## Context

Pencils Down has no stars or outside links yet. The plan to make it findable includes plugin directories, awesome lists and a launch post, but every repository that `/init-repo` sets up is also a place where people meet it, and nothing there pointed back.

## Decision

Repositories set up by `/init-repo` name and link Pencils Down in their generated `AGENTS.md`, and the skill offers a README badge, which goes in only if the user agrees. The plugin manifests carry the metadata that directories read. Rejected: adding the badge without asking (it is the adopter's README), and putting the link in the lifecycle section of `AGENTS.md` (that section is refreshed on every run, so a deleted link would come back).

## Consequences

New adopters' `AGENTS.md` links back by default. The template is written once and then owned by the repo, so deleting the line sticks. Existing repos are untouched unless their owners merge the section by hand. The badge depends on shields.io.

---

🤖 Generated with [Claude Code](https://claude.com/claude-code)

AI-Fingerprint: sha256:aaa3da3cdc15
