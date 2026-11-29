import { ConvexError, v } from "convex/values";

import { mutation, query } from "./_generated/server";
import { recordSubmission } from "./lib/tallies";
import { getEvent } from "../shared/events";
import { EventConfig, WordCount } from "../shared/types";

const DEVICE_ID_PATTERN = /^[A-Za-z0-9-]{8,64}$/;

function requireEvent(eventId: string): EventConfig {
  const event = getEvent(eventId);
  if (!event) {
    throw new ConvexError("Unknown event.");
  }
  return event;
}

export const submit = mutation({
  args: {
    eventId: v.string(),
    deviceId: v.string(),
    answers: v.array(v.string()),
  },
  returns: v.union(v.literal("accepted"), v.literal("duplicate")),
  handler: async (ctx, { eventId, deviceId, answers }) => {
    const event = requireEvent(eventId);

    if (!DEVICE_ID_PATTERN.test(deviceId)) {
      throw new ConvexError("Invalid device id.");
    }

    if (answers.length !== event.questions.length) {
      throw new ConvexError(
        `Expected ${event.questions.length} answers, got ${answers.length}.`,
      );
    }

    answers.forEach((answer, index) => {
      if (!event.questions[index].options.includes(answer)) {
        throw new ConvexError(`Invalid answer for question ${index + 1}.`);
      }
    });

    if (!event.allowMultipleSubmissions) {
      const existing = await ctx.db
        .query("submissions")
        .withIndex("by_event_device", (q) =>
          q.eq("eventId", eventId).eq("deviceId", deviceId),
        )
        .first();
      if (existing) {
        return "duplicate" as const;
      }
    }

    await recordSubmission(ctx, eventId, deviceId, answers);
    return "accepted" as const;
  },
});

/** Vote counts per word across all questions, highest first. */
export const wordCloud = query({
  args: { eventId: v.string() },
  returns: v.array(v.object({ text: v.string(), count: v.number() })),
  handler: async (ctx, { eventId }): Promise<WordCount[]> => {
    const tallies = await ctx.db
      .query("tallies")
      .withIndex("by_event_question_option", (q) => q.eq("eventId", eventId))
      .collect();

    const counts = new Map<string, number>();
    for (const tally of tallies) {
      counts.set(tally.option, (counts.get(tally.option) ?? 0) + tally.count);
    }

    return [...counts.entries()]
      .map(([text, count]) => ({ text, count }))
      .sort((a, b) => b.count - a.count || a.text.localeCompare(b.text));
  },
});

/** The answers this device submitted for the event, if any. */
export const mySubmission = query({
  args: { eventId: v.string(), deviceId: v.string() },
  returns: v.union(v.array(v.string()), v.null()),
  handler: async (ctx, { eventId, deviceId }) => {
    const submissions = await ctx.db
      .query("submissions")
      .withIndex("by_event_device", (q) =>
        q.eq("eventId", eventId).eq("deviceId", deviceId),
      )
      .order("desc")
      .first();
    return submissions?.answers ?? null;
  },
});

/** Total responses plus per-question option counts, for results pages. */
export const stats = query({
  args: { eventId: v.string() },
  returns: v.object({
    totalResponses: v.number(),
    tallies: v.array(
      v.object({
        questionIndex: v.number(),
        option: v.string(),
        count: v.number(),
      }),
    ),
  }),
  handler: async (ctx, { eventId }) => {
    const rows = await ctx.db
      .query("tallies")
      .withIndex("by_event_question_option", (q) => q.eq("eventId", eventId))
      .collect();

    const tallies = rows.map(({ questionIndex, option, count }) => ({
      questionIndex,
      option,
      count,
    }));
    // Every submission answers question 0 exactly once.
    const totalResponses = tallies
      .filter((tally) => tally.questionIndex === 0)
      .reduce((sum, tally) => sum + tally.count, 0);

    return { totalResponses, tallies };
  },
});
