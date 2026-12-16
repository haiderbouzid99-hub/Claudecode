# Spend fewer tokens, get better answers

Every request re-sends the whole conversation plus everything that is always loaded.
A short, focused context costs less and gives more accurate answers. Sources: Anthropic's
"Manage costs effectively", "Best practices for Claude Code" and memory docs (2026-12-16).

## Habits (biggest wins, no setup)

1. **One task per session.** `/clear` when switching to unrelated work; it costs nothing.
   In claude.ai: start a new chat for a new topic.
2. **After two failed corrections, start over.** `/clear` and write one better prompt that
   includes what you learned. A third correction keeps re-reading two failed attempts.
3. **Be specific.** "Fix the mass-balance error in `transport.f90` subroutine `step`" reads
   one file; "improve my code" scans everything. See `docs/PROMPTING.md`.
4. **Give a check.** A test, an expected number, an analytical solution. Claude catches its
   own mistakes instead of you finding them later (fewer round trips).
5. **Plan first for big jobs.** Plan mode, agree on the approach, then build. Re-work is
   the most expensive thing there is.
6. **Stop early.** `Esc` as soon as it drifts; `/rewind` to roll back code and chat.
7. **Side questions:** `/btw <question>` answers without adding to the history.
8. **Compact with a focus** when you must keep the history:
   `/compact keep the solver changes and the test commands`.
9. **Do not redo work.** Ask "did we already do X?"; Claude checks `memory/INDEX.md`,
   the session log and git first.

## Setup already done in this repo

- `CLAUDE.md` is short; detail lives in skills (load on demand) and path rules (load only
  for matching files). Maintainer notes sit in HTML comments, which are stripped before
  Claude reads the file.
- `memory/INDEX.md` and `memory/SESSIONS.md` are searched, not loaded.
- "Compact instructions" in `CLAUDE.md` say what to keep when the chat is summarised.
- Code rules ask for quiet test output (`pytest -q`, `--tb=short`).

## Check what is using context

| Command | Shows |
|---|---|
| `/context` | What fills the context window right now (memory files, skills, MCP, history) |
| `/usage` | Plan usage, plus a breakdown with recommendations (press `f` to apply some) |
| `/mcp` | Connected MCP servers; turn off the ones you are not using |
| `/doctor prompt-audit` | Finds outdated or conflicting instructions in CLAUDE.md, rules and skills |
| `/insights` | Report on how you work and where sessions go wrong (on the PC) |

## Settings worth knowing

- **Model and effort:** Sonnet for light, well-scoped tasks; `/effort` lower for simple
  work (thinking tokens are billed as output).
- **MCP:** tool definitions are deferred until used, but each server still adds its name
  and instructions. CLI tools (`gh`, `git`) cost less than MCP servers for the same job.
- **Skills you only call by hand:** add `disable-model-invocation: true` to the skill's
  frontmatter so Claude does not consider it automatically.
- **Subagents** for noisy work (long logs, big searches): only their summary comes back.
  Each one still uses tokens of its own.
- **Hooks** can shrink output before Claude sees it (e.g. keep only `ERROR` lines of a log).
- **Background usage:** long idle sessions, `/loop` tasks and scheduled tasks keep
  re-sending context; stop the ones you do not need.

## claude.ai chats

- Turn off connectors you do not need in that chat (each one adds tool names). You have
  crypto and finance connectors (CoinGecko, Blockscout) on; turn them off in chats about
  code or content. Remove the half-connected ones (Alpha Vantage, CoinMarketCap, Financial
  Datasets, LunarCrush) if you do not use them.
- Use Projects: instructions and knowledge files are set once instead of pasted every time.
- Keep profile instructions short (`claude-ai/PREFERENCES.md`); they ride along on every chat.
- Ask for short answers when you only need a fact; ask for a file when the output is long.
