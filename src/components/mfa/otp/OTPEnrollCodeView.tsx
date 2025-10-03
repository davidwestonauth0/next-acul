// components/LoginView.tsx
import React, { useRef } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";

type OTPEnrollCodeViewProps = {
  otpEnrollCodeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string, rememberDevice: boolean) => void;
};

export const OTPEnrollCodeView: React.FC<OTPEnrollCodeViewProps> = ({
  otpEnrollCodeManager,
  onContinue,
}) => {
  const codeRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = codeRef.current?.value ?? "";
    onContinue(code, false);
  };

  const handleTryAnotherMethod = async () => {
    await otpEnrollCodeManager.tryAnotherMethod();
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
            <p>Enter the OTP from your authenticator app</p>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={otpEnrollCodeManager.transaction.errors} />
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
