import React from "react";

type ErrorLike = { message?: string } | string;

export const ErrorList: React.FC<{ errors?: ErrorLike[] | null }> = ({ errors }) => {
  if (!errors?.length) return null;
  return (
    <div
      role="alert"
      className="mb-4 rounded border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-destructive"
    >
      <ul className="space-y-1">
        {errors.map((e, i) => (
          <li key={i}>{typeof e === "string" ? e : e.message}</li>
        ))}
      </ul>
    </div>
  );
};
