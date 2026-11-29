import { MutationCtx } from "../_generated/server";

/** Insert a validated submission and bump each chosen option's tally. */
export async function recordSubmission(
  ctx: MutationCtx,
  eventId: string,
  deviceId: string,
  answers: string[],
): Promise<void> {
  await ctx.db.insert("submissions", { eventId, deviceId, answers });

  // Convex mutations are serializable transactions, so concurrent first votes
  // for the same option retry instead of inserting duplicate tally rows.
  for (const [questionIndex, option] of answers.entries()) {
    const tally = await ctx.db
      .query("tallies")
      .withIndex("by_event_question_option", (q) =>
        q
          .eq("eventId", eventId)
          .eq("questionIndex", questionIndex)
          .eq("option", option),
      )
      .unique();

    if (tally) {
      await ctx.db.patch(tally._id, { count: tally.count + 1 });
    } else {
      await ctx.db.insert("tallies", {
        eventId,
        questionIndex,
        option,
        count: 1,
      });
    }
  }
}
