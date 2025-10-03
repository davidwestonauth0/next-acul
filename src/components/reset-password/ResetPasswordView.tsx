// components/LoginView.tsx
import React from 'react';
import { ResetPasswordForm } from './ResetPasswordForm';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';

type ResetPasswordViewProps = {
  resetPasswordManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (resetPassword: string, reenterPassword: string, captcha: string) => void;
};

export const ResetPasswordView: React.FC<ResetPasswordViewProps> = ({
  resetPasswordManager,
  onContinue,
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">Reset your password</h2>
          <p>Please provide your new password.</p>
          <div className="mt-4 space-y-2"></div>
          <ErrorMessage errors={resetPasswordManager.transaction.errors} />

          <ResetPasswordForm
            onContinue={onContinue}
            isCaptchaAvailable={resetPasswordManager.screen.isCaptchaAvailable}
            captchaImage={resetPasswordManager.screen.captchaImage}
          />

                              <div className="mt-4 space-y-2">
                              <div className="border-t border-gray-300 my-4" />
                              </div>


        </div>
      </div>
    </div>
  </div>
);