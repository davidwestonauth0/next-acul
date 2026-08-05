import React, { useState } from "react";
import ResetPasswordEmail from "@auth0/auth0-acul-js/reset-password-email";
import { AuthScreen, Button } from "../../../components/ui";

const ResetPasswordEmailScreen: React.FC = () => {
  const [manager] = useState(() => new ResetPasswordEmail());
  console.log(manager);
  const [submitting, setSubmitting] = useState(false);

  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const email = manager.screen.data?.email ?? manager.screen.data?.username ?? "";

  const handleResend = async () => {
    setSubmitting(true);
    try {
      await manager.resendEmail();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Check your inbox"}
      title={texts.title ?? "Email on the way"}
      subtitle={
        texts.description ??
        (email
          ? `If an account exists for ${email}, you'll receive a password reset link shortly.`
          : "If an account exists, you'll receive a password reset link shortly.")
      }
      errors={manager.transaction.errors}
    >
      <Button onClick={handleResend} loading={submitting} variant="secondary">
        {texts.resendLinkText ?? "Resend email"}
      </Button>
    </AuthScreen>
  );
};

export default ResetPasswordEmailScreen;
