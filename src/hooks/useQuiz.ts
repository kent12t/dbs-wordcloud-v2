import { useRef, useState } from "react";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";

import { api } from "../../convex/_generated/api";
import { getDeviceId } from "../lib/deviceId";
import { EventConfig } from "../../shared/types";

const ADVANCE_LOCK_MS = 400;

export type QuizStatus = "answering" | "submitting" | "error" | "done";

interface UseQuizResult {
  answers: string[];
  currentIndex: number;
  status: QuizStatus;
  error: string;
  /** Records an answer; resolves to the submitted answers once sent. */
  selectAnswer: (answer: string) => Promise<string[] | null>;
  goBack: () => void;
  retry: () => Promise<string[] | null>;
}

export function useQuiz(event: EventConfig): UseQuizResult {
  const submit = useMutation(api.responses.submit);
  const questionCount = event.questions.length;
  const [answers, setAnswers] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState<QuizStatus>("answering");
  const [error, setError] = useState("");
  // Mirrors of state for synchronous checks in handlers, so a fast double tap
  // can't record one answer while advancing two questions.
  const live = useRef({
    answers: [] as string[],
    index: 0,
    isBusy: false,
    lockedUntil: 0,
  });

  const send = async (finalAnswers: string[]): Promise<string[] | null> => {
    live.current.isBusy = true;
    setStatus("submitting");
    setError("");
    try {
      // "duplicate" also counts as done: this device already voted.
      await submit({
        eventId: event.id,
        deviceId: getDeviceId(),
        answers: finalAnswers,
      });
      setStatus("done");
      return finalAnswers;
    } catch (submitError) {
      setError(
        submitError instanceof ConvexError
          ? String(submitError.data)
          : "Your answers weren’t sent. Check your connection, then try again.",
      );
      setStatus("error");
      return null;
    } finally {
      live.current.isBusy = false;
    }
  };

  const selectAnswer = async (answer: string): Promise<string[] | null> => {
    const state = live.current;
    if (state.isBusy || Date.now() < state.lockedUntil) return null;

    const nextAnswers = [...state.answers];
    nextAnswers[state.index] = answer;
    state.answers = nextAnswers;
    setAnswers(nextAnswers);

    if (state.index < questionCount - 1) {
      state.index += 1;
      state.lockedUntil = Date.now() + ADVANCE_LOCK_MS;
      setCurrentIndex(state.index);
      return null;
    }
    return send(nextAnswers);
  };

  const goBack = () => {
    const state = live.current;
    if (state.isBusy || state.index === 0) return;
    state.index -= 1;
    setCurrentIndex(state.index);
    setStatus("answering");
    setError("");
  };

  const retry = () => send(live.current.answers);

  return { answers, currentIndex, status, error, selectAnswer, goBack, retry };
}
