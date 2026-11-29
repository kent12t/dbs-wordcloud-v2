/** Brand colours are CSS variables set per event (see src/lib/theme.ts). */
const brandColor = (name) => `rgb(var(--color-${name}) / <alpha-value>)`;

/** @type {import("tailwindcss").Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: brandColor("background"),
          surface: brandColor("surface"),
          border: brandColor("border"),
          primary: brandColor("primary"),
          "on-primary": brandColor("on-primary"),
          text: brandColor("text"),
          muted: brandColor("muted"),
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      keyframes: {
        appear: {
          "0%": { transform: "scale(0.6)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        bump: {
          "0%, 100%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.12)" },
        },
        rise: {
          "0%": { transform: "translateY(12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "live-dot": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
      },
      animation: {
        appear: "appear 700ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        bump: "bump 600ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        rise: "rise 360ms cubic-bezier(0.2, 0.8, 0.2, 1) both",
        "live-dot": "live-dot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
