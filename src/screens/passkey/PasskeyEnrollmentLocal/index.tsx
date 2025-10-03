import React, { useState } from "react";
import PasskeyEnrollmentLocal from '@auth0/auth0-acul-js/passkey-enrollment-local';
import { PasskeyEnrollmentLocalView } from '../../../components/passkey/PasskeyEnrollmentLocalView';

const Login: React.FC = () => {
  const [passkeyEnrollmentLocalManager] = useState(() => new PasskeyEnrollmentLocal());
    console.log(passkeyEnrollmentLocalManager);

  return (
    <PasskeyEnrollmentLocalView
      passkeyEnrollmentLocalManager={passkeyEnrollmentLocalManager}
    />
  );
};

export default Login;