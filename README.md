# claudecode

Home base for projects built with Claude, set up so that work is never lost between
sessions, every change can be traced, finished work is not redone, and tokens are not
wasted.

## How it works

- **Memory**: `memory/` holds the current state, lasting facts, lessons (what worked and
  what failed) and a session log. `CLAUDE.md` loads the short ones at the start of every
  session; the index of finished work and chats is searched when needed. A knowledge graph
  (`memory/knowledge-graph.jsonl`) stores facts to look up by name, through the official
  memory MCP server.
- **Layers**: rules for Fortran and Python load only when those files are touched; skills
  (content, ads, memory, handoff) load only when used. Map: `docs/CONTEXT-MAP.md`.
- **Traceability**: every file edit and command is logged to `.trace/`, decisions go to
  `docs/decisions/`, user-visible changes to `CHANGELOG.md`, and commits say why.
- **Handoff**: at the end of a session with unsaved work, a check asks Claude to update
  memory, commit and push.
- **Content and ads**: brand, ideas and a results log in `content/`, so every post teaches
  the next one.
- **claude.ai chats**: `claude-ai/` has the text and steps to give normal chats the same
  rules and memory.

## Layout

```
CLAUDE.md                 instructions Claude reads every session (short)
memory/                   STATE, KNOWLEDGE, LESSONS (loaded); INDEX, SESSIONS (searched); graph
content/                  BRAND, IDEAS, LOG (post and ad results), posts/, ads/
claude-ai/                profile instructions, project instructions, setup steps for chats
docs/CONTEXT-MAP.md       what loads when, and where new information goes
docs/TOKEN-SAVING.md      habits and settings that cut token use
docs/PROMPTING.md         how to ask, phrases that trigger the memory system
docs/RESOURCES.md         catalog: plugins, skills, MCP servers, memory tools
docs/decisions/           one file per decision
.claude/settings.json     hooks, plugins, permissions
.claude/rules/            fortran.md, python.md (load by file type)
.claude/skills/           memory, handoff, decision-log, trace-report, content-studio, ad-campaign
.claude/hooks/            trace, session briefing, handoff check (Node, no dependencies)
.claude/mcp/run.mjs       starts MCP servers through npx on any OS
.mcp.json                 MCP servers: memory, sequential-thinking
.trace/                   change log written by the hooks
.gitattributes            same line endings on Windows and Linux
CHANGELOG.md
```

Requires Node.js 22 or later for the hooks.
