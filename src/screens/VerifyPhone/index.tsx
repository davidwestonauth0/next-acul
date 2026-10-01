import React, { useState } from "react";
import VerifyPhoneInstance from "@auth0/auth0-acul-js/phone-identifier-challenge";
import { AuthScreen, CodeForm } from "../../components/ui";

const VerifyPhone: React.FC = () => {
  const [manager] = useState(() => new VerifyPhoneInstance());
  console.log(manager);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data ?? {};

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Verify your phone"}
      title={texts.title ?? "Check your messages"}
      subtitle={
        <>
          {texts.description ?? "We sent you a verification code."}{" "}
          {data.phone && <strong className="text-foreground">{data.phone}</strong>}
        </>
      }
      errors={manager.transaction.errors}
      footer={
        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="acul-link text-left"
            onClick={() => manager.returnToPrevious()}
          >
            {texts.editIdentifierText ?? "Use a different phone number"}
          </button>
          {data.showLinkSms && (
            <button
              type="button"
              className="acul-link text-left"
              onClick={() => manager.switchToText()}
            >
              {texts.switchToSmsText ?? "Receive code by SMS"}
            </button>
          )}
          {data.showLinkVoice && (
            <button
              type="button"
              className="acul-link text-left"
              onClick={() => manager.switchToVoice()}
            >
              {texts.switchToVoiceText ?? "Receive code by voice call"}
            </button>
          )}
        </div>
      }
    >
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Verify"}
        onSubmit={async (code, _rememberMe, captcha) =>
          manager.submitPhoneChallenge({
            code,
            ...(manager.screen.isCaptchaAvailable ? { captcha } : {}),
          })
        }
        onResend={
          data.resendLimitReached ? undefined : async () => manager.resendCode()
        }
        resendText={texts.resendText ?? "Resend code"}
        resendDisabled={data.resendLimitReached === true}
        captchaSiteKey={manager.screen.isCaptchaAvailable ? manager.screen.captchaSiteKey : null}
      />
    </AuthScreen>
  );
};

export default VerifyPhone;
