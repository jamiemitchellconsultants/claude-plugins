---
date: 2026-12-01
slug: fix-lifecycle-use-github-rest-endpoints-in-cloud-sessions
title: "fix(lifecycle): use GitHub REST endpoints in cloud sessions"
summary: "Use GitHub REST endpoints through `gh api` for every adapter operation and for the issue and pull request commands in the shipped persona instructions."
kind: product
status: accepted
sequence: 2026-12-01T05:23:05.000Z
evidence: "https://github.com/jamiemitchellconsultants/pencils-down/pull/32; merge commit 348048cea976b81fe898fef22697a3d12d636a1d"
---

## Context

Claude Code cloud sessions allow the GitHub REST API and block GraphQL. The lifecycle adapter used GitHub CLI commands backed by GraphQL, causing `status`, `gate`, `tick`, `handoff` and `park` to exit 1 in those sessions. Repositories inherit the adapter when they run init-repo.

Reported in https://github.com/jamiemitchellconsultants/architecture-catalog/issues/9.

## Decision

Use GitHub REST endpoints through `gh api` for every adapter operation and for the issue and pull request commands in the shipped persona instructions. Read the issue timeline to find same-repository pull requests whose bodies contain a closing reference.

## Consequences

The lifecycle kit can use the same GitHub transport in local and REST-only cloud sessions. The adapter keeps the shapes consumed by `feature.mjs`. Repositories with an earlier copy can refresh the kit using the init-repo installer's `--skills-only` option.
