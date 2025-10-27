// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type WebAuthnRoamingChallengeViewProps = {
  webauthnRoamingChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnRoamingChallengeView: React.FC<WebAuthnRoamingChallengeViewProps> = ({
  webauthnRoamingChallengeManager,
    }) => {
    const rememberDeviceRef = useRef<HTMLInputElement>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const texts = webauthnRoamingChallengeManager.screen.texts ?? {};

  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnRoamingChallengeManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
      e.preventDefault();
      setIsLoading(true);
      const rememberDevice = rememberDeviceRef.current?.checked ?? false;

      try {
          await webauthnRoamingChallengeManager.verify({ rememberDevice: rememberDevice });
      } catch (err) {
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
              {webauthnRoamingChallengeManager.screen.texts.title}
            </h2>
            <p>
            {texts.description ?? 'Please insert your security key and follow the browser prompts to continue.'}
            </p>
              {webauthnRoamingChallengeManager.screen?.data.webauthnType && (
                <p className="mt-1 text-sm text-gray-500">
                  (Authenticator type: {webauthnRoamingChallengeManager.screen.data.webauthnType})
                </p>
              )}
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={webauthnRoamingChallengeManager.transaction.errors} />
            <form onSubmit={handleSubmit}>
              {webauthnRoamingChallengeManager.screen.data.showRememberDevice && (
              <div className="mb-4">
                <label
                  htmlFor="rememberDevice"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  {texts.rememberMeText ?? 'Remember this device for 30 days'}
                </label>
                  <input
                    id="rememberDevice"
                    name="rememberDevice"
                    type="checkbox"
                    ref={rememberDeviceRef}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
              </div>
              )}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                {(texts.buttonText ?? 'Verify with Security Key')}
              </button>
            </form>
            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleTryAnotherMethod}
                style={isLoading ? {pointerEvents: 'none'}: {}}
                className="text-nextBlack hover:underline"
                href="#"
              >
                {texts.pickAuthenticatorText ?? 'Try Another Method'}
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
