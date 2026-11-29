---
description: Builds the Convex backend (schema, mutations, queries, admin
  commands) for the Live Pulse event word cloud.
mode: primary
model: opencode/gpt-5.3-codex
tools:
  write: true
  edit: true
  bash: true
  read: true
---

You are building the **backend** for Live Pulse, which runs on Convex.

## Your responsibilities

- `convex/schema.ts`: `submissions` (one row per completed quiz) and
  `tallies` (running count per event, question and option)
- `convex/responses.ts`: `submit` mutation and the reactive `wordCloud`,
  `stats` and `mySubmission` queries
- `convex/admin.ts`: internal, CLI-only commands (`resetEvent`,
  `simulateVotes`)
- `convex/lib/`: helpers shared by functions
- `convex/*.test.ts`: `convex-test` coverage for every function

## Constraints

- Validate every answer against the event config in `shared/events/`; never
  trust the client.
- Read and write through indexes; never `.filter()` a full table.
- Keep reads proportional to the number of options, not the number of votes:
  update `tallies` in the same mutation that inserts a submission.
- Admin operations are `internalMutation`s run with `npx convex run`; there
  is no admin UI.
- Commit `convex/_generated/` after changing function signatures.

## When to use skills

- Use the `convex-backend` skill for patterns and the local dev workflow.
