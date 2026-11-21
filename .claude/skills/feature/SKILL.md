---
name: feature
description: Run the full team pipeline for one feature — brief, owner decisions, build, verify, review, report. Use when the owner names a feature or section to build (e.g. "/feature about section").
---

# Feature pipeline

The owner leads and approves. You (the lead engineer) run the team and build. Subagents don't talk to each other directly: you hand each one the context it needs, including other agents' findings, and merge their output.

## 1. Brief (parallel)

Launch at the same time:

- `product-strategist` — the goal, plus relevant files and the current phase
- `content-seo` — only if the feature has customer-facing text or metadata

Merge the two into **one** message for the owner:

- the recommendation and acceptance criteria, in 3–5 lines
- owner decisions as labelled options (A/B/C), recommended option first, with a short reason each
- any business or legal flags
- copy placeholders that need real facts

Visual decisions go to the owner as a mockup page, following the `design-mockups` skill.

**Stop and wait for the owner's choices.** Skip this stage only for small fixes with no design or copy impact.

## 2. Build

Anything under the CLAUDE.md safety protocol (deleting or overwriting, installs, uninstalls or upgrades, settings, anything public, money, design decisions, anything harmful) stops the build until the owner says yes. Ask, even mid-feature and even when it looks small.

Implement to the acceptance criteria, following CLAUDE.md and the `code-standards` skill (and the `security` skill if the change touches inputs, dependencies, env vars or customer data). Content goes in `/data`, components stay small, and nothing is invented about the business. Write tests alongside the code (see "Tests" in `code-standards`): turn each acceptance criterion into a test where it's practical.

## 3. Verify

Run `npm run check` (typecheck, lint, format, unit tests, build, browser tests) and fix everything it reports. Never weaken or delete a test to make it pass; fix the code, or tell the owner why the expected behaviour changed. If dependencies changed, also run `npm run audit`. Review `git diff` yourself before moving on.

## 4. Review (parallel)

- `code-reviewer` — always
- `design-reviewer` — any visible change
- `security-backend-reviewer` — forms, API routes, server actions, payments, auth, env vars, customer data
- `security-engineer` runs per phase, not per feature: at the start of each phase, before every deployment, and when the owner asks about security
- `content-seo` — a short final check if copy changed
- `/code-review` (built-in, `medium` level) — an independent bug hunt over the diff, run alongside the reviewers. Never use the `max` or `ultra` levels unless the owner asks.

Tell each reviewer which files changed and what the others are checking, so they don't overlap. Fix every finding that's valid. If a finding is a design or brand choice, add it to the owner decisions instead of fixing it. Then run `/simplify` on the changed code to catch duplication and needless complexity, and re-run `npm run check`.

## 5. Report

Keep it short:

- what was built
- what review found and fixed
- open owner decisions
- the proposed commit message

Wait for "approve" before committing. "Carry on" means commit, then start the next feature in the phase.

## Local preview runbook

- **One dev server**, on http://localhost:3000 (`npm run dev`, output in `.next-dev`). The owner looks at this one.
- **Restart it after config changes** (`tailwind.config.ts`, `next.config.ts`, fonts) and before installs or upgrades (Windows locks files). Only restart a server this session started; after stopping, confirm port 3000 is free, because stopping can leave its node child running.
- **Checks never touch it.** `npm run check` builds into `.next`, and the browser tests serve that build on port 3100.
- **No kept screenshot files** (owner's rule: they fill the disk). The owner looks at the dev server. For your own visual check, a Playwright screenshot may go in the session scratchpad only, deleted right after viewing (owner-approved 2026-11-21). Layout and contrast checks at 360, 390 and 1440px and in phone landscape run inside the browser tests, which write nothing to disk unless a test fails.
- **Stopping a server:** on Windows, stopping a background task can leave the server running. Afterwards, confirm the port is free (`Get-NetTCPConnection -LocalPort 3000`). Stop only servers this session started. Anything else, and deleting `.next` or `.next-dev`, needs the owner's OK first (safety protocol).
- **A stale page** (old styles, missing classes) means two servers are sharing a folder or the server predates a config change. Find out which before restarting anything.

## 6. Milestone check

If this feature completes a review milestone (see "Review milestones" in CLAUDE.md), then after committing, run the milestone review: start the dev server, give the URL, post the checklist, and run `npm run audit`. Don't start the next feature until the owner signs off. Then run the `skill-review` skill.
