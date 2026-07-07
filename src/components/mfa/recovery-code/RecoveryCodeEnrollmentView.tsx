import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type RecoveryCodeEnrollmentViewProps = {
  recoveryCodeEnrollmentManager: any;
};

export const RecoveryCodeEnrollmentView: React.FC<RecoveryCodeEnrollmentViewProps> = ({
  recoveryCodeEnrollmentManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (recoveryCodeEnrollmentManager.screen.texts ?? {}) as Record<string, string>;
  const textCode = recoveryCodeEnrollmentManager.screen?.data?.textCode ?? "******-******";

  const handleContinue = async () => {
    setSubmitting(true);
    try {
      await recoveryCodeEnrollmentManager.continue({ isCodeCopied: true });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={recoveryCodeEnrollmentManager}
      eyebrow={texts.logoAltText ?? "Recovery code"}
      title={texts.title ?? "Save your recovery code"}
      subtitle={
        texts.description ?? "Store this code somewhere safe — you'll need it to sign in if you lose your device."
      }
      errors={recoveryCodeEnrollmentManager.transaction.errors}
    >
      <div className="acul-card text-center mb-6">
        <p className="font-mono text-lg tracking-[0.18em] text-foreground">{textCode}</p>
      </div>
      <Button onClick={handleContinue} loading={submitting}>
        {texts.buttonText ?? "I've saved the code"}
      </Button>
    </AuthScreen>
  );
};
