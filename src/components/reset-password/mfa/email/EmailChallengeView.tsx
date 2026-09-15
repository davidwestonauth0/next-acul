import React, { useRef, useState } from "react";
import { AuthScreen, Button, OtpInput, type OtpInputHandle } from "../../../ui";

type EmailChallengeViewProps = {
  emailChallengeManager: any;
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const EmailChallengeView: React.FC<EmailChallengeViewProps> = ({
  emailChallengeManager,
  onContinue,
}) => {
  const codeRef = useRef<OtpInputHandle>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (emailChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const email = emailChallengeManager.screen.data?.email;
  const hasAnotherMethod = (emailChallengeManager.user?.enrolledFactors?.length ?? 0) > 1;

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

  const handleResendCode = async () => {
    setSubmitting(true);
    try {
      await emailChallengeManager.resendCode();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await emailChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={emailChallengeManager}
      eyebrow={texts.logoAltText ?? "Reset password"}
      title={texts.title ?? "Verify your identity"}
      subtitle={
        <>
          {texts.description ?? "We sent a one-time code to"}{" "}
          {email && <strong className="text-foreground">{email}</strong>}
        </>
      }
      errors={emailChallengeManager.transaction.errors}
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
        <OtpInput
          ref={codeRef}
          name="code"
          label={texts.placeholder ?? "One-time code"}
          autoFocus
          required
          disabled={submitting}
        />
        {emailChallengeManager.screen.data?.showRememberDevice && (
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
      <div className="mt-4 text-sm">
        <button
          type="button"
          onClick={handleResendCode}
          disabled={submitting}
          className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.resendActionText ?? texts.resendText ?? "Resend code"}
        </button>
      </div>
    </AuthScreen>
  );
};
