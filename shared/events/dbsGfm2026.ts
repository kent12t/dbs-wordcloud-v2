import { EventConfig } from "../types";

export const dbsGfm2026: EventConfig = {
  id: "dbs-gfm-2026",
  name: "DBS Global Financial Markets Event 2026",
  allowMultipleSubmissions: false,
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
        "Fragmented"
      ]
    },
    {
      id: "realignment",
      label: "Global Realignment",
      prompt: "Which word best captures how the global economy is repositioning?",
      options: [
        "Rebalancing",
        "Diversification",
        "Regionalisation",
        "Integration",
        "Transformation"
      ]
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
        "Restrictive"
      ]
    },
    {
      id: "growth",
      label: "Regional Growth",
      prompt: "Which region do you believe will lead the next phase of growth?",
      options: ["America", "China", "India", "ASEAN", "Global"]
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
        "Bright ahead"
      ]
    }
  ]
};
