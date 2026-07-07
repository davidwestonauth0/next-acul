import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type WebAuthnPlatformEnrollmentViewProps = {
  webauthnPlatformEnrollmentManager: any;
};

export const WebAuthnPlatformEnrollmentView: React.FC<WebAuthnPlatformEnrollmentViewProps> = ({
  webauthnPlatformEnrollmentManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (webauthnPlatformEnrollmentManager.screen.texts ?? {}) as Record<string, string>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await webauthnPlatformEnrollmentManager.submitPasskeyCredential();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSnoozeDevice = async () => {
    setSubmitting(true);
    try {
      await webauthnPlatformEnrollmentManager.snoozeEnrollment();
    } finally {
      setSubmitting(false);
    }
  };

  const handleRefuseDevice = async () => {
    setSubmitting(true);
    try {
      await webauthnPlatformEnrollmentManager.refuseEnrollmentOnThisDevice();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={webauthnPlatformEnrollmentManager}
      eyebrow={texts.logoAltText ?? "Passkey enrollment"}
      title={texts.title ?? "Add a passkey to this device"}
      subtitle={
        texts.description ??
        "Use your device's screen lock — fingerprint, face, or PIN — to sign in faster next time."
      }
      errors={webauthnPlatformEnrollmentManager.transaction.errors}
      footer={
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={handleSnoozeDevice}
            disabled={submitting}
            className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.snoozeEnrollmentButtonText ?? "Remind me later"}
          </button>
          <button
            type="button"
            onClick={handleRefuseDevice}
            disabled={submitting}
            className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.refuseEnrollmentButtonText ?? "Not on this device"}
          </button>
        </div>
      }
    >
      <form onSubmit={handleSubmit}>
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Enroll passkey"}
        </Button>
      </form>
    </AuthScreen>
  );
};
