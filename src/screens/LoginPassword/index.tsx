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
  const data = (manager.screen.data ?? {}) as {
    username?: string;
    showSwitchConnection?: boolean;
    inviter?: string | { name?: string };
  };
  const username = data.username ?? "";
  const canSwitchToOtp = Boolean(data.showSwitchConnection);
  const inviterName = typeof data.inviter === "string" ? data.inviter : data.inviter?.name;
  const orgName = manager.organization?.displayName ?? manager.organization?.name;
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);
  const requiresCaptcha = Boolean(
    manager.screen.isCaptchaAvailable && manager.screen.captchaSiteKey
  );
  const captchaPending = requiresCaptcha && !captcha;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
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

  const handleSwitchToOtp = async () => {
    setSubmitting(true);
    try {
      await manager.switchConnection({ connection: "email" });
    } finally {
      setSubmitting(false);
    }
  };

  const subtitle =
    texts.description ??
    (inviterName
      ? `${inviterName} invited you to join ${orgName ?? "this organization"}. Enter your password to continue.`
      : undefined);

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Member sign in"}
      title={texts.title ?? "Enter your password"}
      subtitle={subtitle}
      errors={manager.transaction.errors}
      footer={
        manager.transaction.isForgotPasswordEnabled &&
        manager.screen.resetPasswordLink && (
          <a href={manager.screen.resetPasswordLink} className="acul-link">
            {texts.forgotPasswordText ?? "Forgot your password?"}
          </a>
        )
      }
    >
      <IdentityField
        label={texts.usernamePlaceholder ?? "Account"}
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

      <form onSubmit={handleSubmit} noValidate>
        <input type="hidden" name="username" value={username} />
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
        {requiresCaptcha && (
          <Captcha siteKey={manager.screen.captchaSiteKey!} onVerify={setCaptcha} />
        )}
        <Checkbox
          ref={rememberRef}
          name="ulp-remember-me"
          label={texts.rememberMeText ?? "Remember me"}
          disabled={submitting}
          defaultChecked={prefilledRememberMe}
        />
        <Button type="submit" loading={submitting} disabled={captchaPending}>
          {texts.buttonText ?? "Sign in"}
        </Button>
        {canSwitchToOtp && (
          <SecondaryLink
            label={texts.switchConnectionText ?? "Verify with a one-time code instead"}
            onClick={handleSwitchToOtp}
            className="mt-3"
          />
        )}
      </form>
    </AuthScreen>
  );
};

export default LoginPassword;
