// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";

type WebAuthnEnrollmentSuccessViewProps = {
  webauthnEnrollmentSuccessManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnEnrollmentSuccessView: React.FC<WebAuthnEnrollmentSuccessViewProps> = ({
  webauthnEnrollmentSuccessManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const texts = webauthnEnrollmentSuccessManager.screen.texts ?? {};
  const screenData = webauthnEnrollmentSuccessManager.screen.data ?? {};


  const handleContinue = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await webauthnEnrollmentSuccessManager.continue();
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">
              {texts.title ?? 'Authenticator Added!'}
            </h2>
            <p>
                `Your device "{screenData.nickname}" has been successfully added to your account.`
            </p>


            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={webauthnEnrollmentSuccessManager.transaction.errors} />
            <form onSubmit={handleContinue}>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                Continue
              </button>
            </form>


            <div className="border-t border-gray-300 my-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
