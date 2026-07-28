import React from "react";
import { cn } from "./cn";

type SecondaryLinkProps = {
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
};

const secondaryLinkClass = "acul-link block w-full text-center text-xs uppercase tracking-[0.16em]";

export const SecondaryLink: React.FC<SecondaryLinkProps> = ({ label, href, onClick, className }) =>
  href ? (
    <a href={href} className={cn(secondaryLinkClass, className)}>
      {label}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cn(secondaryLinkClass, className)}>
      {label}
    </button>
  );
