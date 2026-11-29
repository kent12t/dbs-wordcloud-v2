import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  /** One row per completed quiz, kept for auditing and export. */
  submissions: defineTable({
    eventId: v.string(),
    deviceId: v.string(),
    answers: v.array(v.string()),
  }).index("by_event_device", ["eventId", "deviceId"]),

  /**
   * Running vote totals, one row per (event, question, option). Reads stay
   * tiny (one row per option) however many people vote.
   */
  tallies: defineTable({
    eventId: v.string(),
    questionIndex: v.number(),
    option: v.string(),
    count: v.number(),
  }).index("by_event_question_option", ["eventId", "questionIndex", "option"]),
});
