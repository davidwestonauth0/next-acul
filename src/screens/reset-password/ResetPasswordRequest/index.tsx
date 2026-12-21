import React, { useRef, useState } from "react";
import ResetPasswordRequestInstance from "@auth0/auth0-acul-js/reset-password-request";
import { AuthScreen, Button, Captcha, Input } from "../../../components/ui";

const ResetPasswordRequest: React.FC = () => {
  const [manager] = useState(() => new ResetPasswordRequestInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const usernameRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const prefill =
    manager.screen.data?.email ??
    manager.screen.data?.username ??
    manager.screen.data?.phone ??
    (manager.untrustedData?.submittedFormData?.username as string | undefined) ??
    manager.untrustedData?.authorizationParams?.login_hint ??
    "";
  const requiresCaptcha = Boolean(
    manager.screen.isCaptchaAvailable && manager.screen.captchaSiteKey
  );
  const captchaPending = requiresCaptcha && !captcha;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setSubmitting(true);
    try {
      const username = usernameRef.current?.value ?? "";
      await manager.resetPassword({
        username,
        ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Account recovery"}
      title={texts.title ?? "Reset your password"}
      subtitle={
        texts.description ??
        "Enter the email associated with your account and we'll send a link to reset your password."
      }
      errors={manager.transaction.errors}
      footer={
        <button onClick={() => manager.backToLogin()} className="acul-link" type="button">
          {texts.backToLoginLinkText ?? "Back to sign in"}
        </button>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={usernameRef}
          name="username"
          type="email"
          label={texts.usernameOrEmailPlaceholder ?? texts.emailPlaceholder ?? "Email"}
          autoComplete="email"
          defaultValue={prefill}
          autoFocus
          required
          disabled={submitting}
        />
        {requiresCaptcha && (
          <Captcha siteKey={manager.screen.captchaSiteKey!} onVerify={setCaptcha} />
        )}
        <Button type="submit" loading={submitting} disabled={captchaPending}>
          {texts.buttonText ?? "Send reset link"}
        </Button>
      </form>
    </AuthScreen>
  );
};

export default ResetPasswordRequest;
