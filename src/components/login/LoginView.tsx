// components/LoginView.tsx
import React, { useEffect } from "react";
import { LoginForm } from "./LoginForm";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";
import TopBanner from "../TopBanner";
import { AuthLinks } from "../AuthLinks";
import "../../styles/mixins.scss";

type LoginViewProps = {
  loginIdManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginView: React.FC<LoginViewProps> = ({
  loginIdManager,
}) => {
  const handleSocialLogin = async (connection: string) => {
    try {
      await loginIdManager.socialLogin({ connection, ["ulp-test"]: "test" });
    } catch (error) {
      console.log("Social login failed. Please try again.");
    }
  };


    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
     if (urlParams.get('email_override')) {
        loginIdManager.login({username: urlParams.get('email_override'), captcha: ""})
      }
    }, []);

  return (
    <div>
    <TopBanner />
    <div className="flex min-h-screen bg-white-100">

      <WelcomeSection />

      <div className="w-full md:w-1/2 flex flex-col p-8">
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-1xl text-center font-bold mb-6">
              {loginIdManager.screen.texts.title}
            </h2>

            <h2 className="text-1xl text-center font-bold mb-6">
              Existing Customers
            </h2>

            <ErrorMessage errors={loginIdManager.transaction.errors} />

            <LoginForm
              loginIdManager={loginIdManager}
            />
            {loginIdManager.screen.links && (
              <AuthLinks
                resetPasswordLink={loginIdManager.screen.resetPasswordLink}
              />
            )}

            <h2 className="text-1xl text-center font-bold mb-6">
              New Customers
            </h2>

            <div className="mt-4 space-y-2">
              <a href={loginIdManager.screen.signupLink}>
                <button className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300">
                  {loginIdManager.screen.texts.signupActionLinkText}
                </button>
              </a>
            </div>


            {loginIdManager.transaction.alternateConnections &&
              loginIdManager.transaction.alternateConnections.length > 0 && (
                <div className="mt-6">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white text-gray-500">
                        {loginIdManager.screen.texts.separatorText}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {loginIdManager.transaction.alternateConnections.map(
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
