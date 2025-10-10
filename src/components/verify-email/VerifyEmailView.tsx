// components/LoginView.tsx
import React from 'react';
import { VerifyEmailForm } from './VerifyEmailForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';


type VerifyEmailViewProps = {
  verifyEmailManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const VerifyEmailView: React.FC<VerifyEmailViewProps> = ({
  verifyEmailManager
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">{verifyEmailManager.screen.texts.title}</h2>
          <p>{verifyEmailManager.screen.texts.emailDescription}</p>
            <ErrorMessage errors={verifyEmailManager.transaction.errors} />
            <div className="mt-4 space-y-2"></div>
          <VerifyEmailForm
            verifyEmailManager={verifyEmailManager}
          />



        </div>
      </div>
    </div>
  </div>
);