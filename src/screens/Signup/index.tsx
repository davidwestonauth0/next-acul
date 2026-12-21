import React, { useRef, useState } from "react";
import SignupInstance from "@auth0/auth0-acul-js/signup";
import { AuthScreen, Button, Captcha, Input, PasswordRequirements, PhoneField, SocialButtons } from "../../components/ui";
import { getCountryCodeOptions, getRecommendedCountryCode } from "../../lib/identifierField";
import { evaluatePasswordPolicy } from "../../lib/passwordPolicy";

const Signup: React.FC = () => {
  const [manager] = useState(() => new SignupInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [password, setPassword] = useState("");
  const [pwTouched, setPwTouched] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const required = manager.transaction.requiredIdentifiers ?? [];
  const optional = manager.transaction.optionalIdentifiers ?? [];
  const has = (id: string) => required.includes(id as never) || optional.includes(id as never);
  const passwordRules = evaluatePasswordPolicy(password, manager.transaction.passwordPolicy);
  const requiresCaptcha = Boolean(
    manager.screen.isCaptchaAvailable && manager.screen.captchaSiteKey
  );
  const captchaPending = requiresCaptcha && !captcha;

  const submittedFormData = manager.untrustedData?.submittedFormData as
    | { email?: string; username?: string; phoneNumber?: string }
    | null
    | undefined;
  const loginHint = manager.untrustedData?.authorizationParams?.login_hint;
  const prefilledEmail = submittedFormData?.email ?? loginHint ?? "";
  const prefilledUsername = submittedFormData?.username ?? "";
  const prefilledPhone = submittedFormData?.phoneNumber ?? "";

  const countryOptions = getCountryCodeOptions(manager);
  const [countryCode, setCountryCode] = useState(
    () => getRecommendedCountryCode(manager) ?? countryOptions?.[0]?.code ?? ""
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setSubmitting(true);
    try {
      const payload: Record<string, string> = {};
      if (has("email") && emailRef.current?.value) payload.email = emailRef.current.value;
      if (has("username") && usernameRef.current?.value) payload.username = usernameRef.current.value;
      if (has("phone") && phoneRef.current?.value) {
        payload.phoneNumber = phoneRef.current.value;
        if (countryCode) payload.phoneCountryCode = countryCode;
      }
      if (passwordRef.current?.value) payload.password = passwordRef.current.value;
      if (manager.screen.isCaptchaAvailable) payload.captcha = captcha;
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
            label={texts.usernamePlaceholder ?? "Customer Number"}
            autoComplete="username"
            required={required.includes("username" as never)}
            defaultValue={prefilledUsername}
            disabled={submitting}
          />
        )}
        {has("phone") && (
          <PhoneField
            ref={phoneRef}
            name="phone"
            label={texts.phonePlaceholder ?? "Phone"}
            countryOptions={countryOptions}
            countryCode={countryCode}
            onCountryCodeChange={setCountryCode}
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
        <Button type="submit" loading={submitting} disabled={captchaPending}>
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
