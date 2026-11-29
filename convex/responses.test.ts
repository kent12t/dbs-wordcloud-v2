import { convexTest } from "convex-test";
import { describe, expect, test } from "vitest";

import { api, internal } from "./_generated/api";
import schema from "./schema";
import { modules } from "./test.setup";
import { dbsGfm2026 } from "../shared/events/dbsGfm2026";

const EVENT_ID = dbsGfm2026.id;
const VALID_ANSWERS = dbsGfm2026.questions.map((q) => q.options[0]);

function setup() {
  return convexTest(schema, modules);
}

describe("submit", () => {
  test("accepts a valid submission and updates the word cloud", async () => {
    const t = setup();
    const status = await t.mutation(api.responses.submit, {
      eventId: EVENT_ID,
      deviceId: "device-0001",
      answers: VALID_ANSWERS,
    });
    expect(status).toBe("accepted");

    const words = await t.query(api.responses.wordCloud, { eventId: EVENT_ID });
    expect(words).toHaveLength(5);
    expect(words.every((word) => word.count === 1)).toBe(true);
  });

  test("aggregates votes across devices, highest first", async () => {
    const t = setup();
    const alt = dbsGfm2026.questions.map((q) => q.options[1]);
    await t.mutation(api.responses.submit, {
      eventId: EVENT_ID,
      deviceId: "device-0001",
      answers: VALID_ANSWERS,
    });
    await t.mutation(api.responses.submit, {
      eventId: EVENT_ID,
      deviceId: "device-0002",
      answers: [VALID_ANSWERS[0], ...alt.slice(1)],
    });

    const words = await t.query(api.responses.wordCloud, { eventId: EVENT_ID });
    expect(words[0]).toEqual({ text: VALID_ANSWERS[0], count: 2 });
    expect(words).toHaveLength(9);
  });

  test("ignores repeat submissions from the same device", async () => {
    const t = setup();
    const args = {
      eventId: EVENT_ID,
      deviceId: "device-0001",
      answers: VALID_ANSWERS,
    };
    await t.mutation(api.responses.submit, args);
    expect(await t.mutation(api.responses.submit, args)).toBe("duplicate");

    const words = await t.query(api.responses.wordCloud, { eventId: EVENT_ID });
    expect(words[0].count).toBe(1);
  });

  test.each([
    ["too few answers", VALID_ANSWERS.slice(0, 4)],
    ["an option from another question", ["China", ...VALID_ANSWERS.slice(1)]],
    ["an unknown option", ["Nope", ...VALID_ANSWERS.slice(1)]],
  ])("rejects %s", async (_label, answers) => {
    const t = setup();
    await expect(
      t.mutation(api.responses.submit, {
        eventId: EVENT_ID,
        deviceId: "device-0001",
        answers,
      }),
    ).rejects.toThrow();
  });

  test("rejects unknown events and malformed device ids", async () => {
    const t = setup();
    await expect(
      t.mutation(api.responses.submit, {
        eventId: "nope",
        deviceId: "device-0001",
        answers: VALID_ANSWERS,
      }),
    ).rejects.toThrow("Unknown event");
    await expect(
      t.mutation(api.responses.submit, {
        eventId: EVENT_ID,
        deviceId: "x",
        answers: VALID_ANSWERS,
      }),
    ).rejects.toThrow("Invalid device id");
  });
});

describe("mySubmission", () => {
  test("returns this device's answers, or null", async () => {
    const t = setup();
    const args = { eventId: EVENT_ID, deviceId: "device-0001" };
    expect(await t.query(api.responses.mySubmission, args)).toBeNull();

    await t.mutation(api.responses.submit, { ...args, answers: VALID_ANSWERS });
    expect(await t.query(api.responses.mySubmission, args)).toEqual(
      VALID_ANSWERS,
    );
  });
});

describe("resetEvent", () => {
  test("clears tallies and submissions for one event only", async () => {
    const t = setup();
    await t.mutation(api.responses.submit, {
      eventId: EVENT_ID,
      deviceId: "device-0001",
      answers: VALID_ANSWERS,
    });
    await t.mutation(internal.admin.resetEvent, { eventId: EVENT_ID });

    expect(
      await t.query(api.responses.wordCloud, { eventId: EVENT_ID }),
    ).toEqual([]);
    expect(
      await t.query(api.responses.mySubmission, {
        eventId: EVENT_ID,
        deviceId: "device-0001",
      }),
    ).toBeNull();
  });
});

describe("simulateVotes", () => {
  test("refuses live events unless forced", async () => {
    const t = setup();
    await expect(
      t.mutation(internal.admin.simulateVotes, { eventId: EVENT_ID, count: 1 }),
    ).rejects.toThrow("Refusing");
  });

  test("adds valid fake votes to demo events", async () => {
    const t = setup();
    await t.mutation(internal.admin.simulateVotes, {
      eventId: "demo",
      count: 1,
    });
    const words = await t.query(api.responses.wordCloud, { eventId: "demo" });
    expect(words.reduce((sum, word) => sum + word.count, 0)).toBe(5);
  });
});

describe("events", () => {
  test("allow repeat votes when configured", async () => {
    const t = setup();
    const answers = (await import("../shared/events/demo")).demo.questions.map(
      (q) => q.options[0],
    );
    const args = { eventId: "demo", deviceId: "device-0001", answers };
    await t.mutation(api.responses.submit, args);
    expect(await t.mutation(api.responses.submit, args)).toBe("accepted");
  });
});

describe("stats", () => {
  test("counts responses and per-question tallies", async () => {
    const t = setup();
    for (const deviceId of ["device-0001", "device-0002"]) {
      await t.mutation(api.responses.submit, {
        eventId: EVENT_ID,
        deviceId,
        answers: VALID_ANSWERS,
      });
    }
    const stats = await t.query(api.responses.stats, { eventId: EVENT_ID });
    expect(stats.totalResponses).toBe(2);
    expect(stats.tallies).toContainEqual({
      questionIndex: 3,
      option: VALID_ANSWERS[3],
      count: 2,
    });
  });
});
