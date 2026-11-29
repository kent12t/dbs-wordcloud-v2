import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { layoutWordCloud, PlacedWord, TextSize } from "../lib/wordCloudLayout";
import { WordCount } from "../../shared/types";

interface WordCloudProps {
  words: WordCount[];
  /** Shown while nobody has voted yet. */
  emptyMessage: string;
  /** Largest word's font size as a share of the box height. */
  maxFontRatio?: number;
  className?: string;
}

const FONT_WEIGHT = 800;
const MIN_FONT_RATIO = 0.05;

let measureContext: CanvasRenderingContext2D | null = null;

function measureWith(fontFamily: string) {
  measureContext ??= document.createElement("canvas").getContext("2d");
  return (text: string, fontSize: number): TextSize => {
    if (!measureContext)
      return { width: text.length * fontSize * 0.6, height: fontSize };
    measureContext.font = `${FONT_WEIGHT} ${fontSize}px ${fontFamily}`;
    return {
      width: measureContext.measureText(text).width,
      height: fontSize * 1.08,
    };
  };
}

function wordColor(rank: number): string {
  if (rank === 0) return "rgb(var(--color-primary))";
  const alpha = Math.max(0.5, 1 - rank * 0.06);
  return `rgb(var(--color-text) / ${alpha})`;
}

interface LayoutState {
  key: string;
  placed: PlacedWord[];
}

export function WordCloud({
  words,
  emptyMessage,
  maxFontRatio = 0.24,
  className = "",
}: WordCloudProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [fontFamily, setFontFamily] = useState<string | null>(null);
  const [layout, setLayout] = useState<LayoutState>({ key: "", placed: [] });

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({
        w: Math.floor(entry.contentRect.width),
        h: Math.floor(entry.contentRect.height),
      });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Measure with the brand font once it has loaded; fallback-font widths cause
  // overlaps when the real font swaps in.
  useEffect(() => {
    let isCancelled = false;
    const family =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-sans")
        .trim() || "system-ui, sans-serif";
    const markReady = () => {
      if (!isCancelled) setFontFamily(family);
    };
    document.fonts
      .load(`${FONT_WEIGHT} 32px ${family}`)
      .then(markReady, markReady);
    return () => {
      isCancelled = true;
    };
  }, []);

  // Re-layout during render when inputs change, seeding from the previous
  // layout so existing words hold their positions.
  const key = fontFamily
    ? `${size.w}x${size.h}|${fontFamily}|${words.map((w) => `${w.text}:${w.count}`).join(",")}`
    : "";
  if (key !== layout.key) {
    const placed = fontFamily
      ? layoutWordCloud({
          words,
          width: size.w,
          height: size.h,
          measure: measureWith(fontFamily),
          minFontSize: Math.max(12, size.h * MIN_FONT_RATIO),
          maxFontSize: size.h * maxFontRatio,
          previous: layout.placed,
        })
      : [];
    setLayout({ key, placed });
  }

  return (
    <div
      ref={containerRef}
      className={["relative h-full w-full overflow-hidden", className].join(
        " ",
      )}
      aria-label={words.map((w) => `${w.text}, ${w.count} votes`).join("; ")}
      role="img"
    >
      {words.length === 0 ? (
        <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-[1.1em] text-brand-muted">
          {emptyMessage}
        </p>
      ) : null}

      {layout.placed.map((word) => (
        <span
          key={word.text}
          aria-hidden="true"
          className="absolute whitespace-nowrap font-extrabold leading-none tracking-[-0.02em] transition-[left,top,font-size,color] duration-700 ease-out motion-reduce:transition-none"
          style={{
            left: word.x,
            top: word.y,
            fontSize: word.fontSize,
            color: wordColor(word.rank),
            transform: "translate(-50%, -50%)",
          }}
        >
          <span className="inline-block animate-appear motion-reduce:animate-none">
            {/* Remounts when the count changes, replaying the pulse. */}
            <span
              key={word.count}
              className="inline-block animate-bump motion-reduce:animate-none"
            >
              {word.text}
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
