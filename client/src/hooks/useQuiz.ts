import { useMemo, useRef, useState } from "react";

import { QUESTIONS } from "../../../shared/questions";
import { AnswerSubmission } from "../../../shared/types";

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
  progressPercent: number;
  selectAnswer: (answer: string) => Promise<SelectAnswerResult>;
}

export function useQuiz(): UseQuizResult {
  const [currentIndex, setCurrentIndex] = useState(0);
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

  const progressPercent = useMemo(() => {
    return ((currentIndex + 1) / QUESTIONS.length) * 100;
  }, [currentIndex]);

  const selectAnswer = async (answer: string): Promise<SelectAnswerResult> => {
    const previousAnswers = answersRef.current;
    if (
      isBusyRef.current ||
      Date.now() < lockedUntilRef.current ||
      previousAnswers.length >= QUESTIONS.length
    ) {
      return { isComplete: false, answers: previousAnswers };
    }

    setError("");
    const nextAnswers = [...previousAnswers, answer];
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);

    const isLastQuestion = nextAnswers.length === QUESTIONS.length;
    if (!isLastQuestion) {
      lockedUntilRef.current = Date.now() + ADVANCE_LOCK_MS;
      setCurrentIndex(nextAnswers.length);
      return { isComplete: false, answers: nextAnswers };
    }

    isBusyRef.current = true;
    setIsSubmitting(true);
    try {
      const payload: AnswerSubmission = { answers: nextAnswers };
      const response = await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        throw new Error(data.error ?? "Submission failed.");
      }

      localStorage.setItem("dbs-quiz-answers", JSON.stringify(nextAnswers));

      return { isComplete: true, answers: nextAnswers };
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to submit your answers."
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
    currentIndex,
    isSubmitting,
    error,
    progressPercent,
    selectAnswer
  };
}
