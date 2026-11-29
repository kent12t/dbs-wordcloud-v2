# Live Pulse

A live word cloud for events. Attendees scan a QR code, answer a few
multiple-choice questions on their phone, and watch the room's answers grow on
the big screen in real time.

One deployment can serve many branded events: each client is a single config
file with its own questions, copy, colours, logo and font.

| Phone                                        | Results                                    | TV                                |
| -------------------------------------------- | ------------------------------------------ | --------------------------------- |
| ![Question screen](screenshots/question.png) | ![Results screen](screenshots/results.png) | ![TV display](screenshots/tv.png) |

## How it works

- **Phone** (`/<event>`): welcome, then one question per screen. Answers are
  sent together at the end.
- **Results** (`/<event>/results`): the live cloud, the person's answers with
  the share of the room that agreed, and a share button.
- **TV** (`/<event>/tv`): fullscreen cloud, live response count, QR code and
  short URL. Scales to any 16:9 screen.

Each device can vote once per event (events can opt into repeat votes for
demos). Votes are stored in Convex, and every screen updates live through
reactive queries.

## Stack

- React 18, Vite, TypeScript, Tailwind CSS v3
- [Convex](https://convex.dev) for the database, API and live updates
- Vitest and `convex-test` for tests

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` starts Convex and Vite together. The first run asks you to log
in to Convex (or run without an account) and writes `VITE_CONVEX_URL` to
`.env.local`. Then open:

- http://localhost:5173/demo for the phone flow
- http://localhost:5173/demo/tv for the TV

To watch the TV fill up without phones:

```bash
npx convex run admin:simulateVotes '{"eventId":"demo","count":60}'
```

## Scripts

| Command                                       | What it does                                         |
| --------------------------------------------- | ---------------------------------------------------- |
| `npm run dev`                                 | Convex and Vite dev servers                          |
| `npm run build`                               | Production build of the frontend                     |
| `npm run lint`                                | ESLint and Prettier check                            |
| `npm run format`                              | Format everything with Prettier                      |
| `npm run type-check`                          | TypeScript for the app, configs and Convex functions |
| `npm test`                                    | All tests                                            |
| `npm run test:single -- path/to/file.test.ts` | One test file                                        |

## Adding a client

1. Copy `shared/events/demo.ts` to `shared/events/<client>.ts` and edit the
   questions, copy, colours and font. Use a URL-safe `id`.
2. Put the logo, logo mark and optional background motif in
   `public/events/<id>/`.
3. Register the event in `shared/events/index.ts`.
4. Run `npm test`. The config tests check ids, options, colours and asset paths.

To make a deployment open one event at `/`, set `VITE_DEFAULT_EVENT=<id>`.

## Deploying

The frontend is a static site; Convex hosts the backend.

1. Create a Convex project and generate a **production deploy key**.
2. Import the repo into Vercel and add `CONVEX_DEPLOY_KEY` (and optionally
   `VITE_DEFAULT_EVENT`) as environment variables.
3. Deploy. `vercel.json` runs `npx convex deploy --cmd 'npm run build'`, which
   pushes the Convex functions and builds the site with the right
   `VITE_CONVEX_URL`.

## Event-day checklist

- [ ] Open the TV URL on the actual screen and venue network; check the QR
      code scans from the back of the room.
- [ ] Run a rehearsal with a few phones, then clear it:
      `npx convex run --prod admin:resetEvent '{"eventId":"<id>"}'`
- [ ] Keep a phone hotspot ready as a fallback network for the TV.

`simulateVotes` refuses events that don't allow repeat votes, so it can't
pollute a live event by accident.

## Project structure

```text
convex/            Convex schema, functions, admin commands and tests
shared/            Types and event configs used by both client and Convex
  events/          One file per event; index.ts registers them
public/events/     Per-event logos and images
src/
  pages/           QuizPage, ResultPage, TVDisplay, NotFoundPage
  components/      WordCloud, QuestionCard, AnswerSummary, QrCode, ...
  hooks/           useQuiz, useWordCloud, useShare
  events/          Route-level event context
  lib/             Theme, device id, word cloud layout
```
