import { useQuery } from "convex/react";

import { api } from "../../convex/_generated/api";
import { WordCount } from "../../shared/types";

interface UseWordCloudResult {
  words: WordCount[];
  isLoading: boolean;
}

/** Live vote counts; Convex pushes updates whenever a vote lands. */
export function useWordCloud(eventId: string): UseWordCloudResult {
  const words = useQuery(api.responses.wordCloud, { eventId });
  return { words: words ?? [], isLoading: words === undefined };
}
