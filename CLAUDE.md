# Working in this repo

This repo is home base: all work lives on GitHub from now on. Cloud sessions start from a
fresh clone and are deleted afterwards, so anything not committed and pushed is lost, and
nothing is remembered between sessions unless it is written into this repo.

## Project memory (loaded every session)

@memory/STATE.md
@memory/KNOWLEDGE.md

| File | What goes in it | How to change it |
|---|---|---|
| `memory/STATE.md` | Where things stand now: active work, next steps, blockers | Rewrite it; keep it under ~60 lines |
| `memory/KNOWLEDGE.md` | Durable facts and the user's preferences | Add or correct; delete what is no longer true |
| `memory/SESSIONS.md` | One entry per session that changed something, newest first | Append only |
| `memory/knowledge-graph.jsonl` | Entities, relations and observations from the `memory` MCP server | Only through the MCP tools, never by hand |
| `docs/decisions/` | One file per decision that is hard to reverse, or that will raise "why?" later | New file per decision |

- Before asking the user something they may already have told us, check these files and
  search the knowledge graph (`search_nodes`).
- Use the `memory` skill to save or recall, and the `handoff` skill before finishing.

## Traceability

- Hooks log every file edit and shell command to `.trace/YYYY-MM-DD.jsonl` (session id,
  time, file or command). Commit the trace with the work.
- Commit messages: `type(scope): summary`, then a body that says why. Types: feat, fix,
  docs, chore, refactor, test. Name the decision file when one applies.
- `CHANGELOG.md`: one line under "Unreleased" for every change the user would notice.
- To answer "what did we do, when, and why", use the `trace-report` skill.

## Rules

- **No AI attribution anywhere**: no "Co-Authored-By", "Generated with", robot emoji or
  session links in commits, pull requests, code, docs or app text. (User's explicit wish;
  `.claude/settings.json` turns off the automatic trailers.)
- **This repo is public**: never commit secrets, API keys, emails, phone numbers or personal
  file paths. Keys belong in the environment's secret settings, not in files.
- Push finished work so it is not lost when the session ends.
- The user mostly works from a phone: short answers, plain words, one clear next step.
- Prefer free tools and free tiers.
