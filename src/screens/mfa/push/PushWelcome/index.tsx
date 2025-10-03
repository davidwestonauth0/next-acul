import React, { useState } from "react";
import MfaPushWelcome from '@auth0/auth0-acul-js/mfa-push-welcome';
import { PushWelcomeView } from '../../../../components/mfa/push/PushWelcomeView';

const Login: React.FC = () => {
  const [pushWelcomeManager] = useState(() => new MfaPushWelcome());
    console.log(pushWelcomeManager);
  

  return (
    <PushWelcomeView
      pushWelcomeManager={pushWelcomeManager}
    />
  );
};

export default Login;