import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#071827",
          900: "#061522",
          800: "#071827",
          700: "#0d2436",
          600: "#102333",
        },
        gold: {
          DEFAULT: "#f5b936",
          light: "#ffd56a",
          dark: "#c18a17",
        },
        ink: "#102333",
        muted: "#667684",
        mist: "#f6f8fa",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
      },
      borderRadius: {
        brand: "18px",
      },
      boxShadow: {
        brand: "0 16px 40px rgba(7,24,39,.10)",
        card: "0 5px 20px rgba(7,24,39,.07)",
      },
      maxWidth: {
        container: "1160px",
      },
    },
  },
  plugins: [],
};

export default config;
