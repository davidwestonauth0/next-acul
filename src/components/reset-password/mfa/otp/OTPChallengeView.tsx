import React, { useRef, useState } from "react";
import { AuthScreen, Button, Input } from "../../../ui";

type OTPChallengeViewProps = {
  otpChallengeManager: any;
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const OTPChallengeView: React.FC<OTPChallengeViewProps> = ({
  otpChallengeManager,
  onContinue,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (otpChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const hasAnotherMethod = (otpChallengeManager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;
      await onContinue(code, rememberDevice);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await otpChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={otpChallengeManager}
      eyebrow={texts.logoAltText ?? "Reset password"}
      title={texts.title ?? "Verify your identity"}
      subtitle={texts.description ?? "Enter the code from your authenticator app."}
      errors={otpChallengeManager.transaction.errors}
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
          label={texts.placeholder ?? "One-time code"}
          autoComplete="one-time-code"
          inputMode="numeric"
          autoFocus
          required
          disabled={submitting}
        />
        {otpChallengeManager.screen.data?.showRememberDevice && (
          <label className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
            <input
              ref={rememberDeviceRef}
              type="checkbox"
              disabled={submitting}
              className="h-4 w-4 rounded border-input text-accent focus:ring-2 focus:ring-ring/30"
            />
            {texts.rememberMeText ?? "Remember this device for 30 days"}
          </label>
        )}
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};
