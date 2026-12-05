import React, { useRef, useState } from "react";
import { AuthScreen, Button, IdentityField, OtpInput, type OtpInputHandle } from "../../../ui";
import { formatDisplayedPhone, getOtpAutoComplete } from "../../../../lib/identifierField";

type VoiceChallengeViewProps = {
  manager: any;
  onContinue: (code: string, rememberDevice: boolean) => Promise<void> | void;
  onResend: () => Promise<void> | void;
  onSwitchToSms?: () => Promise<void> | void;
  onPickPhone?: () => Promise<void> | void;
  onTryAnotherMethod?: () => Promise<void> | void;
};

export const VoiceChallengeView: React.FC<VoiceChallengeViewProps> = ({
  manager,
  onContinue,
  onResend,
  onSwitchToSms,
  onPickPhone,
  onTryAnotherMethod,
}) => {
  const codeRef = useRef<OtpInputHandle>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const rawPhone = manager.screen.data?.phoneNumber;
  const phoneNumber = rawPhone ? formatDisplayedPhone(rawPhone, manager) : undefined;
  const editIdentifierLink = manager.screen.editIdentifierLink as string | null | undefined;
  const enrolledPhoneNumbers = manager.user?.enrolledPhoneNumbers ?? [];
  const showLinkSms = manager.screen.data?.showLinkSms;
  const hasAnotherMethod = (manager.user?.enrolledFactors?.length ?? 0) > 1;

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

  const handleResend = async () => {
    setSubmitting(true);
    try {
      await onResend();
    } finally {
      setSubmitting(false);
    }
  };

  const handleSwitchToSms = async () => {
    if (!onSwitchToSms) return;
    setSubmitting(true);
    try {
      await onSwitchToSms();
    } finally {
      setSubmitting(false);
    }
  };

  const handlePickPhone = async () => {
    if (!onPickPhone) return;
    setSubmitting(true);
    try {
      await onPickPhone();
    } finally {
      setSubmitting(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    if (!onTryAnotherMethod) return;
    setSubmitting(true);
    try {
      await onTryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Verify your identity"}
      subtitle={
        <>
          {texts.description ?? "You'll receive a voice call at"}{" "}
          {phoneNumber && !editIdentifierLink && (
            <strong className="text-foreground">{phoneNumber}</strong>
          )}
        </>
      }
      errors={manager.transaction.errors}
      footer={
        hasAnotherMethod && onTryAnotherMethod ? (
          <button
            type="button"
            onClick={handleTryAnotherMethod}
            disabled={submitting}
            className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.pickAuthenticatorText ?? "Try another method"}
          </button>
        ) : undefined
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

      {enrolledPhoneNumbers.length > 1 && onPickPhone && (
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
        <OtpInput
          ref={codeRef}
          name="code"
          label={texts.placeholder ?? "One-time code"}
          autoComplete={getOtpAutoComplete(manager)}
          autoFocus
          required
          disabled={submitting}
        />

        {manager.screen.data?.showRememberDevice && (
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
          onClick={handleResend}
          disabled={submitting}
          className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.resendActionText ?? "Resend code"}
        </button>

        {showLinkSms && onSwitchToSms && (
          <button
            type="button"
            onClick={handleSwitchToSms}
            disabled={submitting}
            className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {texts.switchToSmsText ?? "Send a text message instead"}
          </button>
        )}
      </div>
    </AuthScreen>
  );
};
