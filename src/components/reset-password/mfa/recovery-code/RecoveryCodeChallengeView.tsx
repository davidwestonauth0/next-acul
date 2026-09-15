import React, { useRef, useState } from "react";
import { AuthScreen, Button, Input } from "../../../ui";

type RecoveryCodeChallengeViewProps = {
  recoveryCodeChallengeManager: any;
  onContinue: (code: string) => void;
};

export const RecoveryCodeChallengeView: React.FC<RecoveryCodeChallengeViewProps> = ({
  recoveryCodeChallengeManager,
  onContinue,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (recoveryCodeChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const hasAnotherMethod = (recoveryCodeChallengeManager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      await onContinue(code);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await recoveryCodeChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={recoveryCodeChallengeManager}
      eyebrow={texts.logoAltText ?? "Reset password"}
      title={texts.title ?? "Enter a recovery code"}
      subtitle={texts.description ?? "Enter one of the recovery codes you saved when enrolling."}
      errors={recoveryCodeChallengeManager.transaction.errors}
      footer={
        hasAnotherMethod && (
          <button
            type="button"
            onClick={handleTryAnotherMethod}
            disabled={submitting}
            className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.pickAuthenticatorText ?? "Try another method"}
          </button>
        )
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={codeRef}
          name="code"
          label={texts.placeholder ?? "Recovery code"}
          autoFocus
          required
          disabled={submitting}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};
