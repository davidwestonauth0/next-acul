// components/LoginView.tsx
import React from 'react';
import { ResetPasswordRequestForm } from './ResetPasswordRequestForm';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';
import TopBanner from "../TopBanner";

type ResetPasswordRequestViewProps = {
  resetPasswordRequestManager: any; // Replace 'any' with proper type from your auth0-acul-js library

};

export const ResetPasswordRequestView: React.FC<ResetPasswordRequestViewProps> = ({
  resetPasswordRequestManager,
}) => (
    <div>
    <TopBanner />
    <div className="flex min-h-screen bg-white-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-1xl font-bold mb-6">{resetPasswordRequestManager.screen.texts.title}</h2>
          <p>{resetPasswordRequestManager.screen.texts.description}</p>
          <ErrorMessage errors={resetPasswordRequestManager.transaction.errors} />
        <div className="mt-4 space-y-2"></div>
          <ResetPasswordRequestForm
            resetPasswordRequestManager={resetPasswordRequestManager}
          />
<div style={{ textAlign : 'center' }}>
                  <a
                      onClick={() => resetPasswordRequestManager?.backToLogin()}
                      className="text-nextBlack hover:underline"
                      href="#"
                  >
                     {resetPasswordRequestManager.screen.texts.backToLoginLinkText}
                  </a></div>

          <div className="mt-4 space-y-2"></div>


        </div>
      </div>
    </div>
  </div>
    </div>
);