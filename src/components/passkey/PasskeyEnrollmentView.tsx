import React from "react";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";

type PasskeyEnrollmentViewProps = {
  passkeyEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PasskeyEnrollmentView: React.FC<PasskeyEnrollmentViewProps> = ({
  passkeyEnrollmentManager,
}) => {
  const handleContinue = () => {
    passkeyEnrollmentManager.continuePasskeyEnrollment();
  };

  const handleAbort = () => {
    passkeyEnrollmentManager.abortPasskeyEnrollment();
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
              errors={passkeyEnrollmentManager.transaction.errors}
            />
            <form>
              <button
                onClick={handleContinue}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Continue
              </button>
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
