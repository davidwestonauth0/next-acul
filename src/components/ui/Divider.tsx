import React from "react";

export const Divider: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  if (!children) {
    return <div className="my-6 h-px bg-border" />;
  }
  return <div className="acul-divider">{children}</div>;
};
