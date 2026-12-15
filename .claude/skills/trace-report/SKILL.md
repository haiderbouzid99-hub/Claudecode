---
name: trace-report
description: Answer "what did we do", "when did this change", "why is this here", "what happened last week" from the repo's own records. Use for history questions, audits, progress reports and finding which session changed a file.
---

# Trace report

Sources, most reliable first:

| Source | Answers |
|---|---|
| `git log` / `git show` | What changed, when, and the stated reason (commit body) |
| `.trace/YYYY-MM-DD.jsonl` | Every file edit and command, with session id and time |
| `memory/SESSIONS.md` | What each session set out to do and left for next time |
| `docs/decisions/` | Why a choice was made and what else was considered |
| `CHANGELOG.md` | What the user would have noticed |

## Useful commands

```bash
git log --since="2026-12-01" --date=short --format="%h %ad %s"   # by date
git log --follow --date=short --format="%h %ad %s" -- <path>      # history of one file
git log -S "<text>" --format="%h %ad %s"                         # when some text appeared
grep -h '"file":"<path>"' .trace/*.jsonl                          # every edit to a file
jq -r 'select(.session=="<id>") | [.ts, .tool, (.file // .cmd)] | @tsv' .trace/*.jsonl
```

## Report

- Lead with the answer, then the evidence: commit hashes, dates, file names.
- Group by day or by feature, whichever the question needs.
- Say plainly where the record has a gap (for example, work done before tracing started
  on 2026-12-15, or work on the user's PC that was never committed).
