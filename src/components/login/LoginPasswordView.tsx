// components/LoginView.tsx
import React from "react";
import { LoginPasswordForm } from "./LoginPasswordForm";
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";
import TopBanner from "../TopBanner";

type LoginPasswordViewProps = {
  loginPasswordManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginPasswordView: React.FC<LoginPasswordViewProps> = ({
  loginPasswordManager,
}) => {
  const handleSocialLogin = async (connection: string) => {
    try {
      await loginPasswordManager.federatedLogin({
        connection,
        ["ulp-test"]: "test",
      });
    } catch (error) {
      console.log("Social login failed. Please try again.");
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
                {loginPasswordManager.screen.texts.title}
              </h2>

              <h2 className="text-1=1xl text-center font-bold mb-6">
                Existing Customers
              </h2>

              <ErrorMessage errors={loginPasswordManager.transaction.errors} />
              <div className="mt-4 space-y-2"></div>
              <LoginPasswordForm loginPasswordManager={loginPasswordManager} />

              <h2 className="text-1xl text-center font-bold mb-6">
                New Customers
              </h2>

              <div className="mt-4 space-y-2">
                <a href={loginPasswordManager.screen.signupLink}>
                  <button className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300">
                    {loginPasswordManager.screen.texts.signupActionLinkText}
                  </button>
                </a>
              </div>

              {loginPasswordManager.transaction.alternateConnections &&
                loginPasswordManager.transaction.alternateConnections.length >
                  0 && (
                  <div className="mt-6">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300" />
                      </div>
                      <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-white text-gray-500">
                          {loginPasswordManager.screen.texts.separatorText}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-3">
                      {loginPasswordManager.transaction.alternateConnections.map(
                        (connection: any) => (
                          <button
                            key={connection.name}
                            onClick={() => handleSocialLogin(connection.name)}
                            className="w-full bg-white text-blue py-2 px-4 border border-gray-300 rounded-md hover:bg-blue-700 transition duration-300"
                          >
                            {connection.name}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
