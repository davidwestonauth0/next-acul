import React, { useState } from "react";
import MfaSmsChallenge from '@auth0/auth0-acul-js/reset-password-mfa-sms-challenge';
import { SMSChallengeView } from '../../../../../components/reset-password/mfa/sms/SMSChallengeView';

const Login: React.FC = () => {
  const [smsChallengeManager] = useState(() => new MfaSmsChallenge());
    console.log(smsChallengeManager);
  

  const handleContinue = (code: string, rememberDevice: boolean) => {
   smsChallengeManager.continueMfaSmsChallenge({code, rememberDevice})
  };

  return (
    <SMSChallengeView
      smsChallengeManager={smsChallengeManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;