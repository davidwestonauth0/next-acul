import React, { useState } from "react";
import MfaEmailChallenge from '@auth0/auth0-acul-js/mfa-email-challenge';
import { EmailChallengeView } from '../../../../components/mfa/email/EmailChallengeView';

const Login: React.FC = () => {
  const [emailChallengeManager] = useState(() => new MfaEmailChallenge());
    console.log(emailChallengeManager);

  return (
    <EmailChallengeView
      emailChallengeManager={emailChallengeManager}
    />
  );
};

export default Login;