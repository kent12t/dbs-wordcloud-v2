---
name: react-tailwind-component
description: Patterns for Live Pulse React components with Tailwind CSS v3 —
  themeable brand tokens, mobile-first phone screens and em-scaled TV screens.
compatibility: opencode
metadata:
  stack: react-typescript-tailwind
  theme: per-event
---

## What I do

- Keep components themeable through per-event brand tokens
- Provide phone and TV layout patterns
- Ensure touch-friendly sizing and visible keyboard focus

## Brand tokens

Colours are CSS variables set per event by `src/lib/theme.ts`, exposed as
Tailwind `brand-*` colours (with alpha support):

`brand-bg`, `brand-surface`, `brand-border`, `brand-primary`,
`brand-on-primary`, `brand-text`, `brand-muted`

```tsx
<button className="rounded-lg border border-brand-border bg-brand-surface text-brand-text">
```

Never write hex values in components; add a token instead.

## Phone screen

```tsx
<PhoneShell header={<BrandLogo className="h-9 w-auto" />} footer={actions}>
  {content}
</PhoneShell>
```

- Answer rows: `min-h-14 w-full`, one per line.
- Focus: `focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary`.

## TV screen

Set the root font size to `min(1vw, 1.7778vh)` and size children in `em`
(`text-[4.4em]`, `h-[15em]`) so the layout scales with the screen.

## Copy

Read all user-facing text from `useEvent().copy`; components hold no
event-specific strings.

## When to use me

Use this skill when creating any new component or page.
