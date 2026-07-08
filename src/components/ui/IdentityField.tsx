import React from "react";

type IdentityFieldProps = {
  label?: string;
  value: string;
  edit?: { label: string; href?: string; onClick?: () => void };
};

export const IdentityField: React.FC<IdentityFieldProps> = ({ label, value, edit }) => (
  <div className="mb-4">
    {label && <label className="acul-label">{label}</label>}
    <div className="acul-input flex items-center justify-between gap-3">
      <span className="truncate">{value}</span>
      {edit &&
        (edit.href ? (
          <a href={edit.href} className="acul-link shrink-0 text-xs uppercase tracking-[0.08em]">
            {edit.label}
          </a>
        ) : (
          <button
            type="button"
            onClick={edit.onClick}
            className="acul-link shrink-0 text-xs uppercase tracking-[0.08em]"
          >
            {edit.label}
          </button>
        ))}
    </div>
  </div>
);
