// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";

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
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Enroll Pulse App</h2>
            <p>Scan the QR Code below using your Pulse App.</p>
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
