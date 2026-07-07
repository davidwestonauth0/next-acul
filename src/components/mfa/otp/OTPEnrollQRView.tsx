import React, { useRef, useState } from "react";
import { AuthScreen, Button, Input } from "../../ui";

type OTPEnrollQRViewProps = {
  otpEnrollQRManager: any;
};

export const OTPEnrollQRView: React.FC<OTPEnrollQRViewProps> = ({
  otpEnrollQRManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (otpEnrollQRManager.screen.texts ?? {}) as Record<string, string>;
  const qrCode = otpEnrollQRManager.screen.data?.qr_code;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      await otpEnrollQRManager.continue({ code });
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleView = async () => {
    setSubmitting(true);
    try {
      await otpEnrollQRManager.toggleView();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await otpEnrollQRManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={otpEnrollQRManager}
      eyebrow={texts.logoAltText ?? "Authenticator setup"}
      title={texts.title ?? "Scan the QR code"}
      subtitle={texts.description ?? "Open your authenticator app and scan the code below."}
      errors={otpEnrollQRManager.transaction.errors}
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
      <div className="acul-card mb-6 flex flex-col items-center justify-center">
        {qrCode ? (
          <img src={qrCode} alt="QR code" className="w-48 h-48" />
        ) : (
          <p className="text-sm text-muted-foreground">Loading QR code…</p>
        )}
      </div>
      <div className="text-center mb-6">
        <button
          type="button"
          onClick={handleToggleView}
          disabled={submitting}
          className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.troubleScanningText ?? "Trouble scanning?"}
        </button>
      </div>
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
