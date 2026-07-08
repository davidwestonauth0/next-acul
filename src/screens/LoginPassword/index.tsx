import React, { useRef, useState } from "react";
import LoginPasswordInstance from "@auth0/auth0-acul-js/login-password";
import { AuthScreen, Button, Input, SecondaryLink } from "../../components/ui";

const LoginPassword: React.FC = () => {
  const [manager] = useState(() => new LoginPasswordInstance());
  const [submitting, setSubmitting] = useState(false);
  const passwordRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const username = (manager.screen.data as { username?: string } | undefined)?.username ?? "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const password = passwordRef.current?.value ?? "";
      const captcha = manager.screen.isCaptchaAvailable ? captchaRef.current?.value ?? "" : "";
      await manager.login({ username, password, captcha, "ulp-test": "test" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={username || (texts.logoAltText ?? "Member sign in")}
      title={texts.title ?? "Enter your password"}
      subtitle={texts.description}
      errors={manager.transaction.errors}
      footer={
        manager.screen.resetPasswordLink && (
          <a href={manager.screen.resetPasswordLink} className="acul-link">
            {texts.forgotPasswordText ?? "Forgot your password?"}
          </a>
        )
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        {username && (
          <Input
            value={username}
            label={texts.usernameOrEmailPlaceholder ?? "Email"}
            disabled
            readOnly
          />
        )}
        <Input
          ref={passwordRef}
          name="password"
          type="password"
          label={texts.passwordPlaceholder ?? "Password"}
          autoComplete="current-password"
          autoFocus
          required
          disabled={submitting}
        />
        {manager.screen.isCaptchaAvailable && (
          <Input
            ref={captchaRef}
            name="captcha"
            label={texts.captchaCodePlaceholder ?? "Captcha"}
            required
            disabled={submitting}
          />
        )}
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
        {manager.screen.data?.showSwitchToOtpButton && (
          <SecondaryLink
            label={texts.switchToOtpButtonText ?? "Email me a login code instead"}
            onClick={() => manager.switchToOtp()}
          />
        )}
        {manager.screen.editIdentifierLink && (
          <SecondaryLink
            label={texts.editEmailText ?? "Use a different email"}
            href={manager.screen.editIdentifierLink}
          />
        )}
      </form>
    </AuthScreen>
  );
};

export default LoginPassword;
