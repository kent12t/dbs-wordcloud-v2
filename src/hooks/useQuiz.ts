import { useRef, useState } from "react";
import { useMutation } from "convex/react";
import { ConvexError } from "convex/values";

import { api } from "../../convex/_generated/api";
import { getDeviceId } from "../lib/deviceId";
import { EventConfig } from "../../shared/types";

const ADVANCE_LOCK_MS = 400;

interface SelectAnswerResult {
  isComplete: boolean;
  answers: string[];
}

interface UseQuizResult {
  answers: string[];
  currentIndex: number;
  isSubmitting: boolean;
  error: string;
  selectAnswer: (answer: string) => Promise<SelectAnswerResult>;
}

export function useQuiz(event: EventConfig): UseQuizResult {
  const submit = useMutation(api.responses.submit);
  const [answers, setAnswers] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  // Refs give the handler the latest values synchronously, so a fast double
  // tap can't record one answer while advancing two questions.
  const answersRef = useRef<string[]>([]);
  const isBusyRef = useRef(false);
  // Ignore taps briefly after advancing, so the second half of a double tap
  // doesn't land on the next question's button.
  const lockedUntilRef = useRef(0);

  const questionCount = event.questions.length;

  const selectAnswer = async (answer: string): Promise<SelectAnswerResult> => {
    const previousAnswers = answersRef.current;
    if (
      isBusyRef.current ||
      Date.now() < lockedUntilRef.current ||
      previousAnswers.length >= questionCount
    ) {
      return { isComplete: false, answers: previousAnswers };
    }

    setError("");
    const nextAnswers = [...previousAnswers, answer];
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);

    if (nextAnswers.length < questionCount) {
      lockedUntilRef.current = Date.now() + ADVANCE_LOCK_MS;
      return { isComplete: false, answers: nextAnswers };
    }

    isBusyRef.current = true;
    setIsSubmitting(true);
    try {
      // "duplicate" still counts as complete: this device already voted.
      await submit({
        eventId: event.id,
        deviceId: getDeviceId(),
        answers: nextAnswers
      });
      return { isComplete: true, answers: nextAnswers };
    } catch (submissionError) {
      setError(
        submissionError instanceof ConvexError
          ? String(submissionError.data)
          : "We couldn’t send your answers. Check your connection and try again."
      );
      answersRef.current = previousAnswers;
      setAnswers(previousAnswers);
      return { isComplete: false, answers: previousAnswers };
    } finally {
      isBusyRef.current = false;
      setIsSubmitting(false);
    }
  };

  return {
    answers,
    currentIndex: Math.min(answers.length, questionCount - 1),
    isSubmitting,
    error,
    selectAnswer
  };
}
