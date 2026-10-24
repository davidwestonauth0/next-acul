import React from "react";
import { cn } from "./cn";
import { countryCodeToFlagEmoji } from "../../lib/countryFlag";
import type { CountryCodeOption } from "../../lib/identifierField";

type PhoneFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string;
  containerClassName?: string;
  /** Countries available for phone entry, or `null`/empty to hide the country selector entirely
   * (e.g. the tenant hasn't opted in via `context_configuration: ["country_codes"]`). */
  countryOptions?: CountryCodeOption[] | null;
  countryCode?: string;
  onCountryCodeChange?: (code: string) => void;
};

export const PhoneField = React.forwardRef<HTMLInputElement, PhoneFieldProps>(
  (
    { label, countryOptions, countryCode, onCountryCodeChange, containerClassName, id, className, ...rest },
    ref
  ) => {
    const inputId = id ?? rest.name ?? Math.random().toString(36).slice(2);
    return (
      <div className={cn("mb-4", containerClassName)}>
        {label && (
          <label htmlFor={inputId} className="acul-label">
            {label}
          </label>
        )}
        <div className="w-full bg-card border border-input rounded flex items-stretch transition focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
          {countryOptions && countryOptions.length > 0 && (
            <select
              value={countryCode}
              onChange={(e) => onCountryCodeChange?.(e.target.value)}
              aria-label="Country code"
              className="shrink-0 bg-transparent px-2 text-sm text-foreground border-r border-input focus:outline-none"
            >
              {countryOptions.map((option) => (
                <option key={`${option.code}-${option.dialCode}`} value={option.code}>
                  {countryCodeToFlagEmoji(option.code)} {option.dialCode}
                </option>
              ))}
            </select>
          )}
          <input
            ref={ref}
            id={inputId}
            type="tel"
            className={cn("flex-1 min-w-0 bg-transparent px-3 py-2.5 text-sm focus:outline-none", className)}
            {...rest}
          />
        </div>
      </div>
    );
  }
);
PhoneField.displayName = "PhoneField";
