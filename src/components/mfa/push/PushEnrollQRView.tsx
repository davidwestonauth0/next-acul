import React, { useEffect, useRef, useCallback, useState } from "react";
import { AuthScreen } from "../../ui";

type PushEnrollQRViewProps = {
  pushEnrollQRManager: any;
};

export const PushEnrollQRView: React.FC<PushEnrollQRViewProps> = ({
  pushEnrollQRManager,
}) => {
  const pollInterval = useRef<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const texts = (pushEnrollQRManager.screen.texts ?? {}) as Record<string, string>;
  const qrCode = pushEnrollQRManager.screen.data?.qrCode;

  const startPolling = useCallback(() => {
    const continueForm = document.getElementById("continueForm") as HTMLFormElement | null;
    continueForm?.submit();
  }, []);

  useEffect(() => {
    clearInterval(pollInterval.current);
    pollInterval.current = window.setInterval(startPolling, 5000);
    return () => clearInterval(pollInterval.current);
  }, [startPolling]);

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await pushEnrollQRManager.pickAuthenticator();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={pushEnrollQRManager}
      eyebrow={texts.logoAltText ?? "Push notifications"}
      title={texts.title ?? "Scan to connect your app"}
      subtitle={texts.description ?? "Open the authenticator app on your phone and scan the QR code."}
      errors={pushEnrollQRManager.transaction.errors}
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
      <div className="acul-card flex flex-col items-center justify-center mb-4">
        {qrCode ? (
          <img src={qrCode} alt="QR code" className="w-48 h-48" />
        ) : (
          <p className="text-sm text-muted-foreground">Loading QR code…</p>
        )}
      </div>
      <form method="POST" action="#continueForm" id="continueForm">
        <input type="hidden" name="state" value={pushEnrollQRManager.transaction.state} />
      </form>
    </AuthScreen>
  );
};
