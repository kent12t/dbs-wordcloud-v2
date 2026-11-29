---
name: convex-backend
description: Patterns for Live Pulse's Convex backend — validated mutations,
  running tallies, reactive queries, internal admin commands and tests.
compatibility: opencode
metadata:
  backend: convex
---

## What I do

- Add or change Convex functions without breaking live updates
- Keep vote reads cheap with running tallies
- Test functions with `convex-test`

## Patterns

- Arguments and return values always have validators (`v.*`).
- User-facing failures throw `ConvexError("message")`; the client shows
  `error.data`.
- New per-event data is keyed by `eventId` and indexed with `eventId` first.
- Clients subscribe with `useQuery(api.module.fn, args)`; never poll.
- Long clean-ups delete in batches and reschedule themselves with
  `ctx.scheduler.runAfter(0, internal.module.fn, args)`.

## Workflow

```bash
npm run dev                      # convex dev + vite
npx convex run admin:simulateVotes '{"eventId":"demo","count":30}'
npx convex run admin:resetEvent '{"eventId":"demo"}'
npm test
```

## When to use me

Use this skill when touching anything in `convex/`.
