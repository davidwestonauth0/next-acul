import React, { useRef, useState } from "react";
import LoginPasswordInstance from "@auth0/auth0-acul-js/login-password";
import { AuthScreen, Button, Captcha, Checkbox, IdentityField, Input, SecondaryLink } from "../../components/ui";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const LoginPassword: React.FC = () => {
  const [manager] = useState(() => new LoginPasswordInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const username = (manager.screen.data as { username?: string } | undefined)?.username ?? "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const password = passwordRef.current?.value ?? "";
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.login({
        username,
        password,
        "ulp-remember-me": rememberMe,
        ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Member sign in"}
      title={texts.title ?? "Enter your password"}
      subtitle={texts.description}
      errors={manager.transaction.errors}
      footer={
        manager.screen.data?.showSwitchToOtpButton && (
          <SecondaryLink
            label={texts.switchToOtpButtonText ?? "Email me a login code instead"}
            onClick={() => manager.switchToOtp()}
          />
        )
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        {username && (
          <IdentityField
            label={texts.usernameOrEmailPlaceholder ?? "Email"}
            value={username}
            edit={
              manager.screen.editIdentifierLink
                ? {
                    label: texts.editEmailText ?? "Edit",
                    href: manager.screen.editIdentifierLink,
                  }
                : undefined
            }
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
        {manager.screen.resetPasswordLink && (
          <a href={manager.screen.resetPasswordLink} className="acul-link block text-sm mb-4">
            {texts.forgotPasswordText ?? "Forgot your password?"}
          </a>
        )}
        {manager.screen.isCaptchaAvailable && manager.screen.captchaSiteKey && (
          <Captcha siteKey={manager.screen.captchaSiteKey} onVerify={setCaptcha} />
        )}
        <Checkbox
          ref={rememberRef}
          name="ulp-remember-me"
          label={texts.rememberMeText ?? "Remember me"}
          disabled={submitting}
          defaultChecked={prefilledRememberMe}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};

export default LoginPassword;
