import React, { useState } from "react";
import LoginPasswordlessSmsInstance from "@auth0/auth0-acul-js/login-passwordless-sms-otp";
import { AuthScreen, CodeForm } from "../../components/ui";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const PasswordlessSms: React.FC = () => {
  const [manager] = useState(() => new LoginPasswordlessSmsInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data ?? { username: "", phone_number: "" };
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "One-time code"}
      title={texts.title ?? "Enter the code we sent"}
      subtitle={
        <>
          {texts.description ?? "Check your messages for a one-time code."}{" "}
          {data.phone_number && <strong className="text-foreground">{data.phone_number}</strong>}
        </>
      }
      errors={manager.transaction.errors}
      footer={
        manager.screen.backLink && (
          <a href={manager.screen.backLink} className="acul-link">
            {texts.editEmailText ?? texts.editIdentifierText ?? "Use a different number"}
          </a>
        )
      }
    >
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Continue"}
        onSubmit={async (code, rememberMe, captcha) =>
          manager.submitOTP({
            username: data.username,
            code,
            "ulp-remember-me": rememberMe,
            ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
          })
        }
        onResend={async () => manager.resendOTP()}
        resendText={texts.resendText ?? "Resend code"}
        captchaSiteKey={manager.screen.isCaptchaAvailable ? manager.screen.captchaSiteKey : null}
        showRememberMe
        rememberMeLabel={texts.rememberMeText}
        defaultRememberMeChecked={prefilledRememberMe}
      />
    </AuthScreen>
  );
};

export default PasswordlessSms;
