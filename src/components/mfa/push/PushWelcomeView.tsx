import React, { useState } from "react";
import { AuthScreen, Button } from "../../ui";

type PushWelcomeViewProps = {
  pushWelcomeManager: any;
};

export const PushWelcomeView: React.FC<PushWelcomeViewProps> = ({
  pushWelcomeManager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const texts = (pushWelcomeManager.screen.texts ?? {}) as Record<string, string>;

  const handleContinue = async () => {
    setSubmitting(true);
    try {
      await pushWelcomeManager.enroll();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await pushWelcomeManager.pickAuthenticator();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={pushWelcomeManager}
      eyebrow={texts.logoAltText ?? "Push notifications"}
      title={texts.title ?? "Set up push notifications"}
      subtitle={texts.description ?? "Approve sign-ins from your phone instead of typing a code."}
      errors={pushWelcomeManager.transaction.errors}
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
      <Button onClick={handleContinue} loading={submitting}>
        {texts.buttonText ?? "Continue"}
      </Button>
    </AuthScreen>
  );
};
