# 0002: Layered context, lessons log and work index

- Status: Accepted
- Date: 2026-12-16

## Context

The user wants Claude to learn from every session without contradicting itself, to stop
redoing finished work, to use fewer tokens, and to cover three areas: Fortran/Python
scientific code, social media content, and paid ads. Work happens mostly in Claude Code
cloud sessions from a phone (fresh container each time) and in claude.ai chats.

Facts from Anthropic's documentation (2026-12-16): CLAUDE.md and its imports load on every
request, target under 200 lines; `.claude/rules/` files with `paths:` load only for matching
files; skills load only their name and description until used; conflicting instructions
make Claude pick one arbitrarily; auto memory is machine-local and not shared with cloud
environments; language-server plugins do not start in cloud sessions.

## Options

1. **Everything in CLAUDE.md.** Simple, but every line is paid on every request and long
   files are followed less reliably.
2. **Layers:** short CLAUDE.md + memory imports; path-scoped rules per language; skills for
   procedures (content, ads); searchable logs that are never loaded whole (INDEX, SESSIONS).
3. **Rely on Claude Code auto memory or a memory plugin (`remember`, `claude-mem`).** Automatic,
   but stored in the home folder, which cloud containers delete.

## Decision

Option 2. New files: `memory/LESSONS.md` (loaded, capped at ~40 lines), `memory/INDEX.md`
(searched), `.claude/rules/fortran.md` and `python.md` (path-scoped), skills
`content-studio` and `ad-campaign`, `content/` (brand, ideas, results log), `.gitattributes`
(LF line endings), `claude-ai/` (settings and project text for normal chats), and guides
`docs/CONTEXT-MAP.md`, `docs/TOKEN-SAVING.md`, `docs/PROMPTING.md`.

## Why

It keeps the always-loaded part small, survives cloud sessions because it is in git, and
gives one place per kind of fact, which is what prevents contradictions. The "edit the old
line, never keep both" rule is written in CLAUDE.md and the memory skill.

## Consequences

- LESSONS.md must be pruned: settled lessons move into the rule files.
- claude.ai project knowledge files are copies; the repo stays the master.
- No new MCP server was added: every server costs context, and the content/ads work uses
  the user's claude.ai connectors (Higgsfield, Meta Ads). Revisit if a Claude Code session
  needs YouTube or Instagram APIs directly (see `docs/RESOURCES.md`).
- Revisit option 3 for work on the PC, where a local memory database persists.
