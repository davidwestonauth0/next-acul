import React, { useState } from "react";
import LoginPasswordlessSmsInstance from "@auth0/auth0-acul-js/login-passwordless-sms-otp";
import { LoginSmsPasswordlessView } from '../../components/sms-passwordless/LoginSmsPasswordlessView';

const Login: React.FC = () => {
  const [loginPasswordlessSmsManager] = useState(() => new LoginPasswordlessSmsInstance());
  console.log(loginPasswordlessSmsManager);


  const handleContinue = (username: string, otp: string, captcha: string) => {
   loginPasswordlessSmsManager.submitOTP({username, code: otp, captcha: loginPasswordlessSmsManager.screen.isCaptchaAvailable ? captcha : ""})
  };

    const handleResend = () => {
     loginPasswordlessSmsManager.resendOTP()
    };


  return (
    <LoginSmsPasswordlessView
      loginPasswordlessSmsManager={loginPasswordlessSmsManager}
      onContinue={handleContinue}
      onResend={handleResend}
    />
  );
};

export default Login;