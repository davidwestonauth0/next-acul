import React, { useState } from "react";
import InterstitialCaptchaInstance from "@auth0/auth0-acul-js/interstitial-captcha";
import { AuthScreen, Button, Captcha } from "../../components/ui";

const InterstitialCaptcha: React.FC = () => {
  const [manager] = useState(() => new InterstitialCaptchaInstance());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);
  const [captcha, setCaptcha] = useState("");
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const captchaPending = Boolean(manager.screen.captchaSiteKey) && !captcha;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (captchaPending) return;
    setSubmitting(true);
    try {
      await manager.submitCaptcha({ captcha });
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
        {manager.screen.captchaSiteKey && (
          <Captcha siteKey={manager.screen.captchaSiteKey} onVerify={setCaptcha} />
        )}
        <Button type="submit" loading={submitting} disabled={captchaPending}>
          {texts.buttonText ?? "Continue"}
        </Button>
      </form>
    </AuthScreen>
  );
};

export default InterstitialCaptcha;
