import React, { useState } from "react";
import SignupPasswordInstance from "@auth0/auth0-acul-js/signup-password";
import { SignupPasswordView } from '../../components/signup/SignupPasswordView';

const Login: React.FC = () => {
  const [signupPasswordManager] = useState(() => new SignupPasswordInstance());
  console.log(signupPasswordManager);


//   const handleContinue = (email: string, username: string, firstName: string, lastName: string, prefLanguage: string, password: string, captcha: string) => {
//    console.log(prefLanguage);
//   };


//   const handlePasskeyLogin = () => {
//     loginPasswordManager.passkeyLogin()
//   };

  return (
    <SignupPasswordView
      signupPasswordManager={signupPasswordManager}
    />
  );
};

export default Login;