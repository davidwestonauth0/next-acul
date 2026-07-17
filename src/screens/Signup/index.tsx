import React, { useRef, useState } from "react";
import SignupInstance from "@auth0/auth0-acul-js/signup";
import { AuthScreen, Button, Input, PasswordRequirements, SocialButtons } from "../../components/ui";
import { evaluatePasswordComplexity } from "../../lib/passwordComplexity";

const Signup: React.FC = () => {
  const [manager] = useState(() => new SignupInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [password, setPassword] = useState("");
  const [pwTouched, setPwTouched] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const captchaRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const required = manager.transaction.requiredIdentifiers ?? [];
  const optional = manager.transaction.optionalIdentifiers ?? [];
  const has = (id: string) => required.includes(id as never) || optional.includes(id as never);
  const complexityPolicy = manager.transaction.passwordComplexityPolicy;
  const passwordRules = evaluatePasswordComplexity(password, complexityPolicy);

  const submittedFormData = manager.untrustedData?.submittedFormData as
    | { email?: string; username?: string; phoneNumber?: string }
    | null
    | undefined;
  const loginHint = manager.untrustedData?.authorizationParams?.login_hint;
  const prefilledEmail = submittedFormData?.email ?? loginHint ?? "";
  const prefilledUsername = submittedFormData?.username ?? "";
  const prefilledPhone = submittedFormData?.phoneNumber ?? "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload: Record<string, string> = {};
      if (has("email") && emailRef.current?.value) payload.email = emailRef.current.value;
      if (has("username") && usernameRef.current?.value) payload.username = usernameRef.current.value;
      if (has("phone") && phoneRef.current?.value) payload.phoneNumber = phoneRef.current.value;
      if (passwordRef.current?.value) payload.password = passwordRef.current.value;
      if (manager.screen.isCaptchaAvailable) payload.captcha = captchaRef.current?.value ?? "";
      await manager.signup(payload);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocial = async (connection: string) => {
    setSubmitting(true);
    try {
      await manager.federatedSignup({ connection });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Create your account"}
      title={texts.title ?? "Join Maison"}
      subtitle={texts.description ?? "Create an account to save your favourites and track orders."}
      errors={manager.transaction.errors}
      footer={
        manager.screen.loginLink && (
          <span>
            {texts.footerText ?? "Already a member?"}{" "}
            <a href={manager.screen.loginLink} className="acul-link">
              {texts.footerLinkText ?? texts.loginActionLinkText ?? "Sign in"}
            </a>
          </span>
        )
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        {has("email") && (
          <Input
            ref={emailRef}
            name="email"
            type="email"
            label={texts.emailPlaceholder ?? "Email"}
            autoComplete="email"
            required={required.includes("email" as never)}
            defaultValue={prefilledEmail}
            disabled={submitting}
          />
        )}
        {has("username") && (
          <Input
            ref={usernameRef}
            name="username"
            label={texts.usernamePlaceholder ?? "Username"}
            autoComplete="username"
            required={required.includes("username" as never)}
            defaultValue={prefilledUsername}
            disabled={submitting}
          />
        )}
        {has("phone") && (
          <Input
            ref={phoneRef}
            name="phone"
            type="tel"
            label={texts.phonePlaceholder ?? "Phone"}
            autoComplete="tel"
            required={required.includes("phone" as never)}
            defaultValue={prefilledPhone}
            disabled={submitting}
          />
        )}
        <Input
          ref={passwordRef}
          name="password"
          type="password"
          label={texts.passwordPlaceholder ?? "Password"}
          autoComplete="new-password"
          required
          minLength={complexityPolicy?.min_length}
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
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Create account"}
        </Button>
      </form>

      <SocialButtons
        connections={manager.transaction.alternateConnections}
        separatorText={texts.separatorText ?? "Or sign up with"}
        disabled={submitting}
        onClick={handleSocial}
      />
    </AuthScreen>
  );
};

export default Signup;
