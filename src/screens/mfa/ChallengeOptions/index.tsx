import React, { useState } from "react";
import MfaLoginOptions, {
  type MfaLoginFactorType,
} from "@auth0/auth0-acul-js/mfa-login-options";
import { AuthScreen, Button } from "../../../components/ui";

const factorLabel: Record<string, string> = {
  "push-notification": "Push notification",
  otp: "Authenticator app",
  sms: "SMS",
  email: "Email",
  phone: "Phone",
  voice: "Voice call",
  "recovery-code": "Recovery code",
  duo: "Duo",
  "webauthn-roaming": "Security key",
  "webauthn-platform": "This device",
};

const MfaLoginOptionsScreen: React.FC = () => {
  const [manager] = useState(() => new MfaLoginOptions());
  console.log(manager);
  const [submitting, setSubmitting] = useState<string | null>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  // `screen.data.enrolled_factors` isn't always populated by Auth0 (e.g. observed null
  // on the reset-password journey), so fall back to `user.enrolledFactors`. That list
  // reports OOB (push/sms/voice) authenticators by their `oob_channel` value, and Guardian
  // push notifications use the channel name "auth0" rather than "push-notification".
  const factors = (manager.screen.data?.enrolled_factors ?? manager.user.enrolledFactors ?? []).map(
    (factor) => (factor === "auth0" ? "push-notification" : factor)
  );

  const handleSelect = async (factor: string) => {
    setSubmitting(factor);
    try {
      await manager.enroll({ action: factor as MfaLoginFactorType });
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Two-factor authentication"}
      title={texts.title ?? "Verify your identity"}
      subtitle={texts.description ?? "Choose how you'd like to verify."}
      errors={manager.transaction.errors}
    >
      <div className="space-y-2.5">
        {factors.map((factor) => (
          <Button
            key={factor}
            onClick={() => handleSelect(factor)}
            loading={submitting === factor}
            disabled={submitting !== null}
            variant="secondary"
          >
            {factorLabel[factor] ?? factor}
          </Button>
        ))}
      </div>
    </AuthScreen>
  );
};

export default MfaLoginOptionsScreen;
