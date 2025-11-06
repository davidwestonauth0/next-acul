// components/LoginView.tsx
import React, { useEffect, useRef, useCallback } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type PushEnrollQRViewProps = {
  pushEnrollQRManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushEnrollQRView: React.FC<PushEnrollQRViewProps> = ({
  pushEnrollQRManager,
}) => {

  const pollInterval: React.MutableRefObject<number> = useRef(0);

  const startPolling = useCallback(async () => {
        let continueForm: HTMLFormElement = document.getElementById('continueForm') as HTMLFormElement;
        console.log(continueForm)
        continueForm.submit();
  }, [pushEnrollQRManager]);

  useEffect(() => {
    clearInterval(pollInterval.current);
    pollInterval.current = setInterval(startPolling, 5000);

    return () => {
      clearInterval(pollInterval.current);
    };
  }, [startPolling]);

  const handleTryAnotherMethod = async () => {
    await pushEnrollQRManager.pickAuthenticator();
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
                {pushEnrollQRManager.screen.texts.title}
              </h2>
              <p>{pushEnrollQRManager.screen.texts.description}</p>
              <div className="mt-4 space-y-2"></div>
              <ErrorMessage errors={pushEnrollQRManager.transaction.errors} />
              <div className="mb-4">
                <label
                  htmlFor="qr"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Scan the QR Code
                </label>
                {pushEnrollQRManager.screen.data.qrCode ? (
                  <div className="">
                    <img
                      src={pushEnrollQRManager.screen.data.qrCode}
                      alt="QR Code"
                      className="mx-auto"
                    />
                  </div>
                ) : (
                  <p>Loading QR Code...</p>
                )}
              </div>

              <form method="POST" action="#continueForm" id="continueForm">
                  <input type="hidden" name="state" value={pushEnrollQRManager.transaction.state} />
              </form>

              <div className="mt-4 space-y-2"></div>
              <div>
                <a
                  onClick={handleTryAnotherMethod}
                  className="text-nextBlack text-sm font-bold text-left hover:underline"
                  href="#"
                >
                  {pushEnrollQRManager.screen.texts.pickAuthenticatorText}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
