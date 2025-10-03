// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";

type RecoveryCodeEnrollmentViewProps = {
  recoveryCodeEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: () => void;
};

export const RecoveryCodeEnrollmentView: React.FC<
  RecoveryCodeEnrollmentViewProps
> = ({ recoveryCodeEnrollmentManager, onContinue }) => {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Your Recovery code</h2>

            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={recoveryCodeEnrollmentManager.transaction.errors} />
            <div className="mb-4">
              <p>
                Please save this recovery code in a safe place:
              </p>
              <div className="mt-4 space-y-2"></div>
              <p className="mb-6 text-center font-mono text-lg bg-gray-100 p-3 rounded">
                {recoveryCodeEnrollmentManager.screen?.data?.textCode ??
                  "******-******"}
              </p>

              <div className="mt-4 space-y-2"></div>

              <button
                onClick={onContinue}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                I have saved the code
              </button>
            </div>

            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
