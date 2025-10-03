// components/LoginView.tsx
import React from 'react';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';

type ResetPasswordErrorViewProps = {
  resetPasswordErrorManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const ResetPasswordErrorView: React.FC<ResetPasswordErrorViewProps> = ({
  resetPasswordErrorManager,
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">Your password has failed</h2>
          <p>Your password change has not been successful</p>

          <ErrorMessage errors={resetPasswordErrorManager.transaction.errors} />

          <div className="border-t border-gray-300 my-4" />
                  <a
                      href={resetPasswordErrorManager.screen.links.back_to_app}
                      className="text-nextBlack hover:underline"
                  >
                      Back to Application
                  </a>

          <div className="mt-4 space-y-2">
          <div className="border-t border-gray-300 my-4" />
          </div>


        </div>
      </div>
    </div>
  </div>
);