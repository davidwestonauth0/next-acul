import React, { useState } from "react";
import MfaWebAuthnError from '@auth0/auth0-acul-js/mfa-webauthn-error';
import { WebAuthnErrorView } from '../../../../components/mfa/webauthn/WebAuthnErrorView';

const Login: React.FC = () => {
  const [webauthnErrorManager] = useState(() => new MfaWebAuthnError());
    console.log(webauthnErrorManager);

  return (
    <WebAuthnErrorView
      webauthnErrorManager={webauthnErrorManager}
    />
  );
};

export default Login;