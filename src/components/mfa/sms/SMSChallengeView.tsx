import React, { useRef, useState } from "react";
import OtpInput from "react-otp-input";
import { AuthScreen, Button } from "../../ui";

type SMSChallengeViewProps = {
  smsChallengeManager: any;
};

export const SMSChallengeView: React.FC<SMSChallengeViewProps> = ({
  smsChallengeManager,
}) => {
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [otp, setOtp] = useState("");
  const texts = (smsChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const phoneNumber = smsChallengeManager.screen.data?.phoneNumber;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;
      await smsChallengeManager.continueMfaSmsChallenge({ code: otp, rememberDevice });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendCode = async () => {
    setSubmitting(true);
    try {
      await smsChallengeManager.resendCode();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSwitchToVoice = async () => {
    setSubmitting(true);
    try {
      await smsChallengeManager.getACall();
    } finally {
      setSubmitting(false);
    }
  };

  const handlePickPhone = async () => {
    setSubmitting(true);
    try {
      await smsChallengeManager.pickSms();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await smsChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  const enrolledPhoneNumbers = smsChallengeManager.user?.enrolledPhoneNumbers ?? [];
  const showLinkVoice = smsChallengeManager.screen.data?.showLinkVoice;

  return (
    <AuthScreen
      manager={smsChallengeManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Verify your identity"}
      subtitle={
        <>
          {texts.description ?? "We sent a verification code to"}{" "}
          {phoneNumber && <strong className="text-foreground">{phoneNumber}</strong>}
        </>
      }
      errors={smsChallengeManager.transaction.errors}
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
      {enrolledPhoneNumbers.length > 1 && (
        <div className="mb-4">
          <button
            type="button"
            onClick={handlePickPhone}
            disabled={submitting}
            className="acul-link text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.editText ?? "Use a different phone number"}
          </button>
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate>
        <p className="acul-label">{texts.placeholder ?? "Enter the 6-digit code"}</p>
        <div className="mb-4">
          <OtpInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            inputType="number"
            renderSeparator={<span className="w-1" />}
            renderInput={(props) => <input {...props} className="otp-input" />}
            shouldAutoFocus
          />
        </div>
        <div className="mb-4 text-sm">
          <button
            type="button"
            onClick={handleResendCode}
            disabled={submitting}
            className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.resendActionText ?? texts.resendText ?? "Resend code"}
          </button>
        </div>
        {smsChallengeManager.screen.data?.showRememberDevice && (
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
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
      {showLinkVoice && (
        <div className="mt-4 text-sm">
          <button
            type="button"
            onClick={handleSwitchToVoice}
            disabled={submitting}
            className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.resendVoiceActionText ?? "Get a call instead"}
          </button>
        </div>
      )}
    </AuthScreen>
  );
};
