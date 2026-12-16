# Session log

Newest first. One entry per session that changed something. Format:

```
## YYYY-MM-DD: short title
- Did: what changed (files, decisions)
- Commits: short hashes
- Next: what the next session should pick up
```

## 2026-12-16: Claude kit (memory, lessons, index, code rules, content and ads)

- Did: researched Anthropic's docs (memory, rules, skills, plugins, MCP tool search, costs,
  best practices, claude.ai memory/projects/skills) and the official plugin marketplace.
  Added memory/LESSONS.md, memory/INDEX.md, .claude/rules/fortran.md and python.md,
  skills content-studio and ad-campaign, content/ (BRAND, IDEAS, LOG), claude-ai/ setup
  text, docs CONTEXT-MAP, TOKEN-SAVING, PROMPTING, .gitattributes; updated CLAUDE.md,
  memory and handoff skills, RESOURCES. Decision 0002. Done from a claude.ai chat, so the
  trace hooks did not run for these edits.
- Found: the recurring "Linux issue" in past chats was scripts saving to hardcoded
  `/home/claude/...` paths, which broke on Windows; now a rule and a lesson.
- Commits: this commit.
- Next: user sets up claude.ai (claude-ai/README.md) and answers content/BRAND.md.

## 2026-12-15: Fresh start with memory and traceability

- Did: connected the right GitHub account to Claude; reset this repo; added CLAUDE.md,
  memory files, knowledge-graph MCP server, trace / session-start / stop-check hooks,
  four skills (memory, handoff, decision-log, trace-report), plugin list and a catalog of
  memory, skill and MCP resources (docs/RESOURCES.md). Decision 0001.
- Found: SubliminalMood source is on the user's PC, last worked on 2026-09-13.
- Commits: the initial commit of this history.
- Next: move SubliminalMood from the PC into this repo.
