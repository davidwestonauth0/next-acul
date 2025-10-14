// components/LoginView.tsx
import React from "react";
import { ErrorMessage } from "../ErrorMessage";
import { WelcomeSection } from "../WelcomeSection";

type ResetPasswordEmailViewProps = {
  resetPasswordEmailManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const ResetPasswordEmailView: React.FC<ResetPasswordEmailViewProps> = ({
  resetPasswordEmailManager,
}) => (
  <div className="flex min-h-screen bg-white-100">
    <WelcomeSection />

    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">{resetPasswordEmailManager.screen.texts.title}</h2>
          <p>
            {resetPasswordEmailManager.screen.texts.usernameDescription}
          </p>
          <div className="mt-4 space-y-2"></div>
          <div style={{ textAlign: "center" }}>
            <a
              onClick={() => resetPasswordEmailManager?.resendEmail()}
              href="#"
              className="text-nextBlack hover:underline"
            >
               {resetPasswordEmailManager.screen.texts.resendLinkText}
            </a>
          </div>
          <ErrorMessage errors={resetPasswordEmailManager.transaction.errors} />
          <div className="mt-4 space-y-2">
          </div>
        </div>
      </div>
    </div>
  </div>
);
