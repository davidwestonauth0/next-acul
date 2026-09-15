import React, { useState } from "react";
import MfaSmsChallenge from "@auth0/auth0-acul-js/mfa-sms-challenge";
import { AuthScreen, CodeForm } from "../../../../components/ui";

const SMSChallenge: React.FC = () => {
  const [manager] = useState(() => new MfaSmsChallenge());
  console.log(manager);
  const [remember, setRemember] = useState(false);
  const texts = (manager.screen.texts ?? {}) as Record<string, string>;
  const data = manager.screen.data;
  const enrolledPhoneNumbers = manager.user?.enrolledPhoneNumbers ?? [];
  const hasAnotherMethod = (manager.user?.enrolledFactors?.length ?? 0) > 1;

  return (
    <AuthScreen
      manager={manager}
      eyebrow={texts.logoAltText ?? "Two-factor verification"}
      title={texts.title ?? "Verify by text message"}
      subtitle={
        <>
          {texts.description ?? "We sent a verification code to"}{" "}
          {data?.phoneNumber && <strong className="text-foreground">{data.phoneNumber}</strong>}
        </>
      }
      errors={manager.transaction.errors}
      footer={
        <div className="flex flex-col gap-2">
          {data?.showLinkVoice && (
            <button
              type="button"
              onClick={() => manager.getACall()}
              className="acul-link text-left"
            >
              {texts.callNumberText ?? "Receive a phone call instead"}
            </button>
          )}
          {hasAnotherMethod && (
            <button
              type="button"
              onClick={() => manager.tryAnotherMethod()}
              className="acul-link text-left"
            >
              {texts.pickAuthenticatorText ?? "Try another method"}
            </button>
          )}
        </div>
      }
    >
      {enrolledPhoneNumbers.length > 1 && (
        <div className="mb-4">
          <button
            type="button"
            onClick={() => manager.pickSms()}
            className="acul-link text-sm"
          >
            {texts.editText ?? "Use a different phone number"}
          </button>
        </div>
      )}
      <CodeForm
        label={texts.codePlaceholder ?? "Verification code"}
        buttonText={texts.buttonText ?? "Verify"}
        onSubmit={async (code) => manager.continueMfaSmsChallenge({ code, rememberDevice: remember })}
        onResend={async () => manager.resendCode()}
        resendText={texts.resendText ?? "Resend code"}
      />
      {data?.showRememberDevice && (
        <label className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-border accent-accent"
          />
          {texts.rememberMeText ?? "Remember this device"}
        </label>
      )}
    </AuthScreen>
  );
};

export default SMSChallenge;
