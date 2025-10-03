import React, { useState } from "react";
import MfaPushChallengePush from '@auth0/auth0-acul-js/reset-password-mfa-push-challenge-push';
import { PushChallengeView } from '../../../../../components/reset-password/mfa/push/PushChallengeView';

const Login: React.FC = () => {
  const [pushChallengeManager] = useState(() => new MfaPushChallengePush());
    console.log(pushChallengeManager);



  return (
    <PushChallengeView
      pushChallengeManager={pushChallengeManager}
    />
  );
};

export default Login;