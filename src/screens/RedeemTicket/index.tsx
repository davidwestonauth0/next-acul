import React, { useState } from "react";
import RedeemTicket from "@auth0/auth0-acul-js/redeem-ticket";
import { AuthScreen, Button } from "../../components/ui";

const RedeemTicketScreen: React.FC = () => {
  const [manager] = useState(() => new RedeemTicket());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  const handleContinue = async () => {
    setSubmitting(true);
    try {
      await manager.continue();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Invitation"}
      title={texts.title ?? "Welcome aboard"}
      subtitle={texts.description ?? "Continue to complete your invitation."}
      errors={manager.transaction.errors}
    >
      <Button onClick={handleContinue} loading={submitting}>
        {texts.buttonText ?? "Continue"}
      </Button>
    </AuthScreen>
  );
};

export default RedeemTicketScreen;
