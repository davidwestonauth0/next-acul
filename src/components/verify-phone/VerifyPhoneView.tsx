// components/LoginView.tsx
import React from 'react';
import { VerifyPhoneForm } from './VerifyPhoneForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';


type VerifyPhoneViewProps = {
  verifyPhoneManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (code: string) => void;
  onBack: () => void;
  onResend: () => void;
};

export const VerifyPhoneView: React.FC<VerifyPhoneViewProps> = ({
  verifyPhoneManager,
  onContinue,
  onResend,
  onBack
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">Verify your phone number</h2>

          <VerifyPhoneForm
            onContinue={onContinue}
            onBack={onBack}
            onResend={onResend}
          />

          <div className="border-t border-gray-300 my-4" />



          <ErrorMessage errors={verifyPhoneManager.transaction.errors} />
        </div>
      </div>
    </div>
  </div>
);