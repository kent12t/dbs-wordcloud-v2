import { ConvexError, v } from "convex/values";

import { internal } from "./_generated/api";
import { internalMutation } from "./_generated/server";
import { recordSubmission } from "./lib/tallies";
import { getEvent } from "../shared/events";

const BATCH_SIZE = 500;

/**
 * Clear all responses for an event, e.g. after a rehearsal. CLI only:
 *   npx convex run admin:resetEvent '{"eventId":"dbs-gfm-2026"}'
 */
export const resetEvent = internalMutation({
  args: { eventId: v.string() },
  returns: v.null(),
  handler: async (ctx, { eventId }) => {
    const tallies = await ctx.db
      .query("tallies")
      .withIndex("by_event_question_option", (q) => q.eq("eventId", eventId))
      .collect();
    for (const tally of tallies) {
      await ctx.db.delete(tally._id);
    }

    const submissions = await ctx.db
      .query("submissions")
      .withIndex("by_event_device", (q) => q.eq("eventId", eventId))
      .take(BATCH_SIZE);
    for (const submission of submissions) {
      await ctx.db.delete(submission._id);
    }

    // Large events are cleared in batches to stay within transaction limits.
    if (submissions.length === BATCH_SIZE) {
      await ctx.scheduler.runAfter(0, internal.admin.resetEvent, { eventId });
    }
    return null;
  },
});

/** Pick an index, favouring earlier options so the cloud has clear winners. */
function pickWeighted(optionCount: number, skew: number): number {
  const weights = Array.from(
    { length: optionCount },
    (_, i) => 1 / (i + 1) ** skew,
  );
  const total = weights.reduce((sum, w) => sum + w, 0);
  let roll = Math.random() * total;
  for (const [index, weight] of weights.entries()) {
    roll -= weight;
    if (roll <= 0) return index;
  }
  return optionCount - 1;
}

/**
 * Drip fake votes into an event so a TV fills up live during a pitch.
 * Only runs on events that allow repeat votes, unless `force` is set:
 *   npx convex run admin:simulateVotes '{"eventId":"demo","count":60}'
 */
export const simulateVotes = internalMutation({
  args: {
    eventId: v.string(),
    count: v.number(),
    intervalMs: v.optional(v.number()),
    force: v.optional(v.boolean()),
  },
  returns: v.null(),
  handler: async (ctx, { eventId, count, intervalMs = 700, force = false }) => {
    const event = getEvent(eventId);
    if (!event) throw new ConvexError("Unknown event.");
    if (!event.allowMultipleSubmissions && !force) {
      throw new ConvexError(
        "Refusing to add fake votes to a live event. Pass force: true to override.",
      );
    }
    if (count <= 0) return null;

    const answers = event.questions.map(
      (question) =>
        question.options[pickWeighted(question.options.length, 0.9)],
    );
    await recordSubmission(ctx, eventId, `sim-${crypto.randomUUID()}`, answers);

    if (count > 1) {
      await ctx.scheduler.runAfter(intervalMs, internal.admin.simulateVotes, {
        eventId,
        count: count - 1,
        intervalMs,
        force,
      });
    }
    return null;
  },
});
