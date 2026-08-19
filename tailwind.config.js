/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      fontFamily: {
        display: ['"Fraunces"', "serif"],
        sans: ['"Sora"', "ui-sans-serif", "system-ui"],
      },
      colors: {
        ink: {
          50: "#fdf6ec",
          100: "#f5ead4",
          800: "#1b1230",
          900: "#0b0720",
        },
        brand: {
          DEFAULT: "#1e3a8a",
          purple: "#4c1d95",
          coral: "#f97316",
        },
      },
      boxShadow: {
        glow: "0 10px 40px -12px rgba(79, 70, 229, 0.45)",
        card: "0 20px 50px -20px rgba(30, 58, 138, 0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.8" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        fadeUp: "fadeUp 0.7s ease-out both",
        breathe: "breathe 4s ease-in-out infinite",
        pulseRing: "pulseRing 1.5s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};
