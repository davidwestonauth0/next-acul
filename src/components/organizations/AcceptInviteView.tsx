// components/LoginView.tsx
import React from 'react';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';


type AcceptInviteViewProps = {
  acceptInviteManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: () => void;
};

export const AcceptInviteView: React.FC<AcceptInviteViewProps> = ({
  acceptInviteManager,
  onContinue
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">Accept Invite</h2>

      <button
        type="submit"
        className="w-full bg-nextBlack text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
        onClick={() => onContinue()}
      >
        Continue
      </button>
          <div className="border-t border-gray-300 my-4" />

          <ErrorMessage errors={acceptInviteManager.transaction.errors} />
        </div>
      </div>
    </div>
  </div>
);