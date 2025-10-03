import React, { useState } from "react";
import AcceptInvitation from '@auth0/auth0-acul-js/accept-invitation';
import { AcceptInviteView } from '../../../components/organizations/AcceptInviteView';

const Login: React.FC = () => {
  const [acceptInviteManager] = useState(() => new AcceptInvitation());
    console.log(acceptInviteManager);
  

  const handleContinue = () => {
   acceptInviteManager.acceptInvitation()
  };

  return (
    <AcceptInviteView
      acceptInviteManager={acceptInviteManager}
      onContinue={handleContinue}
    />
  );
};

export default Login;