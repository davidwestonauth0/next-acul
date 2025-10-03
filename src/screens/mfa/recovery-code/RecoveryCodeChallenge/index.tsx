import React, { useState } from "react";
import MfaRecoveryCodeChallenge from '@auth0/auth0-acul-js/mfa-recovery-code-challenge';
import { RecoveryCodeChallengeView } from '../../../../components/mfa/recovery-code/RecoveryCodeChallengeView';

const Login: React.FC = () => {
  const [recoveryCodeChallengeManager] = useState(() => new MfaRecoveryCodeChallenge());
    console.log(recoveryCodeChallengeManager);
  

  const handleContinue = (code: string) => {
   recoveryCodeChallengeManager.continue({code: code})
  };

  return (
    <RecoveryCodeChallengeView
      recoveryCodeChallengeManager={recoveryCodeChallengeManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;