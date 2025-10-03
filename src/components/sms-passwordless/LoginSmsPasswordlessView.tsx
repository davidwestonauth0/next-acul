// components/LoginView.tsx
import React from 'react';
import { LoginSmsPasswordlessForm } from './LoginSmsPasswordlessForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from '../ErrorMessage';
import { AuthLinks } from '../AuthLinks';
import { WelcomeSection } from '../WelcomeSection';


type LoginSmsPasswordlessViewProps = {
  loginPasswordlessSmsManager: any; // Replace 'any' with proper type from your auth0-acul-js library
  onContinue: (username: string, otp: string, captcha: string) => void;
  onResend: () => void;
};

export const LoginSmsPasswordlessView: React.FC<LoginSmsPasswordlessViewProps> = ({
  loginPasswordlessSmsManager,
  onContinue,
  onResend
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">Log in</h2>

          <LoginSmsPasswordlessForm
            onContinue={onContinue}
            onResend={onResend}
            username={loginPasswordlessSmsManager.screen.data.username}
            editLink={loginPasswordlessSmsManager.screen.editIdentifierLink}
            isCaptchaAvailable={loginPasswordlessSmsManager.screen.isCaptchaAvailable}
            captchaImage={loginPasswordlessSmsManager.screen.captchaImage}
          />

          <div className="border-t border-gray-300 my-4" />


          <div className="mt-4 space-y-2">
            
          </div>

          <form method='post' data-form-secondary='true'>
            <input type='hidden' name='state' value={loginPasswordlessSmsManager.transaction.state}></input>
            <input type='hidden' name='connection' value='WithUsername'></input>
            <a className="text-nextBlack hover:underline">
            <button type='submit' id='switchConnectionButton' data-action-button-secondary='true'>
                Login with your password
            </button>
            </a>
         </form>


          {loginPasswordlessSmsManager.screen.links && (
            <AuthLinks
              resetPasswordLink={loginPasswordlessSmsManager.screen.resetPasswordLink}
            />
          )}

          <ErrorMessage errors={loginPasswordlessSmsManager.transaction.errors} />
        </div>
      </div>
    </div>
  </div>
);