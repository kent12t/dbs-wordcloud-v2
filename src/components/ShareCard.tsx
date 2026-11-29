import { BrandLogo } from "./BrandLogo";
import { useEvent } from "../events/eventContext";

interface ShareCardProps {
  answers: string[];
}

export function ShareCard({ answers }: ShareCardProps) {
  const { name, questions, copy } = useEvent();
  return (
    <section className="relative overflow-hidden border border-brand-muted/60 bg-brand-bg p-4">
      <BrandLogo variant="full" className="w-[182px]" />

      <p className="mt-8 text-center text-[12px] font-bold tracking-[-0.24px] text-brand-primary">
        {name}
      </p>

      <h2 className="mt-2 text-center text-[28px] font-extrabold leading-none tracking-[-0.56px] text-brand-text">
        What's On My Mind
      </h2>

      <ul className="mt-6 grid grid-cols-2 gap-2">
        {questions.map((question, index) => (
          <li
            key={question.id}
            className="rounded-[4px] border-l-2 border-brand-muted bg-white/5 px-2 py-1"
          >
            <p className="text-[10px] font-bold tracking-[-0.2px] text-brand-primary">
              {question.label}
            </p>

            <p className="text-[16px] leading-tight text-brand-text">
              {answers[index] ?? "No answer"}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-center text-[13px] font-extrabold uppercase tracking-[-0.26px] text-brand-primary">
        {copy.resultCta?.label}
      </p>
    </section>
  );
}
