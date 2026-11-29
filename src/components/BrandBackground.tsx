import { useEvent } from "../events/eventContext";

interface BrandBackgroundProps {
  variant?: "phone" | "tv";
}

/** Faint brand-tinted grid that fades out from the centre, plus the motif. */
export function BrandBackground({ variant = "phone" }: BrandBackgroundProps) {
  const { brand } = useEvent();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      <div
        className={[
          "absolute inset-0",
          "bg-[linear-gradient(rgb(var(--color-primary)/0.09)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--color-primary)/0.09)_1px,transparent_1px)]",
          "[mask-image:radial-gradient(ellipse_at_50%_40%,black_20%,transparent_75%)]",
          variant === "tv" ? "bg-[size:4vw_4vw]" : "bg-[size:44px_44px]",
        ].join(" ")}
      />
      {brand.motif ? (
        <img
          src={brand.motif}
          alt=""
          className={[
            variant === "tv"
              ? "absolute select-none opacity-[0.04]"
              : "absolute select-none opacity-[0.07]",
            variant === "tv"
              ? "-bottom-[12vh] -left-[6vw] w-[30vw]"
              : "-bottom-28 -right-24 w-[340px]",
          ].join(" ")}
        />
      ) : null}
    </div>
  );
}
