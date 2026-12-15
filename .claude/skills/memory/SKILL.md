---
name: memory
description: Save or recall project memory that must survive between sessions. Use when the user says "remember", "don't forget", "note that", "what did we decide", "do you remember", when you learn a lasting fact or preference, or before asking the user something they may already have told us.
---

# Project memory

Sessions forget everything when they end. This repo is the memory. Pick the right place:

| What you learned | Where it goes |
|---|---|
| Where the work stands, what is next, what is blocked | `memory/STATE.md` (rewrite the relevant lines) |
| A lasting fact or preference ("deploys go to X", "user wants Y") | `memory/KNOWLEDGE.md` |
| A fact you will want to look up by name: a person, service, file, feature, bug | Knowledge graph (below) |
| A decision with a reason and alternatives | `docs/decisions/` (use the `decision-log` skill) |
| What this session did | `memory/SESSIONS.md` (use the `handoff` skill at the end) |

## Recall

1. `memory/STATE.md` and `memory/KNOWLEDGE.md` are already in context through CLAUDE.md.
2. Search the graph: `search_nodes` with a keyword, then `open_nodes` for the names it returns.
   `read_graph` returns everything; use it only while the graph is small.
3. Search the rest: `memory/SESSIONS.md`, `docs/decisions/`, `git log --grep=<word>`, and
   `.trace/*.jsonl` for when a file changed.
4. Say where the answer came from. If nothing is found, say so; do not guess.

## Save to the knowledge graph

- `create_entities`: `{name, entityType, observations[]}`. Names are stable and specific
  ("SubliminalMood app", "Play Store listing"). Types: project, person, service, feature,
  file, bug, decision, preference.
- `add_observations`: add facts to an entity that already exists (create skips existing names).
- `create_relations`: `{from, to, relationType}` in active voice ("SubliminalMood app"
  `uses` "Expo").
- One fact per observation, with a date when it may change ("2026-12-15: not yet in GitHub").
- When a fact becomes false, `delete_observations` and add the new one; do not leave both.

## Rules

- The repo is public: never store secrets, keys, emails, phone numbers or private paths.
- Keep `STATE.md` short. Move detail into the graph or a decision file.
- Memory files are committed like code. A change that is not pushed is lost.
