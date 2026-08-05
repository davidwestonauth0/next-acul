import React, { useState } from "react";
import ResetPasswordSuccessInstance from "@auth0/auth0-acul-js/reset-password-success";
import { AuthScreen } from "../../../components/ui";

const ResetPasswordSuccess: React.FC = () => {
  const [manager] = useState(() => new ResetPasswordSuccessInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const loginLink = (manager.screen as { loginLink?: string | null }).loginLink ?? null;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Password updated"}
      title={texts.title ?? "Your password has been reset"}
      subtitle={texts.description ?? "You can now sign in with your new password."}
      footer={
        loginLink ? (
          <a href={loginLink} className="acul-link">
            {texts.buttonText ?? "Continue to sign in"}
          </a>
        ) : undefined
      }
    >
      <div className="text-sm text-muted-foreground">
        {texts.eventDescription ?? "Thanks for keeping your account secure."}
      </div>
    </AuthScreen>
  );
};

export default ResetPasswordSuccess;
