import { EventConfig } from "../types";
import { dbsGfm2026 } from "./dbsGfm2026";

/** Every event this deployment can serve, keyed by id. */
export const EVENTS: Record<string, EventConfig> = {
  [dbsGfm2026.id]: dbsGfm2026
};

export const DEFAULT_EVENT_ID = dbsGfm2026.id;

export function getEvent(eventId: string): EventConfig | undefined {
  return Object.prototype.hasOwnProperty.call(EVENTS, eventId)
    ? EVENTS[eventId]
    : undefined;
}
