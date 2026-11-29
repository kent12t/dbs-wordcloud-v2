# Live Pulse — Project Rules & Guidelines

## Project overview

A white-label live word cloud for events. The first client is the **DBS Global
Financial Markets Event 2026**.

- **Phone quiz**: mobile-first, one multiple-choice question per screen.
- **Results page**: the live cloud plus the person's answers and how many
  agreed.
- **TV display**: fullscreen, live-updating word cloud with a QR code.

## Tech stack

- **Frontend**: React 18 (Vite) with TypeScript.
- **Styling**: Tailwind CSS v3 only; brand colours via `brand-*` tokens.
- **Backend, database and realtime**: Convex. Clients subscribe with
  `useQuery`; never poll.
- **Tests**: Vitest; `convex-test` for Convex functions.
- **Hosting**: static frontend on Vercel, built with `npx convex deploy`.

## Development workflow

- `npm install`: install dependencies.
- `npm run dev`: start Convex and Vite together.
- `npm run build`: production build of the frontend.
- `npm run lint`: ESLint and Prettier check. `npm run format` fixes formatting.
- `npm run type-check`: TypeScript for app, configs and `convex/`.
- `npm run test`: run all tests.
- `npm run test:single -- path/to/file.test.ts`: run one test file.
- `npx convex run admin:resetEvent '{"eventId":"<id>"}'`: clear an event.
- `npx convex run admin:simulateVotes '{"eventId":"demo","count":60}'`: fake
  live votes (demo events only unless `force: true`).

## Code style & standards

### Imports & exports

- Use **named exports** for components and utilities (Convex functions and
  `schema.ts` follow Convex conventions).
- Group imports: React and third-party; components and hooks; utilities and
  shared types.
- No barrel files for components.

### TypeScript

- No `any`. Use `unknown` and narrow.
- Cross-boundary types (event config, API shapes) live in `shared/types.ts`.
- Interfaces for object shapes, types for unions. No `I` prefix.

### Naming

- **PascalCase**: components, types, interfaces.
- **camelCase**: functions, variables, hooks, non-component filenames.
- **kebab-case**: folders under `public/`, event ids, asset filenames.
- Booleans start with `is`, `has` or `should`.

### React & Tailwind

- Function components, small and single-purpose.
- No CSS files beyond `src/index.css` (Tailwind layers and theme defaults).
- Never hardcode hex colours or event copy in components; read colours from
  `brand-*` tokens and text from `useEvent()`.
- Phone screens are mobile-first; TV sizes use `em` against
  `min(1vw, 1.78vh)`.

### Errors

- Convex: throw `ConvexError("message")` for user-facing failures; validate
  every argument with `v.*`.
- Frontend: catch async failures and show a clear inline message with a way to
  retry.
- Writes that must happen together go in one mutation (Convex mutations are
  transactions).

## Project structure

```text
convex/
  schema.ts            submissions + tallies tables
  responses.ts         submit, wordCloud, stats, mySubmission
  admin.ts             resetEvent, simulateVotes (internal, CLI only)
  lib/tallies.ts       shared write path
shared/
  types.ts             EventConfig and other shared types
  events/              one config per event; index.ts registers them
public/events/<id>/    logos and images per event
src/
  pages/               QuizPage, ResultPage, TVDisplay, NotFoundPage
  components/          WordCloud, QuestionCard, AnswerSummary, QrCode, ...
  hooks/               useQuiz, useWordCloud, useShare
  events/              EventLayout and useEvent
  lib/                 theme, deviceId, wordCloudLayout
```

## Routes

- `/` redirects to `/<VITE_DEFAULT_EVENT>`; `/tv` and `/result` redirect to
  the default event's TV and results pages.
- `/:eventId`: quiz. `/:eventId/results`: results. `/:eventId/tv`: TV.

## Events (source of truth)

Questions, labels, options, copy and branding live in `shared/events/<id>.ts`.
That file is the single source of truth; components and Convex both read it.
Never change an option's text for an event that has live votes — tallies are
keyed by option text.

The DBS event (`shared/events/dbsGfm2026.ts`) uses the DBS brand palette:
background `#111111`, surface `#1F1F1F`, border `#2D2D2D`, primary `#E2231A`,
text `#FFFFFF`, muted `#9CA3AF`.

## Word cloud

- Layout is the pure function `layoutWordCloud` in
  `src/lib/wordCloudLayout.ts`; keep it DOM-free and tested.
- Size is linear in vote share between min and max size; the top word uses
  the primary colour.
- Words keep their previous positions where possible; the cloud shrinks to fit
  instead of dropping words.

## Agent-specific instructions

- Use the skills in `.opencode/skills/` for the word cloud, Convex backend and
  component patterns.
- The TV display must stay non-interactive with no scrolling.
- Commit `convex/_generated/` whenever Convex function signatures change.

## Formatting

- Prettier defaults (print width 80); run `npm run format`.
- Shell commands in docs must be copy-pasteable without `$` prompts.
