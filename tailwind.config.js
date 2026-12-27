/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#071b3a",
        royal: "#1265d8",
        ice: "#eff7ff",
        accent: "#48b94a",
      },
    },
  },
  plugins: [],
};
