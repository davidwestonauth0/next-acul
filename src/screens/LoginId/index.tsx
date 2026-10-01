import React, { useEffect, useRef, useState } from "react";
import LoginIdInstance from "@auth0/auth0-acul-js/login-id";
import { AuthScreen, Button, Captcha, Checkbox, Divider, GoogleOneTap, Input, SecondaryLink, SocialButtons } from "../../components/ui";
import { getIdentifierFieldConfig } from "../../lib/identifierField";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const LoginId: React.FC = () => {
  const [manager] = useState(() => new LoginIdInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const usernameRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const prefilledUsername =
    (manager.untrustedData?.submittedFormData?.username as string | undefined) ??
    manager.untrustedData?.authorizationParams?.login_hint ??
    "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);
  const identifierField = getIdentifierFieldConfig(manager.transaction.allowedIdentifiers, texts);
  const isSignupEnabled = manager.transaction.isSignupEnabled;
  const isPasskeyEnabled = manager.transaction.isPasskeyEnabled;

  useEffect(() => {
    if (manager.transaction.showPasskeyAutofill) {
      manager.registerPasskeyAutofill?.("username");
    }
  }, [manager]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const username = usernameRef.current?.value ?? prefilledUsername;
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.login({
        username,
        "ulp-remember-me": rememberMe,
        ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
      });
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

  const handlePasskey = async () => {
    setSubmitting(true);
    try {
      await manager.passkeyLogin();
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
    >
      <GoogleOneTap
        config={manager.screen.googleOneTapConfig}
        onCredential={(credential) => manager.googleOneTap({ one_tap_credential: credential })}
      />
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={usernameRef}
          name="username"
          type={identifierField.type}
          label={identifierField.label}
          autoComplete={identifierField.autoComplete}
          autoFocus
          required
          defaultValue={prefilledUsername}
          disabled={submitting}
        />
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
        {isPasskeyEnabled && (
          <SecondaryLink
            label={texts.passkeyButtonText ?? "Continue with a passkey"}
            onClick={handlePasskey}
            className="mt-3"
          />
        )}
      </form>

      <SocialButtons
        connections={manager.transaction.alternateConnections}
        separatorText={texts.separatorText ?? "Or continue with"}
        disabled={submitting}
        onClick={handleSocial}
      />

      {isSignupEnabled && manager.screen.signupLink && (
        <>
          <Divider>{texts.footerText ?? "New to Maison?"}</Divider>
          <SecondaryLink
            label={texts.footerLinkText ?? texts.signupActionLinkText ?? "Register now"}
            href={manager.screen.signupLink}
          />
        </>
      )}
    </AuthScreen>
  );
};

export default LoginId;
