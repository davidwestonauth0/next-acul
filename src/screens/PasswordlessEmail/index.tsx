import React, { useState } from "react";
import LoginPasswordlessEmailInstance from "@auth0/auth0-acul-js/login-passwordless-email-code";
import { AuthScreen, CodeForm } from "../../components/ui";
import { getPrefilledRememberMe } from "../../lib/rememberMe";

const PasswordlessEmail: React.FC = () => {
  const [manager] = useState(() => new LoginPasswordlessEmailInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data ?? {};
  const email =
    data.email ??
    data.username ??
    manager.user?.email ??
    (manager.untrustedData?.submittedFormData?.username as string | undefined) ??
    manager.untrustedData?.authorizationParams?.login_hint ??
    "";
  const prefilledRememberMe = getPrefilledRememberMe(manager.untrustedData?.submittedFormData);

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "One-time code"}
      title={texts.title ?? "Enter the code we sent"}
      subtitle={
        <>
          {texts.description ?? "Check your inbox for a one-time code."}{" "}
          {email && <strong className="text-foreground">{email}</strong>}
        </>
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
        onSubmit={async (code, rememberMe, captcha) =>
          manager.submitCode({
            code,
            "ulp-remember-me": rememberMe,
            ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
          })
        }
        onResend={async () => manager.resendCode()}
        resendText={texts.resendText ?? "Resend code"}
        captchaSiteKey={manager.screen.isCaptchaAvailable ? manager.screen.captchaSiteKey : null}
        showRememberMe
        rememberMeLabel={texts.rememberMeText}
        defaultRememberMeChecked={prefilledRememberMe}
      />
    </AuthScreen>
  );
};

export default PasswordlessEmail;
