/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#1A1A1A",
        accent: "#FF2D00",
        "accent-hover": "#FF6B35",
        muted: "#A1A1AA",
      },
      fontFamily: {
        header: ["Orbitron", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        'carbon-pattern': "radial-gradient(circle, #1a1a1a 10%, transparent 10%), radial-gradient(circle, #000000 10%, transparent 10%)",
      },
      boxShadow: {
        'red-glow': '0 0 15px rgba(255, 45, 0, 0.5)',
        'red-glow-lg': '0 0 30px rgba(255, 45, 0, 0.7)',
      }
    },
  },
  plugins: [],
}
