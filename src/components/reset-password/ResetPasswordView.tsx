// components/LoginView.tsx
import React from 'react';
import { ResetPasswordForm } from './ResetPasswordForm';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';
import TopBanner from "../TopBanner";

type ResetPasswordViewProps = {
  resetPasswordManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const ResetPasswordView: React.FC<ResetPasswordViewProps> = ({
  resetPasswordManager,
}) => (
    <div>
    <TopBanner />
  <div className="flex min-h-screen bg-white-100">
    <WelcomeSection />

    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex justify-center">
        <div className="w-full max-w-md">
        <div className="flex items-center">
          <a href="https://zero.westondemos.co.uk/" className="text-black mr-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </a>
        </div>
          <h2 className="text-1xl  text-center font-bold mb-6">Help Signing In</h2>
            <div className="text-sm text-gray-600 mb-6 border-l-2 border-orange-400 pl-3">
            <p className="bold mb-2"><b>Please set a new password</b></p>
            <p>You will need to use your new details next time you sign in or place an order.</p>
            </div>


          <div className="mt-4 space-y-2"></div>
          <ErrorMessage errors={resetPasswordManager.transaction.errors} />

          <ResetPasswordForm
            resetPasswordManager={resetPasswordManager}
          />

        </div>
      </div>
    </div>
  </div>
  </div>
);