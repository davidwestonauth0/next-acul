import React, { useState } from "react";
import LoginPasswordlessEmailInstance from "@auth0/auth0-acul-js/login-passwordless-email-code";
import { AuthScreen, CodeForm } from "../../components/ui";

const PasswordlessEmail: React.FC = () => {
  const [manager] = useState(() => new LoginPasswordlessEmailInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data ?? {};

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "One-time code"}
      title={texts.title ?? "Enter the code we sent"}
      subtitle={
        texts.description ??
        (data.email ? `Code sent to ${data.email}.` : "Check your inbox for a one-time code.")
      }
      errors={manager.transaction.errors}
      footer={
        manager.screen.editIdentifierLink && (
          <a href={manager.screen.editIdentifierLink} className="acul-link">
            {texts.editEmailText ?? "Use a different email"}
          </a>
        )
      }
    >
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Continue"}
        onSubmit={async (code) => manager.submitCode({ code })}
        onResend={async () => manager.resendCode()}
        resendText={texts.resendText ?? "Resend code"}
      />
    </AuthScreen>
  );
};

export default PasswordlessEmail;
