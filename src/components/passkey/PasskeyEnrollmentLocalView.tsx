import React, { useRef, useState } from "react";
import { AuthScreen, Button } from "../ui";

type PasskeyEnrollmentLocalViewProps = {
  passkeyEnrollmentLocalManager: any;
};

export const PasskeyEnrollmentLocalView: React.FC<PasskeyEnrollmentLocalViewProps> = ({
  passkeyEnrollmentLocalManager,
}) => {
  const doNotShowAgainRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (passkeyEnrollmentLocalManager.screen.texts ?? {}) as Record<string, string>;

  const handleContinue = async () => {
    setSubmitting(true);
    try {
      await passkeyEnrollmentLocalManager.continuePasskeyEnrollment();
    } finally {
      setSubmitting(false);
    }
  };

  const handleAbort = async () => {
    setSubmitting(true);
    try {
      const doNotShowAgain = doNotShowAgainRef.current?.checked ?? false;
      await passkeyEnrollmentLocalManager.abortPasskeyEnrollment({ doNotShowAgain });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={passkeyEnrollmentLocalManager}
      eyebrow={texts.logoAltText ?? "Passkey enrollment"}
      title={texts.title ?? "Enroll a passkey on this device"}
      subtitle={texts.description ?? "Use your device's screen lock to sign in next time."}
      errors={passkeyEnrollmentLocalManager.transaction.errors}
    >
      <Button onClick={handleContinue} loading={submitting}>
        {texts.buttonText ?? "Continue"}
      </Button>
      <label className="flex items-center gap-2 mt-4 mb-4 text-sm text-muted-foreground">
        <input
          id="doNotShowAgain"
          name="doNotShowAgain"
          type="checkbox"
          ref={doNotShowAgainRef}
          className="h-4 w-4 rounded border-input text-accent focus:ring-2 focus:ring-ring/30"
        />
        {texts.doNotShowAgainText ?? "Don't prompt for this device again"}
      </label>
      <Button variant="ghost" onClick={handleAbort} disabled={submitting}>
        {texts.cancelButtonText ?? "Cancel"}
      </Button>
    </AuthScreen>
  );
};
