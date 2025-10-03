import React, { useState } from "react";
import MfaOtpChallenge from '@auth0/auth0-acul-js/reset-password-mfa-otp-challenge';
import { OTPChallengeView } from '../../../../../components/reset-password/mfa/otp/OTPChallengeView';

const Login: React.FC = () => {
  const [otpChallengeManager] = useState(() => new MfaOtpChallenge());
    console.log(otpChallengeManager);


  const handleContinue = (code: string, rememberDevice: boolean) => {
   otpChallengeManager.continue({code, rememberDevice})
  };

  return (
    <OTPChallengeView
      otpChallengeManager={otpChallengeManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;