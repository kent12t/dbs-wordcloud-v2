import { useQuery } from "convex/react";
import { Link, useLocation } from "react-router-dom";

import { AnswerSummary } from "../components/AnswerSummary";
import { BrandLogo } from "../components/BrandLogo";
import { PhoneShell } from "../components/PhoneShell";
import { WordCloud } from "../components/WordCloud";
import { useEvent } from "../events/eventContext";
import { useShare } from "../hooks/useShare";
import { useWordCloud } from "../hooks/useWordCloud";
import { getDeviceId } from "../lib/deviceId";
import { api } from "../../convex/_generated/api";

interface ResultState {
  answers?: string[];
}

const button =
  "flex min-h-14 w-full items-center justify-center rounded-lg px-6 text-[17px] font-bold transition-opacity active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-text";

export function ResultPage() {
  const event = useEvent();
  const location = useLocation();
  const state = location.state as ResultState | null;
  const { words } = useWordCloud(event.id);
  const stats = useQuery(api.responses.stats, { eventId: event.id });
  const storedAnswers = useQuery(api.responses.mySubmission, {
    eventId: event.id,
    deviceId: getDeviceId(),
  });
  const answers = state?.answers?.length ? state.answers : storedAnswers;
  const total = stats?.totalResponses ?? 0;

  const quizUrl = `${window.location.origin}/${event.id}`;
  const { share, isCopied } = useShare({
    title: event.name,
    text: answers?.length
      ? `My take at ${event.name}: ${answers.join(", ")}.`
      : `Join the live poll at ${event.name}.`,
    url: quizUrl,
  });

  return (
    <PhoneShell
      header={
        <header className="flex h-10 items-center">
          <BrandLogo className="h-9 w-auto" />
        </header>
      }
    >
      <div className="animate-rise pt-8 motion-reduce:animate-none">
        <h1 className="text-balance text-[38px] font-extrabold leading-none tracking-[-0.035em]">
          {event.copy.resultTitle}
        </h1>
        <p className="mt-3 flex items-center gap-2 text-[15px] text-brand-muted">
          <span className="h-2 w-2 animate-live-dot rounded-full bg-brand-primary motion-reduce:animate-none" />
          {total === 1 ? "1 response" : `${total} responses`} so far, updating
          live
        </p>
      </div>

      <div className="mt-6 h-[340px] rounded-xl border border-brand-border bg-brand-bg/70 p-3">
        <WordCloud
          words={words}
          maxFontRatio={0.2}
          emptyMessage="Waiting for the first answers."
        />
      </div>

      <p className="mt-6 text-pretty text-base leading-relaxed text-brand-muted">
        {event.copy.resultBody}
      </p>

      {answers?.length ? (
        <section className="mt-10">
          <h2 className="mb-2 text-xl font-bold tracking-[-0.02em]">
            Your answers
          </h2>
          <AnswerSummary
            questions={event.questions}
            answers={answers}
            tallies={stats?.tallies ?? []}
            totalResponses={total}
          />
        </section>
      ) : storedAnswers === null ? (
        <Link
          to={`/${event.id}`}
          className={`${button} mt-10 bg-brand-primary text-brand-on-primary`}
        >
          Add your answers
        </Link>
      ) : null}

      {event.copy.resultCta ? (
        event.copy.resultCta.href ? (
          <a
            href={event.copy.resultCta.href}
            target="_blank"
            rel="noreferrer"
            className="mt-10 text-lg font-bold text-brand-primary underline-offset-4 hover:underline"
          >
            {event.copy.resultCta.label}
          </a>
        ) : (
          <p className="mt-10 text-lg font-bold text-brand-primary">
            {event.copy.resultCta.label}
          </p>
        )
      ) : null}

      <div className="mt-8 space-y-3 pb-2">
        <button
          type="button"
          onClick={share}
          className={`${button} border border-brand-border bg-brand-surface text-brand-text`}
        >
          {isCopied ? "Link copied" : "Share"}
        </button>
        {event.allowMultipleSubmissions ? (
          <Link to={`/${event.id}`} className={`${button} text-brand-muted`}>
            Answer again
          </Link>
        ) : null}
      </div>
    </PhoneShell>
  );
}
