// components/LoginView.tsx
import React from 'react';
import { LoginEmailPasswordlessForm } from './LoginEmailPasswordlessForm';
// import { PasskeyButton } from './PasskeyButton';
import { ErrorMessage } from '../ErrorMessage';
import { WelcomeSection } from '../WelcomeSection';


type LoginEmailPasswordlessViewProps = {
  loginPasswordlessEmailManager: any; // Replace 'any' with proper type from your auth0-acul-js library
};

export const LoginEmailPasswordlessView: React.FC<LoginEmailPasswordlessViewProps> = ({
  loginPasswordlessEmailManager
}) => (
  <div className="flex min-h-screen bg-gray-100">
    <WelcomeSection />
    
    <div className="w-full md:w-1/2 flex flex-col p-8">
      <div className="flex-grow flex items-center justify-center">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6">{loginPasswordlessEmailManager.screen.texts.title}</h2>
          <p>{loginPasswordlessEmailManager.screen.texts.description}</p>
          <div className="mt-4 space-y-2"></div>
          <ErrorMessage errors={loginPasswordlessEmailManager.transaction.errors} />

          <LoginEmailPasswordlessForm
            loginPasswordlessEmailManager={loginPasswordlessEmailManager}
          />
                    <form method='post' data-form-secondary='true'>
                      <input type='hidden' name='state' value={loginPasswordlessEmailManager.transaction.state}></input>
                      <input type='hidden' name='connection' value='Username-Password-Authentication'></input>
                      <a className="text-nextBlack hover:underline">
                      <button type='submit' id='switchConnectionButton' data-action-button-secondary='true'>
                          Login with your password
                      </button>
                      </a>
                   </form>

        </div>
      </div>
    </div>
  </div>
);