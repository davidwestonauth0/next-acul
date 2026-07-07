import React, { useRef, useState } from "react";
import { AuthScreen, Button, Input } from "../../ui";

type OTPEnrollCodeViewProps = {
  otpEnrollCodeManager: any;
};

export const OTPEnrollCodeView: React.FC<OTPEnrollCodeViewProps> = ({
  otpEnrollCodeManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (otpEnrollCodeManager.screen.texts ?? {}) as Record<string, string>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      await otpEnrollCodeManager.continue({ code });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await otpEnrollCodeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={otpEnrollCodeManager}
      eyebrow={texts.logoAltText ?? "Authenticator setup"}
      title={texts.title ?? "Enter the setup code"}
      subtitle={texts.description ?? "Type the code into your authenticator app, then enter the verification code below."}
      errors={otpEnrollCodeManager.transaction.errors}
      footer={
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={submitting}
          className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.pickAuthenticatorText ?? "Try another method"}
        </button>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={codeRef}
          name="code"
          label={texts.placeholder ?? "Verification code"}
          autoComplete="one-time-code"
          inputMode="numeric"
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
