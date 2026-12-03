---
date: 2026-12-03
slug: feat-site-add-a-pencils-down-homepage-deployed-to-github-pages
title: "feat(site): add a Pencils Down homepage deployed to GitHub Pages"
summary: "Publish a single static landing page from `site/` through a Pages workflow."
kind: product
status: accepted
sequence: 2026-12-03T09:01:57.000Z
evidence: "https://github.com/jamiemitchellconsultants/pencils-down/pull/40; merge commit 6d5fedf8cbec66aa05cc950b4bc8a52c5c1d511e"
---

## Context

Pencils Down has a launch article and a Show HN post, and its repository had no homepage. A README is one page, and it is written for someone already installing the plugin, not someone deciding whether the approach fits them.

## Decision

Publish a single static landing page from `site/` through a Pages workflow. Rejected: rendering the README with Jekyll (it adds nothing the README doesn't already say, and would publish every Markdown file in the repository as a page), and a site generator (one page doesn't need a build step).

## Consequences

The landing page repeats some README text (phases, comparison, install), so a change to either has to be made in both. The page has no social preview image yet. The page and the README link the launch article on dev.to.

---

🤖 Generated with [Claude Code](https://claude.com/claude-code)

AI-Fingerprint: sha256:dca0dc26e7d3
