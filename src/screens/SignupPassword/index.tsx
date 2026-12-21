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
  const [pwTouched, setPwTouched] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = (manager.screen.data ?? {}) as {
    email?: string;
    username?: string;
    phoneNumber?: string;
    showSkipPassword?: boolean;
    inviter?: string | { name?: string };
  };
  const formattedPhone = data.phoneNumber ? formatDisplayedPhone(data.phoneNumber, manager) : undefined;
  const identifier = data.email ?? data.username ?? formattedPhone ?? "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);
  const passwordRules = evaluatePasswordPolicy(password, manager.transaction.passwordPolicy);
  const showSkipPassword = data.showSkipPassword === true;
  const inviterName = typeof data.inviter === "string" ? data.inviter : data.inviter?.name;
  const orgName = manager.organization?.displayName ?? manager.organization?.name;
  const requiresCaptcha = Boolean(
    manager.screen.isCaptchaAvailable && manager.screen.captchaSiteKey
  );
  const captchaPending = requiresCaptcha && !captcha;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setSubmitting(true);
    try {
      const currentPassword = passwordRef.current?.value ?? "";
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.signup({
        email: data.email,
        username: data.username,
        phoneNumber: data.phoneNumber,
        password: currentPassword,
        "ulp-remember-me": rememberMe,
        ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkipPassword = async () => {
    if (captchaPending) return;
    setSubmitting(true);
    try {
      await manager.skipPassword(manager.screen.isCaptchaAvailable ? { captcha } : undefined);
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
      eyebrow={texts.logoAltText ?? "Create your account"}
      title={texts.title ?? "Choose a password"}
      subtitle={subtitle}
      errors={manager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        {identifier && (
          <IdentityField
            label={texts.emailPlaceholder ?? "Email"}
            value={identifier}
            edit={
              manager.screen.editLink
                ? {
                    label: texts.editEmailText ?? "Edit",
                    href: manager.screen.editLink,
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
          autoComplete="new-password"
          autoFocus
          required
          minLength={manager.transaction.passwordPolicy?.minLength}
          disabled={submitting}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setPwTouched(true)}
          containerClassName={passwordRules.length ? "mb-3" : undefined}
        />
        <PasswordRequirements rules={passwordRules} show={pwTouched || password.length > 0} />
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
          {texts.buttonText ?? "Create account"}
        </Button>
        {showSkipPassword && (
          <SecondaryLink
            label={texts.skipPasswordText ?? "Skip for now"}
            onClick={handleSkipPassword}
            className="mt-3"
          />
        )}
      </form>
    </AuthScreen>
  );
};

export default SignupPassword;
