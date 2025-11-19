/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class", // ✅ must be "class" for manual toggling
  theme: {
    extend: {},
  },
  plugins: [],
};
