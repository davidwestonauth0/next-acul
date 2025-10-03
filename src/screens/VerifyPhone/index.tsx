import React, { useState } from "react";
import VerifyPhoneInstance from "@auth0/auth0-acul-js/phone-identifier-challenge";
import { VerifyPhoneView } from '../../components/verify-phone/VerifyPhoneView';

const Login: React.FC = () => {
  const [verifyPhoneManager] = useState(() => new VerifyPhoneInstance());
  console.log(verifyPhoneManager);

  const handleContinue = (code: string) => {
   verifyPhoneManager.submitPhoneChallenge({code})
  };

    const handleResend = () => {
     verifyPhoneManager.resendCode()
    };

    const handleBack = () => {
     verifyPhoneManager.returnToPrevious()
    };

//   const handleSocialConnectionLogin = (connectionName: string) => {
//     loginPasswordManager.socialLogin({ connection: connectionName });
//   };

//   const handlePasskeyLogin = () => {
//     loginPasswordManager.passkeyLogin()
//   };

  return (
    <VerifyPhoneView
      verifyPhoneManager={verifyPhoneManager}
      onContinue={handleContinue}
      onResend={handleResend}
      onBack={handleBack}
    />
  );
};

export default Login;