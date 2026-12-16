# Context map: what Claude reads, and when

Every line Claude reads costs tokens, so this repo is built in layers: a small part loads
every time, the rest only when it is needed. Based on Anthropic's documentation for
CLAUDE.md, rules, skills, MCP and costs (checked 2026-12-16; links in `docs/RESOURCES.md`).

## Claude Code (cloud sessions from the phone, or the terminal on the PC)

```
ALWAYS LOADED (keep small: every line is paid on every request)
├── CLAUDE.md ................................ what the repo is, rules, gotchas (<200 lines)
│   ├── @memory/STATE.md ..................... now / next / blocked
│   ├── @memory/KNOWLEDGE.md ................. lasting facts and preferences
│   └── @memory/LESSONS.md ................... what worked / failed (<40 lines)
├── .claude/rules/*.md without `paths:` ...... (none yet)
├── Skill names + descriptions ............... about one line each, not the bodies
├── MCP server names + instructions .......... tool definitions are deferred until used
└── SessionStart hook output ................. branch, recent commits, last session entry

LOADED BY FILE TYPE (only when a matching file is read or edited)
├── .claude/rules/fortran.md ................. *.f90 *.f *.F90 fpm.toml ...
└── .claude/rules/python.md .................. *.py *.ipynb pyproject.toml ...

LOADED ON DEMAND (when the task matches the description, or you type /name)
├── Repo skills (.claude/skills/)
│   ├── memory ............................... save / recall / "did we already do this?"
│   ├── handoff .............................. end-of-session save and push
│   ├── decision-log ......................... one file per decision
│   ├── trace-report ......................... "what did we do, when, why"
│   ├── content-studio ....................... posts, scripts, captions, content log
│   └── ad-campaign .......................... paid ads with budget caps and stop rules
├── Your claude.ai skills (synced to Claude Code on recent versions)
│   ekkd-fvfe-reactive-transport-coder, repkill, ad-creative, copywriting, copy-editing,
│   cro, customer-research, image, lead-magnets, marketing-psychology, product-marketing,
│   site-architecture, shopify
└── Plugin skills (enabled in .claude/settings.json)
    claude-md-management, claude-code-setup, hookify, project-artifact

SEARCHED, NEVER LOADED WHOLE
├── memory/INDEX.md .......................... finished work, chats, artifacts
├── memory/SESSIONS.md, docs/decisions/ ...... history and reasons
├── memory/knowledge-graph.jsonl ............. through the memory MCP tools
└── content/LOG.md ........................... post and ad results

ENFORCED BY CLAUDE CODE (not by Claude's judgement)
├── .claude/settings.json hooks .............. trace log, session briefing, handoff check
└── permissions / attribution settings
```

Rule of thumb from Anthropic's best-practices page: if something must happen every time
with no exceptions, make it a hook or a deny rule; CLAUDE.md is for guidelines.

## claude.ai chats (app and web)

```
ALL CHATS
├── Settings > Instructions (profile preferences) ..... claude-ai/PREFERENCES.md
├── Memory: "Generate memory from chats" ............... learns from your chats
└── "Search and reference chats" ....................... finds old chats by topic

ONE PROJECT
├── Project instructions ............................... claude-ai/projects/*.md
├── Project knowledge files ............................ upload the files listed there
└── Project memory ..................................... separate per project

ON DEMAND
├── Skills (Customize > Skills, upload a ZIP) ......... description max 200 characters
└── Connectors (Higgsfield, Meta Ads, Shopify, Supabase, ...) tools load when used
```

Setup steps: `claude-ai/README.md`.

## Where to put a new piece of information

| It is... | Put it in |
|---|---|
| True for every task in this repo, and short | `CLAUDE.md` |
| Only about one language or folder | `.claude/rules/<topic>.md` with `paths:` |
| A procedure or playbook used sometimes | a skill in `.claude/skills/<name>/SKILL.md` (body under 500 lines; split the rest into files next to it) |
| A fact about the current state | `memory/STATE.md` |
| A lasting fact or preference | `memory/KNOWLEDGE.md` |
| Something that worked or failed | `memory/LESSONS.md` |
| A finished result and where it is | `memory/INDEX.md` |
| A rule with zero exceptions | a hook or a permission rule in `.claude/settings.json` |
| True for all your claude.ai chats | Settings > Instructions (`claude-ai/PREFERENCES.md`) |
