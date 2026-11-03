---
name: skill-review
description: Periodic review of this repo's skills and agents — find gaps, outdated guidance and lessons from recent work, then propose additions or changes to the owner for approval. Use when the owner runs /skill-review, at every review milestone, or when log.md shows the last review was more than 14 days ago.
---

# Skill review

Keeps the team's standards current. **This skill proposes; it never changes skills or agents without the owner's approval.**

## When

- The owner runs `/skill-review`.
- At every review milestone (M1–M7), after the milestone walkthrough.
- At the start of a session, when the last entry in [log.md](log.md) is more than 14 days old. Offer it in one line; don't run it unprompted.

## Steps

1. **Inventory.** List `.claude/skills/*/SKILL.md` and `.claude/agents/*.md`, with each one's purpose in a line.
2. **Learn from recent work.** Read `git log` since the last review date in `log.md`. Look for:
   - review findings that came up more than once (a rule worth writing down)
   - mistakes that slipped past reviewers (a check worth adding)
   - guidance that is now wrong (stale file paths, finished follow-ups, changed decisions)
   - upcoming phase needs (e.g. Phase 4 needs a payments skill before work starts)
3. **Check the outside world.**
   - Run `npm run audit`.
   - Check the sources listed in `security/checklist.md` for new advisories or practices.
   - Use web search for current best practice on anything the next phase introduces.
   - Use only reputable sources: official docs, OWASP, framework maintainers, government guidance.
   - Never install third-party skills or plugins. Ideas from outside are rewritten as our own skills.
4. **Propose.** Send one message to the owner with numbered proposals, each tagged **Add**, **Change** or **Remove**. Each proposal gets:
   - what and why, in one or two lines
   - which skill or agent it affects
   - a recommendation (yes or no)

   Keep it to the 3–7 changes that matter most.

5. **Wait for approval.** The owner may approve all, some or none.
6. **Implement only the approved items.** Keep skills concise: SKILL.md under about 150 lines, with detail in supporting files. Update agent `skills:` lists if a new skill applies to them. Run `npm run check` if any code or config changed.
7. **Log it.** Append a line to `log.md` with the date, what was proposed, and what was approved. Commit with the message "update skills: …".
