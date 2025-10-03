// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";

type OTPEnrollQRViewProps = {
  otpEnrollQRManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const OTPEnrollQRView: React.FC<OTPEnrollQRViewProps> = ({
  otpEnrollQRManager,
  onContinue,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    onContinue(code, false);
  };

  const handleToggleView = async () => {
    try {
      await otpEnrollQRManager.toggleView();
    } catch (error) {
      console.error("Failed to toggle view:", error);
    }
  };

  const handleTryAnotherMethod = async () => {
    await otpEnrollQRManager.tryAnotherMethod();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">
              Enroll Authenticator App
            </h2>
            <p>
              Scan the QR Code below using your preferred authenticator app and
              then enter the provided one-time code below.
            </p>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={otpEnrollQRManager.transaction.errors} />
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="qr"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Scan the QR Code
                </label>
                {otpEnrollQRManager.screen.data.qr_code ? (
                  <div className="">
                    <img
                      src={otpEnrollQRManager.screen.data.qr_code}
                      alt="QR Code"
                      className="mx-auto"
                    />
                  </div>
                ) : (
                  <p>Loading QR Code...</p>
                )}

                <div className="border-t border-gray-300 my-4" />
                <div style={{ textAlign: "center" }}>
                  <a
                    onClick={handleToggleView}
                    className="text-nextBlack hover:underline"
                    href="#"
                  >
                    Trouble Scanning
                  </a>
                </div>
              </div>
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
              <button
                type="submit"
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Continue
              </button>
            </form>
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
