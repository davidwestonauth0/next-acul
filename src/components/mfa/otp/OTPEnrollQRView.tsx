// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type OTPEnrollQRViewProps = {
  otpEnrollQRManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const OTPEnrollQRView: React.FC<OTPEnrollQRViewProps> = ({
  otpEnrollQRManager,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    otpEnrollQRManager.continue({ code });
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
                {otpEnrollQRManager.screen.texts.title}
              </h2>
              <p>{otpEnrollQRManager.screen.texts.description}</p>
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
                    {otpEnrollQRManager.screen.texts.placeholder}
                  </label>
                  <input
                    type="code"
                    id="code"
                    autoFocus
                    className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
                    required
                    ref={codeRef}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
                >
                  {otpEnrollQRManager.screen.texts.buttonText}
                </button>
              </form>
              <div className="mt-4 space-y-2"></div>
              <div style={{ textAlign: "center" }}>
                <a
                  onClick={handleTryAnotherMethod}
                  className="text-nextBlack hover:underline"
                  href="#"
                >
                  {otpEnrollQRManager.screen.texts.pickAuthenticatorText}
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
