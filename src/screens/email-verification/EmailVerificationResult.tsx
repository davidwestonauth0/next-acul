import React, { useState } from "react";
import EmailVerificationResultInstance from "@auth0/auth0-acul-js/email-verification-result";
import { AuthScreen } from "../../components/ui";

const titleByStatus: Record<string, string> = {
  success: "Email verified",
  failure: "We couldn't verify your email",
  already_verified: "Email already verified",
};

const subtitleByStatus: Record<string, string> = {
  success: "Your email address has been confirmed. You can now sign in.",
  failure: "The verification link may have expired or been used. Try requesting a new one.",
  already_verified: "This email address was already verified.",
};

const EmailVerificationResult: React.FC = () => {
  const [manager] = useState(() => new EmailVerificationResultInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const status = manager.screen.data?.status ?? "success";

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Email verification"}
      title={texts.title ?? titleByStatus[status] ?? "Email verification"}
      subtitle={texts.description ?? subtitleByStatus[status]}
      errors={manager.transaction.errors}
      footer={
        manager.screen.loginLink && (
          <a href={manager.screen.loginLink} className="acul-link">
            {texts.buttonText ?? "Continue to sign in"}
          </a>
        )
      }
    >
      <div className="text-sm text-muted-foreground">
        {texts.eventDescription ?? ""}
      </div>
    </AuthScreen>
  );
};

export default EmailVerificationResult;
