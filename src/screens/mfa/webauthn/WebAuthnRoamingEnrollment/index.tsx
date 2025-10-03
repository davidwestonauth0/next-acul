import React, { useState } from "react";
import MfaWebAuthnRoamingEnrollment from '@auth0/auth0-acul-js/mfa-webauthn-roaming-enrollment';
import { WebAuthnRoamingEnrollmentView } from '../../../../components/mfa/webauthn/WebAuthnRoamingEnrollmentView';

const Login: React.FC = () => {
  const [webauthnRoamingEnrollmentManager] = useState(() => new MfaWebAuthnRoamingEnrollment());
    console.log(webauthnRoamingEnrollmentManager);

  return (
    <WebAuthnRoamingEnrollmentView
      webauthnRoamingEnrollmentManager={webauthnRoamingEnrollmentManager}
    />
  );
};

export default Login;