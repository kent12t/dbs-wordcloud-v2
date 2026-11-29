import { useState } from "react";
import { useQuery } from "convex/react";
import { Navigate, useNavigate } from "react-router-dom";

import { BrandLogo } from "../components/BrandLogo";
import { PhoneShell } from "../components/PhoneShell";
import { ProgressSegments } from "../components/ProgressSegments";
import { QuestionCard } from "../components/QuestionCard";
import { useEvent } from "../events/eventContext";
import { useQuiz } from "../hooks/useQuiz";
import { getDeviceId } from "../lib/deviceId";
import { api } from "../../convex/_generated/api";

const primaryButton =
  "flex min-h-14 w-full items-center justify-center rounded-lg bg-brand-primary px-6 text-[17px] font-bold text-brand-on-primary transition-opacity active:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-text disabled:opacity-60";

export function QuizPage() {
  const event = useEvent();
  const navigate = useNavigate();
  const [hasStarted, setHasStarted] = useState(false);
  const quiz = useQuiz(event);
  const previousAnswers = useQuery(api.responses.mySubmission, {
    eventId: event.id,
    deviceId: getDeviceId(),
  });

  if (
    previousAnswers &&
    !event.allowMultipleSubmissions &&
    quiz.status !== "done"
  ) {
    return <Navigate to="results" replace />;
  }

  const handleSelect = async (answer: string) => {
    const submitted = await quiz.selectAnswer(answer);
    if (submitted) navigate("results", { state: { answers: submitted } });
  };

  if (!hasStarted) {
    return (
      <PhoneShell
        header={<BrandLogo variant="full" className="h-11 w-auto self-start" />}
        footer={
          <div className="space-y-3 pt-8">
            <button
              type="button"
              onClick={() => setHasStarted(true)}
              className={primaryButton}
            >
              {event.copy.startLabel}
            </button>
            <p className="text-center text-sm text-brand-muted">
              {event.questions.length} quick questions, about a minute
            </p>
          </div>
        }
      >
        <div className="mt-auto animate-rise pt-16 motion-reduce:animate-none">
          <p className="text-sm font-bold text-brand-primary">{event.name}</p>
          <h1 className="mt-4 text-balance text-[46px] font-extrabold leading-[0.98] tracking-[-0.035em]">
            {event.copy.welcomeTitle}
          </h1>
          <p className="mt-5 text-pretty text-base leading-relaxed text-brand-muted">
            {event.copy.welcomeBody}
          </p>
        </div>
      </PhoneShell>
    );
  }

  const question = event.questions[quiz.currentIndex];
  const isSending = quiz.status === "submitting";

  return (
    <PhoneShell
      header={
        <header className="space-y-4">
          <div className="flex h-10 items-center justify-between">
            <button
              type="button"
              onClick={quiz.goBack}
              disabled={quiz.currentIndex === 0 || isSending}
              className="-ml-2 flex items-center gap-1 rounded-md px-2 py-2 text-[15px] font-semibold text-brand-muted transition-opacity disabled:invisible focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
                <path
                  d="M12.5 4.5L7 10l5.5 5.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back
            </button>
            <p className="text-[15px] text-brand-muted">
              <span className="font-bold text-brand-text">
                {quiz.currentIndex + 1}
              </span>{" "}
              of {event.questions.length}
            </p>
          </div>
          <ProgressSegments
            total={event.questions.length}
            completed={quiz.currentIndex}
          />
        </header>
      }
      footer={
        quiz.status === "error" ? (
          <div role="alert" className="space-y-3 pt-6">
            <p className="text-[15px] text-brand-text">{quiz.error}</p>
            <button
              type="button"
              onClick={async () => {
                const submitted = await quiz.retry();
                if (submitted)
                  navigate("results", { state: { answers: submitted } });
              }}
              className={primaryButton}
            >
              Try again
            </button>
          </div>
        ) : isSending ? (
          <p
            role="status"
            className="pt-6 text-center text-[15px] text-brand-muted"
          >
            Sending your answers…
          </p>
        ) : null
      }
    >
      <div className="pt-10">
        <QuestionCard
          key={question.id}
          question={question}
          selected={quiz.answers[quiz.currentIndex]}
          isDisabled={isSending}
          onSelect={handleSelect}
        />
      </div>
    </PhoneShell>
  );
}
