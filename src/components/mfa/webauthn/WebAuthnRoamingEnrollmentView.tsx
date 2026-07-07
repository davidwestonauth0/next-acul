import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type WebAuthnRoamingEnrollmentViewProps = {
  webauthnRoamingEnrollmentManager: any;
};

export const WebAuthnRoamingEnrollmentView: React.FC<WebAuthnRoamingEnrollmentViewProps> = ({
  webauthnRoamingEnrollmentManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (webauthnRoamingEnrollmentManager.screen.texts ?? {}) as Record<string, string>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await webauthnRoamingEnrollmentManager.enroll();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await webauthnRoamingEnrollmentManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={webauthnRoamingEnrollmentManager}
      eyebrow={texts.logoAltText ?? "Security key enrollment"}
      title={texts.title ?? "Add a security key"}
      subtitle={texts.description ?? "Enroll your security key to enhance your account security."}
      errors={webauthnRoamingEnrollmentManager.transaction.errors}
      footer={
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={submitting}
          className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.tryAnotherMethodText ?? texts.pickAuthenticatorText ?? "Try another method"}
        </button>
      }
    >
      <form onSubmit={handleSubmit}>
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Enroll security key"}
        </Button>
      </form>
    </AuthScreen>
  );
};
