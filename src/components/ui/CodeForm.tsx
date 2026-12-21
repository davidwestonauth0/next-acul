import React, { useRef, useState } from "react";
import { Button } from "./Button";
import { Captcha } from "./Captcha";
import { Checkbox } from "./Checkbox";
import { IdentityField } from "./IdentityField";
import { OtpInput, type OtpInputHandle } from "./OtpInput";
import { getOtpAutoComplete } from "../../lib/identifierField";

type CodeFormProps = {
  label: string;
  buttonText: string;
  onSubmit: (code: string, rememberMe: boolean, captcha: string) => Promise<void> | void;
  onResend?: () => Promise<void> | void;
  resendText?: string;
  resendDisabled?: boolean;
  identity?: {
    label: string;
    value: string;
    edit?: { label: string; href?: string; onClick?: () => void };
  };
  codeLength?: number;
  captchaSiteKey?: string | null;
  showRememberMe?: boolean;
  rememberMeLabel?: string;
  defaultRememberMeChecked?: boolean;
  /** Direct autocomplete override or resolved from manager */
  otpAutoComplete?: "one-time-code" | "off";
  manager?: Parameters<typeof getOtpAutoComplete>[0];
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
  captchaSiteKey,
  showRememberMe,
  rememberMeLabel,
  defaultRememberMeChecked,
  otpAutoComplete,
  manager,
}) => {
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const codeRef = useRef<OtpInputHandle>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const resolvedAutoComplete = otpAutoComplete ?? getOtpAutoComplete(manager);
  const captchaPending = Boolean(captchaSiteKey) && !captcha;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setSubmitting(true);
    try {
      const code = codeRef.current?.value ?? "";
      const rememberMe = rememberRef.current?.checked ?? false;
      await onSubmit(code, rememberMe, captcha);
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
        autoComplete={resolvedAutoComplete}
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
      {captchaSiteKey && <Captcha siteKey={captchaSiteKey} onVerify={setCaptcha} />}
      {showRememberMe && (
        <Checkbox
          ref={rememberRef}
          name="ulp-remember-me"
          label={rememberMeLabel ?? "Remember me"}
          disabled={submitting}
          defaultChecked={defaultRememberMeChecked}
        />
      )}
      <Button type="submit" loading={submitting} disabled={captchaPending}>
        {buttonText}
      </Button>
    </form>
  );
};
