import { useQuery } from "convex/react";
import { Link, useLocation } from "react-router-dom";

import { BrandBackground } from "../components/BrandBackground";
import { BrandLogo } from "../components/BrandLogo";
import { ShareCard } from "../components/ShareCard";
import { WordCloud } from "../components/WordCloud";
import { useWordCloud } from "../hooks/useWordCloud";
import { useEvent } from "../events/eventContext";
import { getDeviceId } from "../lib/deviceId";
import { api } from "../../convex/_generated/api";

interface ResultState {
  answers?: string[];
}

export function ResultPage() {
  const event = useEvent();
  const location = useLocation();
  const state = (location.state as ResultState | null) ?? null;
  const { words } = useWordCloud(event.id);
  const storedAnswers = useQuery(api.responses.mySubmission, {
    eventId: event.id,
    deviceId: getDeviceId()
  });
  const savedAnswers = state?.answers?.length
    ? state.answers
    : (storedAnswers ?? []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-bg px-4 py-4 text-brand-text">
      <BrandBackground />

      <div className="relative mx-auto w-full max-w-[390px] pb-12">
        <header className="flex items-start justify-between px-2 py-3">
          <BrandLogo className="w-10" />

          <p className="max-w-[106px] text-right text-[10px] font-bold tracking-[-0.2px] text-brand-muted">
            {event.name}
          </p>
        </header>

        <section className="mt-4 px-2">
          <h1 className="text-[32px] font-extrabold leading-[0.92] tracking-[-0.64px] text-brand-primary">
            {event.copy.resultTitle}
          </h1>

          <p className="mt-2 max-w-[250px] text-[16px] leading-snug text-brand-text">
            Every word below is shared by someone in this room.
          </p>
        </section>

        <section className="mt-8 px-2">
          <div className="h-[358px] rounded-[8px] border border-brand-primary/70 bg-brand-bg p-4">
            <WordCloud words={words} />
          </div>
        </section>

        <section className="mt-8 space-y-5 px-2 text-[16px] leading-snug text-brand-text">
          <p>{event.copy.resultBody}</p>

          {event.copy.resultCta ? (
            <p className="text-[13px] font-extrabold uppercase tracking-[-0.26px] text-brand-primary">
              {event.copy.resultCta.href ? (
                <a href={event.copy.resultCta.href} target="_blank" rel="noreferrer">
                  {event.copy.resultCta.label} →
                </a>
              ) : (
                event.copy.resultCta.label
              )}
            </p>
          ) : null}

          {event.allowMultipleSubmissions ? (
          <div className="flex items-center justify-between gap-4">
            <Link
              to={`/${event.id}`}
              className="text-[13px] font-extrabold uppercase tracking-[-0.26px] text-brand-primary transition-colors hover:text-brand-primary/80"
            >
              Retry Experience →
            </Link>
          </div>
          ) : null}
        </section>

        <section className="mt-8 space-y-4 px-2">
          <button
            type="button"
            className="inline-flex min-h-11 items-center justify-center bg-brand-primary px-8 py-4 text-[13px] font-semibold text-brand-text transition-colors hover:bg-brand-primary/90"
          >
            Share My Thoughts
          </button>

          <div className="border border-brand-border/70 p-2">
            <ShareCard answers={savedAnswers} />
          </div>
        </section>
      </div>
    </main>
  );
}
