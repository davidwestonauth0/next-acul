import React, { useState } from "react";
import MfaWebAuthnEnrollmentSuccess from '@auth0/auth0-acul-js/mfa-webauthn-enrollment-success';
import { WebAuthnEnrollmentSuccessView } from '../../../../components/mfa/webauthn/WebAuthnEnrollmentSuccessView';

const Login: React.FC = () => {
  const [webauthnEnrollmentSuccessManager] = useState(() => new MfaWebAuthnEnrollmentSuccess());
    console.log(webauthnEnrollmentSuccessManager);

  return (
    <WebAuthnEnrollmentSuccessView
      webauthnEnrollmentSuccessManager={webauthnEnrollmentSuccessManager}
    />
  );
};

export default Login;