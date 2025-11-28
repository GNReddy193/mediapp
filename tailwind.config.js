/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#005A9C",
        "primary-light": "#E6F0F6",
        "primary-accent": "#007AFF",
        "accent": "#50C878",
        "background-light": "#f6f7f8",
        "background-dark": "#101a22",
        "soft-red": "#E57373",
        "card-light": "#ffffff",
        "card-dark": "#1a2c1c",
        "text-light": "#111518",
        "text-dark": "#f0f3f4",
        "subtext-light": "#61896f",
        "subtext-dark": "#A0B8A7",
        "subtle-light": "#617989",
        "subtle-dark": "#94a3b8",
        "field-light": "#f0f3f4",
        "field-dark": "#1e293b",
        "border-light": "#E9ECEF",
        "border-dark": "#2A3F30",
        "alert": "#ff3b30",
        "approval": "#34c759",
        "deny": "#8e8e93",
        "success": "#28A745",
        "danger": "#DC3545",
        "muted-light": "#6c757d",
        "muted-dark": "#9A9A9A",
        "text-subtle-light": "#61896f",
        "text-subtle-dark": "#bacec1",
        "surface-light": "#FFFFFF",
        "surface-dark": "#1C2C21",
        "surface-subtle-light": "#f0f4f2",
        "surface-subtle-dark": "#2a3c30"
      },
      fontFamily: {
        "display": ["Lexend", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.75rem",
        "lg": "1rem",
        "xl": "1.5rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
