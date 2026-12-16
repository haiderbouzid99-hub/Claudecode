---
name: content-studio
description: Plan, script and package social media content (YouTube, Shorts, Instagram, Reels, TikTok) and log how each post performed. Use for post ideas, scripts, captions, thumbnails, content calendars.
---

# Content studio

Turns an idea into a ready-to-post package, then records the result so the next post is
better. Brand voice and audience: `content/BRAND.md` (read it first; if it is still the
template, ask the user the 5 questions in it before writing anything).

## 1. Pick the idea

- Take it from `content/IDEAS.md` or the user. One post = one idea = one promise to the viewer.
- Check `content/LOG.md` first: repeat what worked, drop formats marked "dead".

## 2. Write the package (one file per post in `content/posts/YYYY-MM-DD-slug.md`)

1. **Hook** (first 1 to 3 seconds / first line): 3 options, each under 12 words.
2. **Script**: short lines, one idea per line, spoken words plus on-screen text. Mark
   B-roll and cuts in brackets.
3. **Visual plan**: format (vertical 9:16 for Shorts, Reels and TikTok; 16:9 for long
   YouTube), shot list, captions burned in (most people watch muted).
4. **Caption / description**: first line repeats the hook; then value; then one call to
   action. Hashtags: 3 to 5 specific ones, not 30 generic ones.
5. **Title and thumbnail** (YouTube): 3 title options under 60 characters; thumbnail with
   at most 4 words.
6. **Platform versions**: adapt length and caption per platform; do not post the same file
   with another platform's watermark.

Platform limits (length, file size, caption length) change often: check the platform's own
help page before giving a number.

## 3. Make the assets (only with tools the user has connected)

| Need | Tool |
|---|---|
| AI video or images, TikTok posting | Higgsfield connector (claude.ai chat) |
| Designs, thumbnails, resizing | Canva plugin (`canva@claude-plugins-official`) |
| Video from HTML / code | HyperFrames plugin (`hyperframes@claude-plugins-official`) |
| Scheduling on many platforms | Postiz plugin (`postiz@claude-plugins-official`) |
| Copy frameworks | `social-content`, `copywriting`, `content-strategy` skills (coreyhaines31/marketingskills) |

Generating video or images costs credits: say the cost and wait for a yes.

## 4. Publish

Never publish or schedule without the user's explicit yes in this conversation. Show the
final caption, file, platform and time first.

## 5. Log and learn (this is what makes it improve)

- Add a row to `content/LOG.md` the day it goes out.
- After 7 days, fill in the numbers and a verdict: `keep` (repeat the pattern), `tweak`, or
  `dead` (do not repeat).
- When a pattern is proven (3 or more posts), add one line to `memory/LESSONS.md` with area
  `[content]`.
