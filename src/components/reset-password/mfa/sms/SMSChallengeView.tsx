import React, { useRef, useState } from "react";
import { AuthScreen, Button, IdentityField, OtpInput, type OtpInputHandle } from "../../../ui";
import { formatDisplayedPhone, getOtpAutoComplete } from "../../../../lib/identifierField";

type SMSChallengeViewProps = {
  smsChallengeManager: any;
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const SMSChallengeView: React.FC<SMSChallengeViewProps> = ({
  smsChallengeManager,
  onContinue,
}) => {
  const codeRef = useRef<OtpInputHandle>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);

  const texts = (smsChallengeManager.screen.texts ?? {}) as Record<string, string>;
  const rawPhone = smsChallengeManager.screen.data?.phoneNumber;
  const phoneNumber = rawPhone ? formatDisplayedPhone(rawPhone, smsChallengeManager) : undefined;
  const editIdentifierLink = smsChallengeManager.screen.editIdentifierLink as string | null | undefined;
  const showLinkVoice = smsChallengeManager.screen.data?.showLinkVoice;
  const hasAnotherMethod = (smsChallengeManager.user?.enrolledFactors?.length ?? 0) > 1;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;
      await onContinue(code, rememberDevice);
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

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await smsChallengeManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={smsChallengeManager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Verify your identity"}
      subtitle={
        <>
          {texts.description ?? "We sent a code to"}{" "}
          {phoneNumber && !editIdentifierLink && (
            <strong className="text-foreground">{phoneNumber}</strong>
          )}
        </>
      }
      errors={smsChallengeManager.transaction.errors}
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
      {phoneNumber && editIdentifierLink && (
        <IdentityField
          label={texts.phonePlaceholder ?? "Phone number"}
          value={phoneNumber}
          edit={{
            label: texts.editLinkScreenReadableText ?? texts.editText ?? "Edit",
            href: editIdentifierLink,
          }}
        />
      )}
      <form onSubmit={handleSubmit} noValidate>
        <OtpInput
          ref={codeRef}
          name="code"
          label={texts.placeholder ?? "One-time code"}
          autoComplete={getOtpAutoComplete(smsChallengeManager)}
          autoFocus
          required
          disabled={submitting}
        />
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
      <div className="mt-4 flex flex-col gap-2 text-sm">
        <button
          type="button"
          onClick={handleResendCode}
          disabled={submitting}
          className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.resendActionText ?? "Resend code"}
        </button>
        {showLinkVoice && (
          <button
            type="button"
            onClick={handleSwitchToVoice}
            disabled={submitting}
            className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.resendVoiceActionText ?? "Get a call instead"}
          </button>
        )}
      </div>
    </AuthScreen>
  );
};
