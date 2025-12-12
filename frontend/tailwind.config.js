/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: "#D4AF37",
        goldLight: "#f5e6b3",
        goldDark: "#a8862e",
        dark: "#0d0d0d",
        darkLight: "#1a1a1a"
      },
      boxShadow: {
        gold: "0 0 10px rgba(212, 175, 55, 0.6)",
      },
    },
  },
  plugins: [],
};
