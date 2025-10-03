// components/LoginView.tsx
import React, { useEffect } from "react";
import { SignupForm } from "./SignupForm";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";

type SignupViewProps = {
  signupIdManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const SignupView: React.FC<SignupViewProps> = ({
  signupIdManager,
}) => {

  const handleSocialLogin = (connectionName: string) => {
    signupIdManager.socialSignup({ connection: connectionName });
  };

  useEffect(() => {
      const urlParams = new URLSearchParams(window.location.search);
   if (urlParams.get('email_override')) {
        console.log("sdfsdf");
      signupIdManager.signup({email: urlParams.get('email_override'), captcha: ""})
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <WelcomeSection />
          <div className="w-full md:w-1/2 flex flex-col p-8">
            <div className="flex-grow flex items-center justify-center">
              <div className="w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6">
                  {signupIdManager.screen.texts.title}
                </h2>
                <p>{signupIdManager.screen.texts.description}</p>
                <div className="mt-4 space-y-2"></div>
                <ErrorMessage errors={signupIdManager.transaction.errors} />

                <SignupForm
                  signupIdManager={signupIdManager}
                />

                <div className="border-t border-gray-300 my-4" />

                <div className="mt-4 space-y-2">
                  <a href={signupIdManager.screen.loginLink}>
                    <button className="btn info">{signupIdManager.screen.texts.loginActionText} {signupIdManager.screen.texts.loginActionLinkText}</button>
                  </a>
                </div>

                <div>


                  {signupIdManager.transaction.alternateConnections &&
                    signupIdManager.transaction.alternateConnections.length >
                      0 && (
                      <div className="mt-6">
                        <div className="relative">
                          <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300" />
                          </div>
                          <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">
                              Or continue with
                            </span>
                          </div>
                        </div>

                        <div className="mt-6 grid gap-3">
                          {signupIdManager.transaction.alternateConnections.map(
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
