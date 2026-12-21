import React, { useMemo, useRef, useState } from "react";
import LoginInstance from "@auth0/auth0-acul-js/login";
import {
  AuthScreen,
  Button,
  Captcha,
  Checkbox,
  GoogleOneTap,
  IdentifierToggle,
  Input,
  PhoneField,
  SocialButtons,
} from "../../components/ui";
import {
  dedupeIdentifiers,
  getCountryCodeOptions,
  getDefaultIdentifierType,
  getIdentifierFieldConfig,
  getIdentifierFieldMeta,
  getRecommendedCountryCode,
  isUnifiedIdentifierDisplay,
  type IdentifierType,
} from "../../lib/identifierField";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const Login: React.FC = () => {
  const [manager] = useState(() => new LoginInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const identifierRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const prefilledUsername = manager.screen.data?.username ?? "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);
  const requiresCaptcha = Boolean(
    manager.screen.isCaptchaAvailable && manager.screen.captchaSiteKey
  );
  const captchaPending = requiresCaptcha && !captcha;

  const allowedIdentifiers = useMemo(
    () => dedupeIdentifiers((manager.transaction.allowedIdentifiers ?? ["email"]) as IdentifierType[]),
    [manager]
  );
  const useUnifiedField = allowedIdentifiers.length > 1 && isUnifiedIdentifierDisplay(manager);

  const [identifierType, setIdentifierType] = useState<IdentifierType>(() =>
    getDefaultIdentifierType(allowedIdentifiers, manager.screen.data?.activeIdentifierType ?? null)
  );
  const fieldMeta = useUnifiedField
    ? getIdentifierFieldConfig(allowedIdentifiers, texts)
    : getIdentifierFieldMeta(identifierType, texts);
  const countryOptions = getCountryCodeOptions(manager);
  const [countryCode, setCountryCode] = useState(
    () => getRecommendedCountryCode(manager) ?? countryOptions?.[0]?.code ?? ""
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setSubmitting(true);
    try {
      const identifier = identifierRef.current?.value ?? prefilledUsername;
      const password = passwordRef.current?.value ?? "";
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.login({
        identifier,
        ...(!useUnifiedField ? { identifierType } : {}),
        password,
        "ulp-remember-me": rememberMe,
        ...(!useUnifiedField && identifierType === "phone" && countryCode
          ? { phoneCountryCode: countryCode }
          : {}),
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
      <GoogleOneTap
        config={manager.screen.googleOneTapConfig}
        onCredential={(credential) => manager.googleOneTap({ one_tap_credential: credential })}
      />
      <form onSubmit={handleSubmit} noValidate>
        {!useUnifiedField && allowedIdentifiers.length > 1 && (
          <IdentifierToggle
            options={allowedIdentifiers.map((type) => ({
              value: type,
              label: getIdentifierFieldMeta(type, texts).label,
            }))}
            value={identifierType}
            onChange={(value) => setIdentifierType(value as IdentifierType)}
            disabled={submitting}
          />
        )}
        {!useUnifiedField && identifierType === "phone" ? (
          <PhoneField
            ref={identifierRef}
            name="identifier"
            label={fieldMeta.label}
            countryOptions={countryOptions}
            countryCode={countryCode}
            onCountryCodeChange={setCountryCode}
            autoComplete={fieldMeta.autoComplete}
            autoFocus
            required
            defaultValue={allowedIdentifiers.length === 1 ? prefilledUsername : undefined}
            disabled={submitting}
          />
        ) : (
          <Input
            ref={identifierRef}
            name="identifier"
            type={fieldMeta.type}
            label={fieldMeta.label}
            autoComplete={fieldMeta.autoComplete}
            autoFocus
            required
            defaultValue={useUnifiedField || allowedIdentifiers.length === 1 ? prefilledUsername : undefined}
            disabled={submitting}
          />
        )}
        <Input
          ref={passwordRef}
          name="password"
          type="password"
          label={texts.passwordPlaceholder ?? "Password"}
          autoComplete="current-password"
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
