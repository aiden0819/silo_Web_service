/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "TmoneyRoundWind",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Noto Sans KR",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        tmoney: ["TmoneyRoundWind", "sans-serif"],
        partial: ["PartialSansKR", "sans-serif"],
      },
    },
  },
  plugins: [],
};
