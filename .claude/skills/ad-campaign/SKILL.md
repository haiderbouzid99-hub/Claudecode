---
name: ad-campaign
description: Plan, check and review paid ads (Meta/Instagram, TikTok, YouTube) with a fixed budget and clear stop rules. Use for ad ideas, ad copy, targeting, budgets, A/B tests and reading ad results.
---

# Ad campaign

Paid ads lose money fast when the goal, budget and stop rules are vague. Settle them first,
in writing, in `content/ads/YYYY-MM-DD-name.md`.

## 1. Brief (ask for anything missing, in one message)

- **Goal**: one measurable result (sales, sign-ups, app installs, profile visits) and its target cost.
- **Budget**: daily cap and total cap, in euros. Nothing runs past the total cap.
- **Audience**: who, where, language; what they want; why they would care now.
- **Offer and landing page**: what they get when they click; the page must work on a phone.
- **Stop rules, decided before launch**: e.g. "after spending 3 times the target cost with
  no result, pause"; "scale only a winner, by at most 20 to 30% per day".

## 2. Creatives

- 3 to 5 variants that differ in one thing at a time (the hook, the image, or the offer),
  so the result says what worked.
- Each variant: hook, primary text, headline, call to action, visual description.
- Use the user's `ad-creative` skill for copy variants and the Higgsfield connector for
  visuals when available. Say the credit cost before generating.
- No false claims, fake reviews, before/after promises or invented urgency. Follow the
  ad platform's policies; health, finance and money-making claims need extra care.

## 3. Launch (only with an explicit yes)

- Show a summary first: platform, objective, audience, budget caps, variants, start date.
- With the Meta Ads connector, create campaigns **paused**, then ask before activating.
- Never raise a budget, activate, boost or duplicate a live ad without a new yes.

## 4. Review (day 3 and day 7)

- Pull the numbers: spend, impressions, CTR, cost per result, results. Compare with the
  target cost and apply the stop rules as written; do not move the goalposts.
- Write the verdict per variant in the ad file and one row in `content/LOG.md`.
- A proven pattern (what hook or audience wins) goes to `memory/LESSONS.md` as `[ads]`.

## Tools

| Need | Tool |
|---|---|
| Meta / Instagram ads: create, read results | Meta Ads connector (claude.ai chat) |
| Ad visuals and video | Higgsfield connector (claude.ai chat) |
| Reports across many ad accounts | Windsor.ai plugin (`windsor-ai@claude-plugins-official`) |
| Copy and angles | `ad-creative`, `marketing-psychology`, `copywriting` skills |
