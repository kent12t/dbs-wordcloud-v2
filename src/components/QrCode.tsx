import { useEffect, useState } from "react";
import QRCode from "qrcode";

interface QrCodeProps {
  value: string;
  className?: string;
}

/** QR code rendered locally, so the TV doesn't depend on a third-party API. */
export function QrCode({ value, className = "" }: QrCodeProps) {
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let isCancelled = false;
    QRCode.toString(value, {
      type: "svg",
      margin: 0,
      errorCorrectionLevel: "M",
    })
      .then((markup) => {
        if (!isCancelled) setSvg(markup);
      })
      .catch(() => {
        if (!isCancelled) setSvg("");
      });
    return () => {
      isCancelled = true;
    };
  }, [value]);

  return (
    <div
      role="img"
      aria-label={`QR code for ${value}`}
      className={[
        "bg-white p-[6%] [&_svg]:h-full [&_svg]:w-full",
        className,
      ].join(" ")}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
