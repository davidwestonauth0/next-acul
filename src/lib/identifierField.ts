export type IdentifierType = "email" | "username" | "phone";

export type IdentifierFieldMeta = {
  label: string;
  type: "email" | "text" | "tel";
  autoComplete: string;
};

export type ThemeIdentifiers = {
  loginDisplay?: "unified" | "separate";
  otpAutocomplete?: boolean;
  phoneDisplay?: {
    masking?: "show_all" | "hide_country_code" | "mask_digits";
    formatting?: "regional" | "international";
  };
};

type ManagerWithBranding = {
  branding?: {
    themes?: {
      default?: {
        identifiers?: ThemeIdentifiers | null;
      } | null;
    } | null;
  } | null;
  transaction?: {
    countryPrefix?: string | null;
  } | null;
};

const IDENTIFIER_NOUN: Record<IdentifierType, string> = {
  email: "email",
  username: "username",
  phone: "phone number",
};

function joinIdentifierLabel(identifiers: IdentifierType[]): string {
  const nouns = identifiers.map((id) => IDENTIFIER_NOUN[id]);
  const firstNoun = nouns.at(0) ?? "";
  const secondNoun = nouns.at(1) ?? "";
  const lastNoun = nouns.at(-1) ?? "";
  const joined =
    nouns.length === 2
      ? `${firstNoun} or ${secondNoun}`
      : `${nouns.slice(0, -1).join(", ")}, or ${lastNoun}`;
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
  return allowed.at(0) ?? "email";
}

/**
 * Derives the label/type/autoComplete for a single combined identifier input — used when
 * `branding.themes.default.identifiers.loginDisplay === "unified"` or on single-identifier screens.
 */
export function getIdentifierFieldConfig(
  allowedIdentifiers: IdentifierType[] | null | undefined,
  texts: Record<string, string>
): IdentifierFieldMeta {
  const identifiers = allowedIdentifiers?.length ? allowedIdentifiers : (["email"] as IdentifierType[]);
  const singleIdentifier = identifiers.at(0);
  if (identifiers.length === 1 && singleIdentifier) {
    return getIdentifierFieldMeta(singleIdentifier, texts);
  }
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

export function getCountryCodeOptions(manager: ManagerWithCountryCodes): CountryCodeOption[] | null {
  return manager.countryCodes?.available ?? null;
}

export function getRecommendedCountryCode(manager: ManagerWithCountryCodes): string | null {
  return manager.countryCodes?.recommended ?? null;
}

/** Reads `branding.themes.default.identifiers` (`ThemeIdentifiers`) when configured on the tenant. */
export function getThemeIdentifiers(manager?: ManagerWithBranding | null): ThemeIdentifiers | null {
  return manager?.branding?.themes?.default?.identifiers ?? null;
}

/**
 * Returns whether multi-identifier login/signup screens should render a single combined field
 * (`loginDisplay === "unified"`) rather than per-identifier tabs (`"separate"`).
 */
export function isUnifiedIdentifierDisplay(manager?: ManagerWithBranding | null): boolean {
  return getThemeIdentifiers(manager)?.loginDisplay === "unified";
}

/**
 * Resolves the `autoComplete` attribute for OTP inputs from `branding.themes.default.identifiers.otpAutocomplete`.
 */
export function getOtpAutoComplete(manager?: ManagerWithBranding | null): "one-time-code" | "off" {
  return getThemeIdentifiers(manager)?.otpAutocomplete === false ? "off" : "one-time-code";
}

/**
 * Formats and masks an already-entered phone number according to
 * `branding.themes.default.identifiers.phoneDisplay` (`formatting` and `masking`).
 */
export function formatDisplayedPhone(
  phone: string,
  manager?: (ManagerWithBranding & ManagerWithCountryCodes) | null
): string {
  if (!phone) return phone;
  const phoneDisplay = getThemeIdentifiers(manager)?.phoneDisplay;
  if (!phoneDisplay) return phone;

  const rawPrefix = manager?.transaction?.countryPrefix;
  const dialCode = rawPrefix ? (rawPrefix.startsWith("+") ? rawPrefix : `+${rawPrefix}`) : "";

  let formatted = phone.trim();
  let countryPrefixPart = "";
  let nationalPart = formatted;

  if (dialCode && formatted.startsWith(dialCode)) {
    countryPrefixPart = dialCode;
    nationalPart = formatted.slice(dialCode.length).trim();
  } else {
    const match = formatted.match(/^(\+\d{1,4})[\s-]?(.*)$/);
    if (match) {
      const [, matchedPrefix = "", matchedNational = ""] = match;
      countryPrefixPart = matchedPrefix;
      nationalPart = matchedNational;
    }
  }

  if (phoneDisplay.formatting === "regional") {
    nationalPart = nationalPart.replace(/\D/g, "");
    formatted = nationalPart;
  } else if (phoneDisplay.formatting === "international" && countryPrefixPart) {
    formatted = `${countryPrefixPart} ${nationalPart}`.trim();
  }

  if (phoneDisplay.masking === "hide_country_code") {
    return nationalPart;
  }

  if (phoneDisplay.masking === "mask_digits") {
    const digits = nationalPart.replace(/\D/g, "");
    const visibleTail = digits.slice(-4);
    const maskedCount = Math.max(0, digits.length - 4);
    const maskedNational = `${"•".repeat(maskedCount)}${visibleTail}`;
    return phoneDisplay.formatting === "regional" || !countryPrefixPart
      ? maskedNational
      : `${countryPrefixPart} ${maskedNational}`;
  }

  return formatted;
}
