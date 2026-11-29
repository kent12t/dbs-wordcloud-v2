import { useState } from "react";
import { useQuery } from "convex/react";
import { Navigate, useNavigate } from "react-router-dom";

import { BrandBackground } from "../components/BrandBackground";
import { BrandLogo } from "../components/BrandLogo";
import { QuestionCard } from "../components/QuestionCard";
import { useQuiz } from "../hooks/useQuiz";
import { useEvent } from "../events/eventContext";
import { getDeviceId } from "../lib/deviceId";
import { api } from "../../convex/_generated/api";

export function QuizPage() {
  const event = useEvent();
  const QUESTIONS = event.questions;
  const [hasStarted, setHasStarted] = useState(false);
  const navigate = useNavigate();
  const { currentIndex, isSubmitting, error, selectAnswer } = useQuiz(event);
  const previousAnswers = useQuery(api.responses.mySubmission, {
    eventId: event.id,
    deviceId: getDeviceId()
  });

  const question = QUESTIONS[currentIndex];

  if (previousAnswers && !event.allowMultipleSubmissions) {
    return <Navigate to="results" replace />;
  }

  const handleSelect = async (answer: string) => {
    const result = await selectAnswer(answer);
    if (result.isComplete) {
      navigate("results", { state: { answers: result.answers } });
    }
  };

  if (!hasStarted) {
    return (
      <main className="relative min-h-screen overflow-hidden bg-brand-bg text-brand-text">
        <BrandBackground />
        <div className="relative mx-auto flex min-h-screen w-full max-w-[390px] flex-col items-center px-8 pb-10 pt-[68px]">
          <div className="w-full">
            <BrandLogo variant="full" className="w-[182px]" />
          </div>

          <div className="pointer-events-none absolute left-1/2 top-[372px] h-[304px] w-[304px] -translate-x-1/2 rounded-full border border-brand-primary/20" />
          <div className="pointer-events-none absolute left-1/2 top-[398px] h-[252px] w-[252px] -translate-x-1/2 rounded-full border border-brand-primary/20" />

          <section className="relative mt-[85px] text-center">
            <p className="text-[12px] font-bold uppercase tracking-[-0.24px] text-brand-primary">
              {event.name}
            </p>

            <h1 className="mt-8 text-[48px] font-extrabold uppercase leading-none tracking-[-0.96px] text-brand-text">
              {event.copy.welcomeTitle}
            </h1>

            <p className="mx-auto mt-8 max-w-[328px] text-[13px] font-semibold leading-[1.35] text-brand-muted">
              {event.copy.welcomeBody}
            </p>
          </section>

          <button
            type="button"
            onClick={() => setHasStarted(true)}
            className="mb-10 mt-auto inline-flex min-h-11 items-center justify-center bg-brand-primary px-8 py-4 text-[13px] font-semibold tracking-[0.02em] text-brand-text transition-colors hover:bg-brand-primary/90"
          >
            {event.copy.startLabel} →
          </button>
        </div>
      </main>
    );
  }

  const progressPercent = ((currentIndex + 1) / QUESTIONS.length) * 100;

  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-bg text-brand-text">
      <BrandBackground className="opacity-90" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[390px] flex-col px-6 pb-20 pt-4">
        <header className="flex items-start justify-between py-3">
          <BrandLogo className="w-10" />

          <p className="max-w-[106px] text-right text-[10px] font-bold tracking-[-0.2px] text-brand-muted">
            {event.name}
          </p>
        </header>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full pb-16">
            {question ? (
              <QuestionCard
                question={question}
                label={question.label}
                isSubmitting={isSubmitting}
                onSelect={handleSelect}
              />
            ) : null}
          </div>
        </div>

        {error ? (
          <p className="rounded border border-brand-primary/50 bg-brand-primary/10 px-4 py-3 text-sm text-white">
            {error}
          </p>
        ) : null}
      </div>

      <div className="fixed bottom-0 left-0 w-full bg-brand-bg px-6 py-4">
        <div className="mx-auto flex w-full max-w-[390px] items-center gap-4">
          <span className="text-[10px] font-bold text-brand-text">
            Question {currentIndex + 1} of {QUESTIONS.length}
          </span>

          <div className="relative h-[3px] w-full bg-brand-muted">
            <div
              className="h-[3px] bg-brand-primary transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {isSubmitting ? <span className="sr-only">Submitting</span> : null}
        </div>
      </div>
    </main>
  );
}
