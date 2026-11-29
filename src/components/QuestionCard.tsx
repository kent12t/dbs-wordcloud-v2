import { useState } from "react";

import { QuizQuestion } from "../../shared/types";

interface QuestionCardProps {
  question: QuizQuestion;
  /** The answer given earlier, when someone steps back to this question. */
  selected?: string;
  isDisabled: boolean;
  onSelect: (answer: string) => void;
}

/** How long the chosen option stays highlighted before moving on. */
const CONFIRM_MS = 220;

export function QuestionCard({
  question,
  selected,
  isDisabled,
  onSelect,
}: QuestionCardProps) {
  const [pending, setPending] = useState<string | null>(null);
  const highlighted = pending ?? selected;

  const choose = (option: string) => {
    if (pending || isDisabled) return;
    setPending(option);
    window.setTimeout(() => {
      setPending(null);
      onSelect(option);
    }, CONFIRM_MS);
  };

  return (
    <section className="animate-rise motion-reduce:animate-none">
      <p className="text-sm font-bold text-brand-primary">{question.label}</p>
      <h2 className="mt-3 text-balance text-[28px] font-bold leading-[1.1] tracking-[-0.02em]">
        {question.prompt}
      </h2>

      <ul className="mt-8 space-y-2.5">
        {question.options.map((option) => {
          const isHighlighted = highlighted === option;
          return (
            <li key={option}>
              <button
                type="button"
                onClick={() => choose(option)}
                disabled={isDisabled}
                aria-pressed={isHighlighted}
                className={[
                  "flex min-h-14 w-full items-center justify-between gap-4 rounded-lg border px-5 text-left text-[17px] font-semibold",
                  "transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary",
                  "disabled:opacity-60",
                  isHighlighted
                    ? "border-brand-primary bg-brand-primary text-brand-on-primary"
                    : "border-brand-border bg-brand-surface active:border-brand-muted",
                ].join(" ")}
              >
                {option}
                <svg
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                  className={[
                    "h-5 w-5 shrink-0 transition-opacity",
                    isHighlighted ? "opacity-100" : "opacity-0",
                  ].join(" ")}
                >
                  <path
                    d="M4 10.5l4 4 8-9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
