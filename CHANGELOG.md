# Changelog

Changes the user would notice. Newest first.

## Unreleased

- Lessons log (`memory/LESSONS.md`): what worked and what failed, loaded every session, with
  a rule that a new lesson replaces a contradicting old one.
- Work index (`memory/INDEX.md`): finished work, useful chats and artifacts, checked before
  starting a task so nothing is redone.
- Fortran and Python rules that load only when those files are touched: style, compiler
  flags, portable paths, numerical model checks.
- Content and ads: `content-studio` and `ad-campaign` skills, brand template, ideas list,
  results log with keep / tweak / dead verdicts.
- Guides: what loads when (`docs/CONTEXT-MAP.md`), token saving, how to ask.
- claude.ai setup text: instructions for every chat, two project setups, steps for memory,
  skills and connectors (`claude-ai/`).
- Same line endings on Windows and Linux (`.gitattributes`).
- Project memory that survives between sessions: `memory/` files loaded on every start,
  plus a knowledge graph through the `memory` MCP server.
- Traceability: every file edit and command is logged to `.trace/`, and a check at the end
  of each session asks for the memory update, commit and push.
- Skills: `memory`, `handoff`, `decision-log`, `trace-report`.
- Catalog of memory, skill and MCP resources in `docs/RESOURCES.md`.
