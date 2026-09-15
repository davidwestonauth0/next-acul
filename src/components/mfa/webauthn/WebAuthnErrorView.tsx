import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type WebAuthnErrorViewProps = {
  webauthnErrorManager: any;
};

export const WebAuthnErrorView: React.FC<WebAuthnErrorViewProps> = ({
  webauthnErrorManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (webauthnErrorManager.screen.texts ?? {}) as Record<string, string>;
  const data = webauthnErrorManager.screen.data;
  const hasAnotherMethod = (webauthnErrorManager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleTryAgain = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await webauthnErrorManager.tryAgain();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await webauthnErrorManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  const handleUsePassword = async () => {
    setSubmitting(true);
    try {
      await webauthnErrorManager.usePassword();
    } finally {
      setSubmitting(false);
    }
  };

  const handleNoThanks = async () => {
    setSubmitting(true);
    try {
      await webauthnErrorManager.noThanks();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={webauthnErrorManager}
      eyebrow={texts.logoAltText ?? "Authentication error"}
      title={texts.title ?? "Something went wrong"}
      subtitle={texts.description ?? "We couldn't complete the request with your authenticator."}
      errors={webauthnErrorManager.transaction.errors}
      footer={
        <div className="flex flex-col gap-2">
          {hasAnotherMethod && (
            <button
              type="button"
              onClick={handleTryAnotherMethod}
              disabled={submitting}
              className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {texts.tryAnotherMethodButtonText ?? "Try another method"}
            </button>
          )}
          <button
            type="button"
            onClick={handleUsePassword}
            disabled={submitting}
            className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.usePasswordButtonText ?? "Use password instead"}
          </button>
          <button
            type="button"
            onClick={handleNoThanks}
            disabled={submitting}
            className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.noThanksButtonText ?? "No thanks"}
          </button>
        </div>
      }
    >
      {data && (
        <div className="mb-4 p-3 rounded-md bg-destructive/10 border border-destructive/20 text-sm text-destructive">
          <p>
            <strong>Error type:</strong> {data.errorType}
          </p>
          <p>
            <strong>Authenticator type:</strong> {data.webauthnType}
          </p>
        </div>
      )}
      <form onSubmit={handleTryAgain}>
        <Button type="submit" loading={submitting}>
          {texts.tryAgainButtonText ?? "Try again"}
        </Button>
      </form>
    </AuthScreen>
  );
};
