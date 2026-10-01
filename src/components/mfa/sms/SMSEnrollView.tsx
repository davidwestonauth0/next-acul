import React, { useRef, useState } from "react";
import PhoneInput from "react-country-phone-input";
import { AuthScreen, Button, Captcha, Input } from "../../ui";
import "react-country-phone-input/lib/style.css";

type SMSEnrollViewProps = {
  smsEnrollManager: any;
  onContinue: (phone: string, captcha: string) => void;
};

export const SMSEnrollView: React.FC<SMSEnrollViewProps> = ({
  smsEnrollManager,
  onContinue,
}) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const texts = (smsEnrollManager.screen.texts ?? {}) as Record<string, string>;
  const country = (smsEnrollManager.transaction.countryCode || "us").toLowerCase();
  const prefix = smsEnrollManager.transaction.countryPrefix || "1";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const phone = phoneRef.current?.value ?? "";
      await onContinue(phone, captcha);
    } finally {
      setSubmitting(false);
    }
  };

  const handlePickCountryCode = async () => {
    await smsEnrollManager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await smsEnrollManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={smsEnrollManager}
      eyebrow={texts.logoAltText ?? "SMS enrollment"}
      title={texts.title ?? "Enroll your phone for SMS"}
      subtitle={texts.description}
      errors={smsEnrollManager.transaction.errors}
      footer={
        <button
          type="button"
          onClick={handleTryAnotherMethod}
          disabled={submitting}
          className="acul-link disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {texts.pickAuthenticatorText ?? "Try another method"}
        </button>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <label className="acul-label">Country code</label>
          <PhoneInput
            country={country}
            enableSearch
            countryCodeEditable={false}
            value={prefix}
            disableCountryCode
            onClick={handlePickCountryCode}
          />
        </div>
        <Input
          ref={phoneRef}
          name="phone"
          type="tel"
          label={texts.placeholder ?? "Phone number"}
          autoFocus
          required
          disabled={submitting}
        />
        {smsEnrollManager.screen.isCaptchaAvailable && smsEnrollManager.screen.captchaSiteKey && (
          <Captcha siteKey={smsEnrollManager.screen.captchaSiteKey} onVerify={setCaptcha} />
        )}
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};
