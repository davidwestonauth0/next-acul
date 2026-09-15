import React, { useRef, useState } from "react";
import { AuthScreen, Button } from "../../ui";

type WebAuthnRoamingChallengeViewProps = {
  webauthnRoamingChallengeManager: any;
};

export const WebAuthnRoamingChallengeView: React.FC<WebAuthnRoamingChallengeViewProps> = ({
  webauthnRoamingChallengeManager,
}) => {
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const texts = (webauthnRoamingChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const webauthnType = webauthnRoamingChallengeManager.screen?.data?.webauthnType;
  const hasAnotherMethod = (webauthnRoamingChallengeManager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;
      await webauthnRoamingChallengeManager.verify({ rememberDevice });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await webauthnRoamingChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={webauthnRoamingChallengeManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Verify with your security key"}
      subtitle={
        <>
          {texts.description ?? "Insert your security key and follow the browser prompts."}
          {webauthnType && (
            <span className="block mt-1 text-xs text-muted-foreground">
              Authenticator type: {webauthnType}
            </span>
          )}
        </>
      }
      errors={webauthnRoamingChallengeManager.transaction.errors}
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
        {webauthnRoamingChallengeManager.screen.data?.showRememberDevice && (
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
          {texts.buttonText ?? "Verify with security key"}
        </Button>
      </form>
    </AuthScreen>
  );
};
