import React, { useState } from "react";
import MfaWebAuthnNotAvailableError from "@auth0/auth0-acul-js/mfa-webauthn-not-available-error";
import { AuthScreen, Button } from "../../../components/ui";

const WebAuthnNotAvailable: React.FC = () => {
  const [manager] = useState(() => new MfaWebAuthnNotAvailableError());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  const handleTryAnother = async () => {
    setSubmitting(true);
    try {
      await manager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Authentication unavailable"}
      title={texts.title ?? "Security keys unavailable"}
      subtitle={
        texts.description ??
        "Your browser or device doesn't support security keys. Please choose another method to verify your identity."
      }
      errors={manager.transaction.errors}
    >
      <Button onClick={handleTryAnother} loading={submitting}>
        {texts.buttonText ?? "Try another method"}
      </Button>
    </AuthScreen>
  );
};

export default WebAuthnNotAvailable;
