import React, { useState } from "react";
import MfaWebAuthnPlatformEnrollment from '@auth0/auth0-acul-js/mfa-webauthn-platform-enrollment';
import { WebAuthnPlatformEnrollmentView } from '../../../../components/mfa/webauthn/WebAuthnPlatformEnrollmentView';

const Login: React.FC = () => {
  const [webauthnPlatformEnrollmentManager] = useState(() => new MfaWebAuthnPlatformEnrollment());
    console.log(webauthnPlatformEnrollmentManager);

  return (
    <WebAuthnPlatformEnrollmentView
      webauthnPlatformEnrollmentManager={webauthnPlatformEnrollmentManager}
    />
  );
};

export default Login;