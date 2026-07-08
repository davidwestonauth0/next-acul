import React, { useRef, useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { OtpInput, type OtpInputHandle } from "./OtpInput";
import { SecondaryLink } from "./SecondaryLink";

type CodeFormProps = {
  label: string;
  buttonText: string;
  onSubmit: (code: string) => Promise<void> | void;
  onResend?: () => Promise<void> | void;
  resendText?: string;
  resendDisabled?: boolean;
  identity?: {
    label: string;
    value: string;
    edit?: { label: string; href?: string; onClick?: () => void };
  };
  codeLength?: number;
  showCaptcha?: boolean;
  captchaLabel?: string;
};

export const CodeForm: React.FC<CodeFormProps> = ({
  label,
  buttonText,
  onSubmit,
  onResend,
  resendText,
  resendDisabled,
  identity,
  codeLength = 6,
  showCaptcha,
  captchaLabel,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const codeRef = useRef<OtpInputHandle>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      await onSubmit(code);
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!onResend) return;
    setSubmitting(true);
    try {
      await onResend();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {identity && (
        <>
          <Input value={identity.value} label={identity.label} disabled readOnly />
          {identity.edit && <SecondaryLink {...identity.edit} />}
        </>
      )}
      <OtpInput
        ref={codeRef}
        name="code"
        label={label}
        length={codeLength}
        autoFocus
        required
        disabled={submitting}
      />
      {onResend && (
        <button
          type="button"
          onClick={handleResend}
          disabled={resendDisabled || submitting}
          className="acul-link block text-sm mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {resendText ?? "Resend code"}
        </button>
      )}
      {showCaptcha && (
        <Input
          ref={captchaRef}
          name="captcha"
          label={captchaLabel ?? "Captcha"}
          required
          disabled={submitting}
        />
      )}
      <Button type="submit" loading={submitting}>
        {buttonText}
      </Button>
    </form>
  );
};
