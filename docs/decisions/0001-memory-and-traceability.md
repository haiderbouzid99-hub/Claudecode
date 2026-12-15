# 0001: Memory and traceability live in the repo

- Status: Accepted
- Date: 2026-12-15

## Context

Work happens in Claude Code cloud sessions, mostly from a phone. Each session starts from a
fresh clone and its container is deleted afterwards. Earlier work (the SubliminalMood app)
was hard to find again: it lived in a session on the PC and a private artifact, with no
record in GitHub. We need memory that survives sessions, and a record of what was changed,
when and why.

## Options

1. **Files in the repo + official knowledge-graph MCP server, with the graph file stored in
   the repo.** Free, no account, works in cloud sessions, everything is versioned by git.
   The graph is simple (no semantic search).
2. **claude-mem plugin.** Captures sessions automatically and has search. Runs a local
   worker and keeps its database in the home folder, which a cloud container deletes.
3. **basic-memory MCP.** Markdown notes with links, good for humans. AGPL licence, needs
   uv/Python, and its default notes folder is outside the repo.
4. **Hosted memory (mem0 / OpenMemory, Zep / Graphiti, mcp-memory-service).** Strong search,
   but needs an account, a server or an API key, and network access the cloud environment
   does not allow by default.

## Decision

Option 1: markdown memory files (`memory/`), imported by `CLAUDE.md`; the
`@modelcontextprotocol/server-memory` knowledge graph stored at
`memory/knowledge-graph.jsonl`; hooks that log edits and commands to `.trace/` and ask for
a handoff before a session ends with unpushed work.

## Why

It is the only option where memory is in git, so it survives cloud sessions, costs nothing,
and can be read on a phone on github.com. Traceability comes from git history plus the
trace log, with no extra service.

## Consequences

- Memory is only as good as the handoff: the Stop check asks for it, but cannot write it.
- The repo is public, so memory must not hold secrets or personal details.
- If memory outgrows plain files (hundreds of facts, need for fuzzy search), revisit
  option 2 or 3 for use on the PC, where a local database persists.
