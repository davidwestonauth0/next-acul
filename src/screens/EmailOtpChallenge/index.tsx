import React, { useState } from "react";
import EmailOtpChallengeInstance from "@auth0/auth0-acul-js/email-otp-challenge";
import { AuthScreen, CodeForm } from "../../components/ui";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const EmailOtpChallenge: React.FC = () => {
  const [manager] = useState(() => new EmailOtpChallengeInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "One-time code"}
      title={texts.title ?? "Enter the code we sent"}
      subtitle={texts.description ?? "Check your email for the one-time code."}
      errors={manager.transaction.errors}
    >
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Verify"}
        onSubmit={async (code, rememberMe) => manager.submitCode({ code, "ulp-remember-me": rememberMe })}
        onResend={async () => manager.resendCode()}
        resendText={texts.resendText ?? "Resend code"}
        showRememberMe
        rememberMeLabel={texts.rememberMeText}
        defaultRememberMeChecked={prefilledRememberMe}
      />
    </AuthScreen>
  );
};

export default EmailOtpChallenge;
