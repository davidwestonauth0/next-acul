export type IdentifierType = "email" | "username" | "phone";

export type IdentifierFieldMeta = {
  label: string;
  type: "email" | "text" | "tel";
  autoComplete: string;
};

const IDENTIFIER_NOUN: Record<IdentifierType, string> = {
  email: "email",
  username: "username",
  phone: "phone number",
};

function joinIdentifierLabel(identifiers: IdentifierType[]): string {
  const nouns = identifiers.map((id) => IDENTIFIER_NOUN[id]);
  const joined =
    nouns.length === 2
      ? `${nouns[0]} or ${nouns[1]}`
      : `${nouns.slice(0, -1).join(", ")}, or ${nouns[nouns.length - 1]}`;
  return joined.charAt(0).toUpperCase() + joined.slice(1);
}

/** Per-type field config for a single identifier, once the user has picked which type they're entering. */
export function getIdentifierFieldMeta(type: IdentifierType, texts: Record<string, string>): IdentifierFieldMeta {
  if (type === "email") {
    return { label: texts.emailPlaceholder ?? "Email", type: "email", autoComplete: "email webauthn" };
  }
  if (type === "username") {
    return { label: texts.usernamePlaceholder ?? "Customer Number", type: "text", autoComplete: "username webauthn" };
  }
  return { label: texts.phonePlaceholder ?? "Phone number", type: "tel", autoComplete: "tel" };
}

/** First-occurrence-wins dedup — the SDK does not dedupe required/optional overlap itself. */
export function dedupeIdentifiers(types: IdentifierType[]): IdentifierType[] {
  const seen = new Set<IdentifierType>();
  const result: IdentifierType[] = [];
  for (const type of types) {
    if (seen.has(type)) continue;
    seen.add(type);
    result.push(type);
  }
  return result;
}

/** Seeds the identifier-type toggle: the server's resolved default if valid, else the first allowed type. */
export function getDefaultIdentifierType(
  allowed: IdentifierType[],
  activeIdentifierType?: IdentifierType | null
): IdentifierType {
  if (activeIdentifierType && allowed.includes(activeIdentifierType)) return activeIdentifierType;
  return allowed[0] ?? "email";
}

/**
 * Derives the label/type/autoComplete for a single combined identifier input — kept for any
 * screen that still wants one guessed-type field instead of a per-type toggle (e.g. a caller
 * that hasn't migrated, or a single-identifier screen where there's nothing to toggle between).
 */
export function getIdentifierFieldConfig(
  allowedIdentifiers: IdentifierType[] | null | undefined,
  texts: Record<string, string>
): IdentifierFieldMeta {
  const identifiers = allowedIdentifiers?.length ? allowedIdentifiers : (["email"] as IdentifierType[]);
  if (identifiers.length === 1) return getIdentifierFieldMeta(identifiers[0], texts);
  return {
    label: texts.usernameOrEmailPlaceholder ?? joinIdentifierLabel(identifiers),
    type: "text",
    autoComplete: "username webauthn",
  };
}

export type CountryCodeOption = { code: string; label: string; dialCode: string };

type ManagerWithCountryCodes = {
  countryCodes?: {
    available?: CountryCodeOption[] | null;
    recommended?: string | null;
  };
};

/**
 * Countries available for phone entry, or `null` unless the screen's rendering configuration
 * opted in via `context_configuration: ["country_codes"]` — callers should hide any country
 * picker UI entirely when this is `null`, not render an empty one.
 */
export function getCountryCodeOptions(manager: ManagerWithCountryCodes): CountryCodeOption[] | null {
  return manager.countryCodes?.available ?? null;
}

/** ISO 3166-1 alpha-2 code to preselect in a country picker, or `null` when unresolved. */
export function getRecommendedCountryCode(manager: ManagerWithCountryCodes): string | null {
  return manager.countryCodes?.recommended ?? null;
}
