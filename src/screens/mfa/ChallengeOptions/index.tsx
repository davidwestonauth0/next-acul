import React, { useCallback } from 'react';
import MfaLoginOptions, { type MfaLoginFactorType } from '@auth0/auth0-acul-js/mfa-login-options';
import { WelcomeSection } from '../../../components/WelcomeSection';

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
  const noVerify = "https://booking.westondemos.co.uk/auth/login?connection=booking&ext-noVerify=true";

  /** Dynamically map factor IDs to display names */
  const factorDisplayNames: Record<FactorTypeEnum, string> = {
    [FactorTypeEnum.PUSH_NOTIFICATION]: "Push Notification (Pulse)",
    [FactorTypeEnum.OTP]: "One-Time Password (Google Authenticator)",
    [FactorTypeEnum.SMS]:  "SMS",
    [FactorTypeEnum.EMAIL]:  "Email",
    [FactorTypeEnum.PHONE]: "Phone Call or SMS",
    [FactorTypeEnum.VOICE]:  "Voice Call",
    [FactorTypeEnum.RECOVERY_CODE]:"Recovery Code",
    [FactorTypeEnum.DUO]:  "Duo",
    [FactorTypeEnum.WEBAUTHN_ROAMING]: "Security Key",
    [FactorTypeEnum.WEBAUTHN_PLATFORM]: "Device",
  };

  /** Handles user selection of an MFA factor */
  const handleFactorSelection = useCallback(async (factor: FactorTypeEnum) => {
    try {
      await mfaLoginOptions.enroll({
        action: factor as MfaLoginFactorType
      });
    } catch (error) {
      console.error(`Error enrolling factor [${factor}]:`, error);
    }
  }, []);

  return (




      <div className="flex min-h-screen bg-gray-100">
        <WelcomeSection />

        <div className="w-full md:w-1/2 flex flex-col p-8">
          <div className="flex-grow flex items-center justify-center">
            <div className="w-full max-w-md">
              <h2 className="text-3xl font-bold mb-6">Select 2FA Factor</h2>
              <p>Select the factor to use for 2FA</p>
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

                                  <div className="mt-4 space-y-2"></div>
                                  <div style={{ textAlign: "center" }}>
                                    <a
                                      className="text-nextBlack hover:underline"
                                      href={noVerify}
                                    >
                                      I can't verify myself
                                    </a>
                                  </div>
          <div className="border-t border-gray-300 my-4" />



            </div>
          </div>
        </div>
      </div>




  );
};

export default MfaLoginOptionsScreen;