import React, { useState } from "react";
import ResetPasswordInstance from "@auth0/auth0-acul-js/reset-password";
import { ResetPasswordView } from '../../../components/reset-password/ResetPasswordView';

const Login: React.FC = () => {
  const [resetPasswordManager] = useState(() => new ResetPasswordInstance());
  console.log(resetPasswordManager);
  console.log(resetPasswordManager.screen);


  const handleContinue = (password: string, reenterPassword: string, captcha: string) => {


   resetPasswordManager.resetPassword({'password-reset': password, 're-enter-password': reenterPassword, captcha: resetPasswordManager.screen.isCaptchaAvailable ? captcha : ""})
  };



  return (
    <ResetPasswordView
      resetPasswordManager={resetPasswordManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;