type IdentifierType = "email" | "username" | "phone";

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

export type IdentifierFieldConfig = {
  label: string;
  type: "email" | "text" | "tel";
  autoComplete: string;
};

/**
 * Derives the label/type/autoComplete for a single combined identifier input
 * (login/login-id) from the tenant's `transaction.allowedIdentifiers`.
 */
export function getIdentifierFieldConfig(
  allowedIdentifiers: IdentifierType[] | null | undefined,
  texts: Record<string, string>
): IdentifierFieldConfig {
  const identifiers = allowedIdentifiers?.length ? allowedIdentifiers : (["email"] as IdentifierType[]);
  const isEmailOnly = identifiers.length === 1 && identifiers[0] === "email";
  const isUsernameOnly = identifiers.length === 1 && identifiers[0] === "username";
  const isPhoneOnly = identifiers.length === 1 && identifiers[0] === "phone";

  if (isEmailOnly) {
    return { label: texts.emailPlaceholder ?? "Email", type: "email", autoComplete: "email webauthn" };
  }
  if (isUsernameOnly) {
    return { label: texts.usernamePlaceholder ?? "Username", type: "text", autoComplete: "username webauthn" };
  }
  if (isPhoneOnly) {
    return { label: texts.phonePlaceholder ?? "Phone number", type: "tel", autoComplete: "tel" };
  }
  return {
    label: texts.usernameOrEmailPlaceholder ?? joinIdentifierLabel(identifiers),
    type: "text",
    autoComplete: "username webauthn",
  };
}
