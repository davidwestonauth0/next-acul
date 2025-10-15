import React, { useState } from "react";
import ResetPasswordRequestInstance from "@auth0/auth0-acul-js/reset-password-request";
import { ResetPasswordRequestView } from '../../../components/reset-password/ResetPasswordRequestView';

const Login: React.FC = () => {
  const [resetPasswordRequestManager] = useState(() => new ResetPasswordRequestInstance());
  console.log(resetPasswordRequestManager);
  console.log(resetPasswordRequestManager.screenLinks());
  //console.log(resetPasswordRequestManager.screen);


//   const handleContinue = (username: string, captcha: string) => {
//    resetPasswordRequestManager.resetPassword({username, captcha: resetPasswordRequestManager.screen.isCaptchaAvailable ? captcha : ""})
//   };



  return (
    <ResetPasswordRequestView
      resetPasswordRequestManager={resetPasswordRequestManager}
    />
  );
};

export default Login;