import { useQuery } from "convex/react";

import { BrandBackground } from "../components/BrandBackground";
import { BrandLogo } from "../components/BrandLogo";
import { QrCode } from "../components/QrCode";
import { WordCloud } from "../components/WordCloud";
import { useEvent } from "../events/eventContext";
import { useWordCloud } from "../hooks/useWordCloud";
import { api } from "../../convex/_generated/api";

/**
 * Fullscreen, non-interactive display. Everything is sized in em against a
 * root of min(1vw, 1.78vh), so it keeps 16:9 proportions on 1080p and 4K.
 */
export function TVDisplay() {
  const event = useEvent();
  const { words } = useWordCloud(event.id);
  const stats = useQuery(api.responses.stats, { eventId: event.id });
  const total = stats?.totalResponses ?? 0;

  const quizUrl = `${window.location.origin}/${event.id}`;
  const shortUrl = `${window.location.host}/${event.id}`;

  return (
    <div
      className="relative h-dvh w-screen cursor-none overflow-hidden"
      style={{ fontSize: "min(1vw, 1.7778vh)" }}
    >
      <BrandBackground variant="tv" />

      <div className="relative grid h-full grid-cols-[minmax(0,1fr)_26em] grid-rows-[auto_minmax(0,1fr)] px-[3.5em] pb-[3em] pt-[2.5em]">
        <header className="col-span-2 flex items-center justify-between pb-[2em]">
          <div className="flex items-center gap-[1.2em]">
            <BrandLogo className="h-[3.4em] w-auto" />
            <p className="text-[1.7em] font-semibold tracking-[-0.01em]">
              {event.name}
            </p>
          </div>
          <p className="flex items-center gap-[0.6em] text-[1.4em] text-brand-muted">
            <span className="h-[0.55em] w-[0.55em] animate-live-dot rounded-full bg-brand-primary motion-reduce:animate-none" />
            <span>
              <span className="font-bold tabular-nums text-brand-text">
                {total}
              </span>{" "}
              {total === 1 ? "response" : "responses"}
            </span>
          </p>
        </header>

        <section className="min-h-0 pr-[3em] text-[1.8em]">
          <WordCloud
            words={words}
            emptyMessage="Scan the code to add the first word."
          />
        </section>

        <aside className="flex min-h-0 flex-col border-l border-brand-border pl-[3em]">
          <h1 className="text-balance text-[4.4em] font-extrabold leading-[0.95] tracking-[-0.035em] text-brand-primary">
            {event.copy.tvTitle}
          </h1>
          <p className="mt-[1em] text-pretty text-[1.5em] leading-snug text-brand-muted">
            {event.copy.tvBody}
          </p>

          <div className="mt-auto">
            <p className="text-[2.1em] font-bold leading-tight tracking-[-0.02em]">
              {event.copy.tvJoinPrompt}
            </p>
            <QrCode
              value={quizUrl}
              className="mt-[0.9em] h-[15em] w-[15em] rounded-[0.8em]"
            />
            <p className="mt-[0.9em] text-[1.3em] text-brand-muted">
              {shortUrl}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
