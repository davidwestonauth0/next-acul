import React, { useState } from "react";
import VerifyEmailInstance from "@auth0/auth0-acul-js/email-identifier-challenge";
import { VerifyEmailView } from '../../components/verify-email/VerifyEmailView';

const Login: React.FC = () => {
  const [verifyEmailManager] = useState(() => new VerifyEmailInstance());
  console.log(verifyEmailManager);




  return (
    <VerifyEmailView
      verifyEmailManager={verifyEmailManager}
    />
  );
};

export default Login;