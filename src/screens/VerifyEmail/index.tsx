import React, { useState } from "react";
import VerifyEmailInstance from "@auth0/auth0-acul-js/email-identifier-challenge";
import { AuthScreen, CodeForm, SecondaryLink } from "../../components/ui";

const VerifyEmail: React.FC = () => {
  const [manager] = useState(() => new VerifyEmailInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data ?? {};
  const email =
    data.email ??
    (data as { username?: string }).username ??
    manager.user?.email ??
    manager.untrustedData?.authorizationParams?.login_hint ??
    "";

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Verify your email"}
      title={texts.title ?? "Check your email"}
      subtitle={texts.description ?? "We sent you a verification code."}
      errors={manager.transaction.errors}
      footer={
        data.showSwitchToPasswordButton && (
          <SecondaryLink
            label={texts.switchToPasswordButtonText ?? "Continue with a password"}
            onClick={() => manager.switchToPassword()}
          />
        )
      }
    >
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Verify"}
        onSubmit={async (code, _rememberMe, captcha) =>
          manager.submitEmailChallenge({
            code,
            ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
          })
        }
        onResend={
          data.resendLimitReached
            ? undefined
            : async () => manager.resendCode()
        }
        resendText={texts.resendText ?? "Resend code"}
        resendDisabled={data.resendLimitReached === true}
        captchaSiteKey={manager.screen.isCaptchaAvailable ? manager.screen.captchaSiteKey : null}
        identity={{
          label: texts.usernameOrEmailPlaceholder ?? "Email",
          value: email,
          edit: {
            label: texts.editIdentifierText ?? "Edit",
            onClick: () => manager.returnToPrevious(),
          },
        }}
      />
    </AuthScreen>
  );
};

export default VerifyEmail;
