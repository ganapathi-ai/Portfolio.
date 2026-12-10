import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        snow: "#FAF5FF",
        arctic: {
          DEFAULT: "#1B0B3B",
          mid: "#2E1065",
          light: "#4C1D95",
        },
        ice: {
          DEFAULT: "#FF2E93",
          dark: "#DB2777",
          soft: "#FCE7F3",
        },
        warm: {
          DEFAULT: "#7C3AED",
          dark: "#5B21B6",
        },
        ink: {
          DEFAULT: "#1B0B3B",
          muted: "#3B2266",
          subtle: "#6B5294",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
