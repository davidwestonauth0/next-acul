import React from "react";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";
import PasskeyGuide from "./PasskeyGuide";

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
    <div>
      <div className="flex flex-col md:flex-row min-h-screen">
        {/* Left Panel: 40% Width */}
        <WelcomeSection
        />

        {/* Right Panel: 60% Width */}
        <div className="w-full md:w-3/5 flex flex-col justify-center bg-white">

          {/* Content Container */}
          <div className="w-full max-w-[590px] px-8 md:px-0 md:pl-24">

            {/* 1. Instruction Text */}
            <p className="block font-bold mb-6 text-[0.95rem] text-[#484848]">
              Create a Passkey to make it even easier to login next time
            </p>

                    <PasskeyGuide

                    />

            {passkeyEnrollmentManager.transaction.hasErrors && (
                  <ErrorMessage
                    errors={passkeyEnrollmentManager.transaction.errors}
                  />
                )}
            <div className="mt-4 space-y-2"></div>

              <button
                            type="submit"
                            onClick={handleContinue}
                            className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
              >
                Enrol Passkey
              </button>
              <div className="mt-4 space-y-2"></div>
              <button
                onClick={handleAbort}
              >
                Skip
              </button>

          </div>
        </div>
      </div>
    </div>
  );
};
