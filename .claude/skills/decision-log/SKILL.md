---
name: decision-log
description: Record a decision as a short decision record in docs/decisions/. Use when choosing between options (a library, a service, an architecture, a pricing plan, a data model), when the user says "let's go with", "we decided", "why did we", or when a choice will be hard to reverse.
---

# Decision records

One file per decision, so "why is it like this?" always has an answer.

1. Find the next number: the highest `docs/decisions/NNNN-*.md` plus one, four digits.
2. Copy `docs/decisions/TEMPLATE.md` to `docs/decisions/NNNN-short-title.md` and fill it in.
   Keep it under a page. Facts and reasons, not marketing.
3. If it replaces an older decision, set the old one's status to
   `Superseded by NNNN` and link back.
4. Add a one-line observation to the knowledge graph on the related entity:
   `"Decision NNNN: <choice>"`.
5. Mention the file in the commit body: `Decision: docs/decisions/NNNN-short-title.md`.

Status values: Proposed (waiting for the user), Accepted, Superseded by NNNN, Rejected.
Write Proposed when the user has not agreed yet, and ask them.
