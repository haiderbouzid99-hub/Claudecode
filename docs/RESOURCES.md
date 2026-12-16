# Resources: memory, traceability, skills, MCP servers

Repositories in the first catalog were checked on 2026-12-15; the plugin, content, ads and
coding sections were added on 2026-12-16 from the official marketplace file
(`anthropics/claude-plugins-official`, 316 plugins) and project pages. Descriptions come from
each project's own README or marketplace entry. Before installing anything new, read its
README and licence; Anthropic does not verify third-party plugins.

## Anthropic documentation used

| Topic | Page |
|---|---|
| CLAUDE.md, imports, `.claude/rules/`, auto memory | https://code.claude.com/docs/en/memory |
| Best practices (checks, hooks vs CLAUDE.md, context) | https://code.claude.com/docs/en/best-practices |
| Reduce token usage | https://code.claude.com/docs/en/costs |
| Skills in Claude Code | https://code.claude.com/docs/en/skills |
| Skill authoring best practices | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices |
| `.claude` directory | https://code.claude.com/docs/en/claude-directory |
| Language-server plugins (terminal only, not cloud) | https://code.claude.com/docs/en/plugins/code-intelligence |
| Cloud environments and setup scripts | https://code.claude.com/docs/en/cloud-environments |
| claude.ai memory and chat search | https://support.claude.com/en/articles/11817273 |
| claude.ai instructions, projects, styles | https://support.claude.com/en/articles/10185728 |
| claude.ai skills (upload ZIP, 200-character descriptions) | https://support.claude.com/en/articles/12512180 |

## Set up in this repo

| What | Where | Does |
|---|---|---|
| Lessons log | `memory/LESSONS.md`, imported by `CLAUDE.md` | What worked / failed, with the rule each taught |
| Work index | `memory/INDEX.md` (searched, not loaded) | Finished work, chats, artifacts and where they are |
| Code rules | `.claude/rules/fortran.md`, `python.md` | Load only when Fortran / Python files are touched |
| Content and ads | `.claude/skills/content-studio`, `ad-campaign`; `content/` | Playbooks plus brand, ideas, results log |
| Memory files | `memory/`, imported by `CLAUDE.md` | State, knowledge and session log, loaded every session |
| Knowledge graph | `.mcp.json` → `@modelcontextprotocol/server-memory` | Entities, relations, observations, saved to `memory/knowledge-graph.jsonl` |
| Sequential thinking | `.mcp.json` → `@modelcontextprotocol/server-sequential-thinking` | Step-by-step reasoning tool for planning harder problems |
| Trace hook | `.claude/hooks/trace.mjs` | Logs edits and commands to `.trace/` |
| Session briefing | `.claude/hooks/session-start.mjs` | Shows recent commits, uncommitted work and the last session entry at start |
| Handoff check | `.claude/hooks/stop-check.mjs` | Asks once for memory update, commit and push before a session ends with unsaved work |
| Skills | `.claude/skills/` | `memory`, `handoff`, `decision-log`, `trace-report` |
| Plugins (official marketplace) | `.claude/settings.json` | `claude-md-management`, `claude-code-setup`, `hookify`, `project-artifact` |

### What the enabled plugins do

- **claude-md-management**: audits CLAUDE.md against the code and captures session learnings
  (`/revise-claude-md`).
- **claude-code-setup**: looks at a codebase and recommends hooks, skills, MCP servers and subagents.
- **hookify**: makes hooks that stop unwanted behaviour, from a plain description.
- **project-artifact**: publishes a project status page (overview, next steps, risks,
  decisions) as a private claude.ai artifact and refreshes it on request.

## Optional: more plugins from the official marketplace

Install with `/plugin install <name>@claude-plugins-official`.

| Plugin | Use it for |
|---|---|
| `superpowers` | A full workflow: brainstorm, write plans, test-driven development, systematic debugging, code review. Opinionated; changes how every task runs |
| `session-report` | HTML report of token use, cache efficiency and costly prompts, from local transcripts (works on a computer, not in cloud sessions) |
| `receipts` | Report of what you shipped and where usage went, from local transcripts and git |
| `commit-commands` | `/commit`, `/commit-push-pr` shortcuts |
| `code-review`, `pr-review-toolkit`, `security-guidance` | Reviews before merging |
| `context7` | Up-to-date library docs (needs network access to Context7) |
| `remember` | Continuous memory: compresses conversations into daily logs (stores outside the repo; best on the PC) |
| `skill-creator` | Create and test new skills |
| `pyright-lsp` | Python type checking and go-to-definition (terminal sessions on the PC only; needs `pyright` installed) |
| `serena` | Semantic code navigation through language servers |
| `exa`, `tavily` | Web search and research tools |

### For content and ads (official marketplace)

| Plugin | Use it for |
|---|---|
| `postiz` | Schedule posts, upload media and read analytics on 28+ platforms incl. YouTube, TikTok, Instagram |
| `canva` | Create, resize and brand-check Canva designs |
| `hyperframes` | HeyGen's HTML-to-video: captions, voiceovers, animations |
| `superdesign` | Marketing graphics and UI drafts on a canvas |
| `adobe-for-creativity` | Image edits: background removal, vectorising, retouching |
| `runway-api` | Video, image and audio generation through the Runway API |
| `windsor-ai` | Marketing data from Google Ads, Meta and 300+ sources |
| `spotify-ads-api` | Spotify ad campaigns |

## Content and ads: skills and MCP servers

| Source | Notes |
|---|---|
| Your claude.ai connectors | Higgsfield (video, images, TikTok), Meta Ads. Already connected; use them in claude.ai chats |
| [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | MIT. Skills incl. `social-content`, `content-strategy`, `copywriting`, `ad-creative`, `marketing-psychology`. `npx skills add coreyhaines31/marketingskills --skill social-content` |
| YouTube MCP servers (community) | Several wrap the YouTube Data and Analytics APIs (upload, analytics, comments); all need a Google Cloud OAuth client. Upload costs quota (10,000 units/day default). Pick one with recent releases and read its code first |
| Instagram MCP servers (community) | Wrap the official Instagram Graph API for Business/Creator accounts (publish, comments, insights). Media must be at a public HTTPS URL. Avoid any that use the private API |

## Coding tools (Fortran and Python)

| Tool | Notes |
|---|---|
| [fpm](https://fpm.fortran-lang.org/) | Fortran package manager and build tool (`fpm build/run/test`) |
| [fortls](https://fortls.fortran-lang.org/) | Fortran language server, `pip install fortls` (editor on the PC) |
| fprettify / findent | Fortran formatters |
| test-drive | Unit testing for Fortran under fpm |
| uv, ruff, pytest | Python environment, lint/format, tests |
| [trailofbits/skills](https://github.com/trailofbits/skills) `modern-python` | Skill that steers Claude to uv / ruff / ty |

## Memory: other options

| Project | Type | Notes |
|---|---|---|
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) (`src/memory`) | MCP, knowledge graph | **In use.** Official reference server. Set `MEMORY_FILE_PATH` to an absolute path you own |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem) | Claude Code plugin | Captures sessions automatically and gives later sessions memory search. Apache-2.0. `/plugin marketplace add thedotmack/claude-mem` then `/plugin install claude-mem`. Best on a computer |
| [basicmachines-co/basic-memory](https://github.com/basicmachines-co/basic-memory) | MCP, markdown notes | Notes you can read and edit. AGPL-3.0. `claude mcp add basic-memory -- uvx basic-memory mcp` |
| [shaneholloman/mcp-knowledge-graph](https://github.com/shaneholloman/mcp-knowledge-graph) | MCP, knowledge graph | Local knowledge graph, like the official one, with its own `aim_` tool prefix |
| [gannonh/memento-mcp](https://github.com/gannonh/memento-mcp) | MCP, knowledge graph | Semantic retrieval and time awareness; needs Neo4j |
| [doobidoo/mcp-memory-service](https://github.com/doobidoo/mcp-memory-service) | Self-hosted service | Shared memory for agent pipelines: REST API, MCP, dashboard |
| [getzep/graphiti](https://github.com/getzep/graphiti) | Library / MCP | Context graphs that change over time; needs a graph database |
| [mem0ai/mem0](https://github.com/mem0ai/mem0) | Library / hosted | Memory layer for AI apps; hosted or self-hosted |

## Traceability and task tracking

| Project | Notes |
|---|---|
| [steveyegge/beads](https://github.com/steveyegge/beads) | Git-backed issue tracker made for coding agents (`bd` CLI, `bd setup claude`). MIT. Good once there are many tasks to track |
| Git + `.trace/` + `docs/decisions/` | **In use.** What, when (git, trace) and why (commit bodies, decision files) |

## Skills

| Collection | Notes |
|---|---|
| [anthropics/skills](https://github.com/anthropics/skills) | Official examples: skill-creator, mcp-builder, frontend-design, webapp-testing, docx, pdf, pptx, xlsx and more |
| [obra/superpowers](https://github.com/obra/superpowers) | Development workflow skills (also in the official marketplace). MIT |
| [travisvn/awesome-claude-skills](https://github.com/travisvn/awesome-claude-skills) | Curated list of skills and resources |
| [ComposioHQ/awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) | Large list of skills and plugins |

## Plugins, agents and templates

| Collection | Notes |
|---|---|
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | The official marketplace used above |
| [wshobson/agents](https://github.com/wshobson/agents) | Plugins, agents, skills and commands for several coding tools |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) | Collection of specialised subagents |
| [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates) | Catalog of components installable with one command |

## MCP server directories

| Source | Notes |
|---|---|
| [modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers) | Official reference servers: memory, sequential-thinking, filesystem, git, fetch, time |
| [modelcontextprotocol/registry](https://github.com/modelcontextprotocol/registry) | Official registry of MCP servers ("app store") |
| [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | Large curated list |
| [github/github-mcp-server](https://github.com/github/github-mcp-server) | GitHub's own MCP server |
| [upstash/context7](https://github.com/upstash/context7) | Up-to-date library docs for agents |

## CLAUDE.md and context engineering

| Source | Notes |
|---|---|
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Hand-picked Claude Code resources, including CLAUDE.md examples |
| [coleam00/context-engineering-intro](https://github.com/coleam00/context-engineering-intro) | Template for giving coding agents the context they need |
