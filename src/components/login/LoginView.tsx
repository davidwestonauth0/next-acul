// components/LoginView.tsx
import React, { useEffect } from "react";
import { LoginForm } from "./LoginForm";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";
import TopBanner from "../TopBanner";

import "../../styles/mixins.scss";

type LoginViewProps = {
  loginIdManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginView: React.FC<LoginViewProps> = ({ loginIdManager }) => {
  const handleSocialLogin = async (connection: string) => {
    try {
      await loginIdManager.federatedLogin({ connection, ["ulp-test"]: "test" });
    } catch (error) {
      console.log(error);
      console.log("Social login failed. Please try again.");
    }
  };

  useEffect(() => {
    loginIdManager.registerPasskeyAutofill("email");
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("email_override")) {
      loginIdManager.login({
        username: urlParams.get("email_override"),
        captcha: "",
      });
    } else if (localStorage.getItem("sendOtp")) {
      loginIdManager.login({
        username: localStorage.getItem("sendOtp"),
        captcha: "",
      });
    }
  }, []);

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
                {loginIdManager.screen.texts.title}
              </h2>

              <h2 className="text-1=1xl text-center font-bold mb-6">
                Existing Customers
              </h2>

              <ErrorMessage errors={loginIdManager.transaction.errors} />

              <LoginForm loginIdManager={loginIdManager} />

              <h2 className="text-1xl text-center font-bold mb-6">
                New Customers
              </h2>

              <div className="mt-4 space-y-2">
                <a href={loginIdManager.screen.signupLink}>
                  <button className="w-full bg-nextBlack uppercase text-white py-2 px-4 rounded-md transition duration-300">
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
                            className="w-full bg-white text-blue py-2 px-4 border border-gray-300 rounded-md transition duration-300"
                          >
                            {connection.options.displayName}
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
