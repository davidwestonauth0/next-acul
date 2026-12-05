import React, { useRef, useState } from "react";
import SignupPasswordInstance from "@auth0/auth0-acul-js/signup-password";
import {
  AuthScreen,
  Button,
  Captcha,
  Checkbox,
  IdentityField,
  Input,
  PasswordRequirements,
  SecondaryLink,
} from "../../components/ui";
import { formatDisplayedPhone } from "../../lib/identifierField";
import { evaluatePasswordPolicy } from "../../lib/passwordPolicy";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const SignupPassword: React.FC = () => {
  const [manager] = useState(() => new SignupPasswordInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = (manager.screen.data ?? {}) as {
    email?: string;
    username?: string;
    phoneNumber?: string;
    showSkipPassword?: boolean;
    showSwitchConnection?: boolean;
    inviter?: string | { name?: string };
  };
  const displayPhone = data.phoneNumber ? formatDisplayedPhone(data.phoneNumber, manager) : undefined;
  const identifier = data.email ?? data.username ?? displayPhone ?? "";
  const canSkipPassword = Boolean(data.showSkipPassword);
  const canSwitchToOtp = Boolean(data.showSwitchConnection);
  const inviterName = typeof data.inviter === "string" ? data.inviter : data.inviter?.name;
  const orgName = manager.organization?.displayName ?? manager.organization?.name;
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);

  const policy = manager.transaction.passwordPolicy;
  const rules = evaluatePasswordPolicy(password, policy, (pw) => manager.validatePassword(pw));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.signup({
        password,
        ...(data.email ? { email: data.email } : {}),
        ...(data.username ? { username: data.username } : {}),
        ...(data.phoneNumber ? { phoneNumber: data.phoneNumber } : {}),
        "ulp-remember-me": rememberMe,
        ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkipPassword = async () => {
    setSubmitting(true);
    try {
      await manager.skipPassword(
        manager.screen.isCaptchaAvailable ? { captcha } : undefined
      );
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
      ? `${inviterName} invited you to join ${orgName ?? "this organization"}. Set a password to complete your account.`
      : undefined);

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Create account"}
      title={texts.title ?? "Choose a password"}
      subtitle={subtitle}
      errors={manager.transaction.errors}
      footer={
        manager.screen.loginLink && (
          <div className="text-sm text-muted-foreground">
            {texts.footerText ?? "Already registered?"}{" "}
            <a href={manager.screen.loginLink} className="acul-link">
              {texts.footerLinkText ?? "Sign in"}
            </a>
          </div>
        )
      }
    >
      {identifier && (
        <IdentityField
          label={texts.emailPlaceholder ?? "Account"}
          value={identifier}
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

      <form onSubmit={handleSubmit} noValidate>
        <Input
          name="password"
          type="password"
          label={texts.passwordPlaceholder ?? "Create password"}
          autoComplete="new-password"
          autoFocus
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={submitting}
        />
        <PasswordRequirements rules={rules} visible={password.length > 0} />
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
          {texts.buttonText ?? "Create account"}
        </Button>
        {canSkipPassword && (
          <SecondaryLink
            label={texts.skipPasswordButtonText ?? "Continue without a password"}
            onClick={handleSkipPassword}
            className="mt-3"
          />
        )}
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

export default SignupPassword;
