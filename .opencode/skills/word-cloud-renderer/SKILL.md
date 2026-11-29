---
name: word-cloud-renderer
description: How Live Pulse lays out and animates its word cloud — a pure,
  tested spiral layout plus a thin React renderer.
compatibility: opencode
metadata:
  rendering: dom-spiral
  animation: css-transition
---

## Where things live

- `src/lib/wordCloudLayout.ts`: pure `layoutWordCloud()`; no DOM access.
  Tested in `src/lib/wordCloudLayout.test.ts`.
- `src/components/WordCloud.tsx`: measures text with canvas once the brand
  font loads, calls the layout, and renders absolutely positioned spans.

## Layout rules

- Font size is linear in vote share between min and max; when every count is
  equal, all words use the mid size.
- Words are placed largest first along an Archimedean spiral stretched to the
  box's aspect ratio.
- Each word first tries its previous centre, so the cloud stays calm as votes
  arrive.
- If any word can't fit, everything shrinks (starting from an area estimate)
  and the layout retries. Never drop words.
- Horizontal gaps are wider than vertical ones so neighbours don't read as a
  phrase.

## Rendering rules

- Rank 0 uses `--color-primary`; other ranks use `--color-text` with
  decreasing alpha. No hardcoded colours.
- Positions and sizes transition over 700ms; a word whose count changes
  replays the `bump` animation (inner span keyed by count).
- Respect `prefers-reduced-motion` (`motion-reduce:` variants).

## When to use me

Use this skill when changing word sizing, placement or animation.
