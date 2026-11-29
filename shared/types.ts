export interface QuizQuestion {
  /** Stable key; never reuse a key for a different question. */
  id: string;
  /** Short eyebrow label shown above the prompt, e.g. "Interest Rates". */
  label: string;
  prompt: string;
  options: string[];
}

export interface EventConfig {
  /** URL-safe identifier, also the partition key for stored responses. */
  id: string;
  name: string;
  questions: QuizQuestion[];
  /** Demo events allow the same device to vote repeatedly. */
  allowMultipleSubmissions: boolean;
}

export interface WordCount {
  text: string;
  count: number;
}

export type SubmitStatus = "accepted" | "duplicate";
