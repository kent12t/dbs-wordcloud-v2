import { describe, expect, test } from "vitest";

import { EVENTS } from "./index";

const HEX = /^#[0-9A-Fa-f]{6}$/;

describe.each(Object.values(EVENTS))("event $id", (event) => {
  test("has a URL-safe id", () => {
    expect(event.id).toMatch(/^[a-z0-9-]+$/);
  });

  test("has questions with unique ids and at least two unique options", () => {
    expect(event.questions.length).toBeGreaterThan(0);
    expect(new Set(event.questions.map((q) => q.id)).size).toBe(
      event.questions.length,
    );
    for (const question of event.questions) {
      expect(question.options.length).toBeGreaterThanOrEqual(2);
      expect(new Set(question.options).size).toBe(question.options.length);
    }
  });

  test("uses #RRGGBB theme colours", () => {
    for (const color of Object.values(event.brand.colors)) {
      expect(color).toMatch(HEX);
    }
  });

  test("references assets under its own public folder", () => {
    const paths = [event.brand.logo.src, event.brand.logoMark.src];
    if (event.brand.motif) paths.push(event.brand.motif);
    for (const path of paths) {
      expect(path.startsWith(`/events/${event.id}/`)).toBe(true);
    }
  });
});
