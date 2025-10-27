// components/LoginView.tsx
import React, { useState } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";

type WebAuthnErrorViewProps = {
  webauthnErrorManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const WebAuthnErrorView: React.FC<WebAuthnErrorViewProps> = ({
  webauthnErrorManager,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleTryAnotherMethod = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnErrorManager.tryAnotherMethod();
    } catch (err) {
      setIsLoading(false);
    }
  };

  const handleTryAgain = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await webauthnErrorManager.tryAgain();
    } catch (err) {
    } finally {
      setIsLoading(false);
    }
  };

  const handleUsePassword = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnErrorManager.usePassword();
    } catch (err) {
      setIsLoading(false);
    }
  };

  const handleNoThanks = async (): Promise<void> => {
    setIsLoading(true);
    try {
      await webauthnErrorManager.noThanks();
    } catch (err) {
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
              {webauthnErrorManager.screen.texts.title}
            </h2>
            <p>
                {webauthnErrorManager.screen.texts.description ?? 'There was an issue with your security key or built-in authenticator.'}
            </p>
            <div className="mt-4 space-y-2"></div>
            {webauthnErrorManager.screen.data && (
              <div className="bg-red-50 p-3 rounded-md border border-red-200 text-sm text-red-700">
                <p><strong>Error Type:</strong> {webauthnErrorManager.screen.data.errorType}</p>
                <p><strong>Authenticator Type:</strong> {webauthnErrorManager.screen.data.webauthnType}</p>
              </div>
            )}

            <div className="mt-4 space-y-2"></div>
            <ErrorMessage errors={webauthnErrorManager.transaction.errors} />
            <form onSubmit={handleTryAgain}>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
              >
                {webauthnErrorManager.screen.texts.tryAgainButtonText ?? 'Try Again'}
              </button>
            </form>
            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleTryAnotherMethod}
                style={isLoading ? { pointerEvents: "none" } : {}}
                className="text-nextBlack hover:underline"
                href="#"
              >
                {webauthnErrorManager.screen.texts.tryAnotherMethodButtonText ?? 'Try Another Method'}
              </a>
            </div>

            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleUsePassword}
                style={isLoading ? { pointerEvents: "none" } : {}}
                className="text-nextBlack hover:underline"
                href="#"
              >
                {webauthnErrorManager.screen.texts.usePasswordButtonText ?? 'Use Password Instead'}
              </a>
            </div>

            <div className="mt-4 space-y-2"></div>
            <div style={{ textAlign: "center" }}>
              <a
                onClick={handleNoThanks}
                style={isLoading ? { pointerEvents: "none" } : {}}
                className="text-nextBlack hover:underline"
                href="#"
              >
                {webauthnErrorManager.screen.texts.noThanksButtonText ?? 'No Thanks / Decline'}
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
