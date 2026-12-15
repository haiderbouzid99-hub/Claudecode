# claudecode

Home base for projects built with Claude Code, set up so that work is never lost between
sessions and every change can be traced.

## How it works

- **Memory**: `memory/` holds the current state, lasting facts and a session log. `CLAUDE.md`
  loads them at the start of every session. A knowledge graph (`memory/knowledge-graph.jsonl`)
  stores facts to look up by name, through the official memory MCP server.
- **Traceability**: every file edit and command is logged to `.trace/`, decisions go to
  `docs/decisions/`, user-visible changes to `CHANGELOG.md`, and commits say why.
- **Handoff**: at the end of a session with unsaved work, a check asks Claude to update
  memory, commit and push.

## Layout

```
CLAUDE.md                 instructions Claude reads every session
memory/                   STATE, KNOWLEDGE, SESSIONS, knowledge graph
docs/decisions/           one file per decision
docs/RESOURCES.md         catalog of memory, skill and MCP resources
.claude/settings.json     hooks, plugins, permissions
.claude/hooks/            trace, session briefing, handoff check (Node, no dependencies)
.claude/skills/           memory, handoff, decision-log, trace-report
.claude/mcp/run.mjs       starts MCP servers through npx on any OS
.mcp.json                 MCP servers: memory, sequential-thinking
.trace/                   change log written by the hooks
CHANGELOG.md
```

Requires Node.js 22 or later.
