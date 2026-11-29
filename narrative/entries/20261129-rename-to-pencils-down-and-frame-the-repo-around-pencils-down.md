---
date: 2026-11-29
slug: rename-to-pencils-down-and-frame-the-repo-around-pencils-down
title: "Rename to pencils-down and frame the repo around Pencils Down"
summary: "Rename the repository, marketplace and plugin to `pencils-down`, and lead the README and `AGENTS.md` with Pencils Down rather than the baseline."
kind: product
status: accepted
sequence: 2026-11-29T07:15:16.000Z
evidence: "https://github.com/jamiemitchellconsultants/claude-plugins/pull/23; merge commit 268c30ddb5c59149a507db12192b7449a6280eb3"
---

## Context

The repository has to be acceptable in a corporate environment, where a vendor-named repo (`claude-plugins`) and personal identifiers (`james-plugins`, `james-init-repo`) are a problem. The repo also described itself as a baseline installer, but its purpose is Pencils Down: gated feature delivery where the agent stops at every phase and increment boundary. Everything else in the baseline exists to support that.

## Decision

Rename the repository, marketplace and plugin to `pencils-down`, and lead the README and `AGENTS.md` with Pencils Down rather than the baseline. `pencils-down-workflow` was rejected: "workflow" reads as a GitHub Actions workflow, and the bare name says enough. Renaming only the repository was also rejected, because the install identifiers are what people see.

## Consequences

Existing installs must re-add the marketplace under the new name. The ontology namespace IRI changes; nothing outside this repository references it. The local checkout folder and the `init-repo` skill's description (which still says "James's standard baseline" and names EventBooking and JointBooking) are left as they are for now.

---

AI-Fingerprint: sha256:210b1c259b51

🤖 Generated with [Claude Code](https://claude.com/claude-code)
