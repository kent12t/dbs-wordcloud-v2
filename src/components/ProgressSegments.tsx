interface ProgressSegmentsProps {
  total: number;
  /** Number of segments filled. */
  completed: number;
}

export function ProgressSegments({ total, completed }: ProgressSegmentsProps) {
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={completed}
      aria-label={`Question ${Math.min(completed + 1, total)} of ${total}`}
      className="flex gap-1.5"
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={[
            "h-1 flex-1 rounded-full transition-colors duration-300",
            i < completed ? "bg-brand-primary" : "bg-brand-border",
          ].join(" ")}
        />
      ))}
    </div>
  );
}
