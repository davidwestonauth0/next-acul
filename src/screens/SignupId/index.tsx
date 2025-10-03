import React, { useState } from "react";
import SignupIdInstance from "@auth0/auth0-acul-js/signup-id";
import { SignupView } from '../../components/signup/SignupView';

const Login: React.FC = () => {
  const [signupIdManager] = useState(() => new SignupIdInstance());
    console.log(signupIdManager);
  

//   const handleContinue = (email: string, username: string, captcha: string) => {
//    signupIdManager.signup({email, username, captcha: signupIdManager.screen.isCaptchaAvailable ? captcha : ""})
//   };
//
//   const handleSocialConnectionLogin = (connectionName: string) => {
//     signupIdManager.socialSignup({ connection: connectionName });
//   };

//   const handlePasskeyLogin = () => {
//     signupIdManager.passkeyLogin()
//   };

  return (
    <SignupView
      signupIdManager={signupIdManager}
//       onContinue={handleContinue}
//       onSocialSignup={handleSocialConnectionLogin}
// //       onPasskeyLogin={handlePasskeyLogin}
    />
  );
};

export default Login;