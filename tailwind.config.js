/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A10",
        surface: "#14141C",
        surface2: "#1C1C26",
        platinum: "#C9D3E0",
        champagne: "#E8D5B5",
        ivory: "#F4F3F0",
        muted: "#8B8B9A",
        line: "#2A2A36",
      },
      fontFamily: {
        display: ["Cairo", "sans-serif"],
        body: ["Tajawal", "sans-serif"],
      },
    },
  },
  plugins: [],
};
