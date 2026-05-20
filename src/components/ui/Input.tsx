import React from "react";
import { cn } from "./cn";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  hint?: string;
  error?: string;
  containerClassName?: string;
};

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, hint, error, containerClassName, id, className, ...rest }, ref) => {
    const inputId = id ?? rest.name ?? Math.random().toString(36).slice(2);
    return (
      <div className={cn("mb-4", containerClassName)}>
        {label && (
          <label htmlFor={inputId} className="acul-label">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn("acul-input", error && "border-destructive focus:border-destructive focus:ring-destructive/30", className)}
          {...rest}
        />
        {hint && !error && <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>}
        {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
