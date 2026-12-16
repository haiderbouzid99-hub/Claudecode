# Working in this repo

<!-- Maintainer notes in HTML comments like this one are stripped before Claude reads the
file, so they cost no tokens. Keep this file under 200 lines: detail goes in skills
(.claude/skills/, loaded on demand) or path rules (.claude/rules/, loaded by file type).
Map of what loads when: docs/CONTEXT-MAP.md -->

This repo is home base: all work lives on GitHub. Cloud sessions start from a fresh clone
and are deleted afterwards, so anything not committed and pushed is lost, and nothing is
remembered between sessions unless it is written into this repo.

## Project memory (loaded every session)

@memory/STATE.md
@memory/KNOWLEDGE.md
@memory/LESSONS.md

| File | What goes in it | How to change it |
|---|---|---|
| `memory/STATE.md` | Where things stand now: active work, next steps, blockers | Rewrite it; keep it under ~60 lines |
| `memory/KNOWLEDGE.md` | Durable facts and the user's preferences | Add or correct; delete what is no longer true |
| `memory/LESSONS.md` | What worked and what failed, each with the rule it taught | Edit the old line when a new lesson contradicts it; keep under ~40 lines |
| `memory/INDEX.md` | Finished work, useful chats and artifacts, and where each result lives | Add a line when something is done; not loaded, search it |
| `memory/SESSIONS.md` | One entry per session that changed something, newest first | Append only |
| `memory/knowledge-graph.jsonl` | Entities, relations and observations from the `memory` MCP server | Only through the MCP tools, never by hand |
| `docs/decisions/` | One file per decision that is hard to reverse, or that will raise "why?" later | New file per decision |
| `content/LOG.md` | Every post or ad: what ran, numbers, verdict | One row per post; verdict after 7 days |

- Before starting a task, search `memory/INDEX.md`, `memory/SESSIONS.md` and `git log` for
  it. If it was done before, reuse that result instead of redoing it.
- Before asking the user something they may already have told us, check these files and
  search the knowledge graph (`search_nodes`).
- Use the `memory` skill to save or recall, and the `handoff` skill before finishing.

### No conflicting memory

- One fact lives in one place. When a new fact contradicts an old one, **edit or delete
  the old line** and put the date on the new one. Never keep both.
- If two instructions in this repo disagree, the more specific one wins (a path rule over
  this file, a dated line over an undated one), then fix the other one in the same session.
- Facts the user tells us beat facts we inferred. If unsure, ask once, then record it.

## Traceability

- Hooks log every file edit and shell command to `.trace/YYYY-MM-DD.jsonl` (session id,
  time, file or command). Commit the trace with the work.
- Commit messages: `type(scope): summary`, then a body that says why. Types: feat, fix,
  docs, chore, refactor, test. Name the decision file when one applies.
- `CHANGELOG.md`: one line under "Unreleased" for every change the user would notice.
- To answer "what did we do, when, and why", use the `trace-report` skill.

## Code (details load automatically by file type from `.claude/rules/`)

- Fortran: `.claude/rules/fortran.md`. Python: `.claude/rules/python.md`.
- **Never hardcode machine paths** (`/home/...`, `/tmp/...`, `C:\Users\...`). Use paths
  relative to the project or the script (`pathlib`, command-line arguments). Scripts must
  run unchanged on the user's Windows PC and in a Linux cloud session.
- Check your work before saying it is done: compile or run it, and compare with an
  expected result (a test, an analytical solution, a mass balance).

## Content and ads

- Use the `content-studio` skill for posts and videos, and `ad-campaign` for paid ads.
- Never publish, schedule, boost or spend money without the user's explicit yes in the
  same conversation.

## Rules

- **No AI attribution anywhere**: no "Co-Authored-By", "Generated with", robot emoji or
  session links in commits, pull requests, code, docs or app text. (User's explicit wish;
  `.claude/settings.json` turns off the automatic trailers.)
- **This repo is public**: never commit secrets, API keys, emails, phone numbers or personal
  file paths. Keys belong in the environment's secret settings, not in files.
- Push finished work so it is not lost when the session ends.
- The user mostly works from a phone: short answers, plain words, one clear next step.
- Prefer free tools and free tiers.
- Save tokens: read only the files the task needs, prefer `gh`/`git` over MCP tools for
  GitHub, and keep long command output short (quiet flags like `-q`; or write the log to
  a file and show its last lines). See `docs/TOKEN-SAVING.md`.

## Compact instructions

When compacting, keep: the user's goal, decisions made, files changed, commands that
failed and why, and the next step. Drop file dumps and long logs.
