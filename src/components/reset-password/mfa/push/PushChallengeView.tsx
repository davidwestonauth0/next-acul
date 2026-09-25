import React, { useState, useEffect, useRef } from "react";
import { AuthScreen, Button } from "../../../ui";

type PushChallengeViewProps = {
  pushChallengeManager: any;
};

export const PushChallengeView: React.FC<PushChallengeViewProps> = ({
  pushChallengeManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  // Ref, not state — startPolling()'s onCompleted closure below needs to
  // read whatever the checkbox is set to AT THE MOMENT the push is
  // approved, not whatever it was when polling started.
  const rememberDeviceRef = useRef(rememberDevice);
  rememberDeviceRef.current = rememberDevice;
  const pollingControlRef = useRef<{ startPolling: () => void; stopPolling: () => void } | null>(null);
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

  // The SDK's own polling primitive — NOT pushChallengeManager.continue()
  // called on a setInterval. This screen's continue() (per the SDK's own
  // source, @auth0/auth0-acul-js/screens/reset-password-mfa-push-challenge-push)
  // submits its form data with NO "action" field at all — unlike the
  // sibling login-flow screen's continue(), which sets action:"continue"
  // on every call. Repeatedly submitting a form action-less request every
  // 5 seconds (the previous approach here) was corrupting this
  // transaction's state server-side, surfacing as
  // "mfa-push-verify-authenticator-error" and the screen never advancing
  // even after the push itself was genuinely approved (confirmed via
  // gd_auth_succeed in the tenant logs). pollingManager()'s onCompleted
  // fires exactly once, only once approval is detected — continue()
  // belongs there, matching the SDK's own documented usage, and is never
  // called speculatively while still pending.
  useEffect(() => {
    const control = pushChallengeManager.pollingManager({
      intervalMs: 5000,
      onCompleted: () => {
        pushChallengeManager.continue({ rememberDevice: rememberDeviceRef.current });
      },
    });
    pollingControlRef.current = control;
    control.startPolling();
    return () => control.stopPolling();
  }, [pushChallengeManager]);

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
      eyebrow={texts.logoAltText ?? "Reset password"}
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
