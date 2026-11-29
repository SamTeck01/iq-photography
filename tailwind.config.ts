import type { Config } from "tailwindcss";

// Tokens from docs/DESIGN.md
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1F1E1C",
        soft: "#F4F4F3",
        panel: "#EDEFF3",
        line: "#9A9893",
        muted: "#55534F",
        "muted-dark": "#A8A6A1",
        "ink-line": "#3A3936",
        hero: "#3A2420",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: { photo: "14px", thumb: "10px", panel: "16px" },
      boxShadow: {
        print: "0 14px 34px rgba(0,0,0,.18)",
        "print-sm": "0 12px 28px rgba(0,0,0,.2)",
        bar: "0 10px 30px rgba(0,0,0,.25)",
      },
      maxWidth: { container: "1280px" },
      transitionTimingFunction: { print: "cubic-bezier(.22,1,.36,1)" },
    },
  },
  plugins: [],
};
export default config;
