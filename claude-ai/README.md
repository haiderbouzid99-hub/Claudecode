# Set up claude.ai (app and web) to match this repo

Claude Code sessions read this repo by themselves. Normal claude.ai chats do not, so a few
settings carry the same memory and rules there. Menu names can differ slightly between app
versions.

## 1. Instructions for every chat (2 minutes)

Settings > Your Claude (older layout: Account) > Instructions (older layout: Instructions
for Claude): paste the box from `claude-ai/PREFERENCES.md`.

## 2. Memory (1 minute)

Settings > Your Claude (older layout: Memory):

- **Generate memory from chats**: on. Claude saves what it learns about you and your work.
- **Search and reference chats**: on. You can say "find the chat where we built rad1d".
- You can read and edit what it saved there. Projects keep their own memory.
- For a one-off chat that should not be remembered: incognito (ghost icon).

## 3. Projects (5 minutes each)

| Project | Instructions and files |
|---|---|
| Coding (Fortran / Python) | `claude-ai/projects/coding.md` |
| Content & Ads | `claude-ai/projects/content-and-ads.md` |

Keep chats about each topic inside its project: instructions and files are set once, and
search stays focused.

## 4. Skills

Customize > Skills > "+" > Upload a skill: upload one ZIP per skill. The ZIP must contain
the skill folder (for example `content-studio/SKILL.md`), not the file alone. claude.ai
limits descriptions to 200 characters; the skills in this repo that are meant for upload
(`content-studio`, `ad-campaign`) respect that.

## 5. Connectors

| Keep on | Use for |
|---|---|
| Higgsfield | AI video and images, TikTok posting |
| Meta Ads | Facebook / Instagram ads |
| Shopify, Supabase | Store and app backend, when you work on them |

Turn off the crypto connectors (CoinGecko, Blockscout) in chats that are not about crypto,
and remove the half-connected ones you do not use (Alpha Vantage, CoinMarketCap, Financial
Datasets, LunarCrush). Fewer tools in a chat means fewer tokens and fewer wrong tool picks.

## 6. Claude Code (Code tab)

Nothing to set: open this repo in the Code tab. It loads `CLAUDE.md`, the memory files and
the rules automatically.
