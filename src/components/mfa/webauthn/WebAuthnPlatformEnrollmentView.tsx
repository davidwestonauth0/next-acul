// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type WebAuthnPlatformEnrollmentViewProps = {
  webauthnPlatformEnrollmentManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnPlatformEnrollmentView: React.FC<WebAuthnPlatformEnrollmentViewProps> = ({
  webauthnPlatformEnrollmentManager,
    }) => {
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const texts = webauthnPlatformEnrollmentManager.screen.texts ?? {};

  const handleRefuseDevice = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnPlatformEnrollmentManager.refuseEnrollmentOnThisDevice();
    } catch (err) {
      setIsLoading(false);
    }
  };

    const handleSnoozeDevice = async (): Promise<void> => {
      setIsLoading(true);
      try {
        await webauthnPlatformEnrollmentManager.snoozeEnrollment();
      } catch (err) {
        setIsLoading(false);
      }
    };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      setIsLoading(true);

      try {
          await webauthnPlatformEnrollmentManager.submitPasskeyCredential();
      } catch (error) {
        console.error('Passkey enrollment failed:', error);
//         if (error.name && error.message) { // Check if it looks like a WebAuthn error
//           await webauthnPlatformEnrollmentManager.reportBrowserError({ error: { name: error.name, message: error.message } });
//         }
      } finally {
        setIsLoading(false);
      }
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
                <a href="https://zero.westondemos.co.uk/" className="text-black mr-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                </a>
              </div>
            <h2 className="text-1xl text-center font-bold mb-6">
              {webauthnPlatformEnrollmentManager.screen.texts.title}
            </h2>
            <p>
              {texts.description ?? 'Secure your account by adding a passkey. This lets you sign in with your device’s screen lock, like fingerprint or face ID.'}
            </p>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={webauthnPlatformEnrollmentManager.transaction.errors} />
            <form onSubmit={handleSubmit}>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                {(texts.buttonText ?? 'Enroll Passkey')}
              </button>
            </form>

            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleSnoozeDevice}
                style={isLoading ? {pointerEvents: 'none'}: {}}
                className="text-nextBlack hover:underline"
                href="#"
              >
                {texts.snoozeEnrollmentButtonText ?? 'Remind Me Later'}
              </a>
            </div>

            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleRefuseDevice}
                style={isLoading ? {pointerEvents: 'none'}: {}}
                className="text-nextBlack hover:underline"
                href="#"
              >
                {texts.refuseEnrollmentButtonText ?? 'Not on This Device'}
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
