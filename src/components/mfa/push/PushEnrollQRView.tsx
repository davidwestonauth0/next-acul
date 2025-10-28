// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type PushEnrollQRViewProps = {
  pushEnrollQRManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushEnrollQRView: React.FC<PushEnrollQRViewProps> = ({
  pushEnrollQRManager,
}) => {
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
                {pushEnrollQRManager.screen.data.qr_code ? (
                  <div className="">
                    <img
                      src={pushEnrollQRManager.screen.data.qr_code}
                      alt="QR Code"
                      className="mx-auto"
                    />
                  </div>
                ) : (
                  <p>Loading QR Code...</p>
                )}
              </div>

              <div className="mt-4 space-y-2"></div>
              <div style={{ textAlign: "center" }}>
                <a
                  onClick={handleTryAnotherMethod}
                  className="text-nextBlack hover:underline"
                  href="#"
                >
                  {pushEnrollQRManager.screen.texts.pickAuthenticatorText}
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
