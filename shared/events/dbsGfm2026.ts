import { EventConfig } from "../types";

export const dbsGfm2026: EventConfig = {
  id: "dbs-gfm-2026",
  name: "DBS Global Financial Markets Event 2026",
  allowMultipleSubmissions: false,
  brand: {
    colors: {
      background: "#111111",
      surface: "#1F1F1F",
      border: "#2D2D2D",
      primary: "#E2231A",
      onPrimary: "#FFFFFF",
      text: "#FFFFFF",
      muted: "#9CA3AF",
    },
    logo: {
      src: "/events/dbs-gfm-2026/logo-full.png",
      alt: "DBS — Live more, Bank less",
    },
    logoMark: { src: "/events/dbs-gfm-2026/logo-mark.svg", alt: "DBS" },
    motif: "/events/dbs-gfm-2026/motif.png",
    fontFamily: '"Open Sans", system-ui, sans-serif',
    fontStylesheet:
      "https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700;800&display=swap",
  },
  copy: {
    welcomeTitle: "Got a burning thought?",
    welcomeBody:
      "In a world of uncertainty, your views matter. Share them, see how they compare with your peers, and discover how DBS is ready to navigate today’s economic climate.",
    startLabel: "Begin",
    resultTitle: "The room speaks",
    resultBody:
      "These are the thoughts arising from challenges faced by every leader, investor and business owner in the room. DBS has designed investment solutions to turn volatility into opportunity, and insight into action.",
    resultCta: { label: "Future-proof your money with DBS" },
    tvTitle: "How the room is feeling",
    tvBody:
      "Thoughts arising from the challenges faced by every leader, investor and business owner in the room.",
    tvJoinPrompt: "What’s on your mind?",
  },
  questions: [
    {
      id: "geopolitics",
      label: "Geopolitical Shifts",
      prompt: "Which word best describes today’s geopolitical landscape?",
      options: [
        "Multi-polar",
        "Competitive",
        "Uncertain",
        "Shifting",
        "Fragmented",
      ],
    },
    {
      id: "realignment",
      label: "Global Realignment",
      prompt:
        "Which word best captures how the global economy is repositioning?",
      options: [
        "Rebalancing",
        "Diversification",
        "Regionalisation",
        "Integration",
        "Transformation",
      ],
    },
    {
      id: "rates",
      label: "Interest Rates",
      prompt: "Which word best reflects today’s interest rate environment?",
      options: [
        "Elevated",
        "Stabilising",
        "Volatile",
        "Normalising",
        "Restrictive",
      ],
    },
    {
      id: "growth",
      label: "Regional Growth",
      prompt: "Which region do you believe will lead the next phase of growth?",
      options: ["America", "China", "India", "ASEAN", "Global"],
    },
    {
      id: "forecast",
      label: "Final Future",
      prompt:
        "If the financial markets had a weather forecast today, what would it be?",
      options: [
        "Stormy",
        "Cloudy",
        "Partly sunny",
        "Clearing up",
        "Bright ahead",
      ],
    },
  ],
};
