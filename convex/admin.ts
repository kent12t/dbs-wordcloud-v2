import { v } from "convex/values";

import { internal } from "./_generated/api";
import { internalMutation } from "./_generated/server";

const BATCH_SIZE = 500;

/**
 * Clear all responses for an event, e.g. after a rehearsal. Internal only:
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
  }
});
