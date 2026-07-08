import React from "react";

type SecondaryLinkProps = {
  label: string;
  href?: string;
  onClick?: () => void;
};

const secondaryLinkClass = "acul-link block w-full text-center text-xs uppercase tracking-[0.16em]";

export const SecondaryLink: React.FC<SecondaryLinkProps> = ({ label, href, onClick }) =>
  href ? (
    <a href={href} className={secondaryLinkClass}>
      {label}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={secondaryLinkClass}>
      {label}
    </button>
  );
