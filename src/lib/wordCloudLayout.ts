import { WordCount } from "../../shared/types";

export interface TextSize {
  width: number;
  height: number;
}

export interface PlacedWord extends WordCount {
  /** 0 for the most-voted word. */
  rank: number;
  /** Centre of the word, in px from the container's top-left. */
  x: number;
  y: number;
  fontSize: number;
  width: number;
  height: number;
}

export interface LayoutOptions {
  words: WordCount[];
  width: number;
  height: number;
  measure: (text: string, fontSize: number) => TextSize;
  /** Font size for the least-voted word, before shrink-to-fit. */
  minFontSize: number;
  /** Font size for the most-voted word, before shrink-to-fit. */
  maxFontSize: number;
  /** Last layout; words try to keep their old centres so the cloud is calm. */
  previous?: PlacedWord[];
}

const SHRINK_FACTOR = 0.92;
/** Words can realistically cover about this share of the box. */
const MAX_FILL = 0.42;
const MAX_ATTEMPTS = 14;
const EDGE_MARGIN = 4;

function overlaps(
  a: { x: number; y: number; width: number; height: number },
  b: { x: number; y: number; width: number; height: number },
  padX: number,
  padY: number,
): boolean {
  return (
    Math.abs(a.x - b.x) * 2 < a.width + b.width + padX * 2 &&
    Math.abs(a.y - b.y) * 2 < a.height + b.height + padY * 2
  );
}

/**
 * Size words by vote share and pack them without overlap, spiralling out from
 * the centre (an Archimedean spiral stretched to the container's aspect
 * ratio). If any word can't fit, everything shrinks and the layout retries,
 * so no word is silently dropped.
 */
export function layoutWordCloud({
  words,
  width,
  height,
  measure,
  minFontSize,
  maxFontSize,
  previous = [],
}: LayoutOptions): PlacedWord[] {
  if (!words.length || width < 20 || height < 20) return [];

  const sorted = [...words].sort(
    (a, b) => b.count - a.count || a.text.localeCompare(b.text),
  );
  const maxCount = sorted[0].count || 1;
  const minCount = sorted[sorted.length - 1].count;
  const previousCentres = new Map(previous.map((w) => [w.text, w]));

  const cx = width / 2;
  const cy = height / 2;
  const aspect = width / height;
  const maxRadius = Math.hypot(width, height) / 2;

  // When every count is equal, size everything as mid-weight, not max.
  const baseSizes = sorted.map((word) => {
    const share =
      maxCount === minCount
        ? 0.5
        : (word.count - minCount) / (maxCount - minCount);
    return minFontSize + share * (maxFontSize - minFontSize);
  });

  // Start from a scale where the text area roughly fits, then shrink as needed.
  const textArea = sorted.reduce((sum, word, i) => {
    const size = measure(word.text, baseSizes[i]);
    return sum + size.width * size.height;
  }, 0);
  const startScale = Math.min(
    1,
    Math.sqrt((MAX_FILL * width * height) / textArea),
  );

  let best: PlacedWord[] = [];

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const scale = startScale * SHRINK_FACTOR ** attempt;
    const placed: PlacedWord[] = [];

    for (const [rank, word] of sorted.entries()) {
      const fontSize = baseSizes[rank] * scale;
      const size = measure(word.text, fontSize);
      // Wider gaps sideways so neighbours don't read as one phrase.
      const padX = Math.max(6, fontSize * 0.2);
      const padY = Math.max(2, fontSize * 0.04);

      const fits = (x: number, y: number) =>
        x - size.width / 2 >= EDGE_MARGIN &&
        x + size.width / 2 <= width - EDGE_MARGIN &&
        y - size.height / 2 >= EDGE_MARGIN &&
        y + size.height / 2 <= height - EDGE_MARGIN &&
        !placed.some((other) => overlaps({ x, y, ...size }, other, padX, padY));

      let spot: { x: number; y: number } | null = null;

      const old = previousCentres.get(word.text);
      if (old && fits(old.x, old.y)) {
        spot = old;
      } else {
        // Step ~6px along the spiral; arms are ~8px apart.
        for (let t = 0, r = 0; r <= maxRadius;) {
          const x = cx + r * Math.cos(t) * Math.sqrt(aspect);
          const y = cy + (r * Math.sin(t)) / Math.sqrt(aspect);
          if (fits(x, y)) {
            spot = { x, y };
            break;
          }
          const dt = r < 6 ? 0.5 : 6 / r;
          t += dt;
          r = (8 * t) / (2 * Math.PI);
        }
      }

      if (!spot) break;
      placed.push({ ...word, rank, x: spot.x, y: spot.y, fontSize, ...size });
    }

    if (placed.length > best.length) best = placed;
    if (placed.length === sorted.length) return placed;
  }

  return best;
}
