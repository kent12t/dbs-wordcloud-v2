import { useEvent } from "../events/eventContext";

interface BrandLogoProps {
  variant?: "full" | "mark";
  className?: string;
}

export function BrandLogo({ variant = "mark", className = "" }: BrandLogoProps) {
  const { brand } = useEvent();
  const image = variant === "full" ? brand.logo : brand.logoMark;

  return (
    <img
      src={image.src}
      alt={image.alt}
      className={["h-auto object-contain", className].join(" ")}
    />
  );
}
