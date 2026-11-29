import { EventConfig } from "../types";
import { dbsGfm2026 } from "./dbsGfm2026";
import { demo } from "./demo";

/**
 * Every event this deployment serves, keyed by id. To add a client, create a
 * config file next to this one, put its assets in public/events/<id>/, and
 * register it here.
 */
export const EVENTS: Record<string, EventConfig> = Object.fromEntries(
  [dbsGfm2026, demo].map((event) => [event.id, event]),
);

/** Where "/" sends people; override per deployment with VITE_DEFAULT_EVENT. */
export const DEFAULT_EVENT_ID = dbsGfm2026.id;

export function getEvent(eventId: string): EventConfig | undefined {
  return Object.prototype.hasOwnProperty.call(EVENTS, eventId)
    ? EVENTS[eventId]
    : undefined;
}
