/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        neon: "0 0 30px rgba(34, 211, 238, 0.25)",
        pinkNeon: "0 0 30px rgba(244, 114, 182, 0.25)",
      },
    },
  },
  plugins: [],
};