import React from "react";
import { cn } from "./cn";

/**
 * A single rule as returned by an ACUL screen manager's `validatePassword()`.
 * Mirrors the SDK's `PasswordComplexityRule` (kept local to avoid coupling the
 * UI layer to the SDK's deep import path).
 */
export type PasswordRule = {
  code: string;
  label: string;
  status: "valid" | "error";
  isValid: boolean;
  items?: PasswordRule[];
};

const CheckIcon: React.FC = () => (
  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
    <path
      d="M3.5 8.5l3 3 6-7"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DotIcon: React.FC = () => (
  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" fill="none" aria-hidden="true">
    <circle cx="8" cy="8" r="2.25" fill="currentColor" />
  </svg>
);

const RuleRow: React.FC<{ rule: PasswordRule }> = ({ rule }) => {
  const met = rule.status === "valid";
  return (
    <li>
      <div
        className={cn(
          "flex items-center gap-2 text-xs transition-colors",
          met ? "text-emerald-600" : "text-muted-foreground"
        )}
      >
        <span className={met ? "text-emerald-600" : "text-muted-foreground/60"}>
          {met ? <CheckIcon /> : <DotIcon />}
        </span>
        <span>{rule.label}</span>
      </div>
      {rule.items?.length ? (
        <ul className="mt-1.5 ml-5 space-y-1.5">
          {rule.items.map((item) => (
            <RuleRow key={item.code} rule={item} />
          ))}
        </ul>
      ) : null}
    </li>
  );
};

type PasswordRequirementsProps = {
  /** Rule results from `manager.validatePassword(password)`. */
  rules?: PasswordRule[] | null;
  /** Hide the list entirely until the user has interacted with the field. */
  show?: boolean;
  className?: string;
};

/**
 * Live password-policy checklist. Renders the tenant's configured password
 * rules and reflects, per keystroke, which requirements the current input
 * satisfies. Drive it from a screen manager's `validatePassword()` output.
 */
export const PasswordRequirements: React.FC<PasswordRequirementsProps> = ({
  rules,
  show = true,
  className,
}) => {
  if (!show || !rules?.length) return null;
  return (
    <ul
      className={cn("-mt-2 mb-4 space-y-1.5", className)}
      aria-label="Password requirements"
      aria-live="polite"
    >
      {rules.map((rule) => (
        <RuleRow key={rule.code} rule={rule} />
      ))}
    </ul>
  );
};
