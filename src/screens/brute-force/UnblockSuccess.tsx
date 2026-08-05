import React, { useState } from "react";
import BruteForceProtectionUnblockSuccess from "@auth0/auth0-acul-js/brute-force-protection-unblock-success";
import { AuthScreen } from "../../components/ui";

const UnblockSuccess: React.FC = () => {
  const [manager] = useState(() => new BruteForceProtectionUnblockSuccess());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const loginLink = (manager.screen as { loginLink?: string | null }).loginLink ?? null;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Account unlocked"}
      title={texts.title ?? "Your account has been unblocked"}
      subtitle={texts.description ?? "You can sign in normally now."}
      errors={manager.transaction.errors}
      footer={
        loginLink ? (
          <a href={loginLink} className="acul-link">
            {texts.buttonText ?? "Continue to sign in"}
          </a>
        ) : undefined
      }
    >
      <div className="text-sm text-muted-foreground">
        {texts.eventDescription ?? "Thanks for confirming. We'll keep watching out for unusual activity."}
      </div>
    </AuthScreen>
  );
};

export default UnblockSuccess;
