import { QuizQuestion } from "../../shared/types";

interface Tally {
  questionIndex: number;
  option: string;
  count: number;
}

interface AnswerSummaryProps {
  questions: QuizQuestion[];
  answers: string[];
  tallies: Tally[];
  totalResponses: number;
}

/** Each of the person's answers, with the share of the room who agreed. */
export function AnswerSummary({
  questions,
  answers,
  tallies,
  totalResponses,
}: AnswerSummaryProps) {
  return (
    <ul className="divide-y divide-brand-border border-y border-brand-border">
      {questions.map((question, index) => {
        const answer = answers[index];
        const count =
          tallies.find((t) => t.questionIndex === index && t.option === answer)
            ?.count ?? 0;
        const percent = totalResponses
          ? Math.round((count / totalResponses) * 100)
          : 0;

        return (
          <li key={question.id} className="py-4">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="text-sm text-brand-muted">{question.label}</p>
                <p className="mt-0.5 text-[17px] font-semibold">{answer}</p>
              </div>
              <p className="shrink-0 text-sm text-brand-muted">
                <span className="font-bold text-brand-text">{percent}%</span>{" "}
                agree
              </p>
            </div>
            <div className="mt-3 h-1 rounded-full bg-brand-border">
              <div
                className="h-1 rounded-full bg-brand-primary transition-[width] duration-700"
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
