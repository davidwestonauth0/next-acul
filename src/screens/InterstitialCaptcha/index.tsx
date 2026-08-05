import React, { useRef, useState } from "react";
import InterstitialCaptchaInstance from "@auth0/auth0-acul-js/interstitial-captcha";
import { AuthScreen, Button, Input } from "../../components/ui";

const InterstitialCaptcha: React.FC = () => {
  const [manager] = useState(() => new InterstitialCaptchaInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const captchaRef = useRef<HTMLInputElement>(null);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await manager.submitCaptcha({ captcha: captchaRef.current?.value ?? "" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Verification"}
      title={texts.title ?? "Quick check"}
      subtitle={texts.description ?? "Please complete the challenge below to continue."}
      errors={manager.transaction.errors}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Input
          ref={captchaRef}
          name="captcha"
          label={texts.captchaCodePlaceholder ?? "Captcha"}
          autoFocus
          required
          disabled={submitting}
        />
        <Button type="submit" loading={submitting}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};

export default InterstitialCaptcha;
