import React, { useRef, useState } from "react";
import PhoneInput from "react-country-phone-input";
import { AuthScreen, Button, Input } from "../../ui";
import "react-country-phone-input/lib/style.css";

type PhoneEnrollViewProps = {
  phoneEnrollManager: any;
};

export const PhoneEnrollView: React.FC<PhoneEnrollViewProps> = ({
  phoneEnrollManager,
}) => {
  const phoneRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState<"sms" | "voice">("sms");
  const [submitting, setSubmitting] = useState(false);
  const texts = (phoneEnrollManager.screen.texts ?? {}) as Record<string, string>;
  const country = (phoneEnrollManager.transaction.countryCode || "us").toLowerCase();
  const prefix = phoneEnrollManager.transaction.countryPrefix || "1";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const phone = phoneRef.current?.value ?? "";
      await phoneEnrollManager.continueEnrollment({ phone, type });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePickCountryCode = async () => {
    await phoneEnrollManager.pickCountryCode();
  };

  const handleTryAnotherMethod = async () => {
    setSubmitting(true);
    try {
      await phoneEnrollManager.tryAnotherMethod();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={phoneEnrollManager}
      eyebrow={texts.logoAltText ?? "Phone enrollment"}
      title={texts.title ?? "Enroll your phone"}
      subtitle={texts.description}
      errors={phoneEnrollManager.transaction.errors}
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
        <fieldset className="mb-4">
          <legend className="acul-label">How do you want to receive the code?</legend>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input
                type="radio"
                value="sms"
                checked={type === "sms"}
                onChange={() => setType("sms")}
                disabled={submitting}
                className="h-4 w-4 border-input text-accent focus:ring-2 focus:ring-ring/30"
              />
              Text message
            </label>
            <label className="flex items-center gap-2 text-sm text-foreground">
              <input
                type="radio"
                value="voice"
                checked={type === "voice"}
                onChange={() => setType("voice")}
                disabled={submitting}
                className="h-4 w-4 border-input text-accent focus:ring-2 focus:ring-ring/30"
              />
              Voice call
            </label>
          </div>
        </fieldset>
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};
