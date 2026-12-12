import type { Config } from "tailwindcss";

/**
 * Design tokens for Akshara Academy.
 * Brand colours are sampled from the logo (navy ring, royal-blue disc, star yellow, ladder orange);
 * leaf and berry come from the school uniforms and are used as program accents.
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem" }, screens: { "2xl": "1240px" } },
    extend: {
      colors: {
        ink: { DEFAULT: "#0B0A4A", soft: "#3A3A6E", muted: "#5B5B85" },
        royal: { 50: "#EEF0FD", 100: "#DCE1FB", 200: "#B5C0F5", DEFAULT: "#1A2DB0", 700: "#14238C", 900: "#0E1866" },
        star: { 50: "#FFFBE6", 100: "#FEF4C2", DEFAULT: "#FCE35F", 500: "#F5C518", 700: "#8A6A00" },
        orange: { 50: "#FDF3E4", 100: "#FBE3C0", DEFAULT: "#E29526", 700: "#A05A08" },
        leaf: { 50: "#EDF7EC", 100: "#D5EDD2", DEFAULT: "#4FA34A", 700: "#2F7A2C" },
        berry: { 50: "#FCEDF0", 100: "#F8D5DC", DEFAULT: "#D9435E", 700: "#B22A45" },
        cream: { DEFAULT: "#FFF9EC", deep: "#FDF0D5" },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-rounded", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid type scale (min at 360px → max at 1440px)
        "display-xl": ["clamp(2.15rem, 1.4rem + 3.4vw, 4.4rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(1.85rem, 1.35rem + 2.2vw, 3.25rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(1.4rem, 1.15rem + 1.1vw, 2.1rem)", { lineHeight: "1.2" }],
        lead: ["clamp(1.05rem, 0.98rem + 0.35vw, 1.3rem)", { lineHeight: "1.6" }],
      },
      borderRadius: { card: "28px", blob: "40% 60% 55% 45% / 50% 45% 55% 50%" },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(11, 10, 74, 0.18)",
        lift: "0 22px 44px -18px rgba(26, 45, 176, 0.32)",
        star: "0 12px 28px -10px rgba(245, 197, 24, 0.55)",
        berry: "0 12px 28px -12px rgba(217, 67, 94, 0.4)",
      },
      spacing: { section: "clamp(4rem, 2.6rem + 6vw, 8rem)" },
      keyframes: {
        wiggle: {
          "0%,100%": { transform: "rotate(0deg)" },
          "25%": { transform: "rotate(-10deg)" },
          "75%": { transform: "rotate(10deg)" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "100%": { transform: "scale(1.35)", opacity: "0" },
        },
      },
      animation: {
        "pulse-ring": "pulseRing 2.2s cubic-bezier(0.2,0.6,0.3,1) infinite",
        wiggle: "wiggle 0.5s ease-in-out",
      },
    },
  },
  plugins: [],
};

export default config;
