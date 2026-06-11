/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        saffron: { DEFAULT: "#FF9933", light: "#FFB366", dark: "#E8850F" },
        "india-green": { DEFAULT: "#138808", light: "#1AA30A", dark: "#0F6B06" },
        "india-navy": { DEFAULT: "#000080", light: "#1a1a9e" },
      },
    },
  },
  plugins: [],
};
