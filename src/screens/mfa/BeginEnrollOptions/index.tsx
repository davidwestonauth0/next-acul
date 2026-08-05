import React, { useCallback, useState } from "react";
import MfaBeginEnrollOptions, {
  type MfaEnrollFactorType,
} from "@auth0/auth0-acul-js/mfa-begin-enroll-options";
import { AuthScreen, Button } from "../../../components/ui";

enum FactorTypeEnum {
  PUSH_NOTIFICATION = "push-notification",
  OTP = "otp",
  SMS = "sms",
  PHONE = "phone",
  VOICE = "voice",
  EMAIL = "email",
  WEBAUTHN_PLATFORM = "webauthn-platform",
  WEBAUTHN_ROAMING = "webauthn-roaming",
  RECOVERY_CODE = "recovery-code",
  DUO = "duo",
}

const factorDisplayNames: Record<FactorTypeEnum, string> = {
  [FactorTypeEnum.PUSH_NOTIFICATION]: "Push notification (Pulse)",
  [FactorTypeEnum.OTP]: "Authenticator app",
  [FactorTypeEnum.SMS]: "SMS",
  [FactorTypeEnum.EMAIL]: "Email",
  [FactorTypeEnum.PHONE]: "Phone call or SMS",
  [FactorTypeEnum.VOICE]: "Voice call",
  [FactorTypeEnum.RECOVERY_CODE]: "Recovery code",
  [FactorTypeEnum.DUO]: "Duo",
  [FactorTypeEnum.WEBAUTHN_ROAMING]: "Security key",
  [FactorTypeEnum.WEBAUTHN_PLATFORM]: "This device",
};

const MfaBeginEnrollOptionsScreen: React.FC = () => {
  const [manager] = useState(() => new MfaBeginEnrollOptions());
  console.log(manager);
  const [submitting, setSubmitting] = useState<FactorTypeEnum | null>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const enabledFactors = manager.tenant.enabledFactors ?? [];

  const handleFactorSelection = useCallback(
    async (factor: FactorTypeEnum) => {
      setSubmitting(factor);
      try {
        await manager.enroll({ action: factor as MfaEnrollFactorType });
      } finally {
        setSubmitting(null);
      }
    },
    [manager]
  );

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Two-step verification"}
      title={texts.title ?? "Add a second factor"}
      subtitle={texts.description ?? "Choose how you'd like to verify it's you when signing in."}
      errors={manager.transaction.errors}
    >
      <div className="space-y-3">
        {enabledFactors.map((factor) => {
          const factorEnum = factor as FactorTypeEnum;
          return (
            <Button
              key={factor}
              variant="secondary"
              onClick={() => handleFactorSelection(factorEnum)}
              loading={submitting === factorEnum}
              disabled={submitting !== null}
            >
              {factorDisplayNames[factorEnum] ?? factor}
            </Button>
          );
        })}
      </div>
    </AuthScreen>
  );
};

export default MfaBeginEnrollOptionsScreen;
