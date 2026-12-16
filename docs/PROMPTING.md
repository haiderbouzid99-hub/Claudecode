# How to ask Claude (short, from a phone)

A clear request is the cheapest way to a correct answer: fewer files read, fewer retries.

## The 5-line request

```
Goal: what you want, in one sentence.
Context: file / project / chat it relates to (or "see INDEX: <entry>").
Limits: what not to touch, budget, deadline, tools to use or avoid.
Done when: the check that proves it works (test passes, matches analytical, under 60 s video).
Output: reply / file / PR / post draft, and how long.
```

Example (code):

```
Goal: fix the mass-balance drift in the Langmuir run.
Context: rad1d package, solve_implicit.
Limits: don't change the boundary conditions.
Done when: mass error < 1e-10 and Ogata-Banks check still < 2 %.
Output: commit on a branch + 3-line summary.
```

Example (content):

```
Goal: 3 Reel scripts about <topic> for <audience>.
Context: content/BRAND.md, best posts in content/LOG.md.
Limits: under 45 s each, no music I have to pay for.
Done when: each has 3 hooks, script, caption, 5 hashtags.
Output: one file per post in content/posts/.
```

## Phrases that trigger the memory system

| Say | What happens |
|---|---|
| "remember that ..." | saved to `memory/KNOWLEDGE.md` (or the knowledge graph) |
| "that worked" / "that failed because ..." | one line in `memory/LESSONS.md` |
| "did we already do ...?" | Claude searches `memory/INDEX.md`, sessions and git first |
| "log this post" / "post results: ..." | a row in `content/LOG.md` |
| "we decided ..." | a decision file in `docs/decisions/` |
| "wrap up" / "save progress" | handoff: state, session log, lessons, index, commit, push |

## What not to write

- No IMPORTANT / ALL CAPS / "don't be lazy". Current models follow plain wording; emphasis
  makes them over-apply a rule. A rule with no exceptions belongs in a hook.
- No long pasted logs: paste the error line and the command, or attach the file.
- No "improve everything": name the file, the function, or the outcome.

## When it goes wrong

- Wrong direction: stop it (`Esc` in Claude Code) and say what to do instead.
- Two corrections did not fix it: new session, one new prompt with what you learned.
- It forgot something it should know: tell it which file holds it, then add the missing
  line to the right memory file so it does not happen again.
