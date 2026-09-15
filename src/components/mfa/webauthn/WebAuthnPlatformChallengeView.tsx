import React, { useRef, useState } from "react";
import { AuthScreen, Button } from "../../ui";

type WebAuthnPlatformChallengeViewProps = {
  webauthnPlatformChallengeManager: any;
};

export const WebAuthnPlatformChallengeView: React.FC<WebAuthnPlatformChallengeViewProps> = ({
  webauthnPlatformChallengeManager,
}) => {
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (webauthnPlatformChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const hasAnotherMethod = (webauthnPlatformChallengeManager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;
      await webauthnPlatformChallengeManager.verify({ rememberDevice });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await webauthnPlatformChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={webauthnPlatformChallengeManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Verify with this device"}
      subtitle={
        texts.description ??
        "Use your device's screen lock — fingerprint, face, or PIN — to continue."
      }
      errors={webauthnPlatformChallengeManager.transaction.errors}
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
      <form onSubmit={handleSubmit}>
        {webauthnPlatformChallengeManager.screen.data?.showRememberDevice && (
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
          {texts.buttonText ?? "Verify with this device"}
        </Button>
      </form>
    </AuthScreen>
  );
};
