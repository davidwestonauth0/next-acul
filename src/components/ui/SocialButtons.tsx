import React from "react";
import { Button } from "./Button";
import { Divider } from "./Divider";

type Connection = {
  name: string;
  options?: { displayName?: string };
};

type SocialButtonsProps = {
  connections?: Connection[] | null;
  separatorText?: string;
  onClick: (connection: string) => void;
  disabled?: boolean;
};

export const SocialButtons: React.FC<SocialButtonsProps> = ({
  connections,
  separatorText,
  onClick,
  disabled,
}) => {
  if (!connections?.length) return null;
  return (
    <>
      <Divider>{separatorText ?? "Or"}</Divider>
      <div className="grid gap-2.5">
        {connections.map((c) => (
          <Button
            key={c.name}
            variant="secondary"
            disabled={disabled}
            onClick={() => onClick(c.name)}
          >
            {c.options?.displayName ?? c.name}
          </Button>
        ))}
      </div>
    </>
  );
};
