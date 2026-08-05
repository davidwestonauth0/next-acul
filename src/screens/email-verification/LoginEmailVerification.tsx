import React, { useState } from "react";
import LoginEmailVerificationInstance from "@auth0/auth0-acul-js/login-email-verification";
import { AuthScreen, CodeForm } from "../../components/ui";

const LoginEmailVerification: React.FC = () => {
  const [manager] = useState(() => new LoginEmailVerificationInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Email verification"}
      title={texts.title ?? "Verify your email"}
      subtitle={texts.description ?? "Enter the verification code we sent to your email."}
      errors={manager.transaction.errors}
    >
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Verify"}
        onSubmit={async (code) => manager.continueWithCode({ code })}
        onResend={async () => manager.resendCode()}
        resendText={texts.resendText ?? "Resend code"}
      />
    </AuthScreen>
  );
};

export default LoginEmailVerification;
