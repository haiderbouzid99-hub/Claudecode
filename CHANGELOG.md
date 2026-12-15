# Changelog

Changes the user would notice. Newest first.

## Unreleased

- Project memory that survives between sessions: `memory/` files loaded on every start,
  plus a knowledge graph through the `memory` MCP server.
- Traceability: every file edit and command is logged to `.trace/`, and a check at the end
  of each session asks for the memory update, commit and push.
- Skills: `memory`, `handoff`, `decision-log`, `trace-report`.
- Catalog of memory, skill and MCP resources in `docs/RESOURCES.md`.
