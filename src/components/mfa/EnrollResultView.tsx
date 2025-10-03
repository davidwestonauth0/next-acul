// components/LoginView.tsx
import React from 'react';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';


type EnrollResultViewProps = {
  enrollResultManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const EnrollResultView: React.FC<EnrollResultViewProps> = ({
  enrollResultManager

}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">2FA Factor Successfully Enrolled</h2>
           <p>Your 2FA factor has been successfully enrolled</p>

          <div className="border-t border-gray-300 my-4" />

          <ErrorMessage errors={enrollResultManager.transaction.errors} />
        </div>
      </div>
    </div>
  </div>
);