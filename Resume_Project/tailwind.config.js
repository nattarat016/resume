// tailwind.config.js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f172a",
        foreground: "#f1f5f9",
        primary: "#10b981",  // emerald
        secondary: "#6366f1", // indigo
      },
    },
  },
  plugins: [],
}
