import React, { useEffect, useMemo, useRef, useState } from "react";
import LoginIdInstance from "@auth0/auth0-acul-js/login-id";
import {
  AuthScreen,
  Button,
  Captcha,
  Checkbox,
  Divider,
  GoogleOneTap,
  IdentifierToggle,
  Input,
  PhoneField,
  SecondaryLink,
  SocialButtons,
} from "../../components/ui";
import { hasAutoSubmitted, markAutoSubmitted } from "../../lib/autoSubmitGuard";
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

const AUTO_SUBMIT_SCREEN_NAME = "login-id";

const LoginId: React.FC = () => {
  const [manager] = useState(() => new LoginIdInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const identifierRef = useRef<HTMLInputElement>(null);
  const rememberRef = useRef<HTMLInputElement>(null);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const loginHint = manager.untrustedData?.authorizationParams?.login_hint;
  const prefilledUsername =
    (manager.untrustedData?.submittedFormData?.username as string | undefined) ?? loginHint ?? "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);
  const isSignupEnabled = manager.transaction.isSignupEnabled;
  const isPasskeyEnabled = manager.transaction.isPasskeyEnabled;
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

  const [autoSubmitPending] = useState(
    () =>
      Boolean(loginHint) &&
      !manager.screen.isCaptchaAvailable &&
      !hasAutoSubmitted(AUTO_SUBMIT_SCREEN_NAME, manager.transaction.state)
  );
  const autoSubmitFiredRef = useRef(false);
  const [autoSubmitFailed, setAutoSubmitFailed] = useState(false);

  useEffect(() => {
    if (!autoSubmitPending || autoSubmitFiredRef.current) return;
    autoSubmitFiredRef.current = true;
    markAutoSubmitted(AUTO_SUBMIT_SCREEN_NAME, manager.transaction.state);
    setSubmitting(true);
    manager
      .login({
        username: loginHint as string,
        "ulp-remember-me": prefilledRememberMe,
      })
      .catch(() => {
        setSubmitting(false);
        setAutoSubmitFailed(true);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSubmitPending]);

  useEffect(() => {
    if (autoSubmitPending) return;
    if (manager.transaction.showPasskeyAutofill) {
      manager.registerPasskeyAutofill?.("identifier");
    }
  }, [manager, autoSubmitPending]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setSubmitting(true);
    try {
      const identifier = identifierRef.current?.value ?? prefilledUsername;
      const rememberMe = rememberRef.current?.checked ?? false;
      await manager.login({
        identifier,
        ...(!useUnifiedField ? { identifierType } : {}),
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

  const handlePasskey = async () => {
    setSubmitting(true);
    try {
      await manager.passkeyLogin();
    } finally {
      setSubmitting(false);
    }
  };

  if (autoSubmitPending && !autoSubmitFailed) return null;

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
