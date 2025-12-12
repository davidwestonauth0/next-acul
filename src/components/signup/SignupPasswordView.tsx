// components/LoginView.tsx
import React from 'react';
import { SignupPasswordForm } from './SignupPasswordForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';
import TopBanner from "../TopBanner";

type SignupPasswordViewProps = {
  signupPasswordManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const SignupPasswordView: React.FC<SignupPasswordViewProps> = ({
  signupPasswordManager,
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
                    {signupPasswordManager.transaction.hasErrors === true && (

        <h2 className="text-1xl text-center font-bold mb-6">
          {signupPasswordManager.screen.texts.title}
        </h2>
        )}
{signupPasswordManager.transaction.hasErrors === true && (
            <div style={{ textAlign : 'left' }}>
                              <p>
                              If you already have an account
                              <a className="text-nextBlack hover:underline" href={signupPasswordManager.screen.links.login}
                              > <u><b>login.</b></u></a> Otherwise signup below.
                              <br/><br/>
                              </p>
          </div>
          )}

            <ErrorMessage errors={signupPasswordManager.transaction.errors} />
            {signupPasswordManager.screen.data.inviter && (
              <div style={{ textAlign: "left" }}>
                <p>
                  {signupPasswordManager.screen.texts.invitationDescription}
                  <br />
                </p>
              </div>
            )}


          <SignupPasswordForm
            signupPasswordManager={signupPasswordManager}
          />


        </div>
      </div>
    </div>

  </div>
  </div>
);