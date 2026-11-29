import { useLayoutEffect } from "react";
import { Outlet, useParams } from "react-router-dom";

import { EventContext } from "./eventContext";
import { NotFoundPage } from "../pages/NotFoundPage";
import { applyBrand } from "../lib/theme";
import { getEvent } from "../../shared/events";

/** Resolves :eventId, applies its brand, and provides it to child routes. */
export function EventLayout() {
  const { eventId = "" } = useParams();
  const event = getEvent(eventId);

  useLayoutEffect(() => {
    if (!event) return;
    applyBrand(event.brand);
    document.title = event.name;
  }, [event]);

  if (!event) {
    return <NotFoundPage />;
  }

  return (
    <EventContext.Provider value={event}>
      <Outlet />
    </EventContext.Provider>
  );
}
