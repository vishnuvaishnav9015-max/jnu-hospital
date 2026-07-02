/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eef9f7",
          100: "#d6f0ea",
          300: "#7fd1bf",
          500: "#0e8a73",
          600: "#0b6f5d",
          700: "#095a4b",
          900: "#063b32",
        },
        gold: {
          400: "#d4af7a",
          500: "#c69a5e",
          600: "#a87d44",
        },
        ink: {
          900: "#0b1320",
        },
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};