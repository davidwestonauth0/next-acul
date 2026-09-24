import React, { useRef, useState } from "react";
import SignupPasswordInstance from "@auth0/auth0-acul-js/signup-password";
import { AuthScreen, Button, Checkbox, IdentityField, Input, PasswordRequirements, SecondaryLink } from "../../components/ui";
import { evaluatePasswordPolicy } from "../../lib/passwordPolicy";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const SignupPassword: React.FC = () => {
  const [manager] = useState(() => new SignupPasswordInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [password, setPassword] = useState("");
  const [pwTouched, setPwTouched] = useState(false);
  const passwordRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data ?? {};
  const identifier = data.email ?? data.username ?? data.phoneNumber ?? "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);
  const passwordRules = evaluatePasswordPolicy(password, manager.transaction.passwordPolicy);
  const showSkipPassword = data.showSkipPassword === true;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const password = passwordRef.current?.value ?? "";
      const captcha = manager.screen.isCaptchaAvailable ? captchaRef.current?.value ?? "" : "";
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.signup({
        email: data.email,
        username: data.username,
        phoneNumber: data.phoneNumber,
        password,
        captcha,
        "ulp-remember-me": rememberMe,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSkipPassword = async () => {
    setSubmitting(true);
    try {
      const captcha = manager.screen.isCaptchaAvailable ? captchaRef.current?.value ?? "" : "";
      await manager.skipPassword(captcha ? { captcha } : undefined);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Create your account"}
      title={texts.title ?? "Choose a password"}
      subtitle={texts.description}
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
        {manager.screen.isCaptchaAvailable && (
          <Input
            ref={captchaRef}
            name="captcha"
            label={texts.captchaCodePlaceholder ?? "Captcha"}
            required
            disabled={submitting}
          />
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
