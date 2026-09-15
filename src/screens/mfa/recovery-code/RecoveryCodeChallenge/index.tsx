import React, { useRef, useState } from "react";
import MfaRecoveryCodeChallenge from "@auth0/auth0-acul-js/mfa-recovery-code-challenge";
import { AuthScreen, Button, Input } from "../../../../components/ui";

const RecoveryCodeChallenge: React.FC = () => {
  const [manager] = useState(() => new MfaRecoveryCodeChallenge());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const codeRef = useRef<HTMLInputElement>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const hasAnotherMethod = (manager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await manager.continue({ code: codeRef.current?.value ?? "" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Recovery"}
      title={texts.title ?? "Enter your recovery code"}
      subtitle={texts.description ?? "Use one of your saved recovery codes to continue."}
      errors={manager.transaction.errors}
      footer={
        hasAnotherMethod && (
          <button
            type="button"
            onClick={() => manager.tryAnotherMethod()}
            className="acul-link"
          >
            {texts.pickAuthenticatorText ?? "Try another method"}
          </button>
        )
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={codeRef}
          name="recovery-code"
          label={texts.codePlaceholder ?? "Recovery code"}
          autoComplete="one-time-code"
          autoFocus
          required
          disabled={submitting}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Verify"}
        </Button>
      </form>
    </AuthScreen>
  );
};

export default RecoveryCodeChallenge;
