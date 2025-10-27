// components/LoginView.tsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type PushChallengeViewProps = {
  pushChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushChallengeView: React.FC<PushChallengeViewProps> = ({
  pushChallengeManager,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const pollInterval: React.MutableRefObject<number> = useRef(0);
  const { deviceName, showRememberDevice } =
    pushChallengeManager.screen.data || {};

  // Initialize form values from untrustedData
  useEffect(() => {
    // Use untrustedData to prepopulate form fields if available
    const savedFormData = pushChallengeManager.untrustedData.submittedFormData;
    if (savedFormData?.rememberDevice !== undefined) {
      setRememberDevice(savedFormData.rememberDevice);
    }
  }, []);

  const startPolling = useCallback(async () => {
    pushChallengeManager.continue({ rememberDevice });
  }, [pushChallengeManager, rememberDevice]);

  useEffect(() => {
    clearInterval(pollInterval.current);
    pollInterval.current = setInterval(startPolling, 5000);

    return () => {
      clearInterval(pollInterval.current);
    };
  }, [startPolling]);

  const handleResend = async () => {
    setIsLoading(true);
    try {
      await pushChallengeManager.resendPushNotification({ rememberDevice });
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEnterCodeManually = async () => {
    setIsLoading(true);
    try {
      await pushChallengeManager.enterCodeManually({ rememberDevice });
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryAnotherMethod = async () => {
    setIsLoading(true);
    try {
      await pushChallengeManager.tryAnotherMethod({ rememberDevice });
    } catch (err) {
      console.log(err);
    } finally {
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
                <a href="https://zero.westondemos.co.uk/" className="text-black mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </a>
              </div>
            <h2 className="text-1xl text-center font-bold mb-6">
              {pushChallengeManager.screen.texts.title}
            </h2>
            <p className="mt-2 text-left text-sm text-gray-600">
              {pushChallengeManager.screen.texts.description}
            </p>
            <p>{deviceName}</p>

            <div className="border-t border-gray-300 my-4" />

            <ErrorMessage errors={pushChallengeManager.transaction.errors} />

            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500" />
            </div>
            <div className="mt-4 space-y-2"></div>
            <p className="text-center text-sm text-gray-500">
              Approve the request in the Pulse App
            </p>

            {showRememberDevice && (
              <div className="flex items-center flex-start">
                <input
                  id="rememberDevice"
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label
                  htmlFor="rememberDevice"
                  className="ml-2 block text-sm text-left text-gray-700"
                >
                  Remember this device?
                </label>
              </div>
            )}

            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleResend}
                className="text-nextBlack hover:underline"
                style={isLoading ? {pointerEvents: 'none'}: {}}
                href="#"
              >
                Resend Notification
              </a>
            </div>
            <div className="mt-4 space-y-2"></div>

            <button
              onClick={handleEnterCodeManually}
              disabled={isLoading}
              className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
            >
              Enter code instead
            </button>

            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleTryAnotherMethod}
                className="text-nextBlack hover:underline"
                style={isLoading ? {pointerEvents: 'none'}: {}}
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
    </div>
  );
};
