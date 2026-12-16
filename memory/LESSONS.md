# Lessons: what worked, what failed

Loaded every session. One line per lesson: date, area, WORKED or FAILED, what happened, and
the rule it taught. When a new lesson contradicts an old one, edit the old line instead of
adding a second one. Keep under ~40 lines; move older, settled lessons into the rule files
(`.claude/rules/`) or `memory/KNOWLEDGE.md` and delete them here.

Format: `- YYYY-MM-DD [area] WORKED|FAILED: what happened. Rule: what to do from now on.`

## Lessons

- 2026-04 [code] FAILED: Python scripts written in a Linux sandbox saved plots and data to
  `/home/claude/...`; on the user's Windows PC they crashed. Rule: never hardcode machine
  paths; write outputs next to the script or to `./outputs/`, built with `pathlib`.
- 2026-05 [code] WORKED: checking the transport solver against the Ogata-Banks analytical
  solution, limiting cases and grid refinement found real bugs fast. Rule: every numerical
  model gets an analytical or limiting-case check before results are trusted.
- 2026-12-15 [tools] WORKED: starting MCP servers through `.claude/mcp/run.mjs` (it picks
  `npx.cmd` on Windows, `npx` on Linux/macOS). Rule: launch tools through small Node
  scripts, not shell one-liners, so the same config runs on every OS.
- 2026-12-15 [accounts] FAILED: repos "disappeared" when claude.ai was linked to the user's
  other GitHub account. Rule: keep claude.ai linked to `haiderbouzid99-hub`; if repos are
  missing, check the linked account first.
- 2026-12-15 [memory] FAILED: earlier work (SubliminalMood) lived only in a PC session and a
  private artifact and was hard to find. Rule: everything that matters gets committed and
  pushed to this repo the same day.
