import { useEvent } from "../events/eventContext";

interface BrandBackgroundProps {
  className?: string;
  variant?: "mobile" | "tv";
}

export function BrandBackground({
  className = "",
  variant = "mobile"
}: BrandBackgroundProps) {
  const { brand } = useEvent();

  return (
    <>
      <div
        className={[
          "pointer-events-none absolute inset-0",
          "bg-[linear-gradient(rgb(var(--color-primary)/0.12)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--color-primary)/0.12)_1px,transparent_1px)]",
          "bg-[size:50px_50px]",
          className
        ].join(" ")}
      />

      {brand.motif ? (
      <img
        src={brand.motif}
        alt=""
        aria-hidden="true"
        className={[
          "pointer-events-none absolute select-none opacity-15",
          variant === "tv"
            ? "-bottom-20 -left-24 w-[520px]"
            : "-bottom-24 right-[-84px] w-[333px]"
        ].join(" ")}
      />
      ) : null}
    </>
  );
}
