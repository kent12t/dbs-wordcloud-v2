import { useMemo } from "react";

import { BrandBackground } from "../components/BrandBackground";
import { BrandLogo } from "../components/BrandLogo";
import { WordCloud } from "../components/WordCloud";
import { useWordCloud } from "../hooks/useWordCloud";
import { useEvent } from "../events/eventContext";

export function TVDisplay() {
  const event = useEvent();
  const { words } = useWordCloud(event.id);

  const quizUrl = useMemo(() => {
    return `${window.location.origin}/${event.id}`;
  }, [event.id]);

  const qrSrc = useMemo(() => {
    const encoded = encodeURIComponent(quizUrl);
    return `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encoded}`;
  }, [quizUrl]);

  return (
    <main className="relative h-screen overflow-hidden bg-brand-bg px-8 py-8 text-brand-text">
      <BrandBackground variant="tv" className="opacity-90" />

      <div className="relative mx-auto flex h-full max-w-[1920px] flex-col">
        <header className="flex items-center gap-6 pb-6">
          <BrandLogo className="w-[92px]" />

          <h1 className="text-[42px] font-semibold text-brand-text">
            {event.name}
          </h1>
        </header>

        <section className="grid min-h-0 flex-1 grid-cols-[220px_minmax(0,1fr)_320px] gap-10 pb-6">
          <aside className="flex items-center">
            <h2 className="text-[64px] font-bold leading-[0.92] tracking-[-1.28px] text-brand-primary">
              {event.copy.tvTitle}
            </h2>
          </aside>

          <div className="min-h-0 rounded-[22px] border border-brand-primary/70 bg-brand-bg p-6">
            <WordCloud words={words} />
          </div>

          <aside className="flex flex-col justify-center">
            <p className="text-[24px] font-semibold leading-[1.35] text-brand-text">
              {event.copy.tvBody}
            </p>

            <p className="mt-6 text-[36px] font-extrabold leading-none text-brand-primary">
              {event.copy.tvJoinPrompt}
            </p>

            <img
              src={qrSrc}
              alt={`QR code to join quiz at ${quizUrl}`}
              className="mt-4 h-[216px] w-[216px] bg-white p-2"
            />
          </aside>
        </section>
      </div>
    </main>
  );
}
