import React, { useState } from "react";
import MfaRecoveryCodeEnrollment from '@auth0/auth0-acul-js/mfa-recovery-code-enrollment';
import { RecoveryCodeEnrollmentView } from '../../../../components/mfa/recovery-code/RecoveryCodeEnrollmentView';

const Login: React.FC = () => {
  const [recoveryCodeEnrollmentManager] = useState(() => new MfaRecoveryCodeEnrollment());
    console.log(recoveryCodeEnrollmentManager);
  

  const handleContinue = () => {
   recoveryCodeEnrollmentManager.continue({isCodeCopied: true})

  };

  return (
    <RecoveryCodeEnrollmentView
      recoveryCodeEnrollmentManager={recoveryCodeEnrollmentManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;