# Current state

_Last updated: 2026-12-16_

## Now

- Claude kit added: lessons log, work index, Fortran/Python rules, content and ads skills,
  token-saving and prompting guides, claude.ai setup text. See
  `docs/decisions/0002-layered-context-lessons-index.md` and `docs/CONTEXT-MAP.md`.

## Next

1. User: set up claude.ai once (`claude-ai/README.md`): paste the instructions, turn on
   memory and chat search, create the two projects, upload the two skill ZIPs.
2. User: answer the 5 questions in `content/BRAND.md` (channel topic, audience, goal,
   tone, first platforms). Then: first 3 post packages with the `content-studio` skill.
3. Bring the SubliminalMood app source from the user's PC into this repo (see KNOWLEDGE.md).
   Needs either the PC connected through Remote Control, or an upload on github.com.
4. Once the code is here: get it running (`npm install`, `npx expo start`) and test on a phone.

## Blocked / waiting on the user

- PC not connected to cloud sessions yet, so the app source cannot be copied from here.
- Brand questions not answered yet, so no content can be written in the user's voice.

## Open questions

- Should this repo be private? It is public, so the memory files are readable by anyone.
  (claude.ai chats can read it without setup only while it is public.)
