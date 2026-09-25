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
  const factors = manager.screen.data?.enrolled_factors ?? [];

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
