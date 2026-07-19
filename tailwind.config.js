/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        script: ["'Caveat'", "cursive"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#0a0a0a",
          900: "#121212",
          850: "#171717",
          800: "#1c1c1c",
        },
      },
    },
  },
  plugins: [],
}
