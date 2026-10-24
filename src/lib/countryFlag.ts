/**
 * Converts an ISO 3166-1 alpha-2 country code (e.g. `"GB"`) to its flag emoji (🇬🇧) by mapping
 * each letter to its Unicode "regional indicator symbol" codepoint — no icon assets needed.
 * Returns an empty string for anything that isn't exactly two ASCII letters, so a malformed
 * code degrades to no flag rather than mojibake.
 */
export function countryCodeToFlagEmoji(code: string): string {
  const normalized = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized)) return "";
  const REGIONAL_INDICATOR_OFFSET = 0x1f1e6 - "A".charCodeAt(0);
  return String.fromCodePoint(
    ...[...normalized].map((char) => char.charCodeAt(0) + REGIONAL_INDICATOR_OFFSET)
  );
}
