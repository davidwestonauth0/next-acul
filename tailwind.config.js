/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // MAISON design tokens. `background` and `accent`/`ring` fall back to their static
        // hex but resolve to CSS custom properties BrandProvider sets at runtime — from
        // Organization branding (logo/colors.primary/colors.page_background) when present,
        // else the hostname-resolved static brand — so the few org-brandable surfaces
        // (page background, links/focus rings, accent buttons) actually follow it. The
        // `rgb(var(--x) / <alpha-value>)` form (not a bare `var(--x)`) is required for
        // Tailwind's opacity modifiers (e.g. `ring-ring/30`, used throughout) to keep
        // working — BrandProvider sets each variable as an "R G B" triplet, not a hex
        // string, to match. The fallback (right of the comma) IS a hex string, since
        // that's a plain CSS var() default, evaluated by the browser only when the
        // variable is unset — never passed through Tailwind's own color/opacity logic.
        background: "rgb(var(--brand-page-background, 253 251 250) / <alpha-value>)",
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
          DEFAULT: "rgb(var(--brand-accent, 172 84 63) / <alpha-value>)",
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
        ring: "rgb(var(--brand-accent, 172 84 63) / <alpha-value>)",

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
