import { describe, expect, test } from "vitest";

import { layoutWordCloud, PlacedWord } from "./wordCloudLayout";

// Fixed-width font stand-in: 0.6em per character, 1em tall.
const measure = (text: string, fontSize: number) => ({
  width: text.length * fontSize * 0.6,
  height: fontSize,
});

const words = [
  { text: "Volatile", count: 12 },
  { text: "Elevated", count: 8 },
  { text: "India", count: 8 },
  { text: "ASEAN", count: 5 },
  { text: "Partly sunny", count: 3 },
  { text: "Uncertain", count: 1 },
];

function overlap(a: PlacedWord, b: PlacedWord) {
  return (
    Math.abs(a.x - b.x) * 2 < a.width + b.width &&
    Math.abs(a.y - b.y) * 2 < a.height + b.height
  );
}

describe("layoutWordCloud", () => {
  const base = {
    words,
    width: 800,
    height: 450,
    measure,
    minFontSize: 14,
    maxFontSize: 120,
  };

  test("places every word inside the box without overlap", () => {
    const placed = layoutWordCloud(base);
    expect(placed).toHaveLength(words.length);
    for (const [i, a] of placed.entries()) {
      expect(a.x - a.width / 2).toBeGreaterThanOrEqual(0);
      expect(a.x + a.width / 2).toBeLessThanOrEqual(800);
      for (const b of placed.slice(i + 1)) expect(overlap(a, b)).toBe(false);
    }
  });

  test("puts the top word first and largest", () => {
    const placed = layoutWordCloud(base);
    expect(placed[0]).toMatchObject({ text: "Volatile", rank: 0 });
    expect(Math.max(...placed.map((w) => w.fontSize))).toBe(placed[0].fontSize);
  });

  test("shrinks to fit rather than dropping words", () => {
    const many = Array.from({ length: 25 }, (_, i) => ({
      text: `Word number ${i}`,
      count: 25 - i,
    }));
    const placed = layoutWordCloud({
      ...base,
      words: many,
      width: 360,
      height: 300,
    });
    expect(placed).toHaveLength(25);
  });

  test("keeps existing words in place when a small vote lands", () => {
    const first = layoutWordCloud(base);
    const next = layoutWordCloud({
      ...base,
      words: [...words.slice(0, 5), { text: "Uncertain", count: 2 }],
      previous: first,
    });
    const moved = next.filter((w) => {
      const old = first.find((o) => o.text === w.text)!;
      return Math.hypot(old.x - w.x, old.y - w.y) > 1;
    });
    expect(moved.length).toBeLessThanOrEqual(1);
  });

  test("returns nothing for an empty cloud or a collapsed box", () => {
    expect(layoutWordCloud({ ...base, words: [] })).toEqual([]);
    expect(layoutWordCloud({ ...base, width: 0 })).toEqual([]);
  });
});
