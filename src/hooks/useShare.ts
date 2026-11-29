import { useState } from "react";

type ShareState = "idle" | "copied";

/** Native share sheet where available, otherwise copy the link. */
export function useShare(data: { title: string; text: string; url: string }) {
  const [state, setState] = useState<ShareState>("idle");

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share(data);
      } catch {
        // Dismissing the share sheet is not an error.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(data.url);
      setState("copied");
      window.setTimeout(() => setState("idle"), 2000);
    } catch {
      window.prompt("Copy this link", data.url);
    }
  };

  return { share, isCopied: state === "copied" };
}
