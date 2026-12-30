import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "lime-green": "#B0E454",
        "forest-green": "#224F10",
        "soft-ivory": "#EAFFD0",
        "jet-black": "#0D0D0D",
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans Variable"',
          '"Plus Jakarta Sans"',
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
      },
      spacing: {
        "4.5": "1.125rem",
      },
      scale: {
        "108": "1.08",
      },
      textUnderlineOffset: {
        "6": "6px",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
      },
      opacity: {
        8: "0.08",
        12: "0.12",
        18: "0.18",
        22: "0.22",
        28: "0.28",
        42: "0.42",
        45: "0.45",
        55: "0.55",
        65: "0.65",
        72: "0.72",
        78: "0.78",
        85: "0.85",
        88: "0.88",
        92: "0.92",
        96: "0.96",
        97: "0.97",
        98: "0.98",
      },
    },
  },
  plugins: [],
};

export default config;
