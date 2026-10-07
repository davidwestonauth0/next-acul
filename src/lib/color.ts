/**
 * Converts a hex color (`#rgb` or `#rrggbb`) to a space-separated RGB triplet (`"172 84 63"`)
 * — the format Tailwind's `rgb(var(--x) / <alpha-value>)` pattern expects so opacity
 * modifiers (e.g. `ring-ring/30`) keep working on a runtime-provided color. Returns `null`
 * for anything that isn't a hex string (e.g. an unexpected `rgb(...)`/named color from
 * Organization branding) rather than guessing — callers fall back to the static default.
 */
export function hexToRgbTriplet(hex: string): string | null {
  const match = /^#?([a-f\d]{3}|[a-f\d]{6})$/i.exec(hex.trim());
  if (!match) return null;
  let value = match[1];
  if (value.length === 3) {
    value = value
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}
