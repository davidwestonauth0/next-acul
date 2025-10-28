import React, { useCallback } from "react";
import MfaLoginOptions, {
  type MfaLoginFactorType,
} from "@auth0/auth0-acul-js/mfa-login-options";
import { WelcomeSection } from "../../../components/WelcomeSection";
import TopBanner from "../../../components/TopBanner";

/** Enum for Factor Types */
enum FactorTypeEnum {
  PUSH_NOTIFICATION = "push-notification",
  OTP = "otp",
  SMS = "sms",
  PHONE = "phone",
  VOICE = "voice",
  EMAIL = "email",
  WEBAUTHN_PLATFORM = "webauthn-platform",
  WEBAUTHN_ROAMING = "webauthn-roaming",
  RECOVERY_CODE = "recovery-code",
  DUO = "duo",
}

const MfaLoginOptionsScreen: React.FC = () => {
  const mfaLoginOptions = new MfaLoginOptions();
  console.log(mfaLoginOptions);
  const { tenant } = mfaLoginOptions;

  /** Dynamically map factor IDs to display names */
  const factorDisplayNames: Record<FactorTypeEnum, string> = {
    [FactorTypeEnum.PUSH_NOTIFICATION]: "Push Notification (Pulse)",
    [FactorTypeEnum.OTP]: "One-Time Password (Google Authenticator)",
    [FactorTypeEnum.SMS]: "SMS",
    [FactorTypeEnum.EMAIL]: "Email",
    [FactorTypeEnum.PHONE]: "Phone Call or SMS",
    [FactorTypeEnum.VOICE]: "Voice Call",
    [FactorTypeEnum.RECOVERY_CODE]: "Recovery Code",
    [FactorTypeEnum.DUO]: "Duo",
    [FactorTypeEnum.WEBAUTHN_ROAMING]: "Security Key",
    [FactorTypeEnum.WEBAUTHN_PLATFORM]: "Device",
  };

  /** Handles user selection of an MFA factor */
  const handleFactorSelection = useCallback(async (factor: FactorTypeEnum) => {
    try {
      await mfaLoginOptions.enroll({
        action: factor as MfaLoginFactorType,
      });
    } catch (error) {
      console.error(`Error enrolling factor [${factor}]:`, error);
    }
  }, []);

  return (
    <div>
      <TopBanner />
      <div className="flex min-h-screen bg-white-100">
        <WelcomeSection />

        <div className="w-full md:w-1/2 flex flex-col p-8">
          <div className="flex-grow flex justify-center">
            <div className="w-full max-w-md">
              <div className="flex items-center">
                <a
                  href="https://zero.westondemos.co.uk/"
                  className="text-black mr-4"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                </a>
              </div>
              <h2 className="text-1xl text-center font-bold mb-6">
                {mfaLoginOptions?.screen?.texts?.title}
              </h2>
              <p>{mfaLoginOptions?.screen?.texts?.description}</p>
              <div className="mt-4 space-y-2"></div>
              <div className="space-y-4">
                {tenant.enabledFactors?.map((factor) => {
                  const factorEnum = factor as FactorTypeEnum;
                  return (
                    <button
                      key={factor}
                      onClick={() => handleFactorSelection(factorEnum)}
                      className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
                    >
                      {factorDisplayNames[factorEnum]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MfaLoginOptionsScreen;
