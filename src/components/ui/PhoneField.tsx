import React from "react";
import { cn } from "./cn";

type PhoneFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string;
  countryLabel: string;
  onPickCountry: () => void;
  containerClassName?: string;
};

export const PhoneField = React.forwardRef<HTMLInputElement, PhoneFieldProps>(
  ({ label, countryLabel, onPickCountry, containerClassName, id, className, ...rest }, ref) => {
    const inputId = id ?? rest.name ?? Math.random().toString(36).slice(2);
    return (
      <div className={cn("mb-4", containerClassName)}>
        {label && (
          <label htmlFor={inputId} className="acul-label">
            {label}
          </label>
        )}
        <div className="w-full bg-card border border-input rounded flex items-stretch transition focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30">
          <button
            type="button"
            onClick={onPickCountry}
            className="shrink-0 px-3 py-2.5 text-sm text-foreground border-r border-input hover:bg-secondary transition"
          >
            {countryLabel}
          </button>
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
