/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // MAISON design tokens
        background: "#fdfbfa",
        foreground: "#0f0a09",
        primary: {
          DEFAULT: "#2b1e1c",
          foreground: "#f9f8f7",
        },
        secondary: {
          DEFAULT: "#f7f0eb",
          foreground: "#2b1e1c",
        },
        muted: {
          DEFAULT: "#f6f1ed",
          foreground: "#6e5f5d",
        },
        accent: {
          DEFAULT: "#ac543f",
          foreground: "#f9f8f7",
        },
        destructive: {
          DEFAULT: "#82181a",
          foreground: "#f9f8f7",
        },
        card: {
          DEFAULT: "#ffffff",
          foreground: "#0f0a09",
        },
        border: "#e3ddd8",
        input: "#eae3de",
        ring: "#ac543f",

        // Legacy tokens kept so untouched screens inherit MAISON look
        nextBlack: "#2b1e1c",
        nextBlackBackground: "#2b1e1c",
      },
      fontFamily: {
        sans: ['"Geist"', '"Geist Fallback"', "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        serif: ['"Cormorant Garamond"', '"Playfair Display"', "Georgia", "serif"],
        mono: ['"Geist Mono"', "ui-monospace", "monospace"],
      },
      borderRadius: {
        DEFAULT: "0.375rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 10, 9, 0.04), 0 4px 12px rgba(15, 10, 9, 0.04)",
      },
    },
  },
  plugins: [],
};
