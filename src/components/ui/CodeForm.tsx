import React, { useRef, useState } from "react";
import { Button } from "./Button";
import { Checkbox } from "./Checkbox";
import { Input } from "./Input";
import { IdentityField } from "./IdentityField";
import { OtpInput, type OtpInputHandle } from "./OtpInput";

type CodeFormProps = {
  label: string;
  buttonText: string;
  onSubmit: (code: string, rememberMe: boolean) => Promise<void> | void;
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
  showRememberMe?: boolean;
  rememberMeLabel?: string;
  defaultRememberMeChecked?: boolean;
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
  showRememberMe,
  rememberMeLabel,
  defaultRememberMeChecked,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const codeRef = useRef<OtpInputHandle>(null);
  const captchaRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      const rememberMe = rememberRef.current?.checked ?? false;
      await onSubmit(code, rememberMe);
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
      {identity && <IdentityField {...identity} />}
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
      {showRememberMe && (
        <Checkbox
          ref={rememberRef}
          name="ulp-remember-me"
          label={rememberMeLabel ?? "Remember me"}
          disabled={submitting}
          defaultChecked={defaultRememberMeChecked}
        />
      )}
      <Button type="submit" loading={submitting}>
        {buttonText}
      </Button>
    </form>
  );
};
