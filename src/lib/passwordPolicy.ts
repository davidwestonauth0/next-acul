import type { PasswordRule } from "../components/ui/PasswordRequirements";

type SecurityInfoItem = {
  code: string;
  label: string;
  args?: { count?: number; total?: number; example?: string };
  items?: SecurityInfoItem[];
};

type PasswordPolicy = {
  policy?: string;
  minLength?: number;
  passwordSecurityInfo?: SecurityInfoItem[];
};

const CHARACTER_TYPE_CHECKS: Record<string, (password: string) => boolean> = {
  "password-policy-lower-case": (p) => /[a-z]/.test(p),
  "password-policy-upper-case": (p) => /[A-Z]/.test(p),
  "password-policy-numbers": (p) => /\d/.test(p),
  "password-policy-special-characters": (p) => /[\W_]/.test(p),
};

function hasTripleIdentical(password: string): boolean {
  return /(.)\1\1/.test(password);
}

function hasSequentialRun(password: string, runLength = 3): boolean {
  const codes = [...password.toLowerCase()].map((c) => c.charCodeAt(0));
  let ascending = 1;
  let descending = 1;
  for (let i = 1; i < codes.length; i++) {
    ascending = codes[i] === codes[i - 1] + 1 ? ascending + 1 : 1;
    descending = codes[i] === codes[i - 1] - 1 ? descending + 1 : 1;
    if (ascending >= runLength || descending >= runLength) return true;
  }
  return false;
}

function evaluateRule(rule: SecurityInfoItem, password: string, minLength: number): PasswordRule {
  switch (rule.code) {
    case "password-policy-length-at-least": {
      const required = rule.args?.count ?? minLength;
      const isValid = password.length >= required;
      return { code: rule.code, label: rule.label, isValid, status: isValid ? "valid" : "error" };
    }
    case "password-policy-identical-chars": {
      const isValid = password.length > 0 && !hasTripleIdentical(password);
      return { code: rule.code, label: rule.label, isValid, status: isValid ? "valid" : "error" };
    }
    case "password-policy-sequential-chars": {
      const isValid = password.length > 0 && !hasSequentialRun(password);
      return { code: rule.code, label: rule.label, isValid, status: isValid ? "valid" : "error" };
    }
    case "password-policy-contains-at-least": {
      const children = rule.items ?? [];
      const required = rule.args?.count ?? Math.min(3, children.length);
      const evaluatedChildren = children.map((child) => evaluateRule(child, password, minLength));
      const validCount = evaluatedChildren.filter((c) => c.status === "valid").length;
      const isValid = validCount >= required;
      return {
        code: rule.code,
        label: rule.label,
        isValid,
        status: isValid ? "valid" : "error",
        items: evaluatedChildren,
      };
    }
    default: {
      const check = CHARACTER_TYPE_CHECKS[rule.code];
      const isValid = check ? check(password) : true;
      return { code: rule.code, label: rule.label, isValid, status: isValid ? "valid" : "error" };
    }
  }
}

/**
 * Live-evaluates a tenant's full password policy (`transaction.passwordPolicy`) against the
 * given password, preserving grouped rules (e.g. "at least 3 of: upper/lower/number/special").
 *
 * Unlike the SDK's own `manager.validatePassword()`, which prefers the older, lossy
 * `passwordComplexityPolicy` shape when both are present and silently drops the "contains at
 * least N of" grouping for tenants using `character_type_rule: "at_least"`, this reads directly
 * from `passwordSecurityInfo`, the richer source the backend actually enforces against.
 */
export function evaluatePasswordPolicy(
  password: string,
  policy: PasswordPolicy | null | undefined
): PasswordRule[] {
  if (!policy || policy.policy === "none") return [];
  const minLength = policy.minLength ?? 8;
  const items = policy.passwordSecurityInfo ?? [];

  if (policy.policy === "low" && items.length === 0) {
    const isValid = password.length >= minLength;
    return [
      {
        code: "password-policy-not-conformant",
        label: `Password must be at least ${minLength} characters long.`,
        isValid,
        status: isValid ? "valid" : "error",
      },
    ];
  }

  return items.map((rule) => evaluateRule(rule, password, minLength));
}
