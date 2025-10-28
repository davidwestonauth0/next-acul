// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";
import Loader from "../../Loader";

type VoiceChallengeViewProps = {
  voiceChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const VoiceChallengeView: React.FC<VoiceChallengeViewProps> = ({
  voiceChallengeManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const rememberDeviceRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);
    const code = codeRef.current?.value ?? "";
    const rememberDevice = rememberDeviceRef.current?.checked ?? false;

    try {
      await voiceChallengeManager.continue({ code, rememberDevice });
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles the resend code action
   */
  const handleResendCode = async (): Promise<void> => {
    setIsLoading(true);

    try {
      await voiceChallengeManager.resendCode();
      // Could set a success message here if needed
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles switching to SMS verification
   */
  const handleSwitchToSms = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await voiceChallengeManager.switchToSms();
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
      await voiceChallengeManager.pickPhone();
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
      await voiceChallengeManager.tryAnotherMethod();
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
                {voiceChallengeManager.screen.texts.title}
              </h2>
              <ErrorMessage errors={voiceChallengeManager.transaction.errors} />
              {isLoading && (
                <div className="flex-grow flex items-center justify-center">
                  <Loader />
                </div>
              )}
              <p>{voiceChallengeManager.screen.texts.description}</p>
              <div className="mt-4 space-y-2"></div>
              <p>Enter the OTP quoted on the voice call</p>
              <div className="mt-4 space-y-2"></div>
              {voiceChallengeManager.user.enrolledPhoneNumbers &&
                voiceChallengeManager.user.enrolledPhoneNumbers.length > 1 && (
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
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label
                    htmlFor="code"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    One time code
                  </label>
                  <input
                    type="code"
                    id="code"
                    autoFocus
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter the code"
                    required
                    ref={codeRef}
                  />
                </div>
                {voiceChallengeManager.screen.data.showRememberDevice && (
                  <div className="mb-4">
                    <label
                      htmlFor="rememberDevice"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      <input
                        id="rememberDevice"
                        name="rememberDevice"
                        type="checkbox"
                        ref={rememberDeviceRef}
                        disabled={isLoading}
                        className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
                      />
                      &nbsp;{voiceChallengeManager.screen.texts.rememberMeText}
                    </label>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
                >
                  {voiceChallengeManager.screen.texts.buttonText}
                </button>
              </form>
              <div className="mt-4 space-y-2"></div>
              <div style={{ textAlign: "center" }}>
                <a
                  onClick={handleResendCode}
                  style={isLoading ? { pointerEvents: "none" } : {}}
                  className="text-nextBlack hover:underline"
                  href="#"
                >
                  Resend code
                </a>
              </div>
              <div className="mt-4 space-y-2"></div>
              {voiceChallengeManager.screen.data.showLinkSms && (
                <div style={{ textAlign: "center" }}>
                  <a
                    onClick={handleSwitchToSms}
                    style={isLoading ? { pointerEvents: "none" } : {}}
                    className="text-nextBlack hover:underline"
                    href="#"
                  >
                    Send a text message instead
                  </a>
                </div>
              )}

              <div className="mt-4 space-y-2"></div>
              <div style={{ textAlign: "center" }}>
                <a
                  onClick={handleTryAnotherMethod}
                  style={isLoading ? { pointerEvents: "none" } : {}}
                  className="text-nextBlack hover:underline"
                  href="#"
                >
                  {voiceChallengeManager.screen.texts.pickAuthenticatorText}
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
