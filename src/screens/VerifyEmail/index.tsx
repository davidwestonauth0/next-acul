import React, { useState } from "react";
import VerifyEmailInstance from "@auth0/auth0-acul-js/email-identifier-challenge";
import { AuthScreen, CodeForm } from "../../components/ui";

const VerifyEmail: React.FC = () => {
  const [manager] = useState(() => new VerifyEmailInstance());
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data ?? {};

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Verify your email"}
      title={texts.title ?? "Check your email"}
      subtitle={
        texts.description ??
        (data.email
          ? `We sent a verification code to ${data.email}.`
          : "We sent you a verification code.")
      }
      errors={manager.transaction.errors}
      footer={
        <button
          type="button"
          className="acul-link"
          onClick={() => manager.returnToPrevious()}
        >
          {texts.editIdentifierText ?? "Use a different email"}
        </button>
      }
    >
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Verify"}
        onSubmit={async (code) =>
          manager.submitEmailChallenge({ code })
        }
        onResend={
          data.resendLimitReached
            ? undefined
            : async () => manager.resendCode()
        }
        resendText={texts.resendText ?? "Resend code"}
        resendDisabled={data.resendLimitReached === true}
        helperLink={
          data.showSwitchToPasswordButton
            ? {
                label: texts.switchToPasswordButtonText ?? "Use your password instead",
                onClick: () => manager.switchToPassword(),
              }
            : undefined
        }
      />
    </AuthScreen>
  );
};

export default VerifyEmail;
