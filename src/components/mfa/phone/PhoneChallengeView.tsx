// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import { type ContinueOptions } from "@auth0/auth0-acul-js/mfa-phone-challenge";
import TopBanner from "../../TopBanner";
import Loader from "../../Loader";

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
  const handleContinue = async (type: ContinueOptions["type"]) => {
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
                {phoneChallengeManager.screen.texts.title}
              </h2>
            <p>{phoneChallengeManager.screen.texts.description}</p>
            {isLoading && (
              <div className="flex-grow flex items-center justify-center">
                <Loader />
              </div>
            )}
              <ErrorMessage errors={phoneChallengeManager.transaction.errors} />
              <div className="mt-4 space-y-2"></div>
              {phoneChallengeManager.user.enrolledPhoneNumbers &&
                phoneChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
                  <div style={{ textAlign: "left" }}>
                    <a
                      onClick={handlePickPhone}
                      style={isLoading ? { pointerEvents: "none" } : {}}
                      className="text-nextBlack hover:underline"
                      href="#"
                    >
                      Use a different phone number
                    </a>
                  </div>
                )}
              <div className="mt-4 space-y-2"></div>

              <button
                onClick={() => handleContinue("voice")}
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Receive code via a Voice call
              </button>
              <div className="mt-4 space-y-2"></div>

              <button
                onClick={() => handleContinue("sms")}
                disabled={isLoading}
                className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
              >
                Receive code via a Voice call
              </button>
              <div className="mt-4 space-y-2"></div>

              <div className="mt-4 space-y-2"></div>
              <div style={{ textAlign: "center" }}>
                <a
                  onClick={handleTryAnotherMethod}
                  style={isLoading ? { pointerEvents: "none" } : {}}
                  className="text-nextBlack hover:underline"
                  href="#"
                >
                  {phoneChallengeManager.screen.texts.pickAuthenticatorText}
                </a>
              </div>
              <div className="border-t border-gray-300 my-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
