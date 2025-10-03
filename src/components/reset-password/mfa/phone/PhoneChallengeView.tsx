// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessage } from "../../../ErrorMessage";
import { WelcomeSection } from "../../../WelcomeSection";
import { type ContinueOptions } from '@auth0/auth0-acul-js/mfa-phone-challenge';


type PhoneChallengeViewProps = {
  phoneChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PhoneChallengeView: React.FC<PhoneChallengeViewProps> = ({
  phoneChallengeManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);



  /**
   * Handles navigating to pick a different phone number
   */
  const handleContinue = async (type: ContinueOptions['type']) => {
    setIsLoading(true);
    try {
      await phoneChallengeManager.continue({ type });
    } catch (err) {
      setIsLoading(false);
    }
  };





  /**
   * Handles navigating to pick a different phone number
   */
  const handlePickPhone = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await phoneChallengeManager.pickPhone();
    } catch (err) {
      setIsLoading(false);
    }
  };

  /**
   * Handles navigating to try another MFA method
   */
  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await phoneChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Verify your identity</h2>
            <ErrorMessage errors={phoneChallengeManager.transaction.errors} />
            <p>
               You will receive a voice call or sms the number{" "}
              <b>{phoneChallengeManager.screen.data.phoneNumber}</b>
            </p>
            <div className="mt-4 space-y-2"></div>
            <p>Enter the OTP quoted on the voice call</p>
            <div className="mt-4 space-y-2"></div>
            {phoneChallengeManager.user.enrolledPhoneNumbers &&
              phoneChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
                <div style={{ textAlign: "left" }}>
                  <a
                    onClick={handlePickPhone}
                    style={isLoading ? {pointerEvents: 'none'}: {}}
                    className="text-nextBlack hover:underline"
                    href="#"
                  >
                    Use a different phone number
                  </a>
                </div>
              )}
            <div className="mt-4 space-y-2"></div>


              <button
                onClick={() => handleContinue('voice')}
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Receive code via a Voice call
              </button>
              <div className="mt-4 space-y-2"></div>

            <button
              onClick={() => handleContinue('sms')}
              disabled={isLoading}
              className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
            >
              Receive code via a Voice call
            </button>
            <div className="mt-4 space-y-2"></div>



            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleTryAnotherMethod}
                style={isLoading ? {pointerEvents: 'none'}: {}}
                className="text-nextBlack hover:underline"
                href="#"
              >
                Try another method
              </a>
            </div>
            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
