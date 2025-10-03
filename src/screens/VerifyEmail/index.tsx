import React, { useState } from "react";
import VerifyEmailInstance from "@auth0/auth0-acul-js/email-identifier-challenge";
import { VerifyEmailView } from '../../components/verify-email/VerifyEmailView';

const Login: React.FC = () => {
  const [verifyEmailManager] = useState(() => new VerifyEmailInstance());
  console.log(verifyEmailManager);
  //const screenData = loginPasswordManager.screen.getScreenData()


  const handleContinue = (code: string) => {
   verifyEmailManager.submitEmailChallenge({code})
  };

    const handleResend = () => {
     verifyEmailManager.resendCode()
    };

    const handleBack = () => {
     verifyEmailManager.returnToPrevious()
    };

//   const handleSocialConnectionLogin = (connectionName: string) => {
//     loginPasswordManager.socialLogin({ connection: connectionName });
//   };

//   const handlePasskeyLogin = () => {
//     loginPasswordManager.passkeyLogin()
//   };

  return (
    <VerifyEmailView
      verifyEmailManager={verifyEmailManager}
      onContinue={handleContinue}
      onResend={handleResend}
      onBack={handleBack}
    />
  );
};

export default Login;