// components/LoginView.tsx
import React from "react";
import { LoginPasswordForm } from "./LoginPasswordForm";
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from "../ErrorMessage";
import { AuthLinks } from "../AuthLinks";
import { WelcomeSection } from "../WelcomeSection";

type LoginPasswordViewProps = {
  loginPasswordManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginPasswordView: React.FC<LoginPasswordViewProps> = ({
  loginPasswordManager,
}) => {

  const handleSocialLogin = async (connection: string) => {
    try {
      await loginPasswordManager.socialLogin({ connection, ["ulp-test"]: "test" });
    } catch (error) {
      console.log("Social login failed. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-bold mb-6">{loginPasswordManager.screen.texts.title}</h2>

            {loginPasswordManager.screen.data.inviter && (
              <div style={{ textAlign: "left" }}>
                <p>
                  {loginPasswordManager.screen.texts.invitationDescription}
                  <br />
                </p>
              </div>
            )}
            <ErrorMessage errors={loginPasswordManager.transaction.errors} />
            <div className="mt-4 space-y-2"></div>
            <LoginPasswordForm
              loginPasswordManager={loginPasswordManager}
            />

            {loginPasswordManager.screen.links && (
              <AuthLinks
                resetPasswordLink={
                  loginPasswordManager.screen.resetPasswordLink
                }
              />
            )}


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
  );
};
