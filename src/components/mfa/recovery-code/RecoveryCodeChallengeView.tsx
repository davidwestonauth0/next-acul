// components/LoginView.tsx
import React, { useRef, useState } from "react";
import { ErrorMessage } from "../../ErrorMessage";
import { WelcomeSection } from "../../WelcomeSection";
import TopBanner from "../../TopBanner";
import Loader from "../../Loader";

type RecoveryCodeChallengeViewProps = {
  recoveryCodeChallengeManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const RecoveryCodeChallengeView: React.FC<
  RecoveryCodeChallengeViewProps
> = ({ recoveryCodeChallengeManager }) => {
  const codeRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true)
    const code = codeRef.current?.value ?? "";
    recoveryCodeChallengeManager.continue({ code: code });
  };

  const handleTryAnotherMethod = async () => {
    setIsLoading(true);
    await recoveryCodeChallengeManager.tryAnotherMethod();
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
                <a
                  href="https://zero.westondemos.co.uk/"
                  className="text-black mr-4"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 19l-7-7m0 0l7-7m-7 7h18"
                    />
                  </svg>
                </a>
              </div>
              <h2 className="text-1xl text-center font-bold mb-6">
                {recoveryCodeChallengeManager.screen.texts.title}
              </h2>
              <p>{recoveryCodeChallengeManager.screen.texts.description}</p>
              <div className="mt-4 space-y-2"></div>
              <ErrorMessage
                errors={recoveryCodeChallengeManager.transaction.errors}
              />
                {isLoading && (
                  <div className="flex-grow flex items-center justify-center">
                    <Loader />
                  </div>
                )}
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label
                    htmlFor="code"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {recoveryCodeChallengeManager.screen.texts.placeholder}
                  </label>
                  <input
                    type="code"
                    id="code"
                    autoFocus
                    className="h-4 w-4 text-black-600 focus:ring-black-500 border-gray-300 rounded"
                    required
                    disabled={isLoading}
                    ref={codeRef}
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300"
                >
                  {recoveryCodeChallengeManager.screen.texts.description}
                </button>
              </form>

              <div className="mt-4 space-y-2"></div>
              <div style={{ textAlign: "center" }}>
                <a
                  onClick={handleTryAnotherMethod}
                  className="text-nextBlack hover:underline"
                  href="#"
                >
                  {recoveryCodeChallengeManager.screen.texts.pickAuthenticatorText}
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
