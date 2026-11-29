---
date: 2026-11-29
slug: fix-lifecycle-analyst-review-probes-for-gaps-instead-of-offering-accepta
title: "fix(lifecycle): analyst review probes for gaps instead of offering acceptance"
summary: "Make the review a search for what is missing."
kind: product
status: accepted
sequence: 2026-11-29T06:36:12.000Z
evidence: "https://github.com/jamiemitchellconsultants/claude-plugins/pull/21; merge commit 1b42edab255ebdaa1908dc56661b800052b464ee"
---

## Context

The analyst's review step said only "show the behaviours, take the user's steering, and regenerate them until they accept them". Because acceptance was the stated goal, the model presented each review as "accept, or steer?", which nudged users to accept. The draft is written from the vision alone, so the user usually knows things it misses.

## Decision

Make the review a search for what is missing. The analyst assumes its draft is incomplete, opens by naming the two or three weakest points (its own decisions most likely to be wrong, thin outcomes, edge cases with little evidence) and asks one open question only the user can answer. It never offers acceptance as an option and never presents a choice between accepting and steering. The phase ends only when the user says on their own that the behaviours are complete, or answers a probe with nothing to add. Rejected: keeping acceptance as a listed option but putting it last, since its being offered at all is what invites a quick yes.

## Consequences

Analyst reviews take longer and draw out more from the user. The PO vision review and the architect review still use the old "until they accept it" wording, and may need the same change later.

---

AI-Fingerprint: sha256:ba7c389ffccf

🤖 Generated with [Claude Code](https://claude.com/claude-code)
