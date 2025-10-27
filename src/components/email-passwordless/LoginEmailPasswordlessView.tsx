// components/LoginView.tsx
import React from "react";
import { LoginEmailPasswordlessForm } from "./LoginEmailPasswordlessForm";
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";
import TopBanner from "../TopBanner";

type LoginEmailPasswordlessViewProps = {
  loginPasswordlessEmailManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginEmailPasswordlessView: React.FC<
  LoginEmailPasswordlessViewProps
> = ({ loginPasswordlessEmailManager }) => (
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
            <h2 className="text-1xl  text-center font-bold mb-6">Sign In</h2>
            <div className="w-full p-4 max-w-md bg-gray-100 mb-2">
              <p className="bold uppercase mb-2">
                <b>THANK YOU</b>
              </p>
              <p>
                We've sent a one time passcode to your mobile and to your email
                address.
              </p>
              <div className="mt-4 space-y-2"></div>
              <p>
                Please check your inbox or text messages and{" "}
                <b>enter the code within 30 minutes.</b>
              </p>
            </div>
            <div className="mt-4 space-y-2"></div>
            <ErrorMessage
              errors={loginPasswordlessEmailManager.transaction.errors}
            />
            <LoginEmailPasswordlessForm
              loginPasswordlessEmailManager={loginPasswordlessEmailManager}
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);
