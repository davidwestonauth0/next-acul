import React, { useRef, useState } from "react";
import { Button } from "./Button";
import { Input } from "./Input";

type CodeFormProps = {
  label: string;
  buttonText: string;
  onSubmit: (code: string) => Promise<void> | void;
  onResend?: () => Promise<void> | void;
  resendText?: string;
  resendDisabled?: boolean;
  helperLink?: { label: string; href?: string; onClick?: () => void };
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
  helperLink,
  showCaptcha,
  captchaLabel,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const codeRef = useRef<HTMLInputElement>(null);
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
      <Input
        ref={codeRef}
        name="code"
        label={label}
        autoComplete="one-time-code"
        inputMode="numeric"
        pattern="[0-9]*"
        autoFocus
        required
        disabled={submitting}
      />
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
      <div className="mt-4 flex flex-col gap-2 text-sm">
        {onResend && (
          <button
            type="button"
            onClick={handleResend}
            disabled={resendDisabled || submitting}
            className="acul-link text-left disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {resendText ?? "Resend code"}
          </button>
        )}
        {helperLink &&
          (helperLink.href ? (
            <a href={helperLink.href} className="acul-link text-left">
              {helperLink.label}
            </a>
          ) : (
            <button
              type="button"
              onClick={helperLink.onClick}
              className="acul-link text-left"
            >
              {helperLink.label}
            </button>
          ))}
      </div>
    </form>
  );
};
