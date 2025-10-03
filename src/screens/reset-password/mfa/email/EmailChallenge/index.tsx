import React, { useState } from "react";
import MfaEmailChallenge from '@auth0/auth0-acul-js/reset-password-mfa-email-challenge';
import { EmailChallengeView } from '../../../../../components/reset-password/mfa/email/EmailChallengeView';

const Login: React.FC = () => {
  const [emailChallengeManager] = useState(() => new MfaEmailChallenge());
    console.log(emailChallengeManager);
  

  const handleContinue = (code: string, rememberDevice: boolean) => {
   emailChallengeManager.continue({code, rememberDevice})
  };

  return (
    <EmailChallengeView
      emailChallengeManager={emailChallengeManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;