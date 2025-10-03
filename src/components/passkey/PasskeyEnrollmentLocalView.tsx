import React, { useRef } from "react";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";

type PasskeyEnrollmentLocalViewProps = {
  passkeyEnrollmentLocalManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PasskeyEnrollmentLocalView: React.FC<PasskeyEnrollmentLocalViewProps> = ({
  passkeyEnrollmentLocalManager,
}) => {

  const doNotShowAgainRef = useRef<HTMLInputElement>(null);

  const handleContinue = () => {
    passkeyEnrollmentLocalManager.continuePasskeyEnrollment();
  };

  const handleAbort = () => {
      const doNotShowAgain = doNotShowAgainRef.current?.checked ?? false;
      passkeyEnrollmentLocalManager.abortPasskeyEnrollment({doNotShowAgain: doNotShowAgain})
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Enroll Passkey</h2>
            <div className="mt-4 space-y-2"></div>

            <ErrorMessage
              errors={passkeyEnrollmentLocalManager.transaction.errors}
            />
            <form>
              <button
                onClick={handleContinue}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Continue
              </button>
              <div className="mb-4">
                <label
                  htmlFor="doNotShowAgain"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Do not prompt for for this device
                </label>
                <input
                  id="doNotShowAgain"
                  name="doNotShowAgain"
                  type="checkbox"
                  ref={doNotShowAgainRef}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </div>
              <button
                onClick={handleAbort}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Cancel
              </button>
            </form>

            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
