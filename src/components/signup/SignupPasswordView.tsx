// components/LoginView.tsx
import React from 'react';
import { SignupPasswordForm } from './SignupPasswordForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';


type SignupPasswordViewProps = {
  signupPasswordManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const SignupPasswordView: React.FC<SignupPasswordViewProps> = ({
  signupPasswordManager,
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">{signupPasswordManager.screen.texts.title}</h2>
          <p>{signupPasswordManager.screen.texts.description}</p>
            <div style={{ textAlign : 'left' }}>
                              <p>
                              If you already have an account
                              <a className="text-nextBlack hover:underline" href={signupPasswordManager.screen.links.login}
                              > login.</a> Otherwise signup below.
                              <br/><br/>
                              </p>
          </div>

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

          <div className="border-t border-gray-300 my-4" />


        </div>
      </div>
    </div>
  </div>
);