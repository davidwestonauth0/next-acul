import React, { useState } from "react";
import { type ContinueOptions } from "@auth0/auth0-acul-js/mfa-phone-challenge";
import { AuthScreen, Button } from "../../ui";

type PhoneChallengeViewProps = {
  phoneChallengeManager: any;
};

export const PhoneChallengeView: React.FC<PhoneChallengeViewProps> = ({
  phoneChallengeManager,
}) => {
  const [submitting, setSubmitting] = useState<ContinueOptions["type"] | "other" | null>(null);
  const texts = (phoneChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const phoneNumber = phoneChallengeManager.screen.data?.phoneNumber;
  const enrolledPhoneNumbers = phoneChallengeManager.user?.enrolledPhoneNumbers ?? [];
  const hasAnotherMethod = (phoneChallengeManager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleContinue = async (type: ContinueOptions["type"]) => {
    setSubmitting(type);
    try {
      await phoneChallengeManager.continue({ type });
    } finally {
      setSubmitting(null);
    }
  };

  const handlePickPhone = async () => {
    setSubmitting("other");
    try {
      await phoneChallengeManager.pickPhone();
    } finally {
      setSubmitting(null);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting("other");
    try {
      await phoneChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <AuthScreen
      manager={phoneChallengeManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Choose how to receive your code"}
      subtitle={
        <>
          {texts.description ?? "We'll send a code to"}{" "}
          {phoneNumber && <strong className="text-foreground">{phoneNumber}</strong>}
        </>
      }
      errors={phoneChallengeManager.transaction.errors}
      footer={
        hasAnotherMethod && (
          <button
            type="button"
            onClick={handleTryAnotherMethod}
            disabled={submitting !== null}
            className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.pickAuthenticatorText ?? "Try another method"}
          </button>
        )
      }
    >
      {enrolledPhoneNumbers.length > 1 && (
        <div className="mb-4">
          <button
            type="button"
            onClick={handlePickPhone}
            disabled={submitting !== null}
            className="acul-link text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.editText ?? "Use a different phone number"}
          </button>
        </div>
      )}
      <div className="space-y-3">
        <Button
          onClick={() => handleContinue("voice")}
          loading={submitting === "voice"}
          disabled={submitting !== null && submitting !== "voice"}
        >
          {texts.voiceButtonText ?? "Receive a voice call"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => handleContinue("sms")}
          loading={submitting === "sms"}
          disabled={submitting !== null && submitting !== "sms"}
        >
          {texts.smsButtonText ?? "Receive a text message"}
        </Button>
      </div>
    </AuthScreen>
  );
};
