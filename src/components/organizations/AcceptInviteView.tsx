import React, { useState } from "react";
import { AuthScreen, Button } from "../ui";

type AcceptInviteViewProps = {
  acceptInviteManager: any;
  onContinue: () => void;
};

export const AcceptInviteView: React.FC<AcceptInviteViewProps> = ({
  acceptInviteManager,
  onContinue,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (acceptInviteManager.screen?.texts ?? {}) as Record<string, string>;

  const handleClick = async () => {
    setSubmitting(true);
    try {
      await onContinue();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={acceptInviteManager}
      eyebrow={texts.logoAltText ?? "Invitation"}
      title={texts.title ?? "Accept your invitation"}
      subtitle={texts.description ?? "Continue to join the organization."}
      errors={acceptInviteManager.transaction.errors}
    >
      <Button onClick={handleClick} loading={submitting}>
        {texts.buttonText ?? "Continue"}
      </Button>
    </AuthScreen>
  );
};
