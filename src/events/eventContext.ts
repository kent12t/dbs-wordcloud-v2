import { createContext, useContext } from "react";

import { EventConfig } from "../../shared/types";

export const EventContext = createContext<EventConfig | null>(null);

/** The event for the current route. Only valid under <EventLayout>. */
export function useEvent(): EventConfig {
  const event = useContext(EventContext);
  if (!event) {
    throw new Error("useEvent must be used inside <EventLayout>.");
  }
  return event;
}
