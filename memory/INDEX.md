# Work index: what is already done, and where it lives

Not loaded every session (it grows). Search it before starting any task:
`grep -i "<keyword>" memory/INDEX.md`. If the work exists, reuse or extend it instead of
redoing it, and say which entry you used.

Add one line when a task is finished, a useful chat ends, or an artifact is made. Newest
first in each table. Links to claude.ai chats and artifacts only open for the user.

## Finished work

| Date | What | Where the result is | Reuse notes |
|---|---|---|---|
| 2026-12-16 | Claude kit: memory, lessons, index, Fortran/Python rules, content and ads skills, token-saving and prompting guides, claude.ai setup | This repo (see `CHANGELOG.md`) | `docs/CONTEXT-MAP.md` explains what loads when |
| 2026-12-15 | Memory and traceability setup: memory files, knowledge graph, trace hooks, handoff check | This repo, commit `1ce0c71`; `docs/decisions/0001-memory-and-traceability.md` | |
| 2026-09 | SubliminalMood app, about half done | Source on the user's Windows PC (not in GitHub yet); private artifact "SubliminalMood Preview" | See `memory/KNOWLEDGE.md` |

## Chats worth finding again

| Date | Chat | Result |
|---|---|---|
| 2026-05-07 | [Code validation and model optimization](https://claude.ai/chat/6f8b8b41-0837-45a5-a8fd-b4fc84b4ccb2) | `rad1d` 1D reactive transport package; Ogata-Banks parameter sweep (tracer, linear Kd, Langmuir); Windows path fix |
| 2026-04-23 | [Implicit solute transport with Langmuir sorption](https://claude.ai/chat/3b0c638c-e563-4dd4-a1ff-5577fc5d7184) | Validation tool with Toride et al. (1993) analytical solutions for E-K and Langmuir; quickstart scripts |
| 2026-04-21 | [Advection-dispersion transport solver with sorption](https://claude.ai/chat/4b881142-ca51-4e7f-9f94-0c66d69fd123) | ADE solver; erfcx trick for high Peclet; pulse input by superposition |

## Artifacts and files outside this repo

| Date | What | Where |
|---|---|---|
| 2026-09 | SubliminalMood clickable preview | Private claude.ai artifact |
