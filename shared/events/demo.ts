import { EventConfig } from "../types";

/** Neutral, unbranded event for pitches and rehearsals. */
export const demo: EventConfig = {
  id: "demo",
  name: "Live Pulse Demo",
  allowMultipleSubmissions: true,
  brand: {
    colors: {
      background: "#0E1116",
      surface: "#171B22",
      border: "#2A303A",
      primary: "#5B8CFF",
      onPrimary: "#0E1116",
      text: "#F4F6FA",
      muted: "#8A93A3",
    },
    logo: { src: "/events/demo/logo-full.svg", alt: "Live Pulse" },
    logoMark: { src: "/events/demo/logo-mark.svg", alt: "Live Pulse" },
    fontFamily: '"Inter", system-ui, sans-serif',
    fontStylesheet:
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap",
  },
  copy: {
    welcomeTitle: "What’s the room thinking?",
    welcomeBody:
      "Answer five quick questions and watch your words join everyone else’s on the big screen.",
    startLabel: "Start",
    resultTitle: "Here’s the room",
    resultBody:
      "Every word above came from someone here. The bigger the word, the more people chose it.",
    tvTitle: "What the room is thinking",
    tvBody: "Live answers from everyone here. Bigger words got more votes.",
    tvJoinPrompt: "Scan to add yours",
  },
  questions: [
    {
      id: "mood",
      label: "Mood",
      prompt: "How are you feeling about the year ahead?",
      options: ["Optimistic", "Curious", "Cautious", "Energised", "Unsure"],
    },
    {
      id: "priority",
      label: "Priorities",
      prompt: "What’s your team’s biggest focus right now?",
      options: ["Growth", "Efficiency", "Talent", "Innovation", "Resilience"],
    },
    {
      id: "change",
      label: "Change",
      prompt: "Which force will change your industry most?",
      options: ["AI", "Regulation", "Climate", "Consumers", "Geopolitics"],
    },
    {
      id: "work",
      label: "Ways of Working",
      prompt: "Pick the word that best describes how you work today.",
      options: ["Hybrid", "Remote", "In-office", "Flexible", "Async"],
    },
    {
      id: "forecast",
      label: "Forecast",
      prompt: "If next year had a weather forecast, what would it be?",
      options: ["Stormy", "Cloudy", "Partly sunny", "Clearing up", "Bright"],
    },
  ],
};
