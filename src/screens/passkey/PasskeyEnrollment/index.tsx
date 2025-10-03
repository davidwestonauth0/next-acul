import React, { useState } from "react";
import PasskeyEnrollment from '@auth0/auth0-acul-js/passkey-enrollment';
import { PasskeyEnrollmentView } from '../../../components/passkey/PasskeyEnrollmentView';

const Login: React.FC = () => {
  const [passkeyEnrollmentManager] = useState(() => new PasskeyEnrollment());
    console.log(passkeyEnrollmentManager);


  return (
    <PasskeyEnrollmentView
      passkeyEnrollmentManager={passkeyEnrollmentManager}
    />
  );
};

export default Login;