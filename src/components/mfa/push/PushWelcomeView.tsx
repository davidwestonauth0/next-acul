// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";

type PushWelcomeViewProps = {
  pushWelcomeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const PushWelcomeView: React.FC<PushWelcomeViewProps> = ({
  pushWelcomeManager,
}) => {
  const handleTryAnotherMethod = async () => {
    await pushWelcomeManager.pickAuthenticator();
  };

  const handleContinue = async () => {
    await pushWelcomeManager.enroll();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">Download the Pulse App</h2>
            <p>Download the pulse app to continue</p>
            <ErrorMessage errors={pushWelcomeManager.transaction.errors} />
            <div className="mt-4 space-y-2"></div>
            <button
              type="submit"
              className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              onClick={() => handleContinue()}
            >
              Continue
            </button>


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
