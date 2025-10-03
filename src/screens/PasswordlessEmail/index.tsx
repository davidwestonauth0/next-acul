import React, { useState } from "react";
import LoginPasswordlessEmailInstance from "@auth0/auth0-acul-js/login-passwordless-email-code";
import { LoginEmailPasswordlessView } from '../../components/email-passwordless/LoginEmailPasswordlessView';

const Login: React.FC = () => {
  const [loginPasswordlessEmailManager] = useState(() => new LoginPasswordlessEmailInstance());
  console.log(loginPasswordlessEmailManager);

  return (
    <LoginEmailPasswordlessView
      loginPasswordlessEmailManager={loginPasswordlessEmailManager}
    />
  );
};

export default Login;