import React, { useEffect, useRef, useState } from "react";
import LoginIdInstance from "@auth0/auth0-acul-js/login-id";
import { AuthScreen, Button, GoogleOneTap, Input, SocialButtons } from "../../components/ui";

const LoginId: React.FC = () => {
  const [manager] = useState(() => new LoginIdInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const usernameRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const prefilledUsername =
    (manager.untrustedData?.submittedFormData?.username as string | undefined) ??
    manager.untrustedData?.authorizationParams?.login_hint ??
    "";

  useEffect(() => {
    manager.registerPasskeyAutofill?.("email");
  }, [manager]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const username = usernameRef.current?.value ?? prefilledUsername;
      const captcha = manager.screen.isCaptchaAvailable ? captchaRef.current?.value ?? "" : "";
      await manager.login({ username, captcha, "ulp-test": "test" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocial = async (connection: string) => {
    setSubmitting(true);
    try {
      await manager.federatedLogin({ connection });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Member sign in"}
      title={texts.title ?? "Welcome back"}
      subtitle={texts.description}
      errors={manager.transaction.errors}
      footer={
        manager.screen.signupLink && (
          <span>
            {texts.footerText ?? "New to Maison?"}{" "}
            <a href={manager.screen.signupLink} className="acul-link">
              {texts.footerLinkText ?? texts.signupActionLinkText ?? "Create an account"}
            </a>
          </span>
        )
      }
    >
      <GoogleOneTap
        config={manager.screen.googleOneTapConfig}
        onCredential={(credential) => manager.googleOneTap({ one_tap_credential: credential })}
      />
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={usernameRef}
          name="username"
          type="email"
          label={texts.usernameOrEmailPlaceholder ?? texts.emailPlaceholder ?? "Email"}
          autoComplete="email webauthn"
          autoFocus
          required
          defaultValue={prefilledUsername}
          disabled={submitting}
        />
        {manager.screen.isCaptchaAvailable && (
          <Input
            ref={captchaRef}
            name="captcha"
            label={texts.captchaCodePlaceholder ?? "Captcha"}
            required
            disabled={submitting}
            hint={(manager.screen.captcha as { siteKey?: string } | undefined)?.siteKey ? `Site key: ${(manager.screen.captcha as { siteKey?: string }).siteKey}` : undefined}
          />
        )}
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>

      <SocialButtons
        connections={manager.transaction.alternateConnections}
        separatorText={texts.separatorText ?? "Or continue with"}
        disabled={submitting}
        onClick={handleSocial}
      />
    </AuthScreen>
  );
};

export default LoginId;
