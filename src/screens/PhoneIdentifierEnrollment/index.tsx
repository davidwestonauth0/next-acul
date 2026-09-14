import React, { useState } from "react";
import PhoneIdentifierEnrollmentInstance from "@auth0/auth0-acul-js/phone-identifier-enrollment";
import { AuthScreen, Button } from "../../components/ui";

const PhoneIdentifierEnrollment: React.FC = () => {
  const [manager] = useState(() => new PhoneIdentifierEnrollmentInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState<"text" | "voice" | null>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const phone = manager.screen.data?.phone;

  const handleEnroll = async (type: "text" | "voice") => {
    setSubmitting(type);
    try {
      await manager.continuePhoneEnrollment({ type });
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Verify your number"}
      title={texts.title ?? "How would you like to receive your code?"}
      subtitle={
        <>
          {texts.description ?? "Choose how you'd like to receive your verification code."}{" "}
          {phone && <strong className="text-foreground">{phone}</strong>}
        </>
      }
      errors={manager.transaction.errors}
      footer={
        manager.screen.editIdentifierLink && (
          <a href={manager.screen.editIdentifierLink} className="acul-link">
            {texts.editIdentifierText ?? "Use a different phone number"}
          </a>
        )
      }
    >
      <div className="space-y-2.5">
        <Button
          onClick={() => handleEnroll("text")}
          loading={submitting === "text"}
          disabled={!!submitting}
        >
          {texts.smsButtonText ?? "Send a text message"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => handleEnroll("voice")}
          loading={submitting === "voice"}
          disabled={!!submitting}
        >
          {texts.voiceButtonText ?? "Receive a phone call"}
        </Button>
      </div>
    </AuthScreen>
  );
};

export default PhoneIdentifierEnrollment;
