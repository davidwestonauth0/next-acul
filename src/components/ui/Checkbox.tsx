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
          "flex items-center gap-2 mb-4 text-sm text-foreground select-none cursor-pointer",
          rest.disabled && "opacity-60 cursor-not-allowed",
          containerClassName
        )}
      >
        <input
          ref={ref}
          id={inputId}
          name={name}
          type="checkbox"
          className={cn(
            "h-4 w-4 rounded border border-input bg-card accent-accent",
            "focus:outline-none focus:ring-2 focus:ring-ring/30",
            className
          )}
          {...rest}
        />
        <span>{label}</span>
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";
