import React, { useState } from "react";
import MfaEnrollResult from '@auth0/auth0-acul-js/mfa-enroll-result';
import { EnrollResultView } from '../../../components/mfa/EnrollResultView';

const Login: React.FC = () => {
  const [enrollResultManager] = useState(() => new MfaEnrollResult());
    console.log(enrollResultManager);
  


  return (
    <EnrollResultView
      enrollResultManager={enrollResultManager}
    />
  );
};

export default Login;