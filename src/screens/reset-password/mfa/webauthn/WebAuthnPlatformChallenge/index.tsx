import React, { useState } from "react";
import MfaWebAuthnPlatformChallenge from '@auth0/auth0-acul-js/reset-password-mfa-webauthn-platform-challenge';
import { WebAuthnPlatformChallengeView } from '../../../../../components/reset-password/mfa/webauthn/WebAuthnPlatformChallengeView';

const Login: React.FC = () => {
  const [webauthnPlatformChallengeManager] = useState(() => new MfaWebAuthnPlatformChallenge());
    console.log(webauthnPlatformChallengeManager);

  return (
    <WebAuthnPlatformChallengeView
      webauthnPlatformChallengeManager={webauthnPlatformChallengeManager}
    />
  );
};

export default Login;