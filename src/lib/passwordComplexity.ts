import type { PasswordRule } from "../components/ui/PasswordRequirements";

/**
 * Mirrors the SDK's `PasswordComplexityPolicy` (from `transaction.passwordComplexityPolicy`),
 * but widened to `string` for the rule enums — tenants can send values (e.g.
 * "three_of_four", "truncate") that aren't in the SDK's published `.d.ts` unions.
 */
export type PasswordComplexityPolicy = {
  character_type_rule: string;
  character_types: Array<"lowercase" | "uppercase" | "number" | "special">;
  identical_characters: string;
  sequential_characters: string;
  max_length_exceeded: string;
  min_length: number;
};

const TYPE_CHECKERS: Record<string, (char: string) => boolean> = {
  lowercase: (c) => /[a-z]/.test(c),
  uppercase: (c) => /[A-Z]/.test(c),
  number: (c) => /[0-9]/.test(c),
  special: (c) => /[^a-zA-Z0-9]/.test(c),
};

const TYPE_LABELS: Record<string, string> = {
  lowercase: "a lowercase letter",
  uppercase: "an uppercase letter",
  number: "a number",
  special: "a special character",
};

function satisfiesType(password: string, type: string): boolean {
  const check = TYPE_CHECKERS[type];
  return check ? [...password].some(check) : false;
}

function hasSequentialRun(password: string, runLength: number): boolean {
  const lower = password.toLowerCase();
  for (let i = 0; i <= lower.length - runLength; i++) {
    let ascending = true;
    let descending = true;
    for (let j = 1; j < runLength; j++) {
      const prev = lower.charCodeAt(i + j - 1);
      const curr = lower.charCodeAt(i + j);
      if (curr - prev !== 1) ascending = false;
      if (prev - curr !== 1) descending = false;
    }
    if (ascending || descending) return true;
  }
  return false;
}

const rule = (code: string, label: string, isValid: boolean): PasswordRule => ({
  code,
  label,
  isValid,
  status: isValid ? "valid" : "error",
});

/** Builds a live password-requirements checklist from the tenant's configured complexity policy. */
export function evaluatePasswordComplexity(
  password: string,
  policy: PasswordComplexityPolicy | null | undefined
): PasswordRule[] {
  if (!policy) return [];

  const rules: PasswordRule[] = [
    rule(
      "min_length",
      `At least ${policy.min_length} characters`,
      password.length >= policy.min_length
    ),
  ];

  const types = policy.character_types ?? [];
  if (types.length > 0) {
    const requiredCount = policy.character_type_rule === "all" ? types.length : Math.max(1, types.length - 1);
    const satisfiedCount = types.filter((t) => satisfiesType(password, t)).length;
    const typeList = types.map((t) => TYPE_LABELS[t] ?? t).join(", ");

    rules.push(
      rule(
        "character_types",
        requiredCount >= types.length
          ? `Contains ${typeList}`
          : `Contains at least ${requiredCount} of: ${typeList}`,
        satisfiedCount >= requiredCount
      )
    );
  }

  if (policy.identical_characters === "block") {
    rules.push(
      rule(
        "identical_characters",
        "No more than 2 identical characters in a row",
        password.length === 0 || !/(.)\1\1/.test(password)
      )
    );
  }

  if (policy.sequential_characters === "block") {
    rules.push(
      rule(
        "sequential_characters",
        "No 3 or more sequential characters (e.g. abc, 123)",
        password.length === 0 || !hasSequentialRun(password, 3)
      )
    );
  }

  return rules;
}
