---
name: handoff
description: End-of-session handoff so the next session can continue without asking again. Use before finishing any session that changed files or decided something, when the Stop check asks for it, or when the user says "wrap up", "save progress", "we're done", "continue later".
---

# Session handoff

The next session starts with an empty head and a fresh clone. Leave it everything it needs.

1. **State** — rewrite `memory/STATE.md`: Now, Next (numbered, the first item is the very
   next step), Blocked, Open questions. Update the "Last updated" date.
2. **Log** — add an entry at the top of `memory/SESSIONS.md` (under the format block):
   ```
   ## YYYY-MM-DD: short title
   - Did: ...
   - Commits: <short hashes, or "this commit">
   - Next: ...
   ```
3. **Knowledge** — anything durable you learned goes to `memory/KNOWLEDGE.md` or the
   knowledge graph (see the `memory` skill). Remove facts that turned out wrong.
   **Lessons** — what worked or failed this session, one line each in `memory/LESSONS.md`
   (edit an old line instead of contradicting it). **Index** — one line per finished task
   in `memory/INDEX.md` saying where the result lives.
4. **Decisions** — a decision that is hard to reverse gets a file (use `decision-log`).
5. **Changelog** — one line under "Unreleased" in `CHANGELOG.md` per change the user would notice.
6. **Commit and push** — stage the work, the memory files and `.trace/`:
   `git add -A && git commit -m "type(scope): summary" -m "Why: ..."` then
   `git push -u origin <branch>`. No AI attribution lines.
7. **Tell the user** in two or three lines: what was saved, the commit, and the next step.

Skip steps that have nothing to record. If the user asked not to commit, do steps 1 to 5
and say the work is not pushed yet.
