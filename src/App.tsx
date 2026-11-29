import { Navigate, Route, Routes } from "react-router-dom";

import { EventLayout } from "./events/EventLayout";
import { NotFoundPage } from "./pages/NotFoundPage";
import { QuizPage } from "./pages/QuizPage";
import { ResultPage } from "./pages/ResultPage";
import { TVDisplay } from "./pages/TVDisplay";
import { DEFAULT_EVENT_ID } from "../shared/events";

const defaultEventId =
  (import.meta.env.VITE_DEFAULT_EVENT as string | undefined) ||
  DEFAULT_EVENT_ID;

export function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={`/${defaultEventId}`} replace />}
      />
      {/* Legacy single-event links. */}
      <Route
        path="/tv"
        element={<Navigate to={`/${defaultEventId}/tv`} replace />}
      />
      <Route
        path="/result"
        element={<Navigate to={`/${defaultEventId}/results`} replace />}
      />

      <Route path="/:eventId" element={<EventLayout />}>
        <Route index element={<QuizPage />} />
        <Route path="results" element={<ResultPage />} />
        <Route path="tv" element={<TVDisplay />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
