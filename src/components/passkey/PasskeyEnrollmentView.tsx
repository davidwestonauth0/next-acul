import React, { useState } from "react";
import { AuthScreen, Button } from "../ui";
import PasskeyGuide from "./PasskeyGuide";

type PasskeyEnrollmentViewProps = {
  passkeyEnrollmentManager: any;
};

export const PasskeyEnrollmentView: React.FC<PasskeyEnrollmentViewProps> = ({
  passkeyEnrollmentManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (passkeyEnrollmentManager.screen.texts ?? {}) as Record<string, string>;

  const handleContinue = async () => {
    setSubmitting(true);
    try {
      await passkeyEnrollmentManager.continuePasskeyEnrollment();
    } finally {
      setSubmitting(false);
    }
  };

  const handleAbort = async () => {
    setSubmitting(true);
    try {
      await passkeyEnrollmentManager.abortPasskeyEnrollment();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={passkeyEnrollmentManager}
      eyebrow={texts.logoAltText ?? "Passkey enrollment"}
      title={texts.title ?? "Add a passkey to sign in faster"}
      subtitle={texts.description ?? "Create a passkey to make it even easier to log in next time."}
      errors={passkeyEnrollmentManager.transaction.errors}
      size="lg"
    >
      <div className="mb-8">
        <PasskeyGuide />
      </div>
      <Button onClick={handleContinue} loading={submitting}>
        {texts.buttonText ?? "Enrol passkey"}
      </Button>
      <div className="mt-3">
        <Button variant="ghost" onClick={handleAbort} disabled={submitting}>
          {texts.skipButtonText ?? "Skip for now"}
        </Button>
      </div>
    </AuthScreen>
  );
};
