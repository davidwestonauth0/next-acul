import React from "react";
import { cn } from "./cn";

type CheckboxProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: React.ReactNode;
  containerClassName?: string;
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, id, name, containerClassName, className, ...rest }, ref) => {
    const inputId = id ?? name ?? Math.random().toString(36).slice(2);
    return (
      <label
        htmlFor={inputId}
        className={cn(
          "flex items-center gap-2.5 mb-4 text-sm text-foreground select-none cursor-pointer",
          rest.disabled && "opacity-60 cursor-not-allowed",
          containerClassName
        )}
      >
        <span className="relative inline-flex h-[18px] w-[18px] shrink-0">
          <input
            ref={ref}
            id={inputId}
            name={name}
            type="checkbox"
            className={cn("peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0", className)}
            {...rest}
          />
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded border border-input bg-card transition-colors",
              "peer-checked:border-accent peer-checked:bg-accent",
              "peer-focus-visible:border-ring peer-focus-visible:ring-2 peer-focus-visible:ring-ring/30"
            )}
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="pointer-events-none absolute inset-0 h-full w-full scale-0 p-[3px] text-accent-foreground transition-transform peer-checked:scale-100"
          >
            <path
              d="M3 8.5L6.2 11.7L13 4.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span>{label}</span>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";
