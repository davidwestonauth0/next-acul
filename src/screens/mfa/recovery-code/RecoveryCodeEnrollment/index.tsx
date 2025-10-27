import React, { useState } from "react";
import MfaRecoveryCodeEnrollment from '@auth0/auth0-acul-js/mfa-recovery-code-enrollment';
import { RecoveryCodeEnrollmentView } from '../../../../components/mfa/recovery-code/RecoveryCodeEnrollmentView';

const Login: React.FC = () => {
  const [recoveryCodeEnrollmentManager] = useState(() => new MfaRecoveryCodeEnrollment());
  console.log(recoveryCodeEnrollmentManager);

  return (
    <RecoveryCodeEnrollmentView
      recoveryCodeEnrollmentManager={recoveryCodeEnrollmentManager}
    />
  );
};

export default Login;