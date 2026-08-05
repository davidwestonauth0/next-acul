import React, { useState } from "react";
import ResetPasswordError from "@auth0/auth0-acul-js/reset-password-error";
import { AuthScreen } from "../../../components/ui";

const ResetPasswordErrorScreen: React.FC = () => {
  const [manager] = useState(() => new ResetPasswordError());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const loginLink = (manager.screen as { loginLink?: string | null }).loginLink ?? null;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Something went wrong"}
      title={texts.title ?? "We couldn't reset your password"}
      subtitle={texts.description ?? "Please try requesting a new password reset link."}
      errors={manager.transaction.errors}
      footer={
        loginLink ? (
          <a href={loginLink} className="acul-link">
            {texts.backToLoginLinkText ?? "Back to sign in"}
          </a>
        ) : undefined
      }
    >
      <div className="text-sm text-muted-foreground">
        {texts.eventDescription ?? "If the problem persists, contact support."}
      </div>
    </AuthScreen>
  );
};

export default ResetPasswordErrorScreen;
