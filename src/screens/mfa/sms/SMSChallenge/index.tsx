import React, { useState } from "react";
import MfaSmsChallenge from '@auth0/auth0-acul-js/mfa-sms-challenge';
import { SMSChallengeView } from '../../../../components/mfa/sms/SMSChallengeView';

const Login: React.FC = () => {
  const [smsChallengeManager] = useState(() => new MfaSmsChallenge());
  console.log(smsChallengeManager);

  return (
    <SMSChallengeView
      smsChallengeManager={smsChallengeManager}
    />
  );
};

export default Login;