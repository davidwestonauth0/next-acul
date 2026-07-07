import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type WebAuthnEnrollmentSuccessViewProps = {
  webauthnEnrollmentSuccessManager: any;
};

export const WebAuthnEnrollmentSuccessView: React.FC<WebAuthnEnrollmentSuccessViewProps> = ({
  webauthnEnrollmentSuccessManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (webauthnEnrollmentSuccessManager.screen.texts ?? {}) as Record<string, string>;
  const nickname = webauthnEnrollmentSuccessManager.screen.data?.nickname;

  const handleContinue = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await webauthnEnrollmentSuccessManager.continue();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={webauthnEnrollmentSuccessManager}
      eyebrow={texts.logoAltText ?? "Enrollment complete"}
      title={texts.title ?? "Your device is enrolled"}
      subtitle={
        nickname
          ? `Your device "${nickname}" has been added to your account.`
          : texts.description ?? "Your security key has been added to your account."
      }
      errors={webauthnEnrollmentSuccessManager.transaction.errors}
    >
      <form onSubmit={handleContinue}>
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};
