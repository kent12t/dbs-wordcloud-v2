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
          muted: brandColor("muted")
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)"]
      }
    }
  },
  plugins: []
};
