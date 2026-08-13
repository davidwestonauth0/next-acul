import React, { useRef, useState } from "react";
import LoginInstance from "@auth0/auth0-acul-js/login";
import { AuthScreen, Button, Checkbox, Input, SocialButtons } from "../../components/ui";
import { getIdentifierFieldConfig } from "../../lib/identifierField";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const Login: React.FC = () => {
  const [manager] = useState(() => new LoginInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const prefilledUsername = manager.screen.data?.username ?? "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);
  const identifierField = getIdentifierFieldConfig(manager.transaction.allowedIdentifiers, texts);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const username = usernameRef.current?.value ?? prefilledUsername;
      const password = passwordRef.current?.value ?? "";
      const captcha = manager.screen.isCaptchaAvailable ? captchaRef.current?.value ?? "" : "";
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.login({ username, password, captcha, "ulp-remember-me": rememberMe });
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
        <div className="flex items-center justify-between text-sm">
          {manager.transaction.isSignupEnabled && manager.screen.signupLink && (
            <a href={manager.screen.signupLink} className="acul-link">
              {texts.footerLinkText ?? texts.signupActionLinkText ?? "Create account"}
            </a>
          )}
          {manager.transaction.isForgotPasswordEnabled && manager.screen.resetPasswordLink && (
            <a href={manager.screen.resetPasswordLink} className="acul-link">
              {texts.forgotPasswordText ?? "Forgot password?"}
            </a>
          )}
        </div>
      }
    >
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
        <Input
          ref={passwordRef}
          name="password"
          type="password"
          label={texts.passwordPlaceholder ?? "Password"}
          autoComplete="current-password"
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
        <Checkbox
          ref={rememberRef}
          name="ulp-remember-me"
          label={texts.rememberMeText ?? "Remember me"}
          disabled={submitting}
          defaultChecked={prefilledRememberMe}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Sign in"}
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

export default Login;
