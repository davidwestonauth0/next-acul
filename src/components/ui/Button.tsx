import React from "react";
import { cn } from "./cn";

type Variant = "primary" | "secondary" | "accent" | "ghost";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  loading?: boolean;
};

const variantClass: Record<Variant, string> = {
  primary: "acul-btn-primary",
  secondary: "acul-btn-secondary",
  accent: "acul-btn-accent",
  ghost: "acul-btn-ghost",
};

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  loading,
  disabled,
  className,
  children,
  ...rest
}) => (
  <button
    {...rest}
    disabled={disabled || loading}
    className={cn(variantClass[variant], className)}
  >
    {loading && (
      <span className="inline-block w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
    )}
    {children}
  </button>
);
