import React, { useEffect, useState } from "react";
import PendingConsentInstance from "@auth0/auth0-acul-js/pending-consent";
import { AuthScreen, Button } from "../../components/ui";

const POLL_INTERVAL_MS = 5000;

const PendingConsent: React.FC = () => {
  const [manager] = useState(() => new PendingConsentInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [pollError, setPollError] = useState<string | null>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  useEffect(() => {
    const polling = manager.pollingManager({
      intervalMs: POLL_INTERVAL_MS,
      onCompleted: () => {
        setSubmitting(true);
        manager.continue().catch(() => {
          setSubmitting(false);
        });
      },
      onError: (error: { message?: string; responseText?: string }) => {
        setPollError(
          error?.message ??
            error?.responseText ??
            texts.pollingErrorText ??
            "Something went wrong while checking for approval."
        );
      },
    });

    polling.startPolling();
    return () => polling.stopPolling();
  }, [manager, texts.pollingErrorText]);

  const handleContinue = async () => {
    setSubmitting(true);
    try {
      await manager.continue();
    } finally {
      setSubmitting(false);
    }
  };

  const combinedErrors = [
    ...(manager.transaction.errors ?? []),
    ...(pollError ? [{ message: pollError }] : []),
  ];

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? manager.client.name ?? "Authorization"}
      title={texts.title ?? "Waiting for your approval"}
      subtitle={
        texts.description ??
        "Please review and approve or deny this request in your account portal."
      }
      errors={combinedErrors}
    >
      <div className="space-y-6">
        <div
          className="flex items-center gap-3 p-4 rounded border border-border bg-card text-sm text-muted-foreground"
          role="status"
          aria-live="polite"
        >
          <span className="inline-block w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin shrink-0" />
          <span>
            {texts.waitingText ?? "Waiting for you to complete the authorization request…"}
          </span>
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={handleContinue}
          loading={submitting}
        >
          {texts.buttonText ?? texts.continueButtonText ?? "Continue"}
        </Button>
      </div>
    </AuthScreen>
  );
};

export default PendingConsent;
