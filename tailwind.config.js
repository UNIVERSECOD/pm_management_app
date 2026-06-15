/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          100: "#dbeafe",
          500: "#1e7bff",
          600: "#0f6ae8",
          700: "#0b55bd",
        },
        ink: "#101828",
        muted: "#667085",
        line: "#e7edf5",
        surface: "#f6f8fb",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(16, 24, 40, 0.06)",
      },
    },
  },
  plugins: [],
};
