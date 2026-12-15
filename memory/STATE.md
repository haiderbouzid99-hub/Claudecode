# Current state

_Last updated: 2026-12-15_

## Now

- Repo reset and set up for memory and traceability: memory files, knowledge-graph MCP,
  trace hooks, session handoff check, skills, plugin list. See
  `docs/decisions/0001-memory-and-traceability.md`.

## Next

1. Bring the SubliminalMood app source from the user's PC into this repo (see KNOWLEDGE.md).
   Needs either the PC connected through Remote Control, or an upload on github.com.
2. Once the code is here: get it running (`npm install`, `npx expo start`) and test on a phone.

## Blocked / waiting on the user

- PC not connected to cloud sessions yet, so the app source cannot be copied from here.

## Open questions

- Should this repo be private? It is public, so the memory files are readable by anyone.
