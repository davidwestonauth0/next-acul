import React, { useRef, useState } from "react";
import SignupIdInstance from "@auth0/auth0-acul-js/signup-id";
import { AuthScreen, Button, Captcha, Checkbox, Divider, Input, PhoneField, SecondaryLink, SocialButtons } from "../../components/ui";
import { getExperimentConfigValue } from "../../lib/experiment";
import { getCountryCodeOptions, getRecommendedCountryCode } from "../../lib/identifierField";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const SignupId: React.FC = () => {
  const [manager] = useState(() => new SignupIdInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const usernameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const required = manager.transaction.requiredIdentifiers ?? [];
  const optional = manager.transaction.optionalIdentifiers ?? [];
  const has = (id: string) => required.includes(id as never) || optional.includes(id as never);
  const showEmail = has("email");
  const showUsername = has("username");
  const phoneRequired = required.includes("phone" as never);
  const phoneOptional = optional.includes("phone" as never);
  const showOptionalPhoneField = getExperimentConfigValue("show_phone_field", true);
  const showPhone = phoneRequired || (phoneOptional && showOptionalPhoneField);
  const requiresCaptcha = Boolean(
    manager.screen.isCaptchaAvailable && manager.screen.captchaSiteKey
  );
  const captchaPending = requiresCaptcha && !captcha;

  const submittedFormData = manager.untrustedData?.submittedFormData as
    | { email?: string; username?: string; phone?: string }
    | null
    | undefined;
  const loginHint = manager.untrustedData?.authorizationParams?.login_hint;
  const prefilledEmail = submittedFormData?.email ?? loginHint ?? "";
  const prefilledUsername = submittedFormData?.username ?? "";
  const prefilledPhone = submittedFormData?.phone ?? "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);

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
      if (showEmail && emailRef.current?.value) payload.email = emailRef.current.value;
      if (showUsername && usernameRef.current?.value) payload.username = usernameRef.current.value;
      if (showPhone && phoneRef.current?.value) {
        payload.phone = phoneRef.current.value;
        if (countryCode) payload.phoneCountryCode = countryCode;
      }
      if (manager.screen.isCaptchaAvailable) payload.captcha = captcha;
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.signup({ ...payload, "ulp-remember-me": rememberMe });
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
      subtitle={texts.description ?? "Save your favourite pieces and personalise your wardrobe."}
      errors={manager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        {showEmail && (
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
        {showUsername && (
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
        {showPhone && (
          <PhoneField
            ref={phoneRef}
            name="phone"
            label={texts.phonePlaceholder ?? "Phone"}
            countryOptions={countryOptions}
            countryCode={countryCode}
            onCountryCodeChange={setCountryCode}
            autoComplete="tel"
            required={phoneRequired}
            defaultValue={prefilledPhone}
            disabled={submitting}
          />
        )}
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
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>

      <SocialButtons
        connections={manager.transaction.alternateConnections}
        separatorText={texts.separatorText ?? "Or continue with"}
        disabled={submitting}
        onClick={handleSocial}
      />

      {manager.screen.loginLink && (
        <>
          <Divider>{texts.footerText ?? "Already a member?"}</Divider>
          <SecondaryLink
            label={texts.footerLinkText ?? texts.loginActionLinkText ?? "Sign in"}
            href={manager.screen.loginLink}
          />
        </>
      )}
    </AuthScreen>
  );
};

export default SignupId;
