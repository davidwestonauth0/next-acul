import React, { useState, useEffect, useRef, useCallback } from "react";
import { AuthScreen, Button } from "../../ui";

type PushChallengeViewProps = {
  pushChallengeManager: any;
};

export const PushChallengeView: React.FC<PushChallengeViewProps> = ({
  pushChallengeManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const pollInterval = useRef<number>(0);
  const texts = (pushChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const { deviceName, showRememberDevice } = pushChallengeManager.screen.data ?? {};
  const enrolledFactors = pushChallengeManager.user?.enrolledFactors ?? [];
  const hasAnotherMethod = enrolledFactors.length > 1;
  const allowCodeFallback = enrolledFactors.includes("otp");

  useEffect(() => {
    const savedFormData = pushChallengeManager.untrustedData?.submittedFormData;
    if (savedFormData?.rememberDevice !== undefined) {
      setRememberDevice(savedFormData.rememberDevice);
    }
  }, [pushChallengeManager]);

  // Reverted to interval-based continue() polling — pollingManager() was
  // tried as a fix for the sibling reset-password screen, but it broke
  // THIS screen too (push accepted, front end never reacted), confirming
  // this setInterval(continue) pattern is the one that actually works,
  // not a bug to route around.
  const startPolling = useCallback(() => {
    pushChallengeManager.continue({ rememberDevice });
  }, [pushChallengeManager, rememberDevice]);

  useEffect(() => {
    clearInterval(pollInterval.current);
    pollInterval.current = window.setInterval(startPolling, 5000);
    return () => clearInterval(pollInterval.current);
  }, [startPolling]);

  const handleResend = async () => {
    setSubmitting(true);
    try {
      await pushChallengeManager.resendPushNotification({ rememberDevice });
    } finally {
      setSubmitting(false);
    }
  };

  const handleEnterCodeManually = async () => {
    setSubmitting(true);
    try {
      await pushChallengeManager.enterCodeManually({ rememberDevice });
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await pushChallengeManager.tryAnotherMethod({ rememberDevice });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={pushChallengeManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Approve from your phone"}
      subtitle={
        <>
          {texts.description ?? "We sent a push notification to your device"}
          {deviceName && (
            <>
              {" "}
              <strong className="text-foreground">{deviceName}</strong>
            </>
          )}
          .
        </>
      }
      errors={pushChallengeManager.transaction.errors}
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
      <div className="flex flex-col items-center justify-center py-8">
        <span className="inline-block w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-sm text-muted-foreground text-center">
          {texts.placeholder ?? "Approve the request in the app."}
        </p>
      </div>
      {showRememberDevice && (
        <label className="flex items-center gap-2 mb-4 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={rememberDevice}
            onChange={(e) => setRememberDevice(e.target.checked)}
            disabled={submitting}
            className="h-4 w-4 rounded border-input text-accent focus:ring-2 focus:ring-ring/30"
          />
          {texts.rememberMeText ?? "Remember this device"}
        </label>
      )}
      {allowCodeFallback && (
        <Button variant="secondary" onClick={handleEnterCodeManually} disabled={submitting}>
          {texts.enterCodeManuallyText ?? "Enter code instead"}
        </Button>
      )}
      <div className="mt-3 text-sm text-center">
        <button
          type="button"
          onClick={handleResend}
          disabled={submitting}
          className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.resendActionText ?? texts.resendText ?? "Resend notification"}
        </button>
      </div>
    </AuthScreen>
  );
};
